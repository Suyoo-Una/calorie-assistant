import { DISH_KNOWLEDGE_DATA } from './dishKnowledgeBaseData'
import type { DishKnowledge, DishKnowledgeIngredient, IngredientType } from '../types'

/** 中餐菜名知识库分类标识 */
export const CHINESE_DISH_CATEGORY = 'chinese' as const

/**
 * 中餐菜品知识库（500+ 道真实菜名，由 scripts/generate-dish-knowledge.mjs 生成）
 * 计算层仍通过 src/dishKnowledgeBase.ts 访问，此处仅作数据层入口。
 */
export const CHINESE_DISH_DATABASE: readonly DishKnowledge[] = DISH_KNOWLEDGE_DATA

export function getChineseDishCount(): number {
  return CHINESE_DISH_DATABASE.length
}

/** 食材默认重量比例（ratioWeight 即 defaultWeightRatio） */
export interface DishWeightRatio {
  foodName: string
  defaultWeightRatio: number
  category: IngredientType
}

/** 提取菜品的 defaultWeightRatio 分配 */
export function getDefaultWeightRatios(
  dish: DishKnowledge,
): DishWeightRatio[] {
  return dish.ingredients.map((ing: DishKnowledgeIngredient) => ({
    foodName: ing.foodName,
    defaultWeightRatio: ing.ratioWeight,
    category: ing.category,
  }))
}

/** 按菜系统计 */
export function getChineseDishCountByCuisine(): Record<string, number> {
  const stats: Record<string, number> = {}
  for (const dish of CHINESE_DISH_DATABASE) {
    stats[dish.cuisineType] = (stats[dish.cuisineType] ?? 0) + 1
  }
  return stats
}
