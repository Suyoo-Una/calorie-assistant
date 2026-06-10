/**
 * 首屏同步小库搜索（不含品牌/中餐/地方小吃/零食/甜品大库）
 */
import { BREAKFAST_DATABASE } from './data/breakfastDatabase'
import { BEVERAGE_DATABASE } from './data/beverageDatabase'
import { FRUIT_DATABASE } from './data/fruitDatabase'
import {
  INGREDIENT_DICTIONARY,
  type DictionaryEntry,
} from './data/ingredientDictionary'
import {
  detectFormWord,
  isBeverageForm,
  shouldBlockSingleIngredientMatch,
} from './data/preparedFoodRules'
import { findRecipe, RECIPE_TEMPLATES } from './recipeTemplates'
import { normalizeSearchTerm, scoreItemNames } from './data/searchUtils'
import {
  inferPreparedFood,
  type PreparedFoodInferResult,
} from './utils/inferPreparedFood'
import {
  SOURCE_LABELS,
  type FoodMatchType,
  type FoodSearchMatch,
} from './foodSearchShared'

const MIN_FUZZY_SCORE = 50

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

function isShortQuery(input: string): boolean {
  return queryCharCount(input) <= 3
}

function hasRecipeFeatureWord(input: string): boolean {
  return RECIPE_FEATURE_WORDS.some((word) => input.includes(word))
}

function allowsRecipeDishFuzzyMatch(input: string): boolean {
  return queryCharCount(input) >= 4 || hasRecipeFeatureWord(input)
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

function buildPreparedMatch(prepared: PreparedFoodInferResult): FoodSearchMatch {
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

function matchSyncExactProducts(inputName: string): FoodSearchMatch | null {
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
    source: FoodSearchMatch['source'],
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
  if (b) {
    return attach('breakfast', b, (x) => ({ name: x.name, aliases: x.aliases }), (x) => ({
      breakfast: x,
    }))
  }

  const f = bestFuzzyMatch(inputName, FRUIT_DATABASE, (x) => ({
    name: x.name,
    aliases: x.aliases,
  }))
  if (f && !shouldBlockSingleIngredientMatch(inputName)) {
    return attach('fruit', f, (x) => ({ name: x.name, aliases: x.aliases }), (x) => ({
      fruit: x,
    }))
  }

  const bev = bestFuzzyMatch(inputName, BEVERAGE_DATABASE, (x) => ({
    name: x.name,
    aliases: x.aliases,
  }))
  if (bev) {
    return attach('beverage', bev, (x) => ({ name: x.name, aliases: x.aliases }), (x) => ({
      beverage: x,
    }))
  }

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

/** 仅搜索首屏同步小库 */
export function searchFoodCore(inputName: string): FoodSearchMatch | null {
  const trimmed = inputName.trim()
  if (!trimmed) return null

  return (
    matchSyncExactProducts(trimmed) ??
    matchExactRecipe(trimmed) ??
    matchPreparedFood(trimmed) ??
    matchShortWordSingles(trimmed) ??
    (allowsRecipeDishFuzzyMatch(trimmed) ? matchRecipeFuzzy(trimmed) : null) ??
    matchProductFuzzy(trimmed) ??
    matchIngredientDictionaryLast(trimmed)
  )
}
