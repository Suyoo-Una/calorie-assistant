import { createId } from './createId'
import { getEntryNutrition, type DictionaryEntry } from './data/ingredientDictionary'
import type {
  BeverageRecord,
  BreakfastRecord,
  FruitRecord,
  PackagedFoodRecord,
} from './data/foodDatabaseTypes'
import type { Ingredient, NutritionPer100g, RecipeTemplate } from './types'
import type { PreparedFoodInferResult } from './utils/inferPreparedFood'

export type FoodMatchSource =
  | 'recipe_template'
  | 'dish_knowledge'
  | 'breakfast'
  | 'fruit'
  | 'beverage'
  | 'dessert'
  | 'snack'
  | 'local_snack'
  | 'brand_food'
  | 'prepared_food_inferred'
  | 'ingredient_dictionary'

export type FoodMatchType = 'exact_name' | 'exact_alias' | 'fuzzy'

export interface FoodSearchMatch {
  source: FoodMatchSource
  sourceLabel: string
  matchedItemName: string
  matchedAliases?: string[]
  score: number
  matchType: FoodMatchType
  recipe?: RecipeTemplate
  dish?: import('./types').DishKnowledge
  breakfast?: BreakfastRecord
  fruit?: FruitRecord
  beverage?: BeverageRecord
  packaged?: PackagedFoodRecord
  dictionary?: DictionaryEntry
  prepared?: PreparedFoodInferResult
  preparedWarning?: string
  compositeHint?: string
}

export const SOURCE_LABELS: Record<FoodMatchSource, string> = {
  recipe_template: '菜谱模板',
  dish_knowledge: '菜名知识库',
  breakfast: '早餐库',
  fruit: '水果库',
  beverage: '饮品库',
  dessert: '甜品库',
  snack: '零食库',
  local_snack: '地方小吃库',
  brand_food: '连锁品牌库',
  prepared_food_inferred: '成品食物推断',
  ingredient_dictionary: '单一食材库',
}

/** 首屏同步库命中且为精确匹配时可短路，无需加载大库 */
export function isHighConfidenceSyncHit(match: FoodSearchMatch): boolean {
  if (match.matchType === 'exact_name' || match.matchType === 'exact_alias') {
    return (
      match.source === 'breakfast' ||
      match.source === 'fruit' ||
      match.source === 'beverage' ||
      match.source === 'recipe_template' ||
      match.source === 'ingredient_dictionary' ||
      match.source === 'prepared_food_inferred'
    )
  }
  return false
}

export function isSingleItemMatch(match: FoodSearchMatch): boolean {
  return (
    match.source === 'breakfast' ||
    match.source === 'fruit' ||
    match.source === 'beverage' ||
    match.source === 'dessert' ||
    match.source === 'snack' ||
    match.source === 'local_snack' ||
    match.source === 'brand_food' ||
    match.source === 'prepared_food_inferred' ||
    match.source === 'ingredient_dictionary'
  )
}

export function getSingleItemNutritionPer100g(
  match: FoodSearchMatch,
): NutritionPer100g | null {
  if (match.prepared) {
    return {
      kcal: match.prepared.kcalPer100g,
      protein: 0,
      fat: 0,
      carbs: match.prepared.isPer100ml
        ? 0
        : Math.round(match.prepared.kcalPer100g / 4),
    }
  }
  if (match.breakfast) {
    return {
      kcal: match.breakfast.kcal,
      protein: match.breakfast.protein,
      fat: match.breakfast.fat,
      carbs: match.breakfast.carb,
    }
  }
  if (match.fruit) {
    return {
      kcal: match.fruit.kcalPer100g,
      protein: match.fruit.protein,
      fat: match.fruit.fat,
      carbs: match.fruit.carb,
    }
  }
  if (match.beverage) {
    return {
      kcal: match.beverage.kcalPer100ml,
      protein: 0,
      fat: 0,
      carbs: match.beverage.kcalPer100ml > 0 ? match.beverage.kcalPer100ml / 4 : 0,
    }
  }
  if (match.packaged) {
    return {
      kcal: match.packaged.kcal,
      protein: match.packaged.protein,
      fat: match.packaged.fat,
      carbs: match.packaged.carbs,
    }
  }
  if (match.dictionary) {
    return getEntryNutrition(match.dictionary)
  }
  return null
}

function getSingleItemOptionalNutrients(
  match: FoodSearchMatch,
): Pick<Ingredient, 'sugarPer100g' | 'fiberPer100g'> {
  if (match.fruit) {
    return {
      sugarPer100g: match.fruit.sugar,
      fiberPer100g: match.fruit.fiber,
    }
  }
  if (match.packaged) {
    const extra: Pick<Ingredient, 'sugarPer100g' | 'fiberPer100g'> = {}
    if (match.packaged.sugar !== undefined) {
      extra.sugarPer100g = match.packaged.sugar
    }
    if (match.packaged.fiber !== undefined) {
      extra.fiberPer100g = match.packaged.fiber
    }
    return extra
  }
  return {}
}

export function buildSingleItemIngredients(
  match: FoodSearchMatch,
  weightG: number,
): Ingredient[] | null {
  const nutrition = getSingleItemNutritionPer100g(match)
  if (!nutrition) return null

  return [
    {
      id: createId(),
      name: match.matchedItemName,
      weightG,
      type: '主料',
      fromLibrary: true,
      source: match.source === 'prepared_food_inferred' ? 'inferred' : 'local',
      kcalPer100g: nutrition.kcal,
      proteinPer100g: nutrition.protein,
      fatPer100g: nutrition.fat,
      carbsPer100g: nutrition.carbs,
      ...getSingleItemOptionalNutrients(match),
    },
  ]
}

export function logFoodSearchDebug(payload: {
  inputName: string
  matchedSource: string | null
  matchedItemName: string | null
  matchedAliases?: string[]
  finalIngredients?: Ingredient[]
}): void {
  console.log('[calorie-tool:search]', payload)
}
