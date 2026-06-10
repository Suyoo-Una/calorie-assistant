import type { DataConfidence, PackagedFoodRecord } from './foodDatabaseTypes'
import { COMPOSITE_SNACK_HINT } from './localSnackConstants'

export { COMPOSITE_SNACK_HINT } from './localSnackConstants'

export type LocalSnackCategory =
  | 'breakfast_street'
  | 'noodle_rice'
  | 'takeout_rice'
  | 'mala_hotpot'
  | 'bbq_skewer'
  | 'fried_snack'
  | 'late_night'
  | 'dessert_street'

export interface LocalSnackRecord {
  name: string
  aliases?: string[]
  category: LocalSnackCategory
  defaultWeight: number
  kcalPer100g: number
  proteinPer100g: number
  fatPer100g: number
  carbPer100g: number
  sugarPer100g?: number
  fiberPer100g?: number
  isComposite?: boolean
  dataConfidence?: DataConfidence
  sourceNote?: string
}

export const DEFAULT_LOCAL_SNACK_SOURCE_NOTE =
  '常见成品估算，不同地区、店铺和配料差异较大'

export const LOCAL_SNACK_CATEGORY = 'local_snack' as const

export const LOCAL_SNACK_CATEGORY_LABELS: Record<LocalSnackCategory, string> = {
  breakfast_street: '早餐小吃',
  noodle_rice: '粉面类',
  takeout_rice: '外卖快餐',
  mala_hotpot: '麻辣类',
  bbq_skewer: '烧烤类',
  fried_snack: '炸物类',
  late_night: '夜宵小吃',
  dessert_street: '甜品小吃',
}

function ls(
  name: string,
  defaultWeight: number,
  kcalPer100g: number,
  proteinPer100g: number,
  fatPer100g: number,
  carbPer100g: number,
  category: LocalSnackCategory,
  options?: {
    aliases?: string[]
    sugarPer100g?: number
    fiberPer100g?: number
    isComposite?: boolean
    dataConfidence?: DataConfidence
    sourceNote?: string
  },
): LocalSnackRecord {
  return {
    name,
    aliases: options?.aliases,
    category,
    defaultWeight,
    kcalPer100g,
    proteinPer100g,
    fatPer100g,
    carbPer100g,
    sugarPer100g: options?.sugarPer100g,
    fiberPer100g: options?.fiberPer100g,
    isComposite: options?.isComposite,
    dataConfidence: options?.dataConfidence ?? 'estimated',
    sourceNote: options?.sourceNote ?? DEFAULT_LOCAL_SNACK_SOURCE_NOTE,
  }
}

/** LocalSnackRecord → PackagedFoodRecord，供 registry / 搜索统一索引 */
export function localSnackToPackaged(
  record: LocalSnackRecord,
): PackagedFoodRecord {
  return {
    name: record.name,
    aliases: record.aliases,
    category: record.category,
    kcal: record.kcalPer100g,
    protein: record.proteinPer100g,
    fat: record.fatPer100g,
    carbs: record.carbPer100g,
    sugar: record.sugarPer100g,
    fiber: record.fiberPer100g,
    servingG: record.defaultWeight,
    isComposite: record.isComposite,
    dataConfidence: record.dataConfidence ?? 'estimated',
    sourceNote: record.sourceNote ?? DEFAULT_LOCAL_SNACK_SOURCE_NOTE,
    notes: record.isComposite ? COMPOSITE_SNACK_HINT : undefined,
    tags: [record.category, '地方小吃'],
  }
}

/** 地方小吃 / 外卖高频 / 夜宵数据库 */
export const LOCAL_SNACK_DATABASE: readonly LocalSnackRecord[] = [
  // —— 早餐小吃 ——
  ls('鸡蛋灌饼', 180, 280, 8.0, 12.0, 28.0, 'breakfast_street', {
    aliases: ['灌饼', '蛋饼', '鸡蛋饼'],
  }),
  ls('手抓饼', 160, 320, 6.0, 18.0, 32.0, 'breakfast_street', {
    aliases: ['台湾手抓饼', '葱油手抓饼'],
  }),
  ls('煎饼果子', 220, 260, 6.0, 10.0, 30.0, 'breakfast_street', {
    aliases: ['煎饼', '天津煎饼果子', '果子'],
  }),
  ls('肉夹馍', 180, 260, 10.0, 12.0, 28.0, 'breakfast_street', {
    aliases: ['腊汁肉夹馍', '西安肉夹馍'],
  }),
  ls('包子', 80, 210, 6.5, 5.5, 35.0, 'breakfast_street', {
    aliases: ['蒸包子', '大包子'],
  }),
  ls('肉包', 80, 227, 7.5, 8.0, 32.0, 'breakfast_street', {
    aliases: ['肉包子', '猪肉包', '鲜肉包'],
  }),
  ls('菜包', 80, 185, 5.5, 4.0, 31.0, 'breakfast_street', {
    aliases: ['菜包子', '素菜包', '青菜包'],
  }),
  ls('豆沙包', 80, 250, 6.0, 5.0, 45.0, 'breakfast_street', {
    aliases: ['红豆包', '豆沙馒头'],
  }),
  ls('烧麦', 35, 250, 8.0, 10.0, 30.0, 'breakfast_street', {
    aliases: ['烧卖', '鲜肉烧麦', '糯米烧麦'],
  }),
  ls('蒸饺', 30, 230, 7.0, 6.0, 32.0, 'breakfast_street', {
    aliases: ['蒸水饺', '水晶饺'],
  }),
  ls('锅贴', 40, 240, 7.0, 10.0, 28.0, 'breakfast_street', {
    aliases: ['煎饺', '上海锅贴'],
  }),
  ls('生煎包', 45, 260, 8.0, 12.0, 28.0, 'breakfast_street', {
    aliases: ['生煎', '上海生煎'],
  }),
  ls('小笼包', 30, 220, 7.0, 9.0, 26.0, 'breakfast_street', {
    aliases: ['小笼汤包', '南翔小笼'],
  }),
  ls('油条', 50, 386, 8.0, 22.0, 42.0, 'breakfast_street', {
    aliases: ['油炸鬼', '大油条'],
  }),
  ls('豆浆', 300, 31, 3.0, 1.6, 1.8, 'breakfast_street', {
    aliases: ['甜豆浆', '原味豆浆', '现磨豆浆'],
  }),
  ls('豆腐脑', 300, 15, 1.9, 0.8, 0.5, 'breakfast_street', {
    aliases: ['豆花', '豆腐花', '咸豆花'],
  }),
  ls('粢饭团', 200, 210, 4.0, 6.0, 32.0, 'breakfast_street', {
    aliases: ['糍饭团', '粢饭'],
  }),
  ls('饭团', 150, 210, 5.0, 5.0, 32.0, 'breakfast_street', {
    aliases: ['紫米饭团', '三角饭团'],
  }),
  ls('胡辣汤', 350, 55, 2.5, 2.0, 6.0, 'breakfast_street', {
    aliases: ['河南胡辣汤', '逍遥镇胡辣汤'],
  }),
  ls('羊肉汤', 400, 45, 4.0, 2.0, 3.0, 'breakfast_street', {
    aliases: ['羊杂汤', '羊肉泡馍汤'],
  }),
  ls('牛肉汤', 400, 40, 5.0, 1.5, 3.0, 'breakfast_street', {
    aliases: ['牛肉粉丝汤', '淮南牛肉汤'],
  }),
  ls('馄饨', 250, 170, 6.0, 5.0, 20.0, 'breakfast_street', {
    aliases: ['鲜肉馄饨', '小馄饨'],
  }),
  ls('云吞', 250, 170, 6.0, 5.0, 20.0, 'breakfast_street', {
    aliases: ['鲜虾云吞', '港式云吞'],
  }),
  ls('茶叶蛋', 50, 144, 13.3, 8.8, 2.8, 'breakfast_street', {
    aliases: ['茶鸡蛋', '卤蛋'],
  }),
  ls('小米粥', 300, 46, 1.4, 0.4, 9.0, 'breakfast_street', {
    aliases: ['小米稀饭', '养胃粥'],
  }),
  ls('白粥', 300, 35, 0.8, 0.2, 7.5, 'breakfast_street', {
    aliases: ['大米粥', '白米粥'],
  }),
  ls('皮蛋瘦肉粥', 350, 55, 3.5, 2.0, 6.5, 'breakfast_street', {
    aliases: ['瘦肉粥', '咸粥'],
  }),
  ls('马拉糕', 50, 280, 4.0, 4.0, 58.0, 'breakfast_street', {
    aliases: ['发糕', '红糖马拉糕'],
  }),
  ls('肠粉', 300, 120, 3.0, 2.0, 22.0, 'breakfast_street', {
    aliases: ['广式肠粉', '布拉肠', '蒸肠粉'],
    fiberPer100g: 0.5,
  }),
  ls('驴肉火烧', 150, 250, 12.0, 10.0, 26.0, 'breakfast_street', {
    aliases: ['河间驴肉火烧', '驴肉火烧饼'],
  }),
  ls('刀切馒头', 100, 223, 7.0, 1.1, 47.0, 'breakfast_street', {
    aliases: ['刀切馍', '白切馒头'],
  }),

  // —— 粉面类 ——
  ls('螺蛳粉', 350, 140, 4.0, 5.0, 20.0, 'noodle_rice', {
    aliases: ['螺丝粉', '螺狮粉'],
    fiberPer100g: 1.5,
  }),
  ls('柳州螺蛳粉', 350, 140, 4.0, 5.0, 20.0, 'noodle_rice', {
    aliases: ['柳州粉', '正宗螺蛳粉', '广西粉'],
    fiberPer100g: 1.5,
  }),
  ls('袋装螺蛳粉', 300, 160, 4.5, 6.0, 22.0, 'noodle_rice', {
    aliases: ['方便螺蛳粉', '速食螺蛳粉', '冲泡螺蛳粉'],
    fiberPer100g: 1.2,
    sourceNote: '预包装成品估算，不同品牌差异较大',
  }),
  ls('酸辣粉', 400, 130, 3.5, 4.5, 18.0, 'noodle_rice', {
    aliases: ['重庆酸辣粉', '红薯酸辣粉'],
    fiberPer100g: 1.2,
  }),
  ls('重庆小面', 400, 145, 5.0, 6.0, 18.0, 'noodle_rice', {
    aliases: ['小面', '重庆面'],
    fiberPer100g: 1.0,
  }),
  ls('热干面', 350, 165, 5.5, 6.0, 22.0, 'noodle_rice', {
    aliases: ['武汉热干面', '芝麻热干面'],
    fiberPer100g: 1.0,
  }),
  ls('兰州拉面', 450, 130, 5.0, 4.0, 20.0, 'noodle_rice', {
    aliases: ['兰州牛肉面', '牛肉拉面', '拉面'],
    fiberPer100g: 0.8,
  }),
  ls('牛肉面', 450, 120, 6.0, 4.0, 18.0, 'noodle_rice', {
    aliases: ['红烧牛肉面', '牛肉汤面'],
    fiberPer100g: 0.8,
  }),
  ls('炸酱面', 400, 135, 5.0, 5.0, 19.0, 'noodle_rice', {
    aliases: ['老北京炸酱面', '京式炸酱面'],
    fiberPer100g: 1.0,
  }),
  ls('刀削面', 400, 130, 4.5, 4.0, 20.0, 'noodle_rice', {
    aliases: ['山西刀削面', '削面'],
    fiberPer100g: 0.8,
  }),
  ls('拌面', 350, 140, 4.0, 5.0, 20.0, 'noodle_rice', {
    aliases: ['干拌面', '花生酱拌面'],
    fiberPer100g: 0.9,
  }),
  ls('凉面', 350, 135, 4.0, 4.0, 22.0, 'noodle_rice', {
    aliases: ['四川凉面', '鸡丝凉面', '麻酱凉面'],
    fiberPer100g: 0.9,
  }),
  ls('凉皮', 300, 130, 3.5, 3.0, 24.0, 'noodle_rice', {
    aliases: ['陕西凉皮', '麻酱凉皮', '擀面皮'],
    fiberPer100g: 1.0,
  }),
  ls('米线', 400, 110, 3.0, 3.0, 18.0, 'noodle_rice', {
    aliases: ['云南米线', '白米线', '汤米线'],
    fiberPer100g: 0.6,
  }),
  ls('过桥米线', 500, 115, 4.0, 4.5, 17.0, 'noodle_rice', {
    aliases: ['云南过桥米线', '过桥米'],
    fiberPer100g: 0.8,
  }),
  ls('桂林米粉', 400, 125, 3.5, 4.0, 19.0, 'noodle_rice', {
    aliases: ['桂林米', '卤菜粉', '桂林卤粉', '广西粉'],
    fiberPer100g: 0.7,
  }),
  ls('河粉', 400, 130, 3.0, 3.0, 24.0, 'noodle_rice', {
    aliases: ['沙河粉', '宽河粉', '鲜河粉'],
    fiberPer100g: 0.5,
  }),
  ls('炒河粉', 400, 155, 4.0, 5.5, 22.0, 'noodle_rice', {
    aliases: ['干炒河粉', '牛肉炒河粉', '干炒牛河'],
    fiberPer100g: 0.6,
  }),
  ls('炒米粉', 400, 150, 4.0, 5.0, 21.0, 'noodle_rice', {
    aliases: ['干炒米粉', '广式炒米粉'],
    fiberPer100g: 0.7,
  }),
  ls('炒粉', 400, 148, 3.8, 4.8, 21.0, 'noodle_rice', {
    aliases: ['干炒粉', '肉丝炒粉'],
    fiberPer100g: 0.7,
  }),
  ls('担担面', 400, 150, 5.0, 6.5, 18.0, 'noodle_rice', {
    aliases: ['四川担担面', '成都担担面'],
    fiberPer100g: 1.0,
  }),
  ls('油泼面', 400, 155, 5.0, 7.0, 19.0, 'noodle_rice', {
    aliases: ['陕西油泼面'],
    fiberPer100g: 0.9,
  }),
  ls('臊子面', 400, 140, 5.5, 5.0, 19.0, 'noodle_rice', {
    aliases: ['岐山臊子面', '陕西臊子面'],
    fiberPer100g: 0.8,
  }),
  ls('烩面', 450, 135, 5.0, 4.5, 20.0, 'noodle_rice', {
    aliases: ['河南烩面', '羊肉烩面'],
    fiberPer100g: 0.8,
  }),
  ls('板面', 450, 140, 5.5, 5.0, 19.0, 'noodle_rice', {
    aliases: ['安徽板面', '太和板面'],
    fiberPer100g: 0.8,
  }),
  ls('饸饹面', 400, 130, 4.5, 4.0, 20.0, 'noodle_rice', {
    aliases: ['荞面饸饹', '河捞面'],
    fiberPer100g: 1.2,
  }),
  ls('肥肠粉', 400, 145, 5.0, 6.0, 17.0, 'noodle_rice', {
    aliases: ['成都肥肠粉', '红薯肥肠粉'],
    fiberPer100g: 1.0,
  }),
  ls('花甲粉', 400, 130, 4.5, 4.5, 18.0, 'noodle_rice', {
    aliases: ['锡纸花甲粉', '花甲粉丝'],
    fiberPer100g: 0.8,
  }),
  ls('土豆粉', 400, 125, 3.0, 3.5, 20.0, 'noodle_rice', {
    aliases: ['砂锅土豆粉', '红薯土豆粉'],
    fiberPer100g: 1.0,
  }),
  ls('红薯粉', 400, 120, 2.5, 3.0, 21.0, 'noodle_rice', {
    aliases: ['宽粉', '红薯宽粉'],
    fiberPer100g: 1.2,
  }),
  ls('砂锅米线', 450, 120, 4.0, 4.0, 17.0, 'noodle_rice', {
    aliases: ['过桥砂锅米线', '番茄米线'],
    fiberPer100g: 0.7,
  }),
  ls('沙茶面', 450, 140, 5.5, 5.5, 18.0, 'noodle_rice', {
    aliases: ['厦门沙茶面', '闽南沙茶面'],
    fiberPer100g: 0.8,
  }),
  ls('面线糊', 400, 110, 3.5, 3.0, 16.0, 'noodle_rice', {
    aliases: ['厦门面线糊', '泉州面线糊'],
    fiberPer100g: 0.5,
  }),
  ls('豌杂面', 400, 150, 5.5, 6.0, 18.0, 'noodle_rice', {
    aliases: ['重庆豌杂面', '豌豆杂酱面'],
    fiberPer100g: 1.0,
  }),
  ls('宜宾燃面', 350, 160, 5.0, 7.0, 19.0, 'noodle_rice', {
    aliases: ['燃面', '四川燃面'],
    fiberPer100g: 0.9,
  }),
  ls('葱油拌面', 350, 145, 4.5, 6.5, 19.0, 'noodle_rice', {
    aliases: ['上海葱油拌面', '葱油面'],
    fiberPer100g: 0.8,
  }),
  ls('武汉豆皮', 200, 200, 6.0, 8.0, 26.0, 'noodle_rice', {
    aliases: ['三鲜豆皮', '老通城豆皮'],
    fiberPer100g: 1.0,
  }),
  ls('常德牛肉粉', 450, 125, 6.0, 4.0, 18.0, 'noodle_rice', {
    aliases: ['湖南牛肉粉', '米粉'],
    fiberPer100g: 0.7,
  }),
  ls('衡阳鱼粉', 450, 115, 5.5, 3.5, 17.0, 'noodle_rice', {
    aliases: ['鱼粉', '鱼汤粉'],
    fiberPer100g: 0.6,
  }),
  ls('牛筋面', 400, 135, 5.0, 4.5, 20.0, 'noodle_rice', {
    aliases: ['凉皮牛筋面', '麻酱牛筋面'],
    fiberPer100g: 1.0,
  }),
  ls('浆水面', 400, 110, 3.5, 2.5, 18.0, 'noodle_rice', {
    aliases: ['兰州浆水面', '酸浆面'],
    fiberPer100g: 0.8,
  }),

  // —— 区域粉面 / 地方小吃（扩充） ——
  // 广西
  ls('老友粉', 400, 128, 4.5, 4.5, 18.0, 'noodle_rice', {
    aliases: ['广西老友粉', '广西粉', '酸笋老友粉'],
    fiberPer100g: 0.8,
  }),
  ls('南宁老友粉', 400, 128, 4.5, 4.5, 18.0, 'noodle_rice', {
    aliases: ['南宁粉'],
    fiberPer100g: 0.8,
  }),
  ls('老友面', 400, 132, 4.5, 5.0, 18.5, 'noodle_rice', {
    aliases: ['南宁老友面', '酸笋老友面'],
    fiberPer100g: 0.8,
  }),
  ls('卷筒粉', 400, 118, 3.5, 3.5, 19.0, 'noodle_rice', {
    aliases: ['卷粉', '广西卷筒粉'],
    fiberPer100g: 0.6,
  }),
  ls('滤粉', 400, 115, 3.0, 3.0, 18.5, 'noodle_rice', {
    aliases: ['柳州滤粉', '广西滤粉'],
    fiberPer100g: 0.6,
  }),
  ls('生榨米粉', 400, 122, 3.5, 3.5, 19.0, 'noodle_rice', {
    aliases: ['南宁生榨粉', '生榨粉'],
    fiberPer100g: 0.7,
  }),

  // 湖南
  ls('常德米粉', 450, 122, 5.5, 4.0, 18.0, 'noodle_rice', {
    aliases: ['常德粉', '湖南常德米粉'],
    fiberPer100g: 0.7,
  }),
  ls('长沙米粉', 450, 120, 5.0, 3.5, 18.0, 'noodle_rice', {
    aliases: ['长沙粉', '湖南米粉'],
    fiberPer100g: 0.7,
  }),
  ls('湘西米粉', 450, 118, 4.5, 3.5, 17.5, 'noodle_rice', {
    aliases: ['湘西粉', '吉首米粉'],
    fiberPer100g: 0.7,
  }),
  ls('杀猪粉', 450, 125, 6.5, 5.0, 17.0, 'noodle_rice', {
    aliases: ['湖南杀猪粉', '猪杂粉'],
    fiberPer100g: 0.8,
  }),

  // 江西
  ls('南昌拌粉', 400, 138, 4.0, 5.5, 20.0, 'noodle_rice', {
    aliases: ['南昌粉', '江西拌粉', '拌粉'],
    fiberPer100g: 0.8,
  }),
  ls('瓦罐汤', 350, 48, 3.5, 2.5, 4.0, 'noodle_rice', {
    aliases: ['南昌瓦罐汤', '江西瓦罐汤', '煨汤'],
    fiberPer100g: 0.4,
  }),
  ls('南昌炒粉', 400, 152, 4.0, 5.5, 21.0, 'noodle_rice', {
    aliases: ['江西炒粉'],
    fiberPer100g: 0.7,
  }),

  // 湖北
  ls('三鲜豆皮', 200, 200, 6.0, 8.0, 26.0, 'noodle_rice', {
    aliases: ['武汉三鲜豆皮', '老通城豆皮'],
    fiberPer100g: 1.0,
  }),
  ls('襄阳牛肉面', 450, 125, 6.0, 4.0, 18.0, 'noodle_rice', {
    aliases: ['襄阳面', '湖北牛肉面'],
    fiberPer100g: 0.8,
  }),
  ls('襄阳牛杂面', 450, 130, 6.5, 5.0, 17.5, 'noodle_rice', {
    aliases: ['襄阳牛杂', '牛杂面'],
    fiberPer100g: 0.8,
  }),

  // 四川 / 重庆
  ls('甜水面', 350, 168, 5.0, 7.5, 19.0, 'noodle_rice', {
    aliases: ['成都甜水面', '四川甜水面'],
    fiberPer100g: 0.9,
  }),
  ls('铺盖面', 450, 152, 5.5, 6.0, 18.5, 'noodle_rice', {
    aliases: ['重庆铺盖面', '四川铺盖面'],
    fiberPer100g: 0.9,
  }),

  // 贵州
  ls('贵州肠旺面', 450, 132, 6.0, 5.5, 17.0, 'noodle_rice', {
    aliases: ['肠旺面', '贵阳肠旺面'],
    fiberPer100g: 0.8,
  }),
  ls('遵义羊肉粉', 450, 128, 6.5, 4.5, 17.0, 'noodle_rice', {
    aliases: ['遵义粉', '贵州羊肉粉'],
    fiberPer100g: 0.7,
  }),
  ls('花溪牛肉粉', 450, 125, 6.5, 4.0, 17.5, 'noodle_rice', {
    aliases: ['花溪粉', '贵阳牛肉粉'],
    fiberPer100g: 0.7,
  }),
  ls('酸汤粉', 400, 115, 4.0, 3.5, 17.0, 'noodle_rice', {
    aliases: ['贵州酸汤粉', '凯里酸汤粉'],
    fiberPer100g: 0.7,
  }),

  // 云南
  ls('小锅米线', 450, 118, 4.0, 4.0, 17.0, 'noodle_rice', {
    aliases: ['云南小锅米线', '昆明小锅米线'],
    fiberPer100g: 0.7,
  }),
  ls('豆花米线', 450, 112, 3.5, 3.5, 16.5, 'noodle_rice', {
    aliases: ['云南豆花米线', '豆花米'],
    fiberPer100g: 0.6,
  }),
  ls('凉米线', 350, 105, 3.0, 2.5, 17.0, 'noodle_rice', {
    aliases: ['云南凉米线', '凉拌米线'],
    fiberPer100g: 0.6,
  }),
  ls('饵丝', 400, 115, 3.5, 3.0, 18.0, 'noodle_rice', {
    aliases: ['云南饵丝', '大理饵丝'],
    fiberPer100g: 0.6,
  }),
  ls('饵块', 200, 175, 4.0, 6.0, 24.0, 'noodle_rice', {
    aliases: ['云南饵块', '炒饵块', '大救驾'],
    fiberPer100g: 0.8,
  }),

  // 广东
  ls('云吞面', 450, 125, 5.5, 4.0, 18.0, 'noodle_rice', {
    aliases: ['鲜虾云吞面', '港式云吞面', '竹升面'],
    fiberPer100g: 0.7,
  }),
  ls('艇仔粥', 400, 95, 4.0, 3.0, 12.0, 'noodle_rice', {
    aliases: ['广州艇仔粥', '西关艇仔粥'],
    fiberPer100g: 0.5,
  }),
  ls('猪脚姜', 300, 118, 6.0, 5.5, 10.0, 'noodle_rice', {
    aliases: ['姜醋猪脚', '广式猪脚姜'],
    fiberPer100g: 0.4,
  }),

  // 福建
  ls('福鼎肉片', 350, 95, 8.0, 3.5, 8.0, 'noodle_rice', {
    aliases: ['福鼎肉', '福建福鼎肉片'],
    fiberPer100g: 0.3,
  }),
  ls('锅边糊', 350, 108, 3.5, 3.0, 16.0, 'noodle_rice', {
    aliases: ['福州锅边糊', '鼎边糊'],
    fiberPer100g: 0.5,
  }),
  ls('花生汤', 300, 85, 3.5, 3.5, 10.0, 'noodle_rice', {
    aliases: ['福州花生汤', '闽南花生汤'],
    fiberPer100g: 0.8,
  }),

  // 河南
  ls('水煎包', 45, 255, 7.5, 11.0, 28.0, 'breakfast_street', {
    aliases: ['河南水煎包'],
  }),

  // 陕西
  ls('biangbiang面', 400, 158, 5.0, 7.0, 19.5, 'noodle_rice', {
    aliases: ['biang biang面', '陕西biangbiang面', '裤带面'],
    fiberPer100g: 0.9,
  }),
  ls('羊肉泡馍', 450, 145, 7.0, 5.5, 17.0, 'noodle_rice', {
    aliases: ['西安羊肉泡馍', '陕西泡馍'],
    fiberPer100g: 0.8,
  }),

  // 山东
  ls('杂粮煎饼', 220, 265, 6.5, 10.0, 36.0, 'breakfast_street', {
    aliases: ['山东杂粮煎饼', '煎饼卷'],
  }),
  ls('把子肉', 200, 245, 12.0, 18.0, 6.0, 'takeout_rice', {
    aliases: ['济南把子肉', '山东把子肉'],
  }),
  ls('单县羊汤', 400, 42, 4.5, 2.0, 3.0, 'breakfast_street', {
    aliases: ['单县羊肉汤', '山东羊汤'],
  }),

  // 江苏 / 浙江 / 上海
  ls('鸭血粉丝汤', 450, 68, 5.0, 3.5, 6.0, 'noodle_rice', {
    aliases: ['南京鸭血粉丝汤', '鸭血粉丝'],
    fiberPer100g: 0.5,
  }),
  ls('片儿川', 400, 142, 5.5, 5.5, 18.0, 'noodle_rice', {
    aliases: ['杭州片儿川', '片儿川面'],
    fiberPer100g: 0.8,
  }),
  ls('拌川', 400, 145, 5.0, 5.5, 19.0, 'noodle_rice', {
    aliases: ['杭州拌川', '拌川面'],
    fiberPer100g: 0.8,
  }),
  ls('蟹黄面', 400, 168, 6.5, 8.0, 17.0, 'noodle_rice', {
    aliases: ['上海蟹黄面', '蟹粉面'],
    fiberPer100g: 0.6,
  }),

  // 东北
  ls('冷面', 450, 110, 4.0, 3.0, 17.0, 'noodle_rice', {
    aliases: ['朝鲜冷面', '东北冷面', '延吉冷面'],
    fiberPer100g: 0.7,
  }),
  ls('锅包肉', 250, 220, 12.0, 14.0, 18.0, 'fried_snack', {
    aliases: ['东北锅包肉', '老式锅包肉'],
  }),
  ls('饭包', 350, 190, 6.0, 8.0, 24.0, 'takeout_rice', {
    aliases: ['东北饭包', '菜包饭'],
  }),

  // —— 外卖快餐 ——
  ls('黄焖鸡米饭', 500, 150, 8.0, 6.0, 20.0, 'takeout_rice', {
    aliases: ['黄焖鸡', '杨铭宇黄焖鸡米饭'],
  }),
  ls('猪脚饭', 550, 210, 10.0, 12.0, 22.0, 'takeout_rice', {
    aliases: ['猪肘饭', '隆江猪脚饭套餐'],
  }),
  ls('隆江猪脚饭', 550, 210, 10.0, 12.0, 22.0, 'takeout_rice', {
    aliases: ['隆江猪脚', '潮汕猪脚饭'],
  }),
  ls('卤肉饭', 400, 195, 8.0, 10.0, 24.0, 'takeout_rice', {
    aliases: ['台湾卤肉饭', '卤肉盖饭'],
  }),
  ls('煲仔饭', 400, 185, 7.0, 8.0, 24.0, 'takeout_rice', {
    aliases: ['腊味煲仔饭', '排骨煲仔饭'],
  }),
  ls('鸡排饭', 450, 200, 9.0, 10.0, 24.0, 'takeout_rice', {
    aliases: ['香酥鸡排饭', '炸鸡排饭'],
  }),
  ls('烧鸭饭', 450, 175, 9.0, 8.0, 22.0, 'takeout_rice', {
    aliases: ['广式烧鸭饭', '烧鸭腿饭'],
  }),
  ls('烧鹅饭', 450, 190, 9.5, 10.0, 21.0, 'takeout_rice', {
    aliases: ['广式烧鹅饭', '烧鹅腿饭'],
  }),
  ls('叉烧饭', 450, 180, 8.5, 8.5, 23.0, 'takeout_rice', {
    aliases: ['蜜汁叉烧饭', '叉烧盖饭'],
  }),
  ls('咖喱饭', 450, 165, 7.0, 7.0, 23.0, 'takeout_rice', {
    aliases: ['咖喱鸡饭', '咖喱牛肉饭', '日式咖喱饭'],
  }),
  ls('盖浇饭', 400, 190, 7.5, 9.0, 23.0, 'takeout_rice', {
    aliases: ['盖饭', '快餐盖浇饭'],
  }),
  ls('米村拌饭', 450, 155, 7.0, 6.0, 22.0, 'takeout_rice', {
    aliases: ['石锅拌饭套餐', '米村石锅拌饭'],
  }),
  ls('沙县拌面', 350, 145, 5.0, 5.5, 20.0, 'takeout_rice', {
    aliases: ['沙县花生酱拌面', '沙县小吃拌面'],
    fiberPer100g: 0.8,
  }),
  ls('沙县扁肉', 250, 120, 6.0, 4.0, 14.0, 'takeout_rice', {
    aliases: ['沙县馄饨', '扁食'],
  }),
  ls('石锅拌饭', 450, 160, 7.5, 6.5, 22.0, 'takeout_rice', {
    aliases: ['韩式石锅拌饭', '石锅饭'],
  }),
  ls('烤肉饭', 450, 185, 9.0, 9.0, 22.0, 'takeout_rice', {
    aliases: ['韩式烤肉饭', '炭烤烤肉饭'],
  }),
  ls('肥牛饭', 450, 200, 8.5, 11.0, 22.0, 'takeout_rice', {
    aliases: ['肥牛盖饭', '日式肥牛饭'],
  }),
  ls('牛腩饭', 450, 185, 9.0, 9.0, 21.0, 'takeout_rice', {
    aliases: ['红烧牛腩饭', '牛腩盖饭'],
  }),
  ls('排骨饭', 450, 190, 8.5, 9.5, 22.0, 'takeout_rice', {
    aliases: ['红烧排骨饭', '排骨盖饭'],
  }),
  ls('鸡腿饭', 450, 175, 9.0, 7.5, 22.0, 'takeout_rice', {
    aliases: ['照烧鸡腿饭', '卤鸡腿饭'],
  }),
  ls('烤鸭饭', 450, 185, 9.0, 9.0, 21.0, 'takeout_rice', {
    aliases: ['北京烤鸭饭', '片皮鸭饭'],
  }),
  ls('鳗鱼饭', 400, 195, 8.0, 8.0, 24.0, 'takeout_rice', {
    aliases: ['蒲烧鳗鱼饭', '日式鳗鱼饭'],
  }),
  ls('双拼饭', 450, 180, 8.5, 8.5, 22.0, 'takeout_rice', {
    aliases: ['烧腊双拼饭', '叉烧烧鸭双拼'],
  }),
  ls('麻辣拌饭', 450, 175, 7.5, 8.0, 22.0, 'takeout_rice', {
    aliases: ['麻辣拌盖饭'],
  }),
  ls('蛋炒饭', 350, 170, 5.0, 6.0, 26.0, 'takeout_rice', {
    aliases: ['扬州蛋炒饭', '鸡蛋炒饭'],
  }),
  ls('扬州炒饭', 400, 175, 6.0, 7.0, 25.0, 'takeout_rice', {
    aliases: ['什锦炒饭', '扬州什锦炒饭'],
  }),
  ls('紫菜包饭', 200, 165, 5.5, 5.0, 26.0, 'takeout_rice', {
    aliases: ['韩式紫菜包饭', '饭卷'],
  }),

  // —— 麻辣类 ——
  ls('麻辣烫', 500, 120, 5.0, 5.0, 12.0, 'mala_hotpot', {
    aliases: ['关东煮麻辣烫', '张亮麻辣烫', '杨国福麻辣烫'],
    isComposite: true,
    sourceNote: '组合型食物，实际取决于食材和汤底',
  }),
  ls('麻辣香锅', 500, 180, 6.0, 12.0, 14.0, 'mala_hotpot', {
    aliases: ['香锅', '麻辣干锅'],
    isComposite: true,
    sourceNote: '高油组合型食物，实际取决于食材和油量',
  }),
  ls('冒菜', 500, 130, 5.5, 7.0, 12.0, 'mala_hotpot', {
    aliases: ['成都冒菜', '冒菜套餐'],
    isComposite: true,
    sourceNote: '组合型食物，实际取决于食材和汤底',
  }),
  ls('串串香', 500, 140, 6.0, 8.0, 12.0, 'mala_hotpot', {
    aliases: ['冷锅串串香', '玉林串串香'],
    isComposite: true,
    sourceNote: '组合型食物，实际取决于食材和蘸料',
  }),
  ls('钵钵鸡', 400, 135, 7.0, 7.5, 10.0, 'mala_hotpot', {
    aliases: ['乐山钵钵鸡', '冷吃钵钵鸡'],
    isComposite: true,
    sourceNote: '组合型食物，实际取决于食材和红油用量',
  }),
  ls('冷锅串串', 500, 130, 6.0, 7.0, 11.0, 'mala_hotpot', {
    aliases: ['冷串串', '冷锅钵钵串串'],
    isComposite: true,
    sourceNote: '组合型食物，实际取决于食材和蘸料',
  }),
  ls('火锅', 600, 150, 6.0, 9.0, 10.0, 'mala_hotpot', {
    aliases: ['涮火锅', '吃火锅', '火锅套餐'],
    isComposite: true,
    sourceNote: '组合型食物，实际取决于锅底、蘸料和涮品',
  }),
  ls('麻辣拌', 450, 145, 5.5, 8.0, 13.0, 'mala_hotpot', {
    aliases: ['东北麻辣拌', '拌麻辣烫'],
    isComposite: true,
    sourceNote: '组合型食物，实际取决于食材和拌料',
  }),
  ls('毛血旺', 500, 160, 7.0, 10.0, 10.0, 'mala_hotpot', {
    aliases: ['重庆毛血旺'],
    isComposite: true,
  }),
  ls('水煮鱼', 500, 155, 8.0, 9.0, 8.0, 'mala_hotpot', {
    aliases: ['水煮鱼片', '麻辣水煮鱼'],
    isComposite: true,
  }),
  ls('干锅', 500, 175, 7.0, 11.0, 12.0, 'mala_hotpot', {
    aliases: ['干锅牛蛙', '干锅虾', '干锅排骨'],
    isComposite: true,
    sourceNote: '高油组合型食物，实际取决于食材和油量',
  }),
  ls('牛油火锅', 600, 170, 6.5, 11.0, 9.0, 'mala_hotpot', {
    aliases: ['重庆牛油火锅', '红油火锅'],
    isComposite: true,
  }),
  ls('清汤火锅', 600, 120, 6.0, 5.0, 10.0, 'mala_hotpot', {
    aliases: ['菌汤火锅', '番茄火锅'],
    isComposite: true,
  }),

  // —— 烧烤类 ——
  ls('羊肉串', 80, 250, 18.0, 18.0, 2.0, 'bbq_skewer', {
    aliases: ['烤羊肉串', '新疆羊肉串'],
  }),
  ls('牛肉串', 80, 240, 19.0, 16.0, 2.0, 'bbq_skewer', {
    aliases: ['烤牛肉串', '铁板牛肉串'],
  }),
  ls('烤鸡翅', 100, 220, 16.0, 14.0, 3.0, 'bbq_skewer', {
    aliases: ['烧烤鸡翅', '蜜汁烤鸡翅', '奥尔良烤翅'],
  }),
  ls('烤鸡腿', 150, 210, 17.0, 13.0, 2.5, 'bbq_skewer', {
    aliases: ['烧烤鸡腿', '烤鸡大腿'],
  }),
  ls('烤五花肉', 80, 320, 12.0, 28.0, 2.0, 'bbq_skewer', {
    aliases: ['烤五花', '炭烤五花肉'],
  }),
  ls('烤肠', 60, 280, 10.0, 22.0, 8.0, 'bbq_skewer', {
    aliases: ['烤火腿肠', '台湾烤肠', '脆皮烤肠'],
  }),
  ls('烤面筋', 80, 180, 8.0, 8.0, 18.0, 'bbq_skewer', {
    aliases: ['烤鱼豆腐', '烤面筋串'],
  }),
  ls('烤茄子', 200, 90, 2.0, 5.0, 10.0, 'bbq_skewer', {
    aliases: ['蒜蓉烤茄子', '烧烤茄子'],
    fiberPer100g: 2.5,
  }),
  ls('烤韭菜', 80, 80, 3.0, 4.0, 8.0, 'bbq_skewer', {
    aliases: ['烧烤韭菜', '铁板韭菜'],
    fiberPer100g: 2.0,
  }),
  ls('烤玉米', 200, 130, 3.5, 3.5, 22.0, 'bbq_skewer', {
    aliases: ['炭烤玉米', '铁板玉米'],
    fiberPer100g: 2.5,
  }),
  ls('烤冷面', 300, 175, 5.0, 6.0, 26.0, 'bbq_skewer', {
    aliases: ['铁板烤冷面', '东北烤冷面'],
    fiberPer100g: 1.0,
  }),
  ls('铁板鱿鱼', 200, 150, 14.0, 6.0, 8.0, 'bbq_skewer', {
    aliases: ['铁板鱿鱼须', '烤鱿鱼'],
  }),
  ls('烧烤', 400, 200, 12.0, 14.0, 8.0, 'bbq_skewer', {
    aliases: ['烧烤摊', '炭火烧烤', '夜市烧烤'],
    isComposite: true,
    sourceNote: '组合型食物，实际取决于肉类、蔬菜和蘸料',
  }),
  ls('烤生蚝', 150, 120, 10.0, 5.0, 6.0, 'bbq_skewer', {
    aliases: ['蒜蓉烤生蚝', '炭烤生蚝'],
  }),
  ls('烤扇贝', 120, 110, 9.0, 4.5, 6.0, 'bbq_skewer', {
    aliases: ['蒜蓉粉丝扇贝', '炭烤扇贝'],
  }),
  ls('烤羊排', 200, 260, 16.0, 20.0, 2.0, 'bbq_skewer', {
    aliases: ['炭烤羊排', '烤羊小排'],
  }),
  ls('烤鸡爪', 80, 230, 15.0, 16.0, 3.0, 'bbq_skewer', {
    aliases: ['烧烤鸡爪', '卤烤鸡爪'],
  }),
  ls('烤猪蹄', 150, 250, 14.0, 18.0, 3.0, 'bbq_skewer', {
    aliases: ['炭烤猪蹄', '烤猪手'],
  }),
  ls('烤鱼', 600, 160, 10.0, 9.0, 8.0, 'bbq_skewer', {
    aliases: ['万州烤鱼', '纸上烤鱼', '炭烤烤鱼'],
    isComposite: true,
    sourceNote: '组合型食物，实际取决于鱼类、配菜和油量',
  }),
  ls('烤腰子', 80, 180, 14.0, 12.0, 2.0, 'bbq_skewer', {
    aliases: ['烤羊腰', '铁板腰子'],
  }),
  ls('烤馒头片', 60, 280, 6.0, 8.0, 48.0, 'bbq_skewer', {
    aliases: ['烤馒头', '铁板馒头'],
  }),
  ls('烤土豆片', 100, 140, 2.5, 6.0, 18.0, 'bbq_skewer', {
    aliases: ['烤土豆', '铁板土豆片'],
    fiberPer100g: 2.0,
  }),
  ls('烤藕片', 80, 120, 2.0, 5.0, 16.0, 'bbq_skewer', {
    aliases: ['烤莲藕', '铁板藕片'],
    fiberPer100g: 2.5,
  }),
  ls('烤金针菇', 100, 90, 3.5, 5.0, 8.0, 'bbq_skewer', {
    aliases: ['锡纸金针菇', '铁板金针菇'],
    fiberPer100g: 2.5,
  }),
  ls('烤豆腐', 150, 130, 8.0, 7.0, 6.0, 'bbq_skewer', {
    aliases: ['炭烤豆腐', '铁板烤豆腐'],
  }),
  ls('烤苕皮', 120, 190, 3.0, 8.0, 26.0, 'bbq_skewer', {
    aliases: ['重庆烤苕皮', '苕皮卷'],
    fiberPer100g: 2.0,
  }),

  // —— 炸物类 ——
  ls('炸鸡', 200, 280, 18.0, 18.0, 12.0, 'fried_snack', {
    aliases: ['韩式炸鸡', '美式炸鸡', '炸鸡块'],
  }),
  ls('鸡米花', 100, 290, 14.0, 17.0, 18.0, 'fried_snack', {
    aliases: ['爆米花鸡', '炸鸡米花'],
  }),
  ls('盐酥鸡', 150, 270, 16.0, 16.0, 14.0, 'fried_snack', {
    aliases: ['台湾盐酥鸡', '椒盐鸡'],
  }),
  ls('薯条', 100, 310, 3.5, 15.0, 38.0, 'fried_snack', {
    aliases: ['炸薯条', '粗薯条', '细薯条'],
    fiberPer100g: 3.0,
  }),
  ls('炸鸡排', 180, 260, 15.0, 15.0, 16.0, 'fried_snack', {
    aliases: ['香酥鸡排', '大鸡排', '正新鸡排'],
  }),
  ls('炸鸡柳', 120, 250, 16.0, 14.0, 15.0, 'fried_snack', {
    aliases: ['鸡柳', '无骨鸡柳'],
  }),
  ls('炸年糕', 100, 240, 3.0, 8.0, 40.0, 'fried_snack', {
    aliases: ['脆皮年糕', '韩式炸年糕'],
  }),
  ls('炸串', 200, 220, 8.0, 12.0, 18.0, 'fried_snack', {
    aliases: ['炸物拼盘', '炸串套餐'],
    isComposite: true,
  }),
  ls('炸蘑菇', 100, 180, 4.0, 10.0, 16.0, 'fried_snack', {
    aliases: ['干炸蘑菇', '椒盐蘑菇'],
    fiberPer100g: 2.5,
  }),
  ls('炸臭豆腐', 150, 200, 8.0, 12.0, 12.0, 'fried_snack', {
    aliases: ['油炸臭豆腐', '长沙臭豆腐'],
  }),
  ls('炸鸡翅', 120, 260, 17.0, 16.0, 8.0, 'fried_snack', {
    aliases: ['香酥鸡翅', '炸翅根'],
  }),
  ls('炸排骨', 150, 270, 14.0, 17.0, 10.0, 'fried_snack', {
    aliases: ['蒜香排骨', '酥炸排骨'],
  }),
  ls('炸藕盒', 100, 220, 5.0, 12.0, 24.0, 'fried_snack', {
    aliases: ['藕夹', '炸藕夹'],
    fiberPer100g: 2.0,
  }),
  ls('炸茄盒', 100, 210, 4.5, 11.0, 24.0, 'fried_snack', {
    aliases: ['茄夹', '炸茄夹'],
    fiberPer100g: 2.0,
  }),
  ls('轰炸大鱿鱼', 200, 200, 14.0, 10.0, 10.0, 'fried_snack', {
    aliases: ['炸鱿鱼', '铁板轰炸鱿鱼'],
  }),
  ls('甘梅地瓜', 150, 180, 2.0, 6.0, 30.0, 'fried_snack', {
    aliases: ['甘薯条', '炸地瓜条'],
    fiberPer100g: 3.0,
  }),
  ls('香酥鸡', 180, 265, 16.0, 15.5, 14.0, 'fried_snack', {
    aliases: ['香酥炸鸡', '台式盐酥鸡套餐'],
  }),
  ls('炸肉丸', 120, 240, 12.0, 14.0, 14.0, 'fried_snack', {
    aliases: ['炸丸子', '酥肉'],
  }),
  ls('锅巴土豆', 150, 190, 3.0, 8.0, 26.0, 'fried_snack', {
    aliases: ['狼牙土豆', '铁板土豆'],
    fiberPer100g: 2.5,
  }),
  ls('韩式炸鸡', 250, 275, 17.0, 17.0, 14.0, 'fried_snack', {
    aliases: ['韩国炸鸡', '甜辣炸鸡'],
  }),

  // —— 夜宵小吃 ——
  ls('小龙虾', 500, 130, 14.0, 5.0, 4.0, 'late_night', {
    aliases: ['麻辣小龙虾', '蒜蓉小龙虾', '十三香小龙虾'],
  }),
  ls('炒面', 400, 160, 4.5, 6.0, 24.0, 'late_night', {
    aliases: ['夜市炒面', '鸡蛋炒面', '肉丝炒面'],
    fiberPer100g: 0.8,
  }),
  ls('炒饭', 350, 180, 5.0, 7.0, 26.0, 'late_night', {
    aliases: ['夜市炒饭', '酱油炒饭', '火腿炒饭'],
  }),
  ls('关东煮', 400, 80, 4.0, 2.0, 10.0, 'late_night', {
    aliases: ['便利店关东煮', '罗森关东煮'],
    isComposite: true,
    sourceNote: '组合型食物，实际取决于所选串串种类',
  }),
  ls('臭豆腐', 150, 180, 8.0, 10.0, 12.0, 'late_night', {
    aliases: ['长沙臭豆腐', '黑色经典臭豆腐'],
  }),
  ls('章鱼小丸子', 150, 200, 6.0, 10.0, 20.0, 'late_night', {
    aliases: ['章鱼烧', '大阪章鱼烧'],
  }),
  ls('铁板豆腐', 200, 140, 8.0, 8.0, 8.0, 'late_night', {
    aliases: ['铁板香豆腐', '夜市铁板豆腐'],
  }),
  ls('炒花甲', 300, 120, 8.0, 4.0, 8.0, 'late_night', {
    aliases: ['辣炒花甲', '蒜蓉花甲', '花蛤'],
  }),
  ls('花甲粉丝', 400, 125, 6.0, 4.5, 14.0, 'late_night', {
    aliases: ['锡纸花甲', '花甲粉夜宵'],
    fiberPer100g: 0.8,
  }),
  ls('田螺', 300, 100, 8.0, 3.0, 6.0, 'late_night', {
    aliases: ['炒田螺', '嗦螺', '麻辣田螺'],
  }),
  ls('铁板饭', 450, 175, 8.0, 8.0, 22.0, 'late_night', {
    aliases: ['铁板黑椒饭', '铁板鸡排饭'],
  }),
  ls('烤红薯', 200, 130, 1.5, 0.3, 30.0, 'late_night', {
    aliases: ['烤地瓜', '炭烤红薯'],
    fiberPer100g: 3.0,
  }),
  ls('砂锅粥', 400, 55, 2.5, 1.5, 8.0, 'late_night', {
    aliases: ['潮汕砂锅粥', '虾蟹砂锅粥'],
  }),
  ls('猪杂粥', 400, 60, 4.0, 2.0, 7.0, 'late_night', {
    aliases: ['及第粥', '生滚猪杂粥'],
  }),
  ls('辣炒花蛤', 300, 115, 8.5, 3.5, 7.0, 'late_night', {
    aliases: ['辣炒蛤蜊', '爆炒花蛤'],
  }),
  ls('铁板粉丝', 350, 140, 3.5, 5.0, 20.0, 'late_night', {
    aliases: ['铁板包菜粉丝', '锡纸粉丝'],
    fiberPer100g: 1.0,
  }),
  ls('炒田螺', 300, 105, 8.0, 3.5, 6.0, 'late_night', {
    aliases: ['紫苏炒田螺'],
  }),
  ls('花甲米线', 450, 125, 6.5, 4.0, 16.0, 'late_night', {
    aliases: ['花甲砂锅米线'],
    fiberPer100g: 0.7,
  }),
  ls('锡纸花甲粉', 400, 128, 6.0, 4.5, 15.0, 'late_night', {
    aliases: ['锡纸花甲粉丝'],
    fiberPer100g: 0.8,
  }),
  ls('夜市炒粉', 400, 150, 4.0, 5.0, 21.0, 'late_night', {
    aliases: ['路边炒粉'],
    fiberPer100g: 0.7,
  }),
  ls('铁板鱿鱼饭', 450, 170, 9.0, 7.0, 22.0, 'late_night', {
    aliases: ['鱿鱼铁板饭'],
  }),
  ls('卤味拼盘', 300, 180, 12.0, 12.0, 6.0, 'late_night', {
    aliases: ['卤味夜宵', '鸭脖拼盘'],
    isComposite: true,
  }),
  ls('鸭脖', 100, 220, 14.0, 14.0, 6.0, 'late_night', {
    aliases: ['绝味鸭脖', '周黑鸭鸭脖'],
  }),
  ls('鸭翅', 80, 210, 13.0, 13.0, 5.0, 'late_night', {
    aliases: ['卤鸭翅', '麻辣鸭翅'],
  }),

  // —— 甜品小吃 ——
  ls('冰粉', 250, 70, 0.5, 0.2, 17.0, 'dessert_street', {
    aliases: ['手搓冰粉', '红糖冰粉'],
    sugarPer100g: 12.0,
  }),
  ls('红糖冰粉', 250, 75, 0.5, 0.2, 18.0, 'dessert_street', {
    aliases: ['成都冰粉', '冰粉甜品'],
    sugarPer100g: 14.0,
  }),
  ls('烧仙草', 300, 65, 0.8, 1.0, 14.0, 'dessert_street', {
    aliases: ['仙草冻', '台式烧仙草'],
    sugarPer100g: 10.0,
  }),
  ls('双皮奶', 150, 120, 4.0, 6.0, 12.0, 'dessert_street', {
    aliases: ['广式双皮奶', '顺德双皮奶'],
    sugarPer100g: 10.0,
  }),
  ls('杨枝甘露', 200, 95, 1.2, 2.5, 18.0, 'dessert_street', {
    aliases: ['芒果杨枝甘露', '港式杨枝甘露'],
    sugarPer100g: 15.0,
  }),
  ls('龟苓膏', 200, 45, 0.5, 0.2, 10.0, 'dessert_street', {
    aliases: ['梧州龟苓膏', '草本龟苓膏'],
    sugarPer100g: 6.0,
  }),
  ls('芋圆', 200, 110, 1.5, 1.0, 24.0, 'dessert_street', {
    aliases: ['芋圆甜品', '芋圆烧仙草'],
    sugarPer100g: 12.0,
  }),
  ls('绵绵冰', 250, 130, 2.0, 3.0, 26.0, 'dessert_street', {
    aliases: ['芒果绵绵冰', '雪花冰'],
    sugarPer100g: 20.0,
  }),
  ls('绿豆沙', 300, 80, 2.5, 0.5, 16.0, 'dessert_street', {
    aliases: ['绿豆糖水', '冰镇绿豆沙'],
    sugarPer100g: 12.0,
    fiberPer100g: 2.0,
  }),
  ls('红豆沙', 300, 95, 2.8, 0.5, 20.0, 'dessert_street', {
    aliases: ['红豆糖水', '陈皮红豆沙'],
    sugarPer100g: 14.0,
    fiberPer100g: 2.5,
  }),
  ls('糖水', 300, 85, 1.5, 0.5, 19.0, 'dessert_street', {
    aliases: ['广式糖水', '甜品糖水'],
    sugarPer100g: 15.0,
  }),
  ls('姜撞奶', 150, 110, 4.0, 5.5, 11.0, 'dessert_street', {
    aliases: ['姜汁撞奶', '沙湾姜撞奶'],
    sugarPer100g: 9.0,
  }),
  ls('西米露', 300, 90, 1.0, 1.5, 19.0, 'dessert_street', {
    aliases: ['椰汁西米露', '芒果西米露'],
    sugarPer100g: 14.0,
  }),
  ls('芝麻糊', 250, 120, 3.0, 5.0, 16.0, 'dessert_street', {
    aliases: ['黑芝麻糊', '核桃芝麻糊'],
    sugarPer100g: 10.0,
    fiberPer100g: 3.0,
  }),
  ls('花生糊', 250, 115, 4.0, 5.5, 14.0, 'dessert_street', {
    aliases: ['花生甜品'],
    sugarPer100g: 10.0,
    fiberPer100g: 2.5,
  }),
  ls('豆腐花糖水', 300, 60, 2.0, 1.0, 10.0, 'dessert_street', {
    aliases: ['甜豆花', '豆腐花甜品'],
    sugarPer100g: 8.0,
  }),
  ls('银耳莲子羹', 300, 75, 1.5, 0.3, 17.0, 'dessert_street', {
    aliases: ['银耳羹', '莲子银耳汤'],
    sugarPer100g: 12.0,
    fiberPer100g: 1.5,
  }),
  ls('芒果班戟', 120, 200, 3.0, 10.0, 24.0, 'dessert_street', {
    aliases: ['班戟', '芒果千层班戟'],
    sugarPer100g: 16.0,
  }),
  ls('糖葫芦', 80, 180, 0.2, 0.1, 45.0, 'dessert_street', {
    aliases: ['冰糖葫芦', '山楂糖葫芦'],
    sugarPer100g: 40.0,
  }),
  ls('鸡蛋仔', 120, 280, 6.0, 8.0, 46.0, 'dessert_street', {
    aliases: ['港式鸡蛋仔', '格仔饼'],
    sugarPer100g: 18.0,
  }),
  ls('菠萝油', 80, 380, 5.0, 22.0, 40.0, 'dessert_street', {
    aliases: ['冰火菠萝油', '港式菠萝包'],
    sugarPer100g: 12.0,
  }),
  ls('椰汁糕', 100, 150, 2.0, 6.0, 22.0, 'dessert_street', {
    aliases: ['椰汁西米糕', '椰奶冻'],
    sugarPer100g: 16.0,
  }),
]

/** 供 foodRegistry 索引的 PackagedFoodRecord 视图 */
export const LOCAL_SNACK_PACKAGED_DATABASE = LOCAL_SNACK_DATABASE.map(
  localSnackToPackaged,
)

export function getLocalSnackCount(): number {
  return LOCAL_SNACK_DATABASE.length
}

function normalizeTerm(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, '')
}

/** 按名称或别名精确查找地方小吃 */
export function findLocalSnack(name: string): LocalSnackRecord | undefined {
  const query = normalizeTerm(name)
  if (!query) return undefined

  for (const item of LOCAL_SNACK_DATABASE) {
    if (normalizeTerm(item.name) === query) return item
  }
  for (const item of LOCAL_SNACK_DATABASE) {
    if (item.aliases?.some((alias) => normalizeTerm(alias) === query)) {
      return item
    }
  }
  return undefined
}

/** 判断是否为组合型地方小吃（按名称或别名匹配） */
export function isCompositeLocalSnack(name: string): boolean {
  const record = findLocalSnack(name)
  return record?.isComposite === true
}
