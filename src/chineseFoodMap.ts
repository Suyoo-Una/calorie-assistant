/** 中文食材名 → USDA 英文搜索词 */
const CHINESE_TO_USDA: Record<string, string> = {
  鸡蛋: 'egg',
  蛋: 'egg',
  全蛋: 'egg',
  番茄: 'tomato',
  西红柿: 'tomato',
  鸡胸肉: 'chicken breast',
  鸡肉: 'chicken breast',
  猪里脊: 'pork tenderloin',
  里脊: 'pork tenderloin',
  猪瘦肉: 'pork loin',
  瘦肉: 'pork loin',
  五花肉: 'pork belly',
  猪五花: 'pork belly',
  蒜苗: 'garlic chives',
  青蒜: 'garlic chives',
  黄瓜: 'cucumber',
  土豆: 'potato',
  马铃薯: 'potato',
  胡萝卜: 'carrot',
  豆腐: 'tofu',
  北豆腐: 'tofu firm',
  嫩豆腐: 'tofu soft',
  米饭: 'cooked rice',
  白米饭: 'cooked rice',
  食用油: 'vegetable oil',
  花生油: 'peanut oil',
  菜籽油: 'canola oil',
  香油: 'sesame oil',
  芝麻油: 'sesame oil',
  白糖: 'sugar',
  糖: 'sugar',
  砂糖: 'sugar',
  生抽: 'soy sauce',
  酱油: 'soy sauce',
  老抽: 'soy sauce',
  醋: 'vinegar',
  陈醋: 'vinegar',
  米醋: 'rice vinegar',
  青椒: 'green bell pepper',
  甜椒: 'bell pepper',
  淀粉: 'corn starch',
  生粉: 'corn starch',
  玉米淀粉: 'corn starch',
  牛肉: 'beef',
  牛腩: 'beef brisket',
  虾: 'shrimp',
  虾仁: 'shrimp',
  白菜: 'napa cabbage',
  大白菜: 'napa cabbage',
  西兰花: 'broccoli',
  茄子: 'eggplant',
  洋葱: 'onion',
  大蒜: 'garlic',
  蒜: 'garlic',
  姜: 'ginger',
  生姜: 'ginger',
  面条: 'noodles',
  挂面: 'noodles',
  木耳: 'wood ear mushroom',
  花生: 'peanut',
  鲈鱼: 'sea bass',
  带鱼: 'hairtail fish',
}

function normalizeName(name: string): string {
  return name.trim().replace(/\s+/g, '')
}

/** 将中文食材名转为 USDA 英文搜索词 */
export function toUsdaSearchTerm(chineseName: string): string | undefined {
  const key = normalizeName(chineseName)
  if (!key) return undefined
  return CHINESE_TO_USDA[key]
}

/** 获取所有映射（供调试或扩展） */
export function getChineseFoodMap(): Readonly<Record<string, string>> {
  return CHINESE_TO_USDA
}
