/**
 * 生成品牌食品数据库
 * 运行: node scripts/generate-brand-food.mjs
 */
import { writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { mcdonaldsSkus } from './brand-catalog/mcdonalds.mjs'
import { kfcSkus } from './brand-catalog/kfc.mjs'
import { burgerKingSkus } from './brand-catalog/burgerKing.mjs'
import { tasitingSkus } from './brand-catalog/tasiting.mjs'
import { wallaceSkus } from './brand-catalog/wallace.mjs'
import { luckinSkus } from './brand-catalog/luckin.mjs'
import { cottiSkus } from './brand-catalog/cotti.mjs'
import { starbucksSkus } from './brand-catalog/starbucks.mjs'
import { chageeSkus } from './brand-catalog/chagee.mjs'
import { heyteaSkus } from './brand-catalog/heytea.mjs'
import { nayukiSkus } from './brand-catalog/nayuki.mjs'
import { mixueSkus } from './brand-catalog/mixue.mjs'
import { hushangSkus } from './brand-catalog/hushang.mjs'
import { chabaodaoSkus } from './brand-catalog/chabaodao.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'src/data/brandFoodDatabaseData.ts')
const MIN_SKUS = 500

const BRAND_LOADERS = [
  ['麦当劳', mcdonaldsSkus],
  ['肯德基', kfcSkus],
  ['汉堡王', burgerKingSkus],
  ['塔斯汀', tasitingSkus],
  ['华莱士', wallaceSkus],
  ['瑞幸咖啡', luckinSkus],
  ['库迪咖啡', cottiSkus],
  ['星巴克', starbucksSkus],
  ['霸王茶姬', chageeSkus],
  ['喜茶', heyteaSkus],
  ['奈雪的茶', nayukiSkus],
  ['蜜雪冰城', mixueSkus],
  ['沪上阿姨', hushangSkus],
  ['茶百道', chabaodaoSkus],
]

function dedupeByName(items) {
  const map = new Map()
  for (const item of items) {
    const key = `${item.brand}::${item.name}`
    if (!map.has(key)) map.set(key, item)
  }
  return [...map.values()]
}

const all = dedupeByName(BRAND_LOADERS.flatMap(([, fn]) => fn()))

const byBrand = {}
for (const item of all) {
  byBrand[item.brand] = (byBrand[item.brand] ?? 0) + 1
}

console.log('Brand SKU counts:')
for (const [brand, count] of Object.entries(byBrand).sort((a, b) => b[1] - a[1])) {
  console.log(`  ${brand}: ${count}`)
}
console.log(`\nTotal: ${all.length} SKUs`)

if (all.length < MIN_SKUS) {
  console.error(`ERROR: need at least ${MIN_SKUS} SKUs, got ${all.length}`)
  process.exit(1)
}

const header = `/** 自动生成 — 运行 node scripts/generate-brand-food.mjs */
import type { BrandFoodRecord } from './foodDatabaseTypes'

/** 连锁品牌 SKU 共 ${all.length} 条（${new Date().toISOString().slice(0, 10)}） */
export const BRAND_FOOD_RAW: readonly BrandFoodRecord[] = `

writeFileSync(OUT, header + JSON.stringify(all, null, 2) + '\n', 'utf8')
console.log(`\n✓ Wrote ${OUT}`)
