import type { DictionaryEntry } from './ingredientDictionary'
import type { DishKnowledge, NutritionPer100g } from '../types'

/** 食物数据分类（与业务扩展方向一一对应） */
export type FoodCategory =
  | 'chinese' // 中餐
  | 'breakfast' // 早餐
  | 'fruit' // 水果
  | 'beverage' // 饮品
  | 'dessert' // 甜品
  | 'snack' // 零食
  | 'local_snack' // 地方小吃 / 外卖 / 夜宵
  | 'brand' // 连锁品牌
  | 'diet' // 减脂餐
  | 'ingredient' // 拆词食材词典

export type RegistryItemKind = 'food' | 'dish' | 'dictionary'

export interface FoodCategoryMeta {
  id: FoodCategory
  label: string
  description: string
}

/** 营养数据置信度 */
export type DataConfidence = 'official' | 'estimated' | 'user_contributed'

export const DATA_CONFIDENCE_LABELS: Record<DataConfidence, string> = {
  official: '官方',
  estimated: '估算',
  user_contributed: '待校对',
}

/** 各分类通用食物记录（非菜品），便于批量扩充 */
export interface PackagedFoodRecord {
  name: string
  aliases?: string[]
  kcal: number
  protein: number
  fat: number
  carbs: number
  /** 连锁品牌名，如「麦当劳」「瑞幸」 */
  brand?: string
  /** 菜单分类：汉堡/炸鸡/咖啡/奶茶等 */
  category?: string
  /** 常见单份重量 (g) 或容量 (ml)，可选 */
  servingG?: number
  /** 糖 g/100g 或 g/100ml */
  sugar?: number
  tags?: string[]
  notes?: string
  /** 膳食纤维 g/100g */
  fiber?: number
  /** 营养数据来源（兼容旧字段） */
  dataSource?: string
  dataConfidence?: DataConfidence
  sourceNote?: string
  /** 组合型食物（麻辣烫、烧烤等），结果为整体估算 */
  isComposite?: boolean
}

/** 连锁品牌食品专用记录（营养按每 100g 或每 100ml 计） */
export interface BrandFoodRecord {
  name: string
  aliases?: string[]
  brand: string
  category: string
  defaultWeight: number
  kcal: number
  protein: number
  fat: number
  carb: number
  sugar?: number
  tags?: string[]
  notes?: string
  dataSource?: string
  dataConfidence?: DataConfidence
  sourceNote?: string
}

/** BrandFoodRecord → PackagedFoodRecord，供 registry / 搜索统一索引 */
export function brandFoodRecordToPackaged(
  record: BrandFoodRecord,
): PackagedFoodRecord {
  const dataConfidence =
    record.dataConfidence ??
    (record.dataSource?.includes('官网') ? 'official' : 'estimated')
  const sourceNote =
    record.sourceNote ?? record.dataSource ?? DATA_CONFIDENCE_LABELS[dataConfidence]

  return {
    name: record.name,
    aliases: record.aliases,
    brand: record.brand,
    category: record.category,
    kcal: record.kcal,
    protein: record.protein,
    fat: record.fat,
    carbs: record.carb,
    sugar: record.sugar,
    servingG: record.defaultWeight,
    tags: [...(record.tags ?? []), record.category, record.brand],
    notes: record.notes,
    dataSource: record.dataSource,
    dataConfidence,
    sourceNote,
  }
}

/** 水果库专用记录（含糖、纤维与数据来源） */
export interface FruitRecord {
  name: string
  aliases?: string[]
  kcalPer100g: number
  protein: number
  fat: number
  carb: number
  /** 糖 g/100g */
  sugar: number
  fiber: number
  /** 营养数据来源，如「中国食物成分表」 */
  source: string
  servingG?: number
  tags?: string[]
}

/** FruitRecord → PackagedFoodRecord，供 registry 统一索引 */
export function fruitRecordToPackaged(record: FruitRecord): PackagedFoodRecord {
  return {
    name: record.name,
    aliases: record.aliases,
    kcal: record.kcalPer100g,
    protein: record.protein,
    fat: record.fat,
    carbs: record.carb,
    sugar: record.sugar,
    fiber: record.fiber,
    dataSource: record.source,
    servingG: record.servingG,
    tags: record.tags,
  }
}

/** 早餐库专用记录（含默认单份重量，营养按每 100g 计） */
export interface BreakfastRecord {
  name: string
  aliases?: string[]
  /** 常见单份重量 (g)，用于直接计算 */
  defaultWeight: number
  /** 每 100g 热量 (kcal) */
  kcal: number
  protein: number
  fat: number
  carb: number
  tags?: string[]
}

export interface BreakfastNutritionResult {
  name: string
  weightG: number
  kcalPer100g: number
  proteinPer100g: number
  fatPer100g: number
  carbPer100g: number
  totalKcal: number
  totalProtein: number
  totalFat: number
  totalCarb: number
}

/** BreakfastRecord → PackagedFoodRecord，供 registry 统一索引 */
export function breakfastRecordToPackaged(
  record: BreakfastRecord,
): PackagedFoodRecord {
  return {
    name: record.name,
    aliases: record.aliases,
    kcal: record.kcal,
    protein: record.protein,
    fat: record.fat,
    carbs: record.carb,
    servingG: record.defaultWeight,
    tags: record.tags,
  }
}

/** 饮品子分类 */
export type BeverageGroup = 'coffee' | 'milk_tea' | 'drink'

/** 杯型 */
export type BeverageCupSize = 'small' | 'medium' | 'large'

/** 饮品库专用记录（营养按每 100ml 计） */
export interface BeverageRecord {
  name: string
  aliases?: string[]
  group: BeverageGroup
  defaultCupSize: BeverageCupSize
  /** 默认杯型容量 (ml) */
  defaultVolume: number
  kcalPer100ml: number
  /** 可选：覆盖各杯型容量 (ml) */
  cupVolumes?: Partial<Record<BeverageCupSize, number>>
  tags?: string[]
}

export interface BeverageNutritionResult {
  name: string
  group: BeverageGroup
  cupSize: BeverageCupSize
  cupSizeLabel: string
  volumeMl: number
  kcalPer100ml: number
  totalKcal: number
}

/** BeverageRecord → PackagedFoodRecord，供 registry 统一索引 */
export function beverageRecordToPackaged(
  record: BeverageRecord,
): PackagedFoodRecord {
  return {
    name: record.name,
    aliases: record.aliases,
    kcal: record.kcalPer100ml,
    protein: 0,
    fat: 0,
    carbs: record.kcalPer100ml > 0 ? Math.round(record.kcalPer100ml / 4) : 0,
    servingG: record.defaultVolume,
    tags: [...(record.tags ?? []), record.group, '饮品'],
    notes: '营养按每 100ml 计',
  }
}

export interface BaseRegistryItem {
  /** 稳定 ID，格式 `{category}:{kind}:{normalizedName}` */
  id: string
  category: FoodCategory
  kind: RegistryItemKind
  name: string
  aliases?: string[]
  tags?: string[]
}

export interface FoodRegistryItem extends BaseRegistryItem {
  kind: 'food'
  nutrition: NutritionPer100g
  brand?: string
  servingG?: number
  /** 原始记录，便于后续扩展字段而不破坏 registry API */
  source: PackagedFoodRecord
}

export interface DishRegistryItem extends BaseRegistryItem {
  kind: 'dish'
  dish: DishKnowledge
}

export interface DictionaryRegistryItem extends BaseRegistryItem {
  kind: 'dictionary'
  entry: DictionaryEntry
}

export type RegistryItem =
  | FoodRegistryItem
  | DishRegistryItem
  | DictionaryRegistryItem

export interface RegistrySearchResult {
  item: RegistryItem
  score: number
  matchedTerm: string
}

export interface FindRegistryOptions {
  categories?: FoodCategory[]
  kinds?: RegistryItemKind[]
  /** 模糊匹配最低分，默认 50；设为 100 则仅精确匹配 */
  minScore?: number
}

export interface SearchRegistryOptions extends FindRegistryOptions {
  limit?: number
}

/** 数据源定义：每个 *Database.ts 对应一条 */
export interface FoodDataSource {
  category: FoodCategory
  kind: RegistryItemKind
  label: string
  /** 同步加载条目；后续可改为 async / dynamic import 以支持 5000+ 分块加载 */
  loadItems: () => RegistryItem[]
}
