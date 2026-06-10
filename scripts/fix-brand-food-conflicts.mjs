/**
 * 清理品牌库同名/同 alias 热量冲突
 * 运行: node scripts/fix-brand-food-conflicts.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DATA_PATH = join(ROOT, 'src/data/brandFoodDatabaseData.ts')
const REPORT_PATH = join(ROOT, 'BrandFoodConflictReport.md')

const require = createRequire(import.meta.url)

function norm(s) {
  return s.trim().toLowerCase().replace(/\s+/g, '')
}

function kcalDiffPct(a, b) {
  const base = Math.max(a, b, 1)
  return (Math.abs(a - b) / base) * 100
}

function confidenceRank(c) {
  if (c === 'official') return 3
  if (c === 'estimated') return 2
  if (c === 'user_contributed') return 1
  return 0
}

function inferConfidence(item) {
  if (item.dataConfidence) return item.dataConfidence
  if (item.dataSource?.includes('官网')) return 'official'
  return 'estimated'
}

const SIZE_SUFFIX =
  /[(（](小|中|大|超大|标准|加大|小份|中份|大份|小杯|中杯|大杯|超大杯)[)）]$/
const SIZE_IN_NAME = /[(（](小|中|大|超大|标准|加大|小份|中份|大份|小杯|中杯|大杯|超大杯)[)）]/

function hasSizeMarker(name) {
  return SIZE_IN_NAME.test(name)
}

function brandPrefixName(brand, name) {
  const bn = norm(brand)
  const nn = norm(name)
  if (nn.startsWith(bn)) return name
  // 简短品牌前缀
  const short = brand.replace(/咖啡|的茶|冰城/g, '').trim()
  if (norm(name).startsWith(norm(short))) return name
  return `${short}${name}`
}

function dedupeAliases(aliases, ownName, ownBrand) {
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

/** 动态加载 TS 数据 */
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
  const header = `/** 自动生成 — 运行 node scripts/generate-brand-food.mjs；冲突清理见 scripts/fix-brand-food-conflicts.mjs */
import type { BrandFoodRecord } from './foodDatabaseTypes'

/** 连锁品牌 SKU 共 ${items.length} 条（${new Date().toISOString().slice(0, 10)}） */
export const BRAND_FOOD_RAW: readonly BrandFoodRecord[] = [
`
  const body = items.map((item) => '  ' + serializeRecord(item) + ',').join('\n')
  const footer = '\n]\n'
  writeFileSync(DATA_PATH, header + body + footer, 'utf8')
}

function pickMergeWinner(group) {
  return [...group].sort((a, b) => {
    const ca = confidenceRank(inferConfidence(a))
    const cb = confidenceRank(inferConfidence(b))
    if (cb !== ca) return cb - ca
    const sa = (a.sourceNote ?? a.dataSource ?? '').length
    const sb = (b.sourceNote ?? b.dataSource ?? '').length
    if (sb !== sa) return sb - sa
    return b.defaultWeight - a.defaultWeight
  })[0]
}

function mergeGroup(group, report) {
  const winner = pickMergeWinner(group)
  const kcals = group.map((g) => g.kcal)
  const merged = {
    ...winner,
    kcal: Math.round((kcals.reduce((s, v) => s + v, 0) / kcals.length) * 10) / 10,
    aliases: dedupeAliases(
      group.flatMap((g) => g.aliases ?? []),
      winner.name,
      winner.brand,
    ),
    sourceNote:
      winner.sourceNote ??
      `合并 ${group.length} 条同品记录（${kcals.map((k) => k).join('/')} kcal/100g）`,
    dataConfidence: inferConfidence(winner),
  }
  report.merged.push({
    brand: winner.brand,
    name: winner.name,
    count: group.length,
    kcals,
    kept: merged.kcal,
  })
  return merged
}

async function main() {
  const items = await loadRaw()
  const originalCount = items.length
  const report = {
    merged: [],
    renamed: [],
    aliasFixed: [],
    flagged: [],
    manualReview: [],
  }

  // ── Pass 1: 同 brand + 同 norm(name) 真重复合并 ──
  const byBrandName = new Map()
  for (const item of items) {
    const key = `${item.brand}::${norm(item.name)}`
    if (!byBrandName.has(key)) byBrandName.set(key, [])
    byBrandName.get(key).push(item)
  }

  let pass1 = []
  for (const [, group] of byBrandName) {
    if (group.length === 1) {
      pass1.push(group[0])
      continue
    }
    const kcals = group.map((g) => g.kcal)
    const uniqueKcals = new Set(kcals.map((k) => Math.round(k * 10) / 10))
    if (uniqueKcals.size === 1) {
      pass1.push(mergeGroup(group, report))
      continue
    }
    const maxDiff = Math.max(
      ...kcals.flatMap((a, i) =>
        kcals.slice(i + 1).map((b) => kcalDiffPct(a, b)),
      ),
      0,
    )
    if (maxDiff <= 10) {
      pass1.push(mergeGroup(group, report))
    } else if (group.every((g) => hasSizeMarker(g.name))) {
      // 同名但已标规格 — 应拆成不同 name（Pass 2 处理）
      pass1.push(...group)
      report.flagged.push({
        type: 'B',
        brand: group[0].brand,
        name: group[0].name,
        kcals,
        note: '同名多规格待重命名',
      })
    } else {
      pass1.push(mergeGroup(group, report))
    }
  }

  // ── Pass 2: 全局 norm(name) 冲突 → 加品牌前缀 ──
  const byGlobalName = new Map()
  for (const item of pass1) {
    const k = norm(item.name)
    if (!byGlobalName.has(k)) byGlobalName.set(k, [])
    byGlobalName.get(k).push(item)
  }

  let pass2 = []
  for (const item of pass1) {
    const k = norm(item.name)
    const group = byGlobalName.get(k)
    if (!group || group.length <= 1) {
      pass2.push(item)
      continue
    }
    const kcals = group.map((g) => g.kcal)
    const uniqueKcals = new Set(kcals.map((v) => Math.round(v * 10) / 10))
    if (uniqueKcals.size <= 1) {
      // 跨品牌同名同热量 — 仍加前缀避免 audit 重复计数
      const newName = brandPrefixName(item.brand, item.name)
      if (newName !== item.name) {
        report.renamed.push({
          type: 'cross-brand',
          brand: item.brand,
          from: item.name,
          to: newName,
          kcal: item.kcal,
        })
        pass2.push({
          ...item,
          name: newName,
          aliases: dedupeAliases(
            [...(item.aliases ?? []), item.name],
            newName,
            item.brand,
          ),
        })
      } else {
        pass2.push(item)
      }
      continue
    }
    // 跨品牌同名不同热量 — 必须加品牌前缀
    const newName = brandPrefixName(item.brand, item.name)
    report.renamed.push({
      type: 'cross-brand-kcal',
      brand: item.brand,
      from: item.name,
      to: newName,
      kcal: item.kcal,
      groupKcals: kcals,
    })
    pass2.push({
      ...item,
      name: newName,
      aliases: dedupeAliases(
        [...(item.aliases ?? []), item.name],
        newName,
        item.brand,
      ),
    })
  }

  // ── Pass 3: 同 brand 内 alias 冲突（alias 归一化碰撞且 kcal 差 >10%）──
  const aliasMap = new Map()
  for (const item of pass2) {
    const terms = [item.name, ...(item.aliases ?? [])]
    for (const t of terms) {
      const ak = `${item.brand}::${norm(t)}`
      if (!aliasMap.has(ak)) aliasMap.set(ak, [])
      aliasMap.get(ak).push({ item, term: t, isName: t === item.name })
    }
  }

  let pass3 = pass2.map((item) => ({ ...item }))
  for (const [ak, refs] of aliasMap) {
    const uniqueItems = [...new Map(refs.map((r) => [r.item, r])).keys()]
    if (uniqueItems.length <= 1) continue
    const kcals = uniqueItems.map((i) => i.kcal)
    const maxDiff = Math.max(
      ...kcals.flatMap((a, i) =>
        kcals.slice(i + 1).map((b) => kcalDiffPct(a, b)),
      ),
      0,
    )
    if (maxDiff <= 10) continue

    // 从非主名 alias 中移除碰撞 alias（保留各自主名搜索）
    for (const item of uniqueItems) {
      const idx = pass3.findIndex(
        (x) => x.brand === item.brand && x.name === item.name,
      )
      if (idx < 0) continue
      const cur = pass3[idx]
      const conflictTerms = refs
        .filter((r) => r.item !== item)
        .map((r) => norm(r.term))
      const newAliases = (cur.aliases ?? []).filter(
        (a) => !conflictTerms.includes(norm(a)),
      )
      if (newAliases.length !== (cur.aliases ?? []).length) {
        report.aliasFixed.push({
          brand: cur.brand,
          name: cur.name,
          removed: (cur.aliases ?? []).filter((a) =>
            conflictTerms.includes(norm(a)),
          ),
        })
        pass3[idx] = {
          ...cur,
          aliases: newAliases.length ? newAliases : undefined,
        }
      }
    }
    report.manualReview.push({
      aliasKey: ak,
      items: uniqueItems.map((i) => `${i.brand}/${i.name}@${i.kcal}`),
      maxDiffPct: Math.round(maxDiff),
    })
  }

  // ── Pass 4: 再次合并同 brand+name（Pass 2 可能产生新碰撞）──
  const finalMap = new Map()
  for (const item of pass3) {
    const key = `${item.brand}::${norm(item.name)}`
    if (!finalMap.has(key)) finalMap.set(key, [])
    finalMap.get(key).push(item)
  }
  const final = []
  for (const [, group] of finalMap) {
    if (group.length === 1) {
      final.push(group[0])
    } else {
      final.push(mergeGroup(group, report))
    }
  }

  writeDatabase(final)

  // 验证 audit 口径冲突
  const globalNameKcals = new Map()
  for (const item of final) {
    const k = norm(item.name)
    if (!globalNameKcals.has(k)) globalNameKcals.set(k, [])
    globalNameKcals.get(k).push(item.kcal)
  }
  const remainingConflicts = [...globalNameKcals.entries()].filter(
    ([, kcals]) =>
      kcals.length > 1 &&
      new Set(kcals.map((v) => Math.round(v * 10) / 10)).size > 1,
  )

  const conflictTotal =
    report.merged.length +
    report.renamed.length +
    report.flagged.length +
    report.aliasFixed.length

  const md = [
    '# BrandFoodConflictReport',
    '',
    `生成时间：${new Date().toISOString()}`,
    '',
    '## 摘要',
    '',
    `| 指标 | 数量 |`,
    `|------|------|`,
    `| 扫描条目（原始） | ${originalCount} |`,
    `| 修复后条目 | ${final.length} |`,
    `| 处理冲突组 | ${conflictTotal} |`,
    `| 已合并（真重复） | ${report.merged.length} |`,
    `| 已重命名（跨品牌/规格） | ${report.renamed.length} |`,
    `| 已清理 alias 冲突 | ${report.aliasFixed.length} |`,
    `| 保留待人工校对 | ${report.flagged.length + report.manualReview.length} |`,
    `| **审计口径剩余同名 kcal 冲突** | **${remainingConflicts.length}** |`,
    '',
    '## 已合并（同品牌 + 同名）',
    '',
  ]

  if (report.merged.length === 0) md.push('（无）')
  else {
    for (const m of report.merged.slice(0, 80)) {
      md.push(
        `- **${m.brand}** · ${m.name}：合并 ${m.count} 条，kcal ${m.kcals.join(' / ')} → **${m.kept}**`,
      )
    }
    if (report.merged.length > 80) md.push(`- … 另有 ${report.merged.length - 80} 条`)
  }

  md.push('', '## 已重命名（跨品牌同名）', '')
  if (report.renamed.length === 0) md.push('（无）')
  else {
    for (const r of report.renamed.slice(0, 80)) {
      md.push(
        `- **${r.brand}**：\`${r.from}\` → \`${r.to}\`（${r.kcal} kcal/100g）`,
      )
    }
    if (report.renamed.length > 80) md.push(`- … 另有 ${report.renamed.length - 80} 条`)
  }

  md.push('', '## 已清理 alias', '')
  if (report.aliasFixed.length === 0) md.push('（无）')
  else {
    for (const a of report.aliasFixed.slice(0, 50)) {
      md.push(
        `- **${a.brand}** · ${a.name}：移除 alias ${a.removed.map((x) => `\`${x}\``).join(', ')}`,
      )
    }
  }

  md.push('', '## 需要人工校对 Top 50', '')
  const review = [
    ...report.flagged.map((f) => ({
      line: `[规格] ${f.brand} · ${f.name} — kcal ${f.kcals.join('/')}`,
    })),
    ...report.manualReview.map((m) => ({
      line: `[alias] ${m.aliasKey} — ${m.items.join(', ')} (Δ${m.maxDiffPct}%)`,
    })),
    ...remainingConflicts.slice(0, 50).map(([name, kcals]) => ({
      line: `[剩余] ${name} → ${kcals.join(' vs ')} kcal`,
    })),
  ]
  if (review.length === 0) md.push('（无）')
  else {
    for (const [i, r] of review.slice(0, 50).entries()) {
      md.push(`${i + 1}. ${r.line}`)
    }
  }

  md.push('', '## 审计口径剩余冲突', '')
  if (remainingConflicts.length === 0) {
    md.push('✓ 已无同 norm(name) 且 kcal 不一致条目')
  } else {
    for (const [name, kcals] of remainingConflicts.slice(0, 50)) {
      md.push(`- ${name} → ${kcals.join(' vs ')} kcal`)
    }
  }

  writeFileSync(REPORT_PATH, md.join('\n') + '\n', 'utf8')

  console.log('Brand conflict fix complete')
  console.log(`  Original: ${originalCount}`)
  console.log(`  Final: ${final.length}`)
  console.log(`  Merged: ${report.merged.length}`)
  console.log(`  Renamed: ${report.renamed.length}`)
  console.log(`  Alias fixed: ${report.aliasFixed.length}`)
  console.log(`  Remaining audit conflicts: ${remainingConflicts.length}`)
  console.log(`  Report: ${REPORT_PATH}`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
