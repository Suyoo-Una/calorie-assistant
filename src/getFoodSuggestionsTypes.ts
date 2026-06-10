import { normalizeSearchTerm } from './data/searchUtils'
import type {
  BeverageRecord,
  BreakfastRecord,
  DataConfidence,
  FruitRecord,
  PackagedFoodRecord,
} from './data/foodDatabaseTypes'
import type { DictionaryEntry } from './data/ingredientDictionary'
import type { FoodMatchSource } from './foodSearchShared'
import type { DishKnowledge, RecipeTemplate } from './types'

export type FoodSuggestionOriginalData =
  | RecipeTemplate
  | DishKnowledge
  | BreakfastRecord
  | FruitRecord
  | BeverageRecord
  | PackagedFoodRecord
  | DictionaryEntry
  | null

export type FoodSuggestionKind = 'product' | 'brand_header' | 'view_more'

export interface FoodSuggestion {
  id: string
  name: string
  displayName: string
  source: FoodMatchSource | 'prepared_catalog'
  category: string
  categoryTag: string
  sourceLabel: string
  kcalPer100g?: number
  recipeId?: string
  originalData: FoodSuggestionOriginalData
  rankTier: 1 | 2 | 3 | 4 | 5
  score: number
  kind?: FoodSuggestionKind
  dataConfidence?: DataConfidence
  confidenceLabel?: string
}

export interface FoodSuggestionsResult {
  mode: 'brand' | 'category' | 'generic'
  items: FoodSuggestion[]
  brandHeader?: { brandName: string; label: string }
  totalCount: number
  hasMore: boolean
  viewMoreText?: string
}

export const BRAND_SUGGESTION_COLLAPSED_LIMIT = 20
export const SUGGESTION_EXPAND_ALL_LIMIT = 9999

export function isSuggestionBound(
  inputName: string,
  selectedSuggestion: FoodSuggestion | null | undefined,
): boolean {
  if (!selectedSuggestion) return false
  return (
    normalizeSearchTerm(inputName.trim()) ===
    normalizeSearchTerm(selectedSuggestion.name)
  )
}
