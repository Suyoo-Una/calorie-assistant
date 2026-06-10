import {
  ALL_LAZY_DB_KEYS,
  detectLazyModules,
  preloadLazyDatabases,
} from './data/lazyFoodDatabases'
import { searchFoodCore } from './foodSearchCore'
import {
  isHighConfidenceSyncHit,
  type FoodSearchMatch,
} from './foodSearchShared'

let fullSearchModule: typeof import('./searchFoodByName') | null = null

async function getFullSearchModule() {
  if (!fullSearchModule) {
    fullSearchModule = await import('./searchFoodByName')
  }
  return fullSearchModule
}

/**
 * 异步食物搜索：先查同步小库；必要时懒加载大库后完整搜索。
 * 结果与 searchFoodByName 一致。
 */
export async function searchFoodByNameAsync(
  inputName: string,
): Promise<FoodSearchMatch | null> {
  const trimmed = inputName.trim()
  if (!trimmed) return null

  const coreResult = searchFoodCore(trimmed)
  if (coreResult && isHighConfidenceSyncHit(coreResult)) {
    return coreResult
  }

  const modules = detectLazyModules(trimmed)
  const toLoad = modules.length > 0 ? modules : ALL_LAZY_DB_KEYS
  await preloadLazyDatabases(toLoad)

  const { searchFoodByName } = await getFullSearchModule()
  return searchFoodByName(trimmed)
}

export async function searchFoodByNameAllAsync(
  inputName: string,
  limit = 10,
): Promise<FoodSearchMatch[]> {
  const trimmed = inputName.trim()
  if (!trimmed) return []

  await preloadLazyDatabases(detectLazyModules(trimmed).length > 0 ? detectLazyModules(trimmed) : ALL_LAZY_DB_KEYS)
  const { searchFoodByNameAll } = await getFullSearchModule()
  return searchFoodByNameAll(trimmed, limit)
}
