import { RECIPE_TEMPLATE_DATA } from './recipeTemplateData'
import type { RecipeTemplate } from './types'

/** 中文菜谱模板库（100+） */
export const RECIPE_TEMPLATES: RecipeTemplate[] = RECIPE_TEMPLATE_DATA

function normalizeName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, '')
}

function scoreRecipe(query: string, recipe: RecipeTemplate): number {
  const names = [recipe.recipeName, ...(recipe.aliases ?? [])]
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

/** 匹配顺序：精确 recipeName → 精确 aliases → 模糊匹配 */
export function findRecipe(name: string): RecipeTemplate | undefined {
  const query = normalizeName(name)
  if (!query) return undefined

  const exactName = RECIPE_TEMPLATES.find(
    (recipe) => normalizeName(recipe.recipeName) === query,
  )
  if (exactName) return exactName

  const exactAlias = RECIPE_TEMPLATES.find((recipe) =>
    recipe.aliases?.some((alias) => normalizeName(alias) === query),
  )
  if (exactAlias) return exactAlias

  const scored = RECIPE_TEMPLATES.map((recipe) => ({
    recipe,
    score: scoreRecipe(query, recipe),
  }))
    .filter((item) => item.score >= 50)
    .sort((a, b) => b.score - a.score)

  return scored[0]?.recipe
}

export function searchRecipes(keyword: string, limit = 6): RecipeTemplate[] {
  const query = normalizeName(keyword)
  if (!query) return []

  return RECIPE_TEMPLATES.map((recipe) => ({
    recipe,
    score: scoreRecipe(query, recipe),
  }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.recipe)
}

/** 模板总数 */
export function getRecipeTemplateCount(): number {
  return RECIPE_TEMPLATES.length
}
