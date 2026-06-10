import type { FruitRecord } from './foodDatabaseTypes'
import { fruitRecordToPackaged } from './foodDatabaseTypes'

export const FRUIT_CATEGORY = 'fruit' as const

const SOURCE = '中国食物成分表（第6版）'

function f(
  name: string,
  kcalPer100g: number,
  protein: number,
  fat: number,
  carb: number,
  sugar: number,
  fiber: number,
  aliases?: string[],
  servingG?: number,
): FruitRecord {
  return {
    name,
    aliases,
    kcalPer100g,
    protein,
    fat,
    carb,
    sugar,
    fiber,
    source: SOURCE,
    servingG,
    tags: ['水果'],
  }
}

/**
 * 水果营养库
 * - 可食部按每 100g 计
 * - 常用俗称写入 aliases，支持「苹果」→「苹果果肉」等别名命中
 */
export const FRUIT_DATABASE: readonly FruitRecord[] = [
  f('苹果果肉', 52, 0.2, 0.2, 13.5, 10.2, 1.2, [
    '苹果',
    '红富士',
    '富士苹果',
    '国光苹果',
  ], 180),
  f('香蕉', 93, 1.4, 0.2, 22.0, 12.2, 1.2, ['大香蕉', '芭蕉'], 120),
  f('橙', 47, 0.8, 0.2, 11.1, 9.5, 0.6, ['橙子', '甜橙', '脐橙'], 150),
  f('橘', 43, 0.8, 0.1, 10.3, 9.1, 0.5, ['橘子', '蜜橘', '砂糖橘', '柑'], 130),
  f('梨', 44, 0.3, 0.1, 13.1, 9.1, 3.1, ['雪梨', '鸭梨', '香梨', '库尔勒香梨'], 170),
  f('葡萄', 44, 0.5, 0.2, 10.3, 9.9, 0.4, ['提子', '巨峰葡萄', '红提'], 100),
  f('西瓜', 25, 0.6, 0.1, 5.8, 4.9, 0.3, ['麒麟瓜', '美都西瓜'], 300),
  f('哈密瓜', 34, 0.5, 0.1, 7.9, 5.9, 0.4, ['甜瓜', '网纹瓜'], 200),
  f('草莓', 32, 1.0, 0.2, 7.1, 4.9, 2.0, ['士多啤梨'], 150),
  f('蓝莓', 57, 0.7, 0.3, 14.5, 10.0, 2.4, ['越橘'], 80),
  f('芒果', 35, 0.6, 0.2, 8.3, 7.9, 1.3, ['台农芒果', '贵妃芒'], 200),
  f('猕猴桃', 61, 0.8, 0.6, 14.5, 9.0, 2.6, ['奇异果', 'kiwi'], 100),
  f('火龙果', 51, 1.1, 0.2, 13.3, 7.5, 1.6, ['红心火龙果', '白心火龙果'], 200),
  f('榴莲', 147, 2.6, 3.3, 28.3, 6.5, 1.7, ['金枕榴莲', '猫山王'], 100),
  f('牛油果', 160, 2.0, 14.7, 8.5, 0.3, 6.7, ['鳄梨', 'avocado'], 100),
  f('菠萝', 41, 0.5, 0.1, 10.8, 8.4, 1.0, ['凤梨', '金钻凤梨'], 150),
  f('樱桃', 46, 1.1, 0.2, 10.2, 8.2, 0.3, ['车厘子', '大樱桃'], 80),
  f('山竹', 73, 0.4, 0.2, 18.0, 16.8, 1.5, ['泰国山竹'], 80),
  f('柚', 41, 0.8, 0.2, 9.5, 6.5, 0.4, ['柚子', '蜜柚', '葡萄柚', '西柚'], 200),
  f('百香果', 97, 2.2, 0.7, 23.4, 11.9, 10.4, ['鸡蛋果', '西番莲'], 50),
]

/** 供 foodRegistry 索引的 PackagedFoodRecord 视图 */
export const FRUIT_PACKAGED_DATABASE = FRUIT_DATABASE.map(fruitRecordToPackaged)

export function getFruitCount(): number {
  return FRUIT_DATABASE.length
}

/** 按名称或别名精确查找水果（含「苹果」→「苹果果肉」） */
export function findFruit(name: string): FruitRecord | undefined {
  const query = name.trim().toLowerCase().replace(/\s+/g, '')
  if (!query) return undefined

  const normalize = (s: string) => s.trim().toLowerCase().replace(/\s+/g, '')

  for (const fruit of FRUIT_DATABASE) {
    if (normalize(fruit.name) === query) return fruit
  }
  for (const fruit of FRUIT_DATABASE) {
    if (fruit.aliases?.some((alias) => normalize(alias) === query)) {
      return fruit
    }
  }
  return undefined
}

/** 模糊搜索水果 */
export function searchFruits(keyword: string, limit = 10): FruitRecord[] {
  const query = keyword.trim().toLowerCase().replace(/\s+/g, '')
  if (!query) return []

  const normalize = (s: string) => s.trim().toLowerCase().replace(/\s+/g, '')

  const scored = FRUIT_DATABASE.map((fruit) => {
    const terms = [fruit.name, ...(fruit.aliases ?? [])]
    let score = 0
    for (const term of terms) {
      const n = normalize(term)
      if (n === query) score = 100
      else if (n.startsWith(query)) score = Math.max(score, 80)
      else if (n.includes(query)) score = Math.max(score, 60)
      else if (query.includes(n)) score = Math.max(score, 50)
    }
    return { fruit, score }
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)

  return scored.slice(0, limit).map((item) => item.fruit)
}
