import { createId } from './createId'
import { collectMeatWarnings } from './data/meatProfiles'
import { resolveFoodNutrition, resolvedFoodToIngredientMeta } from './foodResolver'
import {
  aggregateOptionalNutrient,
  buildNutritionTips,
} from './nutritionStats'
import type {
  CalculationResult,
  CookingMethod,
  Ingredient,
  IngredientType,
  OilBreakdownEntry,
  QuickCalculationResult,
  RecipeTemplate,
  WeightInputType,
} from './types'
import {
  computeFinishedWeightFromRaw,
  computeRawWeightFromCooked,
  getIngredientYieldBasis,
  OIL_ABSORPTION,
  rawWeightFromCooked,
} from './yieldFactors'

export { OIL_ABSORPTION } from './yieldFactors'

export const COOKING_METHODS: CookingMethod[] = [
  '凉拌',
  '清蒸',
  '水煮',
  '炒',
  '煎',
  '油炸',
  '空气炸',
]

export const INGREDIENT_TYPES: IngredientType[] = [
  '主料',
  '配菜',
  '调料',
  '油脂',
]

interface IngredientBreakdown {
  name: string
  type: IngredientType
  kcal: number
  protein: number
  fat: number
  carbs: number
}

function round(value: number, digits = 1): number {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

function getAbsorptionRate(type: IngredientType, method: CookingMethod): number {
  if (type === '油脂') return OIL_ABSORPTION[method]
  return 1
}

function getEffectiveWeightG(ingredient: Ingredient): number {
  return ingredient.weightG * (ingredient.edibleRate ?? 1)
}

function breakdownIngredient(
  ingredient: Ingredient,
  method: CookingMethod,
): IngredientBreakdown {
  const effectiveWeight = getEffectiveWeightG(ingredient)
  const ratio = effectiveWeight / 100
  const absorption = getAbsorptionRate(ingredient.type, method)

  return {
    name: ingredient.name,
    type: ingredient.type,
    kcal: ingredient.kcalPer100g * ratio * absorption,
    protein: ingredient.proteinPer100g * ratio * absorption,
    fat: ingredient.fatPer100g * ratio * absorption,
    carbs: ingredient.carbsPer100g * ratio * absorption,
  }
}

function buildOilBreakdown(
  ingredients: Ingredient[],
  method: CookingMethod,
): OilBreakdownEntry[] {
  return ingredients
    .filter(
      (item) =>
        item.type === '油脂' && item.weightG > 0 && item.kcalPer100g > 0,
    )
    .map((item) => {
      const rate = OIL_ABSORPTION[method]
      const absorbed = item.weightG * rate
      return {
        name: item.name,
        rawWeightG: round(item.weightG),
        absorptionRate: rate,
        absorbedWeightG: round(absorbed, 1),
        kcal: round((item.kcalPer100g * absorbed) / 100, 1),
      }
    })
}

function buildErrorRange(
  totalKcal: number,
  kcalPer100g: number,
  errorPercent: number,
) {
  const margin = totalKcal * errorPercent
  const marginPer100 = kcalPer100g * errorPercent
  return {
    percent: round(errorPercent * 100, 0),
    totalMin: round(totalKcal - margin, 1),
    totalMax: round(totalKcal + margin, 1),
    per100Min: round(kcalPer100g - marginPer100, 1),
    per100Max: round(kcalPer100g + marginPer100, 1),
  }
}

/** 根据模板 + 后台食材解析，生成食材列表 */
export async function buildIngredientsFromTemplate(
  template: RecipeTemplate,
  weightG: number,
  cookingMethod: CookingMethod,
  weightInputType: WeightInputType = 'cooked',
): Promise<Ingredient[]> {
  const scale =
    weightInputType === 'cooked'
      ? weightG / template.referenceWeightG
      : undefined

  const ingredients: Ingredient[] = []

  for (const item of template.ingredients) {
    let weight =
      weightInputType === 'cooked'
        ? round(item.weightG * scale!, 1)
        : item.weightG

    const resolved = await resolveFoodNutrition(item.foodName)

    const base: Omit<Ingredient, 'id'> = resolved
      ? {
          weightG: weight,
          type: item.category,
          ...resolvedFoodToIngredientMeta(resolved),
        }
      : {
          name: item.foodName,
          weightG: weight,
          type: item.category,
          fromLibrary: false,
          source: 'manual',
          needsManualKcal: true,
          kcalPer100g: 0,
          proteinPer100g: 0,
          fatPer100g: 0,
          carbsPer100g: 0,
        }

    ingredients.push({ id: createId(), ...base })
  }

  if (weightInputType === 'raw') {
    const cookedAtRef = ingredients.map((ing) => ({ ...ing }))
    const rawAtRef = cookedAtRef.map((ing) => ({
      ...ing,
      weightG: round(rawWeightFromCooked(ing, cookingMethod)),
    }))
    const totalRawAtRef = rawAtRef.reduce((s, i) => s + i.weightG, 0)
    const rawScale = totalRawAtRef > 0 ? weightG / totalRawAtRef : 1
    return rawAtRef.map((ing) => ({
      ...ing,
      weightG: round(ing.weightG * rawScale),
    }))
  }

  return ingredients
}

export function calculateCalories(
  dishName: string,
  inputWeightG: number,
  ingredients: Ingredient[],
  cookingMethod: CookingMethod,
  templateErrorRange?: number,
  weightInputType: WeightInputType = 'cooked',
): CalculationResult | null {
  const weighted = ingredients.filter((item) => item.weightG > 0)
  const valid = ingredients.filter(
    (item) => item.weightG > 0 && !item.needsManualKcal && item.kcalPer100g > 0,
  )
  if (!dishName.trim() || inputWeightG <= 0 || valid.length === 0) {
    return null
  }

  const breakdowns = valid.map((item) =>
    breakdownIngredient(item, cookingMethod),
  )

  const totalKcal = breakdowns.reduce((sum, item) => sum + item.kcal, 0)
  const proteinG = breakdowns.reduce((sum, item) => sum + item.protein, 0)
  const fatG = breakdowns.reduce((sum, item) => sum + item.fat, 0)
  const carbsG = breakdowns.reduce((sum, item) => sum + item.carbs, 0)
  const sugar = aggregateOptionalNutrient(valid, 'sugarPer100g', cookingMethod)
  const fiber = aggregateOptionalNutrient(valid, 'fiberPer100g', cookingMethod)

  const rawWeightG =
    weightInputType === 'raw'
      ? round(weighted.reduce((s, i) => s + i.weightG, 0))
      : round(computeRawWeightFromCooked(weighted, cookingMethod))

  const finishedWeightG =
    weightInputType === 'raw'
      ? computeFinishedWeightFromRaw(weighted, cookingMethod)
      : inputWeightG

  if (finishedWeightG <= 0) return null

  const kcalPer100g = (totalKcal / finishedWeightG) * 100

  const topSources = [...breakdowns]
    .sort((a, b) => b.kcal - a.kcal)
    .slice(0, 3)
    .map((item) => ({
      name: item.name,
      type: item.type,
      kcal: round(item.kcal, 1),
      percentage: totalKcal > 0 ? round((item.kcal / totalKcal) * 100, 1) : 0,
    }))

  const errorPercent = templateErrorRange
    ? templateErrorRange / 100
    : 0.1

  const yieldBasis = getIngredientYieldBasis(weighted, cookingMethod)
  const oilBreakdown = buildOilBreakdown(weighted, cookingMethod)
  const warnings = collectMeatWarnings(weighted)

  return {
    dishName: dishName.trim(),
    finishedWeightG,
    rawWeightG,
    weightInputType,
    cookingMethod,
    totalKcal: round(totalKcal, 1),
    kcalPer100g: round(kcalPer100g, 1),
    proteinG: round(proteinG, 1),
    fatG: round(fatG, 1),
    carbsG: round(carbsG, 1),
    sugar,
    fiber,
    nutritionTips: buildNutritionTips({
      totalKcal: round(totalKcal, 1),
      proteinG: round(proteinG, 1),
      fatG: round(fatG, 1),
      sugar,
    }),
    topSources,
    errorRange: buildErrorRange(totalKcal, kcalPer100g, errorPercent),
    yieldBasis,
    oilBreakdown,
    warnings,
  }
}

export async function calculateFromTemplate(
  template: RecipeTemplate,
  weightG: number,
  cookingMethod: CookingMethod,
  existingIngredients?: Ingredient[],
  weightInputType: WeightInputType = 'cooked',
): Promise<QuickCalculationResult | null> {
  const ingredients =
    existingIngredients ??
    (await buildIngredientsFromTemplate(
      template,
      weightG,
      cookingMethod,
      weightInputType,
    ))

  const base = calculateCalories(
    template.recipeName,
    weightG,
    ingredients,
    cookingMethod,
    template.errorRange,
    weightInputType,
  )
  if (!base) return null

  return {
    ...base,
    matchedRecipe: template.recipeName,
    ingredients,
    fromTemplate: true,
    confidenceLevel: '高',
  }
}

export function hasUnresolvedIngredients(ingredients: Ingredient[]): boolean {
  return ingredients.some((item) => item.needsManualKcal)
}
