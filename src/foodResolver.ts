import { inferFoodNutritionWithAi } from './api/aiNutritionApi'
import { searchUsdaFoodsParsed } from './api/usdaApi'
import { toUsdaSearchTerm } from './chineseFoodMap'
import {
  matchMeatProfile,
  meatProfileToNutrition,
} from './data/meatProfiles'
import { findFood, foodToNutrition, foodToOptionalNutrients } from './foods'
import type { Ingredient, NutritionPer100g } from './types'

export type FoodSource =
  | 'local'
  | 'registry'
  | 'usda'
  | 'ai'
  | 'manual'
  | 'meat_profile'

export interface ResolvedFood {
  displayName: string
  nutrition: NutritionPer100g
  source: FoodSource
  sugarPer100g?: number
  fiberPer100g?: number
  meatProfileId?: string
  edibleRate?: number
  isBoneIn?: boolean
  isGenericMeat?: boolean
  matchWarning?: string
}

export function resolvedFoodToIngredientMeta(
  resolved: ResolvedFood,
): Pick<
  Ingredient,
  | 'name'
  | 'kcalPer100g'
  | 'proteinPer100g'
  | 'fatPer100g'
  | 'carbsPer100g'
  | 'fromLibrary'
  | 'source'
  | 'needsManualKcal'
  | 'meatProfileId'
  | 'edibleRate'
  | 'isBoneIn'
  | 'isGenericMeat'
  | 'meatMatchWarning'
  | 'sugarPer100g'
  | 'fiberPer100g'
> {
  const ingredientSource: Ingredient['source'] =
    resolved.source === 'meat_profile'
      ? 'meat_profile'
      : resolved.source === 'ai'
        ? 'ai'
        : resolved.source === 'registry'
          ? 'local'
          : resolved.source

  return {
    name: resolved.displayName,
    kcalPer100g: resolved.nutrition.kcal,
    proteinPer100g: resolved.nutrition.protein,
    fatPer100g: resolved.nutrition.fat,
    carbsPer100g: resolved.nutrition.carbs,
    fromLibrary:
      resolved.source === 'local' ||
      resolved.source === 'registry' ||
      resolved.source === 'meat_profile',
    source: ingredientSource,
    needsManualKcal: false,
    meatProfileId: resolved.meatProfileId,
    edibleRate: resolved.edibleRate,
    isBoneIn: resolved.isBoneIn,
    isGenericMeat: resolved.isGenericMeat,
    meatMatchWarning: resolved.matchWarning,
    sugarPer100g: resolved.sugarPer100g,
    fiberPer100g: resolved.fiberPer100g,
  }
}

async function resolveFromRegistry(trimmed: string): Promise<ResolvedFood | null> {
  const { findRegistryItem } = await import('./foodRegistry')
  const item = findRegistryItem(trimmed, {
    kinds: ['food'],
    minScore: 80,
  })
  if (!item || item.kind !== 'food') return null

  return {
    displayName: item.name,
    nutrition: item.nutrition,
    source: 'registry',
    sugarPer100g: item.source.sugar,
    fiberPer100g: item.source.fiber,
  }
}

/**
 * 解析食材营养：
 * meatProfiles → foods.ts → foodRegistry → USDA → AI推断 → 未找到
 */
export async function resolveFoodNutrition(
  foodName: string,
): Promise<ResolvedFood | null> {
  const trimmed = foodName.trim()
  if (!trimmed) return null

  const meatMatch = matchMeatProfile(trimmed)
  if (meatMatch) {
    const { profile } = meatMatch
    return {
      displayName: profile.name,
      nutrition: meatProfileToNutrition(profile),
      source: 'meat_profile',
      sugarPer100g: 0,
      fiberPer100g: 0,
      meatProfileId: profile.id,
      edibleRate: profile.edibleRate,
      isBoneIn: profile.isBoneIn,
      isGenericMeat: profile.isGeneric,
      matchWarning: profile.isGeneric ? profile.notes : undefined,
    }
  }

  const local = findFood(trimmed)
  if (local) {
    return {
      displayName: local.name,
      nutrition: foodToNutrition(local),
      source: 'local',
      ...foodToOptionalNutrients(local),
    }
  }

  const registry = await resolveFromRegistry(trimmed)
  if (registry) return registry

  const usdaTerm = toUsdaSearchTerm(trimmed) ?? trimmed
  try {
    const results = await searchUsdaFoodsParsed(usdaTerm)
    const best = results[0]
    if (best) {
      return {
        displayName: trimmed,
        nutrition: {
          kcal: best.kcal,
          protein: best.protein,
          fat: best.fat,
          carbs: best.carbs,
        },
        source: 'usda',
      }
    }
  } catch {
    // USDA 不可用时继续 AI 推断
  }

  try {
    const aiNutrition = await inferFoodNutritionWithAi(trimmed)
    if (aiNutrition) {
      return {
        displayName: trimmed,
        nutrition: aiNutrition,
        source: 'ai',
      }
    }
  } catch {
    // AI 不可用时回退为未找到
  }

  return null
}
