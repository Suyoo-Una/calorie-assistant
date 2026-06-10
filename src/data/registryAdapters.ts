import type { DictionaryEntry } from './ingredientDictionary'
import type {
  DishRegistryItem,
  DictionaryRegistryItem,
  FoodCategory,
  FoodRegistryItem,
  PackagedFoodRecord,
} from './foodDatabaseTypes'
import type { DishKnowledge } from '../types'
import { normalizeSearchTerm } from './searchUtils'

export function makeRegistryId(
  category: FoodCategory,
  kind: string,
  name: string,
): string {
  return `${category}:${kind}:${normalizeSearchTerm(name)}`
}

export function dishToRegistryItem(dish: DishKnowledge): DishRegistryItem {
  return {
    id: makeRegistryId('chinese', 'dish', dish.dishName),
    category: 'chinese',
    kind: 'dish',
    name: dish.dishName,
    aliases: dish.aliases,
    tags: [dish.cuisineType],
    dish,
  }
}

export function dictionaryToRegistryItem(
  entry: DictionaryEntry,
): DictionaryRegistryItem {
  return {
    id: makeRegistryId('ingredient', 'dictionary', entry.name),
    category: 'ingredient',
    kind: 'dictionary',
    name: entry.name,
    aliases: entry.aliases,
    tags: [entry.category],
    entry,
  }
}

export function foodRecordToRegistryItem(
  record: PackagedFoodRecord,
  category: FoodCategory,
): FoodRegistryItem {
  return {
    id: makeRegistryId(category, 'food', record.name),
    category,
    kind: 'food',
    name: record.name,
    aliases: record.aliases,
    tags: record.tags,
    brand: record.brand,
    servingG: record.servingG,
    nutrition: {
      kcal: record.kcal,
      protein: record.protein,
      fat: record.fat,
      carbs: record.carbs,
    },
    source: record,
  }
}

export function packagedFoodRecordsToItems(
  records: readonly PackagedFoodRecord[],
  category: FoodCategory,
): FoodRegistryItem[] {
  return records.map((record) => foodRecordToRegistryItem(record, category))
}
