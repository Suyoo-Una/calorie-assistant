import { CHINESE_DISH_DATABASE } from './data/dishKnowledgeBase'
import type { DishKnowledge } from './types'

/** 中国菜名知识库（500+） */
export const DISH_KNOWLEDGE_BASE: DishKnowledge[] = [...CHINESE_DISH_DATABASE]

function normalizeName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, '')
}

function scoreDish(query: string, dish: DishKnowledge): number {
  const names = [dish.dishName, ...(dish.aliases ?? [])]
  let score = 0
  for (const n of names) {
    const normalized = normalizeName(n)
    if (normalized === query) score = Math.max(score, 100)
    else if (normalized.startsWith(query)) score = Math.max(score, 80)
    else if (query.startsWith(normalized)) score = Math.max(score, 75)
    else if (normalized.includes(query)) score = Math.max(score, 60)
    else if (query.includes(normalized)) score = Math.max(score, 50)
  }
  return score
}

/** 匹配顺序：精确菜名 → 精确别名 → 模糊 */
export function findDishKnowledge(name: string): DishKnowledge | undefined {
  const query = normalizeName(name)
  if (!query) return undefined

  const exactName = DISH_KNOWLEDGE_BASE.find(
    (dish) => normalizeName(dish.dishName) === query,
  )
  if (exactName) return exactName

  const exactAlias = DISH_KNOWLEDGE_BASE.find((dish) =>
    dish.aliases?.some((alias) => normalizeName(alias) === query),
  )
  if (exactAlias) return exactAlias

  const scored = DISH_KNOWLEDGE_BASE.map((dish) => ({
    dish,
    score: scoreDish(query, dish),
  }))
    .filter((item) => item.score >= 50)
    .sort((a, b) => b.score - a.score)

  return scored[0]?.dish
}

export function searchDishKnowledge(keyword: string, limit = 6): DishKnowledge[] {
  const query = normalizeName(keyword)
  if (!query) return []

  return DISH_KNOWLEDGE_BASE.map((dish) => ({
    dish,
    score: scoreDish(query, dish),
  }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.dish)
}

export function getDishKnowledgeCount(): number {
  return DISH_KNOWLEDGE_BASE.length
}

/** 若模板库已有同名精确匹配，则跳过知识库（模板优先） */
export function findDishKnowledgeAfterTemplate(
  name: string,
  templateMatched: boolean,
): DishKnowledge | undefined {
  if (templateMatched) return undefined
  return findDishKnowledge(name)
}

export {
  dishDefaultMethod,
  dishConfidenceLabel,
  dishErrorRangePercent,
} from './utils/dishKnowledgeUtils'
