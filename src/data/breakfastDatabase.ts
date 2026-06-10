import type {
  BreakfastNutritionResult,
  BreakfastRecord,
} from './foodDatabaseTypes'
import { breakfastRecordToPackaged } from './foodDatabaseTypes'

export const BREAKFAST_CATEGORY = 'breakfast' as const

function b(
  name: string,
  defaultWeight: number,
  kcal: number,
  protein: number,
  fat: number,
  carb: number,
  aliases?: string[],
  tags?: string[],
): BreakfastRecord {
  return {
    name,
    aliases,
    defaultWeight,
    kcal,
    protein,
    fat,
    carb,
    tags: tags ?? ['早餐'],
  }
}

/**
 * 早餐营养库
 * - kcal / protein / fat / carb 均为每 100g
 * - defaultWeight 为常见单份重量，可直接用于热量计算
 */
export const BREAKFAST_DATABASE: readonly BreakfastRecord[] = [
  b('包子', 80, 210, 6.5, 5.5, 35.0, ['蒸包子', '大包子']),
  b('肉包', 80, 227, 7.5, 8.0, 32.0, ['肉包子', '猪肉包', '鲜肉包'], ['面点']),
  b('菜包', 80, 185, 5.5, 4.0, 31.0, ['菜包子', '素菜包', '青菜包'], ['面点']),
  b('馒头', 100, 223, 7.0, 1.1, 47.0, ['白馒头', '蒸馒头', '刀切馒头'], ['主食']),
  b('花卷', 80, 240, 7.5, 5.0, 42.0, ['葱油花卷', '油盐花卷'], ['面点']),
  b('烧麦', 35, 250, 8.0, 10.0, 30.0, ['烧卖', '鲜肉烧麦', '糯米烧麦'], ['面点']),
  b('油条', 50, 386, 8.0, 22.0, 42.0, ['油炸鬼', '大油条'], ['油炸']),
  b('豆浆', 300, 31, 3.0, 1.6, 1.8, ['甜豆浆', '原味豆浆', '现磨豆浆'], ['饮品']),
  b('豆腐脑', 300, 15, 1.9, 0.8, 0.5, ['豆花', '豆腐花', '咸豆花'], ['豆制品']),
  b('鸡蛋灌饼', 150, 220, 8.0, 10.0, 25.0, ['灌饼', '蛋饼'], ['饼类']),
  b('手抓饼', 120, 280, 6.0, 15.0, 30.0, ['台湾手抓饼', '葱油手抓饼'], ['饼类']),
  b('煎饼果子', 200, 180, 6.0, 8.0, 22.0, ['煎饼', '天津煎饼果子', '果子'], ['饼类']),
  b('茶叶蛋', 50, 144, 13.3, 8.8, 2.8, ['茶鸡蛋', '卤蛋'], ['蛋类']),
  b('水煮蛋', 50, 144, 13.3, 8.8, 2.8, ['白煮蛋', '煮鸡蛋', '鸡蛋'], ['蛋类']),
  b('全麦面包', 50, 250, 10.0, 3.5, 45.0, ['全麦吐司', '全麦片'], ['西式']),
  b('贝果', 80, 260, 10.0, 2.0, 50.0, ['bagel', '百吉饼'], ['西式']),
  b('燕麦片', 40, 367, 15.0, 6.7, 61.0, ['即食燕麦', '燕麦', '快熟燕麦'], ['西式']),
  b('希腊酸奶', 150, 97, 9.0, 5.0, 3.6, ['希腊优格', '浓稠酸奶'], ['乳制品']),
  b('牛奶', 250, 54, 3.0, 3.2, 3.4, ['纯牛奶', '鲜牛奶', '全脂牛奶'], ['乳制品']),
]

/** 供 foodRegistry 索引的 PackagedFoodRecord 视图 */
export const BREAKFAST_PACKAGED_DATABASE = BREAKFAST_DATABASE.map(
  breakfastRecordToPackaged,
)

export function getBreakfastCount(): number {
  return BREAKFAST_DATABASE.length
}

function normalizeTerm(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, '')
}

/** 按名称或别名精确查找早餐 */
export function findBreakfast(name: string): BreakfastRecord | undefined {
  const query = normalizeTerm(name)
  if (!query) return undefined

  for (const item of BREAKFAST_DATABASE) {
    if (normalizeTerm(item.name) === query) return item
  }
  for (const item of BREAKFAST_DATABASE) {
    if (item.aliases?.some((alias) => normalizeTerm(alias) === query)) {
      return item
    }
  }
  return undefined
}

/** 模糊搜索早餐 */
export function searchBreakfast(keyword: string, limit = 10): BreakfastRecord[] {
  const query = normalizeTerm(keyword)
  if (!query) return []

  const scored = BREAKFAST_DATABASE.map((item) => {
    const terms = [item.name, ...(item.aliases ?? [])]
    let score = 0
    for (const term of terms) {
      const n = normalizeTerm(term)
      if (n === query) score = 100
      else if (n.startsWith(query)) score = Math.max(score, 80)
      else if (n.includes(query)) score = Math.max(score, 60)
      else if (query.includes(n)) score = Math.max(score, 50)
    }
    return { item, score }
  })
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score)

  return scored.slice(0, limit).map((row) => row.item)
}

/** 按默认重量或指定重量直接计算早餐热量与宏量 */
export function calculateBreakfast(
  item: BreakfastRecord,
  weightG?: number,
): BreakfastNutritionResult {
  const w = weightG ?? item.defaultWeight
  const scale = w / 100

  return {
    name: item.name,
    weightG: w,
    kcalPer100g: item.kcal,
    proteinPer100g: item.protein,
    fatPer100g: item.fat,
    carbPer100g: item.carb,
    totalKcal: Math.round(item.kcal * scale),
    totalProtein: round1(item.protein * scale),
    totalFat: round1(item.fat * scale),
    totalCarb: round1(item.carb * scale),
  }
}

/** 按名称查找并直接计算（未命中返回 undefined） */
export function calculateBreakfastByName(
  name: string,
  weightG?: number,
): BreakfastNutritionResult | undefined {
  const item = findBreakfast(name)
  if (!item) return undefined
  return calculateBreakfast(item, weightG)
}

function round1(n: number): number {
  return Math.round(n * 10) / 10
}
