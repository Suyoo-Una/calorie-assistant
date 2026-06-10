import type { CookingMethod, Ingredient, YieldBasisEntry } from './types'

/** 出成率制作方式分组（炒 / 炖 / 煮） */
export type YieldMethodGroup = '炒' | '炖' | '煮'

export type IngredientYieldProfileKey =
  | 'high_water_vegetable'
  | 'regular_vegetable'

const HIGH_WATER_VEGETABLE_NAMES = [
  '冬瓜',
  '黄瓜',
  '丝瓜',
  '西葫芦',
  '大白菜',
] as const

const REGULAR_VEGETABLE_NAMES = ['菠菜', '油麦菜', '生菜', '青椒'] as const

/** 高含水蔬菜：炒 / 炖 / 煮 */
const HIGH_WATER_YIELDS: Record<YieldMethodGroup, number> = {
  炒: 0.95,
  炖: 1.0,
  煮: 1.05,
}

/** 普通蔬菜：炒 / 煮（炖与煮同） */
const REGULAR_VEG_YIELDS: Partial<Record<YieldMethodGroup, number>> = {
  炒: 0.85,
  煮: 0.95,
  炖: 0.95,
}

const EXACT_NAME_PROFILE: Record<string, IngredientYieldProfileKey> = {
  ...Object.fromEntries(
    HIGH_WATER_VEGETABLE_NAMES.map((n) => [n, 'high_water_vegetable' as const]),
  ),
  ...Object.fromEntries(
    REGULAR_VEGETABLE_NAMES.map((n) => [n, 'regular_vegetable' as const]),
  ),
}

/** 将 App 制作方式映射到出成率分组 */
export function cookingMethodToYieldGroup(
  method: CookingMethod,
): YieldMethodGroup | null {
  switch (method) {
    case '炒':
    case '煎':
      return '炒'
    case '清蒸':
      return '炖'
    case '水煮':
      return '煮'
    default:
      return null
  }
}

function resolveVegetableProfileKey(name: string): IngredientYieldProfileKey | null {
  const trimmed = name.trim()
  if (EXACT_NAME_PROFILE[trimmed]) return EXACT_NAME_PROFILE[trimmed]

  for (const veg of HIGH_WATER_VEGETABLE_NAMES) {
    if (trimmed.includes(veg)) return 'high_water_vegetable'
  }
  for (const veg of REGULAR_VEGETABLE_NAMES) {
    if (trimmed.includes(veg)) return 'regular_vegetable'
  }

  return null
}

function getVegetableProfileYield(
  profileKey: IngredientYieldProfileKey,
  group: YieldMethodGroup | null,
): number | null {
  if (!group) return null

  if (profileKey === 'high_water_vegetable') {
    return HIGH_WATER_YIELDS[group]
  }

  if (profileKey === 'regular_vegetable') {
    return REGULAR_VEG_YIELDS[group] ?? null
  }

  return null
}

/** 蔬菜档案出成率；肉类由 meatProfiles.ts 处理 */
export function getProfileYieldFactor(
  ingredientName: string,
  method: CookingMethod,
): number | null {
  const profileKey = resolveVegetableProfileKey(ingredientName)
  if (!profileKey) return null

  if (method === '凉拌') return 1

  const group = cookingMethodToYieldGroup(method)
  return getVegetableProfileYield(profileKey, group)
}

/** 生成熟重估算依据列表（主料/配菜，含档案或类别出成率） */
export function buildYieldBasis(
  ingredients: Ingredient[],
  getYieldFactor: (ingredient: Ingredient, method: CookingMethod) => number,
  method: CookingMethod,
): YieldBasisEntry[] {
  return ingredients
    .filter(
      (item) =>
        item.weightG > 0 &&
        item.type !== '调料' &&
        item.type !== '油脂',
    )
    .map((item) => ({
      name: item.name,
      yieldFactor: getYieldFactor(item, method),
    }))
}

export function formatYieldBasis(entries: YieldBasisEntry[]): string {
  return entries
    .map((e) => `${e.name}(${formatYieldFactor(e.yieldFactor)})`)
    .join(' ')
}

function formatYieldFactor(value: number): string {
  const rounded = Math.round(value * 100) / 100
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2)
}
