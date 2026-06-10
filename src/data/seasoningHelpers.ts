import type { CookingMethod } from '../types'
import {
  COMMON_SEASONINGS,
  findSeasoningByName,
  type CommonSeasoning,
} from './commonSeasonings'

/** 页面「常用调料」快捷列表 */
export const QUICK_FAVORITE_NAMES = [
  '食用油',
  '生抽',
  '蚝油',
  '白糖',
  '香油',
  '料酒',
  '辣椒油',
  '芝麻酱',
] as const

const RECENT_STORAGE_KEY = 'calorie-tool-recent-seasonings'
const MAX_RECENT = 8

export function getRecentSeasoningNames(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((n): n is string => typeof n === 'string').slice(0, MAX_RECENT)
  } catch {
    return []
  }
}

export function pushRecentSeasoning(name: string): void {
  const prev = getRecentSeasoningNames().filter((n) => n !== name)
  const next = [name, ...prev].slice(0, MAX_RECENT)
  try {
    localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next))
  } catch {
    // ignore quota errors
  }
}

export function searchSeasonings(query: string): CommonSeasoning[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return COMMON_SEASONINGS.filter((s) => s.name.toLowerCase().includes(q))
}

export function getQuickFavoriteSeasonings(): CommonSeasoning[] {
  return QUICK_FAVORITE_NAMES.map((name) => findSeasoningByName(name)).filter(
    (s): s is CommonSeasoning => Boolean(s),
  )
}

export function recommendSeasonings(
  dishName: string,
  method: CookingMethod,
): CommonSeasoning[] {
  const names: string[] = []

  const add = (name: string) => {
    if (!names.includes(name) && findSeasoningByName(name)) names.push(name)
  }

  switch (method) {
    case '炒':
    case '煎':
      add('食用油')
      add('生抽')
      add('盐')
      add('料酒')
      break
    case '凉拌':
      add('香油')
      add('生抽')
      add('醋')
      add('盐')
      break
    case '清蒸':
      add('生抽')
      add('食用油')
      add('盐')
      add('料酒')
      break
    case '水煮':
      add('盐')
      add('料酒')
      add('胡椒粉')
      break
    case '油炸':
      add('食用油')
      add('盐')
      break
    case '空气炸':
      add('食用油')
      add('盐')
      break
  }

  if (/虾|鱼|蟹|贝|海鲜|虾仁/.test(dishName)) {
    add('料酒')
    if (/鱼/.test(dishName)) add('蒸鱼豉油')
  }
  if (/汤|羹/.test(dishName)) {
    add('盐')
    add('料酒')
  }
  if (/甜|糖|蜜/.test(dishName)) {
    add('白糖')
  }
  if (/辣|川|湘/.test(dishName)) {
    add('辣椒油')
    add('辣椒粉')
  }
  if (/麻婆|豆瓣|回锅|宫保/.test(dishName)) {
    add('豆瓣酱')
  }
  if (/蚝油|蚝/.test(dishName)) {
    add('蚝油')
  }

  return names
    .map((name) => findSeasoningByName(name))
    .filter((s): s is CommonSeasoning => Boolean(s))
}

export function seasoningsFromNames(names: string[]): CommonSeasoning[] {
  return names
    .map((name) => findSeasoningByName(name))
    .filter((s): s is CommonSeasoning => Boolean(s))
}
