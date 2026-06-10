export type IngredientType = '主料' | '配菜' | '调料' | '油脂'

export type CookingMethod =
  | '凉拌'
  | '清蒸'
  | '水煮'
  | '炒'
  | '煎'
  | '油炸'
  | '空气炸'

export type CookingMethodPreference = CookingMethod | 'auto'

export type CookingMethodSource = 'user' | 'inferred' | 'template' | 'knowledge_base'

export type WeightInputType = 'cooked' | 'raw'

export type ConfidenceLevel = '低' | '中' | '中高' | '高'

export type CuisineType =
  | '湘菜'
  | '川菜'
  | '粤菜'
  | '鲁菜'
  | '东北菜'
  | '江浙菜'
  | '家常菜'
  | '凉菜'
  | '汤类'

export interface DishKnowledgeIngredient {
  foodName: string
  ratioWeight: number
  category: IngredientType
}

export interface DishKnowledge {
  dishName: string
  aliases?: string[]
  cuisineType: CuisineType
  ingredients: DishKnowledgeIngredient[]
  defaultCookingMethod: CookingMethod
  confidence: number
}

export interface NutritionPer100g {
  kcal: number
  protein: number
  fat: number
  carbs: number
}

export interface FoodItem extends NutritionPer100g {
  name: string
  aliases?: string[]
  /** 糖 g/100g（中国食物成分表等可靠来源） */
  sugarPer100g?: number
  /** 膳食纤维 g/100g */
  fiberPer100g?: number
}

export interface Ingredient {
  id: string
  name: string
  weightG: number
  type: IngredientType
  fromLibrary: boolean
  source?: 'local' | 'usda' | 'manual' | 'inferred' | 'custom' | 'meat_profile' | 'ai'
  needsManualKcal?: boolean
  kcalPer100g: number
  proteinPer100g: number
  fatPer100g: number
  carbsPer100g: number
  /** 糖 g/100g，仅数据源明确提供时存在 */
  sugarPer100g?: number
  /** 膳食纤维 g/100g，仅数据源明确提供时存在 */
  fiberPer100g?: number
  meatProfileId?: string
  edibleRate?: number
  isBoneIn?: boolean
  isGenericMeat?: boolean
  meatMatchWarning?: string
}

export interface TemplateIngredient {
  foodName: string
  weightG: number
  category: IngredientType
}

export interface RecipeTemplate {
  recipeName: string
  aliases?: string[]
  referenceWeightG: number
  ingredients: TemplateIngredient[]
  defaultCookingMethod: CookingMethod
  errorRange: number
}

export interface CalorieSource {
  name: string
  type: IngredientType
  kcal: number
  percentage: number
}

export interface ErrorRangeResult {
  percent: number
  totalMin: number
  totalMax: number
  per100Min: number
  per100Max: number
}

export interface YieldBasisEntry {
  name: string
  yieldFactor: number
}

export interface OilBreakdownEntry {
  name: string
  rawWeightG: number
  absorptionRate: number
  absorbedWeightG: number
  kcal: number
}

export type NutrientCoverage = 'complete' | 'partial' | 'none'

/** 可选营养素（糖/纤维）汇总结果 */
export interface OptionalNutrientSummary {
  valueG: number | null
  coverage: NutrientCoverage
  missingItems: string[]
}

export interface CalculationResult {
  dishName: string
  finishedWeightG: number
  rawWeightG?: number
  weightInputType?: WeightInputType
  cookingMethod: CookingMethod
  totalKcal: number
  kcalPer100g: number
  proteinG: number
  fatG: number
  carbsG: number
  sugar: OptionalNutrientSummary
  fiber: OptionalNutrientSummary
  nutritionTips?: string[]
  topSources: CalorieSource[]
  errorRange: ErrorRangeResult
  yieldBasis?: YieldBasisEntry[]
  oilBreakdown?: OilBreakdownEntry[]
  warnings?: string[]
}

export interface QuickCalculationResult extends CalculationResult {
  matchedRecipe: string
  ingredients: Ingredient[]
  fromTemplate?: boolean
  fromKnowledgeBase?: boolean
  cuisineType?: CuisineType
  confidenceLevel?: ConfidenceLevel
  inferMessage?: string
  cookingMethodSource?: CookingMethodSource
}
