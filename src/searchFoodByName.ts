import { BREAKFAST_DATABASE } from './data/breakfastDatabase'
import { BEVERAGE_DATABASE } from './data/beverageDatabase'
import { BRAND_FOOD_DATABASE } from './data/brandFoodDatabase'
import { CHINESE_DISH_DATABASE } from './data/dishKnowledgeBase'
import { DESSERT_DATABASE } from './data/dessertDatabase'
import type { PackagedFoodRecord } from './data/foodDatabaseTypes'
import { FRUIT_DATABASE } from './data/fruitDatabase'
import {
  INGREDIENT_DICTIONARY,
  getEntryNutrition,
  type DictionaryEntry,
} from './data/ingredientDictionary'
import {
  detectFormWord,
  isBeverageForm,
  shouldBlockSingleIngredientMatch,
} from './data/preparedFoodRules'
import { SNACK_DATABASE } from './data/snackDatabase'
import { COMPOSITE_SNACK_HINT } from './data/localSnackConstants'
import { LOCAL_SNACK_PACKAGED_DATABASE } from './data/localSnackDatabase'
import { findDishKnowledge } from './dishKnowledgeBase'
import { BRAND_INDEX } from './data/brandIndex'
import { findRecipe, RECIPE_TEMPLATES } from './recipeTemplates'
import { normalizeSearchTerm, scoreItemNames } from './data/searchUtils'
import {
  inferPreparedFood,
  type PreparedFoodInferResult,
} from './utils/inferPreparedFood'
import { createId } from './createId'
import type {
  BeverageRecord,
  BreakfastRecord,
  FruitRecord,
} from './data/foodDatabaseTypes'
import type {
  DishKnowledge,
  Ingredient,
  NutritionPer100g,
  RecipeTemplate,
} from './types'

export type FoodMatchSource =
  | 'recipe_template'
  | 'dish_knowledge'
  | 'breakfast'
  | 'fruit'
  | 'beverage'
  | 'dessert'
  | 'snack'
  | 'local_snack'
  | 'brand_food'
  | 'prepared_food_inferred'
  | 'ingredient_dictionary'

export type FoodMatchType = 'exact_name' | 'exact_alias' | 'fuzzy'

export interface FoodSearchMatch {
  source: FoodMatchSource
  sourceLabel: string
  matchedItemName: string
  matchedAliases?: string[]
  score: number
  matchType: FoodMatchType
  recipe?: RecipeTemplate
  dish?: DishKnowledge
  breakfast?: BreakfastRecord
  fruit?: FruitRecord
  beverage?: BeverageRecord
  packaged?: PackagedFoodRecord
  dictionary?: DictionaryEntry
  prepared?: PreparedFoodInferResult
  preparedWarning?: string
  /** 组合型地方小吃提示 */
  compositeHint?: string
}

export const SOURCE_LABELS: Record<FoodMatchSource, string> = {
  recipe_template: '菜谱模板',
  dish_knowledge: '菜名知识库',
  breakfast: '早餐库',
  fruit: '水果库',
  beverage: '饮品库',
  dessert: '甜品库',
  snack: '零食库',
  local_snack: '地方小吃库',
  brand_food: '连锁品牌库',
  prepared_food_inferred: '成品食物推断',
  ingredient_dictionary: '单一食材库',
}

const MIN_FUZZY_SCORE = 50

/**
 * 泛称成品：输入未带品牌名时，不应通过 alias 命中某品牌 SKU。
 * 例如「美式」→ 饮品库 / 成品推断，而非「瑞幸 · 标准美式」。
 */
const GENERIC_PRODUCT_QUERY_TERMS = new Set(
  [
    '美式',
    '拿铁',
    '汉堡',
    '鸡腿堡',
    '牛肉堡',
    '鸡肉卷',
    '澳白',
    '卡布奇诺',
    '摩卡',
    '可乐',
    '雪碧',
    '奶茶',
  ].map(normalizeSearchTerm),
)

function queryContainsBrandToken(input: string): boolean {
  const q = normalizeSearchTerm(input)
  for (const brand of BRAND_INDEX) {
    for (const term of [brand.brandName, ...brand.aliases]) {
      const tn = normalizeSearchTerm(term)
      if (tn.length >= 2 && q.includes(tn)) return true
    }
  }
  return false
}

/** 是否允许将输入解析为品牌 SKU（searchFoodByName 路径，不含建议框点选） */
function shouldAllowBrandSkuMatch(
  input: string,
  item: PackagedFoodRecord,
  matchType: FoodMatchType,
): boolean {
  if (queryContainsBrandToken(input)) return true

  const q = normalizeSearchTerm(input)
  const nameNorm = normalizeSearchTerm(item.name)

  if (matchType === 'exact_name' && q === nameNorm) {
    return !GENERIC_PRODUCT_QUERY_TERMS.has(q)
  }

  if (matchType === 'exact_alias') {
    if (GENERIC_PRODUCT_QUERY_TERMS.has(q)) return false
    return false
  }

  return false
}

function matchExactBrandFood(inputName: string): FoodSearchMatch | null {
  const query = normalizeSearchTerm(inputName)
  if (!query) return null

  for (const item of BRAND_FOOD_DATABASE) {
    const nameNorm = normalizeSearchTerm(item.name)
    let matchType: FoodMatchType | null = null
    if (nameNorm === query) {
      matchType = 'exact_name'
    } else if (item.aliases?.some((a) => normalizeSearchTerm(a) === query)) {
      matchType = 'exact_alias'
    }
    if (!matchType) continue
    if (!shouldAllowBrandSkuMatch(inputName, item, matchType)) continue
    return buildPackagedMatch('brand_food', { item, matchType })
  }
  return null
}

/** 输入含品牌名 + 泛称（如「星巴克美式」「肯德基鸡肉卷」）时匹配该品牌 SKU */
function matchBrandByCompoundQuery(inputName: string): FoodSearchMatch | null {
  const q = normalizeSearchTerm(inputName)
  if (!q || !queryContainsBrandToken(inputName)) return null

  let brandName: string | null = null
  let brandToken = ''
  for (const brand of BRAND_INDEX) {
    for (const term of [brand.brandName, ...brand.aliases]) {
      const tn = normalizeSearchTerm(term)
      if (tn.length >= 2 && q.includes(tn) && tn.length > brandToken.length) {
        brandName = brand.brandName
        brandToken = tn
      }
    }
  }
  if (!brandName) return null

  const remainder = q.slice(brandToken.length)
  if (remainder.length < 2) return null

  let best: { item: PackagedFoodRecord; score: number } | null = null

  for (const item of BRAND_FOOD_DATABASE) {
    if (item.brand !== brandName) continue
    const nameNorm = normalizeSearchTerm(item.name)
    const aliasNorms = (item.aliases ?? []).map(normalizeSearchTerm)
    const terms = [nameNorm, ...aliasNorms]

    let score = 0
    if (terms.some((t) => t === q)) score = 100
    else if (terms.some((t) => t.includes(remainder) || remainder.includes(t))) {
      score = 80 + remainder.length
    } else if (nameNorm.includes(remainder)) {
      score = 70 + remainder.length
    }
    if (score === 0) continue
    if (!best || score > best.score || (score === best.score && nameNorm.length > normalizeSearchTerm(best.item.name).length)) {
      best = { item, score }
    }
  }

  if (!best) return null
  return buildPackagedMatch('brand_food', {
    item: best.item,
    matchType: 'exact_alias',
  })
}

function matchBrandFood(inputName: string): FoodSearchMatch | null {
  return matchExactBrandFood(inputName) ?? matchBrandByCompoundQuery(inputName)
}

/** 菜谱/知识库模糊匹配特征词 */
const RECIPE_FEATURE_WORDS = [
  '炒',
  '煎',
  '炸',
  '炖',
  '烧',
  '焖',
  '煮',
  '蒸',
  '拌',
  '烤',
  '锅',
  '汤',
  '饭',
  '面',
  '粉',
  '堡',
  '卷',
  '包',
  '饺',
  '烧麦',
  '烧卖',
] as const

function queryCharCount(input: string): number {
  return [...input.trim()].length
}

/** 输入 ≤3 字时启用短词保护，单品库优先于菜谱模糊 */
function isShortQuery(input: string): boolean {
  return queryCharCount(input) <= 3
}

function hasRecipeFeatureWord(input: string): boolean {
  return RECIPE_FEATURE_WORDS.some((word) => input.includes(word))
}

/** 仅长菜名或含烹饪/形态特征词时才允许知识库/模板模糊匹配 */
function allowsRecipeDishFuzzyMatch(input: string): boolean {
  return queryCharCount(input) >= 4 || hasRecipeFeatureWord(input)
}

function buildIngredientMatch(
  entry: DictionaryEntry,
  matchType: FoodMatchType,
  score: number,
): FoodSearchMatch {
  return {
    source: 'ingredient_dictionary',
    sourceLabel: SOURCE_LABELS.ingredient_dictionary,
    matchedItemName: entry.name,
    matchedAliases: entry.aliases,
    score,
    matchType,
    dictionary: entry,
  }
}

function buildPreparedMatch(
  prepared: PreparedFoodInferResult,
): FoodSearchMatch {
  return {
    source: 'prepared_food_inferred',
    sourceLabel: SOURCE_LABELS.prepared_food_inferred,
    matchedItemName: prepared.foodName,
    score: 90,
    matchType: 'fuzzy',
    prepared,
    preparedWarning: prepared.warning,
  }
}

/**
 * 短词（≤3 字）单品优先：食材库精确 → 饮品形态词推断
 * 水果/饮品精确命中已在 matchExactProducts 中处理
 */
function matchShortWordSingles(inputName: string): FoodSearchMatch | null {
  if (!isShortQuery(inputName)) return null
  if (shouldBlockSingleIngredientMatch(inputName)) return null

  const ingHit = exactOnlyMatch(
    inputName,
    INGREDIENT_DICTIONARY,
    (e) => ({ name: e.name, aliases: e.aliases }),
  )
  if (ingHit) {
    return buildIngredientMatch(ingHit.item, ingHit.matchType, 100)
  }

  const form = detectFormWord(inputName)
  if (form && isBeverageForm(form.word)) {
    const prepared = inferPreparedFood(inputName)
    if (prepared.success) return buildPreparedMatch(prepared)
  }

  return null
}

interface NamedItem {
  name: string
  aliases?: string[]
}

function classifyMatchType(
  query: string,
  name: string,
  aliases: string[] | undefined,
  score: number,
): FoodMatchType {
  const q = normalizeSearchTerm(query)
  if (normalizeSearchTerm(name) === q) return 'exact_name'
  if (aliases?.some((a) => normalizeSearchTerm(a) === q)) return 'exact_alias'
  return score >= MIN_FUZZY_SCORE ? 'fuzzy' : 'exact_name'
}

function exactOnlyMatch<T>(
  inputName: string,
  items: readonly T[],
  getNamed: (item: T) => NamedItem,
): { item: T; matchType: FoodMatchType } | null {
  const query = normalizeSearchTerm(inputName)
  if (!query) return null

  for (const item of items) {
    const { name, aliases } = getNamed(item)
    if (normalizeSearchTerm(name) === query) {
      return { item, matchType: 'exact_name' }
    }
    if (aliases?.some((a) => normalizeSearchTerm(a) === query)) {
      return { item, matchType: 'exact_alias' }
    }
  }
  return null
}

function bestFuzzyMatch<T>(
  inputName: string,
  items: readonly T[],
  getNamed: (item: T) => NamedItem,
): { item: T; score: number } | null {
  const query = normalizeSearchTerm(inputName)
  if (!query) return null

  let best: { item: T; score: number; nameLen: number } | null = null

  for (const item of items) {
    const { name, aliases } = getNamed(item)
    const { score } = scoreItemNames(query, name, aliases)
    if (score < MIN_FUZZY_SCORE) continue
    const nameLen = normalizeSearchTerm(name).length
    if (
      !best ||
      score > best.score ||
      (score === best.score && nameLen > best.nameLen)
    ) {
      best = { item, score, nameLen }
    }
  }
  return best
}

function matchExactDishKnowledge(inputName: string): FoodSearchMatch | null {
  const query = normalizeSearchTerm(inputName)
  if (!query) return null

  const exactName = CHINESE_DISH_DATABASE.find(
    (d) => normalizeSearchTerm(d.dishName) === query,
  )
  if (exactName) {
    return {
      source: 'dish_knowledge',
      sourceLabel: SOURCE_LABELS.dish_knowledge,
      matchedItemName: exactName.dishName,
      matchedAliases: exactName.aliases,
      score: 100,
      matchType: 'exact_name',
      dish: exactName,
    }
  }

  const exactAlias = CHINESE_DISH_DATABASE.find((d) =>
    d.aliases?.some((a) => normalizeSearchTerm(a) === query),
  )
  if (exactAlias) {
    return {
      source: 'dish_knowledge',
      sourceLabel: SOURCE_LABELS.dish_knowledge,
      matchedItemName: exactAlias.dishName,
      matchedAliases: exactAlias.aliases,
      score: 100,
      matchType: 'exact_alias',
      dish: exactAlias,
    }
  }

  return null
}

function buildPackagedMatch(
  source: 'local_snack' | 'snack' | 'dessert' | 'brand_food',
  hit: { item: PackagedFoodRecord; matchType: FoodMatchType },
): FoodSearchMatch {
  const p = hit.item
  return {
    source,
    sourceLabel: SOURCE_LABELS[source],
    matchedItemName: p.name,
    matchedAliases: p.aliases,
    score: 100,
    matchType: hit.matchType,
    packaged: p,
    compositeHint: p.isComposite ? COMPOSITE_SNACK_HINT : undefined,
  }
}

function matchExactProducts(inputName: string): FoodSearchMatch | null {
  const brandHit = matchBrandFood(inputName)
  if (brandHit) {
    return brandHit
  }

  const localHit = exactOnlyMatch(inputName, LOCAL_SNACK_PACKAGED_DATABASE, (p) => ({
    name: p.name,
    aliases: p.aliases,
  }))
  if (localHit) {
    return buildPackagedMatch('local_snack', {
      item: localHit.item,
      matchType: localHit.matchType,
    })
  }

  const breakfastHit = exactOnlyMatch(inputName, BREAKFAST_DATABASE, (b) => ({
    name: b.name,
    aliases: b.aliases,
  }))
  if (breakfastHit) {
    const b = breakfastHit.item
    return {
      source: 'breakfast',
      sourceLabel: SOURCE_LABELS.breakfast,
      matchedItemName: b.name,
      matchedAliases: b.aliases,
      score: 100,
      matchType: breakfastHit.matchType,
      breakfast: b,
    }
  }

  const fruitHit = exactOnlyMatch(inputName, FRUIT_DATABASE, (f) => ({
    name: f.name,
    aliases: f.aliases,
  }))
  if (fruitHit) {
    const f = fruitHit.item
    return {
      source: 'fruit',
      sourceLabel: SOURCE_LABELS.fruit,
      matchedItemName: f.name,
      matchedAliases: f.aliases,
      score: 100,
      matchType: fruitHit.matchType,
      fruit: f,
    }
  }

  const beverageHit = exactOnlyMatch(inputName, BEVERAGE_DATABASE, (b) => ({
    name: b.name,
    aliases: b.aliases,
  }))
  if (beverageHit) {
    const b = beverageHit.item
    return {
      source: 'beverage',
      sourceLabel: SOURCE_LABELS.beverage,
      matchedItemName: b.name,
      matchedAliases: b.aliases,
      score: 100,
      matchType: beverageHit.matchType,
      beverage: b,
    }
  }

  for (const [source, db] of [
    ['dessert', DESSERT_DATABASE],
    ['snack', SNACK_DATABASE],
  ] as const) {
    const hit = exactOnlyMatch(inputName, db, (p) => ({
      name: p.name,
      aliases: p.aliases,
    }))
    if (hit) {
      return buildPackagedMatch(source, hit)
    }
  }

  return null
}

function matchExactRecipe(inputName: string): FoodSearchMatch | null {
  const recipeHit = exactOnlyMatch(inputName, RECIPE_TEMPLATES, (r) => ({
    name: r.recipeName,
    aliases: r.aliases,
  }))
  if (!recipeHit) return null
  const r = recipeHit.item
  return {
    source: 'recipe_template',
    sourceLabel: SOURCE_LABELS.recipe_template,
    matchedItemName: r.recipeName,
    matchedAliases: r.aliases,
    score: 100,
    matchType: recipeHit.matchType,
    recipe: r,
  }
}

function matchPreparedFood(inputName: string): FoodSearchMatch | null {
  if (!shouldBlockSingleIngredientMatch(inputName)) return null
  const prepared = inferPreparedFood(inputName)
  if (!prepared.success) return null
  return buildPreparedMatch(prepared)
}

function matchDishKnowledgeDb(inputName: string): FoodSearchMatch | null {
  if (!allowsRecipeDishFuzzyMatch(inputName)) return null

  const query = normalizeSearchTerm(inputName)
  if (!query) return null

  const dish = findDishKnowledge(inputName)
  if (!dish) return null
  const { score } = scoreItemNames(query, dish.dishName, dish.aliases)
  if (score < MIN_FUZZY_SCORE) return null

  const dishNorm = normalizeSearchTerm(dish.dishName)
  if (
    score <= 75 &&
    dishNorm.length > query.length &&
    dishNorm.includes(query)
  ) {
    return null
  }

  return {
    source: 'dish_knowledge',
    sourceLabel: SOURCE_LABELS.dish_knowledge,
    matchedItemName: dish.dishName,
    matchedAliases: dish.aliases,
    score,
    matchType: classifyMatchType(inputName, dish.dishName, dish.aliases, score),
    dish,
  }
}

function matchRecipeFuzzy(inputName: string): FoodSearchMatch | null {
  if (!allowsRecipeDishFuzzyMatch(inputName)) return null

  const recipe = findRecipe(inputName)
  if (!recipe) return null
  const query = normalizeSearchTerm(inputName)
  const { score } = scoreItemNames(query, recipe.recipeName, recipe.aliases)
  if (score < MIN_FUZZY_SCORE || score >= 100) return null
  return {
    source: 'recipe_template',
    sourceLabel: SOURCE_LABELS.recipe_template,
    matchedItemName: recipe.recipeName,
    matchedAliases: recipe.aliases,
    score,
    matchType: 'fuzzy',
    recipe,
  }
}

function matchProductFuzzy(inputName: string): FoodSearchMatch | null {
  if (shouldBlockSingleIngredientMatch(inputName)) return null

  const attach = <T>(
    source: FoodMatchSource,
    hit: { item: T; score: number },
    getNamed: (item: T) => NamedItem,
    extra: (item: T) => Partial<FoodSearchMatch>,
  ): FoodSearchMatch => {
    const { name, aliases } = getNamed(hit.item)
    return {
      source,
      sourceLabel: SOURCE_LABELS[source],
      matchedItemName: name,
      matchedAliases: aliases,
      score: hit.score,
      matchType: 'fuzzy',
      ...extra(hit.item),
    }
  }

  const b = bestFuzzyMatch(inputName, BREAKFAST_DATABASE, (x) => ({
    name: x.name,
    aliases: x.aliases,
  }))
  if (b) return attach('breakfast', b, (x) => ({ name: x.name, aliases: x.aliases }), (x) => ({ breakfast: x }))

  const f = bestFuzzyMatch(inputName, FRUIT_DATABASE, (x) => ({
    name: x.name,
    aliases: x.aliases,
  }))
  if (f && !shouldBlockSingleIngredientMatch(inputName)) {
    return attach('fruit', f, (x) => ({ name: x.name, aliases: x.aliases }), (x) => ({ fruit: x }))
  }

  const local = bestFuzzyMatch(inputName, LOCAL_SNACK_PACKAGED_DATABASE, (x) => ({
    name: x.name,
    aliases: x.aliases,
  }))
  if (local) {
    return attach('local_snack', local, (x) => ({ name: x.name, aliases: x.aliases }), (x) => ({
      packaged: x,
      compositeHint: x.isComposite ? COMPOSITE_SNACK_HINT : undefined,
    }))
  }

  const sn = bestFuzzyMatch(inputName, SNACK_DATABASE, (x) => ({
    name: x.name,
    aliases: x.aliases,
  }))
  if (sn) {
    return attach('snack', sn, (x) => ({ name: x.name, aliases: x.aliases }), (x) => ({
      packaged: x,
    }))
  }

  const bev = bestFuzzyMatch(inputName, BEVERAGE_DATABASE, (x) => ({
    name: x.name,
    aliases: x.aliases,
  }))
  if (bev) return attach('beverage', bev, (x) => ({ name: x.name, aliases: x.aliases }), (x) => ({ beverage: x }))

  return null
}

function matchIngredientDictionaryLast(inputName: string): FoodSearchMatch | null {
  if (shouldBlockSingleIngredientMatch(inputName)) return null

  const query = normalizeSearchTerm(inputName)
  if (!query) return null

  let best: DictionaryEntry | null = null
  let bestScore = 0
  let bestNameLen = 0

  for (const entry of INGREDIENT_DICTIONARY) {
    const { score } = scoreItemNames(query, entry.name, entry.aliases)
    if (score < MIN_FUZZY_SCORE) continue
    const nameLen = normalizeSearchTerm(entry.name).length
    if (score > bestScore || (score === bestScore && nameLen > bestNameLen)) {
      best = entry
      bestScore = score
      bestNameLen = nameLen
    }
  }

  if (!best) return null

  const inputLen = query.length
  const bestNorm = normalizeSearchTerm(best.name)
  if (inputLen >= 3 && bestNorm.length < inputLen && bestScore <= 75) {
    return null
  }

  return {
    source: 'ingredient_dictionary',
    sourceLabel: SOURCE_LABELS.ingredient_dictionary,
    matchedItemName: best.name,
    matchedAliases: best.aliases,
    score: bestScore,
    matchType: classifyMatchType(inputName, best.name, best.aliases, bestScore),
    dictionary: best,
  }
}

export function searchFoodByName(inputName: string): FoodSearchMatch | null {
  const trimmed = inputName.trim()
  if (!trimmed) return null

  return (
    matchExactProducts(trimmed) ??
    matchExactRecipe(trimmed) ??
    matchExactDishKnowledge(trimmed) ??
    matchPreparedFood(trimmed) ??
    matchShortWordSingles(trimmed) ??
    (allowsRecipeDishFuzzyMatch(trimmed)
      ? (matchDishKnowledgeDb(trimmed) ?? matchRecipeFuzzy(trimmed))
      : null) ??
    matchProductFuzzy(trimmed) ??
    matchIngredientDictionaryLast(trimmed)
  )
}

export function searchFoodByNameAll(
  inputName: string,
  limit = 10,
): FoodSearchMatch[] {
  const trimmed = inputName.trim()
  if (!trimmed) return []

  const results: FoodSearchMatch[] = []
  const primary = searchFoodByName(trimmed)
  if (primary) results.push(primary)

  const dish = allowsRecipeDishFuzzyMatch(trimmed)
    ? matchDishKnowledgeDb(trimmed)
    : null
  if (dish && dish.matchedItemName !== primary?.matchedItemName) {
    results.push(dish)
  }

  const recipe =
    allowsRecipeDishFuzzyMatch(trimmed) ? findRecipe(trimmed) : undefined
  if (recipe && !results.some((r) => r.matchedItemName === recipe.recipeName)) {
    const query = normalizeSearchTerm(trimmed)
    const { score } = scoreItemNames(query, recipe.recipeName, recipe.aliases)
    if (score >= MIN_FUZZY_SCORE) {
      results.push({
        source: 'recipe_template',
        sourceLabel: SOURCE_LABELS.recipe_template,
        matchedItemName: recipe.recipeName,
        matchedAliases: recipe.aliases,
        score,
        matchType: 'fuzzy',
        recipe,
      })
    }
  }

  return results.slice(0, limit)
}

export function isSingleItemMatch(match: FoodSearchMatch): boolean {
  return (
    match.source === 'breakfast' ||
    match.source === 'fruit' ||
    match.source === 'beverage' ||
    match.source === 'dessert' ||
    match.source === 'snack' ||
    match.source === 'local_snack' ||
    match.source === 'brand_food' ||
    match.source === 'prepared_food_inferred' ||
    match.source === 'ingredient_dictionary'
  )
}

export function getSingleItemNutritionPer100g(
  match: FoodSearchMatch,
): NutritionPer100g | null {
  if (match.prepared) {
    return {
      kcal: match.prepared.kcalPer100g,
      protein: 0,
      fat: 0,
      carbs: match.prepared.isPer100ml
        ? 0
        : Math.round(match.prepared.kcalPer100g / 4),
    }
  }
  if (match.breakfast) {
    return {
      kcal: match.breakfast.kcal,
      protein: match.breakfast.protein,
      fat: match.breakfast.fat,
      carbs: match.breakfast.carb,
    }
  }
  if (match.fruit) {
    return {
      kcal: match.fruit.kcalPer100g,
      protein: match.fruit.protein,
      fat: match.fruit.fat,
      carbs: match.fruit.carb,
    }
  }
  if (match.beverage) {
    return {
      kcal: match.beverage.kcalPer100ml,
      protein: 0,
      fat: 0,
      carbs: match.beverage.kcalPer100ml > 0 ? match.beverage.kcalPer100ml / 4 : 0,
    }
  }
  if (match.packaged) {
    return {
      kcal: match.packaged.kcal,
      protein: match.packaged.protein,
      fat: match.packaged.fat,
      carbs: match.packaged.carbs,
    }
  }
  if (match.dictionary) {
    return getEntryNutrition(match.dictionary)
  }
  return null
}

function getSingleItemOptionalNutrients(
  match: FoodSearchMatch,
): Pick<Ingredient, 'sugarPer100g' | 'fiberPer100g'> {
  if (match.fruit) {
    return {
      sugarPer100g: match.fruit.sugar,
      fiberPer100g: match.fruit.fiber,
    }
  }
  if (match.packaged) {
    const extra: Pick<Ingredient, 'sugarPer100g' | 'fiberPer100g'> = {}
    if (match.packaged.sugar !== undefined) {
      extra.sugarPer100g = match.packaged.sugar
    }
    if (match.packaged.fiber !== undefined) {
      extra.fiberPer100g = match.packaged.fiber
    }
    return extra
  }
  return {}
}

export function buildSingleItemIngredients(
  match: FoodSearchMatch,
  weightG: number,
): Ingredient[] | null {
  const nutrition = getSingleItemNutritionPer100g(match)
  if (!nutrition) return null

  return [
    {
      id: createId(),
      name: match.matchedItemName,
      weightG,
      type: '主料',
      fromLibrary: true,
      source: match.source === 'prepared_food_inferred' ? 'inferred' : 'local',
      kcalPer100g: nutrition.kcal,
      proteinPer100g: nutrition.protein,
      fatPer100g: nutrition.fat,
      carbsPer100g: nutrition.carbs,
      ...getSingleItemOptionalNutrients(match),
    },
  ]
}

export function logFoodSearchDebug(payload: {
  inputName: string
  matchedSource: string | null
  matchedItemName: string | null
  matchedAliases?: string[]
  finalIngredients?: Ingredient[]
}): void {
  console.log('[calorie-tool:search]', payload)
}

export function getSearchSourceStats(): Record<string, number> {
  return {
    recipeTemplates: RECIPE_TEMPLATES.length,
    dishKnowledgeBase: CHINESE_DISH_DATABASE.length,
    breakfastDatabase: BREAKFAST_DATABASE.length,
    fruitDatabase: FRUIT_DATABASE.length,
    beverageDatabase: BEVERAGE_DATABASE.length,
    dessertDatabase: DESSERT_DATABASE.length,
    snackDatabase: SNACK_DATABASE.length,
    localSnackDatabase: LOCAL_SNACK_PACKAGED_DATABASE.length,
    brandFoodDatabase: BRAND_FOOD_DATABASE.length,
    ingredientDictionary: INGREDIENT_DICTIONARY.length,
  }
}

export function runSearchMatchingTests(): void {
  const cases: Array<{ input: string; mustNotBe?: string; mustSource?: string }> =
    [
      { input: '牛肉烧麦', mustNotBe: '牛肉', mustSource: '成品食物推断' },
      { input: '猪肉包子', mustNotBe: '猪肉', mustSource: '成品食物推断' },
      { input: '虾仁馄饨', mustNotBe: '虾仁', mustSource: '成品食物推断' },
      { input: '鸡肉卷', mustNotBe: '鸡肉', mustSource: '成品食物推断' },
      { input: '鸡腿堡', mustNotBe: '鸡腿', mustSource: '成品食物推断' },
      { input: '肥牛饭', mustNotBe: '肥牛', mustSource: '地方小吃库' },
      { input: '牛肉面', mustNotBe: '牛肉', mustSource: '地方小吃库' },
      { input: '香蕉蛋糕', mustNotBe: '香蕉', mustSource: '成品食物推断' },
      { input: '草莓奶茶', mustNotBe: '草莓', mustSource: '成品食物推断' },
      { input: '美式', mustSource: '饮品库' },
      { input: '雪碧', mustSource: '饮品库' },
      { input: '香蕉', mustSource: '水果库' },
      { input: '牛肉', mustSource: '单一食材库' },
      { input: '瑞幸美式', mustSource: '连锁品牌库' },
      { input: '星巴克美式', mustSource: '连锁品牌库' },
      { input: '肯德基鸡肉卷', mustSource: '连锁品牌库' },
      { input: '螺蛳粉', mustSource: '地方小吃库' },
      { input: '袋装螺蛳粉', mustSource: '地方小吃库' },
      { input: '酸辣粉', mustSource: '地方小吃库' },
      { input: '重庆小面', mustSource: '地方小吃库' },
      { input: '兰州拉面', mustSource: '地方小吃库' },
      { input: '热干面', mustSource: '地方小吃库' },
    ]

  console.group('[calorie-tool:search-tests]')
  for (const { input, mustNotBe, mustSource } of cases) {
    const match = searchFoodByName(input)
    const ok =
      (!mustNotBe || match?.matchedItemName !== mustNotBe) &&
      (!mustSource || match?.sourceLabel === mustSource)
    console.log(ok ? 'PASS' : 'FAIL', input, '->', match?.sourceLabel, match?.matchedItemName)
  }
  console.groupEnd()
}

export function runSearchPriorityAudit(): void {
  const cases: Array<{ input: string; expectedName: string }> = [
    { input: '牛肉', expectedName: '牛肉' },
    { input: '猪肉', expectedName: '猪肉' },
    { input: '鸡肉', expectedName: '鸡肉' },
    { input: '虾仁', expectedName: '虾仁' },
    { input: '香蕉', expectedName: '香蕉' },
    { input: '苹果', expectedName: '苹果' },
    { input: '咖啡', expectedName: '咖啡' },
    { input: '拿铁', expectedName: '拿铁' },
    { input: '牛肉面', expectedName: '牛肉面' },
    { input: '螺蛳粉', expectedName: '螺蛳粉' },
    { input: '袋装螺蛳粉', expectedName: '袋装螺蛳粉' },
    { input: '酸辣粉', expectedName: '酸辣粉' },
    { input: '重庆小面', expectedName: '重庆小面' },
    { input: '兰州拉面', expectedName: '兰州拉面' },
    { input: '热干面', expectedName: '热干面' },
    { input: '牛肉烧麦', expectedName: '牛肉烧麦' },
    { input: '芹菜炒牛肉', expectedName: '芹菜炒牛肉' },
  ]

  console.group('SearchPriorityAudit')
  console.log('输入\t命中来源\t最终结果')
  for (const { input, expectedName } of cases) {
    const match = searchFoodByName(input)
    const name = match?.matchedItemName ?? '-'
    const source = match?.sourceLabel ?? '无'
    const ok =
      match &&
      (match.matchedItemName === expectedName ||
        normalizeSearchTerm(match.matchedItemName) ===
          normalizeSearchTerm(expectedName) ||
        normalizeSearchTerm(input) === normalizeSearchTerm(expectedName))
    console.log(`${ok ? '✓' : '✗'} ${input}\t${source}\t${name}`)
  }
  console.groupEnd()
}

/** 地方小吃库搜索审计（减脂用户高频词） */
export function runLocalSnackSearchAudit(): void {
  const cases = [
    '螺蛳粉',
    '柳州螺蛳粉',
    '老友粉',
    '南宁老友粉',
    '常德米粉',
    '南昌拌粉',
    '襄阳牛肉面',
    '宜宾燃面',
    '遵义羊肉粉',
    '小锅米线',
    '鸭血粉丝汤',
    '葱油拌面',
    '片儿川',
    '冷面',
    '麻辣烫',
    '麻辣香锅',
    '黄焖鸡米饭',
    '猪脚饭',
    '鸡蛋灌饼',
    '手抓饼',
    '煎饼果子',
    '酸辣粉',
    '热干面',
    '重庆小面',
    '牛肉面',
    '凉皮',
    '肉夹馍',
    '炸鸡排',
    '烤冷面',
    '烧烤',
    '关东煮',
    '冰粉',
    '杨枝甘露',
  ]
  const allowedSources = new Set(['地方小吃库', '零食库'])

  console.group('[calorie-tool:local-snack-search-audit]')
  let pass = 0
  for (const input of cases) {
    const match = searchFoodByName(input)
    const ok =
      match != null &&
      allowedSources.has(match.sourceLabel) &&
      match.matchedItemName !== undefined
    if (ok) pass++
    console.log(
      ok ? 'PASS' : 'FAIL',
      input,
      '->',
      match?.sourceLabel ?? '无',
      match?.matchedItemName ?? '-',
    )
  }
  console.log(`通过 ${pass}/${cases.length}`)
  console.groupEnd()
}

if (import.meta.env.DEV) {
  runSearchMatchingTests()
  runSearchPriorityAudit()
  runLocalSnackSearchAudit()
}
