import type { CookingMethod, Ingredient, NutritionPer100g } from '../types'

export type MeatYieldGroup = 'lean_breast' | 'leg_slice' | 'fatty' | 'seafood'

export interface MeatProfile {
  id: string
  name: string
  aliases: string[]
  kcalPer100g: number
  proteinPer100g: number
  fatPer100g: number
  carbPer100g: number
  edibleRate: number
  yieldByCookingMethod: Record<CookingMethod, number>
  yieldGroup: MeatYieldGroup
  notes: string
  source: string
  isGeneric?: boolean
  isBoneIn?: boolean
}

export interface MeatMatchResult {
  profile: MeatProfile
  matchedTerm: string
}

const YIELD_GROUP_TEMPLATES: Record<MeatYieldGroup, Record<CookingMethod, number>> = {
  lean_breast: {
    炒: 0.78,
    煎: 0.75,
    水煮: 0.85,
    清蒸: 0.88,
    油炸: 0.75,
    空气炸: 0.75,
    凉拌: 1,
  },
  leg_slice: {
    炒: 0.82,
    煎: 0.78,
    水煮: 0.88,
    清蒸: 0.9,
    油炸: 0.78,
    空气炸: 0.78,
    凉拌: 1,
  },
  fatty: {
    炒: 0.8,
    煎: 0.75,
    水煮: 0.85,
    清蒸: 0.88,
    油炸: 0.75,
    空气炸: 0.75,
    凉拌: 1,
  },
  seafood: {
    炒: 0.85,
    煎: 0.82,
    水煮: 0.9,
    清蒸: 0.92,
    油炸: 0.8,
    空气炸: 0.8,
    凉拌: 1,
  },
}

function yields(group: MeatYieldGroup): Record<CookingMethod, number> {
  return { ...YIELD_GROUP_TEMPLATES[group] }
}

interface ProfileInput {
  id: string
  name: string
  aliases?: string[]
  kcal: number
  protein: number
  fat: number
  carbs?: number
  edibleRate?: number
  yieldGroup: MeatYieldGroup
  notes?: string
  source?: string
  isGeneric?: boolean
  isBoneIn?: boolean
  yieldOverrides?: Partial<Record<CookingMethod, number>>
}

function mp(input: ProfileInput): MeatProfile {
  return {
    id: input.id,
    name: input.name,
    aliases: input.aliases ?? [],
    kcalPer100g: input.kcal,
    proteinPer100g: input.protein,
    fatPer100g: input.fat,
    carbPer100g: input.carbs ?? 0,
    edibleRate: input.edibleRate ?? 1,
    yieldGroup: input.yieldGroup,
    yieldByCookingMethod: {
      ...yields(input.yieldGroup),
      ...input.yieldOverrides,
    },
    notes: input.notes ?? '',
    source: input.source ?? '中式家常菜营养估算',
    isGeneric: input.isGeneric,
    isBoneIn: input.isBoneIn,
  }
}

/** 具体部位优先于泛称；匹配词按长度降序 */
export const MEAT_PROFILES: MeatProfile[] = [
  // ===== 鸡肉类 =====
  mp({
    id: 'chicken_breast_skinless',
    name: '去皮鸡胸肉',
    kcal: 120,
    protein: 24,
    fat: 1.5,
    yieldGroup: 'lean_breast',
  }),
  mp({
    id: 'chicken_breast',
    name: '鸡胸肉',
    aliases: ['鸡胸'],
    kcal: 133,
    protein: 20,
    fat: 5,
    yieldGroup: 'lean_breast',
  }),
  mp({
    id: 'chicken_leg_skinless',
    name: '去皮鸡腿肉',
    kcal: 135,
    protein: 19,
    fat: 5,
    yieldGroup: 'leg_slice',
  }),
  mp({
    id: 'chicken_leg_skin',
    name: '带皮鸡腿肉',
    aliases: ['带骨鸡腿'],
    kcal: 215,
    protein: 16,
    fat: 16,
    edibleRate: 0.72,
    yieldGroup: 'fatty',
    isBoneIn: true,
    notes: '带骨部位，默认按可食部折算',
  }),
  mp({
    id: 'chicken_leg',
    name: '鸡腿肉',
    aliases: ['鸡腿'],
    kcal: 176,
    protein: 18,
    fat: 11,
    yieldGroup: 'leg_slice',
  }),
  mp({
    id: 'chicken_wing',
    name: '鸡翅',
    kcal: 194,
    protein: 17,
    fat: 14,
    edibleRate: 0.7,
    yieldGroup: 'leg_slice',
    isBoneIn: true,
  }),
  mp({
    id: 'chicken_feet',
    name: '鸡爪',
    kcal: 254,
    protein: 23,
    fat: 18,
    edibleRate: 0.6,
    yieldGroup: 'fatty',
    isBoneIn: true,
  }),

  // ===== 鸭肉类 =====
  mp({
    id: 'duck_breast_skinless',
    name: '去皮鸭胸肉',
    kcal: 140,
    protein: 21,
    fat: 5,
    yieldGroup: 'lean_breast',
  }),
  mp({
    id: 'duck_breast',
    name: '鸭胸肉',
    kcal: 190,
    protein: 18,
    fat: 12,
    yieldGroup: 'leg_slice',
  }),
  mp({
    id: 'duck_leg',
    name: '鸭腿肉',
    aliases: ['鸭腿'],
    kcal: 220,
    protein: 17,
    fat: 16,
    yieldGroup: 'leg_slice',
  }),
  mp({
    id: 'duck_skin',
    name: '带皮鸭肉',
    kcal: 280,
    protein: 16,
    fat: 23,
    yieldGroup: 'fatty',
  }),

  // ===== 猪肉类 =====
  mp({
    id: 'pork_tenderloin',
    name: '猪里脊',
    kcal: 143,
    protein: 21,
    fat: 6,
    yieldGroup: 'lean_breast',
  }),
  mp({
    id: 'pork_lean',
    name: '瘦猪肉',
    aliases: ['猪瘦肉'],
    kcal: 143,
    protein: 21,
    fat: 6,
    yieldGroup: 'lean_breast',
  }),
  mp({
    id: 'pork_hind_lean',
    name: '猪后腿瘦肉',
    kcal: 135,
    protein: 21,
    fat: 5,
    yieldGroup: 'lean_breast',
  }),
  mp({
    id: 'pork_collar',
    name: '猪梅花肉',
    kcal: 250,
    protein: 18,
    fat: 19,
    yieldGroup: 'fatty',
  }),
  mp({
    id: 'pork_belly',
    name: '五花肉',
    kcal: 508,
    protein: 9,
    fat: 50,
    yieldGroup: 'fatty',
    notes: '高脂部位，不可按普通瘦肉估算',
  }),
  mp({
    id: 'pork_ribs',
    name: '排骨',
    aliases: ['猪排骨'],
    kcal: 278,
    protein: 16,
    fat: 22,
    edibleRate: 0.65,
    yieldGroup: 'fatty',
    isBoneIn: true,
  }),
  mp({
    id: 'pork_trotter',
    name: '猪蹄',
    kcal: 260,
    protein: 18,
    fat: 19,
    edibleRate: 0.55,
    yieldGroup: 'fatty',
    isBoneIn: true,
  }),
  mp({
    id: 'pork_slices',
    name: '猪肉片',
    kcal: 220,
    protein: 18,
    fat: 15,
    yieldGroup: 'leg_slice',
    notes: '未区分部位时的猪肉片默认估值',
  }),
  mp({
    id: 'pork_mince',
    name: '肉末',
    aliases: ['猪肉末', '猪绞肉'],
    kcal: 260,
    protein: 17,
    fat: 20,
    yieldGroup: 'fatty',
    isGeneric: true,
    notes: '未区分瘦肉/五花/梅花时的肉末默认估值',
  }),

  // ===== 牛肉类 =====
  mp({
    id: 'beef_tenderloin',
    name: '牛里脊',
    kcal: 135,
    protein: 22,
    fat: 4,
    yieldGroup: 'lean_breast',
  }),
  mp({
    id: 'beef_lean',
    name: '瘦牛肉',
    kcal: 125,
    protein: 22,
    fat: 3,
    yieldGroup: 'lean_breast',
  }),
  mp({
    id: 'beef_shank',
    name: '牛腱子',
    aliases: ['牛腱'],
    kcal: 142,
    protein: 21,
    fat: 5,
    yieldGroup: 'lean_breast',
  }),
  mp({
    id: 'beef_fatty',
    name: '肥牛',
    kcal: 350,
    protein: 15,
    fat: 32,
    yieldGroup: 'fatty',
    notes: '不可按瘦牛肉估算',
  }),
  mp({
    id: 'beef_brisket',
    name: '牛腩',
    kcal: 330,
    protein: 16,
    fat: 28,
    yieldGroup: 'fatty',
  }),
  mp({
    id: 'beef_slices',
    name: '牛肉片',
    kcal: 180,
    protein: 20,
    fat: 10,
    yieldGroup: 'leg_slice',
    notes: '未区分部位时的牛肉片默认估值',
  }),
  mp({
    id: 'beef_steak',
    name: '牛排',
    kcal: 220,
    protein: 19,
    fat: 15,
    yieldGroup: 'leg_slice',
  }),

  // ===== 羊肉类 =====
  mp({
    id: 'lamb_lean',
    name: '瘦羊肉',
    kcal: 118,
    protein: 21,
    fat: 3,
    yieldGroup: 'lean_breast',
  }),
  mp({
    id: 'lamb_leg',
    name: '羊腿肉',
    aliases: ['羊腿'],
    kcal: 190,
    protein: 19,
    fat: 12,
    yieldGroup: 'leg_slice',
  }),
  mp({
    id: 'lamb_slices',
    name: '羊肉片',
    kcal: 250,
    protein: 18,
    fat: 18,
    yieldGroup: 'leg_slice',
  }),
  mp({
    id: 'lamb_fatty',
    name: '肥羊',
    kcal: 350,
    protein: 15,
    fat: 32,
    yieldGroup: 'fatty',
    notes: '不可按瘦羊肉估算',
  }),
  mp({
    id: 'lamb_chop',
    name: '羊排',
    kcal: 300,
    protein: 17,
    fat: 25,
    edibleRate: 0.65,
    yieldGroup: 'fatty',
    isBoneIn: true,
  }),

  // ===== 水产类 =====
  mp({
    id: 'shrimp_peeled',
    name: '虾仁',
    kcal: 93,
    protein: 19,
    fat: 1,
    yieldGroup: 'seafood',
  }),
  mp({
    id: 'shrimp',
    name: '虾',
    aliases: ['明虾', '基围虾', '对虾'],
    kcal: 93,
    protein: 18,
    fat: 1.2,
    yieldGroup: 'seafood',
  }),
  mp({
    id: 'fish_fillet',
    name: '鱼片',
    kcal: 100,
    protein: 18,
    fat: 3,
    yieldGroup: 'seafood',
  }),
  mp({
    id: 'fish_cod',
    name: '鳕鱼',
    kcal: 88,
    protein: 19,
    fat: 1,
    yieldGroup: 'seafood',
  }),
  mp({
    id: 'fish_salmon',
    name: '三文鱼',
    kcal: 208,
    protein: 20,
    fat: 13,
    yieldGroup: 'seafood',
  }),
  mp({
    id: 'fish_ribbon',
    name: '带鱼',
    kcal: 127,
    protein: 18,
    fat: 5,
    yieldGroup: 'seafood',
  }),
  mp({
    id: 'fish_bass',
    name: '鲈鱼',
    kcal: 105,
    protein: 18,
    fat: 3.5,
    yieldGroup: 'seafood',
  }),
  mp({
    id: 'fish_basa',
    name: '巴沙鱼',
    kcal: 90,
    protein: 17,
    fat: 2,
    yieldGroup: 'seafood',
  }),
  mp({
    id: 'squid',
    name: '鱿鱼',
    kcal: 92,
    protein: 17,
    fat: 2,
    yieldGroup: 'seafood',
  }),
  mp({
    id: 'clam',
    name: '蛤蜊',
    aliases: ['花蛤', '花甲'],
    kcal: 62,
    protein: 11,
    fat: 1,
    yieldGroup: 'seafood',
  }),

  // ===== 蛋类 =====
  mp({
    id: 'egg_whole',
    name: '鸡蛋',
    kcal: 144,
    protein: 13,
    fat: 10,
    yieldGroup: 'leg_slice',
  }),
  mp({
    id: 'egg_white',
    name: '鸡蛋清',
    aliases: ['蛋白'],
    kcal: 60,
    protein: 12,
    fat: 0.2,
    yieldGroup: 'lean_breast',
  }),
  mp({
    id: 'egg_yolk',
    name: '鸡蛋黄',
    aliases: ['蛋黄'],
    kcal: 328,
    protein: 16,
    fat: 28,
    yieldGroup: 'fatty',
  }),
  mp({
    id: 'duck_egg',
    name: '鸭蛋',
    kcal: 180,
    protein: 13,
    fat: 14,
    yieldGroup: 'leg_slice',
  }),
  mp({
    id: 'quail_egg',
    name: '鹌鹑蛋',
    kcal: 160,
    protein: 13,
    fat: 11,
    yieldGroup: 'leg_slice',
  }),

  // ===== 泛称（最低优先级，按名称长度仍低于具体部位） =====
  mp({
    id: 'generic_chicken',
    name: '鸡肉',
    kcal: 165,
    protein: 19,
    fat: 9,
    yieldGroup: 'leg_slice',
    isGeneric: true,
    notes: '未区分鸡胸/鸡腿/带皮，建议确认',
  }),
  mp({
    id: 'generic_duck',
    name: '鸭肉',
    kcal: 240,
    protein: 17,
    fat: 18,
    yieldGroup: 'leg_slice',
    isGeneric: true,
    notes: '未区分去皮/带皮，建议确认',
  }),
  mp({
    id: 'generic_pork',
    name: '猪肉',
    kcal: 220,
    protein: 18,
    fat: 15,
    yieldGroup: 'leg_slice',
    isGeneric: true,
    notes: '未区分瘦肉/五花/梅花，建议确认',
  }),
  mp({
    id: 'generic_beef',
    name: '牛肉',
    kcal: 180,
    protein: 20,
    fat: 10,
    yieldGroup: 'leg_slice',
    isGeneric: true,
    notes: '未区分里脊/肥牛/牛腩，建议确认',
  }),
  mp({
    id: 'generic_lamb',
    name: '羊肉',
    kcal: 250,
    protein: 18,
    fat: 18,
    yieldGroup: 'leg_slice',
    isGeneric: true,
    notes: '未区分瘦羊/肥羊/羊排，建议确认',
  }),
  mp({
    id: 'generic_meat_slices',
    name: '肉片',
    kcal: 220,
    protein: 18,
    fat: 15,
    yieldGroup: 'leg_slice',
    isGeneric: true,
    notes: '未区分具体肉类与部位，建议确认',
  }),
]

const PROFILE_BY_ID = new Map(MEAT_PROFILES.map((p) => [p.id, p]))

interface MatchTerm {
  term: string
  profile: MeatProfile
}

let sortedMatchTerms: MatchTerm[] | null = null

function getSortedMatchTerms(): MatchTerm[] {
  if (sortedMatchTerms) return sortedMatchTerms

  const terms: MatchTerm[] = []
  for (const profile of MEAT_PROFILES) {
    terms.push({ term: profile.name, profile })
    for (const alias of profile.aliases) {
      terms.push({ term: alias, profile })
    }
  }

  sortedMatchTerms = terms.sort((a, b) => b.term.length - a.term.length)
  return sortedMatchTerms
}

/** 最长词优先匹配肉类档案 */
export function matchMeatProfile(name: string): MeatMatchResult | null {
  const trimmed = name.trim()
  if (!trimmed) return null

  for (const { term, profile } of getSortedMatchTerms()) {
    if (trimmed.includes(term)) {
      return { profile, matchedTerm: term }
    }
  }
  return null
}

export function getMeatProfileById(id: string): MeatProfile | undefined {
  return PROFILE_BY_ID.get(id)
}

export function meatProfileToNutrition(profile: MeatProfile): NutritionPer100g {
  return {
    kcal: profile.kcalPer100g,
    protein: profile.proteinPer100g,
    fat: profile.fatPer100g,
    carbs: profile.carbPer100g,
  }
}

export function getMeatYieldFactor(
  ingredientName: string,
  method: CookingMethod,
  profileId?: string,
): number | null {
  const profile = profileId
    ? getMeatProfileById(profileId)
    : matchMeatProfile(ingredientName)?.profile
  if (!profile) return null
  if (method === '凉拌') return 1
  return profile.yieldByCookingMethod[method]
}

export function getEffectiveEdibleWeightG(ingredient: Ingredient): number {
  return ingredient.weightG * (ingredient.edibleRate ?? 1)
}

export const GENERIC_MEAT_WARNING =
  '当前肉类为泛称，热量误差较大，建议选择具体部位。'

export const BONE_IN_MEAT_WARNING =
  '该重量可能包含骨头，热量建议按可食部计算。'

export function collectMeatWarnings(ingredients: Ingredient[]): string[] {
  const warnings: string[] = []

  if (ingredients.some((item) => item.isGenericMeat)) {
    warnings.push(GENERIC_MEAT_WARNING)
  }

  const boneItems = ingredients.filter(
    (item) => item.isBoneIn && item.weightG > 0 && item.type !== '调料',
  )
  if (boneItems.length > 0) {
    const names = [...new Set(boneItems.map((item) => item.name))].join('、')
    warnings.push(`${names}：${BONE_IN_MEAT_WARNING}`)
  }

  for (const item of ingredients) {
    if (item.meatMatchWarning && !item.isGenericMeat) {
      warnings.push(`${item.name}：${item.meatMatchWarning}`)
    }
  }

  return [...new Set(warnings)]
}

export function applyMeatProfileMeta(
  ingredient: Ingredient,
  profile: MeatProfile,
  displayName?: string,
): Ingredient {
  const nutrition = meatProfileToNutrition(profile)
  return {
    ...ingredient,
    name: displayName ?? profile.name,
    kcalPer100g: nutrition.kcal,
    proteinPer100g: nutrition.protein,
    fatPer100g: nutrition.fat,
    carbsPer100g: nutrition.carbs,
    meatProfileId: profile.id,
    edibleRate: profile.edibleRate,
    isBoneIn: profile.isBoneIn,
    isGenericMeat: profile.isGeneric,
    meatMatchWarning: profile.isGeneric ? profile.notes : undefined,
    fromLibrary: true,
    source: 'meat_profile',
    needsManualKcal: false,
  }
}

export function buildIngredientMeatFields(name: string): Partial<Ingredient> | null {
  const match = matchMeatProfile(name)
  if (!match) return null

  const nutrition = meatProfileToNutrition(match.profile)
  return {
    name: match.profile.name,
    kcalPer100g: nutrition.kcal,
    proteinPer100g: nutrition.protein,
    fatPer100g: nutrition.fat,
    carbsPer100g: nutrition.carbs,
    meatProfileId: match.profile.id,
    edibleRate: match.profile.edibleRate,
    isBoneIn: match.profile.isBoneIn,
    isGenericMeat: match.profile.isGeneric,
    meatMatchWarning: match.profile.isGeneric ? match.profile.notes : undefined,
    fromLibrary: true,
    source: 'meat_profile',
    needsManualKcal: false,
  }
}
