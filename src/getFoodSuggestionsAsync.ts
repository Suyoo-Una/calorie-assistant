import {
  ALL_LAZY_DB_KEYS,
  detectLazyModules,
  preloadLazyDatabases,
} from './data/lazyFoodDatabases'
import { searchFoodCore } from './foodSearchCore'
import { isHighConfidenceSyncHit } from './foodSearchShared'
import type { FoodSearchMatch } from './foodSearchShared'
import type {
  FoodSuggestion,
  FoodSuggestionsResult,
} from './getFoodSuggestionsTypes'

export type { FoodSuggestion, FoodSuggestionsResult } from './getFoodSuggestionsTypes'
export {
  isSuggestionBound,
  BRAND_SUGGESTION_COLLAPSED_LIMIT,
  SUGGESTION_EXPAND_ALL_LIMIT,
} from './getFoodSuggestionsTypes'

const DEBOUNCE_MS = 150

let fullSuggestionsModule: typeof import('./getFoodSuggestions') | null = null
let debounceTimer: ReturnType<typeof setTimeout> | null = null
let debounceSeq = 0

async function getFullSuggestionsModule() {
  if (!fullSuggestionsModule) {
    fullSuggestionsModule = await import('./getFoodSuggestions')
  }
  return fullSuggestionsModule
}

function emptyResult(): FoodSuggestionsResult {
  return {
    mode: 'generic',
    items: [],
    totalCount: 0,
    hasMore: false,
  }
}

async function loadSuggestionsModules(input: string): Promise<void> {
  const trimmed = input.trim()
  if (!trimmed) return

  const coreResult = searchFoodCore(trimmed)
  if (coreResult && isHighConfidenceSyncHit(coreResult)) {
    return
  }

  const modules = detectLazyModules(trimmed)
  await preloadLazyDatabases(modules.length > 0 ? modules : ALL_LAZY_DB_KEYS)
}

export interface FoodSuggestionsAsyncResult extends FoodSuggestionsResult {
  loading?: boolean
}

/**
 * 防抖 + 懒加载版食物建议（150ms）。
 */
export function getFoodSuggestionsAsync(
  input: string,
  limit?: number,
): Promise<FoodSuggestionsAsyncResult> {
  const query = input.trim()
  if (!query) {
    return Promise.resolve(emptyResult())
  }

  const seq = ++debounceSeq

  return new Promise((resolve) => {
    if (debounceTimer) clearTimeout(debounceTimer)
    debounceTimer = setTimeout(async () => {
      if (seq !== debounceSeq) return

      try {
        await loadSuggestionsModules(query)
        if (seq !== debounceSeq) return

        const mod = await getFullSuggestionsModule()
        if (seq !== debounceSeq) return

        resolve(mod.getFoodSuggestionsResult(query, limit))
      } catch {
        if (seq === debounceSeq) resolve(emptyResult())
      }
    }, DEBOUNCE_MS)
  })
}

/** 立即返回同步小库建议，并标记 loading（供首帧展示） */
export function getFoodSuggestionsSyncPreview(
  input: string,
  _limit?: number,
): FoodSuggestionsAsyncResult {
  const query = input.trim()
  if (!query) return emptyResult()

  const modules = detectLazyModules(query)
  const needsLazy = modules.length > 0

  if (!needsLazy) {
    return {
      mode: 'generic',
      items: [],
      totalCount: 0,
      hasMore: false,
    }
  }

  return {
    ...emptyResult(),
    loading: true,
  }
}

export async function resolveFoodSearchMatchAsync(
  inputName: string,
  selectedSuggestion: FoodSuggestion | null | undefined,
): Promise<FoodSearchMatch | null> {
  const trimmed = inputName.trim()
  if (!trimmed) return null

  const mod = await getFullSuggestionsModule()
  return mod.resolveFoodSearchMatch(trimmed, selectedSuggestion)
}

export async function getFoodSuggestionsResultAsync(
  input: string,
  limit?: number,
): Promise<FoodSuggestionsAsyncResult> {
  const query = input.trim()
  if (!query) return emptyResult()

  await loadSuggestionsModules(query)
  const mod = await getFullSuggestionsModule()
  return mod.getFoodSuggestionsResult(query, limit)
}
