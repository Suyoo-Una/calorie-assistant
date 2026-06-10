import {
  detectFormWord,
  hasPreparedFormWord,
  isBeverageForm,
  resolveDefaultWeight,
  resolvePreparedKcal,
  type PreparedFoodCategory,
} from '../data/preparedFoodRules'
import type { ConfidenceLevel } from '../types'

export interface PreparedFoodInferResult {
  success: boolean
  foodName: string
  category: PreparedFoodCategory | 'beverage' | 'unknown'
  kcalPer100g: number
  /** 是否按每 100ml 计（饮品） */
  isPer100ml: boolean
  defaultWeight: number
  confidenceLevel: ConfidenceLevel
  errorRange: string
  matchedFormWord: string
  matchedModifiers: string[]
  source: 'prepared_food_inferred'
  warning?: string
  message?: string
}

const PREPARED_WARNING =
  '该结果按成品食物类别估算，建议根据品牌或实际配料修正。'

export function inferPreparedFood(
  inputName: string,
  _weightGram?: number,
): PreparedFoodInferResult {
  const trimmed = inputName.trim()
  const fail = (message: string): PreparedFoodInferResult => ({
    success: false,
    foodName: trimmed,
    category: 'unknown',
    kcalPer100g: 0,
    isPer100ml: false,
    defaultWeight: 100,
    confidenceLevel: '低',
    errorRange: '±30%',
    matchedFormWord: '',
    matchedModifiers: [],
    source: 'prepared_food_inferred',
    message,
  })

  if (!trimmed) return fail('请填写食物名称')

  const form = detectFormWord(trimmed)
  if (!form) {
    return fail('未识别到成品形态词')
  }

  const { kcalPer100, modifiers } = resolvePreparedKcal(trimmed, form.word)
  const isPer100ml = isBeverageForm(form.word)
  const defaultWeight = resolveDefaultWeight(form.word, trimmed)

  const category: PreparedFoodInferResult['category'] =
    form.category === 'beverage' ? 'beverage' : form.category

  return {
    success: true,
    foodName: trimmed,
    category,
    kcalPer100g: kcalPer100,
    isPer100ml,
    defaultWeight,
    confidenceLevel: '中',
    errorRange: '±20%',
    matchedFormWord: form.word,
    matchedModifiers: modifiers,
    source: 'prepared_food_inferred',
    warning: PREPARED_WARNING,
  }
}

/** 是否应走成品推断（含形态词且数据库无完整精确命中时） */
export function shouldTryPreparedFoodInfer(inputName: string): boolean {
  return hasPreparedFormWord(inputName.trim())
}
