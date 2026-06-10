import type { PackagedFoodRecord } from './foodDatabaseTypes'
import { brandFoodRecordToPackaged } from './foodDatabaseTypes'
import { BRAND_FOOD_RAW } from './brandFoodDatabaseData'

export const BRAND_FOOD_CATEGORY = 'brand' as const

/** 连锁品牌食品数据库（官网营养信息，每 100g / 100ml） */
export const BRAND_FOOD_DATABASE: readonly PackagedFoodRecord[] =
  BRAND_FOOD_RAW.map(brandFoodRecordToPackaged)

export function getBrandFoodCount(): number {
  return BRAND_FOOD_DATABASE.length
}

export function getBrandFoodRawCount(): number {
  return BRAND_FOOD_RAW.length
}
