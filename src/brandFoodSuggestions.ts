import { BRAND_FOOD_DATABASE } from './data/brandFoodDatabase'
import {
  estimateToBrandRecord,
  getEstimatesForBrand,
} from './data/brandCategoryEstimates'
import {
  BRAND_INDEX,
  findBrandByQuery,
  getBrandIndexByName,
  isBrandModeQuery,
  type BrandIndexEntry,
} from './data/brandIndex'
import { brandFoodRecordToPackaged } from './data/foodDatabaseTypes'
import type { PackagedFoodRecord } from './data/foodDatabaseTypes'
import {
  DATA_CONFIDENCE_LABELS,
  type DataConfidence,
} from './data/foodDatabaseTypes'
import { normalizeSearchTerm, scoreItemNames } from './data/searchUtils'

export type FoodSuggestionKind = 'product' | 'brand_header' | 'view_more'

/** 品牌建议项（与 FoodSuggestion 兼容，避免循环依赖） */
export interface BrandSuggestionItem {
  id: string
  name: string
  displayName: string
  source: 'brand_food'
  category: string
  categoryTag: string
  sourceLabel: string
  kcalPer100g?: number
  originalData: PackagedFoodRecord
  rankTier: 1 | 2 | 3 | 4 | 5
  score: number
  kind: FoodSuggestionKind
  dataConfidence: DataConfidence
  confidenceLabel: string
}

export interface FoodSuggestionsResult {
  mode: 'brand' | 'category' | 'generic'
  items: BrandSuggestionItem[]
  brandHeader?: { brandName: string; label: string }
  totalCount: number
  hasMore: boolean
  viewMoreText?: string
}

interface ScoredBrandProduct {
  packaged: PackagedFoodRecord
  displayName: string
  score: number
  rankTier: 1 | 2 | 3 | 4 | 5
  dataConfidence: DataConfidence
}

interface CategoryDef {
  id: string
  /** 触发品类模式的查询词（归一化后匹配） */
  triggers: string[]
  /** 产品是否属于该品类 */
  matchProduct: (item: PackagedFoodRecord) => boolean
  /** 估算模板标签（如「美式咖啡」） */
  estimateLabel: string
  /** 参与召回的品牌类别 */
  brandCategories: Array<'coffee' | 'tea' | 'fast_food' | 'chinese_fast'>
}

const CATEGORY_DEFS: CategoryDef[] = [
  {
    id: 'americano',
    triggers: ['美式咖啡', '美式'],
    matchProduct: (item) => {
      const n = normalizeSearchTerm(item.name)
      return (
        (n.includes('美式') || n.includes('americano')) &&
        (item.category === '咖啡' || item.tags?.includes('咖啡') === true)
      )
    },
    estimateLabel: '美式咖啡',
    brandCategories: ['coffee'],
  },
  {
    id: 'latte',
    triggers: ['拿铁', 'latte'],
    matchProduct: (item) => {
      const n = normalizeSearchTerm(item.name)
      return n.includes('拿铁') || n.includes('latte')
    },
    estimateLabel: '拿铁',
    brandCategories: ['coffee'],
  },
  {
    id: 'milk_tea',
    triggers: ['奶茶'],
    matchProduct: (item) => {
      const n = normalizeSearchTerm(item.name)
      const cat = item.category ?? ''
      return (
        n.includes('奶茶') ||
        cat === '奶茶' ||
        item.tags?.includes('奶茶') === true
      )
    },
    estimateLabel: '奶茶类',
    brandCategories: ['tea'],
  },
  {
    id: 'lemon_tea',
    triggers: ['柠檬茶'],
    matchProduct: (item) => {
      const n = normalizeSearchTerm(item.name)
      return n.includes('柠檬茶') || n.includes('柠檬')
    },
    estimateLabel: '柠檬茶类',
    brandCategories: ['tea'],
  },
  {
    id: 'burger',
    triggers: ['汉堡', '鸡腿堡'],
    matchProduct: (item) => {
      const n = normalizeSearchTerm(item.name)
      const cat = item.category ?? ''
      return (
        n.includes('堡') ||
        cat === '汉堡' ||
        item.tags?.includes('汉堡') === true
      )
    },
    estimateLabel: '汉堡',
    brandCategories: ['fast_food'],
  },
]

function norm(s: string) {
  return normalizeSearchTerm(s)
}

function resolveConfidence(item: PackagedFoodRecord): DataConfidence {
  if (item.dataConfidence) return item.dataConfidence
  if (item.dataSource?.includes('官网')) return 'official'
  if (item.tags?.includes('估算')) return 'estimated'
  return 'estimated'
}

function confidenceLabel(c: DataConfidence): string {
  return DATA_CONFIDENCE_LABELS[c]
}

function formatProductDisplayName(
  item: PackagedFoodRecord,
  query?: string,
): string {
  const brand = item.brand ?? ''
  if (brand && !item.name.startsWith(`${brand} ·`)) {
    return `${brand} · ${item.name}`
  }
  if (query) {
    const { score } = scoreItemNames(query, item.name, item.aliases)
    if (score >= 50) return item.name
  }
  return item.name
}

function packagedToSuggestion(
  item: PackagedFoodRecord,
  scored: ScoredBrandProduct,
): BrandSuggestionItem {
  const conf = scored.dataConfidence
  const brand = item.brand ?? '品牌'
  return {
    id: `brand_food:${norm(item.name)}:${norm(brand)}`,
    name: item.name,
    displayName: scored.displayName,
    source: 'brand_food',
    category: brand,
    categoryTag: brand,
    sourceLabel: '连锁品牌库',
    kcalPer100g: item.kcal,
    originalData: item,
    rankTier: scored.rankTier,
    score: scored.score,
    kind: 'product',
    dataConfidence: conf,
    confidenceLabel: confidenceLabel(conf),
  }
}

function scoreBrandProduct(
  item: PackagedFoodRecord,
  query: string,
  brandPriority: number,
): ScoredBrandProduct | null {
  const q = norm(query)
  const name = item.name
  const brand = item.brand ?? ''
  const nameNorm = norm(name)
  const brandNorm = norm(brand)

  let rankTier: 1 | 2 | 3 | 4 | 5 = 5
  let score = 0

  if (nameNorm === q) {
    rankTier = 2
    score = 980
  } else if (nameNorm.includes(q) || q.includes(nameNorm)) {
    rankTier = 3
    score = 860 + nameNorm.length
  } else if (item.aliases?.some((a) => norm(a).includes(q) || q.includes(norm(a)))) {
    rankTier = 3
    score = 840
  } else if (brandNorm.includes(q) || q.includes(brandNorm)) {
    rankTier = 4
    score = 720
  } else {
    const { score: fuzzy } = scoreItemNames(q, name, item.aliases)
    if (fuzzy < 40) return null
    rankTier = 5
    score = fuzzy
  }

  score += brandPriority * 0.5

  return {
    packaged: item,
    displayName: formatProductDisplayName(item, query),
    score,
    rankTier,
    dataConfidence: resolveConfidence(item),
  }
}

function getCatalogProductsForBrand(brandName: string): PackagedFoodRecord[] {
  return BRAND_FOOD_DATABASE.filter((item) => item.brand === brandName)
}

function getEstimateProductsForBrand(brandName: string): PackagedFoodRecord[] {
  return getEstimatesForBrand(brandName).map((tpl) =>
    brandFoodRecordToPackaged(estimateToBrandRecord(tpl)),
  )
}

export function findCategoryByQuery(query: string): CategoryDef | null {
  const q = norm(query.trim())
  if (!q) return null

  let best: CategoryDef | null = null
  let bestLen = 0
  for (const def of CATEGORY_DEFS) {
    for (const trigger of def.triggers) {
      const t = norm(trigger)
      const matched =
        q === t ||
        (q.includes(t) && t.length >= 2) ||
        (t.includes(q) && q.length >= 3)
      if (matched && t.length >= bestLen) {
        best = def
        bestLen = t.length
      }
    }
  }
  return best
}

function scoreBrandProductForCategory(
  item: PackagedFoodRecord,
  query: string,
  categoryDef: CategoryDef,
  brandPriority: number,
): ScoredBrandProduct | null {
  if (!categoryDef.matchProduct(item)) return null
  const q = norm(query)
  const nameNorm = norm(item.name)
  let rankTier: 1 | 2 | 3 | 4 | 5 = 4
  let score = 720 + brandPriority
  if (nameNorm === q) {
    rankTier = 2
    score = 980
  } else if (nameNorm.includes(q) || q.includes(nameNorm)) {
    rankTier = 3
    score = 860 + nameNorm.length
  } else if (item.aliases?.some((a) => norm(a).includes(q) || q.includes(norm(a)))) {
    rankTier = 3
    score = 840
  }
  return {
    packaged: item,
    displayName: formatProductDisplayName(item, query),
    score,
    rankTier,
    dataConfidence: resolveConfidence(item),
  }
}

function sortScoredProducts(a: ScoredBrandProduct, b: ScoredBrandProduct): number {
  if (a.rankTier !== b.rankTier) return a.rankTier - b.rankTier
  if (b.score !== a.score) return b.score - a.score
  return a.displayName.localeCompare(b.displayName, 'zh')
}

export function buildBrandModeSuggestions(
  brand: BrandIndexEntry,
  query: string,
  displayLimit: number,
): FoodSuggestionsResult {
  const catalog = getCatalogProductsForBrand(brand.brandName)
  const estimates = getEstimateProductsForBrand(brand.brandName)
  const estimateOnly =
    catalog.length === 0
      ? estimates
      : estimates.filter(
          (e) =>
            !catalog.some(
              (c) =>
                c.category === e.category &&
                c.name.includes(e.name.split('·')[1]?.trim() ?? ''),
            ),
        )

  const allItems = [...catalog, ...estimateOnly]
  const scored = allItems
    .map((item) => scoreBrandProduct(item, query, brand.priority))
    .filter((s): s is ScoredBrandProduct => s != null)
    .sort(sortScoredProducts)

  const totalCount = scored.length
  const slice = scored.slice(0, displayLimit)
  const items = slice.map((s) => packagedToSuggestion(s.packaged, s))

  return {
    mode: 'brand',
    brandHeader: {
      brandName: brand.brandName,
      label: `${brand.brandName} · 品牌`,
    },
    items,
    totalCount,
    hasMore: totalCount > displayLimit,
    viewMoreText:
      totalCount > displayLimit
        ? `查看更多${brand.brandName}产品（共 ${totalCount} 个）`
        : undefined,
  }
}

export function buildCategoryModeSuggestions(
  categoryDef: CategoryDef,
  query: string,
  displayLimit: number,
): FoodSuggestionsResult {
  const brands = BRAND_INDEX.filter((b) =>
    categoryDef.brandCategories.includes(
      b.brandCategory as 'coffee' | 'tea' | 'fast_food' | 'chinese_fast',
    ),
  ).sort((a, b) => b.priority - a.priority)

  const byBrand = new Map<string, ScoredBrandProduct[]>()

  for (const item of BRAND_FOOD_DATABASE) {
    if (!categoryDef.matchProduct(item)) continue
    const brandEntry = getBrandIndexByName(item.brand ?? '')
    const priority = brandEntry?.priority ?? 50
    const scored = scoreBrandProductForCategory(
      item,
      query,
      categoryDef,
      priority,
    )
    if (!scored) continue
    const b = item.brand ?? '未知'
    if (!byBrand.has(b)) byBrand.set(b, [])
    byBrand.get(b)!.push(scored)
  }

  // 每品牌取最优 1–2 个，保证跨品牌多样性
  const picked: ScoredBrandProduct[] = []
  for (const brand of brands) {
    const list = byBrand.get(brand.brandName) ?? []
    list.sort(sortScoredProducts)
    if (list[0]) {
      picked.push(list[0]!)
      if (list.length > 1 && picked.length < displayLimit * 2) {
        picked.push(list[1]!)
      }
    } else {
      // 无 SKU：插入估算
      const est = getEstimatesForBrand(brand.brandName).find((e) => {
        const label = e.name.split('·')[1]?.trim() ?? ''
        return (
          label.includes(categoryDef.estimateLabel) ||
          categoryDef.estimateLabel.includes(label) ||
          e.name.includes(categoryDef.estimateLabel)
        )
      })
      if (est) {
        const pkg = brandFoodRecordToPackaged(estimateToBrandRecord(est))
        picked.push({
          packaged: pkg,
          displayName: est.name,
          score: brand.priority + 500,
          rankTier: 4,
          dataConfidence: 'estimated',
        })
      } else if (!brand.hasFullCatalog) {
        // 咖啡/茶饮通用估算
        const fallback = getEstimatesForBrand(brand.brandName)[0]
        if (fallback) {
          const pkg = brandFoodRecordToPackaged(estimateToBrandRecord(fallback))
          if (categoryDef.matchProduct(pkg) || categoryDef.id === 'milk_tea') {
            picked.push({
              packaged: pkg,
              displayName: fallback.name,
              score: brand.priority + 400,
              rankTier: 5,
              dataConfidence: 'estimated',
            })
          }
        }
      }
    }
  }

  // 未在 index 顺序中的库内产品
  for (const [brandName, list] of byBrand) {
    if (brands.some((b) => b.brandName === brandName)) continue
    list.sort(sortScoredProducts)
    if (list[0]) picked.push(list[0])
  }

  picked.sort(sortScoredProducts)

  if (categoryDef.id === 'burger') {
    const required = ['麦当劳', '肯德基', '汉堡王', '塔斯汀', '华莱士']
    for (const bn of required) {
      if (picked.some((p) => p.packaged.brand === bn)) continue
      const fallback = getCatalogProductsForBrand(bn).find((item) =>
        categoryDef.matchProduct(item),
      )
      if (!fallback) continue
      const scored = scoreBrandProductForCategory(
        fallback,
        query,
        categoryDef,
        getBrandIndexByName(bn)?.priority ?? 50,
      )
      if (scored) picked.push(scored)
    }
    picked.sort(sortScoredProducts)
  }

  const totalCount = picked.length
  const slice = picked.slice(0, displayLimit)
  const items = slice.map((s) => packagedToSuggestion(s.packaged, s))

  return {
    mode: 'category',
    items,
    totalCount,
    hasMore: totalCount > displayLimit,
    viewMoreText:
      totalCount > displayLimit
        ? `查看更多结果（共 ${totalCount} 个）`
        : undefined,
  }
}

export function resolveBrandSuggestionMode(
  query: string,
): 'brand' | 'category' | 'generic' {
  const q = normalizeSearchTerm(query.trim())
  const category = findCategoryByQuery(query)
  const brand = findBrandByQuery(query)

  if (category && brand) {
    const exactBrand = [brand.brandName, ...brand.aliases].some(
      (t) => normalizeSearchTerm(t) === q,
    )
    const exactCategory = category.triggers.some(
      (t) => normalizeSearchTerm(t) === q,
    )
    // 「汉堡」等品类词不要被「汉堡王」等品牌名抢占
    if (exactCategory && !exactBrand) return 'category'
  }

  if (brand && isBrandModeQuery(query, brand)) return 'brand'
  if (category) return 'category'
  return 'generic'
}

export function tryBrandAwareSuggestions(
  query: string,
  displayLimit: number,
): FoodSuggestionsResult | null {
  const mode = resolveBrandSuggestionMode(query)
  if (mode === 'brand') {
    const brand = findBrandByQuery(query)
    if (brand) return buildBrandModeSuggestions(brand, query, displayLimit)
  }
  if (mode === 'category') {
    const category = findCategoryByQuery(query)
    if (category) {
      return buildCategoryModeSuggestions(category, query, displayLimit)
    }
  }
  return null
}

/** 统计某查询下品牌 SKU 总数（含估算） */
export function countBrandProducts(brandName: string): number {
  return (
    getCatalogProductsForBrand(brandName).length +
    getEstimatesForBrand(brandName).length
  )
}

/** 从建议列表提取不同品牌数 */
export function distinctBrandCount(items: BrandSuggestionItem[]): number {
  const brands = new Set<string>()
  for (const item of items) {
    if (item.source === 'brand_food') {
      const pkg = item.originalData as PackagedFoodRecord | null
      if (pkg?.brand) brands.add(pkg.brand)
    }
  }
  return brands.size
}

export function runBrandSuggestionTests(): boolean {
  const cases: Array<{
    query: string
    check: (result: FoodSuggestionsResult) => boolean
    label: string
  }> = [
    {
      query: '美式咖啡',
      label: '美式咖啡 ≥6 品牌',
      check: (r) => distinctBrandCount(r.items) >= 6,
    },
    {
      query: '瑞幸',
      label: '瑞幸品牌模式 ≥12 产品',
      check: (r) =>
        r.mode === 'brand' &&
        r.brandHeader?.brandName === '瑞幸咖啡' &&
        r.items.length >= 12,
    },
    {
      query: '古茗',
      label: '古茗品牌入口+估算',
      check: (r) =>
        r.mode === 'brand' &&
        r.brandHeader?.brandName === '古茗' &&
        r.items.some((i) => i.confidenceLabel === '估算'),
    },
    {
      query: '茶颜',
      label: '茶颜悦色品牌入口+估算',
      check: (r) =>
        r.mode === 'brand' &&
        r.brandHeader?.brandName === '茶颜悦色' &&
        r.items.length >= 1,
    },
    {
      query: '麦当劳',
      label: '麦当劳 ≥12 产品',
      check: (r) =>
        r.mode === 'brand' &&
        r.items.length >= 12 &&
        r.items.every(
          (i) =>
            (i.originalData as PackagedFoodRecord)?.brand === '麦当劳',
        ),
    },
    {
      query: '汉堡',
      label: '汉堡跨品牌',
      check: (r) => {
        const brands = new Set(
          r.items
            .map((i) => (i.originalData as PackagedFoodRecord)?.brand)
            .filter(Boolean),
        )
        return (
          brands.has('麦当劳') &&
          brands.has('肯德基') &&
          brands.has('汉堡王') &&
          brands.has('塔斯汀') &&
          brands.has('华莱士')
        )
      },
    },
  ]

  let allPass = true
  console.group('BrandSuggestionAudit')
  for (const { query, check, label } of cases) {
    const brand = findBrandByQuery(query)
    const mode = resolveBrandSuggestionMode(query)
    const limit = mode === 'brand' ? 20 : 12
    let result: FoodSuggestionsResult
    if (mode === 'brand' && brand) {
      result = buildBrandModeSuggestions(brand, query, limit)
    } else if (mode === 'category') {
      const cat = findCategoryByQuery(query)!
      result = buildCategoryModeSuggestions(cat, query, limit)
    } else {
      result = { mode: 'generic', items: [], totalCount: 0, hasMore: false }
    }
    const ok = check(result)
    if (!ok) allPass = false
    console.log(
      `${ok ? '✓' : '✗'} ${label}`,
      `mode=${result.mode}`,
      `items=${result.items.length}`,
      `brands=${distinctBrandCount(result.items)}`,
    )
  }
  console.groupEnd()
  return allPass
}
