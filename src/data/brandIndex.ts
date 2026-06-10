import { normalizeSearchTerm } from './searchUtils'

export type BrandCategory =
  | 'coffee'
  | 'tea'
  | 'fast_food'
  | 'bakery'
  | 'convenience'
  | 'chinese_fast'
  | 'other'

export interface BrandIndexEntry {
  brandName: string
  aliases: string[]
  brandCategory: BrandCategory
  /** 排序权重，越大越靠前 */
  priority: number
  /** 库内已有 SKU 数（运行时统计） */
  productCount: number
  /** 是否有完整 SKU 库 */
  hasFullCatalog: boolean
}

function entry(
  brandName: string,
  aliases: string[],
  brandCategory: BrandCategory,
  priority: number,
  hasFullCatalog: boolean,
  productCount = 0,
): BrandIndexEntry {
  return {
    brandName,
    aliases,
    brandCategory,
    priority,
    productCount: hasFullCatalog ? Math.max(productCount, 50) : productCount,
    hasFullCatalog,
  }
}

/** 连锁品牌索引 — 供品牌模式 / 跨品牌品类召回 */
export const BRAND_INDEX: readonly BrandIndexEntry[] = [
  // 咖啡
  entry('瑞幸咖啡', ['瑞幸', 'luckin', 'Luckin'], 'coffee', 100, true),
  entry('库迪咖啡', ['库迪', 'Cotti', 'cotti'], 'coffee', 95, true),
  entry('星巴克', ['Starbucks', 'starbucks'], 'coffee', 90, true),
  entry('幸运咖', ['幸运', 'Luckin Coffee幸运咖'], 'coffee', 70, false),
  entry('Manner Coffee', ['Manner', 'manner'], 'coffee', 75, false),
  entry('NOWWA挪瓦咖啡', ['挪瓦', 'NOWWA', 'nowwa'], 'coffee', 65, false),
  entry('Tims天好咖啡', ['Tims', '天好咖啡', 'tims'], 'coffee', 68, false),
  entry('M Stand', ['MStand', 'm stand'], 'coffee', 72, false),

  // 茶饮
  entry('蜜雪冰城', ['蜜雪', 'MXBC'], 'tea', 88, true),
  entry('霸王茶姬', ['霸王', 'CHAGEE'], 'tea', 92, true),
  entry('古茗', ['GOODME', 'goodme'], 'tea', 85, false),
  entry('茶百道', ['茶百'], 'tea', 82, true),
  entry('喜茶', ['HEYTEA', 'heytea'], 'tea', 90, true),
  entry('奈雪的茶', ['奈雪', 'Nayuki'], 'tea', 86, true),
  entry('沪上阿姨', ['沪上', 'HUSHANG'], 'tea', 80, true),
  entry('茶颜悦色', ['茶颜', 'SexyTea'], 'tea', 87, false),
  entry('CoCo都可', ['CoCo', 'coco都可'], 'tea', 78, false),
  entry('书亦烧仙草', ['书亦', 'SHUYI'], 'tea', 76, false),
  entry('一点点', ['1点点', '一點點'], 'tea', 74, false),
  entry('益禾堂', ['益禾'], 'tea', 73, false),
  entry('7分甜', ['七分甜'], 'tea', 71, false),

  // 快餐
  entry('麦当劳', ['McDonalds', '金拱门'], 'fast_food', 100, true),
  entry('肯德基', ['KFC', 'kfc'], 'fast_food', 98, true),
  entry('汉堡王', ['Burger King', 'BK'], 'fast_food', 85, true),
  entry('塔斯汀', ['Tasiting'], 'fast_food', 80, true),
  entry('华莱士', ['Wallace'], 'fast_food', 75, true),
  entry('必胜客', ['Pizza Hut', 'PizzaHut'], 'fast_food', 82, false),
  entry('德克士', ['Dicos', 'dicos'], 'fast_food', 78, false),

  // 中式快餐
  entry('老乡鸡', ['老乡'], 'chinese_fast', 70, false),
  entry('乡村基', [], 'chinese_fast', 68, false),
  entry('真功夫', [], 'chinese_fast', 66, false),
  entry('永和大王', ['永和'], 'chinese_fast', 64, false),
  entry('大米先生', [], 'chinese_fast', 62, false),
  entry('南城香', [], 'chinese_fast', 60, false),
  entry('杨铭宇黄焖鸡米饭', ['杨铭宇', '黄焖鸡'], 'chinese_fast', 65, false),
  entry('米村拌饭', ['米村'], 'chinese_fast', 63, false),
  entry('猪角', ['猪角食堂'], 'chinese_fast', 58, false),
]

export function findBrandByQuery(query: string): BrandIndexEntry | null {
  const q = normalizeSearchTerm(query.trim())
  if (!q || q.length < 2) return null

  let best: BrandIndexEntry | null = null
  let bestScore = 0

  for (const brand of BRAND_INDEX) {
    const terms = [brand.brandName, ...brand.aliases]
    for (const term of terms) {
      const t = normalizeSearchTerm(term)
      if (!t) continue
      let score = 0
      if (q === t) score = 1000
      else if (t.startsWith(q) && q.length >= 2) score = 900 + q.length
      else if (q.startsWith(t)) score = 850 + t.length
      else if (t.includes(q) && q.length >= 2) score = 800 + q.length
      else if (q.includes(t) && t.length >= 2) score = 750 + t.length

      if (score > bestScore) {
        bestScore = score
        best = brand
      }
    }
  }

  return bestScore >= 750 ? best : null
}

/** 输入 primarily 为品牌名时走品牌模式 */
export function isBrandModeQuery(
  query: string,
  brand: BrandIndexEntry,
): boolean {
  const q = normalizeSearchTerm(query.trim())
  if (!q) return false

  const terms = [brand.brandName, ...brand.aliases].map(normalizeSearchTerm)
  if (terms.some((t) => q === t)) return true
  if (terms.some((t) => t.startsWith(q) && q.length >= 2)) return true
  if (terms.some((t) => q.startsWith(t))) return true

  // 「瑞幸生椰」等产品向搜索：含品牌前缀 + 额外字符时不走纯品牌模式
  for (const t of terms) {
    if (q.startsWith(t) && q.length > t.length + 1) return false
  }
  return false
}

export function getBrandIndexByName(brandName: string): BrandIndexEntry | undefined {
  return BRAND_INDEX.find((b) => b.brandName === brandName)
}

export function getBrandsByCategory(
  category: BrandCategory,
): BrandIndexEntry[] {
  return [...BRAND_INDEX]
    .filter((b) => b.brandCategory === category)
    .sort((a, b) => b.priority - a.priority)
}
