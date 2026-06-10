import type { PackagedFoodRecord } from './foodDatabaseTypes'

export const DESSERT_CATEGORY = 'dessert' as const

/** 甜品数据库 — 架构占位，后续批量扩充 */
export const DESSERT_DATABASE: readonly PackagedFoodRecord[] = [
  {
    name: '提拉米苏',
    aliases: ['Tiramisu'],
    kcal: 240,
    protein: 4.5,
    fat: 14.0,
    carbs: 24.0,
    servingG: 100,
    tags: ['西式甜品'],
  },
  {
    name: '双皮奶',
    kcal: 120,
    protein: 4.0,
    fat: 6.0,
    carbs: 12.0,
    servingG: 150,
    tags: ['广式甜品'],
  },
  {
    name: '杨枝甘露',
    kcal: 95,
    protein: 1.2,
    fat: 2.5,
    carbs: 18.0,
    servingG: 200,
    tags: ['港式甜品'],
  },
]

export function getDessertCount(): number {
  return DESSERT_DATABASE.length
}
