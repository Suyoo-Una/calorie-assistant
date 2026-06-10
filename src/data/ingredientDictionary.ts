import { findFood, foodToNutrition } from '../foods'
import type { NutritionPer100g } from '../types'

export type DictCategory =
  | 'vegetable'
  | 'protein'
  | 'staple'
  | 'oil'
  | 'seasoning'

export interface DictionaryEntry {
  name: string
  aliases?: string[]
  category: DictCategory
  defaultRatioWeight: number
  kcalPer100g?: number
  proteinPer100g?: number
  fatPer100g?: number
  carbsPer100g?: number
  priority: number
}

function e(
  name: string,
  category: DictCategory,
  ratio: number,
  priority: number,
  aliases?: string[],
  nutrition?: Partial<
    NutritionPer100g & {
      kcalPer100g?: number
      proteinPer100g?: number
      fatPer100g?: number
      carbsPer100g?: number
    }
  >,
): DictionaryEntry {
  const n = nutrition
  return {
    name,
    aliases,
    category,
    defaultRatioWeight: ratio,
    priority,
    kcalPer100g: n?.kcalPer100g ?? n?.kcal,
    proteinPer100g: n?.proteinPer100g ?? n?.protein,
    fatPer100g: n?.fatPer100g ?? n?.fat,
    carbsPer100g: n?.carbsPer100g ?? n?.carbs,
  }
}

/** 中文食材词典（最长词优先 + priority 防误拆） */
export const INGREDIENT_DICTIONARY: DictionaryEntry[] = [
  // ===== 蔬菜类 =====
  e('西红柿', 'vegetable', 7, 12, ['番茄']),
  e('番茄', 'vegetable', 7, 11),
  e('冬瓜', 'vegetable', 7, 12),
  e('黄瓜', 'vegetable', 7, 12),
  e('土豆', 'vegetable', 7, 12, ['马铃薯']),
  e('胡萝卜', 'vegetable', 6, 11),
  e('青椒', 'vegetable', 6, 12),
  e('尖椒', 'vegetable', 6, 11, ['辣椒']),
  e('菠菜', 'vegetable', 7, 12),
  e('生菜', 'vegetable', 7, 12),
  e('油麦菜', 'vegetable', 7, 11),
  e('白菜', 'vegetable', 7, 11, ['大白菜']),
  e('娃娃菜', 'vegetable', 7, 11),
  e('包菜', 'vegetable', 7, 12, ['圆白菜', '卷心菜']),
  e('西兰花', 'vegetable', 6, 12),
  e('花菜', 'vegetable', 6, 11, ['菜花']),
  e('茄子', 'vegetable', 7, 12),
  e('豆角', 'vegetable', 6, 12, ['长豆角', '豇豆']),
  e('芹菜', 'vegetable', 6, 12),
  e('西芹', 'vegetable', 6, 11),
  e('韭菜', 'vegetable', 6, 12),
  e('蒜苗', 'vegetable', 6, 12, ['青蒜', '蒜薹', '蒜苔']),
  e('木耳', 'vegetable', 4, 12, ['黑木耳']),
  e('香菇', 'vegetable', 4, 12, ['蘑菇']),
  e('金针菇', 'vegetable', 4, 12),
  e('苦瓜', 'vegetable', 7, 12),
  e('丝瓜', 'vegetable', 7, 11),
  e('南瓜', 'vegetable', 7, 11),
  e('藕', 'vegetable', 6, 11, ['莲藕']),
  e('豆芽', 'vegetable', 5, 11, ['黄豆芽', '绿豆芽']),
  e('洋葱', 'vegetable', 5, 11),
  e('莴笋', 'vegetable', 6, 11),
  e('空心菜', 'vegetable', 7, 11, ['通心菜']),
  e('油菜', 'vegetable', 7, 11, ['小白菜', '上海青']),
  e('西葫芦', 'vegetable', 6, 11, ['角瓜']),
  e('玉米', 'vegetable', 5, 11),

  // ===== 蛋白类 =====
  e('鸡蛋', 'protein', 5, 15, ['蛋'], { kcalPer100g: 144, proteinPer100g: 13.3, fatPer100g: 8.8, carbsPer100g: 2.8 }),
  e('虾仁', 'protein', 4, 14, ['明虾']),
  e('虾', 'protein', 4, 10),
  e('鸡胸肉', 'protein', 5, 14, ['鸡肉', '鸡脯肉']),
  e('鸡腿', 'protein', 5, 13, ['鸡腿肉']),
  e('猪肉', 'protein', 5, 12),
  e('瘦肉', 'protein', 5, 13),
  e('肉丝', 'protein', 4, 14),
  e('肉片', 'protein', 4, 13),
  e('猪里脊', 'protein', 5, 14, ['里脊']),
  e('猪五花', 'protein', 5, 13, ['五花肉']),
  e('排骨', 'protein', 5, 13, ['猪排骨']),
  e('牛肉', 'protein', 5, 13, ['牛腩', '牛腱']),
  e('羊肉', 'protein', 5, 12),
  e('鱼', 'protein', 5, 11),
  e('鱼片', 'protein', 4, 13),
  e('鲈鱼', 'protein', 5, 13),
  e('带鱼', 'protein', 5, 12),
  e('鲫鱼', 'protein', 5, 12),
  e('豆腐', 'protein', 5, 13, ['北豆腐', '老豆腐']),
  e('嫩豆腐', 'protein', 5, 12, ['内酯豆腐']),
  e('豆干', 'protein', 4, 12, ['香干']),
  e('腐竹', 'protein', 3, 12),
  e('鸭', 'protein', 5, 11, ['鸭肉']),

  // ===== 主食类 =====
  e('米饭', 'staple', 8, 13, ['白米饭', '大米饭'], { kcalPer100g: 116, proteinPer100g: 2.6, fatPer100g: 0.3, carbsPer100g: 25.9 }),
  e('面条', 'staple', 8, 13, ['挂面', '切面'], { kcalPer100g: 137, proteinPer100g: 4.5, fatPer100g: 0.9, carbsPer100g: 28.5 }),
  e('粉丝', 'staple', 4, 12, ['粉条'], { kcalPer100g: 338, proteinPer100g: 0.2, fatPer100g: 0.1, carbsPer100g: 84 }),
  e('年糕', 'staple', 6, 12, undefined, { kcalPer100g: 154, proteinPer100g: 3.0, fatPer100g: 0.5, carbsPer100g: 34 }),
  e('馒头', 'staple', 7, 12, undefined, { kcalPer100g: 221, proteinPer100g: 7.0, fatPer100g: 1.1, carbsPer100g: 47 }),
  e('红薯', 'staple', 6, 12, ['地瓜'], { kcalPer100g: 99, proteinPer100g: 1.1, fatPer100g: 0.2, carbsPer100g: 23.1 }),
  e('紫薯', 'staple', 6, 12, undefined, { kcalPer100g: 82, proteinPer100g: 1.5, fatPer100g: 0.2, carbsPer100g: 20 }),
  e('山药', 'staple', 6, 12, undefined, { kcalPer100g: 57, proteinPer100g: 1.9, fatPer100g: 0.2, carbsPer100g: 12.4 }),

  // ===== 高热量调料 =====
  e('食用油', 'oil', 1, 20, undefined, { kcalPer100g: 899, fatPer100g: 99.9 }),
  e('花生油', 'oil', 1, 19, undefined, { kcalPer100g: 899, fatPer100g: 99.9 }),
  e('香油', 'oil', 1, 19, ['芝麻油', '麻油'], { kcalPer100g: 898, fatPer100g: 99.7 }),
  e('辣椒油', 'oil', 1, 18, undefined, { kcalPer100g: 900, fatPer100g: 99 }),
  e('芝麻酱', 'oil', 1, 18, undefined, { kcalPer100g: 630, proteinPer100g: 19.2, fatPer100g: 52.7, carbsPer100g: 22.7 }),
  e('花生酱', 'oil', 1, 17, undefined, { kcalPer100g: 590, proteinPer100g: 25, fatPer100g: 50, carbsPer100g: 20 }),
  e('沙拉酱', 'oil', 1, 16, undefined, { kcalPer100g: 680, fatPer100g: 70, carbsPer100g: 8 }),
  e('白糖', 'seasoning', 1, 18, ['糖', '砂糖'], { kcalPer100g: 400, carbsPer100g: 99.9 }),
  e('冰糖', 'seasoning', 1, 17, undefined, { kcalPer100g: 397, carbsPer100g: 99.3 }),
  e('蜂蜜', 'seasoning', 1, 17, undefined, { kcalPer100g: 321, carbsPer100g: 82 }),
  e('淀粉', 'seasoning', 1, 17, ['生粉', '玉米淀粉'], { kcalPer100g: 346, carbsPer100g: 85 }),
  e('面粉', 'seasoning', 1, 16, ['小麦粉'], { kcalPer100g: 364, carbsPer100g: 73.6 }),

  // ===== 低热量调料 =====
  e('盐', 'seasoning', 1, 15, undefined, { kcalPer100g: 0 }),
  e('味精', 'seasoning', 1, 14, undefined, { kcalPer100g: 0 }),
  e('鸡精', 'seasoning', 1, 14, undefined, { kcalPer100g: 0 }),
  e('生抽', 'seasoning', 1, 16, ['酱油'], { kcalPer100g: 63, proteinPer100g: 5.6, carbsPer100g: 10.1 }),
  e('老抽', 'seasoning', 1, 15, undefined, { kcalPer100g: 63, proteinPer100g: 5.6, carbsPer100g: 10.1 }),
  e('醋', 'seasoning', 1, 16, ['陈醋', '米醋'], { kcalPer100g: 31, carbsPer100g: 6.2 }),
  e('蚝油', 'seasoning', 1, 15, undefined, { kcalPer100g: 114, carbsPer100g: 24.5 }),
  e('料酒', 'seasoning', 1, 14, undefined, { kcalPer100g: 47, carbsPer100g: 11 }),
  e('葱', 'seasoning', 1, 13, ['大葱', '小葱'], { kcalPer100g: 30, carbsPer100g: 6.5 }),
  e('姜', 'seasoning', 1, 13, ['生姜'], { kcalPer100g: 41, carbsPer100g: 8 }),
  e('蒜', 'seasoning', 1, 13, ['大蒜'], { kcalPer100g: 126, carbsPer100g: 27.6 }),
  e('胡椒粉', 'seasoning', 1, 14, undefined, { kcalPer100g: 0 }),
  e('辣椒', 'seasoning', 1, 12, ['小米辣', '干辣椒'], { kcalPer100g: 32, carbsPer100g: 6 }),
  e('花椒', 'seasoning', 1, 13, undefined, { kcalPer100g: 258, carbsPer100g: 66.5 }),
]

export interface MatchToken {
  entry: DictionaryEntry
  matchedText: string
  start: number
  end: number
}

/** 所有可匹配词（名称 + 别名），按长度降序、优先级降序 */
export function getSortedMatchTerms(): Array<{
  term: string
  entry: DictionaryEntry
}> {
  const terms: Array<{ term: string; entry: DictionaryEntry; len: number; priority: number }> = []

  for (const entry of INGREDIENT_DICTIONARY) {
    terms.push({
      term: entry.name,
      entry,
      len: entry.name.length,
      priority: entry.priority,
    })
    for (const alias of entry.aliases ?? []) {
      terms.push({
        term: alias,
        entry,
        len: alias.length,
        priority: entry.priority,
      })
    }
  }

  return terms
    .sort((a, b) => b.len - a.len || b.priority - a.priority)
    .map(({ term, entry }) => ({ term, entry }))
}

export function isCoreCategory(category: DictCategory): boolean {
  return category === 'vegetable' || category === 'protein' || category === 'staple'
}

/** 从词典或 foods.ts 获取营养估算 */
export function getEntryNutrition(entry: DictionaryEntry): NutritionPer100g {
  const local = findFood(entry.name)
  if (local) return foodToNutrition(local)

  for (const alias of entry.aliases ?? []) {
    const food = findFood(alias)
    if (food) return foodToNutrition(food)
  }

  if (entry.kcalPer100g != null) {
    return {
      kcal: entry.kcalPer100g,
      protein: entry.proteinPer100g ?? 0,
      fat: entry.fatPer100g ?? 0,
      carbs: entry.carbsPer100g ?? 0,
    }
  }

  const defaults: Record<DictCategory, NutritionPer100g> = {
    vegetable: { kcal: 25, protein: 1.5, fat: 0.2, carbs: 4 },
    protein: { kcal: 150, protein: 18, fat: 8, carbs: 2 },
    staple: { kcal: 130, protein: 3, fat: 0.5, carbs: 28 },
    oil: { kcal: 899, protein: 0, fat: 99.9, carbs: 0 },
    seasoning: { kcal: 50, protein: 2, fat: 1, carbs: 8 },
  }
  return defaults[entry.category]
}

export function dictCategoryToIngredientType(
  category: DictCategory,
): '主料' | '配菜' | '调料' | '油脂' {
  switch (category) {
    case 'oil':
      return '油脂'
    case 'seasoning':
      return '调料'
    case 'protein':
    case 'staple':
      return '主料'
    case 'vegetable':
      return '配菜'
  }
}
