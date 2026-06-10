import { BRAND_INDEX } from './brandIndex'
import { normalizeSearchTerm } from './searchUtils'

export type LazyDbKey = 'dish' | 'brand' | 'localSnack' | 'snack' | 'dessert'

export const ALL_LAZY_DB_KEYS: readonly LazyDbKey[] = [
  'dish',
  'brand',
  'localSnack',
  'snack',
  'dessert',
] as const

const loaded = new Set<LazyDbKey>()
const inflight = new Map<LazyDbKey, Promise<void>>()

async function loadOne(key: LazyDbKey): Promise<void> {
  if (loaded.has(key)) return
  const pending = inflight.get(key)
  if (pending) return pending

  const promise = (async () => {
    switch (key) {
      case 'dish':
        await import('./dishKnowledgeBase')
        await import('../dishKnowledgeBase')
        break
      case 'brand':
        await import('./brandFoodDatabase')
        await import('../brandFoodSuggestions')
        break
      case 'localSnack':
        await import('./localSnackDatabase')
        break
      case 'snack':
        await import('./snackDatabase')
        break
      case 'dessert':
        await import('./dessertDatabase')
        break
    }
    loaded.add(key)
  })()

  inflight.set(key, promise)
  try {
    await promise
  } finally {
    inflight.delete(key)
  }
}

/** 预加载指定大库（幂等，结果缓存） */
export async function preloadLazyDatabases(keys: readonly LazyDbKey[]): Promise<void> {
  await Promise.all(keys.map(loadOne))
}

/** 预加载全部大库（审计 / 全量对比用） */
export async function preloadAllLazyDatabases(): Promise<void> {
  await preloadLazyDatabases(ALL_LAZY_DB_KEYS)
}

export function isLazyDatabaseLoaded(key: LazyDbKey): boolean {
  return loaded.has(key)
}

export function getLoadedLazyDatabaseCount(): number {
  return loaded.size
}

function queryContainsBrandToken(input: string): boolean {
  const q = normalizeSearchTerm(input)
  for (const brand of BRAND_INDEX) {
    for (const term of [brand.brandName, ...brand.aliases]) {
      const tn = normalizeSearchTerm(term)
      if (tn.length >= 2 && q.includes(tn)) return true
    }
  }
  return false
}

function queryCharCount(input: string): number {
  return [...input.trim()].length
}

function isShortQuery(input: string): boolean {
  return queryCharCount(input) <= 3
}

const RECIPE_FEATURE_WORDS = [
  '炒',
  '煎',
  '炸',
  '炖',
  '烧',
  '焖',
  '煮',
  '蒸',
  '拌',
  '烤',
  '锅',
  '汤',
  '饭',
  '面',
  '粉',
  '堡',
  '卷',
  '包',
  '饺',
  '烧麦',
  '烧卖',
] as const

function hasRecipeFeatureWord(input: string): boolean {
  return RECIPE_FEATURE_WORDS.some((word) => input.includes(word))
}

function allowsRecipeDishFuzzyMatch(input: string): boolean {
  return queryCharCount(input) >= 4 || hasRecipeFeatureWord(input)
}

const BRAND_PRODUCT_TERMS = new Set(
  [
    '美式',
    '拿铁',
    '汉堡',
    '鸡腿堡',
    '牛肉堡',
    '鸡肉卷',
    '澳白',
    '卡布奇诺',
    '摩卡',
    '可乐',
    '雪碧',
    '奶茶',
    '瑞幸',
    '星巴克',
    '肯德基',
    '麦当劳',
  ].map(normalizeSearchTerm),
)

const LOCAL_SNACK_TRIGGERS = [
  '螺蛳粉',
  '螺丝粉',
  '螺狮粉',
  '麻辣烫',
  '麻辣香锅',
  '酸辣粉',
  '热干面',
  '重庆小面',
  '兰州拉面',
  '牛肉面',
  '黄焖鸡',
  '猪脚饭',
  '肉夹馍',
  '凉皮',
  '烧烤',
  '关东煮',
  '冰粉',
  '杨枝甘露',
  '手抓饼',
  '鸡蛋灌饼',
  '煎饼果子',
  '烤冷面',
  '炸鸡',
] as const

/** 根据输入推断需要加载的大库 */
export function detectLazyModules(input: string): LazyDbKey[] {
  const trimmed = input.trim()
  if (!trimmed) return []

  const q = normalizeSearchTerm(trimmed)
  const mods = new Set<LazyDbKey>()

  if (queryContainsBrandToken(trimmed)) {
    mods.add('brand')
  } else if ([...BRAND_PRODUCT_TERMS].some((t) => q.includes(t) || q === t)) {
    mods.add('brand')
  }

  if (allowsRecipeDishFuzzyMatch(trimmed)) {
    mods.add('dish')
  }

  if (
    LOCAL_SNACK_TRIGGERS.some((t) => q.includes(normalizeSearchTerm(t))) ||
    /(粉|面|饭|锅|串|小吃|米线|米粉)/.test(trimmed)
  ) {
    mods.add('localSnack')
  }

  if (/(薯片|坚果|饼干|巧克力|凤爪|辣条|零食|膨化)/.test(trimmed)) {
    mods.add('snack')
  }

  if (/(蛋糕|甜品|布丁|冰淇淋|雪糕|蛋挞|提拉米苏)/.test(trimmed)) {
    mods.add('dessert')
  }

  if (isShortQuery(trimmed) && !queryContainsBrandToken(trimmed) && mods.size === 0) {
    return []
  }

  if (mods.size === 0 && queryCharCount(trimmed) >= 3) {
    return [...ALL_LAZY_DB_KEYS]
  }

  return [...mods]
}
