const USDA_SEARCH_URL = 'https://api.nal.usda.gov/fdc/v1/foods/search'

/** USDA 标准营养素 ID */
const NUTRIENT_ID = {
  energyKcal: [1008, 2047, 2048],
  energyKj: [1062],
  protein: [1003],
  fat: [1004],
  carbs: [1005, 2039],
} as const

export interface UsdaFoodNutrient {
  nutrientId: number
  nutrientName: string
  nutrientNumber: string
  unitName: string
  value: number
  rank?: number
  indentLevel?: number
  foodNutrientId?: number
  dataPoints?: number
  derivationCode?: string
  derivationDescription?: string
}

export interface UsdaFoodMeasure {
  disseminationText?: string
  gramWeight?: number
  id?: number
  modifier?: string
  rank?: number
  measureUnitAbbreviation?: string
  measureUnitName?: string
  measureUnitId?: number
}

export interface UsdaFoodAttribute {
  id?: number
  sequenceNumber?: number
  value?: string
  name?: string
}

export interface UsdaSearchFood {
  fdcId: number
  description: string
  dataType: string
  commonNames?: string[]
  additionalDescriptions?: string
  foodCode?: string
  publishedDate?: string
  brandOwner?: string
  brandName?: string
  ingredients?: string
  marketCountry?: string
  foodCategory?: string
  allHighlightFields?: string
  score?: number
  microbes?: unknown[]
  foodNutrients?: UsdaFoodNutrient[]
  finalFoodInputFoods?: unknown[]
  foodMeasures?: UsdaFoodMeasure[]
  foodAttributes?: UsdaFoodAttribute[]
  foodVersionIds?: unknown[]
  ndbNumber?: number
  foodClass?: string
  servingSize?: number
  servingSizeUnit?: string
  householdServingFullText?: string
  tradeChannels?: string[]
  shortDescription?: string
  scientificName?: string
}

export interface UsdaSearchResponse {
  totalHits: number
  currentPage: number
  totalPages: number
  pageList?: number[]
  foods: UsdaSearchFood[]
  aggregations?: Record<string, unknown>
}

export interface ParsedUsdaFood {
  fdcId: number
  description: string
  kcal: number
  protein: number
  fat: number
  carbs: number
}

function round(value: number, digits = 1): number {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

function getUsdaApiKey(): string {
  const apiKey = import.meta.env.VITE_USDA_API_KEY
  if (!apiKey || apiKey.trim() === '' || apiKey === 'your_usda_api_key_here') {
    throw new Error(
      '未配置 USDA API Key。请在项目根目录创建 .env 文件，并设置 VITE_USDA_API_KEY=你的真实密钥',
    )
  }
  return apiKey.trim()
}

function findNutrientByIds(
  nutrients: UsdaFoodNutrient[],
  ids: readonly number[],
): UsdaFoodNutrient | undefined {
  for (const id of ids) {
    const found = nutrients.find((item) => item.nutrientId === id)
    if (found && found.value != null) return found
  }
  return undefined
}

function findNutrientByName(
  nutrients: UsdaFoodNutrient[],
  pattern: RegExp,
  unit?: string,
): UsdaFoodNutrient | undefined {
  return nutrients.find(
    (item) =>
      pattern.test(item.nutrientName) &&
      (unit ? item.unitName.toLowerCase() === unit.toLowerCase() : true) &&
      item.value != null,
  )
}

/** 从 foodNutrients 解析每 100g 营养值 */
export function parseUsdaFoodNutrients(
  food: UsdaSearchFood,
): ParsedUsdaFood {
  const nutrients = food.foodNutrients ?? []

  let kcalNutrient = findNutrientByIds(nutrients, NUTRIENT_ID.energyKcal)
  if (!kcalNutrient) {
    kcalNutrient = findNutrientByName(nutrients, /energy/i, 'kcal')
  }
  if (!kcalNutrient) {
    const kjNutrient =
      findNutrientByIds(nutrients, NUTRIENT_ID.energyKj) ??
      findNutrientByName(nutrients, /energy/i, 'kj')
    if (kjNutrient) {
      kcalNutrient = { ...kjNutrient, value: kjNutrient.value / 4.184 }
    }
  }

  const proteinNutrient =
    findNutrientByIds(nutrients, NUTRIENT_ID.protein) ??
    findNutrientByName(nutrients, /^protein$/i, 'g')

  const fatNutrient =
    findNutrientByIds(nutrients, NUTRIENT_ID.fat) ??
    findNutrientByName(nutrients, /total lipid|fat/i, 'g')

  const carbsNutrient =
    findNutrientByIds(nutrients, NUTRIENT_ID.carbs) ??
    findNutrientByName(nutrients, /carbohydrate/i, 'g')

  return {
    fdcId: food.fdcId,
    description: food.description,
    kcal: round(kcalNutrient?.value ?? 0),
    protein: round(proteinNutrient?.value ?? 0),
    fat: round(fatNutrient?.value ?? 0),
    carbs: round(carbsNutrient?.value ?? 0),
  }
}

/**
 * 搜索 USDA FoodData Central 食材
 * @see https://fdc.nal.usda.gov/api-guide.html
 */
export async function searchUsdaFoods(
  query: string,
): Promise<UsdaSearchResponse> {
  const trimmedQuery = query.trim()
  if (!trimmedQuery) {
    throw new Error('搜索关键词不能为空')
  }

  const apiKey = getUsdaApiKey()

  const url = new URL(USDA_SEARCH_URL)
  url.searchParams.set('query', trimmedQuery)
  url.searchParams.set('api_key', apiKey)
  url.searchParams.set('pageSize', '10')

  const response = await fetch(url.toString())

  if (!response.ok) {
    const body = await response.text()
    throw new Error(
      `USDA API 请求失败 (${response.status} ${response.statusText}): ${body}`,
    )
  }

  const data: UsdaSearchResponse = await response.json()
  return data
}

/** 搜索并解析营养数据 */
export async function searchUsdaFoodsParsed(
  query: string,
): Promise<ParsedUsdaFood[]> {
  const response = await searchUsdaFoods(query)
  return response.foods.map(parseUsdaFoodNutrients)
}
