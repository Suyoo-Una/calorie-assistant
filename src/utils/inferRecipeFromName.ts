import {
  dictCategoryToIngredientType,
  getEntryNutrition,
  getSortedMatchTerms,
  isCoreCategory,
  type DictionaryEntry,
} from '../data/ingredientDictionary'
import { createId } from '../createId'
import { resolveFoodNutrition, resolvedFoodToIngredientMeta } from '../foodResolver'
import type {
  ConfidenceLevel,
  CookingMethod,
  CookingMethodPreference,
  CookingMethodSource,
  Ingredient,
  IngredientType,
  WeightInputType,
} from '../types'

export type PreferredCookingMethod = CookingMethodPreference

export interface InferRecipeResult {
  success: boolean
  dishName: string
  cookingMethod: CookingMethod
  cookingMethodSource: CookingMethodSource
  ingredients: Ingredient[]
  confidenceLevel: ConfidenceLevel
  errorRange: string
  matchedIngredients: string[]
  message: string
}

interface SeasoningRule {
  name: string
  percent: number
  type: IngredientType
}

const METHOD_KEYWORDS: Array<{ pattern: RegExp; method: CookingMethod }> = [
  { pattern: /空气炸/, method: '空气炸' },
  { pattern: /油炸|炸/, method: '油炸' },
  { pattern: /爆炒|小炒|炒/, method: '炒' },
  { pattern: /凉拌|拌|拍/, method: '凉拌' },
  { pattern: /清蒸|蒸/, method: '清蒸' },
  { pattern: /水煮|煮汤|蛋汤|骨头汤|排骨汤|牛肉汤|鸡汤|鱼汤|汤/, method: '水煮' },
  { pattern: /煮|炖|烧|焖/, method: '水煮' },
  { pattern: /煎/, method: '煎' },
]

const STRIP_COOKING_WORDS = [
  '空气炸',
  '油炸',
  '爆炒',
  '小炒',
  '清蒸',
  '水煮',
  '凉拌',
  '蛋汤',
  '骨头汤',
  '排骨汤',
  '牛肉汤',
  '鸡汤',
  '鱼汤',
  '炒',
  '蒸',
  '煮',
  '炖',
  '烧',
  '焖',
  '煎',
  '炸',
  '拌',
  '拍',
  '汤',
]

function stripForMatching(dishName: string): string {
  let text = dishName.trim()
  for (const kw of STRIP_COOKING_WORDS) {
    text = text.split(kw).join('')
  }
  return text.replace(/\s+/g, '')
}

function round(value: number, digits = 1): number {
  return Math.round(value * 10 ** digits) / 10
}

function detectCookingMethod(dishName: string): CookingMethod {
  for (const { pattern, method } of METHOD_KEYWORDS) {
    if (pattern.test(dishName)) return method
  }
  if (/汤/.test(dishName)) return '水煮'
  if (/凉拌|拌|拍/.test(dishName)) return '凉拌'
  return '炒'
}

/** 解析最终制作方式：用户选择 > 模板默认 > 菜名推断 */
export function resolveCookingMethod(
  dishName: string,
  preferred?: PreferredCookingMethod,
  templateDefault?: CookingMethod,
): { method: CookingMethod; source: CookingMethodSource } {
  if (preferred && preferred !== 'auto') {
    return { method: preferred, source: 'user' }
  }
  if (templateDefault) {
    return { method: templateDefault, source: 'template' }
  }
  return { method: detectCookingMethod(dishName), source: 'inferred' }
}

function matchCoreIngredients(cleanName: string): DictionaryEntry[] {
  if (!cleanName) return []

  const terms = getSortedMatchTerms()
  const matched: DictionaryEntry[] = []
  const usedRanges: Array<[number, number]> = []
  const seenNames = new Set<string>()

  let remaining = cleanName

  // 多轮最长匹配
  let changed = true
  while (changed && remaining.length > 0) {
    changed = false
    for (const { term, entry } of terms) {
      if (!isCoreCategory(entry.category)) continue
      if (seenNames.has(entry.name)) continue

      const idx = remaining.indexOf(term)
      if (idx === -1) continue

      const start = idx
      const end = idx + term.length
      const overlap = usedRanges.some(
        ([s, e]) => !(end <= s || start >= e),
      )
      if (overlap) continue

      matched.push(entry)
      seenNames.add(entry.name)
      usedRanges.push([start, end])
      remaining = remaining.slice(0, start) + remaining.slice(end)
      changed = true
      break
    }
  }

  return matched
}

/** 同步检测菜名是否可被智能拆词（不发起网络请求） */
export function canSmartSplitFromName(dishName: string): {
  success: boolean
  matchedIngredients: string[]
} {
  const trimmed = dishName.trim()
  if (!trimmed) return { success: false, matchedIngredients: [] }
  const coreEntries = matchCoreIngredients(stripForMatching(trimmed))
  return {
    success: coreEntries.length > 0,
    matchedIngredients: coreEntries.map((e) => e.name),
  }
}

export function getAutoSeasonings(
  method: CookingMethod,
  totalWeight: number,
): Array<{ name: string; weightG: number; type: IngredientType }> {
  let rules: SeasoningRule[] = []

  switch (method) {
    case '炒':
    case '煎':
      rules = [
        { name: '食用油', percent: 3, type: '油脂' },
        { name: '生抽', percent: 1, type: '调料' },
        { name: '盐', percent: 0.5, type: '调料' },
      ]
      break
    case '凉拌':
      rules = [
        { name: '香油', percent: 1.5, type: '油脂' },
        { name: '生抽', percent: 2, type: '调料' },
        { name: '醋', percent: 2, type: '调料' },
        { name: '盐', percent: 0.5, type: '调料' },
      ]
      break
    case '水煮':
    case '清蒸':
      rules =
        method === '清蒸'
          ? [
              { name: '生抽', percent: 1.5, type: '调料' },
              { name: '食用油', percent: 0.5, type: '油脂' },
              { name: '盐', percent: 0.3, type: '调料' },
            ]
          : [
              { name: '盐', percent: 0.5, type: '调料' },
              { name: '食用油', percent: 0.5, type: '油脂' },
            ]
      break
    case '油炸':
      rules = [
        { name: '食用油', percent: 8, type: '油脂' },
        { name: '盐', percent: 0.5, type: '调料' },
      ]
      break
    case '空气炸':
      rules = [
        { name: '食用油', percent: 2, type: '油脂' },
        { name: '盐', percent: 0.5, type: '调料' },
      ]
      break
  }

  return rules.map((rule) => ({
    name: rule.name,
    weightG: round(totalWeight * (rule.percent / 100)),
    type: rule.type,
  }))
}

function parseErrorRangePercent(errorRange: string): number {
  const match = errorRange.match(/(\d+)/)
  return match ? Number(match[1]) : 25
}

async function buildIngredient(
  name: string,
  weightG: number,
  type: IngredientType,
  entry?: DictionaryEntry,
): Promise<Ingredient> {
  const resolved = await resolveFoodNutrition(name)
  const nutrition =
    resolved?.nutrition ??
    (entry ? getEntryNutrition(entry) : { kcal: 0, protein: 0, fat: 0, carbs: 0 })

  const needsManualKcal = !resolved && !entry?.kcalPer100g && nutrition.kcal <= 0

  if (resolved) {
    return {
      id: createId(),
      weightG: round(weightG),
      type,
      ...resolvedFoodToIngredientMeta(resolved),
    }
  }

  return {
    id: createId(),
    name,
    weightG: round(weightG),
    type,
    fromLibrary: false,
    source: 'inferred',
    needsManualKcal,
    kcalPer100g: nutrition.kcal,
    proteinPer100g: nutrition.protein,
    fatPer100g: nutrition.fat,
    carbsPer100g: nutrition.carbs,
  }
}

/**
 * 从菜名智能拆词并生成默认配方
 */
export async function inferRecipeFromName(
  dishName: string,
  weightGram: number,
  preferredCookingMethod: PreferredCookingMethod = 'auto',
  weightInputType: WeightInputType = 'cooked',
): Promise<InferRecipeResult> {
  const trimmed = dishName.trim()
  const weightLabel = weightInputType === 'raw' ? '生食材重量' : '成品重量'
  const fail = (message: string): InferRecipeResult => ({
    success: false,
    dishName: trimmed,
    cookingMethod: '炒',
    cookingMethodSource: 'inferred',
    ingredients: [],
    confidenceLevel: '低',
    errorRange: '±35%',
    matchedIngredients: [],
    message,
  })

  if (!trimmed) return fail('请填写菜名')
  if (!weightGram || weightGram <= 0) {
    return fail(`请填写有效的${weightLabel}`)
  }

  const { method: cookingMethod, source: cookingMethodSource } =
    resolveCookingMethod(trimmed, preferredCookingMethod)
  const cleanName = stripForMatching(trimmed)
  const coreEntries = matchCoreIngredients(cleanName)

  if (coreEntries.length === 0) {
    return fail(
      '未能从菜名中识别出食材，请展开「高级设置」手动录入，或尝试更具体的菜名如「冬瓜虾仁」',
    )
  }

  const confidenceLevel: ConfidenceLevel =
    coreEntries.length >= 2 ? '中' : '低'
  const errorRange = confidenceLevel === '中' ? '±25%' : '±30%'

  const seasonings = getAutoSeasonings(cookingMethod, weightGram)
  const seasoningWeight = seasonings.reduce((s, item) => s + item.weightG, 0)
  const remainingWeight = Math.max(0, weightGram - seasoningWeight)

  const totalRatio = coreEntries.reduce(
    (s, entry) => s + entry.defaultRatioWeight,
    0,
  )

  const ingredients: Ingredient[] = []

  for (const entry of coreEntries) {
    const weightG =
      totalRatio > 0
        ? remainingWeight * (entry.defaultRatioWeight / totalRatio)
        : remainingWeight / coreEntries.length
    ingredients.push(
      await buildIngredient(
        entry.name,
        weightG,
        dictCategoryToIngredientType(entry.category),
        entry,
      ),
    )
  }

  for (const seasoning of seasonings) {
    if (seasoning.weightG <= 0) continue
    ingredients.push(
      await buildIngredient(seasoning.name, seasoning.weightG, seasoning.type),
    )
  }

  const matchedIngredients = coreEntries.map((e) => e.name)
  const message =
    confidenceLevel === '中'
      ? `已从菜名识别 ${matchedIngredients.join('、')} 等 ${matchedIngredients.length} 种核心食材，并自动补充${cookingMethod}常用调料。`
      : `仅从菜名识别到「${matchedIngredients[0]}」，准确度较低，建议展开食材明细核对。`

  return {
    success: true,
    dishName: trimmed,
    cookingMethod,
    cookingMethodSource,
    ingredients,
    confidenceLevel,
    errorRange,
    matchedIngredients,
    message,
  }
}

export { parseErrorRangePercent }
