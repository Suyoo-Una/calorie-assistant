import { createId } from '../createId'
import type { Ingredient, IngredientType } from '../types'

export interface CommonSeasoning {
  name: string
  kcalPer100g: number
}

export type SeasoningCategoryId =
  | 'oil'
  | 'sauce'
  | 'high_calorie'
  | 'basic'
  | 'deodorize'

export interface SeasoningCategory {
  id: SeasoningCategoryId
  label: string
  defaultExpanded: boolean
  items: CommonSeasoning[]
}

/** 高热量阈值（kcal/100g） */
export const HIGH_KCAL_THRESHOLD = 500

export function isHighKcalSeasoning(kcalPer100g: number): boolean {
  return kcalPer100g > HIGH_KCAL_THRESHOLD
}

export const SEASONING_CATEGORIES: SeasoningCategory[] = [
  {
    id: 'oil',
    label: '油脂类',
    defaultExpanded: true,
    items: [
      { name: '食用油', kcalPer100g: 899 },
      { name: '菜籽油', kcalPer100g: 899 },
      { name: '花生油', kcalPer100g: 899 },
      { name: '玉米油', kcalPer100g: 899 },
      { name: '橄榄油', kcalPer100g: 899 },
      { name: '猪油', kcalPer100g: 900 },
      { name: '牛油', kcalPer100g: 887 },
      { name: '黄油', kcalPer100g: 888 },
      { name: '香油', kcalPer100g: 899 },
      { name: '辣椒油', kcalPer100g: 900 },
    ],
  },
  {
    id: 'sauce',
    label: '酱料类',
    defaultExpanded: true,
    items: [
      { name: '生抽', kcalPer100g: 63 },
      { name: '老抽', kcalPer100g: 129 },
      { name: '蚝油', kcalPer100g: 114 },
      { name: '蒸鱼豉油', kcalPer100g: 78 },
      { name: '豆瓣酱', kcalPer100g: 185 },
      { name: '黄豆酱', kcalPer100g: 195 },
      { name: '甜面酱', kcalPer100g: 265 },
      { name: '番茄酱', kcalPer100g: 97 },
      { name: '沙拉酱', kcalPer100g: 724 },
      { name: '蛋黄酱', kcalPer100g: 680 },
      { name: '芝麻酱', kcalPer100g: 630 },
      { name: '花生酱', kcalPer100g: 588 },
    ],
  },
  {
    id: 'high_calorie',
    label: '增热量类',
    defaultExpanded: false,
    items: [
      { name: '白糖', kcalPer100g: 400 },
      { name: '冰糖', kcalPer100g: 397 },
      { name: '红糖', kcalPer100g: 389 },
      { name: '蜂蜜', kcalPer100g: 321 },
      { name: '淀粉', kcalPer100g: 350 },
      { name: '面粉', kcalPer100g: 344 },
    ],
  },
  {
    id: 'basic',
    label: '基础调味类',
    defaultExpanded: false,
    items: [
      { name: '盐', kcalPer100g: 0 },
      { name: '味精', kcalPer100g: 267 },
      { name: '鸡精', kcalPer100g: 250 },
      { name: '胡椒粉', kcalPer100g: 251 },
      { name: '十三香', kcalPer100g: 292 },
      { name: '五香粉', kcalPer100g: 320 },
      { name: '孜然粉', kcalPer100g: 431 },
      { name: '花椒粉', kcalPer100g: 258 },
      { name: '辣椒粉', kcalPer100g: 295 },
    ],
  },
  {
    id: 'deodorize',
    label: '去腥类',
    defaultExpanded: false,
    items: [
      { name: '料酒', kcalPer100g: 66 },
      { name: '米酒', kcalPer100g: 85 },
      { name: '黄酒', kcalPer100g: 66 },
      { name: '醋', kcalPer100g: 31 },
      { name: '陈醋', kcalPer100g: 31 },
      { name: '香醋', kcalPer100g: 31 },
    ],
  },
]

/** 扁平列表（兼容查找） */
export const COMMON_SEASONINGS: CommonSeasoning[] = SEASONING_CATEGORIES.flatMap(
  (cat) => cat.items,
)

export function findSeasoningByName(name: string): CommonSeasoning | undefined {
  return COMMON_SEASONINGS.find((s) => s.name === name)
}

function seasoningIngredientType(
  seasoning: CommonSeasoning,
  categoryId?: SeasoningCategoryId,
): IngredientType {
  if (categoryId === 'oil') return '油脂'
  if (
    seasoning.name.includes('油') &&
    !seasoning.name.includes('酱油') &&
    !seasoning.name.includes('蚝油')
  ) {
    return '油脂'
  }
  return '调料'
}

export function createCustomIngredient(
  name = '',
  kcalPer100g = 0,
  type: IngredientType = '调料',
  weightG = 1,
): Ingredient {
  return {
    id: createId(),
    name,
    weightG,
    type,
    fromLibrary: false,
    source: 'custom',
    needsManualKcal: false,
    kcalPer100g,
    proteinPer100g: 0,
    fatPer100g: kcalPer100g >= 800 ? 99 : 0,
    carbsPer100g: 0,
  }
}

/** 指定调料默认添加重量 (g) */
const EXPLICIT_SEASONING_WEIGHTS: Record<string, number> = {
  盐: 2,
  生抽: 5,
  蚝油: 5,
  白糖: 3,
  冰糖: 3,
  红糖: 3,
  食用油: 5,
  菜籽油: 5,
  花生油: 5,
  玉米油: 5,
  橄榄油: 5,
  猪油: 5,
  牛油: 5,
  黄油: 5,
  香油: 3,
  辣椒油: 3,
  料酒: 5,
  米酒: 5,
  黄酒: 5,
  醋: 5,
  陈醋: 5,
  香醋: 5,
  老抽: 5,
  蒸鱼豉油: 5,
  豆瓣酱: 5,
  黄豆酱: 5,
  甜面酱: 5,
  番茄酱: 5,
  芝麻酱: 5,
  花生酱: 5,
  蜂蜜: 5,
  淀粉: 5,
  面粉: 5,
}

export function getDefaultSeasoningWeight(name: string): number {
  if (EXPLICIT_SEASONING_WEIGHTS[name] != null) {
    return EXPLICIT_SEASONING_WEIGHTS[name]
  }
  if (name.includes('油') && !name.includes('酱油') && !name.includes('蚝油')) {
    return 5
  }
  if (name.includes('酱') || name.includes('豉油')) return 5
  if (/醋|酒/.test(name)) return 5
  if (/糖|蜜/.test(name)) return 3
  if (/粉|胡椒|辣椒|孜然|五香|十三香|味精|鸡精/.test(name)) return 2
  return 3
}

export function findSeasoningCategoryId(
  name: string,
): SeasoningCategoryId | undefined {
  for (const cat of SEASONING_CATEGORIES) {
    if (cat.items.some((item) => item.name === name)) return cat.id
  }
  return undefined
}

export function createQuickSeasoningIngredient(
  seasoning: CommonSeasoning,
  weightG = getDefaultSeasoningWeight(seasoning.name),
): Ingredient {
  const categoryId = findSeasoningCategoryId(seasoning.name)
  return createCustomIngredient(
    seasoning.name,
    seasoning.kcalPer100g,
    seasoningIngredientType(seasoning, categoryId),
    weightG,
  )
}
