import type { CookingMethod, Ingredient, IngredientType, YieldBasisEntry } from './types'
import {
  getEffectiveEdibleWeightG,
  getMeatYieldFactor,
} from './data/meatProfiles'
import {
  buildYieldBasis,
  getProfileYieldFactor,
} from './ingredientYieldProfiles'

export { buildYieldBasis, formatYieldBasis } from './ingredientYieldProfiles'

export type YieldCategory =
  | 'vegetable'
  | 'lean_meat'
  | 'meat'
  | 'seafood'
  | 'staple'
  | 'seasoning'

/** 油脂类按制作方式的吸油率（计入成品熟重与热量） */
export const OIL_ABSORPTION: Record<CookingMethod, number> = {
  凉拌: 1.0,
  炒: 0.7,
  煎: 0.8,
  油炸: 0.2,
  清蒸: 0.05,
  水煮: 0.05,
  空气炸: 0.1,
}

const SEAFOOD_PATTERN =
  /虾|虾仁|鱼|蟹|贝|蛤|鲍|鱿|墨鱼|带鱼|鲈鱼|三文鱼|扇贝|花甲|蛏|海参|海带|紫菜/

const LEAN_MEAT_PATTERN = /瘦|里脊|鸡胸|牛腱|腱子|后腿/

const VEGETABLE_PATTERN =
  /菜|瓜|豆|茄|菇|菌|笋|芽|花|芹|葱|蒜(?!苗)|姜|萝卜|土豆|马铃薯|番茄|西红柿|青椒|辣椒|菠菜|生菜|白菜|西兰花|木耳|黄瓜|冬瓜|南瓜|莲藕|山药|芋头|洋葱/

const STAPLE_PATTERN = /饭|面|粉|馒头|面条|米粉|饼|饺子|馄饨|包子|年糕|粉丝|河粉|乌冬|意面|米饭|糯米/

/** 按制作方式与食材类别的出成率（生重 → 熟重） */
const YIELD_BY_METHOD: Record<
  CookingMethod,
  Record<YieldCategory, number>
> = {
  炒: {
    vegetable: 0.85,
    lean_meat: 0.75,
    meat: 0.75,
    seafood: 0.85,
    staple: 0.9,
    seasoning: 1,
  },
  煎: {
    vegetable: 0.85,
    lean_meat: 0.75,
    meat: 0.75,
    seafood: 0.85,
    staple: 0.9,
    seasoning: 1,
  },
  水煮: {
    vegetable: 0.95,
    lean_meat: 0.9,
    meat: 0.9,
    seafood: 0.9,
    staple: 0.95,
    seasoning: 1,
  },
  清蒸: {
    vegetable: 0.95,
    lean_meat: 0.9,
    meat: 0.9,
    seafood: 0.9,
    staple: 0.95,
    seasoning: 1,
  },
  油炸: {
    vegetable: 0.75,
    lean_meat: 0.8,
    meat: 0.8,
    seafood: 0.8,
    staple: 0.85,
    seasoning: 1,
  },
  空气炸: {
    vegetable: 0.8,
    lean_meat: 0.82,
    meat: 0.82,
    seafood: 0.82,
    staple: 0.88,
    seasoning: 1,
  },
  凉拌: {
    vegetable: 1,
    lean_meat: 1,
    meat: 1,
    seafood: 1,
    staple: 1,
    seasoning: 1,
  },
}

function round(value: number, digits = 1): number {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

export function classifyYieldCategory(
  name: string,
  type: IngredientType,
): YieldCategory {
  if (type === '调料' || type === '油脂') return 'seasoning'
  if (SEAFOOD_PATTERN.test(name)) return 'seafood'
  if (LEAN_MEAT_PATTERN.test(name)) return 'lean_meat'
  if (STAPLE_PATTERN.test(name)) return 'staple'
  if (type === '配菜' || VEGETABLE_PATTERN.test(name)) return 'vegetable'
  if (type === '主料') return 'meat'
  return 'seasoning'
}

export function getYieldFactor(
  method: CookingMethod,
  category: YieldCategory,
): number {
  return YIELD_BY_METHOD[method][category]
}

export function getIngredientYieldFactor(
  ingredient: Ingredient,
  method: CookingMethod,
): number {
  if (ingredient.type === '调料') return 1

  const meatYield = getMeatYieldFactor(
    ingredient.name,
    method,
    ingredient.meatProfileId,
  )
  if (meatYield != null) return meatYield

  const profileYield = getProfileYieldFactor(ingredient.name, method)
  if (profileYield != null) return profileYield

  const category = classifyYieldCategory(ingredient.name, ingredient.type)
  return getYieldFactor(method, category)
}

export function getIngredientYieldBasis(
  ingredients: Ingredient[],
  method: CookingMethod,
): YieldBasisEntry[] {
  return buildYieldBasis(ingredients, getIngredientYieldFactor, method)
}

/** 单食材生重 → 成品中的熟重贡献 */
export function cookedWeightFromRaw(
  ingredient: Ingredient,
  method: CookingMethod,
): number {
  if (ingredient.type === '油脂') {
    return ingredient.weightG * OIL_ABSORPTION[method]
  }
  const edibleRaw = getEffectiveEdibleWeightG(ingredient)
  return edibleRaw * getIngredientYieldFactor(ingredient, method)
}

/** 由生食材列表估算成品熟重 */
export function computeFinishedWeightFromRaw(
  ingredients: Ingredient[],
  method: CookingMethod,
): number {
  const total = ingredients.reduce(
    (sum, item) => sum + cookedWeightFromRaw(item, method),
    0,
  )
  return round(total)
}

/** 由成品熟重食材反推生重（用于模板换算） */
export function rawWeightFromCooked(
  ingredient: Ingredient,
  method: CookingMethod,
): number {
  if (ingredient.weightG <= 0) return 0
  if (ingredient.type === '油脂') {
    const rate = OIL_ABSORPTION[method]
    return rate > 0 ? ingredient.weightG / rate : ingredient.weightG
  }
  const yieldFactor = getIngredientYieldFactor(ingredient, method)
  const edibleRate = ingredient.edibleRate ?? 1
  if (yieldFactor <= 0 || edibleRate <= 0) return ingredient.weightG
  const edibleRaw = ingredient.weightG / yieldFactor
  return edibleRaw / edibleRate
}

/** 由熟重食材列表反推总生重 */
export function computeRawWeightFromCooked(
  ingredients: Ingredient[],
  method: CookingMethod,
): number {
  const total = ingredients.reduce(
    (sum, item) => sum + rawWeightFromCooked(item, method),
    0,
  )
  return round(total)
}
