import type { PackagedFoodRecord } from './foodDatabaseTypes'

export const DIET_MEAL_CATEGORY = 'diet' as const

/** 减脂餐数据库 — 架构占位，后续批量扩充 */
export const DIET_MEAL_DATABASE: readonly PackagedFoodRecord[] = [
  {
    name: '鸡胸沙拉',
    aliases: ['轻食沙拉', '鸡肉沙拉'],
    kcal: 95,
    protein: 12.0,
    fat: 3.5,
    carbs: 5.0,
    servingG: 250,
    tags: ['轻食', '高蛋白'],
  },
  {
    name: '水煮西兰花',
    aliases: ['西兰花'],
    kcal: 34,
    protein: 2.8,
    fat: 0.4,
    carbs: 6.6,
    servingG: 150,
    tags: ['蔬菜', '低卡'],
  },
  {
    name: '糙米饭',
    aliases: ['杂粮饭'],
    kcal: 111,
    protein: 2.6,
    fat: 0.9,
    carbs: 23.0,
    servingG: 150,
    tags: ['主食', '低GI'],
  },
]

export function getDietMealCount(): number {
  return DIET_MEAL_DATABASE.length
}
