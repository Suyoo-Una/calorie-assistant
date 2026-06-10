import type {
  BeverageCupSize,
  BeverageGroup,
  BeverageNutritionResult,
  BeverageRecord,
} from './foodDatabaseTypes'
import { beverageRecordToPackaged } from './foodDatabaseTypes'

export const BEVERAGE_CATEGORY = 'beverage' as const

export const CUP_SIZE_LABELS: Record<BeverageCupSize, string> = {
  small: '小杯',
  medium: '中杯',
  large: '大杯',
}

/** 各子分类默认杯型容量 (ml) */
export const BEVERAGE_CUP_VOLUMES: Record<
  BeverageGroup,
  Record<BeverageCupSize, number>
> = {
  coffee: { small: 360, medium: 480, large: 600 },
  milk_tea: { small: 400, medium: 500, large: 700 },
  drink: { small: 330, medium: 500, large: 600 },
}

function v(
  name: string,
  group: BeverageGroup,
  kcalPer100ml: number,
  defaultVolume: number,
  defaultCupSize: BeverageCupSize = 'medium',
  aliases?: string[],
  cupVolumes?: Partial<Record<BeverageCupSize, number>>,
): BeverageRecord {
  return {
    name,
    aliases,
    group,
    defaultCupSize,
    defaultVolume,
    kcalPer100ml,
    cupVolumes,
    tags: [group === 'coffee' ? '咖啡' : group === 'milk_tea' ? '奶茶' : '饮料'],
  }
}

/**
 * 饮品营养库
 * - kcalPer100ml 为每 100 毫升热量
 * - 支持小/中/大杯自动换算容量与总热量
 */
export const BEVERAGE_DATABASE: readonly BeverageRecord[] = [
  // ===== 咖啡 =====
  v('美式', 'coffee', 2, 480, 'medium', [
    '美式咖啡',
    'Americano',
    '黑咖啡',
  ]),
  v('拿铁', 'coffee', 45, 480, 'medium', ['拿铁咖啡', 'Latte', 'latte']),
  v('澳白', 'coffee', 40, 360, 'small', [
    '澳白咖啡',
    'Flat White',
    '馥芮白',
  ]),
  v('卡布奇诺', 'coffee', 38, 360, 'small', ['Cappuccino', '卡布']),
  v('摩卡', 'coffee', 65, 480, 'medium', ['摩卡咖啡', 'Mocha', '巧克力摩卡']),
  v('生椰拿铁', 'coffee', 43, 480, 'medium', [
    '生椰拿铁咖啡',
    '椰云拿铁',
    '瑞幸生椰拿铁',
  ]),

  // ===== 奶茶 =====
  v('珍珠奶茶', 'milk_tea', 54, 500, 'medium', [
    '波霸奶茶',
    '奶茶',
    '黑糖珍珠奶茶',
  ]),
  v('芋泥波波', 'milk_tea', 68, 500, 'medium', [
    '芋泥奶茶',
    '芋泥鲜奶茶',
    '芋泥波波奶茶',
  ]),
  v('杨枝甘露', 'milk_tea', 55, 500, 'medium', [
    '杨枝甘露奶茶',
    '芒果杨枝甘露',
  ]),
  v('水果茶', 'milk_tea', 35, 500, 'medium', [
    '果茶',
    '鲜果茶',
    '满杯水果茶',
  ]),

  // ===== 饮料 =====
  v('可乐', 'drink', 42, 500, 'medium', ['可口可乐', 'Cola', 'cola']),
  v('雪碧', 'drink', 40, 500, 'medium', ['Sprite', '柠檬味汽水']),
  v('芬达', 'drink', 45, 500, 'medium', ['Fanta', '橙味汽水']),
  v('脉动', 'drink', 26, 500, 'medium', ['Mizone', '维生素饮料']),
  v('元气森林', 'drink', 0, 480, 'medium', [
    '元气森林气泡水',
    '0糖气泡水',
    '无糖苏打气泡水',
  ]),
  v('东方树叶', 'drink', 0, 500, 'medium', [
    '东方树叶乌龙茶',
    '农夫山泉东方树叶',
  ]),
  v('乌龙茶', 'drink', 0, 500, 'medium', [
    '瓶装乌龙茶',
    '三得利乌龙茶',
    '无糖乌龙茶',
  ]),
]

/** 供 foodRegistry 索引的 PackagedFoodRecord 视图 */
export const BEVERAGE_PACKAGED_DATABASE = BEVERAGE_DATABASE.map(
  beverageRecordToPackaged,
)

export function getBeverageCount(): number {
  return BEVERAGE_DATABASE.length
}

export function getBeveragesByGroup(
  group: BeverageGroup,
): readonly BeverageRecord[] {
  return BEVERAGE_DATABASE.filter((item) => item.group === group)
}

function normalizeTerm(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, '')
}

/** 按名称或别名精确查找饮品 */
export function findBeverage(name: string): BeverageRecord | undefined {
  const query = normalizeTerm(name)
  if (!query) return undefined

  for (const item of BEVERAGE_DATABASE) {
    if (normalizeTerm(item.name) === query) return item
  }
  for (const item of BEVERAGE_DATABASE) {
    if (item.aliases?.some((alias) => normalizeTerm(alias) === query)) {
      return item
    }
  }
  return undefined
}

/** 模糊搜索饮品 */
export function searchBeverages(
  keyword: string,
  limit = 10,
): BeverageRecord[] {
  const query = normalizeTerm(keyword)
  if (!query) return []

  const scored = BEVERAGE_DATABASE.map((item) => {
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

/** 解析杯型容量：优先 cupVolumes → 默认杯型用 defaultVolume → 分类默认表 */
export function getBeverageVolume(
  item: BeverageRecord,
  cupSize?: BeverageCupSize,
): { cupSize: BeverageCupSize; volumeMl: number } {
  const size = cupSize ?? item.defaultCupSize

  if (item.cupVolumes?.[size] != null) {
    return { cupSize: size, volumeMl: item.cupVolumes[size]! }
  }

  if (size === item.defaultCupSize) {
    return { cupSize: size, volumeMl: item.defaultVolume }
  }

  return {
    cupSize: size,
    volumeMl: BEVERAGE_CUP_VOLUMES[item.group][size],
  }
}

/** 按杯型计算饮品热量（未传杯型则用默认杯型与 defaultVolume） */
export function calculateBeverage(
  item: BeverageRecord,
  cupSize?: BeverageCupSize,
): BeverageNutritionResult {
  const { cupSize: size, volumeMl } = getBeverageVolume(item, cupSize)

  return {
    name: item.name,
    group: item.group,
    cupSize: size,
    cupSizeLabel: CUP_SIZE_LABELS[size],
    volumeMl,
    kcalPer100ml: item.kcalPer100ml,
    totalKcal: Math.round((item.kcalPer100ml * volumeMl) / 100),
  }
}

/** 一次返回小/中/大杯热量 */
export function calculateBeverageAllCupSizes(
  item: BeverageRecord,
): BeverageNutritionResult[] {
  return (['small', 'medium', 'large'] as const).map((size) =>
    calculateBeverage(item, size),
  )
}

/** 按名称查找并计算（未命中返回 undefined） */
export function calculateBeverageByName(
  name: string,
  cupSize?: BeverageCupSize,
): BeverageNutritionResult | undefined {
  const item = findBeverage(name)
  if (!item) return undefined
  return calculateBeverage(item, cupSize)
}

/** 杯型中文标签 → 枚举 */
export function parseCupSize(label: string): BeverageCupSize | undefined {
  const normalized = label.trim()
  if (normalized === '小杯' || normalized === '小') return 'small'
  if (normalized === '中杯' || normalized === '中') return 'medium'
  if (normalized === '大杯' || normalized === '大') return 'large'
  return undefined
}

/** 支持中文杯型标签直接计算，如 calculateBeverageByCupLabel('拿铁', '大杯') */
export function calculateBeverageByCupLabel(
  name: string,
  cupLabel: string,
): BeverageNutritionResult | undefined {
  const cupSize = parseCupSize(cupLabel)
  if (!cupSize) return undefined
  return calculateBeverageByName(name, cupSize)
}
