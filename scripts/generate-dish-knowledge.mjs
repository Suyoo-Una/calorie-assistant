/**
 * 生成 dishKnowledgeBaseData.ts（500+ 道真实中国菜）
 * 运行: node scripts/generate-dish-knowledge.mjs
 */
import { writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { getPriorityRecipes } from './dish-priority-recipes.mjs'
import { DISH_CATALOG } from './dish-catalog.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outPath = join(__dirname, '../src/data/dishKnowledgeBaseData.ts')

/** @typedef {'湘菜'|'川菜'|'粤菜'|'鲁菜'|'东北菜'|'江浙菜'|'家常菜'|'凉菜'|'汤类'} Cuisine */
/** @typedef {'炒'|'煎'|'水煮'|'清蒸'|'凉拌'|'油炸'|'空气炸'} Method */

/**
 * @param {string} name
 * @param {string[]} aliases
 * @param {Cuisine} cuisine
 * @param {Method} method
 * @param {number} confidence
 * @param {[string, number, string][]} ings - [foodName, ratioWeight/defaultWeightRatio, category]
 */
function d(name, aliases, cuisine, method, confidence, ings) {
  return {
    dishName: name,
    aliases: aliases.length > 0 ? aliases : undefined,
    cuisineType: cuisine,
    defaultCookingMethod: method,
    confidence,
    ingredients: ings.map(([foodName, ratioWeight, category]) => ({
      foodName,
      ratioWeight,
      category,
    })),
  }
}

const TEMPLATES = {
  stirPork: (main = '五花肉', veg = '青椒') => [
    [main, 35, '主料'], [veg, 20, '配菜'], ['蒜', 4, '调料'], ['生抽', 2, '调料'],
  ],
  stirBeef: (veg = '青椒') => [
    ['牛肉', 35, '主料'], [veg, 18, '配菜'], ['姜', 3, '调料'], ['蒜', 4, '调料'],
  ],
  stirChicken: (veg = '青椒') => [
    ['鸡腿肉', 35, '主料'], [veg, 18, '配菜'], ['姜', 3, '调料'], ['蒜', 4, '调料'],
  ],
  stirEgg: (veg = '西红柿') => [
    ['鸡蛋', 30, '主料'], [veg, 25, '配菜'], ['葱', 4, '调料'],
  ],
  stirTofu: () => [
    ['豆腐', 45, '主料'], ['肉末', 10, '主料'], ['青椒', 12, '配菜'], ['蒜', 3, '调料'],
  ],
  stirVeg: (main = '白菜') => [
    [main, 50, '主料'], ['蒜', 4, '调料'], ['干辣椒', 2, '调料'],
  ],
  soupBone: (bone, veg) => [
    [bone, 28, '主料'], [veg, 32, '主料'], ['姜', 4, '调料'], ['葱', 3, '调料'],
  ],
  soupFish: (fish = '鱼片') => [
    [fish, 30, '主料'], ['豆腐', 18, '主料'], ['姜', 4, '调料'], ['葱', 4, '调料'],
  ],
  soupVeg: (main, sub) => [
    [main, 25, '主料'], [sub, 20, '主料'], ['姜', 3, '调料'], ['葱', 3, '调料'],
  ],
  cold: (main) => [
    [main, 55, '主料'], ['蒜', 5, '调料'], ['生抽', 4, '调料'], ['醋', 4, '调料'],
  ],
  steam: (main) => [
    [main, 50, '主料'], ['姜', 4, '调料'], ['葱', 4, '调料'], ['生抽', 3, '调料'],
  ],
  braise: (main) => [
    [main, 50, '主料'], ['生抽', 4, '调料'], ['冰糖', 2, '调料'], ['姜', 3, '调料'],
  ],
}

function inferDish(name, cuisine) {
  const n = name
  let method = '炒'
  let ings = TEMPLATES.stirPork()
  let confidence = 74

  if (n.includes('汤') || n.endsWith('羹')) {
    method = '水煮'
    confidence = 76
    if (n.includes('排骨') || n.includes('骨')) {
      ings = TEMPLATES.soupBone(
        '排骨',
        n.includes('玉米') ? '玉米' : n.includes('萝卜') ? '萝卜' : n.includes('藕') ? '藕' : '冬瓜',
      )
    } else if (n.includes('鱼')) {
      ings = TEMPLATES.soupFish(n.includes('鱼头') ? '鱼头' : '鱼片')
    } else if (n.includes('鸡')) {
      ings = TEMPLATES.soupVeg('鸡腿肉', '香菇')
    } else if (n.includes('番茄') || n.includes('西红柿')) {
      ings = TEMPLATES.soupVeg('西红柿', '鸡蛋')
    } else if (n.includes('紫菜')) {
      ings = TEMPLATES.soupVeg('紫菜', '鸡蛋')
    } else if (n.includes('牛肉')) {
      ings = TEMPLATES.soupBone('牛肉', '番茄')
    } else {
      ings = TEMPLATES.soupVeg('白菜', '豆腐')
    }
  } else if (
    n.startsWith('凉拌') ||
    n.startsWith('拍') ||
    n.includes('口水') ||
    n.includes('白切') ||
    n.includes('卤') ||
    cuisine === '凉菜'
  ) {
    method = '凉拌'
    confidence = 76
    const main = n.replace(/^(凉拌|拍)/, '') || '黄瓜'
    ings = TEMPLATES.cold(main.length > 1 ? main : '黄瓜')
  } else if (n.includes('蒸') || n.includes('粉蒸')) {
    method = '清蒸'
    confidence = 76
    if (n.includes('粉蒸')) {
      ings = [
        ['五花肉', 48, '主料'], ['土豆', 15, '配菜'], ['米粉', 8, '调料'], ['生抽', 3, '调料'],
      ]
    } else {
      const main = n.includes('鱼') ? '鲈鱼' : n.includes('排骨') ? '排骨' : n.includes('蛋') ? '鸡蛋' : '五花肉'
      ings = TEMPLATES.steam(main)
    }
  } else if (n.includes('红烧') || n.includes('焖') || n.includes('炖') || n.includes('煲')) {
    method = '水煮'
    confidence = 78
    if (n.includes('鱼')) ings = TEMPLATES.braise('带鱼')
    else if (n.includes('鸡')) ings = TEMPLATES.braise('鸡腿肉')
    else if (n.includes('排骨')) ings = TEMPLATES.braise('排骨')
    else ings = TEMPLATES.braise('五花肉')
  } else if (n.includes('炸') || n.includes('酥') || n.includes('锅包')) {
    method = '油炸'
    confidence = 78
    ings = [
      ['猪里脊', 45, '主料'], ['土豆淀粉', 8, '调料'], ['姜', 3, '调料'],
    ]
  } else if (n.includes('烤') || n.includes('烧鹅') || n.includes('叉烧')) {
    method = '空气炸'
    ings = TEMPLATES.braise(n.includes('鸭') ? '鸭肉' : '五花肉')
  } else if (n.includes('豆腐')) {
    ings = TEMPLATES.stirTofu()
  } else if (n.includes('鸡蛋') || n.includes('蛋')) {
    ings = TEMPLATES.stirEgg(
      n.includes('韭菜') ? '韭菜' : n.includes('苦瓜') ? '苦瓜' : '西红柿',
    )
  } else if (n.includes('牛肉')) {
    ings = TEMPLATES.stirBeef(n.includes('土豆') ? '土豆' : '青椒')
  } else if (n.includes('鸡')) {
    ings = TEMPLATES.stirChicken(n.includes('蘑菇') ? '香菇' : '青椒')
  } else if (n.includes('鱼')) {
    method = n.includes('水煮') ? '水煮' : '煎'
    ings =
      method === '水煮'
        ? [['鱼片', 38, '主料'], ['豆芽', 18, '配菜'], ['干辣椒', 5, '调料']]
        : [['鲈鱼', 42, '主料'], ['姜', 4, '调料'], ['葱', 4, '调料']]
  } else if (n.includes('虾')) {
    ings = [['虾仁', 42, '主料'], ['姜', 3, '调料'], ['葱', 4, '调料'], ['蒜', 3, '调料']]
  } else if (n.includes('茄子')) {
    ings = [['茄子', 40, '主料'], ['土豆', 15, '配菜'], ['青椒', 12, '配菜'], ['蒜', 4, '调料']]
  } else if (n.includes('土豆')) {
    ings = [['土豆', 45, '主料'], ['青椒', 15, '配菜'], ['醋', 3, '调料']]
  } else if (n.includes('花菜') || n.includes('菜花')) {
    ings = [['花菜', 42, '主料'], ['五花肉', 12, '主料'], ['蒜', 4, '调料']]
  } else if (n.includes('干锅')) {
    method = '炒'
    confidence = 78
    ings = [['花菜', 40, '主料'], ['五花肉', 14, '主料'], ['干辣椒', 4, '调料'], ['蒜', 4, '调料']]
  } else if (n.includes('白菜') || n.includes('包菜') || n.includes('娃娃菜')) {
    ings = TEMPLATES.stirVeg(n.includes('包菜') ? '包菜' : '白菜')
  } else if (n.includes('时蔬') || n.includes('青菜') || n.includes('清炒')) {
    ings = TEMPLATES.stirVeg('油麦菜')
  } else {
    ings = TEMPLATES.stirPork('猪肉', '青椒')
  }

  return d(name, [], cuisine, /** @type {Method} */ (method), confidence, ings)
}

const PRIORITY = getPriorityRecipes(d)
const allDishes = [...PRIORITY]
const seen = new Set(PRIORITY.map((p) => p.dishName))

for (const [cuisine, names] of Object.entries(DISH_CATALOG)) {
  for (const name of names) {
    if (seen.has(name)) continue
    seen.add(name)
    allDishes.push(inferDish(name, /** @type {Cuisine} */ (cuisine)))
  }
}

if (allDishes.length < 500) {
  console.error(`Only ${allDishes.length} dishes — expected at least 500`)
  process.exit(1)
}

console.log(`Generated ${allDishes.length} dishes`)

const byCuisine = {}
for (const dish of allDishes) {
  byCuisine[dish.cuisineType] = (byCuisine[dish.cuisineType] ?? 0) + 1
}
console.log('By cuisine:', byCuisine)

const fileContent = `/* eslint-disable */
/** 自动生成：node scripts/generate-dish-knowledge.mjs — 共 ${allDishes.length} 道菜（真实菜名，无组合假名） */
import type { DishKnowledge } from '../types'

export const DISH_KNOWLEDGE_DATA: DishKnowledge[] = ${JSON.stringify(allDishes, null, 2)}
`

writeFileSync(outPath, fileContent, 'utf8')
console.log(`Written to ${outPath}`)
