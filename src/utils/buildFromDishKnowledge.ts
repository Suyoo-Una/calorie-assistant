import { createId } from '../createId'
import { dishErrorRangePercent } from './dishKnowledgeUtils'
import { resolveFoodNutrition, resolvedFoodToIngredientMeta } from '../foodResolver'
import type {
  ConfidenceLevel,
  CookingMethod,
  CookingMethodPreference,
  CookingMethodSource,
  DishKnowledge,
  Ingredient,
  IngredientType,
  WeightInputType,
} from '../types'
import { getAutoSeasonings, resolveCookingMethod } from './inferRecipeFromName'

export interface DishKnowledgeBuildResult {
  success: boolean
  dishName: string
  cookingMethod: CookingMethod
  cookingMethodSource: CookingMethodSource
  ingredients: Ingredient[]
  confidenceLevel: ConfidenceLevel
  errorRange: string
  message: string
}

function round(value: number, digits = 1): number {
  return Math.round(value * 10 ** digits) / 10
}

const SEASONING_NAMES = new Set([
  '食用油',
  '香油',
  '生抽',
  '老抽',
  '盐',
  '糖',
  '白糖',
  '冰糖',
  '醋',
  '料酒',
  '蚝油',
  '豆瓣酱',
  '花椒',
  '干辣椒',
  '小米椒',
  '淀粉',
  '面粉',
  '米粉',
])

function isSeasoningInDish(dish: DishKnowledge): boolean {
  return dish.ingredients.some((item) => SEASONING_NAMES.has(item.foodName))
}

async function buildIngredient(
  name: string,
  weightG: number,
  type: IngredientType,
): Promise<Ingredient> {
  const resolved = await resolveFoodNutrition(name)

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
    needsManualKcal: true,
    kcalPer100g: 0,
    proteinPer100g: 0,
    fatPer100g: 0,
    carbsPer100g: 0,
  }
}

/** 从菜名知识库构建食材列表：按比例分配 + 自动补调料 */
export async function buildFromDishKnowledge(
  dish: DishKnowledge,
  weightGram: number,
  preferredCookingMethod: CookingMethodPreference = 'auto',
  weightInputType: WeightInputType = 'cooked',
): Promise<DishKnowledgeBuildResult> {
  const weightLabel = weightInputType === 'raw' ? '生食材重量' : '成品重量'
  const fail = (message: string): DishKnowledgeBuildResult => ({
    success: false,
    dishName: dish.dishName,
    cookingMethod: dish.defaultCookingMethod,
    cookingMethodSource: 'knowledge_base',
    ingredients: [],
    confidenceLevel: '中',
    errorRange: '±25%',
    message,
  })

  if (!weightGram || weightGram <= 0) {
    return fail(`请填写有效的${weightLabel}`)
  }

  const { method: cookingMethod, source: cookingMethodSource } =
    resolveCookingMethod(
      dish.dishName,
      preferredCookingMethod,
      preferredCookingMethod === 'auto' ? dish.defaultCookingMethod : undefined,
    )

  const finalSource: CookingMethodSource =
    cookingMethodSource === 'user' ? 'user' : 'knowledge_base'

  const autoSeasonings = isSeasoningInDish(dish)
    ? []
    : getAutoSeasonings(cookingMethod, weightGram)
  const seasoningWeight = autoSeasonings.reduce((s, item) => s + item.weightG, 0)
  const remainingWeight = Math.max(0, weightGram - seasoningWeight)

  const totalRatio = dish.ingredients.reduce((s, item) => s + item.ratioWeight, 0)
  const ingredients: Ingredient[] = []

  for (const item of dish.ingredients) {
    const weightG =
      totalRatio > 0
        ? remainingWeight * (item.ratioWeight / totalRatio)
        : remainingWeight / dish.ingredients.length
    ingredients.push(
      await buildIngredient(item.foodName, weightG, item.category),
    )
  }

  for (const seasoning of autoSeasonings) {
    if (seasoning.weightG <= 0) continue
    ingredients.push(
      await buildIngredient(seasoning.name, seasoning.weightG, seasoning.type),
    )
  }

  const coreNames = dish.ingredients.map((i) => i.foodName).join('、')
  const errorPercent = dishErrorRangePercent(dish)
  const message = `已匹配知识库「${dish.dishName}」（${dish.cuisineType}），核心食材：${coreNames}，并自动补充${cookingMethod}常用调料。`

  return {
    success: true,
    dishName: dish.dishName,
    cookingMethod,
    cookingMethodSource: finalSource,
    ingredients,
    confidenceLevel: '中高',
    errorRange: `±${errorPercent}%`,
    message,
  }
}
