import type {
  CookingMethod,
  Ingredient,
  IngredientType,
  OptionalNutrientSummary,
} from './types'
import { OIL_ABSORPTION } from './yieldFactors'

function round(value: number, digits = 1): number {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

function getAbsorptionRate(type: IngredientType, method: CookingMethod): number {
  if (type === '油脂') return OIL_ABSORPTION[method]
  return 1
}

function nutrientAmount(
  ingredient: Ingredient,
  per100g: number,
  method: CookingMethod,
): number {
  const effectiveWeight = ingredient.weightG * (ingredient.edibleRate ?? 1)
  const ratio = effectiveWeight / 100
  const absorption = getAbsorptionRate(ingredient.type, method)
  return per100g * ratio * absorption
}

const EMPTY_NUTRIENT: OptionalNutrientSummary = {
  valueG: null,
  coverage: 'none',
  missingItems: [],
}

/**
 * 部分汇总可选营养素（糖/纤维）：有数据的食材参与求和，缺失项记入 missingItems。
 */
export function aggregateOptionalNutrient(
  ingredients: Ingredient[],
  field: 'sugarPer100g' | 'fiberPer100g',
  cookingMethod: CookingMethod,
): OptionalNutrientSummary {
  const valid = ingredients.filter(
    (item) =>
      item.weightG > 0 && !item.needsManualKcal && item.kcalPer100g > 0,
  )
  if (valid.length === 0) return { ...EMPTY_NUTRIENT }

  let sum = 0
  let withData = 0
  const missingItems: string[] = []

  for (const item of valid) {
    const per100g = item[field]
    if (per100g === undefined) {
      missingItems.push(item.name)
    } else {
      withData++
      sum += nutrientAmount(item, per100g, cookingMethod)
    }
  }

  if (withData === 0) {
    return { ...EMPTY_NUTRIENT }
  }

  const valueG = round(sum, 1)
  if (withData === valid.length) {
    return { valueG, coverage: 'complete', missingItems: [] }
  }
  return { valueG, coverage: 'partial', missingItems }
}

/** 减脂相关提示（基于已汇总的营养素，不估算缺失项） */
export function buildNutritionTips(input: {
  totalKcal: number
  proteinG: number
  fatG: number
  sugar: OptionalNutrientSummary
}): string[] {
  const tips: string[] = []
  const { totalKcal, proteinG, fatG, sugar } = input

  if (totalKcal > 0) {
    const proteinKcal = proteinG * 4
    const fatKcal = fatG * 9
    if (proteinKcal / totalKcal < 0.15) {
      tips.push('蛋白质偏低')
    }
    if (fatKcal / totalKcal > 0.35) {
      tips.push('脂肪偏高')
    }
  }

  if (sugar.coverage === 'partial') {
    tips.push('糖数据不完整，实际可能更高。')
  }

  if (
    (sugar.coverage === 'complete' || sugar.coverage === 'partial') &&
    sugar.valueG != null &&
    sugar.valueG > 25
  ) {
    tips.push('糖含量偏高')
  }

  return tips
}

export function formatNutrientSummary(summary: OptionalNutrientSummary): string {
  if (summary.coverage === 'none' || summary.valueG == null) {
    return '暂无数据'
  }
  if (summary.coverage === 'partial') {
    return `${summary.valueG} g（部分数据）`
  }
  return `${summary.valueG} g`
}
