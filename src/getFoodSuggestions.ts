import { RECIPE_TEMPLATES } from './recipeTemplates'
import { BREAKFAST_DATABASE } from './data/breakfastDatabase'
import { BEVERAGE_DATABASE } from './data/beverageDatabase'
import type {
  BeverageGroup,
  BeverageRecord,
  BreakfastRecord,
  FruitRecord,
  PackagedFoodRecord,
} from './data/foodDatabaseTypes'
import { BRAND_FOOD_DATABASE } from './data/brandFoodDatabase'
import { CHINESE_DISH_DATABASE } from './data/dishKnowledgeBase'
import { DESSERT_DATABASE } from './data/dessertDatabase'
import { FRUIT_DATABASE } from './data/fruitDatabase'
import {
  INGREDIENT_DICTIONARY,
  getEntryNutrition,
  type DictionaryEntry,
} from './data/ingredientDictionary'
import {
  detectFormWord,
  NAMED_PREPARED_KCAL,
  shouldBlockSingleIngredientMatch,
} from './data/preparedFoodRules'
import { SNACK_DATABASE, getSnackCategoryLabel } from './data/snackDatabase'
import {
  LOCAL_SNACK_PACKAGED_DATABASE,
  LOCAL_SNACK_CATEGORY_LABELS,
} from './data/localSnackDatabase'
import {
  tryBrandAwareSuggestions,
  resolveBrandSuggestionMode,
  type FoodSuggestionsResult as BrandAwareResult,
} from './brandFoodSuggestions'
import { DATA_CONFIDENCE_LABELS } from './data/foodDatabaseTypes'
import { normalizeSearchTerm, scoreItemNames, isWeakFuzzySingleCharTerm } from './data/searchUtils'
import { inferPreparedFood } from './utils/inferPreparedFood'
import { searchFoodByName } from './searchFoodByName'
import type { DishKnowledge, RecipeTemplate } from './types'
import { SOURCE_LABELS, type FoodMatchSource, type FoodSearchMatch } from './foodSearchShared'
import {
  type FoodSuggestion,
  type FoodSuggestionsResult,
  type FoodSuggestionOriginalData,
} from './getFoodSuggestionsTypes'
export type {
  FoodSuggestionOriginalData,
  FoodSuggestionKind,
  FoodSuggestion,
  FoodSuggestionsResult,
} from './getFoodSuggestionsTypes'
export {
  isSuggestionBound,
  BRAND_SUGGESTION_COLLAPSED_LIMIT,
  SUGGESTION_EXPAND_ALL_LIMIT,
} from './getFoodSuggestionsTypes'

type SuggestionSourceKind =
  | FoodMatchSource
  | 'prepared_catalog'

interface RawCandidate {
  name: string
  aliases?: string[]
  categoryTag: string
  source: SuggestionSourceKind
  tags?: string[]
  beverageGroup?: BeverageGroup
  forceInclude?: boolean
  originalData?: FoodSuggestionOriginalData
}

const MIN_FUZZY_SCORE = 50

/** 通用成品错字/异体字 → 规范名称（完整菜名如「干蒸烧卖」不在此列） */
const CANONICAL_FOOD_NAME: Record<string, string> = {
  烧卖: '烧麦',
}

function canonicalFoodName(name: string): string {
  return CANONICAL_FOOD_NAME[name] ?? name
}

/** 查询同义词扩展（仅用于建议匹配，不改数据库） */
function queryMatchTokens(query: string): string[] {
  const q = normalizeSearchTerm(query)
  const tokens = new Set<string>([q])
  if (q.includes('烧麦') || q === '烧麦') tokens.add('烧卖')
  if (q.includes('烧卖') || q === '烧卖') tokens.add('烧麦')
  return [...tokens]
}

function textIncludesAnyToken(text: string, tokens: string[]): boolean {
  const normalized = normalizeSearchTerm(text)
  return tokens.some((t) => normalized.includes(t))
}

/** 输入词触发的成品/组合建议包 */
const QUERY_PREPARED_BUNDLES: Array<{
  triggers: string[]
  names: string[]
  tag: string
}> = [
  {
    // 「烧卖」仅作触发词，规范名为「烧麦」
    triggers: ['烧麦', '烧卖'],
    names: ['烧麦', '牛肉烧麦', '猪肉烧麦', '虾仁烧麦'],
    tag: '早餐',
  },
  {
    triggers: ['包子'],
    names: ['包子', '肉包', '菜包', '猪肉包子', '牛肉包子', '菜包子'],
    tag: '早餐',
  },
  {
    triggers: ['馄饨', '云吞'],
    names: ['馄饨', '云吞', '猪肉馄饨', '虾仁馄饨'],
    tag: '早餐',
  },
  {
    triggers: ['汉堡'],
    names: [
      '汉堡',
      '牛肉堡',
      '牛肉汉堡',
      '鸡腿堡',
      '芝士鸡腿堡',
      '芝士汉堡',
      '双层吉士汉堡',
    ],
    tag: '快餐',
  },
  {
    triggers: ['奶茶'],
    names: [
      '奶茶',
      '珍珠奶茶',
      '草莓奶茶',
      '芋泥波波',
      '芋泥波波奶茶',
      '无糖奶茶',
    ],
    tag: '饮品',
  },
  {
    triggers: ['饺子', '水饺'],
    names: ['饺子', '猪肉饺子', '牛肉饺子', '虾仁饺子'],
    tag: '早餐',
  },
  {
    triggers: ['螺蛳粉', '螺丝粉', '螺狮粉'],
    names: ['螺蛳粉', '柳州螺蛳粉', '袋装螺蛳粉'],
    tag: '粉面',
  },
  {
    triggers: ['麻辣'],
    names: ['麻辣烫', '麻辣香锅', '冒菜', '串串香', '钵钵鸡'],
    tag: '麻辣',
  },
  {
    triggers: ['烧烤', '烤串'],
    names: ['烧烤', '羊肉串', '牛肉串', '烤鸡翅', '烤五花肉', '烤冷面'],
    tag: '烧烤',
  },
  {
    triggers: ['酸辣粉'],
    names: ['酸辣粉', '速食酸辣粉'],
    tag: '粉面',
  },
  {
    triggers: ['米线', '过桥米线'],
    names: ['米线', '过桥米线', '速食米线'],
    tag: '粉面',
  },
]

const BEVERAGE_GROUP_TRIGGERS: Array<{
  triggers: string[]
  group: BeverageGroup
}> = [
  { triggers: ['咖啡', 'coffee'], group: 'coffee' },
  { triggers: ['奶茶'], group: 'milk_tea' },
]

function pickDisplayName(
  query: string,
  name: string,
  aliases: string[] | undefined,
): string {
  const q = normalizeSearchTerm(query)
  const nameNorm = normalizeSearchTerm(name)
  if (nameNorm.includes(q)) return name

  const aliasHit = aliases?.find((alias) =>
    normalizeSearchTerm(alias).includes(q),
  )
  return aliasHit ?? name
}

function queryHitsTriggers(query: string, triggers: string[]): boolean {
  const q = normalizeSearchTerm(query)
  return triggers.some((t) => {
    const tn = normalizeSearchTerm(t)
    return q === tn || q.includes(tn) || tn.includes(q)
  })
}

function matchesBeverageGroup(query: string, group: BeverageGroup): boolean {
  return BEVERAGE_GROUP_TRIGGERS.some(
    (item) => item.group === group && queryHitsTriggers(query, item.triggers),
  )
}

function shouldForceBeverage(query: string, item: BeverageRecord): boolean {
  if (matchesBeverageGroup(query, item.group)) return true
  const q = normalizeSearchTerm(query)
  return (
    item.tags?.some((tag) => {
      const tn = normalizeSearchTerm(tag)
      return q.includes(tn) || tn.includes(q)
    }) ?? false
  )
}

function scoreCandidate(
  query: string,
  candidate: RawCandidate,
): {
  displayName: string
  categoryTag: string
  source: SuggestionSourceKind
  rankTier: 1 | 2 | 3 | 4 | 5
  score: number
} | null {
  const q = normalizeSearchTerm(query)
  if (!q) return null

  const { name, aliases, source, forceInclude } = candidate
  const nameNorm = normalizeSearchTerm(name)
  const queryTokens = queryMatchTokens(query)

  if (forceInclude) {
    return {
      displayName: pickDisplayName(query, name, aliases),
      categoryTag: candidate.categoryTag,
      source: candidate.source,
      rankTier: 1,
      score: 1100,
    }
  }

  // 最高优先：名称与输入完全一致
  if (nameNorm === q) {
    return {
      displayName: name,
      categoryTag: candidate.categoryTag,
      source,
      rankTier: 1,
      score: 1200,
    }
  }

  // 第一优先：完整名称包含输入词（含同义词）
  if (textIncludesAnyToken(name, queryTokens)) {
    return {
      displayName: name,
      categoryTag: candidate.categoryTag,
      source,
      rankTier: 1,
      score: 1000 + nameNorm.length,
    }
  }

  // 第二优先：别名包含输入词
  for (const alias of aliases ?? []) {
    if (textIncludesAnyToken(alias, queryTokens)) {
      return {
        displayName: alias,
        categoryTag: candidate.categoryTag,
        source,
        rankTier: 2,
        score: 900 + normalizeSearchTerm(alias).length,
      }
    }
  }

  // 标签匹配（饮品分类标签如「咖啡」）
  for (const tag of candidate.tags ?? []) {
    const tagNorm = normalizeSearchTerm(tag)
    if (tagNorm.includes(q) || q.includes(tagNorm)) {
      return {
        displayName: pickDisplayName(query, name, aliases),
        categoryTag: candidate.categoryTag,
        source,
        rankTier: 2,
        score: 880,
      }
    }
  }

  // 第三优先：成品形态词 / 组合名关联（单字形态词如「粉」「面」不参与）
  const queryForm = detectFormWord(query)
  const nameForm = detectFormWord(name)
  const formWordOk =
    queryForm && !isWeakFuzzySingleCharTerm(queryForm.word)
  if (
    formWordOk &&
    nameForm &&
    normalizeSearchTerm(queryForm.word) === normalizeSearchTerm(nameForm.word)
  ) {
    return {
      displayName: pickDisplayName(query, name, aliases),
      categoryTag: candidate.categoryTag,
      source,
      rankTier: 3,
      score: 800 + nameNorm.length,
    }
  }
  if (
    formWordOk &&
    nameNorm.includes(normalizeSearchTerm(queryForm!.word))
  ) {
    return {
      displayName: pickDisplayName(query, name, aliases),
      categoryTag: candidate.categoryTag,
      source,
      rankTier: 3,
      score: 780 + nameNorm.length,
    }
  }
  if (source === 'prepared_catalog') {
    const namedNorm = normalizeSearchTerm(name)
    if (namedNorm.includes(q) || q.includes(namedNorm)) {
      return {
        displayName: name,
        categoryTag: candidate.categoryTag,
        source,
        rankTier: 3,
        score: 770 + namedNorm.length,
      }
    }
  }

  // 第四优先：模糊匹配
  const { score: fuzzyScore } = scoreItemNames(q, name, aliases)
  if (fuzzyScore >= MIN_FUZZY_SCORE && source !== 'ingredient_dictionary') {
    return {
      displayName: pickDisplayName(query, name, aliases),
      categoryTag: candidate.categoryTag,
      source,
      rankTier: 4,
      score: fuzzyScore,
    }
  }

  // 第五优先：单一食材（最后）
  if (source === 'ingredient_dictionary' && fuzzyScore >= MIN_FUZZY_SCORE) {
    if (shouldBlockSingleIngredientMatch(query)) return null
    if (shouldBlockIngredientCandidate(query, name)) return null
    return {
      displayName: name,
      categoryTag: candidate.categoryTag,
      source,
      rankTier: 5,
      score: fuzzyScore,
    }
  }

  return null
}

function shouldBlockIngredientCandidate(query: string, ingredientName: string): boolean {
  if (shouldBlockSingleIngredientMatch(query)) return true
  const q = normalizeSearchTerm(query)
  const ing = normalizeSearchTerm(ingredientName)
  if (q.length >= 3 && ing.length < q.length && q.includes(ing)) return true
  return false
}

function buildPreparedCatalogCandidates(query: string): RawCandidate[] {
  const results: RawCandidate[] = []
  const seen = new Set<string>()

  const add = (name: string, tag: string) => {
    const key = normalizeSearchTerm(name)
    if (seen.has(key)) return
    seen.add(key)
    results.push({
      name,
      categoryTag: tag,
      source: 'prepared_catalog',
    })
  }

  for (const bundle of QUERY_PREPARED_BUNDLES) {
    if (queryHitsTriggers(query, bundle.triggers)) {
      for (const name of bundle.names) add(name, bundle.tag)
    }
  }

  for (const name of Object.keys(NAMED_PREPARED_KCAL)) {
    const norm = normalizeSearchTerm(name)
    const q = normalizeSearchTerm(query)
    if (norm.includes(q) || q.includes(norm)) {
      const form = detectFormWord(name)
      const tag =
        form?.category === 'beverage'
          ? '饮品'
          : form?.category === 'fast_food'
            ? '快餐'
            : form?.category === 'dessert_snack'
              ? '甜品'
              : '早餐'
      add(name, tag)
    }
  }

  return results
}

function buildAllCandidates(query: string): RawCandidate[] {
  const candidates: RawCandidate[] = []

  for (const recipe of RECIPE_TEMPLATES) {
    candidates.push({
      name: recipe.recipeName,
      aliases: recipe.aliases,
      categoryTag: '菜谱',
      source: 'recipe_template',
      originalData: recipe,
    })
  }

  for (const dish of CHINESE_DISH_DATABASE) {
    candidates.push({
      name: dish.dishName,
      aliases: dish.aliases,
      categoryTag: dish.cuisineType,
      source: 'dish_knowledge',
      originalData: dish,
    })
  }

  for (const item of BREAKFAST_DATABASE) {
    candidates.push({
      name: item.name,
      aliases: item.aliases,
      categoryTag: '早餐',
      source: 'breakfast',
      tags: item.tags,
      originalData: item,
    })
  }

  for (const item of FRUIT_DATABASE) {
    candidates.push({
      name: item.name,
      aliases: item.aliases,
      categoryTag: '水果',
      source: 'fruit',
      tags: item.tags,
      originalData: item,
    })
  }

  for (const item of BEVERAGE_DATABASE) {
    candidates.push({
      name: item.name,
      aliases: item.aliases,
      categoryTag: '饮品',
      source: 'beverage',
      tags: item.tags,
      beverageGroup: item.group,
      forceInclude: shouldForceBeverage(query, item),
      originalData: item,
    })
  }

  for (const item of DESSERT_DATABASE) {
    candidates.push({
      name: item.name,
      aliases: item.aliases,
      categoryTag: '甜品',
      source: 'dessert',
      tags: item.tags,
      originalData: item,
    })
  }

  for (const item of LOCAL_SNACK_PACKAGED_DATABASE) {
    const cat = item.category as keyof typeof LOCAL_SNACK_CATEGORY_LABELS
    candidates.push({
      name: item.name,
      aliases: item.aliases,
      categoryTag: LOCAL_SNACK_CATEGORY_LABELS[cat] ?? '地方小吃',
      source: 'local_snack',
      tags: item.tags,
      originalData: item,
    })
  }

  for (const item of SNACK_DATABASE) {
    candidates.push({
      name: item.name,
      aliases: item.aliases,
      categoryTag: getSnackCategoryLabel(item.category),
      source: 'snack',
      tags: item.tags,
      originalData: item,
    })
  }

  for (const item of BRAND_FOOD_DATABASE) {
    candidates.push({
      name: item.name,
      aliases: item.aliases,
      categoryTag: item.brand ?? '品牌',
      source: 'brand_food',
      tags: [...(item.tags ?? []), item.category ?? '', item.brand ?? ''],
      originalData: item,
    })
  }

  candidates.push(...buildPreparedCatalogCandidates(query))

  for (const entry of INGREDIENT_DICTIONARY) {
    candidates.push({
      name: entry.name,
      aliases: entry.aliases,
      categoryTag: '食材',
      source: 'ingredient_dictionary',
      originalData: entry,
    })
  }

  return candidates
}

function resolveSourceLabel(source: FoodSuggestion['source']): string {
  if (source === 'prepared_catalog') {
    return SOURCE_LABELS.prepared_food_inferred
  }
  return SOURCE_LABELS[source]
}

function resolveKcalPer100g(
  source: FoodSuggestion['source'],
  name: string,
  originalData: FoodSuggestionOriginalData,
): number | undefined {
  if (!originalData && source === 'prepared_catalog') {
    const prepared = inferPreparedFood(name)
    return prepared.success ? prepared.kcalPer100g : undefined
  }
  switch (source) {
    case 'recipe_template':
    case 'dish_knowledge':
      return undefined
    case 'breakfast':
      return (originalData as BreakfastRecord).kcal
    case 'fruit':
      return (originalData as FruitRecord).kcalPer100g
    case 'beverage':
      return (originalData as BeverageRecord).kcalPer100ml
    case 'dessert':
    case 'snack':
    case 'local_snack':
    case 'brand_food':
      return (originalData as PackagedFoodRecord).kcal
    case 'ingredient_dictionary':
      return getEntryNutrition(originalData as DictionaryEntry).kcal
    case 'prepared_catalog': {
      const prepared = inferPreparedFood(name)
      return prepared.success ? prepared.kcalPer100g : undefined
    }
    default:
      return undefined
  }
}

function buildFoodSuggestion(
  candidate: RawCandidate,
  scored: {
    displayName: string
    categoryTag: string
    source: SuggestionSourceKind
    rankTier: 1 | 2 | 3 | 4 | 5
    score: number
  },
): FoodSuggestion {
  const name = canonicalFoodName(candidate.name)
  const source = scored.source
  const originalData = candidate.originalData ?? null
  const sourceLabel = resolveSourceLabel(source)
  const category = scored.categoryTag
  const packaged =
    source === 'brand_food'
      ? (originalData as PackagedFoodRecord | null)
      : null

  return {
    id: `${source}:${normalizeSearchTerm(name)}`,
    name,
    displayName: canonicalFoodName(scored.displayName),
    source,
    category,
    categoryTag: category,
    sourceLabel,
    kcalPer100g: resolveKcalPer100g(source, name, originalData),
    recipeId:
      source === 'recipe_template' && originalData
        ? (originalData as RecipeTemplate).recipeName
        : undefined,
    originalData,
    rankTier: scored.rankTier,
    score: scored.score,
    kind: 'product',
    dataConfidence: packaged?.dataConfidence,
    confidenceLabel: packaged?.dataConfidence
      ? DATA_CONFIDENCE_LABELS[packaged.dataConfidence]
      : packaged?.sourceNote,
  }
}

function brandItemToFoodSuggestion(
  item: import('./brandFoodSuggestions').BrandSuggestionItem,
): FoodSuggestion {
  return {
    id: item.id,
    name: item.name,
    displayName: item.displayName,
    source: item.source,
    category: item.category,
    categoryTag: item.categoryTag,
    sourceLabel: item.sourceLabel,
    kcalPer100g: item.kcalPer100g,
    originalData: item.originalData,
    rankTier: item.rankTier,
    score: item.score,
    kind: item.kind,
    dataConfidence: item.dataConfidence,
    confidenceLabel: item.confidenceLabel,
  }
}

function mergeBrandAwareResult(
  brandResult: BrandAwareResult,
): FoodSuggestionsResult {
  return {
    mode: brandResult.mode,
    brandHeader: brandResult.brandHeader,
    totalCount: brandResult.totalCount,
    hasMore: brandResult.hasMore,
    viewMoreText: brandResult.viewMoreText,
    items: brandResult.items.map(brandItemToFoodSuggestion),
  }
}

/**
 * 将用户选中的建议项转为与 searchFoodByName 等价的匹配结果（不重新搜索）。
 */
export function suggestionToSearchMatch(
  suggestion: FoodSuggestion,
): FoodSearchMatch | null {
  const { name, source, originalData, sourceLabel } = suggestion
  const base = {
    matchedItemName: name,
    score: suggestion.score,
    matchType: 'exact_name' as const,
  }

  switch (source) {
    case 'recipe_template': {
      const recipe = originalData as RecipeTemplate | null
      if (!recipe) return null
      return {
        ...base,
        source: 'recipe_template',
        sourceLabel,
        matchedAliases: recipe.aliases,
        recipe,
      }
    }
    case 'dish_knowledge': {
      const dish = originalData as DishKnowledge | null
      if (!dish) return null
      return {
        ...base,
        source: 'dish_knowledge',
        sourceLabel,
        matchedAliases: dish.aliases,
        dish,
      }
    }
    case 'breakfast': {
      const breakfast = originalData as BreakfastRecord | null
      if (!breakfast) return null
      return {
        ...base,
        source: 'breakfast',
        sourceLabel,
        matchedAliases: breakfast.aliases,
        breakfast,
      }
    }
    case 'fruit': {
      const fruit = originalData as FruitRecord | null
      if (!fruit) return null
      return {
        ...base,
        source: 'fruit',
        sourceLabel,
        matchedAliases: fruit.aliases,
        fruit,
      }
    }
    case 'beverage': {
      const beverage = originalData as BeverageRecord | null
      if (!beverage) return null
      return {
        ...base,
        source: 'beverage',
        sourceLabel,
        matchedAliases: beverage.aliases,
        beverage,
      }
    }
    case 'dessert':
    case 'snack':
    case 'local_snack':
    case 'brand_food': {
      const packaged = originalData as PackagedFoodRecord | null
      if (!packaged) return null
      return {
        ...base,
        source,
        sourceLabel,
        matchedAliases: packaged.aliases,
        packaged,
      }
    }
    case 'ingredient_dictionary': {
      const dictionary = originalData as DictionaryEntry | null
      if (!dictionary) return null
      return {
        ...base,
        source: 'ingredient_dictionary',
        sourceLabel,
        matchedAliases: dictionary.aliases,
        dictionary,
      }
    }
    case 'prepared_catalog': {
      const prepared = inferPreparedFood(name)
      if (!prepared.success) return null
      return {
        ...base,
        source: 'prepared_food_inferred',
        sourceLabel: SOURCE_LABELS.prepared_food_inferred,
        matchType: 'fuzzy',
        score: 90,
        prepared,
        preparedWarning: prepared.warning,
      }
    }
    default:
      return null
  }
}

/** 输入框内容与已选建议一致时，直接使用建议项，否则重新搜索 */
export function resolveFoodSearchMatch(
  inputName: string,
  selectedSuggestion: FoodSuggestion | null | undefined,
): FoodSearchMatch | null {
  const trimmed = inputName.trim()
  if (!trimmed) return null

  if (
    selectedSuggestion &&
    normalizeSearchTerm(trimmed) === normalizeSearchTerm(selectedSuggestion.name)
  ) {
    return suggestionToSearchMatch(selectedSuggestion)
  }

  return searchFoodByName(trimmed)
}

/**
 * 统一食物输入建议（含品牌模式 / 品类模式）。
 */
export function getFoodSuggestionsResult(
  input: string,
  limit?: number,
): FoodSuggestionsResult {
  const query = input.trim()
  if (!query) {
    return {
      mode: 'generic',
      items: [],
      totalCount: 0,
      hasMore: false,
    }
  }

  const mode = resolveBrandSuggestionMode(query)
  const displayLimit = limit ?? (mode === 'brand' ? 20 : 12)
  const brandMode = tryBrandAwareSuggestions(query, displayLimit)
  if (brandMode) {
    return mergeBrandAwareResult(brandMode)
  }

  const items = getGenericFoodSuggestions(query, displayLimit)
  return {
    mode: 'generic',
    items,
    totalCount: items.length,
    hasMore: false,
  }
}

function getGenericFoodSuggestions(
  query: string,
  limit: number,
): FoodSuggestion[] {
  const candidates = buildAllCandidates(query)
  const deduped = new Map<string, FoodSuggestion>()

  for (const candidate of candidates) {
    const scored = scoreCandidate(query, candidate)
    if (!scored) continue

    const name = canonicalFoodName(candidate.name)
    const key = normalizeSearchTerm(name)
    const item = buildFoodSuggestion(candidate, scored)

    const existing = deduped.get(key)
    if (
      !existing ||
      item.rankTier < existing.rankTier ||
      (item.rankTier === existing.rankTier && item.score > existing.score)
    ) {
      deduped.set(key, item)
    }
  }

  // 短词查询时保证通用饮品模板不被品牌 SKU 挤出
  const q = normalizeSearchTerm(query)
  const beverageShortcuts: Record<string, string[]> = {
    咖啡: ['美式', '拿铁', '澳白'],
    奶茶: ['珍珠奶茶'],
  }
  for (const [trigger, names] of Object.entries(beverageShortcuts)) {
    if (!q.includes(normalizeSearchTerm(trigger))) continue
    for (const bevName of names) {
      const item = BEVERAGE_DATABASE.find((b) => b.name === bevName)
      if (!item) continue
      const candidate: RawCandidate = {
        name: item.name,
        aliases: item.aliases,
        categoryTag: '饮品',
        source: 'beverage',
        tags: item.tags,
        beverageGroup: item.group,
        forceInclude: true,
        originalData: item,
      }
      const scored = scoreCandidate(query, candidate)
      if (!scored) continue
      const built = buildFoodSuggestion(candidate, scored)
      const key = normalizeSearchTerm(built.name)
      deduped.set(key, built)
    }
  }

  return [...deduped.values()]
    .sort((a, b) => {
      if (a.rankTier !== b.rankTier) return a.rankTier - b.rankTier
      if (b.score !== a.score) return b.score - a.score
      return a.displayName.localeCompare(b.displayName, 'zh')
    })
    .slice(0, limit)
}

/**
 * 统一食物输入建议：与 searchFoodByName 共用同一套数据源与优先级规则。
 */
export function getFoodSuggestions(
  input: string,
  limit = 12,
): FoodSuggestion[] {
  return getFoodSuggestionsResult(input, limit).items
}

export function runSuggestionBindingTests(): void {
  const cases: Array<{
    query: string
    pickName: string
    expectedName: string
    mustNotBe?: string
  }> = [
    { query: '烧麦', pickName: '干蒸烧卖', expectedName: '干蒸烧卖' },
    { query: '咖啡', pickName: '拿铁', expectedName: '拿铁' },
    {
      query: '牛肉烧麦',
      pickName: '牛肉烧麦',
      expectedName: '牛肉烧麦',
      mustNotBe: '牛肉',
    },
  ]

  console.group('SuggestionBindingAudit')
  console.log('场景\t选中建议\t计算绑定结果')
  for (const { query, pickName, expectedName, mustNotBe } of cases) {
    const suggestions = getFoodSuggestions(query, 20)
    const picked = suggestions.find((s) => s.name === pickName)
    if (!picked) {
      console.log(`✗ ${query}\t未找到建议「${pickName}」`)
      continue
    }
    const match = resolveFoodSearchMatch(pickName, picked)
    const ok =
      match?.matchedItemName === expectedName &&
      (!mustNotBe || match.matchedItemName !== mustNotBe)
    console.log(
      `${ok ? '✓' : '✗'} ${query}\t${pickName}\t${match?.sourceLabel ?? '-'} / ${match?.matchedItemName ?? '-'}`,
    )
  }
  console.groupEnd()
}

export function runNoodleSnackSuggestionTests(): void {
  const query = '螺蛳粉'
  const suggestions = getFoodSuggestions(query, 20)
  const names = suggestions.map((s) => s.name)
  const required = ['螺蛳粉', '柳州螺蛳粉', '袋装螺蛳粉']
  const blocked = ['苏州清炖蟹粉狮子头', '郴州栖凤渡鱼粉', '清炖蟹粉狮子头']

  console.group('[calorie-tool:noodle-snack-suggestions]')
  for (const name of required) {
    console.log(names.includes(name) ? 'PASS' : 'FAIL', `应出现: ${name}`)
  }
  for (const name of blocked) {
    console.log(!names.includes(name) ? 'PASS' : 'FAIL', `不应出现: ${name}`)
  }
  console.log('Top3:', names.slice(0, 3).join(', '))
  console.groupEnd()
}

if (import.meta.env.DEV) {
  runSuggestionBindingTests()
  runNoodleSnackSuggestionTests()
  import('./brandFoodSuggestions').then((m) => m.runBrandSuggestionTests())
}
