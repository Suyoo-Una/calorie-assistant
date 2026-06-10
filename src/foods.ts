import type { FoodItem, Ingredient, NutritionPer100g } from './types'

/** 中式家常菜常用食材库（每 100g 营养数据，来源为中国食物成分表近似值） */
export const FOODS: FoodItem[] = [
  // 肉类（糖/纤维均为 0）
  { name: '猪瘦肉', aliases: ['瘦肉', '里脊', '猪里脊'], kcal: 143, protein: 20.3, fat: 6.2, carbs: 1.5, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '猪五花', aliases: ['五花肉', '豚肉'], kcal: 395, protein: 13.2, fat: 37.0, carbs: 2.4, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '猪排骨', aliases: ['排骨'], kcal: 264, protein: 18.3, fat: 20.4, carbs: 0, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '牛肉', aliases: ['牛腩', '牛腱'], kcal: 125, protein: 20.0, fat: 4.2, carbs: 0, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '鸡胸肉', aliases: ['鸡肉', '鸡脯肉'], kcal: 133, protein: 19.4, fat: 5.0, carbs: 2.5, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '鸡腿肉', aliases: ['鸡腿'], kcal: 181, protein: 16.0, fat: 13.0, carbs: 0, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '鸭肉', kcal: 240, protein: 15.5, fat: 19.7, carbs: 0, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '羊肉', kcal: 203, protein: 19.0, fat: 14.1, carbs: 0, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '虾仁', aliases: ['虾', '明虾'], kcal: 93, protein: 18.6, fat: 1.2, carbs: 2.8, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '带鱼', kcal: 127, protein: 17.7, fat: 4.9, carbs: 3.1, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '鲈鱼', kcal: 105, protein: 18.6, fat: 3.4, carbs: 0, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '鸡蛋', aliases: ['蛋', '全蛋'], kcal: 144, protein: 13.3, fat: 8.8, carbs: 2.8, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '鸭蛋', kcal: 180, protein: 12.6, fat: 13.0, carbs: 3.1, sugarPer100g: 0, fiberPer100g: 0 },

  // 豆制品
  { name: '北豆腐', aliases: ['豆腐', '老豆腐'], kcal: 81, protein: 8.1, fat: 3.7, carbs: 4.2, sugarPer100g: 0.5, fiberPer100g: 0.4 },
  { name: '嫩豆腐', aliases: ['内酯豆腐', '绢豆腐'], kcal: 55, protein: 5.0, fat: 2.7, carbs: 3.0, sugarPer100g: 0.5, fiberPer100g: 0.4 },
  { name: '豆干', aliases: ['香干'], kcal: 140, protein: 16.0, fat: 5.0, carbs: 6.0, sugarPer100g: 0.8, fiberPer100g: 0.8 },
  { name: '腐竹', kcal: 459, protein: 44.6, fat: 21.7, carbs: 22.3, sugarPer100g: 0.3, fiberPer100g: 0.5 },

  // 蔬菜
  { name: '白菜', aliases: ['大白菜', '娃娃菜'], kcal: 17, protein: 1.5, fat: 0.1, carbs: 3.2, sugarPer100g: 1.6, fiberPer100g: 0.9 },
  { name: '菠菜', kcal: 24, protein: 2.6, fat: 0.3, carbs: 4.5, sugarPer100g: 0.4, fiberPer100g: 1.7 },
  { name: '番茄', aliases: ['西红柿'], kcal: 19, protein: 0.9, fat: 0.2, carbs: 4.0, sugarPer100g: 2.6, fiberPer100g: 1.0 },
  { name: '黄瓜', kcal: 15, protein: 0.8, fat: 0.2, carbs: 2.9, sugarPer100g: 1.7, fiberPer100g: 0.5 },
  { name: '土豆', aliases: ['马铃薯'], kcal: 81, protein: 2.0, fat: 0.2, carbs: 17.8, sugarPer100g: 0.9, fiberPer100g: 1.1 },
  { name: '胡萝卜', kcal: 37, protein: 1.0, fat: 0.2, carbs: 8.1, sugarPer100g: 4.7, fiberPer100g: 2.8 },
  { name: '青椒', aliases: ['甜椒', '柿子椒'], kcal: 22, protein: 1.0, fat: 0.2, carbs: 5.4, sugarPer100g: 2.6, fiberPer100g: 1.7 },
  { name: '茄子', kcal: 21, protein: 1.1, fat: 0.2, carbs: 4.9, sugarPer100g: 2.3, fiberPer100g: 1.3 },
  { name: '冬瓜', kcal: 11, protein: 0.4, fat: 0.2, carbs: 2.6, sugarPer100g: 1.5, fiberPer100g: 0.7 },
  { name: '南瓜', kcal: 23, protein: 0.7, fat: 0.1, carbs: 5.3, sugarPer100g: 3.5, fiberPer100g: 0.8 },
  { name: '西兰花', aliases: ['花椰菜'], kcal: 36, protein: 4.1, fat: 0.6, carbs: 4.3, sugarPer100g: 1.7, fiberPer100g: 1.6 },
  { name: '芹菜', kcal: 14, protein: 0.8, fat: 0.1, carbs: 3.0, sugarPer100g: 0.4, fiberPer100g: 1.2 },
  { name: '洋葱', kcal: 39, protein: 1.1, fat: 0.2, carbs: 9.0, sugarPer100g: 4.2, fiberPer100g: 0.9 },
  { name: '香菇', aliases: ['冬菇'], kcal: 26, protein: 2.2, fat: 0.3, carbs: 5.2, sugarPer100g: 1.0, fiberPer100g: 2.5 },
  { name: '蘑菇', aliases: ['平菇'], kcal: 24, protein: 2.7, fat: 0.1, carbs: 4.1, sugarPer100g: 1.0, fiberPer100g: 2.1 },
  { name: '木耳', aliases: ['黑木耳'], kcal: 21, protein: 1.5, fat: 0.2, carbs: 6.0, sugarPer100g: 0.2, fiberPer100g: 2.6 },
  { name: '玉米', kcal: 112, protein: 4.0, fat: 1.2, carbs: 22.8, sugarPer100g: 3.2, fiberPer100g: 2.7 },
  { name: '生菜', kcal: 13, protein: 1.3, fat: 0.2, carbs: 2.1, sugarPer100g: 0.6, fiberPer100g: 0.6 },
  { name: '油麦菜', kcal: 15, protein: 1.4, fat: 0.2, carbs: 2.0, sugarPer100g: 0.6, fiberPer100g: 1.5 },
  { name: '包菜', aliases: ['圆白菜', '卷心菜'], kcal: 24, protein: 1.5, fat: 0.2, carbs: 4.6, sugarPer100g: 2.8, fiberPer100g: 1.0 },
  { name: '苦瓜', kcal: 19, protein: 0.8, fat: 0.1, carbs: 4.3, sugarPer100g: 1.5, fiberPer100g: 1.4 },
  { name: '韭菜', kcal: 26, protein: 2.4, fat: 0.4, carbs: 4.5, sugarPer100g: 1.6, fiberPer100g: 2.4 },
  { name: '金针菇', kcal: 32, protein: 2.4, fat: 0.4, carbs: 6.0, sugarPer100g: 1.3, fiberPer100g: 2.7 },
  { name: '丝瓜', kcal: 20, protein: 1.0, fat: 0.2, carbs: 4.2, sugarPer100g: 2.0, fiberPer100g: 0.6 },

  // 水果
  { name: '苹果', aliases: ['苹果果肉', '红富士'], kcal: 52, protein: 0.2, fat: 0.2, carbs: 13.5, sugarPer100g: 10.2, fiberPer100g: 1.2 },
  { name: '香蕉', aliases: ['大香蕉'], kcal: 93, protein: 1.4, fat: 0.2, carbs: 22.0, sugarPer100g: 12.2, fiberPer100g: 1.2 },
  { name: '橙子', aliases: ['甜橙', '脐橙'], kcal: 47, protein: 0.8, fat: 0.2, carbs: 11.1, sugarPer100g: 9.5, fiberPer100g: 0.6 },
  { name: '梨', aliases: ['雪梨', '鸭梨'], kcal: 44, protein: 0.3, fat: 0.1, carbs: 13.1, sugarPer100g: 9.1, fiberPer100g: 3.1 },
  { name: '葡萄', aliases: ['提子'], kcal: 44, protein: 0.5, fat: 0.2, carbs: 10.3, sugarPer100g: 9.9, fiberPer100g: 0.4 },
  { name: '西瓜', kcal: 25, protein: 0.6, fat: 0.1, carbs: 5.8, sugarPer100g: 4.9, fiberPer100g: 0.3 },
  { name: '草莓', kcal: 32, protein: 1.0, fat: 0.2, carbs: 7.1, sugarPer100g: 4.9, fiberPer100g: 2.0 },
  { name: '蓝莓', kcal: 57, protein: 0.7, fat: 0.3, carbs: 14.5, sugarPer100g: 10.0, fiberPer100g: 2.4 },
  { name: '芒果', kcal: 35, protein: 0.6, fat: 0.2, carbs: 8.3, sugarPer100g: 7.9, fiberPer100g: 1.3 },
  { name: '猕猴桃', aliases: ['奇异果'], kcal: 61, protein: 0.8, fat: 0.6, carbs: 14.5, sugarPer100g: 9.0, fiberPer100g: 2.6 },
  { name: '火龙果', kcal: 51, protein: 1.1, fat: 0.2, carbs: 13.3, sugarPer100g: 7.5, fiberPer100g: 1.6 },
  { name: '菠萝', aliases: ['凤梨'], kcal: 41, protein: 0.4, fat: 0.2, carbs: 10.8, sugarPer100g: 8.4, fiberPer100g: 1.0 },
  { name: '牛油果', aliases: ['鳄梨'], kcal: 160, protein: 2.0, fat: 14.7, carbs: 8.5, sugarPer100g: 0.3, fiberPer100g: 6.7 },
  { name: '榴莲', kcal: 147, protein: 2.6, fat: 3.3, carbs: 28.3, sugarPer100g: 6.5, fiberPer100g: 1.7 },

  // 主食
  { name: '米饭', aliases: ['白米饭', '大米饭'], kcal: 116, protein: 2.6, fat: 0.3, carbs: 25.9, sugarPer100g: 0.1, fiberPer100g: 0.3 },
  { name: '面条', aliases: ['挂面', '切面'], kcal: 137, protein: 4.5, fat: 0.9, carbs: 28.5, sugarPer100g: 0.4, fiberPer100g: 1.2 },
  { name: '面粉', aliases: ['小麦粉'], kcal: 364, protein: 11.2, fat: 1.5, carbs: 73.6, sugarPer100g: 0.8, fiberPer100g: 2.5 },
  { name: '红薯', aliases: ['地瓜'], kcal: 99, protein: 1.1, fat: 0.2, carbs: 23.1, sugarPer100g: 4.2, fiberPer100g: 1.6 },
  { name: '馒头', aliases: ['白馒头'], kcal: 223, protein: 7.0, fat: 1.1, carbs: 47.0, sugarPer100g: 1.0, fiberPer100g: 1.2 },
  { name: '包子皮', aliases: ['饺子皮', '面皮'], kcal: 280, protein: 8.5, fat: 1.0, carbs: 58.0, sugarPer100g: 0.5, fiberPer100g: 1.5 },
  { name: '燕麦', aliases: ['燕麦片'], kcal: 367, protein: 15.0, fat: 6.7, carbs: 61.6, sugarPer100g: 0.8, fiberPer100g: 10.6 },
  { name: '全麦面包', kcal: 254, protein: 12.3, fat: 3.5, carbs: 43.1, sugarPer100g: 3.0, fiberPer100g: 6.8 },

  // 油脂（糖/纤维均为 0）
  { name: '食用油', aliases: ['生油'], kcal: 899, protein: 0, fat: 99.9, carbs: 0, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '花生油', kcal: 899, protein: 0, fat: 99.9, carbs: 0, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '菜籽油', kcal: 899, protein: 0, fat: 99.9, carbs: 0, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '橄榄油', kcal: 899, protein: 0, fat: 99.9, carbs: 0, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '芝麻油', aliases: ['香油', '麻油'], kcal: 898, protein: 0, fat: 99.7, carbs: 0, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '猪油', kcal: 897, protein: 0, fat: 99.6, carbs: 0, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '黄油', kcal: 888, protein: 1.4, fat: 98.0, carbs: 0, sugarPer100g: 0, fiberPer100g: 0 },

  // 调料
  { name: '盐', kcal: 0, protein: 0, fat: 0, carbs: 0, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '白糖', aliases: ['糖', '砂糖'], kcal: 400, protein: 0, fat: 0, carbs: 99.9, sugarPer100g: 100, fiberPer100g: 0 },
  { name: '冰糖', kcal: 397, protein: 0, fat: 0, carbs: 99.3, sugarPer100g: 99.3, fiberPer100g: 0 },
  { name: '酱油', aliases: ['生抽', '老抽'], kcal: 63, protein: 5.6, fat: 0.1, carbs: 10.1, sugarPer100g: 0.6, fiberPer100g: 0 },
  { name: '蚝油', kcal: 114, protein: 2.9, fat: 0.2, carbs: 24.5 },
  { name: '料酒', kcal: 47, protein: 0.3, fat: 0, carbs: 11.0 },
  { name: '醋', aliases: ['陈醋', '米醋'], kcal: 31, protein: 0.1, fat: 0.3, carbs: 6.2 },
  { name: '淀粉', aliases: ['玉米淀粉', '生粉'], kcal: 346, protein: 0.2, fat: 0.5, carbs: 85.0 },
  { name: '豆瓣酱', aliases: ['郫县豆瓣'], kcal: 181, protein: 13.6, fat: 6.8, carbs: 17.9 },
  { name: '辣椒酱', kcal: 131, protein: 2.0, fat: 10.0, carbs: 8.0 },
  { name: '腐乳', kcal: 153, protein: 11.6, fat: 8.1, carbs: 7.0 },
  { name: '芝麻酱', kcal: 630, protein: 19.2, fat: 52.7, carbs: 22.7 },
  { name: '花生', kcal: 563, protein: 24.8, fat: 44.3, carbs: 21.7 },
  { name: '核桃', kcal: 627, protein: 14.9, fat: 58.8, carbs: 19.1 },
  { name: '枸杞', kcal: 258, protein: 13.9, fat: 1.5, carbs: 64.1 },
  { name: '红枣', aliases: ['大枣'], kcal: 276, protein: 3.2, fat: 0.5, carbs: 67.8 },
  { name: '姜', aliases: ['生姜'], kcal: 41, protein: 1.3, fat: 0.6, carbs: 8.0, sugarPer100g: 1.5, fiberPer100g: 1.9 },
  { name: '蒜', aliases: ['大蒜'], kcal: 126, protein: 4.5, fat: 0.2, carbs: 27.6, sugarPer100g: 1.0, fiberPer100g: 1.5 },
  { name: '葱', aliases: ['大葱', '小葱', '蒜苗', '青蒜'], kcal: 30, protein: 1.7, fat: 0.3, carbs: 6.5, sugarPer100g: 1.8, fiberPer100g: 1.2 },
  { name: '辣椒', aliases: ['小米辣', '干辣椒'], kcal: 32, protein: 2.0, fat: 0.4, carbs: 6.0 },
  { name: '花椒', kcal: 258, protein: 6.7, fat: 8.9, carbs: 66.5 },
  { name: '八角', kcal: 211, protein: 3.8, fat: 8.0, carbs: 75.4 },
  { name: '桂皮', kcal: 199, protein: 4.2, fat: 2.7, carbs: 71.5 },
  { name: '牛奶', kcal: 54, protein: 3.0, fat: 3.2, carbs: 3.4 },
  { name: '淡奶油', kcal: 345, protein: 2.2, fat: 36.0, carbs: 3.4 },
  { name: '复合调料', aliases: ['其他调料', '综合调料'], kcal: 50, protein: 2.0, fat: 1.0, carbs: 8.0 },
  { name: '皮蛋', aliases: ['松花蛋'], kcal: 171, protein: 13.1, fat: 12.4, carbs: 2.2, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '紫菜', kcal: 207, protein: 26.7, fat: 1.1, carbs: 44.1, sugarPer100g: 0.2, fiberPer100g: 21.6 },
  { name: '粉丝', aliases: ['红薯粉丝', '粉条'], kcal: 338, protein: 0.2, fat: 0.1, carbs: 84.0, sugarPer100g: 0.2, fiberPer100g: 0.5 },
  { name: '豆角', aliases: ['长豆角', '豇豆'], kcal: 30, protein: 2.5, fat: 0.2, carbs: 6.0, sugarPer100g: 1.8, fiberPer100g: 1.8 },
  { name: '空心菜', aliases: ['通心菜'], kcal: 20, protein: 2.2, fat: 0.3, carbs: 3.6, sugarPer100g: 0.5, fiberPer100g: 1.0 },
  { name: '花菜', aliases: ['菜花'], kcal: 24, protein: 2.1, fat: 0.2, carbs: 4.6, sugarPer100g: 1.9, fiberPer100g: 1.2 },
  { name: '油菜', aliases: ['小白菜', '上海青'], kcal: 23, protein: 1.8, fat: 0.5, carbs: 3.8, sugarPer100g: 0.5, fiberPer100g: 1.1 },
  { name: '西葫芦', aliases: ['角瓜'], kcal: 18, protein: 0.8, fat: 0.2, carbs: 3.3, sugarPer100g: 1.7, fiberPer100g: 0.6 },
  { name: '海带', aliases: ['海带丝'], kcal: 13, protein: 1.2, fat: 0.1, carbs: 3.0, sugarPer100g: 0.2, fiberPer100g: 0.9 },
  { name: '豆芽', aliases: ['黄豆芽', '绿豆芽'], kcal: 18, protein: 2.1, fat: 0.1, carbs: 3.0, sugarPer100g: 0.5, fiberPer100g: 0.8 },
  { name: '藕', aliases: ['莲藕'], kcal: 47, protein: 1.2, fat: 0.2, carbs: 11.5, sugarPer100g: 1.8, fiberPer100g: 1.2 },
  { name: '莴笋', kcal: 14, protein: 1.0, fat: 0.1, carbs: 2.8, sugarPer100g: 0.6, fiberPer100g: 0.9 },
  { name: '西芹', aliases: ['芹菜心'], kcal: 16, protein: 0.7, fat: 0.2, carbs: 3.0, sugarPer100g: 0.4, fiberPer100g: 1.2 },
  { name: '鸡翅', aliases: ['鸡中翅'], kcal: 202, protein: 17.4, fat: 14.6, carbs: 0, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '腰果', kcal: 552, protein: 17.3, fat: 43.8, carbs: 30.2, sugarPer100g: 2.6, fiberPer100g: 3.3 },
  { name: '鲫鱼', kcal: 108, protein: 17.1, fat: 3.9, carbs: 0, sugarPer100g: 0, fiberPer100g: 0 },
  { name: '可乐', aliases: ['碳酸饮料'], kcal: 42, protein: 0, fat: 0, carbs: 10.6, sugarPer100g: 10.6, fiberPer100g: 0 },
  { name: '甜面酱', aliases: ['京酱'], kcal: 136, protein: 5.5, fat: 0.6, carbs: 28.1 },
  { name: '蒜薹', aliases: ['蒜苔'], kcal: 66, protein: 2.0, fat: 0.1, carbs: 15.0, sugarPer100g: 2.0, fiberPer100g: 1.8 },
  { name: '榨菜', kcal: 33, protein: 2.2, fat: 0.3, carbs: 6.5 },
  { name: '梅干菜', aliases: ['梅菜'], kcal: 50, protein: 3.5, fat: 0.5, carbs: 10.0 },
  { name: '米粉', aliases: ['蒸肉粉'], kcal: 349, protein: 8.0, fat: 0.5, carbs: 78.0 },
  { name: '豌豆', aliases: ['青豆', '荷兰豆'], kcal: 111, protein: 7.4, fat: 0.4, carbs: 21.2, sugarPer100g: 2.6, fiberPer100g: 5.1 },
  { name: '酸菜', aliases: ['东北酸菜'], kcal: 14, protein: 1.0, fat: 0.2, carbs: 3.0 },
  { name: '番茄酱', kcal: 81, protein: 1.8, fat: 0.2, carbs: 19.0, sugarPer100g: 12.0, fiberPer100g: 1.2 },
  { name: '火腿', aliases: ['午餐肉'], kcal: 330, protein: 16.0, fat: 28.0, carbs: 3.5, sugarPer100g: 0, fiberPer100g: 0 },
]

function normalizeName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, '')
}

/** 精确或模糊匹配食材 */
export function findFood(name: string): FoodItem | undefined {
  const query = normalizeName(name)
  if (!query) return undefined

  const exact = FOODS.find(
    (food) =>
      normalizeName(food.name) === query ||
      food.aliases?.some((alias) => normalizeName(alias) === query),
  )
  if (exact) return exact

  return FOODS.find(
    (food) =>
      normalizeName(food.name).includes(query) ||
      query.includes(normalizeName(food.name)) ||
      food.aliases?.some(
        (alias) =>
          normalizeName(alias).includes(query) ||
          query.includes(normalizeName(alias)),
      ),
  )
}

/** 搜索建议（最多 8 条） */
export function searchFoods(keyword: string, limit = 8): FoodItem[] {
  const query = normalizeName(keyword)
  if (!query) return []

  const scored = FOODS.map((food) => {
    const names = [food.name, ...(food.aliases ?? [])]
    let score = 0
    for (const n of names) {
      const normalized = normalizeName(n)
      if (normalized === query) score = 100
      else if (normalized.startsWith(query)) score = Math.max(score, 80)
      else if (normalized.includes(query)) score = Math.max(score, 60)
      else if (query.includes(normalized)) score = Math.max(score, 40)
    }
    return { food, score }
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)

  return scored.slice(0, limit).map((item) => item.food)
}

export function foodToNutrition(food: FoodItem): NutritionPer100g {
  return {
    kcal: food.kcal,
    protein: food.protein,
    fat: food.fat,
    carbs: food.carbs,
  }
}

export function foodToOptionalNutrients(
  food: FoodItem,
): Pick<Ingredient, 'sugarPer100g' | 'fiberPer100g'> {
  const extra: Pick<Ingredient, 'sugarPer100g' | 'fiberPer100g'> = {}
  if (food.sugarPer100g !== undefined) extra.sugarPer100g = food.sugarPer100g
  if (food.fiberPer100g !== undefined) extra.fiberPer100g = food.fiberPer100g
  return extra
}
