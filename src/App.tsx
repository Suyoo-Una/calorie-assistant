import { useEffect, useMemo, useRef, useState } from 'react'
import { createId } from './createId'
import {
  buildIngredientsFromTemplate,
  calculateCalories,
  COOKING_METHODS,
  hasUnresolvedIngredients,
  INGREDIENT_TYPES,
} from './calorieCalculator'
import {
  createCustomIngredient,
} from './data/commonSeasonings'
import { SeasoningBottomSheet } from './components/SeasoningBottomSheet'
import { BrandLogo } from './components/BrandLogo'
import { MacroBar } from './components/MacroBar'
import {
  LocalFoodLogPanel,
  useLocalFoodLogActions,
} from './components/LocalFoodLogPanel'
import type { FavoriteFood } from './data/localFoodLog'
import {
  buildHealthInsights,
  buildMacroBars,
  buildSubstitutionSuggestions,
  getCalorieLevel,
  getHealthBadgeLabel,
  type InsightTone,
} from './healthInsights'
import { findFood, foodToNutrition, foodToOptionalNutrients } from './foods'
import {
  getFoodSuggestionsAsync,
  resolveFoodSearchMatchAsync,
  isSuggestionBound,
  SUGGESTION_EXPAND_ALL_LIMIT,
  type FoodSuggestion,
  type FoodSuggestionsResult,
} from './getFoodSuggestionsAsync'
import { COMPOSITE_SNACK_HINT } from './data/localSnackConstants'
import {
  buildSingleItemIngredients,
  getSingleItemNutritionPer100g,
  isSingleItemMatch,
  logFoodSearchDebug,
} from './foodSearchShared'
import { searchFoodByNameAsync } from './searchFoodByNameAsync'
import { buildFromDishKnowledge } from './utils/buildFromDishKnowledge'
import {
  inferRecipeFromName,
  parseErrorRangePercent,
  resolveCookingMethod,
} from './utils/inferRecipeFromName'
import { formatYieldBasis } from './yieldFactors'
import { formatNutrientSummary } from './nutritionStats'
import type {
  CalculationResult,
  ConfidenceLevel,
  CookingMethod,
  CookingMethodPreference,
  CookingMethodSource,
  Ingredient,
  IngredientType,
  QuickCalculationResult,
  RecipeTemplate,
  WeightInputType,
  DishKnowledge,
} from './types'

const QUICK_METHOD_OPTIONS: Array<{
  value: CookingMethodPreference
  label: string
}> = [
  { value: 'auto', label: '自动判断' },
  ...COOKING_METHODS.map((method) => ({ value: method, label: method })),
]

function methodSourceLabel(source: CookingMethodSource): string {
  switch (source) {
    case 'user':
      return '用户选择'
    case 'inferred':
      return '系统推断'
    case 'template':
      return '模板默认'
    case 'knowledge_base':
      return '知识库'
  }
}

function insightIcon(tone: InsightTone): string {
  switch (tone) {
    case 'good':
      return '✓'
    case 'warn':
      return '!'
    case 'info':
      return 'i'
    default:
      return '·'
  }
}

function heroBadgeClass(tone: InsightTone): string {
  switch (tone) {
    case 'good':
      return 'hero-badge hero-badge-good'
    case 'warn':
      return 'hero-badge hero-badge-warn'
    case 'info':
      return 'hero-badge hero-badge-info'
    default:
      return 'hero-badge hero-badge-neutral'
  }
}

function calorieLevelBadgeClass(id: 'light' | 'normal' | 'high'): string {
  switch (id) {
    case 'light':
      return 'hero-badge hero-badge-level-light'
    case 'high':
      return 'hero-badge hero-badge-level-high'
    default:
      return 'hero-badge hero-badge-level-normal'
  }
}

function App() {
  const [dishName, setDishName] = useState('')
  const [finishedWeightG, setFinishedWeightG] = useState('')
  const [weightInputType, setWeightInputType] =
    useState<WeightInputType>('cooked')
  const [showRecipeSuggestions, setShowRecipeSuggestions] = useState(false)
  const [matchedTemplate, setMatchedTemplate] = useState<RecipeTemplate | null>(
    null,
  )
  const [matchedKnowledge, setMatchedKnowledge] = useState<DishKnowledge | null>(
    null,
  )

  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [result, setResult] = useState<QuickCalculationResult | null>(null)
  const [ingredients, setIngredients] = useState<Ingredient[]>([])
  const [cookingMethod, setCookingMethod] = useState<CookingMethod>('炒')
  const [quickMethodPreference, setQuickMethodPreference] =
    useState<CookingMethodPreference>('auto')
  const [cookingMethodSource, setCookingMethodSource] =
    useState<CookingMethodSource>('inferred')
  const [isInferred, setIsInferred] = useState(false)
  const [inferMessage, setInferMessage] = useState('')
  const [confidenceLevel, setConfidenceLevel] = useState<ConfidenceLevel>('高')

  const [showIngredients, setShowIngredients] = useState(false)
  const [seasoningSheetOpen, setSeasoningSheetOpen] = useState(false)
  const [showAdvanced, setShowAdvanced] = useState(false)

  const {
    intakeVersion,
    favoriteVersion,
    actionToast,
    addTodayIntake,
    addFavorite,
  } = useLocalFoodLogActions()

  // 高级模式（精准录入）
  const [preciseDishName, setPreciseDishName] = useState('')
  const [preciseWeightG, setPreciseWeightG] = useState('')
  const [preciseMethod, setPreciseMethod] = useState<CookingMethod>('炒')
  const [preciseIngredients, setPreciseIngredients] = useState<Ingredient[]>([])
  const [preciseResult, setPreciseResult] = useState<CalculationResult | null>(
    null,
  )
  const [draftName, setDraftName] = useState('')
  const [draftWeight, setDraftWeight] = useState('')
  const [draftType, setDraftType] = useState<IngredientType>('主料')
  const [draftKcal, setDraftKcal] = useState('')
  const [showFoodSuggestions, setShowFoodSuggestions] = useState(false)
  const [matchedFood, setMatchedFood] = useState<string | null>(null)
  const [selectedSuggestion, setSelectedSuggestion] =
    useState<FoodSuggestion | null>(null)
  const [dishSuggestionsExpanded, setDishSuggestionsExpanded] = useState(false)
  const [draftSuggestionsExpanded, setDraftSuggestionsExpanded] = useState(false)
  const [dishSuggestionResult, setDishSuggestionResult] =
    useState<FoodSuggestionsResult | null>(null)
  const [foodSuggestionResult, setFoodSuggestionResult] =
    useState<FoodSuggestionsResult | null>(null)
  const [dishSuggestionsLoading, setDishSuggestionsLoading] = useState(false)
  const [foodSuggestionsLoading, setFoodSuggestionsLoading] = useState(false)
  const dishMatchSeq = useRef(0)

  useEffect(() => {
    if (!showRecipeSuggestions || !dishName.trim()) {
      setDishSuggestionResult(null)
      setDishSuggestionsLoading(false)
      return
    }
    const limit = dishSuggestionsExpanded
      ? SUGGESTION_EXPAND_ALL_LIMIT
      : undefined
    setDishSuggestionsLoading(true)
    let cancelled = false
    void getFoodSuggestionsAsync(dishName, limit).then((result) => {
      if (!cancelled) {
        setDishSuggestionResult(result)
        setDishSuggestionsLoading(false)
      }
    })
    return () => {
      cancelled = true
    }
  }, [dishName, showRecipeSuggestions, dishSuggestionsExpanded])

  useEffect(() => {
    if (!showFoodSuggestions || !draftName.trim()) {
      setFoodSuggestionResult(null)
      setFoodSuggestionsLoading(false)
      return
    }
    const limit = draftSuggestionsExpanded
      ? SUGGESTION_EXPAND_ALL_LIMIT
      : undefined
    setFoodSuggestionsLoading(true)
    let cancelled = false
    void getFoodSuggestionsAsync(draftName, limit).then((result) => {
      if (!cancelled) {
        setFoodSuggestionResult(result)
        setFoodSuggestionsLoading(false)
      }
    })
    return () => {
      cancelled = true
    }
  }, [draftName, showFoodSuggestions, draftSuggestionsExpanded])

  const dishSuggestions = dishSuggestionResult?.items ?? []
  const foodSuggestions = foodSuggestionResult?.items ?? []

  function handleShowMoreBrandProducts(
    brandName: string,
    target: 'dish' | 'draft',
  ) {
    const result =
      target === 'dish' ? dishSuggestionResult : foodSuggestionResult
    if (result?.brandHeader?.brandName !== brandName) return
    if (target === 'dish') {
      setDishSuggestionsExpanded(true)
    } else {
      setDraftSuggestionsExpanded(true)
    }
  }

  function handleCollapseBrandProducts(target: 'dish' | 'draft') {
    if (target === 'dish') {
      setDishSuggestionsExpanded(false)
    } else {
      setDraftSuggestionsExpanded(false)
    }
  }

  function handleToggleBrandProducts(
    brandName: string,
    target: 'dish' | 'draft',
    expanded: boolean,
  ) {
    if (expanded) {
      handleCollapseBrandProducts(target)
    } else {
      handleShowMoreBrandProducts(brandName, target)
    }
  }

  function handleDishNameChange(name: string) {
    setDishName(name)
    setDishSuggestionsExpanded(false)
    setShowRecipeSuggestions(true)
    if (selectedSuggestion && !isSuggestionBound(name, selectedSuggestion)) {
      setSelectedSuggestion(null)
    }
    const seq = ++dishMatchSeq.current
    void searchFoodByNameAsync(name).then((match) => {
      if (seq !== dishMatchSeq.current) return
      setMatchedTemplate(
        match?.source === 'recipe_template' ? (match.recipe ?? null) : null,
      )
      setMatchedKnowledge(
        match?.source === 'dish_knowledge' ? (match.dish ?? null) : null,
      )
    })
  }

  function selectSuggestion(suggestion: FoodSuggestion) {
    setDishName(suggestion.name)
    setSelectedSuggestion(suggestion)
    setShowRecipeSuggestions(false)
    if (
      suggestion.source === 'recipe_template' &&
      suggestion.originalData
    ) {
      setMatchedTemplate(suggestion.originalData as RecipeTemplate)
      setMatchedKnowledge(null)
    } else if (
      suggestion.source === 'dish_knowledge' &&
      suggestion.originalData
    ) {
      setMatchedKnowledge(suggestion.originalData as DishKnowledge)
      setMatchedTemplate(null)
    } else {
      setMatchedTemplate(null)
      setMatchedKnowledge(null)
    }
  }

  async function handleQuickCalculate() {
    const weight = Number(finishedWeightG)
    if (!dishName.trim()) {
      setErrorMsg('请填写菜名')
      setResult(null)
      return
    }
    if (!weight || weight <= 0) {
      setErrorMsg(
        weightInputType === 'raw'
          ? '请填写有效的生食材重量'
          : '请填写有效的成品重量',
      )
      setResult(null)
      return
    }

    const match = await resolveFoodSearchMatchAsync(dishName, selectedSuggestion)

    setLoading(true)
    setErrorMsg('')
    setResult(null)

    try {
      if (match?.source === 'recipe_template' && match.recipe) {
        const template = match.recipe
        const { method, source } = resolveCookingMethod(
          dishName,
          quickMethodPreference,
          quickMethodPreference === 'auto' ? template.defaultCookingMethod : undefined,
        )

        setIsInferred(false)
        setInferMessage('')
        setConfidenceLevel('高')
        setCookingMethod(method)
        setCookingMethodSource(source)

        const built = await buildAndCalculate(
          template,
          weight,
          method,
          source,
          weightInputType,
        )
        if (!built) {
          setErrorMsg('计算失败，请检查食材是否已填写每 100g 热量')
          return
        }
        const finalIngredients = built.ingredients
        logFoodSearchDebug({
          inputName: dishName,
          matchedSource: match.sourceLabel,
          matchedItemName: match.matchedItemName,
          matchedAliases: match.matchedAliases,
          finalIngredients,
        })
        setIngredients(finalIngredients)
        setResult({
          ...built,
          matchedRecipe: `${match.sourceLabel} · ${template.recipeName}`,
        })
        setShowIngredients(false)
        return
      }

      if (match?.source === 'dish_knowledge' && match.dish) {
        const knowledge = match.dish
        const { method, source } = resolveCookingMethod(
          dishName,
          quickMethodPreference,
          quickMethodPreference === 'auto'
            ? knowledge.defaultCookingMethod
            : undefined,
        )

        const builtKnowledge = await buildFromDishKnowledge(
          knowledge,
          weight,
          quickMethodPreference,
          weightInputType,
        )

        if (!builtKnowledge.success) {
          setErrorMsg(builtKnowledge.message)
          setResult(null)
          return
        }

        if (hasUnresolvedIngredients(builtKnowledge.ingredients)) {
          logFoodSearchDebug({
            inputName: dishName,
            matchedSource: match.sourceLabel,
            matchedItemName: match.matchedItemName,
            matchedAliases: match.matchedAliases,
            finalIngredients: builtKnowledge.ingredients,
          })
          setErrorMsg('部分知识库食材缺少营养数据，请展开食材明细补填热量')
          setIngredients(builtKnowledge.ingredients)
          setCookingMethod(builtKnowledge.cookingMethod)
          setCookingMethodSource(
            source === 'user' ? 'user' : 'knowledge_base',
          )
          setIsInferred(true)
          setInferMessage(builtKnowledge.message)
          setConfidenceLevel('中高')
          setShowIngredients(true)
          return
        }

        const kbErrorPercent = parseErrorRangePercent(builtKnowledge.errorRange)
        const kbCalc = calculateCalories(
          dishName,
          weight,
          builtKnowledge.ingredients,
          method,
          kbErrorPercent,
          weightInputType,
        )

        if (!kbCalc) {
          setErrorMsg('知识库匹配后计算失败，请检查食材数据')
          return
        }

        const finalIngredients = builtKnowledge.ingredients
        logFoodSearchDebug({
          inputName: dishName,
          matchedSource: match.sourceLabel,
          matchedItemName: match.matchedItemName,
          matchedAliases: match.matchedAliases,
          finalIngredients,
        })

        setIsInferred(true)
        setInferMessage(builtKnowledge.message)
        setConfidenceLevel('中高')
        setCookingMethod(method)
        setCookingMethodSource(source === 'user' ? 'user' : 'knowledge_base')
        setIngredients(finalIngredients)
        setResult({
          ...kbCalc,
          matchedRecipe: `${match.sourceLabel} · ${knowledge.dishName}（${knowledge.cuisineType}）`,
          ingredients: finalIngredients,
          fromTemplate: false,
          fromKnowledgeBase: true,
          cuisineType: knowledge.cuisineType,
          confidenceLevel: '中高',
          inferMessage: builtKnowledge.message,
          cookingMethodSource:
            source === 'user' ? 'user' : 'knowledge_base',
        })
        setShowIngredients(false)
        return
      }

      if (match && isSingleItemMatch(match)) {
        const singleIngredients = buildSingleItemIngredients(match, weight)
        if (!singleIngredients) {
          setErrorMsg('单品库数据解析失败')
          return
        }

        const singleMethod: CookingMethod =
          match.source === 'breakfast' ? '清蒸' : '凉拌'
        const singleCalc = calculateCalories(
          match.matchedItemName,
          weight,
          singleIngredients,
          singleMethod,
          15,
          weightInputType,
        )

        if (!singleCalc) {
          setErrorMsg('单品热量计算失败')
          return
        }

        logFoodSearchDebug({
          inputName: dishName,
          matchedSource: match.sourceLabel,
          matchedItemName: match.matchedItemName,
          matchedAliases: match.matchedAliases,
          finalIngredients: singleIngredients,
        })

        const isPreparedInfer = match.source === 'prepared_food_inferred'
        const preparedWarning = match.preparedWarning ?? match.prepared?.warning
        const compositeHint =
          match.compositeHint ??
          (match.packaged?.isComposite ? COMPOSITE_SNACK_HINT : undefined)
        const noticeMessage = isPreparedInfer
          ? (preparedWarning ?? '')
          : (compositeHint ?? '')

        setIsInferred(isPreparedInfer || Boolean(compositeHint))
        setInferMessage(noticeMessage)
        setConfidenceLevel(
          isPreparedInfer
            ? (match.prepared?.confidenceLevel ?? '中')
            : compositeHint
              ? '中高'
              : '高',
        )
        setCookingMethod(singleMethod)
        setCookingMethodSource('inferred')
        setIngredients(singleIngredients)
        setResult({
          ...singleCalc,
          dishName: match.matchedItemName,
          matchedRecipe: `${match.sourceLabel} · ${match.matchedItemName}`,
          ingredients: singleIngredients,
          fromTemplate: false,
          fromKnowledgeBase: false,
          confidenceLevel: isPreparedInfer
            ? (match.prepared?.confidenceLevel ?? '中')
            : compositeHint
              ? '中高'
              : '高',
          inferMessage: noticeMessage || undefined,
          cookingMethodSource: 'inferred',
        })
        setShowIngredients(false)
        return
      }

      const inferred = await inferRecipeFromName(
        dishName,
        weight,
        quickMethodPreference,
        weightInputType,
      )
      if (!inferred.success) {
        setErrorMsg(
          inferred.message ||
            '未找到配方模板/知识库且无法智能拆词，请展开「高级设置」手动录入',
        )
        setResult(null)
        return
      }

      if (hasUnresolvedIngredients(inferred.ingredients)) {
        logFoodSearchDebug({
          inputName: dishName,
          matchedSource: '智能拆词',
          matchedItemName: dishName,
          matchedAliases: inferred.matchedIngredients,
          finalIngredients: inferred.ingredients,
        })
        setErrorMsg('部分推断食材缺少营养数据，请展开食材明细补填热量')
        setIngredients(inferred.ingredients)
        setCookingMethod(inferred.cookingMethod)
        setCookingMethodSource(inferred.cookingMethodSource)
        setIsInferred(true)
        setInferMessage(inferred.message)
        setConfidenceLevel(inferred.confidenceLevel)
        setShowIngredients(true)
        return
      }

      const errorPercent = parseErrorRangePercent(inferred.errorRange)
      const calc = calculateCalories(
        dishName,
        weight,
        inferred.ingredients,
        inferred.cookingMethod,
        errorPercent,
        weightInputType,
      )

      if (!calc) {
        setErrorMsg('智能推断后计算失败，请检查食材数据')
        return
      }

      setCookingMethod(inferred.cookingMethod)
      setCookingMethodSource(inferred.cookingMethodSource)
      setIsInferred(true)
      setInferMessage(inferred.message)
      setConfidenceLevel(inferred.confidenceLevel)
      setIngredients(inferred.ingredients)
      logFoodSearchDebug({
        inputName: dishName,
        matchedSource: '智能拆词',
        matchedItemName: dishName,
        matchedAliases: inferred.matchedIngredients,
        finalIngredients: inferred.ingredients,
      })
      setResult({
        ...calc,
        matchedRecipe: `智能拆词 · ${inferred.matchedIngredients.join('、')}`,
        ingredients: inferred.ingredients,
        fromTemplate: false,
        confidenceLevel: inferred.confidenceLevel,
        inferMessage: inferred.message,
        cookingMethodSource: inferred.cookingMethodSource,
      })
      setShowIngredients(false)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }

  async function buildAndCalculate(
    template: RecipeTemplate,
    weight: number,
    method: CookingMethod,
    source: CookingMethodSource,
    inputType: WeightInputType,
    currentIngredients?: Ingredient[],
  ): Promise<QuickCalculationResult | null> {
    const ingredients =
      currentIngredients ??
      (await buildIngredientsFromTemplate(
        template,
        weight,
        method,
        inputType,
      ))

    const calc = calculateCalories(
      template.recipeName,
      weight,
      ingredients,
      method,
      template.errorRange,
      inputType,
    )
    if (!calc) return null

    return {
      ...calc,
      matchedRecipe: template.recipeName,
      ingredients,
      fromTemplate: true,
      confidenceLevel: '高',
      cookingMethodSource: source,
    }
  }

  async function recalculateWithIngredients(updated: Ingredient[]) {
    if (!result) return
    const inputWeight =
      weightInputType === 'raw'
        ? updated.reduce((s, i) => s + i.weightG, 0)
        : result.finishedWeightG

    if (hasUnresolvedIngredients(updated)) {
      setIngredients(updated)
      setErrorMsg('部分食材本地/USDA/AI 均未命中，请手动填写每 100g 热量后再计算')
      setResult(null)
      return
    }

    const errorPercent = result.errorRange.percent
    const calc = calculateCalories(
      result.dishName,
      inputWeight,
      updated,
      cookingMethod,
      errorPercent,
      weightInputType,
    )

    if (!calc) {
      setErrorMsg('无法计算，请检查食材数据')
      return
    }

    setErrorMsg('')
    setIngredients(updated)
    setResult({
      ...calc,
      matchedRecipe: result.matchedRecipe,
      ingredients: updated,
      fromTemplate: result.fromTemplate,
      fromKnowledgeBase: result.fromKnowledgeBase,
      cuisineType: result.cuisineType,
      confidenceLevel: result.confidenceLevel ?? confidenceLevel,
      inferMessage: result.inferMessage ?? inferMessage,
      cookingMethodSource: result.cookingMethodSource ?? cookingMethodSource,
      yieldBasis: result.yieldBasis ?? calc.yieldBasis,
      oilBreakdown: calc.oilBreakdown,
      warnings: calc.warnings,
    })
  }

  function updateIngredient(id: string, patch: Partial<Ingredient>) {
    const updated = ingredients.map((item) =>
      item.id === id ? { ...item, ...patch } : item,
    )
    setIngredients(updated)
  }

  function handleIngredientKcalChange(id: string, kcal: number) {
    const item = ingredients.find((i) => i.id === id)
    updateIngredient(id, {
      kcalPer100g: kcal,
      needsManualKcal:
        item?.source === 'custom' ? false : !(kcal > 0),
      source: item?.source === 'custom' ? 'custom' : 'manual',
      fromLibrary: false,
      fatPer100g: kcal >= 800 ? 99 : 0,
      proteinPer100g: 0,
      carbsPer100g: 0,
    })
  }

  function addBlankCustomIngredient() {
    setShowIngredients(true)
    setIngredients((prev) => [...prev, createCustomIngredient()])
  }

  function addQuickSeasoningIngredient(item: Ingredient) {
    setShowIngredients(true)
    setIngredients((prev) => [...prev, item])
  }

  function removeIngredient(id: string) {
    setIngredients((prev) => prev.filter((item) => item.id !== id))
  }

  async function applyIngredientEdits() {
    const emptyCustom = ingredients.some(
      (item) => item.source === 'custom' && !item.name.trim(),
    )
    if (emptyCustom) {
      setErrorMsg('请填写自定义食材的名称')
      return
    }
    await recalculateWithIngredients(ingredients)
  }

  // --- 高级模式 ---
  function handleDraftNameChange(name: string) {
    setDraftName(name)
    setDraftSuggestionsExpanded(false)
    setShowFoodSuggestions(true)
    const food = findFood(name)
    if (food) {
      setMatchedFood(food.name)
      setDraftKcal(String(foodToNutrition(food).kcal))
    } else {
      setMatchedFood(null)
    }
  }

  function selectFoodSuggestion(suggestion: FoodSuggestion) {
    setDraftName(suggestion.name)
    setShowFoodSuggestions(false)

    void searchFoodByNameAsync(suggestion.name).then((match) => {
      if (match && isSingleItemMatch(match)) {
        const nutrition = getSingleItemNutritionPer100g(match)
        setMatchedFood(match.matchedItemName)
        if (nutrition) setDraftKcal(String(nutrition.kcal))
        if (match.source === 'ingredient_dictionary') {
          /* keep draft type */
        } else if (nutrition && nutrition.fat >= 90) {
          setDraftType('油脂')
        }
        return
      }

      const food = findFood(suggestion.name)
      if (food) {
        setMatchedFood(food.name)
        setDraftKcal(String(foodToNutrition(food).kcal))
        if (food.fat >= 90) setDraftType('油脂')
      } else {
        setMatchedFood(null)
      }
    })
  }

  function addPreciseIngredient() {
    const name = draftName.trim()
    const weight = Number(draftWeight)
    if (!name || !weight || weight <= 0) {
      setErrorMsg('请填写有效的食材名称和重量')
      return
    }

    const food = findFood(name)
    let item: Ingredient

    if (food) {
      const n = foodToNutrition(food)
      item = {
        id: createId(),
        name: food.name,
        weightG: weight,
        type: draftType,
        fromLibrary: true,
        source: 'local',
        kcalPer100g: n.kcal,
        proteinPer100g: n.protein,
        fatPer100g: n.fat,
        carbsPer100g: n.carbs,
        ...foodToOptionalNutrients(food),
      }
    } else {
      const kcal = Number(draftKcal)
      if (!kcal || kcal <= 0) {
        setErrorMsg('该食材未命中本地库，且 AI 推断不可用或失败，请手动输入每 100g 热量')
        return
      }
      item = {
        id: createId(),
        name,
        weightG: weight,
        type: draftType,
        fromLibrary: false,
        source: 'manual',
        needsManualKcal: false,
        kcalPer100g: kcal,
        proteinPer100g: 0,
        fatPer100g: draftType === '油脂' ? kcal / 9 : 0,
        carbsPer100g: draftType === '调料' ? kcal / 4 : 0,
      }
    }

    setPreciseIngredients((prev) => [...prev, item])
    setDraftName('')
    setDraftWeight('')
    setDraftKcal('')
    setMatchedFood(null)
    setErrorMsg('')
  }

  function handlePreciseCalculate() {
    const weight = Number(preciseWeightG)
    const valid = preciseIngredients.filter((i) => i.weightG > 0 && i.kcalPer100g > 0)
    if (!preciseDishName.trim() || !weight || weight <= 0 || valid.length === 0) {
      setErrorMsg('请填写菜名、成品重量，并至少添加一种有效食材')
      return
    }
    const calc = calculateCalories(
      preciseDishName,
      weight,
      valid,
      preciseMethod,
    )
    setPreciseResult(calc)
    setErrorMsg('')
  }

  const sourceLabel = (item: Ingredient) => {
    if (item.source === 'custom') return '用户自定义'
    if (item.source === 'meat_profile') return '肉类档案'
    if (item.source === 'inferred') return '智能推断'
    if (item.source === 'local') return '本地'
    if (item.source === 'usda') return 'USDA'
    if (item.source === 'ai') return 'AI推断'
    if (item.needsManualKcal) return '待填写'
    return '手动'
  }

  function handleSelectFavorite(favorite: FavoriteFood) {
    setDishName(favorite.foodName)
    if (favorite.defaultWeightG != null) {
      setFinishedWeightG(String(favorite.defaultWeightG))
    }
    if (favorite.weightInputType) {
      setWeightInputType(favorite.weightInputType)
    }
    if (favorite.cookingMethod) {
      setQuickMethodPreference(favorite.cookingMethod as CookingMethodPreference)
    }
    setShowRecipeSuggestions(false)
    setErrorMsg('')
  }

  const analysisDisplay = useMemo(() => {
    if (!result) return null
    const calorieLevel = getCalorieLevel(result.totalKcal)
    return {
      calorieLevel,
      healthBadge: getHealthBadgeLabel(
        result.nutritionTips ?? [],
        calorieLevel.id,
      ),
      macroBars: buildMacroBars(result),
      healthInsights: buildHealthInsights(result.nutritionTips ?? []),
      substitutions: buildSubstitutionSuggestions({
        totalKcal: result.totalKcal,
        proteinG: result.proteinG,
        fatG: result.fatG,
        sugar: result.sugar,
        nutritionTips: result.nutritionTips ?? [],
        oilBreakdown: result.oilBreakdown,
        topSources: result.topSources,
      }),
    }
  }, [result])

  return (
    <div className="app-shell">
      <header className="product-header">
        <BrandLogo className="product-logo" title="辣辣卡路里助手" />
        <div className="product-brand">
          <h1 className="product-title">辣辣卡路里助手</h1>
          <p className="product-tagline">查热量 · 算营养 · 记饮食</p>
        </div>
      </header>

      <main className="product-main">
        <section className="product-card search-card">
          <div className="search-input-wrap autocomplete">
            <span className="search-input-icon" aria-hidden>
              🔍
            </span>
            <input
              className="search-input"
              type="text"
              placeholder="今天吃了什么？搜索菜名、品牌…"
              value={dishName}
              onChange={(e) => handleDishNameChange(e.target.value)}
              onFocus={() => setShowRecipeSuggestions(true)}
              onBlur={() =>
                setTimeout(() => setShowRecipeSuggestions(false), 150)
              }
            />
                {matchedTemplate ? (
                  <span className="match-tag">
                    已匹配模板：{matchedTemplate.recipeName}
                  </span>
                ) : matchedKnowledge ? (
                  <span className="match-tag knowledge-tag">
                    知识库：{matchedKnowledge.dishName}（
                    {matchedKnowledge.cuisineType}）
                  </span>
                ) : (
                  dishName.trim() && (
                    <span className="match-tag hint-tag">
                      将尝试模板 / 知识库 / 智能拆词
                    </span>
                  )
                )}
                {(dishSuggestionsLoading || dishSuggestions.length > 0) && (
                  <ul className="suggestions">
                    {dishSuggestionsLoading && (
                      <li className="suggestions-loading">正在加载更多数据…</li>
                    )}
                    {dishSuggestionResult?.brandHeader && (
                      <li className="suggestion-brand-header">
                        {dishSuggestionResult.brandHeader.label}
                      </li>
                    )}
                    {dishSuggestions.map((suggestion) => (
                      <li key={suggestion.id}>
                        <button
                          type="button"
                          onMouseDown={() => selectSuggestion(suggestion)}
                        >
                          {suggestion.displayName}
                          <small>
                            {suggestion.confidenceLabel
                              ? `${suggestion.categoryTag} · ${suggestion.confidenceLabel}`
                              : suggestion.categoryTag}
                          </small>
                        </button>
                      </li>
                    ))}
                    {(dishSuggestionResult?.viewMoreText ||
                      (dishSuggestionsExpanded &&
                        dishSuggestionResult?.brandHeader)) && (
                      <li className="suggestion-view-more">
                        <button
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault()
                            if (!dishSuggestionResult?.brandHeader) return
                            handleToggleBrandProducts(
                              dishSuggestionResult.brandHeader.brandName,
                              'dish',
                              dishSuggestionsExpanded,
                            )
                          }}
                        >
                          {dishSuggestionsExpanded
                            ? '收起'
                            : dishSuggestionResult?.viewMoreText}
                        </button>
                      </li>
                    )}
                  </ul>
            )}
          </div>
          <div className="search-actions">
            <input
              className="search-weight-input"
              type="number"
              inputMode="decimal"
              placeholder="重量 g"
              aria-label={
                weightInputType === 'raw' ? '生食材重量 g' : '成品重量 g'
              }
              value={finishedWeightG}
              onChange={(e) => setFinishedWeightG(e.target.value)}
            />
            <button
              type="button"
              className="btn-analyze"
              onClick={handleQuickCalculate}
              disabled={loading}
            >
              {loading ? '分析中…' : result ? '重新分析' : '开始分析'}
            </button>
          </div>
        </section>

        {errorMsg && <p className="error-banner">{errorMsg}</p>}

        {!result ? (
          <section className="product-card empty-card">
            <BrandLogo className="empty-logo" />
            <h3>输入一道菜，开始分析</h3>
            <p>本地计算，秒出热量与营养结构</p>
            <div className="trust-strip">
              <span>本地计算</span>
              <span>可调配方</span>
              <span>营养分析</span>
            </div>
          </section>
        ) : (
          <>
            <section className="product-card hero-card">
              <div className="hero-calorie">
                <div className="hero-calorie-value">{result.totalKcal}</div>
                <span className="hero-calorie-unit">kcal</span>
              </div>
              {analysisDisplay && (
                <div className="hero-badges">
                  <span
                    className={heroBadgeClass(analysisDisplay.healthBadge.tone)}
                  >
                    {analysisDisplay.healthBadge.label}
                  </span>
                  <span
                    className={calorieLevelBadgeClass(
                      analysisDisplay.calorieLevel.id,
                    )}
                  >
                    {analysisDisplay.calorieLevel.label}
                  </span>
                </div>
              )}
              <p className="hero-meta">
                {result.dishName} · {result.cookingMethod} ·{' '}
                {result.finishedWeightG}g
                {weightInputType === 'raw' ? ' 生重' : ' 熟重'}
              </p>
              <p className="hero-sub">
                {result.confidenceLevel && (
                  <>准确度 {result.confidenceLevel} · </>
                )}
                {methodSourceLabel(
                  result.cookingMethodSource ?? cookingMethodSource,
                )}
                {result.kcalPer100g > 0 && (
                  <> · 每 100g {result.kcalPer100g} kcal</>
                )}
              </p>
              {result.yieldBasis && result.yieldBasis.length > 0 && (
                <p className="hero-sub">
                  熟重估算：{formatYieldBasis(result.yieldBasis)}
                </p>
              )}
              {result.warnings?.map((warning) => (
                <p key={warning} className="notice-inline warn">
                  {warning}
                </p>
              ))}
              {isInferred && result.fromKnowledgeBase && (
                <p className="notice-inline info">
                  结果来自菜名知识库，建议核对油量和肉类部位
                </p>
              )}
              {isInferred && !result.fromKnowledgeBase && inferMessage && (
                <p className="notice-inline warn">{inferMessage}</p>
              )}
              <div className="hero-actions">
                <button
                  type="button"
                  className="btn-hero-action btn-hero-primary"
                  onClick={() => addTodayIntake(result, weightInputType)}
                >
                  添加到今日摄入
                </button>
                <button
                  type="button"
                  className="btn-hero-action"
                  onClick={() => addFavorite(result, weightInputType)}
                >
                  收藏为常吃
                </button>
              </div>
              {actionToast && (
                <p className="hero-action-toast">{actionToast}</p>
              )}
            </section>

            <div className="analysis-duo">
              <section className="product-card">
                <h2 className="product-section-title">营养分析</h2>
                <div className="macro-bar-list">
                  {analysisDisplay?.macroBars.map((bar) => (
                    <MacroBar key={bar.id} data={bar} />
                  ))}
                </div>
                <div className="macro-secondary">
                  <span>
                    糖 <strong>{formatNutrientSummary(result.sugar)}</strong>
                  </span>
                  <span>
                    膳食纤维{' '}
                    <strong>{formatNutrientSummary(result.fiber)}</strong>
                  </span>
                </div>
              </section>

              <section className="product-card">
                <h2 className="product-section-title">健康评价</h2>
                <ul className="insight-list">
                  {analysisDisplay?.healthInsights.map((item) => (
                    <li key={item.id} className="insight-item">
                      <span
                        className={`insight-icon insight-icon-${item.tone}`}
                      >
                        {insightIcon(item.tone)}
                      </span>
                      <div className="insight-body">
                        <strong>{item.text}</strong>
                        {item.detail && <span>{item.detail}</span>}
                      </div>
                    </li>
                  ))}
                </ul>
                {analysisDisplay &&
                  analysisDisplay.substitutions.length > 0 && (
                    <>
                      <h3 className="subsection-title">替换建议</h3>
                      <div className="substitution-list">
                        {analysisDisplay.substitutions.map((sub) => (
                          <div key={sub.id} className="substitution-item">
                            <strong>{sub.text}</strong>
                            {sub.detail && <span>{sub.detail}</span>}
                          </div>
                        ))}
                      </div>
                    </>
                  )}
              </section>
            </div>
          </>
        )}

        <LocalFoodLogPanel
          intakeVersion={intakeVersion}
          favoriteVersion={favoriteVersion}
          onSelectFavorite={handleSelectFavorite}
        />

        {result && ingredients.length === 0 && result.topSources.length > 0 && (
          <section className="product-card">
            <h2 className="product-section-title">热量来源</h2>
            <ul className="ingredient-summary-list">
              {result.topSources.map((source) => (
                <li key={source.name} className="ingredient-summary-item">
                  <span className="ingredient-summary-name">{source.name}</span>
                  <span className="ingredient-summary-meta">
                    {source.kcal} kcal · {source.percentage}%
                  </span>
                  <div className="ingredient-summary-bar">
                    <div
                      className="ingredient-summary-fill"
                      style={{ width: `${source.percentage}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {ingredients.length > 0 && (
            <section className="product-card">
              <button
                type="button"
                className="panel-trigger"
                onClick={() => setShowIngredients((v) => !v)}
              >
                <h2>食材明细</h2>
                <span className="panel-trigger-hint">
                  {ingredients.length} 项
                </span>
                <span className="panel-chevron">
                  {showIngredients ? '▲' : '▼'}
                </span>
              </button>

              {!showIngredients && result && (
                <ul className="ingredient-summary-list">
                  {result.topSources.slice(0, 3).map((source) => (
                    <li key={source.name} className="ingredient-summary-item">
                      <span className="ingredient-summary-name">
                        {source.name}
                      </span>
                      <span className="ingredient-summary-meta">
                        {source.kcal} kcal · {source.percentage}%
                      </span>
                      <div className="ingredient-summary-bar">
                        <div
                          className="ingredient-summary-fill"
                          style={{ width: `${source.percentage}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {showIngredients && (
                <div className="panel-body">
                  <ul className="ingredient-list">
                    {ingredients.map((item) => (
                      <li key={item.id} className="ingredient-row">
                        <div className="ingredient-row-left">
                          {item.source === 'custom' ? (
                            <>
                              <input
                                className="ingredient-name-input"
                                type="text"
                                placeholder="食材名称"
                                value={item.name}
                                onChange={(e) =>
                                  updateIngredient(item.id, {
                                    name: e.target.value,
                                  })
                                }
                              />
                              {item.source === 'custom' && (
                                <select
                                  className="ingredient-name-input"
                                  value={item.type}
                                  onChange={(e) =>
                                    updateIngredient(item.id, {
                                      type: e.target.value as IngredientType,
                                    })
                                  }
                                >
                                  {INGREDIENT_TYPES.map((type) => (
                                    <option key={type} value={type}>
                                      {type}
                                    </option>
                                  ))}
                                </select>
                              )}
                            </>
                          ) : (
                            <strong>{item.name}</strong>
                          )}
                          <div className="ingredient-tags">
                            <span className="tag type">{item.type}</span>
                            <span
                              className={`tag source ${item.source === 'inferred' ? 'inferred' : ''} ${item.source === 'custom' ? 'custom' : ''} ${item.source === 'meat_profile' ? 'meat-profile' : ''} ${item.source === 'ai' ? 'ai' : ''}`}
                            >
                              {sourceLabel(item)}
                            </span>
                          </div>
                          {item.needsManualKcal && item.source !== 'custom' && (
                            <p className="manual-hint">本地/USDA/AI 均未命中，请补填每 100g 热量</p>
                          )}
                        </div>

                        <div className="ingredient-row-mid">
                          <input
                            type="number"
                            inputMode="decimal"
                            aria-label={
                              weightInputType === 'raw' ? '生重 g' : '重量 g'
                            }
                            value={item.weightG}
                            onChange={(e) =>
                              updateIngredient(item.id, {
                                weightG: Number(e.target.value) || 0,
                              })
                            }
                          />
                        </div>

                        <div className="ingredient-row-right">
                          {item.source === 'custom' || item.needsManualKcal ? (
                            <input
                              className="ingredient-kcal-input"
                              type="number"
                              inputMode="decimal"
                              placeholder="kcal"
                              value={item.kcalPer100g}
                              onChange={(e) =>
                                handleIngredientKcalChange(
                                  item.id,
                                  Number(e.target.value) || 0,
                                )
                              }
                            />
                          ) : (
                            <span className="ingredient-kcal-text">
                              {item.kcalPer100g} kcal/100g
                            </span>
                          )}
                          <button
                            type="button"
                            className="btn-icon-delete"
                            aria-label={`删除 ${item.name || '食材'}`}
                            onClick={() => removeIngredient(item.id)}
                          >
                            ×
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="ingredient-actions-bar">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setSeasoningSheetOpen(true)}
                    >
                      + 添加调料
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={addBlankCustomIngredient}
                    >
                      + 添加食材
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ marginTop: 12 }}
                    onClick={applyIngredientEdits}
                  >
                    应用修改并重新计算
                  </button>
                </div>
              )}
            </section>
          )}

        <section className="product-card">
          <button
            type="button"
            className="panel-trigger"
            onClick={() => setShowAdvanced((v) => !v)}
          >
            <div className="advanced-entry">
              <span className="advanced-entry-icon" aria-hidden>
                ⚙
              </span>
              <h2>高级设置</h2>
            </div>
            <span className="panel-trigger-hint">做法 · 生熟重 · 精准模式</span>
            <span className="panel-chevron">{showAdvanced ? '▲' : '▼'}</span>
          </button>

          {showAdvanced && (
            <div className="panel-body">
              <div className="field">
                <span className="field-label">重量类型</span>
                <div className="segmented">
                  <button
                    type="button"
                    className={`segmented-btn ${weightInputType === 'cooked' ? 'active' : ''}`}
                    onClick={() => setWeightInputType('cooked')}
                  >
                    成品重量
                  </button>
                  <button
                    type="button"
                    className={`segmented-btn ${weightInputType === 'raw' ? 'active' : ''}`}
                    onClick={() => setWeightInputType('raw')}
                  >
                    生食材重量
                  </button>
                </div>
              </div>

              <div className="field">
                <span className="field-label">制作方式</span>
                <div className="pill-group">
                  {QUICK_METHOD_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className={`pill ${quickMethodPreference === option.value ? 'active' : ''}`}
                      onClick={() => setQuickMethodPreference(option.value)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {result && (
                <>
                  <p className="hint">
                    误差范围 ±{result.errorRange.percent}%（
                    {result.errorRange.totalMin} ~ {result.errorRange.totalMax}{' '}
                    kcal）
                  </p>
                  {result.oilBreakdown && result.oilBreakdown.length > 0 && (
                    <div className="result-section">
                      <h3 className="subsection-title">油脂吸收</h3>
                      {result.oilBreakdown.map((oil) => (
                        <p key={`${oil.name}-${oil.rawWeightG}`} className="sub">
                          {oil.name} {oil.rawWeightG}g ×{' '}
                          {Math.round(oil.absorptionRate * 100)}% ≈ {oil.kcal}{' '}
                          kcal
                        </p>
                      ))}
                    </div>
                  )}
                </>
              )}

              <p className="hint">适合没有配方模板的菜品，完全手动录入</p>

                <label className="field">
                  <span className="field-label">菜品名称</span>
                  <input
                    className="input"
                    type="text"
                    value={preciseDishName}
                    onChange={(e) => setPreciseDishName(e.target.value)}
                  />
                </label>
                <label className="field">
                  <span className="field-label">成品重量 (g)</span>
                  <input
                    className="input"
                    type="number"
                    inputMode="decimal"
                    value={preciseWeightG}
                    onChange={(e) => setPreciseWeightG(e.target.value)}
                  />
                </label>
                <div className="field">
                  <span className="field-label">制作方式</span>
                  <div className="pill-group">
                    {COOKING_METHODS.map((method) => (
                      <button
                        key={method}
                        type="button"
                        className={`pill ${preciseMethod === method ? 'active' : ''}`}
                        onClick={() => setPreciseMethod(method)}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="add-form">
                  <label className="field">
                    <span className="field-label">食材名称</span>
                    <div className="autocomplete">
                      <input
                        className="input"
                        type="text"
                        placeholder="输入中文食材名"
                        value={draftName}
                        onChange={(e) => handleDraftNameChange(e.target.value)}
                        onFocus={() => setShowFoodSuggestions(true)}
                        onBlur={() =>
                          setTimeout(() => setShowFoodSuggestions(false), 150)
                        }
                      />
                      {matchedFood && (
                        <span className="match-tag">已匹配：{matchedFood}</span>
                      )}
                      {(foodSuggestionsLoading || foodSuggestions.length > 0) && (
                        <ul className="suggestions">
                          {foodSuggestionsLoading && (
                            <li className="suggestions-loading">
                              正在加载更多数据…
                            </li>
                          )}
                          {foodSuggestionResult?.brandHeader && (
                            <li className="suggestion-brand-header">
                              {foodSuggestionResult.brandHeader.label}
                            </li>
                          )}
                          {foodSuggestions.map((suggestion) => (
                            <li key={suggestion.id}>
                              <button
                                type="button"
                                onMouseDown={() =>
                                  selectFoodSuggestion(suggestion)
                                }
                              >
                                {suggestion.displayName}
                                <small>
                                  {suggestion.confidenceLabel
                                    ? `${suggestion.categoryTag} · ${suggestion.confidenceLabel}`
                                    : suggestion.categoryTag}
                                </small>
                              </button>
                            </li>
                          ))}
                          {(foodSuggestionResult?.viewMoreText ||
                            (draftSuggestionsExpanded &&
                              foodSuggestionResult?.brandHeader)) && (
                            <li className="suggestion-view-more">
                              <button
                                type="button"
                                onMouseDown={(e) => {
                                  e.preventDefault()
                                  if (!foodSuggestionResult?.brandHeader) return
                                  handleToggleBrandProducts(
                                    foodSuggestionResult.brandHeader.brandName,
                                    'draft',
                                    draftSuggestionsExpanded,
                                  )
                                }}
                              >
                                {draftSuggestionsExpanded
                                  ? '收起'
                                  : foodSuggestionResult?.viewMoreText}
                              </button>
                            </li>
                          )}
                        </ul>
                      )}
                    </div>
                  </label>
                  <label className="field">
                    <span className="field-label">重量 (g)</span>
                    <input
                      className="input"
                      type="number"
                      inputMode="decimal"
                      value={draftWeight}
                      onChange={(e) => setDraftWeight(e.target.value)}
                    />
                  </label>
                  <label className="field">
                    <span className="field-label">类型</span>
                    <select
                      value={draftType}
                      onChange={(e) =>
                        setDraftType(e.target.value as IngredientType)
                      }
                    >
                      {INGREDIENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </label>
                  {!matchedFood && draftName.trim() && !findFood(draftName) && (
                    <label className="field">
                      <span className="field-label">每 100g 热量 (kcal)</span>
                      <input
                        className="input"
                        type="number"
                        inputMode="decimal"
                        placeholder="本地/USDA/AI 均未命中，请手动输入"
                        value={draftKcal}
                        onChange={(e) => setDraftKcal(e.target.value)}
                      />
                    </label>
                  )}
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={addPreciseIngredient}
                  >
                    + 加入食材
                  </button>
                </div>

                {preciseIngredients.length > 0 && (
                  <ul className="ingredient-list compact-list">
                    {preciseIngredients.map((item) => (
                      <li key={item.id} className="ingredient-row">
                        <div className="ingredient-row-left">
                          <strong>{item.name}</strong>
                          <span className="ingredient-kcal-text">
                            {item.weightG}g · {item.kcalPer100g} kcal/100g
                          </span>
                        </div>
                        <button
                          type="button"
                          className="btn-text"
                          onClick={() =>
                            setPreciseIngredients((prev) =>
                              prev.filter((i) => i.id !== item.id),
                            )
                          }
                        >
                          删除
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ marginTop: 12 }}
                  onClick={handlePreciseCalculate}
                >
                  精准计算
                </button>

                {preciseResult && (
                  <div className="result-section">
                    <h3 className="section-title">
                      {preciseResult.dishName} · {preciseResult.totalKcal} kcal
                    </h3>
                    <div className="macro-grid">
                      <div className="macro-card">
                        <span>蛋白质</span>
                        <strong>
                          {preciseResult.proteinG}
                          <small> g</small>
                        </strong>
                      </div>
                      <div className="macro-card">
                        <span>脂肪</span>
                        <strong>
                          {preciseResult.fatG}
                          <small> g</small>
                        </strong>
                      </div>
                      <div className="macro-card">
                        <span>碳水</span>
                        <strong>
                          {preciseResult.carbsG}
                          <small> g</small>
                        </strong>
                      </div>
                    </div>
                    <div className="macro-extra">
                      <p>
                        糖{' '}
                        <strong>{formatNutrientSummary(preciseResult.sugar)}</strong>
                      </p>
                      <p>
                        膳食纤维{' '}
                        <strong>{formatNutrientSummary(preciseResult.fiber)}</strong>
                      </p>
                    </div>
                    {preciseResult.nutritionTips &&
                      preciseResult.nutritionTips.length > 0 && (
                        <>
                          {preciseResult.nutritionTips.map((tip) => (
                            <p key={tip} className="notice-box warn">
                              {tip}
                            </p>
                          ))}
                        </>
                      )}
                  </div>
                )}
              </div>
            )}
          </section>
      </main>

      <SeasoningBottomSheet
        open={seasoningSheetOpen}
        onClose={() => setSeasoningSheetOpen(false)}
        onAdd={addQuickSeasoningIngredient}
        dishName={result?.dishName ?? dishName}
        cookingMethod={cookingMethod}
      />
    </div>
  )
}

export default App
