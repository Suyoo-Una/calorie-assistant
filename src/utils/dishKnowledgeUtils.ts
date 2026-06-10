import type { CookingMethod, DishKnowledge } from '../types'

export function dishDefaultMethod(dish: DishKnowledge): CookingMethod {
  return dish.defaultCookingMethod
}

export function dishConfidenceLabel(dish: DishKnowledge): string {
  if (dish.confidence >= 85) return '中高'
  if (dish.confidence >= 75) return '中高'
  return '中'
}

export function dishErrorRangePercent(dish: DishKnowledge): number {
  if (dish.confidence >= 85) return 18
  if (dish.confidence >= 75) return 20
  return 22
}
