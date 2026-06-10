/** 成品形态词（按长度降序匹配，避免短词误伤） */
export const FORM_WORD_GROUPS = {
  breakfast_staple: [
    '煎饼果子',
    '鸡蛋灌饼',
    '粢饭团',
    '手抓饼',
    '肉夹馍',
    '馄饨',
    '云吞',
    '烧卖',
    '烧麦',
    '锅贴',
    '水饺',
    '饺子',
    '馅饼',
    '饭团',
    '三明治',
    '花卷',
    '馒头',
    '包子',
    '贝果',
    '吐司',
    '面包',
    '欧包',
    '粥',
    '炒饭',
    '盖饭',
    '便当',
    '饭卷',
    '寿司',
    '饭',
  ],
  rice_noodle: [
    '袋装螺蛳粉',
    '柳州螺蛳粉',
    '过桥米线',
    '桂林米粉',
    '重庆小面',
    '兰州拉面',
    '热干面',
    '炸酱面',
    '刀削面',
    '酸辣粉',
    '螺蛳粉',
    '炒河粉',
    '炒米粉',
    '肠粉',
    '河粉',
    '米线',
    '凉面',
    '凉皮',
    '拌面',
    '炒粉',
    '牛肉面',
    '面',
    '粉',
  ],
  fast_food: [
    '墨西哥卷',
    '鸡腿堡',
    '牛肉堡',
    '鸡米花',
    '鸡肉卷',
    '鸡排',
    '披萨',
    '汉堡',
    '炸鸡',
    '薯条',
    '卷',
  ],
  beverage: [
    '生椰拿铁',
    '卡布奇诺',
    '柠檬茶',
    '水果茶',
    '美式',
    '拿铁',
    '澳白',
    '摩卡',
    '奶茶',
    '豆浆',
    '酸奶',
    '牛奶',
    '咖啡',
    '可乐',
    '雪碧',
  ],
  dessert_snack: [
    '芝士蛋糕',
    '冰淇淋',
    '甜筒',
    '巧克力',
    '曲奇',
    '饼干',
    '泡芙',
    '奶冻',
    '布丁',
    '蛋挞',
    '麻薯',
    '青团',
    '月饼',
    '雪糕',
    '蛋糕',
  ],
} as const

export type PreparedFoodCategory =
  | 'breakfast_staple'
  | 'fast_food'
  | 'rice_noodle'
  | 'beverage'
  | 'dessert_snack'

/** 形态词 -> 基础 kcal/100g（固体）或 kcal/100ml（饮品） */
export const FORM_BASE_KCAL: Record<string, number> = {
  包子: 230,
  肉包: 260,
  菜包: 180,
  烧麦: 220,
  烧卖: 220,
  饺子: 230,
  馄饨: 170,
  云吞: 170,
  鸡蛋灌饼: 280,
  手抓饼: 320,
  煎饼果子: 260,
  馅饼: 280,
  肉夹馍: 260,
  三明治: 220,
  饭团: 210,
  粢饭团: 210,
  馒头: 223,
  花卷: 240,
  贝果: 260,
  吐司: 250,
  面包: 280,
  欧包: 240,
  粥: 50,
  螺蛳粉: 140,
  柳州螺蛳粉: 140,
  袋装螺蛳粉: 160,
  酸辣粉: 130,
  重庆小面: 145,
  兰州拉面: 130,
  热干面: 165,
  拌面: 140,
  炸酱面: 135,
  刀削面: 130,
  米线: 110,
  过桥米线: 115,
  桂林米粉: 125,
  肠粉: 120,
  河粉: 130,
  炒河粉: 155,
  炒米粉: 150,
  炒粉: 148,
  凉皮: 130,
  凉面: 135,
  炒饭: 180,
  盖饭: 190,
  便当: 190,
  饭: 190,
  饭卷: 200,
  寿司: 150,
  面: 130,
  粉: 110,
  汉堡: 260,
  鸡腿堡: 270,
  牛肉堡: 280,
  鸡肉卷: 250,
  墨西哥卷: 250,
  卷: 250,
  披萨: 270,
  炸鸡: 280,
  鸡排: 260,
  鸡米花: 290,
  薯条: 310,
  美式: 2,
  拿铁: 55,
  澳白: 40,
  卡布奇诺: 38,
  摩卡: 65,
  生椰拿铁: 75,
  奶茶: 90,
  水果茶: 45,
  柠檬茶: 40,
  豆浆: 35,
  牛奶: 65,
  酸奶: 80,
  可乐: 43,
  雪碧: 45,
  咖啡: 2,
  蛋挞: 370,
  泡芙: 330,
  曲奇: 480,
  饼干: 450,
  巧克力: 550,
  雪糕: 220,
  冰淇淋: 210,
  甜筒: 230,
  布丁: 120,
  奶冻: 110,
  蛋糕: 320,
  芝士蛋糕: 350,
  麻薯: 260,
  青团: 220,
  月饼: 420,
}

/** 复合名称精确规则（优先于形态词基础值） */
export const NAMED_PREPARED_KCAL: Record<string, number> = {
  牛肉烧麦: 230,
  猪肉烧麦: 240,
  虾仁烧麦: 210,
  猪肉包子: 260,
  牛肉包子: 250,
  菜包子: 180,
  猪肉饺子: 250,
  牛肉饺子: 240,
  虾仁饺子: 210,
  猪肉馄饨: 180,
  虾仁馄饨: 170,
  牛肉饭: 190,
  肥牛饭: 230,
  鸡排饭: 220,
  牛肉面: 120,
  螺蛳粉: 140,
  柳州螺蛳粉: 140,
  袋装螺蛳粉: 160,
  酸辣粉: 130,
  重庆小面: 145,
  兰州拉面: 130,
  热干面: 165,
  拌面: 140,
  炸酱面: 135,
  刀削面: 130,
  米线: 110,
  过桥米线: 115,
  桂林米粉: 125,
  肠粉: 120,
  河粉: 130,
  炒河粉: 155,
  炒米粉: 150,
  炒粉: 148,
  凉皮: 130,
  凉面: 135,
  蛋炒饭: 170,
  芝士鸡腿堡: 290,
  鸡腿堡: 270,
  牛肉堡: 280,
  草莓奶茶: 95,
  香蕉蛋糕: 310,
  无糖拿铁: 45,
  无糖茶: 0,
}

/** 修饰词：匹配词 -> 热量倍率 */
export const MODIFIER_MULTIPLIERS: Array<{ terms: string[]; multiplier: number }> =
  [
    { terms: ['全麦'], multiplier: 0.9 },
    { terms: ['低脂'], multiplier: 0.8 },
    { terms: ['无糖', '0糖', '零糖'], multiplier: 0.7 },
    { terms: ['素', '蔬菜'], multiplier: 0.85 },
    { terms: ['肥牛'], multiplier: 1.2 },
    { terms: ['五花肉'], multiplier: 1.25 },
    { terms: ['芝士'], multiplier: 1.15 },
    { terms: ['奶油'], multiplier: 1.25 },
    { terms: ['炸'], multiplier: 1.2 },
    { terms: ['烤'], multiplier: 1.05 },
    { terms: ['水煮'], multiplier: 0.9 },
    { terms: ['牛肉'], multiplier: 1.05 },
    { terms: ['猪肉'], multiplier: 1.08 },
    { terms: ['鸡肉', '鸡腿', '鸡胸'], multiplier: 1.03 },
    { terms: ['虾仁', '虾'], multiplier: 0.98 },
    { terms: ['羊肉'], multiplier: 1.06 },
  ]

/** 默认单份重量 (g 或 ml) */
export const FORM_DEFAULT_WEIGHT: Record<string, number> = {
  包子: 80,
  烧麦: 35,
  烧卖: 35,
  饺子: 30,
  馄饨: 250,
  云吞: 250,
  汉堡: 180,
  鸡腿堡: 200,
  卷: 150,
  饭: 350,
  盖饭: 400,
  面: 400,
  螺蛳粉: 350,
  柳州螺蛳粉: 350,
  袋装螺蛳粉: 300,
  酸辣粉: 400,
  重庆小面: 400,
  兰州拉面: 450,
  热干面: 350,
  拌面: 350,
  炸酱面: 400,
  刀削面: 400,
  米线: 400,
  过桥米线: 500,
  桂林米粉: 400,
  肠粉: 300,
  河粉: 400,
  炒河粉: 400,
  炒米粉: 400,
  炒粉: 400,
  凉皮: 300,
  凉面: 350,
  牛肉面: 450,
  炒饭: 350,
  奶茶: 500,
  拿铁: 480,
  美式: 480,
  可乐: 500,
  雪碧: 500,
  蛋糕: 100,
  雪糕: 80,
  蛋挞: 60,
}

export const BEVERAGE_FORM_WORDS = new Set([
  '美式',
  '拿铁',
  '澳白',
  '卡布奇诺',
  '摩卡',
  '生椰拿铁',
  '奶茶',
  '水果茶',
  '柠檬茶',
  '豆浆',
  '酸奶',
  '牛奶',
  '咖啡',
  '可乐',
  '雪碧',
  '无糖茶',
])

/** 所有形态词（长词优先） */
export const ALL_FORM_WORDS: string[] = Object.values(FORM_WORD_GROUPS)
  .flat()
  .sort((a, b) => b.length - a.length)

export function normalizePreparedInput(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, '')
}

export function detectFormWord(input: string): {
  word: string
  category: PreparedFoodCategory
} | null {
  const normalized = normalizePreparedInput(input)
  if (!normalized) return null

  for (const [category, words] of Object.entries(FORM_WORD_GROUPS) as Array<
    [PreparedFoodCategory, readonly string[]]
  >) {
    const sorted = [...words].sort((a, b) => b.length - a.length)
    for (const word of sorted) {
      if (normalized.includes(normalizePreparedInput(word))) {
        return { word, category }
      }
    }
  }
  return null
}

export function detectModifiers(input: string): string[] {
  const found: string[] = []
  for (const { terms } of MODIFIER_MULTIPLIERS) {
    for (const term of terms) {
      if (input.includes(term) && !found.includes(term)) {
        found.push(term)
      }
    }
  }
  return found
}

export function hasPreparedFormWord(input: string): boolean {
  return detectFormWord(input) !== null
}

/** 输入是否应禁止匹配单一食材库 */
export function shouldBlockSingleIngredientMatch(input: string): boolean {
  const trimmed = input.trim()
  if (trimmed.length < 3) return false
  return hasPreparedFormWord(trimmed)
}

export function isBeverageForm(formWord: string): boolean {
  return BEVERAGE_FORM_WORDS.has(formWord)
}

export function resolvePreparedKcal(
  input: string,
  formWord: string,
): { kcalPer100: number; modifiers: string[] } {
  const trimmed = input.trim()
  const normalized = normalizePreparedInput(trimmed)

  for (const [named, kcal] of Object.entries(NAMED_PREPARED_KCAL)) {
    if (normalizePreparedInput(named) === normalized) {
      return { kcalPer100: kcal, modifiers: detectModifiers(trimmed) }
    }
  }

  let base = FORM_BASE_KCAL[formWord] ?? 200
  const modifiers = detectModifiers(trimmed)

  for (const { terms, multiplier } of MODIFIER_MULTIPLIERS) {
    for (const term of terms) {
      if (trimmed.includes(term)) {
        base *= multiplier
      }
    }
  }

  return { kcalPer100: Math.round(base), modifiers }
}

export function resolveDefaultWeight(formWord: string, input: string): number {
  const normalized = normalizePreparedInput(input)
  for (const [named, weight] of Object.entries(FORM_DEFAULT_WEIGHT)) {
    if (normalizePreparedInput(named) === normalized) return weight
  }
  if (FORM_DEFAULT_WEIGHT[formWord]) return FORM_DEFAULT_WEIGHT[formWord]!
  if (isBeverageForm(formWord)) return 480
  if (formWord.includes('饭')) return 350
  if (formWord.includes('面') || formWord.includes('粉')) return 400
  return 100
}
