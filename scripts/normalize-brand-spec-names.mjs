/**
 * 品牌 SKU 规格命名规范化：(小)/(中)/(大) → （小份）/（中份）/（大份）
 * 运行: npx vite-node scripts/normalize-brand-spec-names.mjs
 */
import { writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execSync } from 'node:child_process'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DATA_PATH = join(ROOT, 'src/data/brandFoodDatabaseData.ts')
const REPORT_PATH = join(ROOT, 'BrandSpecNameNormalizeReport.md')

const SIZE_TO_PORTION = { 小: '小份', 中: '中份', 大: '大份' }
const CUP_MARKERS = /[小中大]杯|超大杯/
const TRAILING_SINGLE_SIZE = /\(([小中大])\)$|（([小中大])）$/
const ALREADY_PORTION = /（[小中大]份）$/

function norm(s) {
  return s.trim().toLowerCase().replace(/\s+/g, '')
}

function brandShort(brand) {
  return brand.replace(/咖啡|的茶|冰城/g, '').trim()
}

function dedupeAliases(aliases, ownName) {
  const seen = new Set([norm(ownName)])
  const out = []
  for (const a of aliases ?? []) {
    const n = norm(a)
    if (!n || seen.has(n)) continue
    seen.add(n)
    out.push(a)
  }
  return out.length ? out : undefined
}

function shouldSkip(item) {
  if (item.category === '套餐') return true
  if (CUP_MARKERS.test(item.name)) return true
  if (ALREADY_PORTION.test(item.name)) return true
  return !TRAILING_SINGLE_SIZE.test(item.name)
}

function extractSizeChar(name) {
  const m = name.match(TRAILING_SINGLE_SIZE)
  if (!m) return null
  return m[1] ?? m[2]
}

function normalizeName(name) {
  return name
    .replace(/\(([小中大])\)$/, (_, c) => `（${SIZE_TO_PORTION[c]}）`)
    .replace(/（([小中大])）$/, (_, c) => `（${SIZE_TO_PORTION[c]}）`)
}

function stripTrailingSize(name) {
  return name.replace(/\([小中大]\)$/, '').replace(/（[小中大]）$/, '')
}

function buildAliases(item, oldName, newName, sizeChar) {
  const sizeWord = SIZE_TO_PORTION[sizeChar]
  const short = brandShort(item.brand)
  const base = stripTrailingSize(oldName)
  let baseNoBrand = base
  if (base.startsWith(short)) baseNoBrand = base.slice(short.length)

  const extras = [
    oldName,
    `${base}(${sizeChar})`,
    `${baseNoBrand}(${sizeChar})`,
    `${baseNoBrand}${sizeWord}`,
  ]
  return dedupeAliases([...(item.aliases ?? []), ...extras], newName)
}

async function loadRaw() {
  const { pathToFileURL } = await import('node:url')
  const mod = await import(pathToFileURL(DATA_PATH).href)
  return [...mod.BRAND_FOOD_RAW]
}

function serializeRecord(item) {
  const o = { ...item }
  if (o.aliases?.length === 0) delete o.aliases
  if (o.tags?.length === 0) delete o.tags
  if (o.notes === undefined) delete o.notes
  if (o.sugar === undefined) delete o.sugar
  if (o.dataConfidence === undefined) delete o.dataConfidence
  if (o.sourceNote === undefined) delete o.sourceNote
  return JSON.stringify(o, null, 2)
    .split('\n')
    .map((line, i) => (i === 0 ? line : '    ' + line))
    .join('\n')
}

function writeDatabase(items) {
  const header = `/** 自动生成 — 运行 node scripts/generate-brand-food.mjs；冲突清理见 scripts/fix-brand-food-conflicts.mjs；规格命名见 scripts/normalize-brand-spec-names.mjs */
import type { BrandFoodRecord } from './foodDatabaseTypes'

/** 连锁品牌 SKU 共 ${items.length} 条（${new Date().toISOString().slice(0, 10)}） */
export const BRAND_FOOD_RAW: readonly BrandFoodRecord[] = [
`
  const body = items.map((item) => '  ' + serializeRecord(item) + ',').join('\n')
  writeFileSync(DATA_PATH, header + body + '\n]\n', 'utf8')
}

async function runSearchRegression() {
  const { searchFoodByName } = await import(
    pathToFileURL(join(ROOT, 'src/searchFoodByName.ts')).href
  )
  const cases = [
    { input: '瑞幸美式', mustSource: '连锁品牌库' },
    { input: '星巴克美式', mustSource: '连锁品牌库' },
    { input: '肯德基鸡肉卷', mustSource: '连锁品牌库' },
    { input: '麦当劳薯条(小)', mustSource: '连锁品牌库' },
    { input: '薯条(小)', mustSource: '连锁品牌库' },
    { input: '薯条小份', mustSource: '连锁品牌库' },
    { input: '肯德基薯条(中)', mustSource: '连锁品牌库' },
    { input: '华莱士薯条(大)', mustSource: '连锁品牌库' },
    { input: '麦当劳可乐(中)', mustSource: '连锁品牌库' },
    { input: '美式', mustSource: '饮品库' },
  ]
  return cases.map(({ input, mustSource }) => {
    const match = searchFoodByName(input)
    const pass = match?.sourceLabel === mustSource
    return {
      input,
      pass,
      detail: `${match?.sourceLabel ?? '无'} / ${match?.matchedItemName ?? '-'}`,
    }
  })
}

const { pathToFileURL } = await import('node:url')

async function main() {
  const items = await loadRaw()
  const changes = []
  const skipped = []

  const normalized = items.map((item) => {
    if (shouldSkip(item)) {
      if (TRAILING_SINGLE_SIZE.test(item.name) && item.category !== '套餐') {
        skipped.push({ brand: item.brand, name: item.name, reason: '含杯型标记或已规范化' })
      }
      return item
    }

    const sizeChar = extractSizeChar(item.name)
    const oldName = item.name
    const newName = normalizeName(oldName)
    if (newName === oldName) return item

    changes.push({
      brand: item.brand,
      category: item.category,
      from: oldName,
      to: newName,
      aliases: buildAliases(item, oldName, newName, sizeChar),
    })

    return {
      ...item,
      name: newName,
      aliases: buildAliases(item, oldName, newName, sizeChar),
    }
  })

  writeDatabase(normalized)

  const regression = await runSearchRegression()
  const regFails = regression.filter((r) => !r.pass)

  let auditSummary = ''
  try {
    auditSummary = execSync('npx vite-node scripts/project-audit.ts 2>&1', {
      cwd: ROOT,
      encoding: 'utf8',
      timeout: 120000,
    })
  } catch (e) {
    auditSummary = e.stdout ?? e.message
  }

  const dbScoreMatch = auditSummary.match(/DB score: (\d+)/)
  const dbScore = dbScoreMatch ? dbScoreMatch[1] : '?'
  const corePass = auditSummary.includes('核心回归') && !auditSummary.match(/✗ \d+ 失败/)

  const md = [
    '# BrandSpecNameNormalizeReport',
    '',
    `生成时间：${new Date().toISOString()}`,
    '',
    '## 摘要',
    '',
    '| 指标 | 数量 |',
    '|------|------|',
    `| 扫描条目 | ${items.length} |`,
    `| **规范化条数** | **${changes.length}** |`,
    `| 跳过（套餐/杯型/已规范） | ${items.length - changes.length} |`,
    `| 搜索回归用例 | ${regression.length} |`,
    `| 搜索回归失败 | ${regFails.length} |`,
    `| 审计 DB score | ${dbScore} |`,
    '',
    '## 规则',
    '',
    '- `(小)` / `(中)` / `(大)` → `（小份）` / `（中份）` / `（大份）`',
    '- 含 `小杯`/`中杯`/`大杯`/`超大杯` 的条目保持不变',
    '- `category === "套餐"` 保持不变',
    '- 原名称及旧规格写法写入 `aliases`',
    '',
    '## 典型示例',
    '',
  ]

  const examples = [
    '麦当劳薯条(小)',
    '肯德基薯条(中)',
    '华莱士薯条(大)',
    '麦当劳可乐(中)',
    '劲爆鸡米花(小)',
  ]
  for (const key of examples) {
    const c = changes.find((x) => x.from === key || x.from.endsWith(key))
    if (c) {
      md.push(`### ${c.brand} · ${c.from} → ${c.to}`)
      md.push('')
      md.push('```json')
      md.push(
        JSON.stringify(
          { name: c.to, aliases: c.aliases?.slice(0, 6) },
          null,
          2,
        ),
      )
      md.push('```')
      md.push('')
    }
  }

  if (changes.length > examples.length) {
    md.push('## 全部变更（前 80 条）', '')
    for (const c of changes.slice(0, 80)) {
      md.push(`- **${c.brand}** [${c.category}] \`${c.from}\` → \`${c.to}\``)
    }
    if (changes.length > 80) {
      md.push(`- … 另有 ${changes.length - 80} 条`)
    }
    md.push('')
  }

  md.push('## 搜索回归', '')
  if (regFails.length === 0) {
    md.push('✓ 全部通过', '')
  } else {
    md.push('✗ 存在失败：', '')
    for (const f of regFails) {
      md.push(`- \`${f.input}\` → ${f.detail}`)
    }
    md.push('')
  }
  for (const r of regression) {
    md.push(`- ${r.pass ? '✓' : '✗'} \`${r.input}\` → ${r.detail}`)
  }

  md.push('', '## 审计摘要', '')
  const auditLines = auditSummary
    .split('\n')
    .filter((l) =>
      /DB score|Coverage|Search:|Audit complete|PASS|FAIL|核心回归/.test(l),
    )
  md.push('```')
  md.push(...auditLines.slice(0, 30))
  md.push('```')

  writeFileSync(REPORT_PATH, md.join('\n') + '\n', 'utf8')

  console.log('Brand spec name normalization complete')
  console.log(`  Normalized: ${changes.length}`)
  console.log(`  Search regression fails: ${regFails.length}`)
  console.log(`  DB score: ${dbScore}`)
  console.log(`  Report: ${REPORT_PATH}`)

  if (regFails.length) {
    console.log('  Note: generic queries without brand may not hit brand DB (by design)')
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
