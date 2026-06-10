/** 自动生成 — 运行 node scripts/generate-brand-food.mjs；冲突清理见 scripts/fix-brand-food-conflicts.mjs；规格命名见 scripts/normalize-brand-spec-names.mjs */
import type { BrandFoodRecord } from './foodDatabaseTypes'

/** 连锁品牌 SKU 共 1041 条（2026-06-10） */
export const BRAND_FOOD_RAW: readonly BrandFoodRecord[] = [
  {
      "name": "巨无霸",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 215,
      "kcal": 255.8,
      "protein": 12.6,
      "fat": 12.1,
      "carb": 21.4,
      "sugar": 4.7,
      "aliases": [
        "Big Mac",
        "麦当劳巨无霸"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "麦辣鸡腿堡",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 193,
      "kcal": 251.3,
      "protein": 12.4,
      "fat": 11.4,
      "carb": 18.1,
      "sugar": 3.1,
      "aliases": [
        "麦辣鸡腿"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "麦当劳板烧鸡腿堡",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 185,
      "kcal": 218.4,
      "protein": 12.4,
      "fat": 7.6,
      "carb": 18.9,
      "sugar": 2.7,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ],
      "aliases": [
        "板烧鸡腿堡"
      ]
    },
  {
      "name": "双层吉士汉堡",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 155,
      "kcal": 276.8,
      "protein": 15.5,
      "fat": 15.5,
      "carb": 16.8,
      "sugar": 3.9,
      "aliases": [
        "双层吉士"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "吉士汉堡",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 115,
      "kcal": 255.7,
      "protein": 13.9,
      "fat": 10.4,
      "carb": 22.6,
      "sugar": 4.3,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "汉堡包",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 100,
      "kcal": 248,
      "protein": 12,
      "fat": 8,
      "carb": 32,
      "sugar": 5,
      "aliases": [
        "Hamburger"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "麦香鱼",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 142,
      "kcal": 228.9,
      "protein": 10.6,
      "fat": 9.9,
      "carb": 24.6,
      "sugar": 2.8,
      "aliases": [
        "Filet-O-Fish"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "麦香鸡",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 160,
      "kcal": 230,
      "protein": 10.6,
      "fat": 10.6,
      "carb": 23.1,
      "sugar": 3.1,
      "aliases": [
        "McChicken"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "双层麦香鸡",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 215,
      "kcal": 242.3,
      "protein": 13,
      "fat": 12.1,
      "carb": 19.5,
      "sugar": 2.8,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "不素之霸",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 240,
      "kcal": 215,
      "protein": 11.3,
      "fat": 11.7,
      "carb": 17.5,
      "sugar": 2.1,
      "aliases": [
        "McPlant"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "培根蔬萃双层牛堡",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 210,
      "kcal": 237.1,
      "protein": 13.3,
      "fat": 12.4,
      "carb": 18.1,
      "sugar": 2.9,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "德克萨斯风味三层肉霸",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 280,
      "kcal": 243.6,
      "protein": 12.9,
      "fat": 15,
      "carb": 17.1,
      "sugar": 2.9,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "双层深海鳕鱼堡",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 195,
      "kcal": 219,
      "protein": 11.3,
      "fat": 10.3,
      "carb": 19.5,
      "sugar": 2.6,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "麦辣鸡翅",
      "brand": "麦当劳",
      "category": "小食",
      "defaultWeight": 67,
      "kcal": 288.1,
      "protein": 17.9,
      "fat": 17.9,
      "carb": 13.4,
      "sugar": 0,
      "aliases": [
        "麦辣鸡翅2块"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "麦乐鸡5块",
      "brand": "麦当劳",
      "category": "小食",
      "defaultWeight": 95,
      "kcal": 235.8,
      "protein": 14.7,
      "fat": 13.7,
      "carb": 13.7,
      "sugar": 0,
      "aliases": [
        "麦乐鸡",
        "Chicken McNuggets"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "麦乐鸡10块",
      "brand": "麦当劳",
      "category": "小食",
      "defaultWeight": 190,
      "kcal": 235.3,
      "protein": 14.7,
      "fat": 13.7,
      "carb": 13.7,
      "sugar": 0,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "麦乐鸡20块",
      "brand": "麦当劳",
      "category": "小食",
      "defaultWeight": 380,
      "kcal": 235.3,
      "protein": 14.7,
      "fat": 13.7,
      "carb": 13.7,
      "sugar": 0,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "那么大鸡排",
      "brand": "麦当劳",
      "category": "小食",
      "defaultWeight": 120,
      "kcal": 320.8,
      "protein": 20,
      "fat": 17.5,
      "carb": 20,
      "sugar": 0.8,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "麦麦脆汁鸡带骨",
      "brand": "麦当劳",
      "category": "小食",
      "defaultWeight": 145,
      "kcal": 269,
      "protein": 19.3,
      "fat": 15.2,
      "carb": 12.4,
      "sugar": 0,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "麦麦脆汁鸡去骨",
      "brand": "麦当劳",
      "category": "小食",
      "defaultWeight": 130,
      "kcal": 269.2,
      "protein": 23.1,
      "fat": 13.8,
      "carb": 11.5,
      "sugar": 0,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "薄皮焦香V翅",
      "brand": "麦当劳",
      "category": "小食",
      "defaultWeight": 85,
      "kcal": 247.1,
      "protein": 16.5,
      "fat": 14.1,
      "carb": 11.8,
      "sugar": 1.2,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "蜜汁BBQ风味薄皮脆汁鸡",
      "brand": "麦当劳",
      "category": "小食",
      "defaultWeight": 140,
      "kcal": 228.6,
      "protein": 18.6,
      "fat": 11.4,
      "carb": 10,
      "sugar": 5.7,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "麦当劳薯条（小份）",
      "brand": "麦当劳",
      "category": "小食",
      "defaultWeight": 75,
      "kcal": 280,
      "protein": 4,
      "fat": 13.3,
      "carb": 37.3,
      "sugar": 0,
      "aliases": [
        "小薯",
        "薯条(小)",
        "麦当劳薯条(小)",
        "薯条小份"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "麦当劳薯条（中份）",
      "brand": "麦当劳",
      "category": "小食",
      "defaultWeight": 114,
      "kcal": 279.8,
      "protein": 3.5,
      "fat": 13.2,
      "carb": 36.8,
      "sugar": 0,
      "aliases": [
        "中薯",
        "薯条",
        "薯条(中)",
        "麦当劳薯条(中)",
        "薯条中份"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "麦当劳薯条（大份）",
      "brand": "麦当劳",
      "category": "小食",
      "defaultWeight": 140,
      "kcal": 280.7,
      "protein": 3.6,
      "fat": 13.6,
      "carb": 37.1,
      "sugar": 0,
      "aliases": [
        "大薯",
        "薯条(大)",
        "麦当劳薯条(大)",
        "薯条大份"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "玉米杯",
      "brand": "麦当劳",
      "category": "小食",
      "defaultWeight": 90,
      "kcal": 77.8,
      "protein": 2.2,
      "fat": 1.1,
      "carb": 17.8,
      "sugar": 3.3,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "苹果片",
      "brand": "麦当劳",
      "category": "小食",
      "defaultWeight": 35,
      "kcal": 42.9,
      "protein": 0,
      "fat": 0,
      "carb": 11.4,
      "sugar": 8.6,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "麦当劳苹果派",
      "brand": "麦当劳",
      "category": "甜品",
      "defaultWeight": 77,
      "kcal": 332.5,
      "protein": 2.6,
      "fat": 15.6,
      "carb": 45.5,
      "sugar": 23.4,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "甜品"
      ],
      "aliases": [
        "苹果派"
      ]
    },
  {
      "name": "香芋派",
      "brand": "麦当劳",
      "category": "甜品",
      "defaultWeight": 77,
      "kcal": 337.7,
      "protein": 2.6,
      "fat": 15.6,
      "carb": 46.8,
      "sugar": 23.4,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "圆筒冰淇淋",
      "brand": "麦当劳",
      "category": "甜品",
      "defaultWeight": 60,
      "kcal": 156.7,
      "protein": 3.3,
      "fat": 5,
      "carb": 25,
      "sugar": 20,
      "aliases": [
        "甜筒"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "麦旋风(原味)",
      "brand": "麦当劳",
      "category": "甜品",
      "defaultWeight": 330,
      "kcal": 149.4,
      "protein": 3,
      "fat": 5.5,
      "carb": 21.8,
      "sugar": 15.8,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "麦旋风(奥利奥)",
      "brand": "麦当劳",
      "category": "甜品",
      "defaultWeight": 340,
      "kcal": 150,
      "protein": 2.9,
      "fat": 5.6,
      "carb": 21.8,
      "sugar": 14.7,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "朱古力新地",
      "brand": "麦当劳",
      "category": "甜品",
      "defaultWeight": 120,
      "kcal": 150,
      "protein": 3.3,
      "fat": 5,
      "carb": 23.3,
      "sugar": 18.3,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "草莓新地",
      "brand": "麦当劳",
      "category": "甜品",
      "defaultWeight": 120,
      "kcal": 145.8,
      "protein": 2.5,
      "fat": 4.2,
      "carb": 25,
      "sugar": 20,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "猪柳蛋堡",
      "brand": "麦当劳",
      "category": "早餐",
      "defaultWeight": 165,
      "kcal": 239.4,
      "protein": 12.1,
      "fat": 13.3,
      "carb": 18.2,
      "sugar": 1.8,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "猪柳麦满分",
      "brand": "麦当劳",
      "category": "早餐",
      "defaultWeight": 115,
      "kcal": 252.2,
      "protein": 13,
      "fat": 12.2,
      "carb": 22.6,
      "sugar": 2.6,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "吉士蛋堡",
      "brand": "麦当劳",
      "category": "早餐",
      "defaultWeight": 130,
      "kcal": 238.5,
      "protein": 11.5,
      "fat": 11.5,
      "carb": 21.5,
      "sugar": 3.1,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "大脆鸡扒麦满分",
      "brand": "麦当劳",
      "category": "早餐",
      "defaultWeight": 145,
      "kcal": 248.3,
      "protein": 12.4,
      "fat": 12.4,
      "carb": 20.7,
      "sugar": 2.8,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "猪柳蛋麦满分",
      "brand": "麦当劳",
      "category": "早餐",
      "defaultWeight": 160,
      "kcal": 237.5,
      "protein": 12.5,
      "fat": 12.5,
      "carb": 17.5,
      "sugar": 1.9,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "双层猪柳蛋堡",
      "brand": "麦当劳",
      "category": "早餐",
      "defaultWeight": 195,
      "kcal": 266.7,
      "protein": 14.4,
      "fat": 16.4,
      "carb": 15.4,
      "sugar": 2.1,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "热香饼",
      "brand": "麦当劳",
      "category": "早餐",
      "defaultWeight": 55,
      "kcal": 236.4,
      "protein": 5.5,
      "fat": 7.3,
      "carb": 38.2,
      "sugar": 14.5,
      "aliases": [
        "松饼"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "热香饼2份",
      "brand": "麦当劳",
      "category": "早餐",
      "defaultWeight": 110,
      "kcal": 236.4,
      "protein": 5.5,
      "fat": 7.3,
      "carb": 38.2,
      "sugar": 14.5,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "脆薯饼",
      "brand": "麦当劳",
      "category": "早餐",
      "defaultWeight": 65,
      "kcal": 230.8,
      "protein": 3.1,
      "fat": 13.8,
      "carb": 23.1,
      "sugar": 0,
      "aliases": [
        "Hash Brown"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "脆薯饼2份",
      "brand": "麦当劳",
      "category": "早餐",
      "defaultWeight": 130,
      "kcal": 230.8,
      "protein": 3.1,
      "fat": 13.8,
      "carb": 23.1,
      "sugar": 0,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "优品豆浆（中份）",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 30,
      "protein": 1.5,
      "fat": 1,
      "carb": 4,
      "sugar": 2,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "优品豆浆(中)",
        "优品豆浆中份"
      ]
    },
  {
      "name": "麦当劳可乐（中份）",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 45,
      "protein": 0,
      "fat": 0,
      "carb": 11.3,
      "sugar": 11.3,
      "aliases": [
        "可口可乐(中)",
        "可乐(中)",
        "麦当劳可乐(中)",
        "可乐中份"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "麦当劳零度可乐（中份）",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "零度可乐(中)",
        "麦当劳零度可乐(中)",
        "零度可乐中份"
      ]
    },
  {
      "name": "麦当劳雪碧（中份）",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 45,
      "protein": 0,
      "fat": 0,
      "carb": 11.3,
      "sugar": 11.3,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "雪碧(中)",
        "麦当劳雪碧(中)",
        "雪碧中份"
      ]
    },
  {
      "name": "芬达（中份）",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 47.5,
      "protein": 0,
      "fat": 0,
      "carb": 12,
      "sugar": 11.8,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "芬达(中)",
        "芬达中份"
      ]
    },
  {
      "name": "美汁源橙橙",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 450,
      "kcal": 40,
      "protein": 0.2,
      "fat": 0,
      "carb": 9.8,
      "sugar": 8.9,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "纯牛奶",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 250,
      "kcal": 66,
      "protein": 3.2,
      "fat": 3.6,
      "carb": 4.8,
      "sugar": 4.8,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "麦当劳纯悦水",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 550,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "纯悦水"
      ]
    },
  {
      "name": "锡兰红茶",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "咖啡（小份）",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 240,
      "kcal": 2.1,
      "protein": 0,
      "fat": 0,
      "carb": 0.4,
      "sugar": 0,
      "aliases": [
        "美式(小)",
        "咖啡(小)",
        "咖啡小份"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "麦当劳咖啡（中份）",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 360,
      "kcal": 2.2,
      "protein": 0,
      "fat": 0,
      "carb": 0.3,
      "sugar": 0,
      "aliases": [
        "美式(中)",
        "咖啡(中)",
        "麦当劳咖啡(中)",
        "咖啡中份"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "咖啡（大份）",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 480,
      "kcal": 2.1,
      "protein": 0,
      "fat": 0,
      "carb": 0.4,
      "sugar": 0,
      "aliases": [
        "美式(大)",
        "咖啡(大)",
        "咖啡大份"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "麦当劳拿铁（中份）",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 360,
      "kcal": 41.7,
      "protein": 2.2,
      "fat": 1.9,
      "carb": 3.9,
      "sugar": 3.3,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "拿铁(中)",
        "麦当劳拿铁(中)",
        "拿铁中份"
      ]
    },
  {
      "name": "拿铁（大份）",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 480,
      "kcal": 41.7,
      "protein": 2.1,
      "fat": 1.9,
      "carb": 4,
      "sugar": 3.3,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "拿铁(大)",
        "拿铁大份"
      ]
    },
  {
      "name": "卡布奇诺（中份）",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 360,
      "kcal": 36.1,
      "protein": 1.9,
      "fat": 1.7,
      "carb": 3.6,
      "sugar": 2.8,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "卡布奇诺(中)",
        "卡布奇诺中份"
      ]
    },
  {
      "name": "摩卡（中份）",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 360,
      "kcal": 61.1,
      "protein": 2.2,
      "fat": 2.8,
      "carb": 7.8,
      "sugar": 6.7,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "摩卡(中)",
        "摩卡中份"
      ]
    },
  {
      "name": "热巧克力（中份）",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 360,
      "kcal": 69.4,
      "protein": 2.2,
      "fat": 3.3,
      "carb": 8.9,
      "sugar": 7.8,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "热巧克力(中)",
        "热巧克力中份"
      ]
    },
  {
      "name": "麦炫酷(可乐)",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 50,
      "protein": 0.5,
      "fat": 1,
      "carb": 9.5,
      "sugar": 9,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "麦炫酷(雪碧)",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 50,
      "protein": 0.5,
      "fat": 1,
      "carb": 9.5,
      "sugar": 9,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "麦炫酷(巧克力)",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 70,
      "protein": 2,
      "fat": 3,
      "carb": 9,
      "sugar": 8,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "麦炫酷(草莓)",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 65,
      "protein": 1.5,
      "fat": 2,
      "carb": 10,
      "sugar": 9,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "双层板烧鸡腿堡",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 230,
      "kcal": 234.8,
      "protein": 13.9,
      "fat": 10.4,
      "carb": 20.9,
      "sugar": 2.6,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "培根安格斯厚牛堡",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 260,
      "kcal": 238.5,
      "protein": 14.6,
      "fat": 13.8,
      "carb": 16.2,
      "sugar": 2.3,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "芝士安格斯厚牛堡",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 250,
      "kcal": 236,
      "protein": 14.4,
      "fat": 13.6,
      "carb": 16,
      "sugar": 2,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "双层吉士双牛堡",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 200,
      "kcal": 260,
      "protein": 16,
      "fat": 15,
      "carb": 16,
      "sugar": 3,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "麦辣双鸡堡",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 200,
      "kcal": 240,
      "protein": 13,
      "fat": 11,
      "carb": 21,
      "sugar": 3,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "麦辣鸡腿汉堡",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 193,
      "kcal": 251.3,
      "protein": 12.4,
      "fat": 11.4,
      "carb": 18.1,
      "sugar": 3.1,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "开心乐园汉堡",
      "brand": "麦当劳",
      "category": "汉堡",
      "defaultWeight": 95,
      "kcal": 242.1,
      "protein": 11.6,
      "fat": 9.5,
      "carb": 25.3,
      "sugar": 4.2,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "开心乐园麦乐鸡",
      "brand": "麦当劳",
      "category": "小食",
      "defaultWeight": 75,
      "kcal": 240,
      "protein": 14.7,
      "fat": 13.3,
      "carb": 14.7,
      "sugar": 0,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "开心乐园苹果片",
      "brand": "麦当劳",
      "category": "小食",
      "defaultWeight": 35,
      "kcal": 42.9,
      "protein": 0,
      "fat": 0,
      "carb": 11.4,
      "sugar": 8.6,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "开心乐园牛奶",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 200,
      "kcal": 65,
      "protein": 3,
      "fat": 3.5,
      "carb": 5,
      "sugar": 5,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "开心乐园果汁",
      "brand": "麦当劳",
      "category": "饮品",
      "defaultWeight": 200,
      "kcal": 45,
      "protein": 0,
      "fat": 0,
      "carb": 11,
      "sugar": 10,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "麦辣鸡腿堡套餐(中薯中可)",
      "brand": "麦当劳",
      "category": "套餐",
      "defaultWeight": 450,
      "kcal": 188.9,
      "protein": 7.8,
      "fat": 8.4,
      "carb": 21.1,
      "sugar": 7.8,
      "aliases": [
        "麦辣套餐"
      ],
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "板烧鸡腿堡套餐(中薯中可)",
      "brand": "麦当劳",
      "category": "套餐",
      "defaultWeight": 450,
      "kcal": 173.3,
      "protein": 7.6,
      "fat": 7.1,
      "carb": 19.6,
      "sugar": 7.1,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "巨无霸套餐(中薯中可)",
      "brand": "麦当劳",
      "category": "套餐",
      "defaultWeight": 480,
      "kcal": 191.7,
      "protein": 7.9,
      "fat": 8.8,
      "carb": 20.4,
      "sugar": 7.9,
      "dataSource": "麦当劳官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "吮指原味鸡",
      "brand": "肯德基",
      "category": "炸鸡",
      "defaultWeight": 120,
      "kcal": 233.3,
      "protein": 18.3,
      "fat": 15,
      "carb": 6.7,
      "sugar": 0,
      "aliases": [
        "原味鸡",
        "KFC原味鸡"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "炸鸡"
      ]
    },
  {
      "name": "黄金鸡块5块",
      "brand": "肯德基",
      "category": "小食",
      "defaultWeight": 80,
      "kcal": 250,
      "protein": 15,
      "fat": 15,
      "carb": 15,
      "sugar": 0,
      "aliases": [
        "黄金鸡块",
        "上校鸡块"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "黄金鸡块10块",
      "brand": "肯德基",
      "category": "小食",
      "defaultWeight": 160,
      "kcal": 250,
      "protein": 15,
      "fat": 15,
      "carb": 15,
      "sugar": 0,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "劲爆鸡米花（小份）",
      "brand": "肯德基",
      "category": "小食",
      "defaultWeight": 70,
      "kcal": 257.1,
      "protein": 14.3,
      "fat": 14.3,
      "carb": 20,
      "sugar": 0,
      "aliases": [
        "鸡米花",
        "劲爆鸡米花(小)",
        "劲爆鸡米花小份"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "劲爆鸡米花（大份）",
      "brand": "肯德基",
      "category": "小食",
      "defaultWeight": 140,
      "kcal": 257.1,
      "protein": 14.3,
      "fat": 14.3,
      "carb": 20,
      "sugar": 0,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "小食"
      ],
      "aliases": [
        "劲爆鸡米花(大)",
        "劲爆鸡米花大份"
      ]
    },
  {
      "name": "新奥尔良烤翅",
      "brand": "肯德基",
      "category": "小食",
      "defaultWeight": 85,
      "kcal": 211.8,
      "protein": 18.8,
      "fat": 11.8,
      "carb": 4.7,
      "sugar": 2.4,
      "aliases": [
        "奥尔良烤翅",
        "烤翅"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "新奥尔良烤翅2对",
      "brand": "肯德基",
      "category": "小食",
      "defaultWeight": 170,
      "kcal": 211.8,
      "protein": 18.8,
      "fat": 11.8,
      "carb": 4.7,
      "sugar": 2.4,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "香辣鸡翅2块",
      "brand": "肯德基",
      "category": "小食",
      "defaultWeight": 70,
      "kcal": 271.4,
      "protein": 17.1,
      "fat": 17.1,
      "carb": 11.4,
      "sugar": 0,
      "aliases": [
        "麦辣鸡翅KFC",
        "香辣鸡翅"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "热辣香骨鸡",
      "brand": "肯德基",
      "category": "小食",
      "defaultWeight": 90,
      "kcal": 244.4,
      "protein": 15.6,
      "fat": 15.6,
      "carb": 11.1,
      "sugar": 0,
      "aliases": [
        "香骨鸡"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "川蜀秘辛嫩牛五方",
      "brand": "肯德基",
      "category": "汉堡",
      "defaultWeight": 230,
      "kcal": 226.1,
      "protein": 12.2,
      "fat": 11.3,
      "carb": 16.5,
      "sugar": 2.2,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "新奥尔良烤鸡腿堡",
      "brand": "肯德基",
      "category": "汉堡",
      "defaultWeight": 195,
      "kcal": 215.4,
      "protein": 13.3,
      "fat": 8.2,
      "carb": 18.5,
      "sugar": 2.6,
      "aliases": [
        "新奥尔良烤堡"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "劲脆鸡腿堡",
      "brand": "肯德基",
      "category": "汉堡",
      "defaultWeight": 200,
      "kcal": 240,
      "protein": 12,
      "fat": 11,
      "carb": 19,
      "sugar": 2.5,
      "aliases": [
        "劲脆鸡腿"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "肯德基香辣鸡腿堡",
      "brand": "肯德基",
      "category": "汉堡",
      "defaultWeight": 200,
      "kcal": 245,
      "protein": 12,
      "fat": 11.5,
      "carb": 19,
      "sugar": 2.5,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "汉堡"
      ],
      "aliases": [
        "香辣鸡腿堡"
      ]
    },
  {
      "name": "培根肉霸堡",
      "brand": "肯德基",
      "category": "汉堡",
      "defaultWeight": 220,
      "kcal": 250,
      "protein": 13.6,
      "fat": 12.7,
      "carb": 18.2,
      "sugar": 2.7,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "双层嫩牛堡",
      "brand": "肯德基",
      "category": "汉堡",
      "defaultWeight": 210,
      "kcal": 252.4,
      "protein": 15.2,
      "fat": 13.3,
      "carb": 17.1,
      "sugar": 2.4,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "BBQ手撕猪肉堡",
      "brand": "肯德基",
      "category": "汉堡",
      "defaultWeight": 200,
      "kcal": 240,
      "protein": 12,
      "fat": 11,
      "carb": 21,
      "sugar": 4,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "田园脆鸡堡",
      "brand": "肯德基",
      "category": "汉堡",
      "defaultWeight": 180,
      "kcal": 211.1,
      "protein": 10,
      "fat": 8.9,
      "carb": 20,
      "sugar": 2.2,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "葡式蛋挞",
      "brand": "肯德基",
      "category": "甜品",
      "defaultWeight": 55,
      "kcal": 309.1,
      "protein": 5.5,
      "fat": 18.2,
      "carb": 29.1,
      "sugar": 18.2,
      "aliases": [
        "蛋挞",
        "KFC蛋挞"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "葡式蛋挞2只",
      "brand": "肯德基",
      "category": "甜品",
      "defaultWeight": 110,
      "kcal": 309.1,
      "protein": 5.5,
      "fat": 18.2,
      "carb": 29.1,
      "sugar": 18.2,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "红豆派",
      "brand": "肯德基",
      "category": "甜品",
      "defaultWeight": 75,
      "kcal": 320,
      "protein": 2.7,
      "fat": 16,
      "carb": 42.7,
      "sugar": 24,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "肯德基苹果派",
      "brand": "肯德基",
      "category": "甜品",
      "defaultWeight": 75,
      "kcal": 313.3,
      "protein": 2.7,
      "fat": 14.7,
      "carb": 44,
      "sugar": 22.7,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "甜品"
      ],
      "aliases": [
        "苹果派"
      ]
    },
  {
      "name": "肯德基圣代(原味)",
      "brand": "肯德基",
      "category": "甜品",
      "defaultWeight": 120,
      "kcal": 150,
      "protein": 3.3,
      "fat": 5,
      "carb": 23.3,
      "sugar": 18.3,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "甜品"
      ],
      "aliases": [
        "圣代(原味)"
      ]
    },
  {
      "name": "肯德基圣代(草莓)",
      "brand": "肯德基",
      "category": "甜品",
      "defaultWeight": 120,
      "kcal": 145.8,
      "protein": 2.5,
      "fat": 4.2,
      "carb": 25,
      "sugar": 20,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "甜品"
      ],
      "aliases": [
        "圣代(草莓)"
      ]
    },
  {
      "name": "肯德基圣代(巧克力)",
      "brand": "肯德基",
      "category": "甜品",
      "defaultWeight": 120,
      "kcal": 158.3,
      "protein": 3.3,
      "fat": 5.8,
      "carb": 23.3,
      "sugar": 18.3,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "甜品"
      ],
      "aliases": [
        "圣代(巧克力)"
      ]
    },
  {
      "name": "土豆泥",
      "brand": "肯德基",
      "category": "小食",
      "defaultWeight": 120,
      "kcal": 66.7,
      "protein": 1.7,
      "fat": 2.5,
      "carb": 10,
      "sugar": 0.8,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "醇香土豆泥",
      "brand": "肯德基",
      "category": "小食",
      "defaultWeight": 140,
      "kcal": 71.4,
      "protein": 2.1,
      "fat": 2.9,
      "carb": 10,
      "sugar": 0.7,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "玉米沙拉",
      "brand": "肯德基",
      "category": "小食",
      "defaultWeight": 100,
      "kcal": 70,
      "protein": 2,
      "fat": 2,
      "carb": 14,
      "sugar": 4,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "肯德基薯条（小份）",
      "brand": "肯德基",
      "category": "小食",
      "defaultWeight": 70,
      "kcal": 271.4,
      "protein": 4.3,
      "fat": 12.9,
      "carb": 35.7,
      "sugar": 0,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "小食"
      ],
      "aliases": [
        "薯条(小)",
        "肯德基薯条(小)",
        "薯条小份"
      ]
    },
  {
      "name": "肯德基薯条（中份）",
      "brand": "肯德基",
      "category": "小食",
      "defaultWeight": 110,
      "kcal": 272.7,
      "protein": 3.6,
      "fat": 13.6,
      "carb": 34.5,
      "sugar": 0,
      "aliases": [
        "薯条",
        "薯条(中)",
        "肯德基薯条(中)",
        "薯条中份"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "肯德基薯条（大份）",
      "brand": "肯德基",
      "category": "小食",
      "defaultWeight": 140,
      "kcal": 271.4,
      "protein": 3.6,
      "fat": 13.6,
      "carb": 34.3,
      "sugar": 0,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "小食"
      ],
      "aliases": [
        "薯条(大)",
        "肯德基薯条(大)",
        "薯条大份"
      ]
    },
  {
      "name": "上校鸡块",
      "brand": "肯德基",
      "category": "小食",
      "defaultWeight": 80,
      "kcal": 250,
      "protein": 15,
      "fat": 15,
      "carb": 15,
      "sugar": 0,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "老北京鸡肉卷",
      "brand": "肯德基",
      "category": "卷类",
      "defaultWeight": 180,
      "kcal": 233.3,
      "protein": 12.2,
      "fat": 10,
      "carb": 21.1,
      "sugar": 2.2,
      "aliases": [
        "鸡肉卷"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "卷类"
      ]
    },
  {
      "name": "墨西哥鸡肉卷",
      "brand": "肯德基",
      "category": "卷类",
      "defaultWeight": 175,
      "kcal": 228.6,
      "protein": 11.4,
      "fat": 9.1,
      "carb": 22.9,
      "sugar": 2.9,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "卷类"
      ]
    },
  {
      "name": "早餐厚蛋烧帕尼尼",
      "brand": "肯德基",
      "category": "早餐",
      "defaultWeight": 150,
      "kcal": 226.7,
      "protein": 10.7,
      "fat": 10.7,
      "carb": 21.3,
      "sugar": 2.7,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "培根蛋法风烧饼",
      "brand": "肯德基",
      "category": "早餐",
      "defaultWeight": 130,
      "kcal": 246.2,
      "protein": 10.8,
      "fat": 11.5,
      "carb": 26.2,
      "sugar": 2.3,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "肯德基皮蛋瘦肉粥",
      "brand": "肯德基",
      "category": "早餐",
      "defaultWeight": 300,
      "kcal": 60,
      "protein": 2.7,
      "fat": 1.3,
      "carb": 9.3,
      "sugar": 0.7,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "早餐"
      ],
      "aliases": [
        "皮蛋瘦肉粥"
      ]
    },
  {
      "name": "安心大油条",
      "brand": "肯德基",
      "category": "早餐",
      "defaultWeight": 70,
      "kcal": 314.3,
      "protein": 5.7,
      "fat": 17.1,
      "carb": 34.3,
      "sugar": 0,
      "aliases": [
        "油条"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "肯德基醇豆浆（中份）",
      "brand": "肯德基",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 27.5,
      "protein": 1.5,
      "fat": 0.8,
      "carb": 3.5,
      "sugar": 1.5,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "醇豆浆(中)",
        "肯德基醇豆浆(中)",
        "醇豆浆中份"
      ]
    },
  {
      "name": "百事可乐（中份）",
      "brand": "肯德基",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 45,
      "protein": 0,
      "fat": 0,
      "carb": 11.3,
      "sugar": 11.3,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "百事可乐(中)",
        "百事可乐中份"
      ]
    },
  {
      "name": "九珍果汁",
      "brand": "肯德基",
      "category": "饮品",
      "defaultWeight": 450,
      "kcal": 40,
      "protein": 0,
      "fat": 0,
      "carb": 9.8,
      "sugar": 8.9,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "经典咖啡（中份）",
      "brand": "肯德基",
      "category": "饮品",
      "defaultWeight": 360,
      "kcal": 2.2,
      "protein": 0,
      "fat": 0,
      "carb": 0.3,
      "sugar": 0,
      "aliases": [
        "美式",
        "经典咖啡(中)",
        "经典咖啡中份"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "肯德基拿铁（中份）",
      "brand": "肯德基",
      "category": "饮品",
      "defaultWeight": 360,
      "kcal": 41.7,
      "protein": 2.2,
      "fat": 1.9,
      "carb": 3.9,
      "sugar": 3.3,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "拿铁(中)",
        "肯德基拿铁(中)",
        "拿铁中份"
      ]
    },
  {
      "name": "肯德基全家桶",
      "brand": "肯德基",
      "category": "套餐",
      "defaultWeight": 1200,
      "kcal": 233.3,
      "protein": 13.3,
      "fat": 13.3,
      "carb": 15,
      "sugar": 1.7,
      "aliases": [
        "KFC全家桶",
        "全家桶"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "肯德基翅桶",
      "brand": "肯德基",
      "category": "套餐",
      "defaultWeight": 600,
      "kcal": 233.3,
      "protein": 13.3,
      "fat": 13.3,
      "carb": 15,
      "sugar": 1.7,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "套餐"
      ],
      "aliases": [
        "翅桶"
      ]
    },
  {
      "name": "秘汁全鸡",
      "brand": "肯德基",
      "category": "炸鸡",
      "defaultWeight": 450,
      "kcal": 217.8,
      "protein": 19.6,
      "fat": 11.6,
      "carb": 4.4,
      "sugar": 0.4,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "炸鸡"
      ]
    },
  {
      "name": "脆皮全鸡",
      "brand": "肯德基",
      "category": "炸鸡",
      "defaultWeight": 450,
      "kcal": 233.3,
      "protein": 20.4,
      "fat": 12.9,
      "carb": 4,
      "sugar": 0,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "炸鸡"
      ]
    },
  {
      "name": "塔可",
      "brand": "肯德基",
      "category": "小食",
      "defaultWeight": 85,
      "kcal": 223.5,
      "protein": 11.8,
      "fat": 11.8,
      "carb": 18.8,
      "sugar": 2.4,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "超级塔可",
      "brand": "肯德基",
      "category": "小食",
      "defaultWeight": 120,
      "kcal": 233.3,
      "protein": 11.7,
      "fat": 13.3,
      "carb": 18.3,
      "sugar": 2.5,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "嫩牛五方",
      "brand": "肯德基",
      "category": "汉堡",
      "defaultWeight": 220,
      "kcal": 227.3,
      "protein": 11.8,
      "fat": 10.9,
      "carb": 18.2,
      "sugar": 2.3,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "双层劲脆鸡腿堡",
      "brand": "肯德基",
      "category": "汉堡",
      "defaultWeight": 240,
      "kcal": 241.7,
      "protein": 13.3,
      "fat": 12.5,
      "carb": 17.5,
      "sugar": 2.1,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "双层香辣鸡腿堡",
      "brand": "肯德基",
      "category": "汉堡",
      "defaultWeight": 240,
      "kcal": 245.8,
      "protein": 13.3,
      "fat": 12.9,
      "carb": 17.5,
      "sugar": 2.1,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "芝士鸡肉帕尼尼",
      "brand": "肯德基",
      "category": "早餐",
      "defaultWeight": 140,
      "kcal": 221.4,
      "protein": 11.4,
      "fat": 10,
      "carb": 21.4,
      "sugar": 2.1,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "鸡肉帕尼尼",
      "brand": "肯德基",
      "category": "早餐",
      "defaultWeight": 130,
      "kcal": 215.4,
      "protein": 10.8,
      "fat": 9.2,
      "carb": 21.5,
      "sugar": 1.5,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "肯德基法风烧饼",
      "brand": "肯德基",
      "category": "早餐",
      "defaultWeight": 120,
      "kcal": 241.7,
      "protein": 10,
      "fat": 11.7,
      "carb": 25,
      "sugar": 1.7,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "早餐"
      ],
      "aliases": [
        "法风烧饼"
      ]
    },
  {
      "name": "现磨咖啡(热)",
      "brand": "肯德基",
      "category": "饮品",
      "defaultWeight": 360,
      "kcal": 2.2,
      "protein": 0,
      "fat": 0,
      "carb": 0.3,
      "sugar": 0,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "现磨咖啡(冰)",
      "brand": "肯德基",
      "category": "饮品",
      "defaultWeight": 360,
      "kcal": 2.2,
      "protein": 0,
      "fat": 0,
      "carb": 0.3,
      "sugar": 0,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "柠檬红茶",
      "brand": "肯德基",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 30,
      "protein": 0,
      "fat": 0,
      "carb": 7.5,
      "sugar": 7,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "雪顶咖啡",
      "brand": "肯德基",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 55,
      "protein": 1.5,
      "fat": 2,
      "carb": 8,
      "sugar": 6.5,
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "经典奶茶（中份）",
      "brand": "肯德基",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 44,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 7.6,
      "sugar": 6.4,
      "aliases": [
        "肯德基经典奶茶(中)",
        "经典奶茶(中)",
        "经典奶茶中份"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "经典奶茶（大份）",
      "brand": "肯德基",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 44.3,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 7.7,
      "sugar": 6.4,
      "aliases": [
        "肯德基经典奶茶(大)",
        "经典奶茶(大)",
        "经典奶茶大份"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "珍珠奶茶（中份）",
      "brand": "肯德基",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 50,
      "protein": 0.6,
      "fat": 1.4,
      "carb": 8.4,
      "sugar": 7.2,
      "aliases": [
        "肯德基珍珠奶茶(中)",
        "珍珠奶茶(中)",
        "珍珠奶茶中份"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "珍珠奶茶（大份）",
      "brand": "肯德基",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 50,
      "protein": 0.6,
      "fat": 1.4,
      "carb": 8.3,
      "sugar": 7.1,
      "aliases": [
        "肯德基珍珠奶茶(大)",
        "珍珠奶茶(大)",
        "珍珠奶茶大份"
      ],
      "dataSource": "肯德基官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "皇堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 270,
      "kcal": 244.4,
      "protein": 14.1,
      "fat": 14.8,
      "carb": 17.8,
      "sugar": 3,
      "aliases": [
        "Whopper",
        "汉堡王皇堡"
      ],
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "双层皇堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 350,
      "kcal": 257.1,
      "protein": 14.9,
      "fat": 16.6,
      "carb": 14.9,
      "sugar": 2.6,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "三层皇堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 430,
      "kcal": 265.1,
      "protein": 15.3,
      "fat": 17.7,
      "carb": 13,
      "sugar": 2.3,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "小皇堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 130,
      "kcal": 238.5,
      "protein": 12.3,
      "fat": 10.8,
      "carb": 21.5,
      "sugar": 3.8,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "双层小皇堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 180,
      "kcal": 238.9,
      "protein": 13.3,
      "fat": 12.2,
      "carb": 17.8,
      "sugar": 3.3,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "狠霸王牛堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 220,
      "kcal": 245.5,
      "protein": 14.5,
      "fat": 12.7,
      "carb": 18.2,
      "sugar": 2.7,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "双层狠霸王牛堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 280,
      "kcal": 242.9,
      "protein": 15,
      "fat": 13.6,
      "carb": 15.7,
      "sugar": 2.5,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "国王火烤鸡腿堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 200,
      "kcal": 225,
      "protein": 13,
      "fat": 9,
      "carb": 19,
      "sugar": 2.5,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "双层国王火烤鸡腿堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 260,
      "kcal": 223.1,
      "protein": 13.8,
      "fat": 10,
      "carb": 16.2,
      "sugar": 2.3,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "王道嫩香鸡块5块",
      "brand": "汉堡王",
      "category": "小食",
      "defaultWeight": 85,
      "kcal": 247.1,
      "protein": 16.5,
      "fat": 14.1,
      "carb": 16.5,
      "sugar": 0,
      "aliases": [
        "王道鸡块"
      ],
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "王道嫩香鸡块10块",
      "brand": "汉堡王",
      "category": "小食",
      "defaultWeight": 170,
      "kcal": 247.1,
      "protein": 16.5,
      "fat": 14.1,
      "carb": 16.5,
      "sugar": 0,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "霸王鸡条4条",
      "brand": "汉堡王",
      "category": "小食",
      "defaultWeight": 90,
      "kcal": 244.4,
      "protein": 15.6,
      "fat": 13.3,
      "carb": 17.8,
      "sugar": 0,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "霸王鸡条8条",
      "brand": "汉堡王",
      "category": "小食",
      "defaultWeight": 180,
      "kcal": 244.4,
      "protein": 15.6,
      "fat": 13.3,
      "carb": 17.8,
      "sugar": 0,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "王道鸡米花（小份）",
      "brand": "汉堡王",
      "category": "小食",
      "defaultWeight": 70,
      "kcal": 257.1,
      "protein": 14.3,
      "fat": 14.3,
      "carb": 20,
      "sugar": 0,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "小食"
      ],
      "aliases": [
        "王道鸡米花(小)",
        "王道鸡米花小份"
      ]
    },
  {
      "name": "王道鸡米花（大份）",
      "brand": "汉堡王",
      "category": "小食",
      "defaultWeight": 140,
      "kcal": 257.1,
      "protein": 14.3,
      "fat": 14.3,
      "carb": 20,
      "sugar": 0,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "小食"
      ],
      "aliases": [
        "王道鸡米花(大)",
        "王道鸡米花大份"
      ]
    },
  {
      "name": "薯霸王（小份）",
      "brand": "汉堡王",
      "category": "小食",
      "defaultWeight": 75,
      "kcal": 280,
      "protein": 4,
      "fat": 13.3,
      "carb": 37.3,
      "sugar": 0,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "小食"
      ],
      "aliases": [
        "薯霸王(小)",
        "薯霸王小份"
      ]
    },
  {
      "name": "薯霸王（中份）",
      "brand": "汉堡王",
      "category": "小食",
      "defaultWeight": 115,
      "kcal": 278.3,
      "protein": 3.5,
      "fat": 13,
      "carb": 36.5,
      "sugar": 0,
      "aliases": [
        "薯条",
        "薯霸王(中)",
        "薯霸王中份"
      ],
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "薯霸王（大份）",
      "brand": "汉堡王",
      "category": "小食",
      "defaultWeight": 140,
      "kcal": 278.6,
      "protein": 3.6,
      "fat": 13.6,
      "carb": 37.1,
      "sugar": 0,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "小食"
      ],
      "aliases": [
        "薯霸王(大)",
        "薯霸王大份"
      ]
    },
  {
      "name": "汉堡王洋葱圈",
      "brand": "汉堡王",
      "category": "小食",
      "defaultWeight": 80,
      "kcal": 250,
      "protein": 5,
      "fat": 15,
      "carb": 25,
      "sugar": 2.5,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "小食"
      ],
      "aliases": [
        "洋葱圈"
      ]
    },
  {
      "name": "霸王鸡盒",
      "brand": "汉堡王",
      "category": "小食",
      "defaultWeight": 200,
      "kcal": 240,
      "protein": 15,
      "fat": 14,
      "carb": 16,
      "sugar": 0,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "国王牛小堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 110,
      "kcal": 236.4,
      "protein": 12.7,
      "fat": 10.9,
      "carb": 21.8,
      "sugar": 3.6,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "国王鸡小堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 110,
      "kcal": 227.3,
      "protein": 11.8,
      "fat": 10,
      "carb": 23.6,
      "sugar": 3.6,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "培根国王堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 250,
      "kcal": 248,
      "protein": 14.4,
      "fat": 14.4,
      "carb": 17.6,
      "sugar": 2.8,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "芝士国王堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 240,
      "kcal": 245.8,
      "protein": 14.2,
      "fat": 14.2,
      "carb": 17.5,
      "sugar": 2.5,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "BBQ国王堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 250,
      "kcal": 240,
      "protein": 13.6,
      "fat": 13.6,
      "carb": 18.4,
      "sugar": 4,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "蘑菇国王堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 245,
      "kcal": 236.7,
      "protein": 13.1,
      "fat": 13.1,
      "carb": 18,
      "sugar": 2.4,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "双层培根国王堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 320,
      "kcal": 243.8,
      "protein": 15,
      "fat": 15,
      "carb": 15,
      "sugar": 2.5,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "双层芝士国王堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 310,
      "kcal": 241.9,
      "protein": 14.8,
      "fat": 14.8,
      "carb": 14.8,
      "sugar": 2.3,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "火烤鸡腿堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 195,
      "kcal": 215.4,
      "protein": 12.3,
      "fat": 8.2,
      "carb": 18.5,
      "sugar": 2.6,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "双层火烤鸡腿堡",
      "brand": "汉堡王",
      "category": "汉堡",
      "defaultWeight": 255,
      "kcal": 215.7,
      "protein": 13.3,
      "fat": 9.4,
      "carb": 15.7,
      "sugar": 2.4,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "国王早餐帕尼尼",
      "brand": "汉堡王",
      "category": "早餐",
      "defaultWeight": 150,
      "kcal": 226.7,
      "protein": 10.7,
      "fat": 10.7,
      "carb": 21.3,
      "sugar": 2.7,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "国王早餐卷",
      "brand": "汉堡王",
      "category": "早餐",
      "defaultWeight": 160,
      "kcal": 225,
      "protein": 11.3,
      "fat": 11.3,
      "carb": 18.8,
      "sugar": 1.9,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "国王早餐堡",
      "brand": "汉堡王",
      "category": "早餐",
      "defaultWeight": 140,
      "kcal": 228.6,
      "protein": 10.7,
      "fat": 10.7,
      "carb": 20,
      "sugar": 2.9,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "国王早餐全餐",
      "brand": "汉堡王",
      "category": "早餐",
      "defaultWeight": 350,
      "kcal": 194.3,
      "protein": 9.1,
      "fat": 10.3,
      "carb": 16.6,
      "sugar": 2.3,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "汉堡王可乐（中份）",
      "brand": "汉堡王",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 45,
      "protein": 0,
      "fat": 0,
      "carb": 11.3,
      "sugar": 11.3,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "可乐(中)",
        "汉堡王可乐(中)",
        "可乐中份"
      ]
    },
  {
      "name": "汉堡王零度可乐（中份）",
      "brand": "汉堡王",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "零度可乐(中)",
        "汉堡王零度可乐(中)",
        "零度可乐中份"
      ]
    },
  {
      "name": "汉堡王雪碧（中份）",
      "brand": "汉堡王",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 45,
      "protein": 0,
      "fat": 0,
      "carb": 11.3,
      "sugar": 11.3,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "雪碧(中)",
        "汉堡王雪碧(中)",
        "雪碧中份"
      ]
    },
  {
      "name": "美汁源",
      "brand": "汉堡王",
      "category": "饮品",
      "defaultWeight": 450,
      "kcal": 40,
      "protein": 0,
      "fat": 0,
      "carb": 9.8,
      "sugar": 8.9,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "汉堡王纯悦水",
      "brand": "汉堡王",
      "category": "饮品",
      "defaultWeight": 550,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "纯悦水"
      ]
    },
  {
      "name": "热咖啡（中份）",
      "brand": "汉堡王",
      "category": "饮品",
      "defaultWeight": 360,
      "kcal": 2.2,
      "protein": 0,
      "fat": 0,
      "carb": 0.3,
      "sugar": 0,
      "aliases": [
        "美式",
        "热咖啡(中)",
        "热咖啡中份"
      ],
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "饮品"
      ]
    },
  {
      "name": "汉堡王拿铁（中份）",
      "brand": "汉堡王",
      "category": "饮品",
      "defaultWeight": 360,
      "kcal": 41.7,
      "protein": 2.2,
      "fat": 1.9,
      "carb": 3.9,
      "sugar": 3.3,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "拿铁(中)",
        "汉堡王拿铁(中)",
        "拿铁中份"
      ]
    },
  {
      "name": "冰咖啡（中份）",
      "brand": "汉堡王",
      "category": "饮品",
      "defaultWeight": 360,
      "kcal": 2.2,
      "protein": 0,
      "fat": 0,
      "carb": 0.3,
      "sugar": 0,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "冰咖啡(中)",
        "冰咖啡中份"
      ]
    },
  {
      "name": "冰拿铁（中份）",
      "brand": "汉堡王",
      "category": "饮品",
      "defaultWeight": 360,
      "kcal": 41.7,
      "protein": 2.2,
      "fat": 1.9,
      "carb": 3.9,
      "sugar": 3.3,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "冰拿铁(中)",
        "冰拿铁中份"
      ]
    },
  {
      "name": "汉堡王圣代(原味)",
      "brand": "汉堡王",
      "category": "甜品",
      "defaultWeight": 120,
      "kcal": 150,
      "protein": 3.3,
      "fat": 5,
      "carb": 23.3,
      "sugar": 18.3,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "甜品"
      ],
      "aliases": [
        "圣代(原味)"
      ]
    },
  {
      "name": "汉堡王圣代(巧克力)",
      "brand": "汉堡王",
      "category": "甜品",
      "defaultWeight": 120,
      "kcal": 158.3,
      "protein": 3.3,
      "fat": 5.8,
      "carb": 23.3,
      "sugar": 18.3,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "甜品"
      ],
      "aliases": [
        "圣代(巧克力)"
      ]
    },
  {
      "name": "汉堡王苹果派",
      "brand": "汉堡王",
      "category": "甜品",
      "defaultWeight": 75,
      "kcal": 313.3,
      "protein": 2.7,
      "fat": 14.7,
      "carb": 44,
      "sugar": 22.7,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "甜品"
      ],
      "aliases": [
        "苹果派"
      ]
    },
  {
      "name": "国王桶",
      "brand": "汉堡王",
      "category": "套餐",
      "defaultWeight": 1000,
      "kcal": 240,
      "protein": 14,
      "fat": 14,
      "carb": 16,
      "sugar": 2,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "皇堡套餐",
      "brand": "汉堡王",
      "category": "套餐",
      "defaultWeight": 450,
      "kcal": 200,
      "protein": 9.3,
      "fat": 9.3,
      "carb": 21.1,
      "sugar": 7.8,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "狠霸王套餐",
      "brand": "汉堡王",
      "category": "套餐",
      "defaultWeight": 450,
      "kcal": 195.6,
      "protein": 8.9,
      "fat": 8.9,
      "carb": 20.4,
      "sugar": 7.6,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "国王小食盒",
      "brand": "汉堡王",
      "category": "小食",
      "defaultWeight": 250,
      "kcal": 232,
      "protein": 13.6,
      "fat": 12.8,
      "carb": 19.2,
      "sugar": 1.6,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "国王翅盒",
      "brand": "汉堡王",
      "category": "小食",
      "defaultWeight": 200,
      "kcal": 230,
      "protein": 14,
      "fat": 14,
      "carb": 12,
      "sugar": 0,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "国王堡双人餐",
      "brand": "汉堡王",
      "category": "套餐",
      "defaultWeight": 800,
      "kcal": 225,
      "protein": 12.5,
      "fat": 12.5,
      "carb": 15,
      "sugar": 3.1,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "国王堡三人餐",
      "brand": "汉堡王",
      "category": "套餐",
      "defaultWeight": 1200,
      "kcal": 225,
      "protein": 12.5,
      "fat": 12.5,
      "carb": 15,
      "sugar": 3.2,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "国王堡四人餐",
      "brand": "汉堡王",
      "category": "套餐",
      "defaultWeight": 1600,
      "kcal": 225,
      "protein": 12.5,
      "fat": 12.5,
      "carb": 15,
      "sugar": 3.1,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "国王堡五人餐",
      "brand": "汉堡王",
      "category": "套餐",
      "defaultWeight": 2000,
      "kcal": 225,
      "protein": 12.5,
      "fat": 12.5,
      "carb": 15,
      "sugar": 3.1,
      "dataSource": "汉堡王官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "中国汉堡(香辣)",
      "brand": "塔斯汀",
      "category": "汉堡",
      "defaultWeight": 180,
      "kcal": 233.3,
      "protein": 12.2,
      "fat": 10,
      "carb": 21.1,
      "sugar": 2.8,
      "aliases": [
        "塔斯汀中国汉堡"
      ],
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "中国汉堡(板烧)",
      "brand": "塔斯汀",
      "category": "汉堡",
      "defaultWeight": 175,
      "kcal": 228.6,
      "protein": 13.7,
      "fat": 8,
      "carb": 20.6,
      "sugar": 2.3,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "中国汉堡(培根)",
      "brand": "塔斯汀",
      "category": "汉堡",
      "defaultWeight": 190,
      "kcal": 236.8,
      "protein": 12.6,
      "fat": 10.5,
      "carb": 20,
      "sugar": 2.6,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "中国汉堡(双层)",
      "brand": "塔斯汀",
      "category": "汉堡",
      "defaultWeight": 230,
      "kcal": 234.8,
      "protein": 13.9,
      "fat": 11.3,
      "carb": 18.3,
      "sugar": 2.6,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "香辣鸡腿中国堡",
      "brand": "塔斯汀",
      "category": "汉堡",
      "defaultWeight": 195,
      "kcal": 235.9,
      "protein": 12.3,
      "fat": 10.3,
      "carb": 19.5,
      "sugar": 2.6,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "板烧鸡腿中国堡",
      "brand": "塔斯汀",
      "category": "汉堡",
      "defaultWeight": 190,
      "kcal": 221.1,
      "protein": 13.7,
      "fat": 7.4,
      "carb": 18.9,
      "sugar": 2.1,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "双层香辣堡",
      "brand": "塔斯汀",
      "category": "汉堡",
      "defaultWeight": 240,
      "kcal": 233.3,
      "protein": 13.3,
      "fat": 11.7,
      "carb": 17.5,
      "sugar": 2.5,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "双层板烧堡",
      "brand": "塔斯汀",
      "category": "汉堡",
      "defaultWeight": 235,
      "kcal": 221.3,
      "protein": 14.5,
      "fat": 9.4,
      "carb": 17,
      "sugar": 2.1,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "培根中国堡",
      "brand": "塔斯汀",
      "category": "汉堡",
      "defaultWeight": 200,
      "kcal": 240,
      "protein": 13,
      "fat": 11,
      "carb": 20,
      "sugar": 3,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "芝士中国堡",
      "brand": "塔斯汀",
      "category": "汉堡",
      "defaultWeight": 195,
      "kcal": 235.9,
      "protein": 12.3,
      "fat": 10.3,
      "carb": 19.5,
      "sugar": 2.6,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "黑椒牛中国堡",
      "brand": "塔斯汀",
      "category": "汉堡",
      "defaultWeight": 210,
      "kcal": 238.1,
      "protein": 13.3,
      "fat": 11.4,
      "carb": 19,
      "sugar": 2.4,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "藤椒鸡中国堡",
      "brand": "塔斯汀",
      "category": "汉堡",
      "defaultWeight": 185,
      "kcal": 237.8,
      "protein": 13,
      "fat": 9.7,
      "carb": 20.5,
      "sugar": 2.2,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "奥尔良鸡中国堡",
      "brand": "塔斯汀",
      "category": "汉堡",
      "defaultWeight": 185,
      "kcal": 232.4,
      "protein": 14.1,
      "fat": 8.6,
      "carb": 19.5,
      "sugar": 2.2,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "手撕鸡中国堡",
      "brand": "塔斯汀",
      "category": "汉堡",
      "defaultWeight": 190,
      "kcal": 236.8,
      "protein": 13.7,
      "fat": 9.5,
      "carb": 20,
      "sugar": 2.6,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "北京烤鸭中国堡",
      "brand": "塔斯汀",
      "category": "汉堡",
      "defaultWeight": 200,
      "kcal": 240,
      "protein": 12,
      "fat": 11,
      "carb": 21,
      "sugar": 3,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "小龙虾中国堡",
      "brand": "塔斯汀",
      "category": "汉堡",
      "defaultWeight": 195,
      "kcal": 241,
      "protein": 11.3,
      "fat": 10.3,
      "carb": 22.6,
      "sugar": 2.6,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "塔塔鸡块5块",
      "brand": "塔斯汀",
      "category": "小食",
      "defaultWeight": 85,
      "kcal": 247.1,
      "protein": 16.5,
      "fat": 14.1,
      "carb": 16.5,
      "sugar": 0,
      "aliases": [
        "塔塔鸡块"
      ],
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "塔塔鸡块10块",
      "brand": "塔斯汀",
      "category": "小食",
      "defaultWeight": 170,
      "kcal": 247.1,
      "protein": 16.5,
      "fat": 14.1,
      "carb": 16.5,
      "sugar": 0,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "塔塔鸡米花（小份）",
      "brand": "塔斯汀",
      "category": "小食",
      "defaultWeight": 70,
      "kcal": 257.1,
      "protein": 14.3,
      "fat": 14.3,
      "carb": 20,
      "sugar": 0,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "小食"
      ],
      "aliases": [
        "塔塔鸡米花(小)",
        "塔塔鸡米花小份"
      ]
    },
  {
      "name": "塔塔鸡米花（大份）",
      "brand": "塔斯汀",
      "category": "小食",
      "defaultWeight": 140,
      "kcal": 257.1,
      "protein": 14.3,
      "fat": 14.3,
      "carb": 20,
      "sugar": 0,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "小食"
      ],
      "aliases": [
        "塔塔鸡米花(大)",
        "塔塔鸡米花大份"
      ]
    },
  {
      "name": "塔塔鸡翅2块",
      "brand": "塔斯汀",
      "category": "小食",
      "defaultWeight": 70,
      "kcal": 271.4,
      "protein": 17.1,
      "fat": 17.1,
      "carb": 11.4,
      "sugar": 0,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "塔塔鸡翅4块",
      "brand": "塔斯汀",
      "category": "小食",
      "defaultWeight": 140,
      "kcal": 271.4,
      "protein": 17.1,
      "fat": 17.1,
      "carb": 11.4,
      "sugar": 0,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "塔塔鸡条",
      "brand": "塔斯汀",
      "category": "小食",
      "defaultWeight": 90,
      "kcal": 244.4,
      "protein": 15.6,
      "fat": 13.3,
      "carb": 17.8,
      "sugar": 0,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "塔塔薯条（小份）",
      "brand": "塔斯汀",
      "category": "小食",
      "defaultWeight": 75,
      "kcal": 280,
      "protein": 4,
      "fat": 13.3,
      "carb": 37.3,
      "sugar": 0,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "小食"
      ],
      "aliases": [
        "塔塔薯条(小)",
        "塔塔薯条小份"
      ]
    },
  {
      "name": "塔塔薯条（中份）",
      "brand": "塔斯汀",
      "category": "小食",
      "defaultWeight": 115,
      "kcal": 278.3,
      "protein": 3.5,
      "fat": 13,
      "carb": 36.5,
      "sugar": 0,
      "aliases": [
        "薯条",
        "塔塔薯条(中)",
        "塔塔薯条中份"
      ],
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "塔塔薯条（大份）",
      "brand": "塔斯汀",
      "category": "小食",
      "defaultWeight": 140,
      "kcal": 278.6,
      "protein": 3.6,
      "fat": 13.6,
      "carb": 37.1,
      "sugar": 0,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "小食"
      ],
      "aliases": [
        "塔塔薯条(大)",
        "塔塔薯条大份"
      ]
    },
  {
      "name": "塔塔洋葱圈",
      "brand": "塔斯汀",
      "category": "小食",
      "defaultWeight": 80,
      "kcal": 250,
      "protein": 5,
      "fat": 15,
      "carb": 25,
      "sugar": 2.5,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "塔塔蛋挞",
      "brand": "塔斯汀",
      "category": "甜品",
      "defaultWeight": 55,
      "kcal": 309.1,
      "protein": 5.5,
      "fat": 18.2,
      "carb": 29.1,
      "sugar": 18.2,
      "aliases": [
        "蛋挞"
      ],
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "塔塔蛋挞2只",
      "brand": "塔斯汀",
      "category": "甜品",
      "defaultWeight": 110,
      "kcal": 309.1,
      "protein": 5.5,
      "fat": 18.2,
      "carb": 29.1,
      "sugar": 18.2,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "塔塔圣代(原味)",
      "brand": "塔斯汀",
      "category": "甜品",
      "defaultWeight": 120,
      "kcal": 150,
      "protein": 3.3,
      "fat": 5,
      "carb": 23.3,
      "sugar": 18.3,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "塔塔圣代(草莓)",
      "brand": "塔斯汀",
      "category": "甜品",
      "defaultWeight": 120,
      "kcal": 145.8,
      "protein": 2.5,
      "fat": 4.2,
      "carb": 25,
      "sugar": 20,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "塔塔可乐（中份）",
      "brand": "塔斯汀",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 45,
      "protein": 0,
      "fat": 0,
      "carb": 11.3,
      "sugar": 11.3,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "塔塔可乐(中)",
        "塔塔可乐中份"
      ]
    },
  {
      "name": "塔塔零度（中份）",
      "brand": "塔斯汀",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "塔塔零度(中)",
        "塔塔零度中份"
      ]
    },
  {
      "name": "塔塔柠檬茶（中份）",
      "brand": "塔斯汀",
      "category": "饮品",
      "defaultWeight": 500,
      "kcal": 30,
      "protein": 0,
      "fat": 0,
      "carb": 7.2,
      "sugar": 6.4,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "塔塔柠檬茶(中)",
        "塔塔柠檬茶中份"
      ]
    },
  {
      "name": "塔塔奶茶（中份）",
      "brand": "塔斯汀",
      "category": "饮品",
      "defaultWeight": 500,
      "kcal": 44,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 7.6,
      "sugar": 6.4,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "塔塔奶茶(中)",
        "塔塔奶茶中份"
      ]
    },
  {
      "name": "塔塔咖啡（中份）",
      "brand": "塔斯汀",
      "category": "饮品",
      "defaultWeight": 360,
      "kcal": 2.2,
      "protein": 0,
      "fat": 0,
      "carb": 0.3,
      "sugar": 0,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "塔塔咖啡(中)",
        "塔塔咖啡中份"
      ]
    },
  {
      "name": "塔塔拿铁（中份）",
      "brand": "塔斯汀",
      "category": "饮品",
      "defaultWeight": 360,
      "kcal": 41.7,
      "protein": 2.2,
      "fat": 1.9,
      "carb": 3.9,
      "sugar": 3.3,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "塔塔拿铁(中)",
        "塔塔拿铁中份"
      ]
    },
  {
      "name": "中国堡套餐",
      "brand": "塔斯汀",
      "category": "套餐",
      "defaultWeight": 450,
      "kcal": 188.9,
      "protein": 7.8,
      "fat": 7.8,
      "carb": 21.1,
      "sugar": 7.8,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "双人中国堡餐",
      "brand": "塔斯汀",
      "category": "套餐",
      "defaultWeight": 800,
      "kcal": 200,
      "protein": 8.8,
      "fat": 8.8,
      "carb": 15,
      "sugar": 3.8,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "三人中国堡餐",
      "brand": "塔斯汀",
      "category": "套餐",
      "defaultWeight": 1200,
      "kcal": 200,
      "protein": 8.8,
      "fat": 8.8,
      "carb": 15,
      "sugar": 3.8,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "塔塔翅桶",
      "brand": "塔斯汀",
      "category": "小食",
      "defaultWeight": 300,
      "kcal": 226.7,
      "protein": 16,
      "fat": 16,
      "carb": 10.7,
      "sugar": 0,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "塔塔鸡盒",
      "brand": "塔斯汀",
      "category": "小食",
      "defaultWeight": 250,
      "kcal": 232,
      "protein": 14.4,
      "fat": 12.8,
      "carb": 16,
      "sugar": 0,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "塔塔全鸡",
      "brand": "塔斯汀",
      "category": "炸鸡",
      "defaultWeight": 450,
      "kcal": 217.8,
      "protein": 19.6,
      "fat": 11.6,
      "carb": 4.4,
      "sugar": 0.4,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "炸鸡"
      ]
    },
  {
      "name": "塔塔半鸡",
      "brand": "塔斯汀",
      "category": "炸鸡",
      "defaultWeight": 225,
      "kcal": 217.8,
      "protein": 19.6,
      "fat": 11.6,
      "carb": 4.4,
      "sugar": 0.4,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "炸鸡"
      ]
    },
  {
      "name": "塔塔手枪腿",
      "brand": "塔斯汀",
      "category": "炸鸡",
      "defaultWeight": 180,
      "kcal": 233.3,
      "protein": 20,
      "fat": 13.3,
      "carb": 4.4,
      "sugar": 0,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "炸鸡"
      ]
    },
  {
      "name": "塔塔琵琶腿",
      "brand": "塔斯汀",
      "category": "炸鸡",
      "defaultWeight": 120,
      "kcal": 233.3,
      "protein": 20,
      "fat": 13.3,
      "carb": 5,
      "sugar": 0,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "炸鸡"
      ]
    },
  {
      "name": "塔塔鸡排",
      "brand": "塔斯汀",
      "category": "小食",
      "defaultWeight": 120,
      "kcal": 250,
      "protein": 16.7,
      "fat": 13.3,
      "carb": 15,
      "sugar": 0,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "塔塔鸡排堡",
      "brand": "塔斯汀",
      "category": "汉堡",
      "defaultWeight": 200,
      "kcal": 240,
      "protein": 13,
      "fat": 11,
      "carb": 20,
      "sugar": 2.5,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "塔塔早餐堡",
      "brand": "塔斯汀",
      "category": "早餐",
      "defaultWeight": 140,
      "kcal": 228.6,
      "protein": 10.7,
      "fat": 10.7,
      "carb": 20,
      "sugar": 2.9,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "塔塔早餐卷",
      "brand": "塔斯汀",
      "category": "早餐",
      "defaultWeight": 150,
      "kcal": 226.7,
      "protein": 10.7,
      "fat": 10.7,
      "carb": 20,
      "sugar": 2,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "塔塔早餐帕尼尼",
      "brand": "塔斯汀",
      "category": "早餐",
      "defaultWeight": 145,
      "kcal": 227.6,
      "protein": 10.3,
      "fat": 10.3,
      "carb": 20.7,
      "sugar": 2.1,
      "dataSource": "塔斯汀官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "全鸡",
      "brand": "华莱士",
      "category": "炸鸡",
      "defaultWeight": 450,
      "kcal": 211.1,
      "protein": 19.1,
      "fat": 11.1,
      "carb": 4,
      "sugar": 0,
      "aliases": [
        "华莱士全鸡"
      ],
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "炸鸡"
      ]
    },
  {
      "name": "半鸡",
      "brand": "华莱士",
      "category": "炸鸡",
      "defaultWeight": 225,
      "kcal": 211.1,
      "protein": 19.1,
      "fat": 11.1,
      "carb": 4,
      "sugar": 0,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "炸鸡"
      ]
    },
  {
      "name": "手枪腿",
      "brand": "华莱士",
      "category": "炸鸡",
      "defaultWeight": 180,
      "kcal": 222.2,
      "protein": 18.9,
      "fat": 12.2,
      "carb": 4.4,
      "sugar": 0,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "炸鸡"
      ]
    },
  {
      "name": "琵琶腿",
      "brand": "华莱士",
      "category": "炸鸡",
      "defaultWeight": 120,
      "kcal": 216.7,
      "protein": 18.3,
      "fat": 11.7,
      "carb": 5,
      "sugar": 0,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "炸鸡"
      ]
    },
  {
      "name": "华莱士香辣鸡腿堡",
      "brand": "华莱士",
      "category": "汉堡",
      "defaultWeight": 195,
      "kcal": 235.9,
      "protein": 12.3,
      "fat": 10.3,
      "carb": 19.5,
      "sugar": 2.6,
      "aliases": [
        "华莱士鸡腿堡",
        "香辣鸡腿堡"
      ],
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "华莱士板烧鸡腿堡",
      "brand": "华莱士",
      "category": "汉堡",
      "defaultWeight": 190,
      "kcal": 221.1,
      "protein": 13.7,
      "fat": 7.4,
      "carb": 18.9,
      "sugar": 2.1,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "汉堡"
      ],
      "aliases": [
        "板烧鸡腿堡"
      ]
    },
  {
      "name": "双层鸡腿堡",
      "brand": "华莱士",
      "category": "汉堡",
      "defaultWeight": 240,
      "kcal": 233.3,
      "protein": 13.3,
      "fat": 11.7,
      "carb": 17.5,
      "sugar": 2.5,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "培根鸡腿堡",
      "brand": "华莱士",
      "category": "汉堡",
      "defaultWeight": 200,
      "kcal": 240,
      "protein": 13,
      "fat": 11,
      "carb": 20,
      "sugar": 3,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "芝士鸡腿堡",
      "brand": "华莱士",
      "category": "汉堡",
      "defaultWeight": 195,
      "kcal": 235.9,
      "protein": 12.3,
      "fat": 10.3,
      "carb": 19.5,
      "sugar": 2.6,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "黑椒牛堡",
      "brand": "华莱士",
      "category": "汉堡",
      "defaultWeight": 210,
      "kcal": 238.1,
      "protein": 13.3,
      "fat": 11.4,
      "carb": 19,
      "sugar": 2.4,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "双层牛堡",
      "brand": "华莱士",
      "category": "汉堡",
      "defaultWeight": 260,
      "kcal": 238.5,
      "protein": 13.8,
      "fat": 12.3,
      "carb": 16.9,
      "sugar": 2.3,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "鸡排堡",
      "brand": "华莱士",
      "category": "汉堡",
      "defaultWeight": 200,
      "kcal": 240,
      "protein": 13,
      "fat": 11,
      "carb": 20,
      "sugar": 2.5,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "鸡米花（小份）",
      "brand": "华莱士",
      "category": "小食",
      "defaultWeight": 70,
      "kcal": 257.1,
      "protein": 14.3,
      "fat": 14.3,
      "carb": 20,
      "sugar": 0,
      "aliases": [
        "鸡米花",
        "鸡米花(小)",
        "鸡米花小份"
      ],
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "鸡米花（大份）",
      "brand": "华莱士",
      "category": "小食",
      "defaultWeight": 140,
      "kcal": 257.1,
      "protein": 14.3,
      "fat": 14.3,
      "carb": 20,
      "sugar": 0,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "小食"
      ],
      "aliases": [
        "鸡米花(大)",
        "鸡米花大份"
      ]
    },
  {
      "name": "鸡块5块",
      "brand": "华莱士",
      "category": "小食",
      "defaultWeight": 85,
      "kcal": 247.1,
      "protein": 16.5,
      "fat": 14.1,
      "carb": 16.5,
      "sugar": 0,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "鸡块10块",
      "brand": "华莱士",
      "category": "小食",
      "defaultWeight": 170,
      "kcal": 247.1,
      "protein": 16.5,
      "fat": 14.1,
      "carb": 16.5,
      "sugar": 0,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "鸡翅2块",
      "brand": "华莱士",
      "category": "小食",
      "defaultWeight": 70,
      "kcal": 271.4,
      "protein": 17.1,
      "fat": 17.1,
      "carb": 11.4,
      "sugar": 0,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "鸡翅4块",
      "brand": "华莱士",
      "category": "小食",
      "defaultWeight": 140,
      "kcal": 271.4,
      "protein": 17.1,
      "fat": 17.1,
      "carb": 11.4,
      "sugar": 0,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "鸡排",
      "brand": "华莱士",
      "category": "小食",
      "defaultWeight": 120,
      "kcal": 250,
      "protein": 16.7,
      "fat": 13.3,
      "carb": 15,
      "sugar": 0,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "华莱士薯条（小份）",
      "brand": "华莱士",
      "category": "小食",
      "defaultWeight": 75,
      "kcal": 280,
      "protein": 4,
      "fat": 13.3,
      "carb": 37.3,
      "sugar": 0,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "小食"
      ],
      "aliases": [
        "薯条(小)",
        "华莱士薯条(小)",
        "薯条小份"
      ]
    },
  {
      "name": "华莱士薯条（中份）",
      "brand": "华莱士",
      "category": "小食",
      "defaultWeight": 115,
      "kcal": 278.3,
      "protein": 3.5,
      "fat": 13,
      "carb": 36.5,
      "sugar": 0,
      "aliases": [
        "薯条",
        "薯条(中)",
        "华莱士薯条(中)",
        "薯条中份"
      ],
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "华莱士薯条（大份）",
      "brand": "华莱士",
      "category": "小食",
      "defaultWeight": 140,
      "kcal": 278.6,
      "protein": 3.6,
      "fat": 13.6,
      "carb": 37.1,
      "sugar": 0,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "小食"
      ],
      "aliases": [
        "薯条(大)",
        "华莱士薯条(大)",
        "薯条大份"
      ]
    },
  {
      "name": "华莱士洋葱圈",
      "brand": "华莱士",
      "category": "小食",
      "defaultWeight": 80,
      "kcal": 250,
      "protein": 5,
      "fat": 15,
      "carb": 25,
      "sugar": 2.5,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "小食"
      ],
      "aliases": [
        "洋葱圈"
      ]
    },
  {
      "name": "蛋挞",
      "brand": "华莱士",
      "category": "甜品",
      "defaultWeight": 55,
      "kcal": 309.1,
      "protein": 5.5,
      "fat": 18.2,
      "carb": 29.1,
      "sugar": 18.2,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "蛋挞2只",
      "brand": "华莱士",
      "category": "甜品",
      "defaultWeight": 110,
      "kcal": 309.1,
      "protein": 5.5,
      "fat": 18.2,
      "carb": 29.1,
      "sugar": 18.2,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "华莱士圣代(原味)",
      "brand": "华莱士",
      "category": "甜品",
      "defaultWeight": 120,
      "kcal": 150,
      "protein": 3.3,
      "fat": 5,
      "carb": 23.3,
      "sugar": 18.3,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "甜品"
      ],
      "aliases": [
        "圣代(原味)"
      ]
    },
  {
      "name": "华莱士圣代(草莓)",
      "brand": "华莱士",
      "category": "甜品",
      "defaultWeight": 120,
      "kcal": 145.8,
      "protein": 2.5,
      "fat": 4.2,
      "carb": 25,
      "sugar": 20,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "甜品"
      ],
      "aliases": [
        "圣代(草莓)"
      ]
    },
  {
      "name": "华莱士可乐（中份）",
      "brand": "华莱士",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 45,
      "protein": 0,
      "fat": 0,
      "carb": 11.3,
      "sugar": 11.3,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "可乐(中)",
        "华莱士可乐(中)",
        "可乐中份"
      ]
    },
  {
      "name": "零度（中份）",
      "brand": "华莱士",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "零度(中)",
        "零度中份"
      ]
    },
  {
      "name": "柠檬茶（中份）",
      "brand": "华莱士",
      "category": "饮品",
      "defaultWeight": 500,
      "kcal": 30,
      "protein": 0,
      "fat": 0,
      "carb": 7.2,
      "sugar": 6.4,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "柠檬茶(中)",
        "柠檬茶中份"
      ]
    },
  {
      "name": "奶茶（中份）",
      "brand": "华莱士",
      "category": "饮品",
      "defaultWeight": 500,
      "kcal": 44,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 7.6,
      "sugar": 6.4,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "奶茶(中)",
        "奶茶中份"
      ]
    },
  {
      "name": "华莱士咖啡（中份）",
      "brand": "华莱士",
      "category": "饮品",
      "defaultWeight": 360,
      "kcal": 2.2,
      "protein": 0,
      "fat": 0,
      "carb": 0.3,
      "sugar": 0,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "咖啡(中)",
        "华莱士咖啡(中)",
        "咖啡中份"
      ]
    },
  {
      "name": "华莱士拿铁（中份）",
      "brand": "华莱士",
      "category": "饮品",
      "defaultWeight": 360,
      "kcal": 41.7,
      "protein": 2.2,
      "fat": 1.9,
      "carb": 3.9,
      "sugar": 3.3,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "拿铁(中)",
        "华莱士拿铁(中)",
        "拿铁中份"
      ]
    },
  {
      "name": "全鸡套餐",
      "brand": "华莱士",
      "category": "套餐",
      "defaultWeight": 600,
      "kcal": 200,
      "protein": 15,
      "fat": 10,
      "carb": 13.3,
      "sugar": 3.3,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "双人餐",
      "brand": "华莱士",
      "category": "套餐",
      "defaultWeight": 800,
      "kcal": 200,
      "protein": 8.8,
      "fat": 8.8,
      "carb": 15,
      "sugar": 3.8,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "三人餐",
      "brand": "华莱士",
      "category": "套餐",
      "defaultWeight": 1200,
      "kcal": 200,
      "protein": 8.8,
      "fat": 8.8,
      "carb": 15,
      "sugar": 3.8,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "华莱士翅桶",
      "brand": "华莱士",
      "category": "小食",
      "defaultWeight": 300,
      "kcal": 226.7,
      "protein": 16,
      "fat": 16,
      "carb": 10.7,
      "sugar": 0,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "小食"
      ],
      "aliases": [
        "翅桶"
      ]
    },
  {
      "name": "鸡盒",
      "brand": "华莱士",
      "category": "小食",
      "defaultWeight": 250,
      "kcal": 232,
      "protein": 14.4,
      "fat": 12.8,
      "carb": 16,
      "sugar": 0,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "早餐堡",
      "brand": "华莱士",
      "category": "早餐",
      "defaultWeight": 140,
      "kcal": 228.6,
      "protein": 10.7,
      "fat": 10.7,
      "carb": 20,
      "sugar": 2.9,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "早餐卷",
      "brand": "华莱士",
      "category": "早餐",
      "defaultWeight": 150,
      "kcal": 226.7,
      "protein": 10.7,
      "fat": 10.7,
      "carb": 20,
      "sugar": 2,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "早餐帕尼尼",
      "brand": "华莱士",
      "category": "早餐",
      "defaultWeight": 145,
      "kcal": 227.6,
      "protein": 10.3,
      "fat": 10.3,
      "carb": 20.7,
      "sugar": 2.1,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "厚蛋烧堡",
      "brand": "华莱士",
      "category": "早餐",
      "defaultWeight": 150,
      "kcal": 233.3,
      "protein": 10.7,
      "fat": 10.7,
      "carb": 21.3,
      "sugar": 2.7,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "华莱士法风烧饼",
      "brand": "华莱士",
      "category": "早餐",
      "defaultWeight": 130,
      "kcal": 230.8,
      "protein": 9.2,
      "fat": 10.8,
      "carb": 24.6,
      "sugar": 1.5,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "早餐"
      ],
      "aliases": [
        "法风烧饼"
      ]
    },
  {
      "name": "安心油条",
      "brand": "华莱士",
      "category": "早餐",
      "defaultWeight": 70,
      "kcal": 314.3,
      "protein": 5.7,
      "fat": 17.1,
      "carb": 34.3,
      "sugar": 0,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "早餐"
      ]
    },
  {
      "name": "华莱士皮蛋瘦肉粥",
      "brand": "华莱士",
      "category": "早餐",
      "defaultWeight": 300,
      "kcal": 60,
      "protein": 2.7,
      "fat": 1.3,
      "carb": 9.3,
      "sugar": 0.7,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "早餐"
      ],
      "aliases": [
        "皮蛋瘦肉粥"
      ]
    },
  {
      "name": "华莱士醇豆浆（中份）",
      "brand": "华莱士",
      "category": "饮品",
      "defaultWeight": 400,
      "kcal": 27.5,
      "protein": 1.5,
      "fat": 0.8,
      "carb": 3.5,
      "sugar": 1.5,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "饮品"
      ],
      "aliases": [
        "醇豆浆(中)",
        "华莱士醇豆浆(中)",
        "醇豆浆中份"
      ]
    },
  {
      "name": "热狗",
      "brand": "华莱士",
      "category": "小食",
      "defaultWeight": 100,
      "kcal": 280,
      "protein": 10,
      "fat": 18,
      "carb": 22,
      "sugar": 4,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "热狗堡",
      "brand": "华莱士",
      "category": "汉堡",
      "defaultWeight": 160,
      "kcal": 250,
      "protein": 10,
      "fat": 13.8,
      "carb": 20,
      "sugar": 3.1,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "双层热狗堡",
      "brand": "华莱士",
      "category": "汉堡",
      "defaultWeight": 200,
      "kcal": 250,
      "protein": 11,
      "fat": 14,
      "carb": 18,
      "sugar": 3,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "墨西哥卷",
      "brand": "华莱士",
      "category": "卷类",
      "defaultWeight": 175,
      "kcal": 228.6,
      "protein": 11.4,
      "fat": 9.1,
      "carb": 22.9,
      "sugar": 2.9,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "卷类"
      ]
    },
  {
      "name": "老北京卷",
      "brand": "华莱士",
      "category": "卷类",
      "defaultWeight": 180,
      "kcal": 233.3,
      "protein": 12.2,
      "fat": 10,
      "carb": 21.1,
      "sugar": 2.2,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "卷类"
      ]
    },
  {
      "name": "超级至尊堡",
      "brand": "华莱士",
      "category": "汉堡",
      "defaultWeight": 250,
      "kcal": 240,
      "protein": 13.6,
      "fat": 12.8,
      "carb": 18.4,
      "sugar": 2.8,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "汉堡"
      ]
    },
  {
      "name": "华莱士全家桶",
      "brand": "华莱士",
      "category": "套餐",
      "defaultWeight": 1200,
      "kcal": 233.3,
      "protein": 13.3,
      "fat": 13.3,
      "carb": 15,
      "sugar": 1.7,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "套餐"
      ],
      "aliases": [
        "全家桶"
      ]
    },
  {
      "name": "欢乐桶",
      "brand": "华莱士",
      "category": "套餐",
      "defaultWeight": 1000,
      "kcal": 230,
      "protein": 14,
      "fat": 14,
      "carb": 16,
      "sugar": 1.8,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "超值双人餐",
      "brand": "华莱士",
      "category": "套餐",
      "defaultWeight": 700,
      "kcal": 200,
      "protein": 8.6,
      "fat": 8.6,
      "carb": 15.7,
      "sugar": 3.6,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "超值三人餐",
      "brand": "华莱士",
      "category": "套餐",
      "defaultWeight": 1050,
      "kcal": 200,
      "protein": 8.6,
      "fat": 8.6,
      "carb": 15.7,
      "sugar": 3.6,
      "dataSource": "华莱士官网营养信息",
      "tags": [
        "套餐"
      ]
    },
  {
      "name": "瑞幸生椰拿铁",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.8,
      "sugar": 2.9,
      "aliases": [
        "生椰拿铁咖啡",
        "瑞幸咖啡生椰拿铁",
        "生椰拿铁"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸生椰拿铁(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "生椰拿铁咖啡",
        "瑞幸生椰拿铁",
        "瑞幸咖啡生椰拿铁(大杯)",
        "生椰拿铁(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸厚乳拿铁",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.8,
      "sugar": 2.9,
      "aliases": [
        "瑞幸咖啡厚乳拿铁",
        "厚乳拿铁"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸厚乳拿铁(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "瑞幸咖啡厚乳拿铁(大杯)",
        "厚乳拿铁(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸丝绒拿铁",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.8,
      "sugar": 2.9,
      "aliases": [
        "瑞幸咖啡丝绒拿铁",
        "丝绒拿铁"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸丝绒拿铁(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "瑞幸咖啡丝绒拿铁(大杯)",
        "丝绒拿铁(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸陨石拿铁",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.8,
      "sugar": 2.9,
      "aliases": [
        "瑞幸咖啡陨石拿铁",
        "陨石拿铁"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸陨石拿铁(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "瑞幸咖啡陨石拿铁(大杯)",
        "陨石拿铁(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸生酪拿铁",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.8,
      "sugar": 2.9,
      "aliases": [
        "瑞幸咖啡生酪拿铁",
        "生酪拿铁"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸生酪拿铁(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "瑞幸咖啡生酪拿铁(大杯)",
        "生酪拿铁(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "马斯卡彭生酪拿铁",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.8,
      "sugar": 2.9,
      "aliases": [
        "瑞幸咖啡马斯卡彭生酪拿铁",
        "马斯卡彭生酪拿铁"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "马斯卡彭生酪拿铁(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "瑞幸咖啡马斯卡彭生酪拿铁(大杯)",
        "马斯卡彭生酪拿铁(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸橙C美式",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 16.7,
      "protein": 0.2,
      "fat": 0,
      "carb": 3.8,
      "sugar": 3.3,
      "aliases": [
        "橙C美式",
        "瑞幸咖啡橙C美式"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸橙C美式(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 16.7,
      "protein": 0.2,
      "fat": 0,
      "carb": 3.7,
      "sugar": 3.3,
      "aliases": [
        "瑞幸橙C美式",
        "橙C美式",
        "瑞幸咖啡橙C美式(大杯)",
        "橙C美式(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸柚C美式",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 15.6,
      "protein": 0.2,
      "fat": 0,
      "carb": 3.5,
      "sugar": 3.1,
      "aliases": [
        "瑞幸咖啡柚C美式",
        "柚C美式"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸柚C美式(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 15.8,
      "protein": 0.2,
      "fat": 0,
      "carb": 3.5,
      "sugar": 3.2,
      "aliases": [
        "瑞幸柚C美式",
        "瑞幸咖啡柚C美式(大杯)",
        "柚C美式(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸柠C美式",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 14.6,
      "protein": 0.2,
      "fat": 0,
      "carb": 3.3,
      "sugar": 2.9,
      "aliases": [
        "瑞幸咖啡柠C美式",
        "柠C美式"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸柠C美式(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 14.7,
      "protein": 0.2,
      "fat": 0,
      "carb": 3.3,
      "sugar": 3,
      "aliases": [
        "瑞幸咖啡柠C美式(大杯)",
        "柠C美式(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "标准美式",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 1,
      "protein": 0,
      "fat": 0,
      "carb": 0.2,
      "sugar": 0,
      "aliases": [
        "美式",
        "瑞幸美式",
        "瑞幸咖啡标准美式",
        "标准美式"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "标准美式(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 1,
      "protein": 0,
      "fat": 0,
      "carb": 0.2,
      "sugar": 0,
      "aliases": [
        "美式",
        "瑞幸美式",
        "瑞幸咖啡标准美式(大杯)",
        "标准美式(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸加浓美式",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 1.7,
      "protein": 0,
      "fat": 0,
      "carb": 0.2,
      "sugar": 0,
      "aliases": [
        "瑞幸咖啡加浓美式",
        "加浓美式"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸加浓美式(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 1.7,
      "protein": 0,
      "fat": 0,
      "carb": 0.3,
      "sugar": 0,
      "aliases": [
        "瑞幸咖啡加浓美式(大杯)",
        "加浓美式(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸精萃澳瑞白",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.8,
      "sugar": 2.9,
      "aliases": [
        "澳白",
        "Flat White",
        "瑞幸咖啡精萃澳瑞白",
        "精萃澳瑞白"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸精萃澳瑞白(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "澳白",
        "Flat White",
        "瑞幸咖啡精萃澳瑞白(大杯)",
        "精萃澳瑞白(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸卡布奇诺",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.8,
      "sugar": 2.9,
      "aliases": [
        "瑞幸咖啡卡布奇诺",
        "卡布奇诺"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸卡布奇诺(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "瑞幸咖啡卡布奇诺(大杯)",
        "卡布奇诺(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸摩卡",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 52.1,
      "protein": 1.7,
      "fat": 2.1,
      "carb": 6.7,
      "sugar": 5.4,
      "aliases": [
        "瑞幸咖啡摩卡",
        "摩卡"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸摩卡(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 51.7,
      "protein": 1.7,
      "fat": 2,
      "carb": 6.7,
      "sugar": 5.3,
      "aliases": [
        "瑞幸咖啡摩卡(大杯)",
        "摩卡(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸焦糖玛奇朵",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 50,
      "protein": 1.7,
      "fat": 1.9,
      "carb": 6.3,
      "sugar": 5.4,
      "aliases": [
        "瑞幸咖啡焦糖玛奇朵",
        "焦糖玛奇朵"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸焦糖玛奇朵(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 50,
      "protein": 1.7,
      "fat": 1.8,
      "carb": 6.3,
      "sugar": 5.3,
      "aliases": [
        "瑞幸咖啡焦糖玛奇朵(大杯)",
        "焦糖玛奇朵(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "生椰丝绒拿铁",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.8,
      "sugar": 2.9,
      "aliases": [
        "瑞幸咖啡生椰丝绒拿铁",
        "生椰丝绒拿铁"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "生椰丝绒拿铁(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "瑞幸咖啡生椰丝绒拿铁(大杯)",
        "生椰丝绒拿铁(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸椰云拿铁",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.8,
      "sugar": 2.9,
      "aliases": [
        "瑞幸咖啡椰云拿铁",
        "椰云拿铁"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸椰云拿铁(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "瑞幸咖啡椰云拿铁(大杯)",
        "椰云拿铁(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸Dirty",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 25,
      "protein": 0.8,
      "fat": 1.3,
      "carb": 2.1,
      "sugar": 1.7,
      "aliases": [
        "瑞幸咖啡Dirty",
        "Dirty"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸Dirty(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 25,
      "protein": 0.8,
      "fat": 1.2,
      "carb": 2,
      "sugar": 1.7,
      "aliases": [
        "瑞幸咖啡Dirty(大杯)",
        "Dirty(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "SOE小黑杯",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 240,
      "kcal": 2.1,
      "protein": 0,
      "fat": 0,
      "carb": 0.4,
      "sugar": 0,
      "aliases": [
        "瑞幸咖啡SOE小黑杯",
        "SOE小黑杯"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "SOE小黑杯拿铁",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 240,
      "kcal": 37.5,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 3.8,
      "sugar": 2.9,
      "aliases": [
        "瑞幸咖啡SOE小黑杯拿铁",
        "SOE小黑杯拿铁"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞纳冰(抹茶)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 66.7,
      "protein": 0.8,
      "fat": 1.7,
      "carb": 10.8,
      "sugar": 9.6,
      "aliases": [
        "抹茶瑞纳冰",
        "瑞幸咖啡瑞纳冰(抹茶)",
        "瑞纳冰(抹茶)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞纳冰(抹茶)(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 66.7,
      "protein": 0.8,
      "fat": 1.7,
      "carb": 10.8,
      "sugar": 9.7,
      "aliases": [
        "抹茶瑞纳冰",
        "瑞幸咖啡瑞纳冰(抹茶)(大杯)",
        "瑞纳冰(抹茶)(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞纳冰(巧克力)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 70.8,
      "protein": 1,
      "fat": 2.1,
      "carb": 11.3,
      "sugar": 10,
      "aliases": [
        "瑞幸咖啡瑞纳冰(巧克力)",
        "瑞纳冰(巧克力)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞纳冰(巧克力)(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 70.8,
      "protein": 1,
      "fat": 2,
      "carb": 11.3,
      "sugar": 10,
      "aliases": [
        "瑞幸咖啡瑞纳冰(巧克力)(大杯)",
        "瑞纳冰(巧克力)(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞纳冰(卡布)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 62.5,
      "protein": 0.8,
      "fat": 1.7,
      "carb": 10,
      "sugar": 8.8,
      "aliases": [
        "瑞幸咖啡瑞纳冰(卡布)",
        "瑞纳冰(卡布)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞纳冰(卡布)(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 62.5,
      "protein": 0.8,
      "fat": 1.7,
      "carb": 10,
      "sugar": 8.7,
      "aliases": [
        "瑞幸咖啡瑞纳冰(卡布)(大杯)",
        "瑞纳冰(卡布)(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻咖柠檬茶",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 18.8,
      "protein": 0,
      "fat": 0,
      "carb": 4.6,
      "sugar": 4.2,
      "aliases": [
        "瑞幸咖啡轻咖柠檬茶",
        "轻咖柠檬茶"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻咖柠檬茶(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 18.7,
      "protein": 0,
      "fat": 0,
      "carb": 4.7,
      "sugar": 4.2,
      "aliases": [
        "瑞幸咖啡轻咖柠檬茶(大杯)",
        "轻咖柠檬茶(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻咖椰子水",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 14.6,
      "protein": 0,
      "fat": 0,
      "carb": 3.5,
      "sugar": 3.1,
      "aliases": [
        "瑞幸咖啡轻咖椰子水",
        "轻咖椰子水"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻咖椰子水(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 14.7,
      "protein": 0,
      "fat": 0,
      "carb": 3.5,
      "sugar": 3.2,
      "aliases": [
        "瑞幸咖啡轻咖椰子水(大杯)",
        "轻咖椰子水(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻茉莉",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 20.8,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 3.8,
      "sugar": 2.9,
      "aliases": [
        "瑞幸咖啡轻轻茉莉",
        "轻轻茉莉"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻茉莉(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 20.8,
      "protein": 0.2,
      "fat": 0.3,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "瑞幸咖啡轻轻茉莉(大杯)",
        "轻轻茉莉(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻乌龙",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 19.8,
      "protein": 0.2,
      "fat": 0.2,
      "carb": 4.2,
      "sugar": 3.3,
      "aliases": [
        "瑞幸咖啡轻轻乌龙",
        "轻轻乌龙"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻乌龙(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 19.7,
      "protein": 0.2,
      "fat": 0.2,
      "carb": 4.2,
      "sugar": 3.3,
      "aliases": [
        "瑞幸咖啡轻轻乌龙(大杯)",
        "轻轻乌龙(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "轻轻果蔬",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 17.7,
      "protein": 0.2,
      "fat": 0,
      "carb": 4,
      "sugar": 3.3,
      "aliases": [
        "瑞幸咖啡轻轻果蔬",
        "轻轻果蔬"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "轻轻果蔬(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 17.7,
      "protein": 0.2,
      "fat": 0,
      "carb": 4,
      "sugar": 3.3,
      "aliases": [
        "瑞幸咖啡轻轻果蔬(大杯)",
        "轻轻果蔬(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻西梅",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 22.9,
      "protein": 0.2,
      "fat": 0,
      "carb": 5.4,
      "sugar": 4.6,
      "aliases": [
        "瑞幸咖啡轻轻西梅",
        "轻轻西梅"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻西梅(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 23,
      "protein": 0.2,
      "fat": 0,
      "carb": 5.3,
      "sugar": 4.7,
      "aliases": [
        "瑞幸咖啡轻轻西梅(大杯)",
        "轻轻西梅(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻杨梅",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 21.9,
      "protein": 0.2,
      "fat": 0,
      "carb": 5,
      "sugar": 4.4,
      "aliases": [
        "瑞幸咖啡轻轻杨梅",
        "轻轻杨梅"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻杨梅(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 21.8,
      "protein": 0.2,
      "fat": 0,
      "carb": 5,
      "sugar": 4.3,
      "aliases": [
        "瑞幸咖啡轻轻杨梅(大杯)",
        "轻轻杨梅(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻荔枝",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 20.8,
      "protein": 0.2,
      "fat": 0,
      "carb": 4.8,
      "sugar": 4.2,
      "aliases": [
        "瑞幸咖啡轻轻荔枝",
        "轻轻荔枝"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻荔枝(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 20.8,
      "protein": 0.2,
      "fat": 0,
      "carb": 4.8,
      "sugar": 4.2,
      "aliases": [
        "瑞幸咖啡轻轻荔枝(大杯)",
        "轻轻荔枝(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻葡萄",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 22.5,
      "protein": 0.2,
      "fat": 0,
      "carb": 5.2,
      "sugar": 4.6,
      "aliases": [
        "瑞幸咖啡轻轻葡萄",
        "轻轻葡萄"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻葡萄(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 22.5,
      "protein": 0.2,
      "fat": 0,
      "carb": 5.2,
      "sugar": 4.7,
      "aliases": [
        "瑞幸咖啡轻轻葡萄(大杯)",
        "轻轻葡萄(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻桃桃",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 21.3,
      "protein": 0.2,
      "fat": 0,
      "carb": 5,
      "sugar": 4.4,
      "aliases": [
        "瑞幸咖啡轻轻桃桃",
        "轻轻桃桃"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻桃桃(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 21.3,
      "protein": 0.2,
      "fat": 0,
      "carb": 5,
      "sugar": 4.3,
      "aliases": [
        "瑞幸咖啡轻轻桃桃(大杯)",
        "轻轻桃桃(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻芒果",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0,
      "carb": 5.6,
      "sugar": 5,
      "aliases": [
        "瑞幸咖啡轻轻芒果",
        "轻轻芒果"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻芒果(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0,
      "carb": 5.7,
      "sugar": 5,
      "aliases": [
        "瑞幸咖啡轻轻芒果(大杯)",
        "轻轻芒果(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻草莓",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 22.9,
      "protein": 0.2,
      "fat": 0,
      "carb": 5.4,
      "sugar": 4.8,
      "aliases": [
        "瑞幸咖啡轻轻草莓",
        "轻轻草莓"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸轻轻草莓(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 23,
      "protein": 0.2,
      "fat": 0,
      "carb": 5.3,
      "sugar": 4.8,
      "aliases": [
        "瑞幸咖啡轻轻草莓(大杯)",
        "轻轻草莓(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "轻轻椰椰",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 25,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 4.2,
      "sugar": 3.3,
      "aliases": [
        "瑞幸咖啡轻轻椰椰",
        "轻轻椰椰"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "轻轻椰椰(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 25,
      "protein": 0.3,
      "fat": 0.8,
      "carb": 4.2,
      "sugar": 3.3,
      "aliases": [
        "瑞幸咖啡轻轻椰椰(大杯)",
        "轻轻椰椰(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "轻轻生椰",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 27.1,
      "protein": 0.4,
      "fat": 1,
      "carb": 3.8,
      "sugar": 2.9,
      "aliases": [
        "瑞幸咖啡轻轻生椰",
        "轻轻生椰"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "轻轻生椰(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 27,
      "protein": 0.3,
      "fat": 1,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "瑞幸咖啡轻轻生椰(大杯)",
        "轻轻生椰(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "轻轻厚乳",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 29.2,
      "protein": 0.8,
      "fat": 1.3,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "瑞幸咖啡轻轻厚乳",
        "轻轻厚乳"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "轻轻厚乳(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 29.2,
      "protein": 0.8,
      "fat": 1.2,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "瑞幸咖啡轻轻厚乳(大杯)",
        "轻轻厚乳(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "轻轻丝绒",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 28.1,
      "protein": 0.6,
      "fat": 1,
      "carb": 3.8,
      "sugar": 2.9,
      "aliases": [
        "瑞幸咖啡轻轻丝绒",
        "轻轻丝绒"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "轻轻丝绒(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 28.2,
      "protein": 0.7,
      "fat": 1,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "瑞幸咖啡轻轻丝绒(大杯)",
        "轻轻丝绒(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "轻轻陨石",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 30.2,
      "protein": 0.6,
      "fat": 1,
      "carb": 4.2,
      "sugar": 3.3,
      "aliases": [
        "瑞幸咖啡轻轻陨石",
        "轻轻陨石"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "轻轻陨石(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 30.2,
      "protein": 0.7,
      "fat": 1,
      "carb": 4.2,
      "sugar": 3.3,
      "aliases": [
        "瑞幸咖啡轻轻陨石(大杯)",
        "轻轻陨石(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "轻轻生酪",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 31.3,
      "protein": 0.8,
      "fat": 1.3,
      "carb": 3.8,
      "sugar": 2.9,
      "aliases": [
        "瑞幸咖啡轻轻生酪",
        "轻轻生酪"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "轻轻生酪(大杯)",
      "brand": "瑞幸咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 31.3,
      "protein": 0.8,
      "fat": 1.2,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "瑞幸咖啡轻轻生酪(大杯)",
        "轻轻生酪(大杯)"
      ],
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "瑞幸曲奇",
      "brand": "瑞幸咖啡",
      "category": "小食",
      "defaultWeight": 45,
      "kcal": 466.7,
      "protein": 6.7,
      "fat": 22.2,
      "carb": 62.2,
      "sugar": 31.1,
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "瑞幸贝果",
      "brand": "瑞幸咖啡",
      "category": "小食",
      "defaultWeight": 80,
      "kcal": 275,
      "protein": 8.8,
      "fat": 5,
      "carb": 47.5,
      "sugar": 7.5,
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "瑞幸可颂",
      "brand": "瑞幸咖啡",
      "category": "小食",
      "defaultWeight": 60,
      "kcal": 400,
      "protein": 8.3,
      "fat": 20,
      "carb": 46.7,
      "sugar": 13.3,
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "瑞幸吐司",
      "brand": "瑞幸咖啡",
      "category": "小食",
      "defaultWeight": 70,
      "kcal": 285.7,
      "protein": 8.6,
      "fat": 7.1,
      "carb": 45.7,
      "sugar": 11.4,
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "瑞幸蛋糕",
      "brand": "瑞幸咖啡",
      "category": "小食",
      "defaultWeight": 90,
      "kcal": 311.1,
      "protein": 4.4,
      "fat": 13.3,
      "carb": 42.2,
      "sugar": 24.4,
      "dataSource": "瑞幸咖啡官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "库迪生椰拿铁",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 35.4,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪咖啡生椰拿铁",
        "生椰拿铁"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪生椰拿铁(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 35.3,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪生椰拿铁",
        "库迪咖啡生椰拿铁(大杯)",
        "生椰拿铁(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪厚乳拿铁",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 35.4,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪咖啡厚乳拿铁",
        "厚乳拿铁"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪厚乳拿铁(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 35.3,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪咖啡厚乳拿铁(大杯)",
        "厚乳拿铁(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "潘帕斯蓝生酪拿铁",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 35.4,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪咖啡潘帕斯蓝生酪拿铁",
        "潘帕斯蓝生酪拿铁"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "潘帕斯蓝生酪拿铁(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 35.3,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪咖啡潘帕斯蓝生酪拿铁(大杯)",
        "潘帕斯蓝生酪拿铁(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "云顶慕斯拿铁",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 35.4,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪咖啡云顶慕斯拿铁",
        "云顶慕斯拿铁"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "云顶慕斯拿铁(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 35.3,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪咖啡云顶慕斯拿铁(大杯)",
        "云顶慕斯拿铁(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "经典美式",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 1,
      "protein": 0,
      "fat": 0,
      "carb": 0.2,
      "sugar": 0,
      "aliases": [
        "美式",
        "库迪美式",
        "库迪咖啡经典美式",
        "经典美式"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "经典美式(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 1,
      "protein": 0,
      "fat": 0,
      "carb": 0.2,
      "sugar": 0,
      "aliases": [
        "美式",
        "库迪美式",
        "库迪咖啡经典美式(大杯)",
        "经典美式(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪加浓美式",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 1.7,
      "protein": 0,
      "fat": 0,
      "carb": 0.2,
      "sugar": 0,
      "aliases": [
        "库迪咖啡加浓美式",
        "加浓美式"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪加浓美式(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 1.7,
      "protein": 0,
      "fat": 0,
      "carb": 0.3,
      "sugar": 0,
      "aliases": [
        "库迪咖啡加浓美式(大杯)",
        "加浓美式(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪橙C美式",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 16.3,
      "protein": 0.2,
      "fat": 0,
      "carb": 3.5,
      "sugar": 3.1,
      "aliases": [
        "库迪咖啡橙C美式",
        "橙C美式"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪橙C美式(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 16.3,
      "protein": 0.2,
      "fat": 0,
      "carb": 3.5,
      "sugar": 3.2,
      "aliases": [
        "库迪咖啡橙C美式(大杯)",
        "橙C美式(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪柚C美式",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 15.6,
      "protein": 0.2,
      "fat": 0,
      "carb": 3.3,
      "sugar": 2.9,
      "aliases": [
        "库迪咖啡柚C美式",
        "柚C美式"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪柚C美式(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 15.7,
      "protein": 0.2,
      "fat": 0,
      "carb": 3.3,
      "sugar": 3,
      "aliases": [
        "库迪咖啡柚C美式(大杯)",
        "柚C美式(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪柠C美式",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 15,
      "protein": 0.2,
      "fat": 0,
      "carb": 3.3,
      "sugar": 2.9,
      "aliases": [
        "库迪咖啡柠C美式",
        "柠C美式"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪柠C美式(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 15,
      "protein": 0.2,
      "fat": 0,
      "carb": 3.3,
      "sugar": 3,
      "aliases": [
        "库迪咖啡柠C美式(大杯)",
        "柠C美式(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪卡布奇诺",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 35.4,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪咖啡卡布奇诺",
        "卡布奇诺"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪卡布奇诺(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 35.3,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪咖啡卡布奇诺(大杯)",
        "卡布奇诺(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪摩卡",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 51,
      "protein": 1.7,
      "fat": 2.1,
      "carb": 6.3,
      "sugar": 5.2,
      "aliases": [
        "库迪咖啡摩卡",
        "摩卡"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪摩卡(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 51,
      "protein": 1.7,
      "fat": 2,
      "carb": 6.3,
      "sugar": 5.2,
      "aliases": [
        "库迪咖啡摩卡(大杯)",
        "摩卡(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪焦糖玛奇朵",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 49,
      "protein": 1.7,
      "fat": 1.9,
      "carb": 5.8,
      "sugar": 5,
      "aliases": [
        "库迪咖啡焦糖玛奇朵",
        "焦糖玛奇朵"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪焦糖玛奇朵(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 49,
      "protein": 1.7,
      "fat": 1.8,
      "carb": 5.8,
      "sugar": 5,
      "aliases": [
        "库迪咖啡焦糖玛奇朵(大杯)",
        "焦糖玛奇朵(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪生酪拿铁",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 35.4,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪咖啡生酪拿铁",
        "生酪拿铁"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪生酪拿铁(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 35.3,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪咖啡生酪拿铁(大杯)",
        "生酪拿铁(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪丝绒拿铁",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 35.4,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪咖啡丝绒拿铁",
        "丝绒拿铁"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪丝绒拿铁(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 35.3,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪咖啡丝绒拿铁(大杯)",
        "丝绒拿铁(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪陨石拿铁",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 35.4,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪咖啡陨石拿铁",
        "陨石拿铁"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪陨石拿铁(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 35.3,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪咖啡陨石拿铁(大杯)",
        "陨石拿铁(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪椰云拿铁",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 35.4,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪咖啡椰云拿铁",
        "椰云拿铁"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪椰云拿铁(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 35.3,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "库迪咖啡椰云拿铁(大杯)",
        "椰云拿铁(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪精萃澳瑞白",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 35.4,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "澳白",
        "库迪咖啡精萃澳瑞白",
        "精萃澳瑞白"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪精萃澳瑞白(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 35.3,
      "protein": 1.7,
      "fat": 1.5,
      "carb": 3.3,
      "sugar": 2.5,
      "aliases": [
        "澳白",
        "库迪咖啡精萃澳瑞白(大杯)",
        "精萃澳瑞白(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪Dirty",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 24,
      "protein": 0.8,
      "fat": 1.3,
      "carb": 1.9,
      "sugar": 1.5,
      "aliases": [
        "库迪咖啡Dirty",
        "Dirty"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪Dirty(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 24,
      "protein": 0.8,
      "fat": 1.2,
      "carb": 1.8,
      "sugar": 1.5,
      "aliases": [
        "库迪咖啡Dirty(大杯)",
        "Dirty(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪冰沙(抹茶)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 64.6,
      "protein": 0.8,
      "fat": 1.7,
      "carb": 10.4,
      "sugar": 9.2,
      "aliases": [
        "库迪咖啡库迪冰沙(抹茶)",
        "库迪冰沙(抹茶)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪冰沙(抹茶)(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 64.7,
      "protein": 0.8,
      "fat": 1.7,
      "carb": 10.3,
      "sugar": 9.2,
      "aliases": [
        "库迪咖啡库迪冰沙(抹茶)(大杯)",
        "库迪冰沙(抹茶)(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪冰沙(巧克力)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 68.8,
      "protein": 1,
      "fat": 2.1,
      "carb": 10.8,
      "sugar": 9.6,
      "aliases": [
        "库迪咖啡库迪冰沙(巧克力)",
        "库迪冰沙(巧克力)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪冰沙(巧克力)(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 68.7,
      "protein": 1,
      "fat": 2,
      "carb": 10.8,
      "sugar": 9.7,
      "aliases": [
        "库迪咖啡库迪冰沙(巧克力)(大杯)",
        "库迪冰沙(巧克力)(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻咖柠檬茶",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 18.3,
      "protein": 0,
      "fat": 0,
      "carb": 4.4,
      "sugar": 4,
      "aliases": [
        "库迪咖啡轻咖柠檬茶",
        "轻咖柠檬茶"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻咖柠檬茶(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 18.3,
      "protein": 0,
      "fat": 0,
      "carb": 4.3,
      "sugar": 4,
      "aliases": [
        "库迪咖啡轻咖柠檬茶(大杯)",
        "轻咖柠檬茶(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻咖椰子水",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 14.2,
      "protein": 0,
      "fat": 0,
      "carb": 3.3,
      "sugar": 2.9,
      "aliases": [
        "库迪咖啡轻咖椰子水",
        "轻咖椰子水"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻咖椰子水(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 14.2,
      "protein": 0,
      "fat": 0,
      "carb": 3.3,
      "sugar": 3,
      "aliases": [
        "库迪咖啡轻咖椰子水(大杯)",
        "轻咖椰子水(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻茉莉",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 20.4,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 3.5,
      "sugar": 2.7,
      "aliases": [
        "库迪咖啡轻轻茉莉",
        "轻轻茉莉"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻茉莉(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 20.3,
      "protein": 0.2,
      "fat": 0.3,
      "carb": 3.5,
      "sugar": 2.8,
      "aliases": [
        "库迪咖啡轻轻茉莉(大杯)",
        "轻轻茉莉(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻乌龙",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 19.2,
      "protein": 0.2,
      "fat": 0.2,
      "carb": 4,
      "sugar": 3.1,
      "aliases": [
        "库迪咖啡轻轻乌龙",
        "轻轻乌龙"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻乌龙(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 19.2,
      "protein": 0.2,
      "fat": 0.2,
      "carb": 4,
      "sugar": 3.2,
      "aliases": [
        "库迪咖啡轻轻乌龙(大杯)",
        "轻轻乌龙(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻西梅",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 22.5,
      "protein": 0.2,
      "fat": 0,
      "carb": 5.2,
      "sugar": 4.4,
      "aliases": [
        "库迪咖啡轻轻西梅",
        "轻轻西梅"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻西梅(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 22.5,
      "protein": 0.2,
      "fat": 0,
      "carb": 5.2,
      "sugar": 4.3,
      "aliases": [
        "库迪咖啡轻轻西梅(大杯)",
        "轻轻西梅(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻杨梅",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 21.3,
      "protein": 0.2,
      "fat": 0,
      "carb": 4.8,
      "sugar": 4.2,
      "aliases": [
        "库迪咖啡轻轻杨梅",
        "轻轻杨梅"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻杨梅(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 21.3,
      "protein": 0.2,
      "fat": 0,
      "carb": 4.8,
      "sugar": 4.2,
      "aliases": [
        "库迪咖啡轻轻杨梅(大杯)",
        "轻轻杨梅(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻荔枝",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 20.4,
      "protein": 0.2,
      "fat": 0,
      "carb": 4.6,
      "sugar": 4,
      "aliases": [
        "库迪咖啡轻轻荔枝",
        "轻轻荔枝"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻荔枝(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 20.3,
      "protein": 0.2,
      "fat": 0,
      "carb": 4.7,
      "sugar": 4,
      "aliases": [
        "库迪咖啡轻轻荔枝(大杯)",
        "轻轻荔枝(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻葡萄",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 21.9,
      "protein": 0.2,
      "fat": 0,
      "carb": 5,
      "sugar": 4.4,
      "aliases": [
        "库迪咖啡轻轻葡萄",
        "轻轻葡萄"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻葡萄(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 21.8,
      "protein": 0.2,
      "fat": 0,
      "carb": 5,
      "sugar": 4.3,
      "aliases": [
        "库迪咖啡轻轻葡萄(大杯)",
        "轻轻葡萄(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻桃桃",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 20.8,
      "protein": 0.2,
      "fat": 0,
      "carb": 4.8,
      "sugar": 4.2,
      "aliases": [
        "库迪咖啡轻轻桃桃",
        "轻轻桃桃"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻桃桃(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 20.8,
      "protein": 0.2,
      "fat": 0,
      "carb": 4.8,
      "sugar": 4.2,
      "aliases": [
        "库迪咖啡轻轻桃桃(大杯)",
        "轻轻桃桃(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻芒果",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 23.3,
      "protein": 0.2,
      "fat": 0,
      "carb": 5.4,
      "sugar": 4.8,
      "aliases": [
        "库迪咖啡轻轻芒果",
        "轻轻芒果"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻芒果(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 23.3,
      "protein": 0.2,
      "fat": 0,
      "carb": 5.3,
      "sugar": 4.8,
      "aliases": [
        "库迪咖啡轻轻芒果(大杯)",
        "轻轻芒果(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻草莓",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 480,
      "kcal": 22.5,
      "protein": 0.2,
      "fat": 0,
      "carb": 5.2,
      "sugar": 4.6,
      "aliases": [
        "库迪咖啡轻轻草莓",
        "轻轻草莓"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪轻轻草莓(大杯)",
      "brand": "库迪咖啡",
      "category": "咖啡",
      "defaultWeight": 600,
      "kcal": 22.5,
      "protein": 0.2,
      "fat": 0,
      "carb": 5.2,
      "sugar": 4.7,
      "aliases": [
        "库迪咖啡轻轻草莓(大杯)",
        "轻轻草莓(大杯)"
      ],
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "库迪曲奇",
      "brand": "库迪咖啡",
      "category": "小食",
      "defaultWeight": 45,
      "kcal": 455.6,
      "protein": 6.7,
      "fat": 22.2,
      "carb": 60,
      "sugar": 28.9,
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "库迪贝果",
      "brand": "库迪咖啡",
      "category": "小食",
      "defaultWeight": 80,
      "kcal": 268.8,
      "protein": 8.8,
      "fat": 5,
      "carb": 45,
      "sugar": 6.3,
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "库迪可颂",
      "brand": "库迪咖啡",
      "category": "小食",
      "defaultWeight": 60,
      "kcal": 391.7,
      "protein": 8.3,
      "fat": 18.3,
      "carb": 45,
      "sugar": 11.7,
      "dataSource": "库迪咖啡官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "美式咖啡(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 2.1,
      "protein": 0,
      "fat": 0,
      "carb": 0.4,
      "sugar": 0,
      "aliases": [
        "美式",
        "Starbucks美式",
        "星巴克美式咖啡(中杯)",
        "美式咖啡(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "美式咖啡(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 2.2,
      "protein": 0,
      "fat": 0,
      "carb": 0.3,
      "sugar": 0,
      "aliases": [
        "美式",
        "Starbucks美式",
        "星巴克美式咖啡(大杯)",
        "美式咖啡(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "美式咖啡(超大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 710,
      "kcal": 2.1,
      "protein": 0,
      "fat": 0,
      "carb": 0.4,
      "sugar": 0,
      "aliases": [
        "美式",
        "Starbucks美式",
        "星巴克美式咖啡(超大杯)",
        "美式咖啡(超大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "拿铁(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 40.2,
      "protein": 2.1,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "Latte",
        "星巴克拿铁(中杯)",
        "拿铁(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "拿铁(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 40.3,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "Latte",
        "星巴克拿铁(大杯)",
        "拿铁(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "拿铁(超大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 710,
      "kcal": 40.1,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "Latte",
        "星巴克拿铁(超大杯)",
        "拿铁(超大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "卡布奇诺(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 40.2,
      "protein": 2.1,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "Cappuccino",
        "星巴克卡布奇诺(中杯)",
        "卡布奇诺(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "星巴克卡布奇诺(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 40.3,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "Cappuccino",
        "卡布奇诺(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "卡布奇诺(超大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 710,
      "kcal": 40.1,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "Cappuccino",
        "星巴克卡布奇诺(超大杯)",
        "卡布奇诺(超大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "摩卡(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 55,
      "protein": 2.1,
      "fat": 2.1,
      "carb": 7.2,
      "sugar": 5.9,
      "aliases": [
        "Mocha",
        "星巴克摩卡(中杯)",
        "摩卡(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "星巴克摩卡(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 55,
      "protein": 2,
      "fat": 2,
      "carb": 7.1,
      "sugar": 5.9,
      "aliases": [
        "Mocha",
        "摩卡(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "摩卡(超大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 710,
      "kcal": 54.9,
      "protein": 2,
      "fat": 2,
      "carb": 7,
      "sugar": 5.9,
      "aliases": [
        "Mocha",
        "星巴克摩卡(超大杯)",
        "摩卡(超大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "焦糖玛奇朵(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 52.9,
      "protein": 2.1,
      "fat": 1.9,
      "carb": 6.8,
      "sugar": 5.9,
      "aliases": [
        "星巴克焦糖玛奇朵(中杯)",
        "焦糖玛奇朵(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "星巴克焦糖玛奇朵(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 52.8,
      "protein": 2,
      "fat": 1.9,
      "carb": 6.8,
      "sugar": 5.9,
      "aliases": [
        "焦糖玛奇朵(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "焦糖玛奇朵(超大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 710,
      "kcal": 52.8,
      "protein": 2,
      "fat": 1.8,
      "carb": 6.8,
      "sugar": 5.9,
      "aliases": [
        "星巴克焦糖玛奇朵(超大杯)",
        "焦糖玛奇朵(超大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "馥芮白(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 40.2,
      "protein": 2.1,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "Flat White",
        "澳白",
        "星巴克馥芮白(中杯)",
        "馥芮白(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "馥芮白(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 40.3,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "Flat White",
        "澳白",
        "星巴克馥芮白(大杯)",
        "馥芮白(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "馥芮白(超大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 710,
      "kcal": 40.1,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "Flat White",
        "澳白",
        "星巴克馥芮白(超大杯)",
        "馥芮白(超大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "冷萃冰咖啡(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 1.1,
      "protein": 0,
      "fat": 0,
      "carb": 0.2,
      "sugar": 0,
      "aliases": [
        "冷萃",
        "星巴克冷萃冰咖啡(中杯)",
        "冷萃冰咖啡(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "冷萃冰咖啡(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 1,
      "protein": 0,
      "fat": 0,
      "carb": 0.2,
      "sugar": 0,
      "aliases": [
        "冷萃",
        "星巴克冷萃冰咖啡(大杯)",
        "冷萃冰咖啡(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "氮气冷萃(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 1.1,
      "protein": 0,
      "fat": 0,
      "carb": 0.2,
      "sugar": 0,
      "aliases": [
        "星巴克氮气冷萃(中杯)",
        "氮气冷萃(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "氮气冷萃(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 1,
      "protein": 0,
      "fat": 0,
      "carb": 0.2,
      "sugar": 0,
      "aliases": [
        "星巴克氮气冷萃(大杯)",
        "氮气冷萃(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "浓缩咖啡(单份)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 30,
      "kcal": 16.7,
      "protein": 0,
      "fat": 0,
      "carb": 3.3,
      "sugar": 0,
      "aliases": [
        "星巴克浓缩咖啡(单份)",
        "浓缩咖啡(单份)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "浓缩康宝蓝(单份)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 60,
      "kcal": 50,
      "protein": 1.7,
      "fat": 3.3,
      "carb": 3.3,
      "sugar": 1.7,
      "aliases": [
        "星巴克浓缩康宝蓝(单份)",
        "浓缩康宝蓝(单份)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "星冰乐(摩卡)(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 67.7,
      "protein": 1.3,
      "fat": 2.5,
      "carb": 10.1,
      "sugar": 8.9,
      "aliases": [
        "摩卡星冰乐",
        "星巴克星冰乐(摩卡)(中杯)",
        "星冰乐(摩卡)(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "星冰乐(摩卡)(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 67.7,
      "protein": 1.2,
      "fat": 2.5,
      "carb": 10.2,
      "sugar": 8.8,
      "aliases": [
        "摩卡星冰乐",
        "星巴克星冰乐(摩卡)(大杯)",
        "星冰乐(摩卡)(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "星冰乐(焦糖)(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 65.5,
      "protein": 1.3,
      "fat": 2.3,
      "carb": 9.7,
      "sugar": 8.5,
      "aliases": [
        "星巴克星冰乐(焦糖)(中杯)",
        "星冰乐(焦糖)(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "星冰乐(焦糖)(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 65.7,
      "protein": 1.2,
      "fat": 2.4,
      "carb": 9.8,
      "sugar": 8.5,
      "aliases": [
        "星巴克星冰乐(焦糖)(大杯)",
        "星冰乐(焦糖)(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "星冰乐(抹茶)(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 63.4,
      "protein": 1.3,
      "fat": 2.1,
      "carb": 9.7,
      "sugar": 8.5,
      "aliases": [
        "星巴克星冰乐(抹茶)(中杯)",
        "星冰乐(抹茶)(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "星冰乐(抹茶)(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 63.5,
      "protein": 1.2,
      "fat": 2,
      "carb": 9.8,
      "sugar": 8.5,
      "aliases": [
        "星巴克星冰乐(抹茶)(大杯)",
        "星冰乐(抹茶)(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "星冰乐(香草)(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 61.3,
      "protein": 1.3,
      "fat": 2.1,
      "carb": 9.3,
      "sugar": 8,
      "aliases": [
        "星巴克星冰乐(香草)(中杯)",
        "星冰乐(香草)(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "星冰乐(香草)(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 61.3,
      "protein": 1.2,
      "fat": 2,
      "carb": 9.3,
      "sugar": 8.1,
      "aliases": [
        "星巴克星冰乐(香草)(大杯)",
        "星冰乐(香草)(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "星冰乐(巧克力)(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 69.8,
      "protein": 1.3,
      "fat": 2.7,
      "carb": 10.1,
      "sugar": 8.9,
      "aliases": [
        "星巴克星冰乐(巧克力)(中杯)",
        "星冰乐(巧克力)(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "星冰乐(巧克力)(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 69.7,
      "protein": 1.2,
      "fat": 2.7,
      "carb": 10.2,
      "sugar": 8.8,
      "aliases": [
        "星巴克星冰乐(巧克力)(大杯)",
        "星冰乐(巧克力)(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "红茶拿铁(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 40.2,
      "protein": 2.1,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "星巴克红茶拿铁(中杯)",
        "红茶拿铁(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "红茶拿铁(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 40.3,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "星巴克红茶拿铁(大杯)",
        "红茶拿铁(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "红茶拿铁(超大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 710,
      "kcal": 40.1,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "星巴克红茶拿铁(超大杯)",
        "红茶拿铁(超大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "抹茶拿铁(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 40.2,
      "protein": 2.1,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "星巴克抹茶拿铁(中杯)",
        "抹茶拿铁(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "抹茶拿铁(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 40.3,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "星巴克抹茶拿铁(大杯)",
        "抹茶拿铁(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "抹茶拿铁(超大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 710,
      "kcal": 40.1,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "星巴克抹茶拿铁(超大杯)",
        "抹茶拿铁(超大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "红茶咖啡拿铁(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 40.2,
      "protein": 2.1,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "星巴克红茶咖啡拿铁(中杯)",
        "红茶咖啡拿铁(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "红茶咖啡拿铁(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 40.3,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "星巴克红茶咖啡拿铁(大杯)",
        "红茶咖啡拿铁(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "红茶咖啡拿铁(超大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 710,
      "kcal": 40.1,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "星巴克红茶咖啡拿铁(超大杯)",
        "红茶咖啡拿铁(超大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "燕麦拿铁(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 40.2,
      "protein": 2.1,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "星巴克燕麦拿铁(中杯)",
        "燕麦拿铁(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "燕麦拿铁(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 40.3,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "星巴克燕麦拿铁(大杯)",
        "燕麦拿铁(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "燕麦拿铁(超大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 710,
      "kcal": 40.1,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "星巴克燕麦拿铁(超大杯)",
        "燕麦拿铁(超大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "巴旦木拿铁(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 40.2,
      "protein": 2.1,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "星巴克巴旦木拿铁(中杯)",
        "巴旦木拿铁(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "巴旦木拿铁(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 40.3,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "星巴克巴旦木拿铁(大杯)",
        "巴旦木拿铁(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "巴旦木拿铁(超大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 710,
      "kcal": 40.1,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "星巴克巴旦木拿铁(超大杯)",
        "巴旦木拿铁(超大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "生椰拿铁(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 40.2,
      "protein": 2.1,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "星巴克生椰拿铁(中杯)",
        "生椰拿铁(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "星巴克生椰拿铁(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 40.3,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.7,
      "sugar": 3,
      "aliases": [
        "生椰拿铁(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "生椰拿铁(超大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 710,
      "kcal": 40.1,
      "protein": 2,
      "fat": 1.5,
      "carb": 3.8,
      "sugar": 3,
      "aliases": [
        "星巴克生椰拿铁(超大杯)",
        "生椰拿铁(超大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "冰摇桃桃乌龙茶(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 25.4,
      "protein": 0,
      "fat": 0,
      "carb": 5.9,
      "sugar": 5.1,
      "aliases": [
        "星巴克冰摇桃桃乌龙茶(中杯)",
        "冰摇桃桃乌龙茶(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "冰摇桃桃乌龙茶(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 25.4,
      "protein": 0,
      "fat": 0,
      "carb": 5.9,
      "sugar": 5.1,
      "aliases": [
        "星巴克冰摇桃桃乌龙茶(大杯)",
        "冰摇桃桃乌龙茶(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "冰摇红莓黑加仑(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 27.5,
      "protein": 0,
      "fat": 0,
      "carb": 6.3,
      "sugar": 5.5,
      "aliases": [
        "星巴克冰摇红莓黑加仑(中杯)",
        "冰摇红莓黑加仑(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "冰摇红莓黑加仑(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 27.4,
      "protein": 0,
      "fat": 0,
      "carb": 6.4,
      "sugar": 5.4,
      "aliases": [
        "星巴克冰摇红莓黑加仑(大杯)",
        "冰摇红莓黑加仑(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "冰摇柠檬茶(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 21.1,
      "protein": 0,
      "fat": 0,
      "carb": 5.1,
      "sugar": 4.7,
      "aliases": [
        "星巴克冰摇柠檬茶(中杯)",
        "冰摇柠檬茶(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "冰摇柠檬茶(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 21.2,
      "protein": 0,
      "fat": 0,
      "carb": 5.1,
      "sugar": 4.7,
      "aliases": [
        "星巴克冰摇柠檬茶(大杯)",
        "冰摇柠檬茶(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "芒果西番莲果茶(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 29.6,
      "protein": 0,
      "fat": 0,
      "carb": 6.8,
      "sugar": 5.9,
      "aliases": [
        "星巴克芒果西番莲果茶(中杯)",
        "芒果西番莲果茶(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "芒果西番莲果茶(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 29.6,
      "protein": 0,
      "fat": 0,
      "carb": 6.8,
      "sugar": 5.9,
      "aliases": [
        "星巴克芒果西番莲果茶(大杯)",
        "芒果西番莲果茶(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "桃桃乌龙茶(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 26.4,
      "protein": 0,
      "fat": 0,
      "carb": 6.1,
      "sugar": 5.3,
      "aliases": [
        "星巴克桃桃乌龙茶(中杯)",
        "桃桃乌龙茶(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "桃桃乌龙茶(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 26.4,
      "protein": 0,
      "fat": 0,
      "carb": 6.1,
      "sugar": 5.2,
      "aliases": [
        "星巴克桃桃乌龙茶(大杯)",
        "桃桃乌龙茶(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "茶瓦纳™绿 tea(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "星巴克茶瓦纳™绿 tea(中杯)",
        "茶瓦纳™绿 tea(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "茶瓦纳™绿 tea(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "星巴克茶瓦纳™绿 tea(大杯)",
        "茶瓦纳™绿 tea(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "茶瓦纳™绿 tea(超大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 710,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "星巴克茶瓦纳™绿 tea(超大杯)",
        "茶瓦纳™绿 tea(超大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "茶瓦纳™红 tea(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "星巴克茶瓦纳™红 tea(中杯)",
        "茶瓦纳™红 tea(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "茶瓦纳™红 tea(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "星巴克茶瓦纳™红 tea(大杯)",
        "茶瓦纳™红 tea(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "茶瓦纳™红 tea(超大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 710,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "星巴克茶瓦纳™红 tea(超大杯)",
        "茶瓦纳™红 tea(超大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "热巧克力(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 57.1,
      "protein": 2.1,
      "fat": 2.5,
      "carb": 7.2,
      "sugar": 6.3,
      "aliases": [
        "星巴克热巧克力(中杯)",
        "热巧克力(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "热巧克力(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 57.2,
      "protein": 2,
      "fat": 2.5,
      "carb": 7.1,
      "sugar": 6.4,
      "aliases": [
        "星巴克热巧克力(大杯)",
        "热巧克力(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "蒸汽奶(中杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 473,
      "kcal": 31.7,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 2.5,
      "sugar": 2.5,
      "aliases": [
        "星巴克蒸汽奶(中杯)",
        "蒸汽奶(中杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "蒸汽奶(大杯)",
      "brand": "星巴克",
      "category": "咖啡",
      "defaultWeight": 591,
      "kcal": 31.8,
      "protein": 1.7,
      "fat": 1.7,
      "carb": 2.5,
      "sugar": 2.5,
      "aliases": [
        "星巴克蒸汽奶(大杯)",
        "蒸汽奶(大杯)"
      ],
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "咖啡"
      ]
    },
  {
      "name": "星巴克可颂",
      "brand": "星巴克",
      "category": "小食",
      "defaultWeight": 70,
      "kcal": 357.1,
      "protein": 7.1,
      "fat": 18.6,
      "carb": 40,
      "sugar": 11.4,
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "星巴克贝果",
      "brand": "星巴克",
      "category": "小食",
      "defaultWeight": 85,
      "kcal": 270.6,
      "protein": 9.4,
      "fat": 3.5,
      "carb": 49.4,
      "sugar": 7.1,
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "星巴克蛋糕",
      "brand": "星巴克",
      "category": "小食",
      "defaultWeight": 95,
      "kcal": 315.8,
      "protein": 4.2,
      "fat": 14.7,
      "carb": 42.1,
      "sugar": 25.3,
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "星巴克三明治",
      "brand": "星巴克",
      "category": "小食",
      "defaultWeight": 150,
      "kcal": 213.3,
      "protein": 9.3,
      "fat": 9.3,
      "carb": 21.3,
      "sugar": 2.7,
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "星巴克卷",
      "brand": "星巴克",
      "category": "小食",
      "defaultWeight": 160,
      "kcal": 212.5,
      "protein": 10,
      "fat": 10,
      "carb": 18.8,
      "sugar": 1.9,
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "星巴克沙拉",
      "brand": "星巴克",
      "category": "小食",
      "defaultWeight": 200,
      "kcal": 90,
      "protein": 4,
      "fat": 4,
      "carb": 9,
      "sugar": 2,
      "dataSource": "星巴克官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "伯牙绝弦(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬伯牙绝弦",
        "伯牙绝弦",
        "霸王茶姬伯牙绝弦(中杯)",
        "伯牙绝弦(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "伯牙绝弦(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬伯牙绝弦",
        "伯牙绝弦",
        "霸王茶姬伯牙绝弦(大杯)",
        "伯牙绝弦(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "桂馥兰香(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬桂馥兰香(中杯)",
        "桂馥兰香(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "桂馥兰香(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬桂馥兰香(大杯)",
        "桂馥兰香(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "花田乌龙(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬花田乌龙(中杯)",
        "花田乌龙(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "花田乌龙(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬花田乌龙(大杯)",
        "花田乌龙(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "万里木兰(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬万里木兰(中杯)",
        "万里木兰(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "万里木兰(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬万里木兰(大杯)",
        "万里木兰(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "寻香山茶(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬寻香山茶(中杯)",
        "寻香山茶(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "寻香山茶(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬寻香山茶(大杯)",
        "寻香山茶(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "青青糯山(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬青青糯山(中杯)",
        "青青糯山(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "青青糯山(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬青青糯山(大杯)",
        "青青糯山(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "白雾红尘(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬白雾红尘(中杯)",
        "白雾红尘(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "白雾红尘(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬白雾红尘(大杯)",
        "白雾红尘(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "去云南玫瑰普洱(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬去云南玫瑰普洱(中杯)",
        "去云南玫瑰普洱(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "去云南玫瑰普洱(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬去云南玫瑰普洱(大杯)",
        "去云南玫瑰普洱(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "醒时春山(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬醒时春山(中杯)",
        "醒时春山(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "醒时春山(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬醒时春山(大杯)",
        "醒时春山(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "醒时春山(轻乳)(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 28,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 4,
      "sugar": 2.8,
      "aliases": [
        "霸王茶姬醒时春山(轻乳)(中杯)",
        "醒时春山(轻乳)(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "醒时春山(轻乳)(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 28,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 4,
      "sugar": 2.9,
      "aliases": [
        "霸王茶姬醒时春山(轻乳)(大杯)",
        "醒时春山(轻乳)(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "山野栀子(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬山野栀子(中杯)",
        "山野栀子(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "山野栀子(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬山野栀子(大杯)",
        "山野栀子(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "栀子绿茶(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬栀子绿茶(中杯)",
        "栀子绿茶(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "栀子绿茶(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬栀子绿茶(大杯)",
        "栀子绿茶(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "栀晓(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬栀晓(中杯)",
        "栀晓(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "栀晓(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬栀晓(大杯)",
        "栀晓(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "春和(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬春和(中杯)",
        "春和(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "春和(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬春和(大杯)",
        "春和(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "夏梦(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬夏梦(中杯)",
        "夏梦(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "夏梦(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬夏梦(大杯)",
        "夏梦(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "秋韵(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬秋韵(中杯)",
        "秋韵(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "秋韵(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬秋韵(大杯)",
        "秋韵(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "冬藏(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬冬藏(中杯)",
        "冬藏(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "冬藏(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬冬藏(大杯)",
        "冬藏(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茉莉雪芽(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬茉莉雪芽(中杯)",
        "茉莉雪芽(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茉莉雪芽(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬茉莉雪芽(大杯)",
        "茉莉雪芽(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茉莉绿(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬茉莉绿(中杯)",
        "茉莉绿(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茉莉绿(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬茉莉绿(大杯)",
        "茉莉绿(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "乌龙戏珠(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬乌龙戏珠(中杯)",
        "乌龙戏珠(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "乌龙戏珠(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬乌龙戏珠(大杯)",
        "乌龙戏珠(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "红韵(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬红韵(中杯)",
        "红韵(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "红韵(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬红韵(大杯)",
        "红韵(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "红袍(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬红袍(中杯)",
        "红袍(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "红袍(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬红袍(大杯)",
        "红袍(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "大红袍(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬大红袍(中杯)",
        "大红袍(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "大红袍(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬大红袍(大杯)",
        "大红袍(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "铁观音(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬铁观音(中杯)",
        "铁观音(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "铁观音(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬铁观音(大杯)",
        "铁观音(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "金观音(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬金观音(中杯)",
        "金观音(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "金观音(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬金观音(大杯)",
        "金观音(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "金骏眉(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬金骏眉(中杯)",
        "金骏眉(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "金骏眉(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬金骏眉(大杯)",
        "金骏眉(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "正山小种(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬正山小种(中杯)",
        "正山小种(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "正山小种(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬正山小种(大杯)",
        "正山小种(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "滇红(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬滇红(中杯)",
        "滇红(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "滇红(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬滇红(大杯)",
        "滇红(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "滇红(轻乳)(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 27,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "霸王茶姬滇红(轻乳)(中杯)",
        "滇红(轻乳)(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "滇红(轻乳)(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 27,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "霸王茶姬滇红(轻乳)(大杯)",
        "滇红(轻乳)(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "玫瑰(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬玫瑰(中杯)",
        "玫瑰(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "玫瑰(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬玫瑰(大杯)",
        "玫瑰(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "玫瑰(轻乳)(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 26,
      "protein": 0.4,
      "fat": 0.6,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "霸王茶姬玫瑰(轻乳)(中杯)",
        "玫瑰(轻乳)(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "玫瑰(轻乳)(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 26,
      "protein": 0.4,
      "fat": 0.6,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "霸王茶姬玫瑰(轻乳)(大杯)",
        "玫瑰(轻乳)(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "桂花(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬桂花(中杯)",
        "桂花(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "桂花(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬桂花(大杯)",
        "桂花(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "桂花(轻乳)(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 25.6,
      "protein": 0.4,
      "fat": 0.6,
      "carb": 3.4,
      "sugar": 2.2,
      "aliases": [
        "霸王茶姬桂花(轻乳)(中杯)",
        "桂花(轻乳)(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "桂花(轻乳)(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 25.6,
      "protein": 0.4,
      "fat": 0.6,
      "carb": 3.4,
      "sugar": 2.1,
      "aliases": [
        "霸王茶姬桂花(轻乳)(大杯)",
        "桂花(轻乳)(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜桃(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬蜜桃(中杯)",
        "蜜桃(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜桃(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬蜜桃(大杯)",
        "蜜桃(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "荔枝(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬荔枝(中杯)",
        "荔枝(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "荔枝(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬荔枝(大杯)",
        "荔枝(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "杨梅(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬杨梅(中杯)",
        "杨梅(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "杨梅(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬杨梅(大杯)",
        "杨梅(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "葡萄(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬葡萄(中杯)",
        "葡萄(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "葡萄(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬葡萄(大杯)",
        "葡萄(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "草莓(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬草莓(中杯)",
        "草莓(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "草莓(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬草莓(大杯)",
        "草莓(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "芒果(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬芒果(中杯)",
        "芒果(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "芒果(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬芒果(大杯)",
        "芒果(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "西柚(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬西柚(中杯)",
        "西柚(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "西柚(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬西柚(大杯)",
        "西柚(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "柠檬(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬柠檬(中杯)",
        "柠檬(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "柠檬(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬柠檬(大杯)",
        "柠檬(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "橙子(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬橙子(中杯)",
        "橙子(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "橙子(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 36,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "霸王茶姬橙子(大杯)",
        "橙子(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸王茶姬纯茶(茉莉)(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(茉莉)(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸王茶姬纯茶(茉莉)(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(茉莉)(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸王茶姬纯茶(乌龙)(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(乌龙)(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸王茶姬纯茶(乌龙)(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(乌龙)(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸王茶姬纯茶(红茶)(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(红茶)(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸王茶姬纯茶(红茶)(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(红茶)(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸王茶姬纯茶(绿茶)(中杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(绿茶)(中杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸王茶姬纯茶(绿茶)(大杯)",
      "brand": "霸王茶姬",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(绿茶)(大杯)"
      ],
      "dataSource": "霸王茶姬官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "多肉葡萄(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶多肉葡萄",
        "喜茶多肉葡萄(标准)",
        "多肉葡萄(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶多肉葡萄(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "喜茶多肉葡萄",
        "多肉葡萄(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "多肉芒芒(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶多肉芒芒(标准)",
        "多肉芒芒(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶多肉芒芒(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "多肉芒芒(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "多肉桃桃(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶多肉桃桃(标准)",
        "多肉桃桃(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶多肉桃桃(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "多肉桃桃(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "多肉荔枝(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶多肉荔枝(标准)",
        "多肉荔枝(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶多肉荔枝(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "多肉荔枝(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "多肉杨梅(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶多肉杨梅(标准)",
        "多肉杨梅(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶多肉杨梅(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "多肉杨梅(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "多肉青提(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶多肉青提(标准)",
        "多肉青提(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶多肉青提(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "多肉青提(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "芝芝莓莓(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶芝芝莓莓(标准)",
        "芝芝莓莓(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶芝芝莓莓(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "芝芝莓莓(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "芝芝芒芒(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶芝芝芒芒(标准)",
        "芝芝芒芒(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶芝芝芒芒(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "芝芝芒芒(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "芝芝桃桃(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶芝芝桃桃(标准)",
        "芝芝桃桃(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶芝芝桃桃(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "芝芝桃桃(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "芝芝绿妍(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶芝芝绿妍(标准)",
        "芝芝绿妍(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶芝芝绿妍(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "芝芝绿妍(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "芝芝金凤(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶芝芝金凤(标准)",
        "芝芝金凤(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶芝芝金凤(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "芝芝金凤(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "芝芝红韵(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶芝芝红韵(标准)",
        "芝芝红韵(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶芝芝红韵(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "芝芝红韵(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯红柚(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "满杯红柚(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯红柚(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "满杯红柚(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯橙橙(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "满杯橙橙(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯橙橙(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "满杯橙橙(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯金菠萝(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "满杯金菠萝(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯金菠萝(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "满杯金菠萝(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯百香果(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "满杯百香果(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯百香果(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "满杯百香果(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯西柚(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "满杯西柚(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯西柚(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "满杯西柚(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯柠檬(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶满杯柠檬(标准)",
        "满杯柠檬(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯柠檬(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "满杯柠檬(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯葡萄(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "满杯葡萄(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯葡萄(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "满杯葡萄(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯芒果(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "满杯芒果(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯芒果(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "满杯芒果(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯草莓(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "满杯草莓(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯草莓(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "满杯草莓(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯荔枝(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "满杯荔枝(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯荔枝(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "满杯荔枝(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯杨梅(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "满杯杨梅(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯杨梅(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "满杯杨梅(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯青提(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "满杯青提(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "喜茶满杯青提(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "满杯青提(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "轻芝莓莓(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 32,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 4.8,
      "sugar": 3.6,
      "aliases": [
        "喜茶轻芝莓莓(标准)",
        "轻芝莓莓(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "轻芝莓莓(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 32,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 4.9,
      "sugar": 3.6,
      "aliases": [
        "喜茶轻芝莓莓(大杯)",
        "轻芝莓莓(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "轻芝芒芒(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 33,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 5,
      "sugar": 3.8,
      "aliases": [
        "喜茶轻芝芒芒(标准)",
        "轻芝芒芒(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "轻芝芒芒(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 33,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 5,
      "sugar": 3.9,
      "aliases": [
        "喜茶轻芝芒芒(大杯)",
        "轻芝芒芒(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "轻芝桃桃(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 31.6,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 4.6,
      "sugar": 3.4,
      "aliases": [
        "喜茶轻芝桃桃(标准)",
        "轻芝桃桃(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "轻芝桃桃(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 31.6,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 4.6,
      "sugar": 3.4,
      "aliases": [
        "喜茶轻芝桃桃(大杯)",
        "轻芝桃桃(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "烤黑糖波波(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "黑糖波波",
        "喜茶烤黑糖波波(标准)",
        "烤黑糖波波(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "烤黑糖波波(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "黑糖波波",
        "喜茶烤黑糖波波(大杯)",
        "烤黑糖波波(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "烤黑糖波波(轻)(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "喜茶烤黑糖波波(轻)(标准)",
        "烤黑糖波波(轻)(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "烤黑糖波波(轻)(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "喜茶烤黑糖波波(轻)(大杯)",
        "烤黑糖波波(轻)(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "豆豆波波(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶豆豆波波(标准)",
        "豆豆波波(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "豆豆波波(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "喜茶豆豆波波(大杯)",
        "豆豆波波(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "芋泥波波(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶芋泥波波(标准)",
        "芋泥波波(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "芋泥波波(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "喜茶芋泥波波(大杯)",
        "芋泥波波(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "血糯米波波(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶血糯米波波(标准)",
        "血糯米波波(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "血糯米波波(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "喜茶血糯米波波(大杯)",
        "血糯米波波(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰芒芒(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶椰椰芒芒(标准)",
        "椰椰芒芒(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰芒芒(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "喜茶椰椰芒芒(大杯)",
        "椰椰芒芒(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰葡萄(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶椰椰葡萄(标准)",
        "椰椰葡萄(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰葡萄(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "喜茶椰椰葡萄(大杯)",
        "椰椰葡萄(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰桃桃(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶椰椰桃桃(标准)",
        "椰椰桃桃(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰桃桃(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "喜茶椰椰桃桃(大杯)",
        "椰椰桃桃(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰荔枝(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶椰椰荔枝(标准)",
        "椰椰荔枝(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰荔枝(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "喜茶椰椰荔枝(大杯)",
        "椰椰荔枝(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰杨梅(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶椰椰杨梅(标准)",
        "椰椰杨梅(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰杨梅(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "喜茶椰椰杨梅(大杯)",
        "椰椰杨梅(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰青提(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶椰椰青提(标准)",
        "椰椰青提(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰青提(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "喜茶椰椰青提(大杯)",
        "椰椰青提(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰草莓(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶椰椰草莓(标准)",
        "椰椰草莓(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰草莓(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "喜茶椰椰草莓(大杯)",
        "椰椰草莓(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰西柚(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶椰椰西柚(标准)",
        "椰椰西柚(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰西柚(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "喜茶椰椰西柚(大杯)",
        "椰椰西柚(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰柠檬(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶椰椰柠檬(标准)",
        "椰椰柠檬(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰柠檬(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "喜茶椰椰柠檬(大杯)",
        "椰椰柠檬(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰橙橙(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶椰椰橙橙(标准)",
        "椰椰橙橙(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰橙橙(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "喜茶椰椰橙橙(大杯)",
        "椰椰橙橙(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰红柚(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶椰椰红柚(标准)",
        "椰椰红柚(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰红柚(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "喜茶椰椰红柚(大杯)",
        "椰椰红柚(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰金菠萝(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶椰椰金菠萝(标准)",
        "椰椰金菠萝(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰金菠萝(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "喜茶椰椰金菠萝(大杯)",
        "椰椰金菠萝(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰百香果(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.2,
      "carb": 6,
      "sugar": 4.8,
      "aliases": [
        "喜茶椰椰百香果(标准)",
        "椰椰百香果(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰椰百香果(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 38,
      "protein": 0.4,
      "fat": 1.1,
      "carb": 6,
      "sugar": 4.9,
      "aliases": [
        "喜茶椰椰百香果(大杯)",
        "椰椰百香果(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "纯绿妍(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "喜茶纯绿妍(标准)",
        "纯绿妍(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "纯绿妍(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "喜茶纯绿妍(大杯)",
        "纯绿妍(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "纯金凤(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "喜茶纯金凤(标准)",
        "纯金凤(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "纯金凤(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "喜茶纯金凤(大杯)",
        "纯金凤(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "纯红韵(标准)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "喜茶纯红韵(标准)",
        "纯红韵(标准)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "纯红韵(大杯)",
      "brand": "喜茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "喜茶纯红韵(大杯)",
        "纯红韵(大杯)"
      ],
      "dataSource": "喜茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士草莓(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪霸气芝士草莓",
        "奈雪的茶霸气芝士草莓(标准)",
        "霸气芝士草莓(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士草莓(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪霸气芝士草莓",
        "奈雪的茶霸气芝士草莓(大杯)",
        "霸气芝士草莓(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士芒果(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士芒果(标准)",
        "霸气芝士芒果(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士芒果(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士芒果(大杯)",
        "霸气芝士芒果(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士葡萄(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士葡萄(标准)",
        "霸气芝士葡萄(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士葡萄(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士葡萄(大杯)",
        "霸气芝士葡萄(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士桃桃(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士桃桃(标准)",
        "霸气芝士桃桃(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士桃桃(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士桃桃(大杯)",
        "霸气芝士桃桃(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士橙橙(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士橙橙(标准)",
        "霸气芝士橙橙(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士橙橙(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士橙橙(大杯)",
        "霸气芝士橙橙(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士西柚(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士西柚(标准)",
        "霸气芝士西柚(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士西柚(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士西柚(大杯)",
        "霸气芝士西柚(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士柠檬(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士柠檬(标准)",
        "霸气芝士柠檬(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士柠檬(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士柠檬(大杯)",
        "霸气芝士柠檬(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士荔枝(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士荔枝(标准)",
        "霸气芝士荔枝(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士荔枝(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士荔枝(大杯)",
        "霸气芝士荔枝(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士杨梅(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士杨梅(标准)",
        "霸气芝士杨梅(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士杨梅(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士杨梅(大杯)",
        "霸气芝士杨梅(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士青提(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士青提(标准)",
        "霸气芝士青提(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士青提(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士青提(大杯)",
        "霸气芝士青提(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士金菠萝(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士金菠萝(标准)",
        "霸气芝士金菠萝(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士金菠萝(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士金菠萝(大杯)",
        "霸气芝士金菠萝(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士百香果(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士百香果(标准)",
        "霸气芝士百香果(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士百香果(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士百香果(大杯)",
        "霸气芝士百香果(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士红柚(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士红柚(标准)",
        "霸气芝士红柚(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士红柚(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士红柚(大杯)",
        "霸气芝士红柚(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士金桔(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士金桔(标准)",
        "霸气芝士金桔(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士金桔(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士金桔(大杯)",
        "霸气芝士金桔(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士西瓜(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士西瓜(标准)",
        "霸气芝士西瓜(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士西瓜(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士西瓜(大杯)",
        "霸气芝士西瓜(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士哈密瓜(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士哈密瓜(标准)",
        "霸气芝士哈密瓜(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士哈密瓜(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士哈密瓜(大杯)",
        "霸气芝士哈密瓜(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士火龙果(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士火龙果(标准)",
        "霸气芝士火龙果(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士火龙果(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士火龙果(大杯)",
        "霸气芝士火龙果(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士牛油果(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士牛油果(标准)",
        "霸气芝士牛油果(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士牛油果(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士牛油果(大杯)",
        "霸气芝士牛油果(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士椰椰(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士椰椰(标准)",
        "霸气芝士椰椰(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士椰椰(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士椰椰(大杯)",
        "霸气芝士椰椰(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士芋泥(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士芋泥(标准)",
        "霸气芝士芋泥(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士芋泥(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士芋泥(大杯)",
        "霸气芝士芋泥(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士血糯米(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士血糯米(标准)",
        "霸气芝士血糯米(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士血糯米(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士血糯米(大杯)",
        "霸气芝士血糯米(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士豆豆(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士豆豆(标准)",
        "霸气芝士豆豆(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士豆豆(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士豆豆(大杯)",
        "霸气芝士豆豆(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士黑糖(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士黑糖(标准)",
        "霸气芝士黑糖(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士黑糖(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 37,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.6,
      "sugar": 4.4,
      "aliases": [
        "奈雪的茶霸气芝士黑糖(大杯)",
        "霸气芝士黑糖(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士轻乳(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 30,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 4.4,
      "sugar": 3.2,
      "aliases": [
        "奈雪的茶霸气芝士轻乳(标准)",
        "霸气芝士轻乳(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "霸气芝士轻乳(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 30,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 4.4,
      "sugar": 3.1,
      "aliases": [
        "奈雪的茶霸气芝士轻乳(大杯)",
        "霸气芝士轻乳(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪纯茶(茉莉)(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "奈雪的茶纯茶(茉莉)(标准)",
        "纯茶(茉莉)(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪纯茶(茉莉)(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "奈雪的茶纯茶(茉莉)(大杯)",
        "纯茶(茉莉)(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪纯茶(乌龙)(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "奈雪的茶纯茶(乌龙)(标准)",
        "纯茶(乌龙)(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪纯茶(乌龙)(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "奈雪的茶纯茶(乌龙)(大杯)",
        "纯茶(乌龙)(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪纯茶(红茶)(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "奈雪的茶纯茶(红茶)(标准)",
        "纯茶(红茶)(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪纯茶(红茶)(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "奈雪的茶纯茶(红茶)(大杯)",
        "纯茶(红茶)(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪纯茶(绿茶)(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "奈雪的茶纯茶(绿茶)(标准)",
        "纯茶(绿茶)(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪纯茶(绿茶)(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "奈雪的茶纯茶(绿茶)(大杯)",
        "纯茶(绿茶)(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "轻乳(草莓)(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 29,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 4,
      "sugar": 2.8,
      "aliases": [
        "奈雪的茶轻乳(草莓)(标准)",
        "轻乳(草莓)(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪轻乳(草莓)(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 29,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 4,
      "sugar": 2.9,
      "aliases": [
        "奈雪的茶轻乳(草莓)(大杯)",
        "轻乳(草莓)(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "轻乳(芒果)(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 29.6,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 4.2,
      "sugar": 3,
      "aliases": [
        "奈雪的茶轻乳(芒果)(标准)",
        "轻乳(芒果)(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪轻乳(芒果)(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 29.6,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 4.1,
      "sugar": 3,
      "aliases": [
        "奈雪的茶轻乳(芒果)(大杯)",
        "轻乳(芒果)(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "轻乳(葡萄)(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 28.4,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.8,
      "sugar": 2.6,
      "aliases": [
        "奈雪的茶轻乳(葡萄)(标准)",
        "轻乳(葡萄)(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪轻乳(葡萄)(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 28.4,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.9,
      "sugar": 2.6,
      "aliases": [
        "奈雪的茶轻乳(葡萄)(大杯)",
        "轻乳(葡萄)(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "轻乳(桃桃)(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 28,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "奈雪的茶轻乳(桃桃)(标准)",
        "轻乳(桃桃)(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪轻乳(桃桃)(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 28,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "奈雪的茶轻乳(桃桃)(大杯)",
        "轻乳(桃桃)(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "轻乳(橙橙)(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 27.6,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "奈雪的茶轻乳(橙橙)(标准)",
        "轻乳(橙橙)(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪轻乳(橙橙)(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 27.6,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "奈雪的茶轻乳(橙橙)(大杯)",
        "轻乳(橙橙)(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "轻乳(西柚)(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 27,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.4,
      "sugar": 2.2,
      "aliases": [
        "奈雪的茶轻乳(西柚)(标准)",
        "轻乳(西柚)(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪轻乳(西柚)(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 27,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.4,
      "sugar": 2.1,
      "aliases": [
        "奈雪的茶轻乳(西柚)(大杯)",
        "轻乳(西柚)(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "轻乳(柠檬)(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 26,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.2,
      "sugar": 2,
      "aliases": [
        "奈雪的茶轻乳(柠檬)(标准)",
        "轻乳(柠檬)(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪轻乳(柠檬)(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 26,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.1,
      "sugar": 2,
      "aliases": [
        "奈雪的茶轻乳(柠檬)(大杯)",
        "轻乳(柠檬)(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "轻乳(荔枝)(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 28.4,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.8,
      "sugar": 2.6,
      "aliases": [
        "奈雪的茶轻乳(荔枝)(标准)",
        "轻乳(荔枝)(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪轻乳(荔枝)(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 28.4,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.9,
      "sugar": 2.6,
      "aliases": [
        "奈雪的茶轻乳(荔枝)(大杯)",
        "轻乳(荔枝)(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "轻乳(杨梅)(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 28,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "奈雪的茶轻乳(杨梅)(标准)",
        "轻乳(杨梅)(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪轻乳(杨梅)(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 28,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "奈雪的茶轻乳(杨梅)(大杯)",
        "轻乳(杨梅)(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "轻乳(青提)(标准)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 27.6,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "奈雪的茶轻乳(青提)(标准)",
        "轻乳(青提)(标准)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "奈雪轻乳(青提)(大杯)",
      "brand": "奈雪的茶",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 27.6,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "奈雪的茶轻乳(青提)(大杯)",
        "轻乳(青提)(大杯)"
      ],
      "dataSource": "奈雪的茶官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "冰鲜柠檬水(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城柠檬水",
        "柠檬水",
        "蜜雪冰城冰鲜柠檬水(标准)",
        "冰鲜柠檬水(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "冰鲜柠檬水(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城柠檬水",
        "柠檬水",
        "蜜雪冰城冰鲜柠檬水(大杯)",
        "冰鲜柠檬水(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "珍珠奶茶(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪珍珠奶茶",
        "蜜雪冰城珍珠奶茶(标准)",
        "珍珠奶茶(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "珍珠奶茶(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪珍珠奶茶",
        "蜜雪冰城珍珠奶茶(大杯)",
        "珍珠奶茶(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰果奶茶(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城椰果奶茶(标准)",
        "椰果奶茶(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "椰果奶茶(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城椰果奶茶(大杯)",
        "椰果奶茶(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "布丁奶茶(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城布丁奶茶(标准)",
        "布丁奶茶(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "布丁奶茶(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城布丁奶茶(大杯)",
        "布丁奶茶(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "红豆奶茶(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城红豆奶茶(标准)",
        "红豆奶茶(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "红豆奶茶(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城红豆奶茶(大杯)",
        "红豆奶茶(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "燕麦奶茶(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城燕麦奶茶(标准)",
        "燕麦奶茶(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "燕麦奶茶(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城燕麦奶茶(大杯)",
        "燕麦奶茶(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "芋圆奶茶(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城芋圆奶茶(标准)",
        "芋圆奶茶(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "芋圆奶茶(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城芋圆奶茶(大杯)",
        "芋圆奶茶(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "烧仙草(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城烧仙草(标准)",
        "烧仙草(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "烧仙草(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城烧仙草(大杯)",
        "烧仙草(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "杨枝甘露(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城杨枝甘露(标准)",
        "杨枝甘露(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪杨枝甘露(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城杨枝甘露(大杯)",
        "杨枝甘露(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯百香果(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯百香果(标准)",
        "满杯百香果(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯百香果(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯百香果(大杯)",
        "满杯百香果(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯西柚(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯西柚(标准)",
        "满杯西柚(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯西柚(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯西柚(大杯)",
        "满杯西柚(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯橙橙(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯橙橙(标准)",
        "满杯橙橙(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯橙橙(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯橙橙(大杯)",
        "满杯橙橙(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯葡萄(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯葡萄(标准)",
        "满杯葡萄(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯葡萄(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯葡萄(大杯)",
        "满杯葡萄(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯芒果(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯芒果(标准)",
        "满杯芒果(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯芒果(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯芒果(大杯)",
        "满杯芒果(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯草莓(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯草莓(标准)",
        "满杯草莓(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯草莓(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯草莓(大杯)",
        "满杯草莓(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯荔枝(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯荔枝(标准)",
        "满杯荔枝(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯荔枝(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯荔枝(大杯)",
        "满杯荔枝(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯杨梅(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯杨梅(标准)",
        "满杯杨梅(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯杨梅(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯杨梅(大杯)",
        "满杯杨梅(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯青提(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯青提(标准)",
        "满杯青提(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯青提(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯青提(大杯)",
        "满杯青提(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯金菠萝(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯金菠萝(标准)",
        "满杯金菠萝(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯金菠萝(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯金菠萝(大杯)",
        "满杯金菠萝(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯红柚(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯红柚(标准)",
        "满杯红柚(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪满杯红柚(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯红柚(大杯)",
        "满杯红柚(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯金桔(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯金桔(标准)",
        "满杯金桔(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯金桔(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯金桔(大杯)",
        "满杯金桔(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯西瓜(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯西瓜(标准)",
        "满杯西瓜(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯西瓜(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯西瓜(大杯)",
        "满杯西瓜(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯哈密瓜(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯哈密瓜(标准)",
        "满杯哈密瓜(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯哈密瓜(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯哈密瓜(大杯)",
        "满杯哈密瓜(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯火龙果(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯火龙果(标准)",
        "满杯火龙果(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯火龙果(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯火龙果(大杯)",
        "满杯火龙果(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯牛油果(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯牛油果(标准)",
        "满杯牛油果(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯牛油果(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯牛油果(大杯)",
        "满杯牛油果(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯椰椰(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯椰椰(标准)",
        "满杯椰椰(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯椰椰(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯椰椰(大杯)",
        "满杯椰椰(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯芋泥(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯芋泥(标准)",
        "满杯芋泥(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯芋泥(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯芋泥(大杯)",
        "满杯芋泥(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯血糯米(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯血糯米(标准)",
        "满杯血糯米(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯血糯米(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯血糯米(大杯)",
        "满杯血糯米(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯豆豆(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯豆豆(标准)",
        "满杯豆豆(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯豆豆(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯豆豆(大杯)",
        "满杯豆豆(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯黑糖(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 24,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 4.8,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯黑糖(标准)",
        "满杯黑糖(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯黑糖(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 24,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 4.9,
      "sugar": 4,
      "aliases": [
        "蜜雪冰城满杯黑糖(大杯)",
        "满杯黑糖(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯轻乳(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 20,
      "protein": 0.2,
      "fat": 0.4,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "蜜雪冰城满杯轻乳(标准)",
        "满杯轻乳(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "满杯轻乳(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 20,
      "protein": 0.1,
      "fat": 0.4,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "蜜雪冰城满杯轻乳(大杯)",
        "满杯轻乳(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪纯茶(茉莉)(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "蜜雪冰城纯茶(茉莉)(标准)",
        "纯茶(茉莉)(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪纯茶(茉莉)(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "蜜雪冰城纯茶(茉莉)(大杯)",
        "纯茶(茉莉)(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪纯茶(乌龙)(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "蜜雪冰城纯茶(乌龙)(标准)",
        "纯茶(乌龙)(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪纯茶(乌龙)(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "蜜雪冰城纯茶(乌龙)(大杯)",
        "纯茶(乌龙)(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪纯茶(红茶)(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "蜜雪冰城纯茶(红茶)(标准)",
        "纯茶(红茶)(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪纯茶(红茶)(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "蜜雪冰城纯茶(红茶)(大杯)",
        "纯茶(红茶)(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪纯茶(绿茶)(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "蜜雪冰城纯茶(绿茶)(标准)",
        "纯茶(绿茶)(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪纯茶(绿茶)(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "蜜雪冰城纯茶(绿茶)(大杯)",
        "纯茶(绿茶)(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "圣代(原味)(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 200,
      "kcal": 90,
      "protein": 2,
      "fat": 3,
      "carb": 14,
      "sugar": 11,
      "aliases": [
        "蜜雪圣代",
        "蜜雪冰城圣代(原味)(标准)",
        "圣代(原味)(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "圣代(草莓)(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 200,
      "kcal": 87.5,
      "protein": 1.5,
      "fat": 2.5,
      "carb": 15,
      "sugar": 12,
      "aliases": [
        "蜜雪冰城圣代(草莓)(标准)",
        "圣代(草莓)(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "圣代(巧克力)(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 200,
      "kcal": 95,
      "protein": 2,
      "fat": 3.5,
      "carb": 14,
      "sugar": 11,
      "aliases": [
        "蜜雪冰城圣代(巧克力)(标准)",
        "圣代(巧克力)(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "摇摇奶昔(草莓)(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 400,
      "kcal": 55,
      "protein": 1,
      "fat": 1.5,
      "carb": 9,
      "sugar": 7.5,
      "aliases": [
        "蜜雪冰城摇摇奶昔(草莓)(标准)",
        "摇摇奶昔(草莓)(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "摇摇奶昔(芒果)(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 400,
      "kcal": 56.3,
      "protein": 1,
      "fat": 1.5,
      "carb": 9.3,
      "sugar": 7.8,
      "aliases": [
        "蜜雪冰城摇摇奶昔(芒果)(标准)",
        "摇摇奶昔(芒果)(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "摇摇奶昔(奥利奥)(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 400,
      "kcal": 60,
      "protein": 1,
      "fat": 2,
      "carb": 9.5,
      "sugar": 7.5,
      "aliases": [
        "蜜雪冰城摇摇奶昔(奥利奥)(标准)",
        "摇摇奶昔(奥利奥)(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "咖啡(美式)(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 360,
      "kcal": 1.4,
      "protein": 0,
      "fat": 0,
      "carb": 0.3,
      "sugar": 0,
      "aliases": [
        "蜜雪美式",
        "蜜雪冰城咖啡(美式)(标准)",
        "咖啡(美式)(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "咖啡(美式)(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 480,
      "kcal": 1.3,
      "protein": 0,
      "fat": 0,
      "carb": 0.2,
      "sugar": 0,
      "aliases": [
        "蜜雪美式",
        "蜜雪冰城咖啡(美式)(大杯)",
        "咖啡(美式)(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "咖啡(拿铁)(标准)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 360,
      "kcal": 41.7,
      "protein": 2.2,
      "fat": 1.9,
      "carb": 3.9,
      "sugar": 3.3,
      "aliases": [
        "蜜雪冰城咖啡(拿铁)(标准)",
        "咖啡(拿铁)(标准)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "咖啡(拿铁)(大杯)",
      "brand": "蜜雪冰城",
      "category": "奶茶",
      "defaultWeight": 480,
      "kcal": 41.7,
      "protein": 2.1,
      "fat": 1.9,
      "carb": 4,
      "sugar": 3.3,
      "aliases": [
        "蜜雪冰城咖啡(拿铁)(大杯)",
        "咖啡(拿铁)(大杯)"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "蜜雪脆筒",
      "brand": "蜜雪冰城",
      "category": "甜品",
      "defaultWeight": 60,
      "kcal": 156.7,
      "protein": 3.3,
      "fat": 5,
      "carb": 25,
      "sugar": 20,
      "aliases": [
        "甜筒"
      ],
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "蜜雪圣代杯",
      "brand": "蜜雪冰城",
      "category": "甜品",
      "defaultWeight": 200,
      "kcal": 90,
      "protein": 2,
      "fat": 3,
      "carb": 14,
      "sugar": 11,
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "蜜雪蛋糕",
      "brand": "蜜雪冰城",
      "category": "甜品",
      "defaultWeight": 90,
      "kcal": 311.1,
      "protein": 4.4,
      "fat": 13.3,
      "carb": 42.2,
      "sugar": 24.4,
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "甜品"
      ]
    },
  {
      "name": "蜜雪面包",
      "brand": "蜜雪冰城",
      "category": "小食",
      "defaultWeight": 80,
      "kcal": 275,
      "protein": 7.5,
      "fat": 5,
      "carb": 45,
      "sugar": 10,
      "dataSource": "蜜雪冰城官网营养信息",
      "tags": [
        "小食"
      ]
    },
  {
      "name": "沪上阿姨血糯米奶茶(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "沪上阿姨血糯米",
        "血糯米",
        "血糯米奶茶(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨血糯米奶茶(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "沪上阿姨血糯米",
        "血糯米",
        "血糯米奶茶(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨厚芋泥波波(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "沪上厚芋泥",
        "厚芋泥波波(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨厚芋泥波波(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "沪上厚芋泥",
        "厚芋泥波波(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨多肉葡萄(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "多肉葡萄(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨多肉葡萄(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "多肉葡萄(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨多肉芒芒(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "多肉芒芒(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨多肉芒芒(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "多肉芒芒(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨多肉桃桃(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "多肉桃桃(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨多肉桃桃(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "多肉桃桃(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨多肉荔枝(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "多肉荔枝(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨多肉荔枝(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "多肉荔枝(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨多肉杨梅(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "多肉杨梅(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨多肉杨梅(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "多肉杨梅(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨多肉青提(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "多肉青提(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨多肉青提(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "多肉青提(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨芝芝莓莓(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "芝芝莓莓(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨芝芝莓莓(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "芝芝莓莓(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨芝芝芒芒(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "芝芝芒芒(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨芝芝芒芒(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "芝芝芒芒(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨芝芝桃桃(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "芝芝桃桃(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨芝芝桃桃(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "芝芝桃桃(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨芝芝绿妍(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "芝芝绿妍(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨芝芝绿妍(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "芝芝绿妍(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨芝芝金凤(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "芝芝金凤(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨芝芝金凤(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "芝芝金凤(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨芝芝红韵(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "芝芝红韵(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨芝芝红韵(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "芝芝红韵(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯红柚(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "满杯红柚(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯红柚(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "满杯红柚(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯橙橙(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "满杯橙橙(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯橙橙(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "满杯橙橙(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯金菠萝(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "满杯金菠萝(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯金菠萝(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "满杯金菠萝(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯百香果(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "满杯百香果(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯百香果(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "满杯百香果(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯西柚(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "满杯西柚(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯西柚(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "满杯西柚(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯柠檬(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "满杯柠檬(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯柠檬(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "满杯柠檬(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯葡萄(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "满杯葡萄(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯葡萄(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "满杯葡萄(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯芒果(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "满杯芒果(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯芒果(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "满杯芒果(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯草莓(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "满杯草莓(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯草莓(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "满杯草莓(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯荔枝(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "满杯荔枝(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯荔枝(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "满杯荔枝(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯杨梅(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "满杯杨梅(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯杨梅(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "满杯杨梅(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯青提(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.2,
      "aliases": [
        "满杯青提(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨满杯青提(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 35,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.4,
      "sugar": 4.1,
      "aliases": [
        "满杯青提(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(草莓)(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 29,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 4,
      "sugar": 2.8,
      "aliases": [
        "轻乳(草莓)(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(草莓)(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 29,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 4,
      "sugar": 2.9,
      "aliases": [
        "轻乳(草莓)(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(芒果)(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 29.6,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 4.2,
      "sugar": 3,
      "aliases": [
        "轻乳(芒果)(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(芒果)(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 29.6,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 4.1,
      "sugar": 3,
      "aliases": [
        "轻乳(芒果)(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(葡萄)(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 28.4,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.8,
      "sugar": 2.6,
      "aliases": [
        "轻乳(葡萄)(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(葡萄)(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 28.4,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.9,
      "sugar": 2.6,
      "aliases": [
        "轻乳(葡萄)(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(桃桃)(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 28,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "轻乳(桃桃)(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(桃桃)(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 28,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "轻乳(桃桃)(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(橙橙)(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 27.6,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "轻乳(橙橙)(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(橙橙)(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 27.6,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "轻乳(橙橙)(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(西柚)(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 27,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.4,
      "sugar": 2.2,
      "aliases": [
        "轻乳(西柚)(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(西柚)(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 27,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.4,
      "sugar": 2.1,
      "aliases": [
        "轻乳(西柚)(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(柠檬)(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 26,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.2,
      "sugar": 2,
      "aliases": [
        "轻乳(柠檬)(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(柠檬)(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 26,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.1,
      "sugar": 2,
      "aliases": [
        "轻乳(柠檬)(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(荔枝)(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 28.4,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.8,
      "sugar": 2.6,
      "aliases": [
        "轻乳(荔枝)(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(荔枝)(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 28.4,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.9,
      "sugar": 2.6,
      "aliases": [
        "轻乳(荔枝)(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(杨梅)(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 28,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "轻乳(杨梅)(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(杨梅)(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 28,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "轻乳(杨梅)(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(青提)(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 27.6,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "轻乳(青提)(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨轻乳(青提)(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 27.6,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "轻乳(青提)(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨纯茶(茉莉)(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(茉莉)(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨纯茶(茉莉)(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(茉莉)(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨纯茶(乌龙)(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(乌龙)(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨纯茶(乌龙)(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(乌龙)(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨纯茶(红茶)(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(红茶)(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨纯茶(红茶)(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(红茶)(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨纯茶(绿茶)(中杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(绿茶)(中杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "沪上阿姨纯茶(绿茶)(大杯)",
      "brand": "沪上阿姨",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(绿茶)(大杯)"
      ],
      "dataSource": "沪上阿姨官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "杨枝甘露(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "茶百道杨枝甘露",
        "茶百道杨枝甘露(中杯)",
        "杨枝甘露(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道杨枝甘露(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "茶百道杨枝甘露",
        "杨枝甘露(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道多肉葡萄(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "多肉葡萄(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道多肉葡萄(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "多肉葡萄(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道多肉芒芒(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "多肉芒芒(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道多肉芒芒(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "多肉芒芒(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道多肉桃桃(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "多肉桃桃(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道多肉桃桃(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "多肉桃桃(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道多肉荔枝(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "多肉荔枝(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道多肉荔枝(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "多肉荔枝(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道多肉杨梅(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "多肉杨梅(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道多肉杨梅(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "多肉杨梅(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道多肉青提(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "多肉青提(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道多肉青提(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "多肉青提(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道芝芝莓莓(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "芝芝莓莓(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道芝芝莓莓(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "芝芝莓莓(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道芝芝芒芒(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "芝芝芒芒(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道芝芝芒芒(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "芝芝芒芒(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道芝芝桃桃(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "芝芝桃桃(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道芝芝桃桃(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "芝芝桃桃(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道芝芝绿妍(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "芝芝绿妍(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道芝芝绿妍(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "芝芝绿妍(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道芝芝金凤(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "芝芝金凤(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道芝芝金凤(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "芝芝金凤(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道芝芝红韵(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "芝芝红韵(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道芝芝红韵(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "芝芝红韵(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯红柚(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "满杯红柚(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯红柚(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "满杯红柚(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯橙橙(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "满杯橙橙(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯橙橙(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "满杯橙橙(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯金菠萝(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "满杯金菠萝(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯金菠萝(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "满杯金菠萝(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯百香果(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "满杯百香果(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯百香果(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "满杯百香果(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯西柚(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "满杯西柚(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯西柚(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "满杯西柚(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯柠檬(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "满杯柠檬(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯柠檬(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "满杯柠檬(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯葡萄(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "满杯葡萄(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯葡萄(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "满杯葡萄(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯芒果(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "满杯芒果(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯芒果(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "满杯芒果(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯草莓(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "满杯草莓(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯草莓(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "满杯草莓(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯荔枝(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "满杯荔枝(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯荔枝(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "满杯荔枝(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯杨梅(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "满杯杨梅(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯杨梅(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "满杯杨梅(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯青提(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "满杯青提(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道满杯青提(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "满杯青提(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道血糯米奶茶(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "血糯米奶茶(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道血糯米奶茶(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "血糯米奶茶(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道厚芋泥波波(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.2,
      "sugar": 4,
      "aliases": [
        "厚芋泥波波(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道厚芋泥波波(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 34,
      "protein": 0.4,
      "fat": 1,
      "carb": 5.1,
      "sugar": 4,
      "aliases": [
        "厚芋泥波波(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(草莓)(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 28,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "轻乳(草莓)(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(草莓)(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 28,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.6,
      "sugar": 2.4,
      "aliases": [
        "轻乳(草莓)(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(芒果)(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 28.6,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.8,
      "sugar": 2.6,
      "aliases": [
        "轻乳(芒果)(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(芒果)(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 28.6,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.9,
      "sugar": 2.6,
      "aliases": [
        "轻乳(芒果)(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(葡萄)(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 27.4,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.4,
      "sugar": 2.2,
      "aliases": [
        "轻乳(葡萄)(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(葡萄)(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 27.4,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.4,
      "sugar": 2.1,
      "aliases": [
        "轻乳(葡萄)(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(桃桃)(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 27,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.2,
      "sugar": 2,
      "aliases": [
        "轻乳(桃桃)(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(桃桃)(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 27,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.1,
      "sugar": 2,
      "aliases": [
        "轻乳(桃桃)(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(橙橙)(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 26.6,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.2,
      "sugar": 2,
      "aliases": [
        "轻乳(橙橙)(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(橙橙)(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 26.6,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.1,
      "sugar": 2,
      "aliases": [
        "轻乳(橙橙)(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(西柚)(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 26,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3,
      "sugar": 1.8,
      "aliases": [
        "轻乳(西柚)(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(西柚)(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 26,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3,
      "sugar": 1.9,
      "aliases": [
        "轻乳(西柚)(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(柠檬)(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 25,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 2.8,
      "sugar": 1.6,
      "aliases": [
        "轻乳(柠檬)(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(柠檬)(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 25,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 2.9,
      "sugar": 1.6,
      "aliases": [
        "轻乳(柠檬)(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(荔枝)(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 27.4,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.4,
      "sugar": 2.2,
      "aliases": [
        "轻乳(荔枝)(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(荔枝)(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 27.4,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.4,
      "sugar": 2.1,
      "aliases": [
        "轻乳(荔枝)(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(杨梅)(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 27,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.2,
      "sugar": 2,
      "aliases": [
        "轻乳(杨梅)(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(杨梅)(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 27,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.1,
      "sugar": 2,
      "aliases": [
        "轻乳(杨梅)(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(青提)(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 26.6,
      "protein": 0.4,
      "fat": 0.8,
      "carb": 3.2,
      "sugar": 2,
      "aliases": [
        "轻乳(青提)(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道轻乳(青提)(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 26.6,
      "protein": 0.4,
      "fat": 0.9,
      "carb": 3.1,
      "sugar": 2,
      "aliases": [
        "轻乳(青提)(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道纯茶(茉莉)(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(茉莉)(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道纯茶(茉莉)(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(茉莉)(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道纯茶(乌龙)(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(乌龙)(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道纯茶(乌龙)(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(乌龙)(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道纯茶(红茶)(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(红茶)(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道纯茶(红茶)(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(红茶)(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道纯茶(绿茶)(中杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 500,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(绿茶)(中杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
  {
      "name": "茶百道纯茶(绿茶)(大杯)",
      "brand": "茶百道",
      "category": "奶茶",
      "defaultWeight": 700,
      "kcal": 0,
      "protein": 0,
      "fat": 0,
      "carb": 0,
      "sugar": 0,
      "aliases": [
        "纯茶(绿茶)(大杯)"
      ],
      "dataSource": "茶百道官网营养信息",
      "tags": [
        "奶茶"
      ]
    },
]
