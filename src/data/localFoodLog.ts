import { createId } from '../createId'
import type { QuickCalculationResult, WeightInputType } from '../types'

const INTAKE_STORAGE_KEY = 'lala-cal-lab-intake-v1'
const FAVORITE_STORAGE_KEY = 'lala-cal-lab-favorites-v1'

export interface IntakeRecord {
  id: string
  foodName: string
  weightG: number
  weightInputType: WeightInputType
  totalKcal: number
  proteinG: number
  fatG: number
  carbsG: number
  recordedAt: string
  dataSource: string
  cookingMethod?: string
}

export interface FavoriteFood {
  id: string
  foodName: string
  defaultWeightG?: number
  weightInputType?: WeightInputType
  cookingMethod?: string
  dataSource?: string
  createdAt: string
}

export type HistoryRange = 'today' | 'yesterday' | 'week'

export interface DailyIntakeSummary {
  dateKey: string
  totalKcal: number
  proteinG: number
  fatG: number
  carbsG: number
  count: number
}

function round1(n: number): number {
  return Math.round(n * 10) / 10
}

export function toLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function parseRecords(raw: string | null): IntakeRecord[] {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw) as IntakeRecord[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function parseFavorites(raw: string | null): FavoriteFood[] {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw) as FavoriteFood[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function loadIntakeRecords(): IntakeRecord[] {
  if (typeof localStorage === 'undefined') return []
  return parseRecords(localStorage.getItem(INTAKE_STORAGE_KEY))
}

export function saveIntakeRecords(records: IntakeRecord[]): void {
  if (typeof localStorage === 'undefined') return
  localStorage.setItem(INTAKE_STORAGE_KEY, JSON.stringify(records))
}

export function loadFavoriteFoods(): FavoriteFood[] {
  if (typeof localStorage === 'undefined') return []
  return parseFavorites(localStorage.getItem(FAVORITE_STORAGE_KEY))
}

export function saveFavoriteFoods(favorites: FavoriteFood[]): void {
  if (typeof localStorage === 'undefined') return
  localStorage.setItem(FAVORITE_STORAGE_KEY, JSON.stringify(favorites))
}

export function createIntakeFromResult(
  result: QuickCalculationResult,
  weightInputType: WeightInputType,
): IntakeRecord {
  return {
    id: createId(),
    foodName: result.dishName,
    weightG: result.finishedWeightG,
    weightInputType,
    totalKcal: result.totalKcal,
    proteinG: result.proteinG,
    fatG: result.fatG,
    carbsG: result.carbsG,
    recordedAt: new Date().toISOString(),
    dataSource: result.matchedRecipe,
    cookingMethod: result.cookingMethod,
  }
}

export function addIntakeRecord(record: IntakeRecord): IntakeRecord[] {
  const next = [record, ...loadIntakeRecords()]
  saveIntakeRecords(next)
  return next
}

export function removeIntakeRecord(id: string): IntakeRecord[] {
  const next = loadIntakeRecords().filter((r) => r.id !== id)
  saveIntakeRecords(next)
  return next
}

export function addFavoriteFromResult(
  result: QuickCalculationResult,
  weightInputType: WeightInputType,
): FavoriteFood[] {
  const favorites = loadFavoriteFoods()
  const existing = favorites.find(
    (f) =>
      f.foodName === result.dishName &&
      f.defaultWeightG === result.finishedWeightG,
  )
  if (existing) return favorites

  const item: FavoriteFood = {
    id: createId(),
    foodName: result.dishName,
    defaultWeightG: result.finishedWeightG,
    weightInputType,
    cookingMethod: result.cookingMethod,
    dataSource: result.matchedRecipe,
    createdAt: new Date().toISOString(),
  }
  const next = [item, ...favorites]
  saveFavoriteFoods(next)
  return next
}

export function removeFavoriteFood(id: string): FavoriteFood[] {
  const next = loadFavoriteFoods().filter((f) => f.id !== id)
  saveFavoriteFoods(next)
  return next
}

function recordDateKey(record: IntakeRecord): string {
  return toLocalDateKey(new Date(record.recordedAt))
}

export function getDateRangeKeys(range: HistoryRange): string[] {
  const today = new Date()
  today.setHours(12, 0, 0, 0)

  if (range === 'today') {
    return [toLocalDateKey(today)]
  }
  if (range === 'yesterday') {
    const y = new Date(today)
    y.setDate(y.getDate() - 1)
    return [toLocalDateKey(y)]
  }

  const keys: string[] = []
  for (let i = 0; i < 7; i++) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    keys.push(toLocalDateKey(d))
  }
  return keys
}

export function filterRecordsByRange(
  records: IntakeRecord[],
  range: HistoryRange,
): IntakeRecord[] {
  const keys = new Set(getDateRangeKeys(range))
  return records
    .filter((r) => keys.has(recordDateKey(r)))
    .sort(
      (a, b) =>
        new Date(b.recordedAt).getTime() - new Date(a.recordedAt).getTime(),
    )
}

export function summarizeRecords(records: IntakeRecord[]): DailyIntakeSummary {
  const totals = records.reduce(
    (acc, r) => {
      acc.totalKcal += r.totalKcal
      acc.proteinG += r.proteinG
      acc.fatG += r.fatG
      acc.carbsG += r.carbsG
      acc.count += 1
      return acc
    },
    { totalKcal: 0, proteinG: 0, fatG: 0, carbsG: 0, count: 0 },
  )

  const dateKey =
    records.length > 0 ? recordDateKey(records[0]) : toLocalDateKey()

  return {
    dateKey,
    totalKcal: round1(totals.totalKcal),
    proteinG: round1(totals.proteinG),
    fatG: round1(totals.fatG),
    carbsG: round1(totals.carbsG),
    count: totals.count,
  }
}

export function groupRecordsByDate(
  records: IntakeRecord[],
): Map<string, IntakeRecord[]> {
  const map = new Map<string, IntakeRecord[]>()
  for (const record of records) {
    const key = recordDateKey(record)
    const list = map.get(key) ?? []
    list.push(record)
    map.set(key, list)
  }
  for (const list of map.values()) {
    list.sort(
      (a, b) =>
        new Date(b.recordedAt).getTime() - new Date(a.recordedAt).getTime(),
    )
  }
  return map
}

export function formatRecordTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatDateLabel(dateKey: string): string {
  const today = toLocalDateKey()
  const yesterdayDate = new Date()
  yesterdayDate.setDate(yesterdayDate.getDate() - 1)
  const yesterday = toLocalDateKey(yesterdayDate)
  if (dateKey === today) return '今天'
  if (dateKey === yesterday) return '昨天'
  const [, m, d] = dateKey.split('-')
  return `${Number(m)}月${Number(d)}日`
}

export function exportIntakeJson(): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      intakes: loadIntakeRecords(),
      favorites: loadFavoriteFoods(),
    },
    null,
    2,
  )
}

function csvEscape(value: string | number): string {
  const s = String(value)
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`
  return s
}

export function exportIntakeCsv(): string {
  const headers = [
    'recordedAt',
    'foodName',
    'weightG',
    'weightInputType',
    'totalKcal',
    'proteinG',
    'fatG',
    'carbsG',
    'dataSource',
    'cookingMethod',
  ]
  const rows = loadIntakeRecords().map((r) =>
    [
      r.recordedAt,
      r.foodName,
      r.weightG,
      r.weightInputType,
      r.totalKcal,
      r.proteinG,
      r.fatG,
      r.carbsG,
      r.dataSource,
      r.cookingMethod ?? '',
    ]
      .map(csvEscape)
      .join(','),
  )
  return [headers.join(','), ...rows].join('\n')
}

export function downloadTextFile(
  filename: string,
  content: string,
  mime: string,
): void {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
