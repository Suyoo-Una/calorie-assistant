import { BRAND_FOOD_DATABASE } from './data/brandFoodDatabase'
import { BREAKFAST_DATABASE } from './data/breakfastDatabase'
import { BEVERAGE_DATABASE } from './data/beverageDatabase'
import { CHINESE_DISH_DATABASE } from './data/dishKnowledgeBase'
import { DESSERT_DATABASE } from './data/dessertDatabase'
import { FRUIT_DATABASE } from './data/fruitDatabase'
import { SNACK_DATABASE } from './data/snackDatabase'
import { LOCAL_SNACK_DATABASE } from './data/localSnackDatabase'
import {
  searchFoodByName,
  type FoodSearchMatch,
} from './searchFoodByName'
import { canSmartSplitFromName } from './utils/inferRecipeFromName'

/** 命中类型（互斥） */
export type CoverageHitType =
  | 'exact'
  | 'knowledge_base'
  | 'prepared_infer'
  | 'smart_split'
  | 'failure'

export type CoverageCategoryId =
  | 'chinese'
  | 'breakfast'
  | 'fruit'
  | 'beverage'
  | 'dessert'
  | 'snack'
  | 'local_snack'
  | 'brand'

export interface CoverageCategoryConfig {
  id: CoverageCategoryId
  label: string
  targetCount: number
}

export interface CoverageSampleResult {
  input: string
  category: CoverageCategoryId
  hitType: CoverageHitType
  source: string | null
  matchedName: string | null
  smartSplitIngredients?: string[]
}

export interface CoverageCategoryReport {
  id: CoverageCategoryId
  label: string
  total: number
  hit: number
  exact: number
  knowledgeBase: number
  preparedInfer: number
  smartSplit: number
  failure: number
  missed: string[]
}

export interface CoverageReport {
  categories: CoverageCategoryReport[]
  totals: {
    total: number
    hit: number
    exact: number
    knowledgeBase: number
    preparedInfer: number
    smartSplit: number
    failure: number
  }
  missedTop100: Array<{
    input: string
    category: CoverageCategoryId
    categoryLabel: string
  }>
  samples: CoverageSampleResult[]
}

export const COVERAGE_CATEGORIES: readonly CoverageCategoryConfig[] = [
  { id: 'chinese', label: '中餐', targetCount: 200 },
  { id: 'breakfast', label: '早餐', targetCount: 100 },
  { id: 'fruit', label: '水果', targetCount: 50 },
  { id: 'beverage', label: '饮品', targetCount: 100 },
  { id: 'dessert', label: '甜品', targetCount: 100 },
  { id: 'local_snack', label: '地方小吃', targetCount: 200 },
  { id: 'snack', label: '零食', targetCount: 100 },
  { id: 'brand', label: '品牌食品', targetCount: 100 },
] as const

const HIT_TYPE_LABELS: Record<CoverageHitType, string> = {
  exact: '精确命中',
  knowledge_base: '知识库命中',
  prepared_infer: '成品推断命中',
  smart_split: '智能拆词命中',
  failure: '失败',
}

/** 数据库条目不足时，用常见名称补足测试集 */
const CURATED_SUPPLEMENTS: Record<CoverageCategoryId, readonly string[]> = {
  chinese: [],
  breakfast: [
    '小笼包',
    '灌汤包',
    '生煎包',
    '锅贴',
    '水饺',
    '云吞',
    '麻团',
    '糖糕',
    '肠粉',
    '热干面',
    '桂林米粉',
    '兰州拉面',
    '重庆小面',
    '胡辣汤',
    '皮蛋瘦肉粥',
    '白粥',
    '小米粥',
    '南瓜粥',
    '八宝粥',
    '粢饭团',
    '三明治',
    '可颂',
    '羊角包',
    '玛芬',
    '松饼',
    '华夫饼',
    '煎蛋',
    '炒蛋',
    '太阳蛋',
    '温泉蛋',
    '荷包蛋',
    '蒸玉米',
    '烤红薯',
    '紫薯',
    '即食麦片',
    '玉米片',
    '葱油饼',
    '梅干菜扣肉饼',
    '驴肉火烧',
    '天津包子',
    '杭州小笼',
    '武汉热干面',
    '西安肉夹馍',
    '广东肠粉',
    '上海生煎',
    '北京焦圈',
    '豆汁',
    '焦圈',
    '糖油饼',
    '烙饼',
    '发面饼',
    '春卷',
    '炸糕',
    '艾窝窝',
    '豌豆黄',
    '驴打滚',
    '萨其马',
    '麻花',
    '馓子',
    '油饼',
    '咸鸭蛋',
    '腐乳',
    '榨菜',
    '酱菜',
    '小笼汤包',
    '蟹黄包',
    '叉烧包',
    '流沙包',
    '奶黄包',
    '豆沙包',
    '莲蓉包',
    '叉烧酥',
    '蛋挞',
    '菠萝包',
    '肠粉王',
    '及第粥',
    '艇仔粥',
    '生滚牛肉粥',
    '鱼片粥',
    '鸡丝粥',
    '青菜粥',
    '红豆粥',
    '黑米粥',
    '燕麦粥',
    '水果燕麦',
    '酸奶杯',
    '奇亚籽布丁',
    '蛋白棒',
    '能量棒',
    '全麦三明治',
    '金枪鱼三明治',
    '火腿三明治',
    '鸡蛋三明治',
    '帕尼尼',
    '卷饼',
    '墨西哥卷饼',
    '饭团',
    '紫米饭团',
    '三角饭团',
  ],
  fruit: [
    '苹果',
    '青苹果',
    '红富士',
    '贡梨',
    '香梨',
    '水蜜桃',
    '油桃',
    '黄桃',
    '李子',
    '杏',
    '枣',
    '冬枣',
    '青枣',
    '石榴',
    '无花果',
    '荔枝',
    '龙眼',
    '桂圆',
    '杨梅',
    '枇杷',
    '桑葚',
    '覆盆子',
    '黑莓',
    '红提',
    '青提',
    '巨峰',
    '阳光玫瑰',
    '凯特芒',
    '水仙芒',
    '木瓜',
    '椰子',
    '甘蔗',
    '莲雾',
    '番石榴',
    '红毛丹',
    '释迦',
    '人参果',
    '灯笼果',
    '金桔',
    '柠檬',
    'lime',
    '血橙',
    '丑橘',
    '沃柑',
    '耙耙柑',
    '砂糖橘',
    '冰糖橙',
    '脐橙',
    '蜜瓜',
    '羊角蜜',
    '博洋九号',
    '麒麟西瓜',
    '黑美人',
    '水果黄瓜',
    '小番茄',
    '圣女果',
    '果切',
    '混合果盘',
  ],
  beverage: [
    '绿茶',
    '红茶',
    '茉莉花茶',
    '普洱茶',
    '铁观音',
    '大红袍',
    '龙井',
    '碧螺春',
    '矿泉水',
    '苏打水',
    '气泡水',
    '鲜榨橙汁',
    '苹果汁',
    '葡萄汁',
    '西瓜汁',
    '酸梅汤',
    '绿豆汤',
    '银耳羹',
    '蜂蜜柚子茶',
    '柠檬水',
    '椰汁',
    '豆奶',
    '杏仁奶',
    '冰美式',
    '冷萃咖啡',
    '馥芮白',
    'Dirty咖啡',
    '焦糖玛奇朵',
    '香草拿铁',
    '榛果拿铁',
    '燕麦拿铁',
    '厚乳拿铁',
    '生酪拿铁',
    '丝绒拿铁',
    '鸳鸯奶茶',
    '丝袜奶茶',
    '港式奶茶',
    '泰式奶茶',
    '烧仙草',
    '双皮奶饮',
    '益力多',
    '养乐多',
    'AD钙奶',
    '旺仔牛奶',
    '维他奶',
    '豆本豆',
    '六个核桃',
    '红牛',
    '东鹏特饮',
    '佳得乐',
    '宝矿力',
    '北冰洋',
    '健力宝',
    '王老吉',
    '加多宝',
    '冰红茶',
    '冰绿茶',
    '小茗同学',
    '茶π',
    '三得利乌龙茶',
    '统一阿萨姆',
    '香飘飘',
    '优乐美',
    '立顿红茶',
    '立顿绿茶',
    '巴黎水',
    '依云',
    '屈臣氏苏打',
    '北冰洋汽水',
    '北冰洋桔汁',
    '汉斯小木屋',
    '大窑嘉宾',
    '崂山可乐',
    '非常可乐',
    '七喜',
    '美年达',
    '醒目',
    '激浪',
    '魔爪',
    '燃力士',
    '体质能量',
    '尖叫',
    '农夫山泉',
    '怡宝',
    '百岁山',
    '景田',
    '冰滴咖啡',
    '手冲咖啡',
    '挂耳咖啡',
    '胶囊咖啡',
    '浓缩咖啡',
    '康宝蓝',
    '阿芙佳朵',
    '热巧克力',
    '抹茶拿铁',
    '焙茶拿铁',
    '黑糖珍珠鲜奶',
    '芋圆鲜奶',
    '仙草冻奶茶',
    '满杯红柚',
    '霸气葡萄',
    '多肉葡萄',
    '芝芝莓莓',
    '芝芝桃桃',
    '满杯橙意',
    '霸气芝士草莓',
    '霸气橙子',
    '满杯西柚',
    '满杯金菠萝',
  ],
  dessert: [
    '芝士蛋糕',
    '纽约芝士',
    '轻乳酪',
    '慕斯蛋糕',
    '巧克力慕斯',
    '布朗尼',
    '马卡龙',
    '泡芙',
    '闪电泡芙',
    '葡式蛋挞',
    '港式蛋挞',
    '舒芙蕾',
    '铜锣烧',
    '大福',
    '雪媚娘',
    '绿豆糕',
    '红豆糕',
    '桂花糕',
    '马拉糕',
    '发糕',
    '姜撞奶',
    '芝麻糊',
    '花生汤',
    '酒酿圆子',
    '汤圆',
    '元宵',
    '冰粉',
    '凉虾',
    '仙草冻',
    '龟苓膏',
    '双皮奶',
    '椰汁西米露',
    '芒果西米露',
    '红豆沙',
    '绿豆沙',
    '莲子羹',
    '银耳莲子羹',
    '冰糖雪梨',
    '炖蛋',
    '蒸蛋羹',
    '焦糖布丁',
    '奶冻',
    '果冻',
    '慕斯杯',
    '提拉米苏杯',
    '歌剧院蛋糕',
    '黑森林',
    '红丝绒',
    '戚风蛋糕',
    '海绵蛋糕',
    '磅蛋糕',
    '瑞士卷',
    '蛋糕卷',
    '杯子蛋糕',
    '纸杯蛋糕',
    '甜甜圈',
    '可丽饼',
    '华夫饼甜品',
    '班戟',
    '松饼塔',
    '圣代',
    '香蕉船',
    '奶昔',
    '巧克力熔岩',
    '熔岩蛋糕',
    '曲奇',
    '黄油曲奇',
    '消化饼干',
    '威化',
    '蛋卷',
    '沙琪玛',
    '萨其马',
    '凤梨酥',
    '太阳饼',
    '老婆饼',
    '老公饼',
    '蛋黄酥',
    '鲜花饼',
    '枣泥酥',
    '拿破仑',
    '蝴蝶酥',
    '可颂甜品',
    '脏脏包',
    '菠萝油',
    '港式西多士',
    '漏奶华',
    '杨枝甘露甜品',
    '芒果班戟',
    '榴莲千层',
    '芒果千层',
    '抹茶千层',
    '盒子蛋糕',
    '半熟芝士',
    '半熟塔',
    '巴斯克',
    '巴斯克芝士',
    '舒芙蕾松饼',
    '舒芙蕾蛋糕',
    '豆花甜品',
    '红糖冰粉',
    '手打麻薯',
    '麻薯球',
    '青团',
    '艾青团',
    '月饼',
    '冰皮月饼',
    '流心月饼',
    '五仁月饼',
    '莲蓉月饼',
    '蛋黄月饼',
    '雪糕',
    '冰淇淋',
    '甜筒',
    '冰棍',
    '冰棒',
  ],
  local_snack: [
    '螺蛳粉',
    '麻辣烫',
    '麻辣香锅',
    '黄焖鸡米饭',
    '鸡蛋灌饼',
    '手抓饼',
    '烤冷面',
    '炸鸡排',
    '冰粉',
    '杨枝甘露',
  ],
  snack: [
    '虾条',
    '爆米花',
    '海苔',
    '浪味仙',
    '咪咪',
    '奥利奥',
    '趣多多',
    '威化饼干',
    '巧克力棒',
    '软糖',
    'QQ糖',
    '瓜子',
    '花生',
    '腰果',
    '开心果',
    '碧根果',
    '夏威夷果',
    '巴旦木',
    '松子',
    '榛子',
    '猪肉脯',
    '牛肉粒',
    '鸭脖',
    '凤爪',
    '辣条',
    '魔芋爽',
    '亲嘴烧',
    '卫龙',
    '甘源',
    '蟹黄蚕豆',
    '兰花豆',
    '怪味胡豆',
    '锅巴',
    '小米锅巴',
    '虾片',
    '玉米片',
    '多力多滋',
    '品客',
    '乐事',
    '上好佳',
    '可比克',
    '呀土豆',
    '好丽友',
    '派派乐',
    '蛋黄派',
    '巧克力派',
    '士力架',
    '德芙',
    '费列罗',
    '健达',
    '奇巧',
    'M豆',
    '彩虹糖',
    '阿尔卑斯',
    '大白兔',
    '奶糖',
    '徐福记',
    '旺旺仙贝',
    '旺旺雪饼',
    '米饼',
    '仙贝',
    '雪饼',
    '沙琪玛',
    '小浣熊',
    '小当家',
    '干脆面',
    '掌心脆',
    '火鸡面',
    '辛拉面',
    '合味道',
    '公仔面',
    '百力滋',
    '百奇',
    '格力高',
    '夹心饼干',
    '苏打饼干',
    '梳打饼干',
    '蛋卷',
    '凤凰卷',
    '凤梨酥',
    '麻薯零食',
    '山楂片',
    '山楂条',
    '果丹皮',
    '话梅',
    '九制陈皮',
    '牛肉丝',
    '灯影牛肉',
    '鱿鱼丝',
    '烤鱼片',
    '鳕鱼肠',
    '鱼豆腐',
    '蟹棒',
    '午餐肉',
    '火腿肠',
    '玉米肠',
    '肉枣',
    '豆干',
    '素肉',
    '手撕素肉',
    '香菇脆',
    '冻干水果',
    '冻干草莓',
    '每日黑巧',
    '蛋白棒',
    '能量棒',
    '谷物棒',
    '压缩饼干',
    '士力架迷你',
    '坚果礼盒',
    '混合果干',
    '葡萄干',
    '蔓越莓干',
    '芒果干',
    '香蕉片',
    '果蔬脆',
  ],
  brand: [
    '麦辣鸡腿堡',
    '板烧鸡腿堡',
    '双层吉士汉堡',
    '麦旋风',
    '麦乐鸡',
    '麦辣鸡翅',
    '上校鸡块',
    '葡式蛋挞',
    '奥尔良烤翅',
    '新奥尔良烤堡',
    '香辣鸡腿堡',
    '劲脆鸡腿堡',
    '全家桶',
    '鸡米花',
    '薯条',
    '土豆泥',
    '玉米沙拉',
    '蛋挞',
    '红豆派',
    '苹果派',
    '香骨鸡',
    '黄金鸡块',
    '塔可',
    '墨西哥鸡肉卷',
    '超级至尊披萨',
    '夏威夷披萨',
    '榴莲披萨',
    '意式肉酱面',
    '牛排',
    '鸡翅桶',
    '喜茶多肉葡萄',
    '喜茶满杯红柚',
    '喜茶芝芝莓莓',
    '喜茶芝芝桃桃',
    '奈雪霸气芝士草莓',
    '奈雪霸气橙子',
    '奈雪软欧包',
    '星巴克馥芮白',
    '星巴克焦糖玛奇朵',
    '星巴克摩卡',
    '星巴克星冰乐',
    '星巴克可颂',
    '瑞幸橙C美式',
    '瑞幸生椰拿铁',
    '瑞幸丝绒拿铁',
    '瑞幸陨石拿铁',
    'Manner拿铁',
    'Manner美式',
    '库迪生椰拿铁',
    '库迪美式',
    'Costa拿铁',
    'Tims天好咖啡',
    '蜜雪冰城柠檬水',
    '蜜雪冰城珍珠奶茶',
    '蜜雪冰城圣代',
    '古茗超A芝士葡萄',
    '古茗杨枝甘露',
    '茶百道杨枝甘露',
    '茶百道豆乳玉麒麟',
    'CoCo都可奶茶三兄弟',
    'CoCo都可珍珠奶茶',
    '一点点波霸奶茶',
    '一点点四季春',
    '书亦烧仙草',
    '益禾堂烤奶',
    '沪上阿姨血糯米',
    '乐乐茶脏脏包',
    '乐乐茶手打柠檬',
    '霸王茶姬伯牙绝弦',
    '霸王茶姬花田乌龙',
    '七分甜杨枝甘露',
    '鲜芋仙芋圆',
    '海底捞小料',
    '海底捞番茄锅',
    '呷哺呷哺套餐',
    '西贝莜面村',
    '西贝儿童餐',
    '老乡鸡鸡汤',
    '老乡鸡米饭',
    '真功夫蒸蛋',
    '真功夫鸡腿饭',
    '吉野家牛肉饭',
    '食其家牛丼',
    '松屋牛肉饭',
    '和府捞面',
    '兰州拉面连锁',
    '沙县小吃拌面',
    '沙县小吃蒸饺',
    '黄焖鸡米饭',
    '杨铭宇黄焖鸡',
    '张亮麻辣烫',
    '杨国福麻辣烫',
    '绝味鸭脖',
    '周黑鸭',
    '煌上煌',
    '紫燕百味鸡',
    '鲍师傅肉松小贝',
    '泸溪河桃酥',
    '墨茉点心局',
    '虎头局渣打饼',
    '好利来半熟芝士',
    '好利来生日蛋糕',
    '元祖蛋糕',
    '85度C拿破仑',
    '巴黎贝甜',
    '面包新语',
  ],
}

function uniqueFill(names: readonly string[], count: number): string[] {
  const seen = new Set<string>()
  const result: string[] = []
  for (const raw of names) {
    const name = raw.trim()
    if (!name || seen.has(name)) continue
    seen.add(name)
    result.push(name)
    if (result.length >= count) break
  }
  return result
}

function expandDbNames(
  items: readonly { name: string; aliases?: string[] }[],
): string[] {
  const names: string[] = []
  for (const item of items) {
    names.push(item.name)
    if (item.aliases) names.push(...item.aliases)
  }
  return names
}

function expandDishNames(
  items: readonly { dishName: string; aliases?: string[] }[],
): string[] {
  const names: string[] = []
  for (const item of items) {
    names.push(item.dishName)
    if (item.aliases) names.push(...item.aliases)
  }
  return names
}

/** 从知识库均匀抽样 */
function sampleChineseDishes(count: number): string[] {
  const pool = expandDishNames(CHINESE_DISH_DATABASE)
  if (pool.length <= count) return uniqueFill(pool, count)

  const step = pool.length / count
  const picked: string[] = []
  for (let i = 0; i < count; i++) {
    picked.push(pool[Math.floor(i * step)]!)
  }
  return uniqueFill(picked, count)
}

function buildCategorySamples(
  category: CoverageCategoryConfig,
): string[] {
  let pool: string[] = []

  switch (category.id) {
    case 'chinese':
      return sampleChineseDishes(category.targetCount)
    case 'breakfast':
      pool = expandDbNames(BREAKFAST_DATABASE)
      break
    case 'fruit':
      pool = expandDbNames(FRUIT_DATABASE)
      break
    case 'beverage':
      pool = expandDbNames(BEVERAGE_DATABASE)
      break
    case 'dessert':
      pool = expandDbNames(DESSERT_DATABASE)
      break
    case 'local_snack':
      pool = expandDbNames(LOCAL_SNACK_DATABASE)
      break
    case 'snack':
      pool = expandDbNames(SNACK_DATABASE)
      break
    case 'brand':
      pool = expandDbNames(BRAND_FOOD_DATABASE)
      break
  }

  return uniqueFill(
    [...pool, ...CURATED_SUPPLEMENTS[category.id]],
    category.targetCount,
  )
}

export function buildCoverageTestSets(): Record<
  CoverageCategoryId,
  string[]
> {
  const sets = {} as Record<CoverageCategoryId, string[]>
  for (const category of COVERAGE_CATEGORIES) {
    sets[category.id] = buildCategorySamples(category)
  }
  return sets
}

export function classifySearchMatch(
  match: FoodSearchMatch,
): CoverageHitType {
  if (
    match.matchType === 'exact_name' ||
    match.matchType === 'exact_alias'
  ) {
    return 'exact'
  }
  if (match.source === 'prepared_food_inferred') {
    return 'prepared_infer'
  }
  if (
    match.source === 'dish_knowledge' ||
    match.source === 'recipe_template'
  ) {
    return 'knowledge_base'
  }
  return 'exact'
}

export function evaluateCoverageSample(
  input: string,
  category: CoverageCategoryId,
): CoverageSampleResult {
  const match = searchFoodByName(input)

  if (match) {
    return {
      input,
      category,
      hitType: classifySearchMatch(match),
      source: match.sourceLabel,
      matchedName: match.matchedItemName,
    }
  }

  const smart = canSmartSplitFromName(input)
  if (smart.success) {
    return {
      input,
      category,
      hitType: 'smart_split',
      source: '智能拆词',
      matchedName: input,
      smartSplitIngredients: smart.matchedIngredients,
    }
  }

  return {
    input,
    category,
    hitType: 'failure',
    source: null,
    matchedName: null,
  }
}

function buildCategoryReport(
  category: CoverageCategoryConfig,
  samples: CoverageSampleResult[],
): CoverageCategoryReport {
  const catSamples = samples.filter((s) => s.category === category.id)
  const missed = catSamples
    .filter((s) => s.hitType === 'failure')
    .map((s) => s.input)

  return {
    id: category.id,
    label: category.label,
    total: catSamples.length,
    hit: catSamples.filter((s) => s.hitType !== 'failure').length,
    exact: catSamples.filter((s) => s.hitType === 'exact').length,
    knowledgeBase: catSamples.filter((s) => s.hitType === 'knowledge_base')
      .length,
    preparedInfer: catSamples.filter((s) => s.hitType === 'prepared_infer')
      .length,
    smartSplit: catSamples.filter((s) => s.hitType === 'smart_split').length,
    failure: catSamples.filter((s) => s.hitType === 'failure').length,
    missed,
  }
}

export function runCoverageTest(): CoverageReport {
  const sets = buildCoverageTestSets()
  const samples: CoverageSampleResult[] = []

  for (const category of COVERAGE_CATEGORIES) {
    for (const input of sets[category.id]) {
      samples.push(evaluateCoverageSample(input, category.id))
    }
  }

  const categories = COVERAGE_CATEGORIES.map((cat) =>
    buildCategoryReport(cat, samples),
  )

  const totals = categories.reduce(
    (acc, cat) => ({
      total: acc.total + cat.total,
      hit: acc.hit + cat.hit,
      exact: acc.exact + cat.exact,
      knowledgeBase: acc.knowledgeBase + cat.knowledgeBase,
      preparedInfer: acc.preparedInfer + cat.preparedInfer,
      smartSplit: acc.smartSplit + cat.smartSplit,
      failure: acc.failure + cat.failure,
    }),
    {
      total: 0,
      hit: 0,
      exact: 0,
      knowledgeBase: 0,
      preparedInfer: 0,
      smartSplit: 0,
      failure: 0,
    },
  )

  const categoryLabelMap = Object.fromEntries(
    COVERAGE_CATEGORIES.map((c) => [c.id, c.label]),
  ) as Record<CoverageCategoryId, string>

  const missedTop100 = samples
    .filter((s) => s.hitType === 'failure')
    .slice(0, 100)
    .map((s) => ({
      input: s.input,
      category: s.category,
      categoryLabel: categoryLabelMap[s.category],
    }))

  return { categories, totals, missedTop100, samples }
}

export function formatCoverageReport(report: CoverageReport): string {
  const lines: string[] = [
    '========== 数据库覆盖率报告 ==========',
    '',
    '--- 分类覆盖率 ---',
  ]

  for (const cat of report.categories) {
    lines.push(`${cat.label}：${cat.hit}/${cat.total}`)
  }

  lines.push('')
  lines.push(
    `总覆盖率：${report.totals.hit}/${report.totals.total}（${(
      (report.totals.hit / report.totals.total) *
      100
    ).toFixed(1)}%）`,
  )

  lines.push('')
  lines.push('--- 命中类型统计 ---')
  lines.push(`${HIT_TYPE_LABELS.exact}：${report.totals.exact}`)
  lines.push(`${HIT_TYPE_LABELS.knowledge_base}：${report.totals.knowledgeBase}`)
  lines.push(`${HIT_TYPE_LABELS.prepared_infer}：${report.totals.preparedInfer}`)
  lines.push(`${HIT_TYPE_LABELS.smart_split}：${report.totals.smartSplit}`)
  lines.push(`${HIT_TYPE_LABELS.failure}：${report.totals.failure}`)

  lines.push('')
  lines.push('--- 分类明细 ---')
  for (const cat of report.categories) {
    lines.push(
      `${cat.label}：精确 ${cat.exact} | 知识库 ${cat.knowledgeBase} | 成品推断 ${cat.preparedInfer} | 智能拆词 ${cat.smartSplit} | 失败 ${cat.failure}`,
    )
  }

  lines.push('')
  lines.push('--- 未命中 Top 100 ---')
  if (report.missedTop100.length === 0) {
    lines.push('（无）')
  } else {
    report.missedTop100.forEach((item, index) => {
      lines.push(
        `${index + 1}. [${item.categoryLabel}] ${item.input}`,
      )
    })
  }

  lines.push('')
  lines.push('======================================')

  return lines.join('\n')
}

export function printCoverageReport(): CoverageReport {
  const report = runCoverageTest()
  console.log(formatCoverageReport(report))
  return report
}

if (import.meta.env.DEV) {
  ;(globalThis as { __runCoverageTest?: () => CoverageReport }).__runCoverageTest =
    printCoverageReport
}
