import { RECIPE_TEMPLATES } from './recipeTemplates'
import {
  BRAND_FOOD_CATEGORY,
  BRAND_FOOD_DATABASE,
} from './data/brandFoodDatabase'
import {
  BREAKFAST_CATEGORY,
  BREAKFAST_PACKAGED_DATABASE,
} from './data/breakfastDatabase'
import {
  BEVERAGE_CATEGORY,
  BEVERAGE_PACKAGED_DATABASE,
} from './data/beverageDatabase'
import {
  CHINESE_DISH_CATEGORY,
  CHINESE_DISH_DATABASE,
} from './data/dishKnowledgeBase'
import { DESSERT_CATEGORY, DESSERT_DATABASE } from './data/dessertDatabase'
import { DIET_MEAL_CATEGORY, DIET_MEAL_DATABASE } from './data/dietMealDatabase'
import type {
  FindRegistryOptions,
  FoodCategory,
  FoodCategoryMeta,
  FoodDataSource,
  RegistryItem,
  RegistryItemKind,
  RegistrySearchResult,
  SearchRegistryOptions,
} from './data/foodDatabaseTypes'
import { FRUIT_CATEGORY, FRUIT_PACKAGED_DATABASE } from './data/fruitDatabase'
import {
  INGREDIENT_DICTIONARY,
} from './data/ingredientDictionary'
import { SNACK_CATEGORY, SNACK_DATABASE } from './data/snackDatabase'
import {
  LOCAL_SNACK_CATEGORY,
  LOCAL_SNACK_PACKAGED_DATABASE,
} from './data/localSnackDatabase'
import {
  dishToRegistryItem,
  dictionaryToRegistryItem,
  packagedFoodRecordsToItems,
} from './data/registryAdapters'
import {
  normalizeSearchTerm,
  scoreItemNames,
} from './data/searchUtils'

export type {
  FindRegistryOptions,
  FoodCategory,
  FoodCategoryMeta,
  FoodDataSource,
  FoodRegistryItem,
  DishRegistryItem,
  DictionaryRegistryItem,
  PackagedFoodRecord,
  RegistryItem,
  RegistryItemKind,
  RegistrySearchResult,
  SearchRegistryOptions,
} from './data/foodDatabaseTypes'

export {
  normalizeSearchTerm,
  scoreItemNames,
  scoreNameMatch,
} from './data/searchUtils'

/**
 * 已接入 foodRegistry / searchFoodByName 的数据源
 * - recipeTemplates：菜谱模板（优先于 registry 分类索引）
 * - 其余分类见 DATA_SOURCES
 */
export const REGISTERED_DATA_MODULES = {
  recipeTemplates: RECIPE_TEMPLATES,
  dishKnowledgeBase: CHINESE_DISH_DATABASE,
  ingredientDictionary: INGREDIENT_DICTIONARY,
  breakfastDatabase: BREAKFAST_PACKAGED_DATABASE,
  fruitDatabase: FRUIT_PACKAGED_DATABASE,
  beverageDatabase: BEVERAGE_PACKAGED_DATABASE,
  dessertDatabase: DESSERT_DATABASE,
  snackDatabase: SNACK_DATABASE,
  localSnackDatabase: LOCAL_SNACK_PACKAGED_DATABASE,
  brandFoodDatabase: BRAND_FOOD_DATABASE,
} as const

/** 分类元信息（供 UI / 路由使用） */
export const FOOD_CATEGORY_META: readonly FoodCategoryMeta[] = [
  { id: 'chinese', label: '中餐', description: '家常菜、地方菜知识库' },
  { id: 'breakfast', label: '早餐', description: '粥点、面点、早餐饮品' },
  { id: 'fruit', label: '水果', description: '新鲜水果与果切' },
  { id: 'beverage', label: '饮品', description: '咖啡、茶饮、饮料' },
  { id: 'dessert', label: '甜品', description: '中西式甜点' },
  { id: 'local_snack', label: '地方小吃', description: '早餐小吃、粉面、外卖、夜宵' },
  { id: 'snack', label: '零食', description: '膨化、坚果、肉干等' },
  { id: 'brand', label: '连锁品牌', description: '麦当劳、瑞幸等品牌单品' },
  { id: 'diet', label: '减脂餐', description: '轻食、低卡套餐' },
  { id: 'ingredient', label: '食材词典', description: '智能拆词用食材库' },
] as const

interface CategoryIndex {
  items: RegistryItem[]
  byExactName: Map<string, RegistryItem>
  byExactAlias: Map<string, RegistryItem>
}

const DEFAULT_FIND_MIN_SCORE = 50
const DEFAULT_SEARCH_MIN_SCORE = 1

/** 已注册数据源（新增分类时在此追加一条） */
const DATA_SOURCES: FoodDataSource[] = [
  {
    category: CHINESE_DISH_CATEGORY,
    kind: 'dish',
    label: '中餐知识库',
    loadItems: () => CHINESE_DISH_DATABASE.map(dishToRegistryItem),
  },
  {
    category: BREAKFAST_CATEGORY,
    kind: 'food',
    label: '早餐',
    loadItems: () =>
      packagedFoodRecordsToItems(
        BREAKFAST_PACKAGED_DATABASE,
        BREAKFAST_CATEGORY,
      ),
  },
  {
    category: FRUIT_CATEGORY,
    kind: 'food',
    label: '水果',
    loadItems: () =>
      packagedFoodRecordsToItems(FRUIT_PACKAGED_DATABASE, FRUIT_CATEGORY),
  },
  {
    category: BEVERAGE_CATEGORY,
    kind: 'food',
    label: '饮品',
    loadItems: () =>
      packagedFoodRecordsToItems(
        BEVERAGE_PACKAGED_DATABASE,
        BEVERAGE_CATEGORY,
      ),
  },
  {
    category: DESSERT_CATEGORY,
    kind: 'food',
    label: '甜品',
    loadItems: () =>
      packagedFoodRecordsToItems(DESSERT_DATABASE, DESSERT_CATEGORY),
  },
  {
    category: LOCAL_SNACK_CATEGORY,
    kind: 'food',
    label: '地方小吃',
    loadItems: () =>
      packagedFoodRecordsToItems(
        LOCAL_SNACK_PACKAGED_DATABASE,
        LOCAL_SNACK_CATEGORY,
      ),
  },
  {
    category: SNACK_CATEGORY,
    kind: 'food',
    label: '零食',
    loadItems: () => packagedFoodRecordsToItems(SNACK_DATABASE, SNACK_CATEGORY),
  },
  {
    category: BRAND_FOOD_CATEGORY,
    kind: 'food',
    label: '连锁品牌',
    loadItems: () =>
      packagedFoodRecordsToItems(BRAND_FOOD_DATABASE, BRAND_FOOD_CATEGORY),
  },
  {
    category: DIET_MEAL_CATEGORY,
    kind: 'food',
    label: '减脂餐',
    loadItems: () =>
      packagedFoodRecordsToItems(DIET_MEAL_DATABASE, DIET_MEAL_CATEGORY),
  },
  {
    category: 'ingredient',
    kind: 'dictionary',
    label: '食材词典',
    loadItems: () => INGREDIENT_DICTIONARY.map(dictionaryToRegistryItem),
  },
]

const sourceByCategory = new Map<FoodCategory, FoodDataSource>(
  DATA_SOURCES.map((source) => [source.category, source]),
)

const categoryIndices = new Map<FoodCategory, CategoryIndex>()
const loadedCategories = new Set<FoodCategory>()

function buildCategoryIndex(items: RegistryItem[]): CategoryIndex {
  const byExactName = new Map<string, RegistryItem>()
  const byExactAlias = new Map<string, RegistryItem>()

  for (const item of items) {
    const nameKey = normalizeSearchTerm(item.name)
    if (!byExactName.has(nameKey)) {
      byExactName.set(nameKey, item)
    }

    for (const alias of item.aliases ?? []) {
      const aliasKey = normalizeSearchTerm(alias)
      if (!byExactAlias.has(aliasKey)) {
        byExactAlias.set(aliasKey, item)
      }
    }
  }

  return { items, byExactName, byExactAlias }
}

function ensureCategoryLoaded(category: FoodCategory): CategoryIndex {
  const existing = categoryIndices.get(category)
  if (existing) return existing

  const source = sourceByCategory.get(category)
  if (!source) {
    const empty = buildCategoryIndex([])
    categoryIndices.set(category, empty)
    loadedCategories.add(category)
    return empty
  }

  const items = source.loadItems()
  const index = buildCategoryIndex(items)
  categoryIndices.set(category, index)
  loadedCategories.add(category)
  return index
}

function resolveCategories(categories?: FoodCategory[]): FoodCategory[] {
  if (categories && categories.length > 0) return categories
  return DATA_SOURCES.map((source) => source.category)
}

function matchesKind(item: RegistryItem, kinds?: RegistryItemKind[]): boolean {
  if (!kinds || kinds.length === 0) return true
  return kinds.includes(item.kind)
}

/** 返回所有已注册数据源定义 */
export function getRegisteredDataSources(): readonly FoodDataSource[] {
  return DATA_SOURCES
}

/** 按分类加载并返回条目（懒加载，首次访问时建索引） */
export function loadRegistryCategory(category: FoodCategory): RegistryItem[] {
  return [...ensureCategoryLoaded(category).items]
}

/** 批量预加载分类（可选，用于首屏预热） */
export function preloadRegistryCategories(categories: FoodCategory[]): void {
  for (const category of categories) {
    ensureCategoryLoaded(category)
  }
}

export function isRegistryCategoryLoaded(category: FoodCategory): boolean {
  return loadedCategories.has(category)
}

/** 按分类获取条目，等价于 loadRegistryCategory */
export function getRegistryItemsByCategory(
  category: FoodCategory,
): RegistryItem[] {
  return loadRegistryCategory(category)
}

/** 多分类合并获取 */
export function getRegistryItems(
  categories?: FoodCategory[],
): RegistryItem[] {
  const targetCategories = resolveCategories(categories)
  const merged: RegistryItem[] = []
  for (const category of targetCategories) {
    merged.push(...ensureCategoryLoaded(category).items)
  }
  return merged
}

/** 各分类条目数量（未加载的分类也会返回真实数量） */
export function getRegistryStats(): Record<FoodCategory, number> {
  const stats = {} as Record<FoodCategory, number>
  for (const source of DATA_SOURCES) {
    stats[source.category] = source.loadItems().length
  }
  return stats
}

/**
 * 精确查找：主名 → 别名 → 模糊（默认 minScore 50）
 * 命中多个时返回得分最高的一条。
 */
export function findRegistryItem(
  name: string,
  options?: FindRegistryOptions,
): RegistryItem | undefined {
  const query = normalizeSearchTerm(name)
  if (!query) return undefined

  const categories = resolveCategories(options?.categories)
  const kinds = options?.kinds
  const minScore = options?.minScore ?? DEFAULT_FIND_MIN_SCORE

  for (const category of categories) {
    const index = ensureCategoryLoaded(category)

    const exactName = index.byExactName.get(query)
    if (exactName && matchesKind(exactName, kinds)) {
      return exactName
    }

    const exactAlias = index.byExactAlias.get(query)
    if (exactAlias && matchesKind(exactAlias, kinds)) {
      return exactAlias
    }
  }

  const results = searchRegistry(name, {
    ...options,
    limit: 1,
    minScore,
  })
  return results[0]?.item
}

/**
 * 模糊搜索：支持主名、别名、包含匹配；按分数降序。
 */
export function searchRegistry(
  keyword: string,
  options?: SearchRegistryOptions,
): RegistrySearchResult[] {
  const query = normalizeSearchTerm(keyword)
  if (!query) return []

  const categories = resolveCategories(options?.categories)
  const kinds = options?.kinds
  const limit = options?.limit ?? 20
  const minScore = options?.minScore ?? DEFAULT_SEARCH_MIN_SCORE

  const results: RegistrySearchResult[] = []

  for (const category of categories) {
    const index = ensureCategoryLoaded(category)

    for (const item of index.items) {
      if (!matchesKind(item, kinds)) continue

      const { score, matchedTerm } = scoreItemNames(
        query,
        item.name,
        item.aliases,
      )
      if (score >= minScore) {
        results.push({ item, score, matchedTerm })
      }
    }
  }

  return results
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name, 'zh'))
    .slice(0, limit)
}

/** 仅精确匹配（主名或别名），不做模糊 */
export function findRegistryItemExact(
  name: string,
  options?: Omit<FindRegistryOptions, 'minScore'>,
): RegistryItem | undefined {
  const query = normalizeSearchTerm(name)
  if (!query) return undefined

  const categories = resolveCategories(options?.categories)
  const kinds = options?.kinds

  for (const category of categories) {
    const index = ensureCategoryLoaded(category)

    const exactName = index.byExactName.get(query)
    if (exactName && matchesKind(exactName, kinds)) {
      return exactName
    }

    const exactAlias = index.byExactAlias.get(query)
    if (exactAlias && matchesKind(exactAlias, kinds)) {
      return exactAlias
    }
  }

  return undefined
}

/** 注册额外数据源（运行时扩展，如后续从 JSON 分块加载） */
export function registerFoodDataSource(source: FoodDataSource): void {
  if (sourceByCategory.has(source.category)) {
    throw new Error(`Food category already registered: ${source.category}`)
  }

  DATA_SOURCES.push(source)
  sourceByCategory.set(source.category, source)

  if (loadedCategories.has(source.category)) {
    categoryIndices.delete(source.category)
    loadedCategories.delete(source.category)
  }
}
