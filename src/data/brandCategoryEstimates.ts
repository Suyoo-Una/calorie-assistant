import type { BrandFoodRecord, DataConfidence } from './foodDatabaseTypes'

/** 无完整 SKU 库品牌的常见品类估算（必须标记为估算） */
export interface BrandCategoryEstimateTemplate {
  brand: string
  category: string
  name: string
  defaultWeight: number
  kcal: number
  protein: number
  fat: number
  carb: number
  sugar?: number
  dataConfidence: DataConfidence
  sourceNote: string
  aliases?: string[]
}

const EST = (
  brand: string,
  category: string,
  label: string,
  weight: number,
  kcal: number,
  protein: number,
  fat: number,
  carb: number,
  sugar?: number,
): BrandCategoryEstimateTemplate => ({
  brand,
  category,
  name: `${brand} · ${label}`,
  defaultWeight: weight,
  kcal,
  protein,
  fat,
  carb,
  sugar,
  dataConfidence: 'estimated',
  sourceNote: '估算',
  aliases: [`${brand}${label}`, label],
})

/** 按品牌预置估算品类 */
export const BRAND_CATEGORY_ESTIMATES: readonly BrandCategoryEstimateTemplate[] =
  [
    // 古茗
    EST('古茗', '奶茶', '奶茶类', 500, 36, 1.5, 1.2, 6.5, 5),
    EST('古茗', '奶茶', '果茶类', 500, 32, 0.5, 0.3, 7.5, 6),
    EST('古茗', '奶茶', '柠檬茶类', 500, 28, 0.3, 0.2, 6.8, 5.5),

    // 茶颜悦色
    EST('茶颜悦色', '奶茶', '奶茶类', 500, 38, 1.8, 1.5, 6.8, 5.5),
    EST('茶颜悦色', '奶茶', '鲜奶茶类', 500, 42, 2.2, 2.0, 6.2, 5),
    EST('茶颜悦色', '奶茶', '果茶类', 500, 34, 0.6, 0.4, 7.8, 6.5),

    // 咖啡链估算
    EST('幸运咖', '咖啡', '美式咖啡', 480, 1.0, 0.1, 0, 0.2, 0),
    EST('幸运咖', '咖啡', '拿铁', 480, 38, 2.0, 1.8, 4.5, 3.5),
    EST('Manner Coffee', '咖啡', '美式咖啡', 360, 1.2, 0.1, 0, 0.2, 0),
    EST('Manner Coffee', '咖啡', '拿铁', 360, 42, 2.2, 2.0, 4.8, 3.8),
    EST('NOWWA挪瓦咖啡', '咖啡', '美式咖啡', 480, 1.0, 0.1, 0, 0.2, 0),
    EST('NOWWA挪瓦咖啡', '咖啡', '拿铁', 480, 40, 2.0, 1.9, 4.6, 3.6),
    EST('Tims天好咖啡', '咖啡', '美式咖啡', 480, 1.1, 0.1, 0, 0.2, 0),
    EST('Tims天好咖啡', '咖啡', '拿铁', 480, 39, 2.1, 1.9, 4.5, 3.5),
    EST('M Stand', '咖啡', '美式咖啡', 360, 1.3, 0.1, 0, 0.2, 0),
    EST('M Stand', '咖啡', '拿铁', 360, 44, 2.3, 2.1, 5.0, 4.0),

    // 其他茶饮
    EST('CoCo都可', '奶茶', '奶茶类', 500, 36, 1.2, 1.0, 6.8, 5.5),
    EST('书亦烧仙草', '奶茶', '烧仙草类', 500, 34, 1.0, 0.8, 7.2, 6),
    EST('一点点', '奶茶', '奶茶类', 500, 38, 1.5, 1.2, 7.0, 6),
    EST('益禾堂', '奶茶', '奶茶类', 500, 35, 1.2, 1.0, 6.5, 5.5),
    EST('7分甜', '奶茶', '杨枝甘露类', 500, 40, 0.8, 1.5, 8.5, 7),

    // 快餐估算
    EST('必胜客', '披萨', '超级至尊披萨', 300, 250, 11, 12, 28, 3),
    EST('必胜客', '披萨', '夏威夷披萨', 300, 230, 10, 10, 30, 4),
    EST('德克士', '汉堡', '手枪腿', 180, 220, 18, 14, 8, 0),
    EST('德克士', '汉堡', '香酥脆鸡堡', 200, 240, 14, 12, 26, 4),

    // 中式快餐估算
    EST('老乡鸡', '中式快餐', '肥西老母鸡汤', 400, 45, 5, 2, 1, 0),
    EST('老乡鸡', '中式快餐', '农家小炒肉饭', 450, 180, 8, 6, 24, 1),
    EST('乡村基', '中式快餐', '台式卤肉饭', 450, 190, 9, 7, 25, 2),
    EST('真功夫', '中式快餐', '香汁排骨饭', 450, 185, 10, 6, 24, 1),
    EST('永和大王', '中式快餐', '卤肉饭', 450, 195, 9, 8, 24, 2),
    EST('大米先生', '中式快餐', '小炒肉盖饭', 450, 175, 8, 5, 26, 1),
    EST('南城香', '中式快餐', '鲜肉馄饨', 350, 120, 6, 4, 16, 1),
    EST('杨铭宇黄焖鸡米饭', '中式快餐', '黄焖鸡米饭', 500, 165, 12, 5, 22, 2),
    EST('米村拌饭', '中式快餐', '石锅拌饭', 450, 170, 7, 5, 25, 2),
    EST('猪角', '中式快餐', '卤肉饭', 450, 190, 9, 7, 24, 2),
  ]

export function getEstimatesForBrand(
  brandName: string,
): BrandCategoryEstimateTemplate[] {
  return BRAND_CATEGORY_ESTIMATES.filter((e) => e.brand === brandName)
}

export function estimateToBrandRecord(
  tpl: BrandCategoryEstimateTemplate,
): BrandFoodRecord {
  return {
    name: tpl.name,
    aliases: tpl.aliases,
    brand: tpl.brand,
    category: tpl.category,
    defaultWeight: tpl.defaultWeight,
    kcal: tpl.kcal,
    protein: tpl.protein,
    fat: tpl.fat,
    carb: tpl.carb,
    sugar: tpl.sugar,
    dataConfidence: tpl.dataConfidence,
    sourceNote: tpl.sourceNote,
    dataSource: tpl.sourceNote,
    tags: [tpl.category, tpl.brand, '估算'],
    notes: '品类估算，非单品官方数据',
  }
}
