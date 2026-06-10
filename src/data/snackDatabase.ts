import type { DataConfidence, PackagedFoodRecord } from './foodDatabaseTypes'

export const SNACK_CATEGORY = 'snack' as const

export type NoodleSnackCategory =
  | 'noodle'
  | 'rice_noodle'
  | 'instant_food'
  | 'local_snack'

function s(
  name: string,
  defaultWeight: number,
  kcal: number,
  protein: number,
  fat: number,
  carbs: number,
  category: NoodleSnackCategory,
  options?: {
    aliases?: string[]
    sugar?: number
    fiber?: number
    dataConfidence?: DataConfidence
    sourceNote?: string
  },
): PackagedFoodRecord {
  return {
    name,
    aliases: options?.aliases,
    category,
    kcal,
    protein,
    fat,
    carbs,
    sugar: options?.sugar,
    fiber: options?.fiber,
    servingG: defaultWeight,
    dataConfidence: options?.dataConfidence ?? 'estimated',
    sourceNote:
      options?.sourceNote ??
      '常见成品估算，不同品牌/配料/门店差异较大',
    tags: [category, '粉面小吃'],
  }
}

/** 零食 / 地方小吃 / 粉面 / 速食库 */
export const SNACK_DATABASE: readonly PackagedFoodRecord[] = [
  // —— 粉面类 ——
  s('螺蛳粉', 350, 140, 4, 5, 20, 'rice_noodle', {
    aliases: ['柳州螺蛳粉', '螺丝粉', '螺狮粉'],
    fiber: 1.5,
    sourceNote: '常见成品估算，不同品牌/配料差异较大',
  }),
  s('柳州螺蛳粉', 350, 140, 4, 5, 20, 'rice_noodle', {
    aliases: ['柳州粉', '正宗螺蛳粉'],
    fiber: 1.5,
    sourceNote: '常见成品估算，不同品牌/配料差异较大',
  }),
  s('酸辣粉', 400, 130, 3.5, 4.5, 18, 'rice_noodle', {
    aliases: ['重庆酸辣粉', '红薯酸辣粉'],
    fiber: 1.2,
  }),
  s('重庆小面', 400, 145, 5, 6, 18, 'noodle', {
    aliases: ['小面', '重庆面'],
    fiber: 1.0,
  }),
  s('兰州拉面', 450, 130, 5, 4, 20, 'noodle', {
    aliases: ['兰州牛肉面', '牛肉拉面', '拉面'],
    fiber: 0.8,
  }),
  s('牛肉面', 450, 120, 6, 4, 18, 'noodle', {
    aliases: ['红烧牛肉面', '兰州牛肉面', '牛肉汤面'],
    fiber: 0.8,
  }),
  s('热干面', 350, 165, 5.5, 6, 22, 'noodle', {
    aliases: ['武汉热干面', '芝麻热干面'],
    fiber: 1.0,
  }),
  s('拌面', 350, 140, 4, 5, 20, 'noodle', {
    aliases: ['干拌面', '葱油拌面', '花生酱拌面'],
    fiber: 0.9,
  }),
  s('炸酱面', 400, 135, 5, 5, 19, 'noodle', {
    aliases: ['老北京炸酱面', '京式炸酱面'],
    fiber: 1.0,
  }),
  s('刀削面', 400, 130, 4.5, 4, 20, 'noodle', {
    aliases: ['山西刀削面', '削面'],
    fiber: 0.8,
  }),
  s('米线', 400, 110, 3, 3, 18, 'rice_noodle', {
    aliases: ['云南米线', '白米线', '汤米线'],
    fiber: 0.6,
  }),
  s('过桥米线', 500, 115, 4, 4.5, 17, 'rice_noodle', {
    aliases: ['云南过桥米线', '过桥米'],
    fiber: 0.8,
  }),
  s('桂林米粉', 400, 125, 3.5, 4, 19, 'rice_noodle', {
    aliases: ['桂林米', '卤菜粉', '桂林卤粉'],
    fiber: 0.7,
  }),
  s('肠粉', 300, 120, 3, 2, 22, 'rice_noodle', {
    aliases: ['广式肠粉', '布拉肠', '蒸肠粉'],
    fiber: 0.5,
  }),
  s('河粉', 400, 130, 3, 3, 24, 'rice_noodle', {
    aliases: ['沙河粉', '宽河粉', '鲜河粉'],
    fiber: 0.5,
  }),
  s('炒河粉', 400, 155, 4, 5.5, 22, 'rice_noodle', {
    aliases: ['干炒河粉', '牛肉炒河粉'],
    fiber: 0.6,
  }),
  s('炒米粉', 400, 150, 4, 5, 21, 'rice_noodle', {
    aliases: ['干炒米粉', '广式炒米粉'],
    fiber: 0.7,
  }),
  s('炒粉', 400, 148, 3.8, 4.8, 21, 'rice_noodle', {
    aliases: ['干炒粉', '肉丝炒粉'],
    fiber: 0.7,
  }),
  s('凉皮', 300, 130, 3.5, 3, 24, 'local_snack', {
    aliases: ['陕西凉皮', '麻酱凉皮', '擀面皮'],
    fiber: 1.0,
  }),
  s('凉面', 350, 135, 4, 4, 22, 'local_snack', {
    aliases: ['四川凉面', '鸡丝凉面', '麻酱凉面'],
    fiber: 0.9,
  }),

  // —— 速食 / 预包装 ——
  s('袋装螺蛳粉', 300, 160, 4.5, 6, 22, 'instant_food', {
    aliases: ['方便螺蛳粉', '速食螺蛳粉', '冲泡螺蛳粉'],
    fiber: 1.2,
    sourceNote: '预包装成品估算，不同品牌差异较大',
  }),
  s('桶装方便面', 110, 450, 8, 18, 62, 'instant_food', {
    aliases: ['桶面', '杯面', '方便面桶'],
    fiber: 2.0,
    sourceNote: '按面饼+调料干重估算，冲泡后略有差异',
  }),
  s('袋装方便面', 85, 430, 9, 17, 60, 'instant_food', {
    aliases: ['袋面', '方便面袋', '干脆面袋装'],
    fiber: 2.0,
    sourceNote: '按面饼+调料干重估算',
  }),
  s('自热米饭', 300, 155, 4, 4.5, 26, 'instant_food', {
    aliases: ['自热饭', '自热盖饭', '速食米饭'],
    fiber: 0.8,
  }),
  s('自热火锅', 400, 120, 4, 6, 14, 'instant_food', {
    aliases: ['自嗨锅', '速食火锅', '懒人火锅'],
    fiber: 1.5,
  }),
  s('速食酸辣粉', 120, 380, 5, 12, 58, 'instant_food', {
    aliases: ['方便酸辣粉', '冲泡酸辣粉'],
    fiber: 2.5,
  }),
  s('速食米线', 120, 360, 4.5, 10, 56, 'instant_food', {
    aliases: ['方便米线', '冲泡米线'],
    fiber: 1.8,
  }),
  s('速食拌面', 120, 400, 8, 14, 55, 'instant_food', {
    aliases: ['方便拌面', '干拌方便面'],
    fiber: 2.0,
  }),

  // —— 原有膨化 / 坚果 ——
  s('原味薯片', 30, 536, 6.0, 34.0, 50.0, 'local_snack', {
    aliases: ['薯片'],
    dataConfidence: 'estimated',
    sourceNote: '包装零食标准值',
  }),
  s('混合坚果', 25, 580, 18.0, 48.0, 22.0, 'local_snack', {
    aliases: ['每日坚果', '坚果'],
    dataConfidence: 'estimated',
    sourceNote: '包装零食标准值',
  }),
  s('牛肉干', 30, 280, 35.0, 12.0, 8.0, 'local_snack', {
    dataConfidence: 'estimated',
    sourceNote: '包装零食标准值',
  }),
]

export const SNACK_CATEGORY_LABELS: Record<NoodleSnackCategory, string> = {
  noodle: '粉面',
  rice_noodle: '粉面',
  instant_food: '速食',
  local_snack: '地方小吃',
}

export function getSnackCategoryLabel(
  category: string | undefined,
): string {
  if (!category) return '零食'
  return (
    SNACK_CATEGORY_LABELS[category as NoodleSnackCategory] ?? category
  )
}

export function getSnackCount(): number {
  return SNACK_DATABASE.length
}
