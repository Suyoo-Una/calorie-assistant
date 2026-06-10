import type {
  CalorieSource,
  OilBreakdownEntry,
  OptionalNutrientSummary,
} from './types'

export type CalorieLevelId = 'light' | 'normal' | 'high'

export interface CalorieLevelInfo {
  id: CalorieLevelId
  label: string
}

export type InsightTone = 'good' | 'warn' | 'info' | 'neutral'

export interface HealthInsightItem {
  id: string
  tone: InsightTone
  text: string
  detail?: string
}

export interface SubstitutionSuggestion {
  id: string
  text: string
  detail?: string
}

export interface MacroBarData {
  id: 'protein' | 'fat' | 'carbs'
  label: string
  grams: number
  kcalShare: number
  color: string
  trackColor: string
}

/** 整餐热量等级（展示层） */
export function getCalorieLevel(totalKcal: number): CalorieLevelInfo {
  if (totalKcal < 400) {
    return { id: 'light', label: '轻食级' }
  }
  if (totalKcal <= 650) {
    return { id: 'normal', label: '正常正餐' }
  }
  return { id: 'high', label: '高热量' }
}

/** Hero 健康标签（展示层） */
export function getHealthBadgeLabel(
  nutritionTips: string[],
  calorieLevel: CalorieLevelId,
): { label: string; tone: InsightTone } {
  const hasFat = nutritionTips.some((t) => t.includes('脂肪偏高'))
  const hasSugar = nutritionTips.some((t) => t.includes('糖含量偏高'))
  const hasProteinLow = nutritionTips.some((t) => t.includes('蛋白质偏低'))

  if (hasFat || hasSugar || calorieLevel === 'high') {
    return { label: '注意控制', tone: 'warn' }
  }
  if (hasProteinLow) {
    return { label: '可补蛋白质', tone: 'info' }
  }
  if (calorieLevel === 'light') {
    return { label: '减脂友好', tone: 'good' }
  }
  return { label: '均衡一餐', tone: 'good' }
}

export function buildMacroBars(input: {
  totalKcal: number
  proteinG: number
  fatG: number
  carbsG: number
}): MacroBarData[] {
  const { totalKcal, proteinG, fatG, carbsG } = input
  const proteinKcal = proteinG * 4
  const fatKcal = fatG * 9
  const carbsKcal = carbsG * 4
  const macroKcal = proteinKcal + fatKcal + carbsKcal
  const base = totalKcal > 0 ? totalKcal : macroKcal || 1

  const share = (kcal: number) =>
    Math.round(Math.min(100, Math.max(0, (kcal / base) * 100)))

  return [
    {
      id: 'protein',
      label: '蛋白质',
      grams: proteinG,
      kcalShare: share(proteinKcal),
      color: '#35C46A',
      trackColor: '#E8F8EE',
    },
    {
      id: 'fat',
      label: '脂肪',
      grams: fatG,
      kcalShare: share(fatKcal),
      color: '#FFB020',
      trackColor: '#FFF4E0',
    },
    {
      id: 'carbs',
      label: '碳水',
      grams: carbsG,
      kcalShare: share(carbsKcal),
      color: '#5B9CF5',
      trackColor: '#EEF4FD',
    },
  ]
}

function tipToInsight(tip: string): HealthInsightItem {
  if (tip.includes('蛋白质偏低')) {
    return {
      id: 'protein-low',
      tone: 'warn',
      text: '蛋白质偏低',
      detail: '占热量比例不足 15%',
    }
  }
  if (tip.includes('脂肪偏高')) {
    return {
      id: 'fat-high',
      tone: 'warn',
      text: '脂肪偏高',
      detail: '占热量比例超过 35%',
    }
  }
  if (tip.includes('糖含量偏高')) {
    return {
      id: 'sugar-high',
      tone: 'warn',
      text: '糖含量偏高',
      detail: '单餐糖超过 25g',
    }
  }
  if (tip.includes('糖数据不完整')) {
    return {
      id: 'sugar-partial',
      tone: 'info',
      text: '糖数据不完整',
      detail: '实际可能更高',
    }
  }
  return { id: tip, tone: 'neutral', text: tip }
}

export function buildHealthInsights(nutritionTips: string[]): HealthInsightItem[] {
  const negative = nutritionTips.filter(
    (t) => !t.includes('糖数据不完整') || nutritionTips.length === 1,
  )
  const insights = nutritionTips.map(tipToInsight)

  if (negative.length === 0) {
    insights.unshift({
      id: 'protein-ok',
      tone: 'good',
      text: '蛋白质充足',
      detail: '三大营养素结构较均衡',
    })
  } else if (!nutritionTips.some((t) => t.includes('蛋白质'))) {
    const proteinOk = !nutritionTips.some((t) => t.includes('蛋白质偏低'))
    if (proteinOk) {
      insights.unshift({
        id: 'protein-ok',
        tone: 'good',
        text: '蛋白质充足',
      })
    }
  }

  return insights
}

export function buildSubstitutionSuggestions(input: {
  totalKcal: number
  proteinG: number
  fatG: number
  sugar: OptionalNutrientSummary
  nutritionTips: string[]
  oilBreakdown?: OilBreakdownEntry[]
  topSources: CalorieSource[]
}): SubstitutionSuggestion[] {
  const suggestions: SubstitutionSuggestion[] = []
  const { nutritionTips, oilBreakdown, topSources } = input

  if (nutritionTips.some((t) => t.includes('脂肪偏高'))) {
    const mainOil = oilBreakdown?.[0]
    if (mainOil && mainOil.rawWeightG >= 5) {
      const reduceG = Math.min(5, mainOil.rawWeightG)
      const savedKcal = Math.round((mainOil.kcal / mainOil.rawWeightG) * reduceG)
      suggestions.push({
        id: 'reduce-oil',
        text: `建议减少 ${reduceG}g ${mainOil.name}`,
        detail: `约少 ${savedKcal} kcal`,
      })
    } else {
      suggestions.push({
        id: 'reduce-oil-generic',
        text: '建议减少 5g 食用油',
        detail: '约少 45 kcal',
      })
    }
  }

  if (nutritionTips.some((t) => t.includes('蛋白质偏低'))) {
    suggestions.push({
      id: 'add-protein',
      text: '可增加 1 个鸡蛋或 100g 北豆腐',
      detail: '约 +6~8g 蛋白质',
    })
  }

  if (nutritionTips.some((t) => t.includes('糖含量偏高'))) {
    suggestions.push({
      id: 'reduce-sugar',
      text: '优先选择无糖 / 少糖版本',
      detail: '或减少含糖饮料份量',
    })
  }

  const topOil = topSources.find(
    (s) => s.type === '油脂' || /油|脂/.test(s.name),
  )
  if (
    topOil &&
    topOil.percentage >= 25 &&
    !suggestions.some((s) => s.id.startsWith('reduce-oil'))
  ) {
    suggestions.push({
      id: 'swap-cooking',
      text: '可尝试蒸 / 煮代替炒 / 炸',
      detail: '减少额外吸油',
    })
  }

  if (
    input.totalKcal > 650 &&
    !nutritionTips.some((t) => t.includes('脂肪偏高'))
  ) {
    suggestions.push({
      id: 'portion-control',
      text: '可将份量减少约 20%',
      detail: `约降至 ${Math.round(input.totalKcal * 0.8)} kcal`,
    })
  }

  return suggestions.slice(0, 3)
}
