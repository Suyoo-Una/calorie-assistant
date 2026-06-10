# SearchAuditReport

生成时间：2026-06-10T07:38:23.136Z

## 摘要

- **P0 功能性错误**：0 条
- **P1 可接受差异/歧义**：16 条
- **P2 结构性重名**：80 条
- 跨库精确重名（P2）：**80** 组

## 冲突分级说明

- **P0**：单品被菜谱抢占、成品被食材抢占、点选建议后计算不一致
- **P1**：建议首项与直接计算不同（未点选可接受）、模糊匹配歧义
- **P2**：跨库同名但命中稳定、template/knowledge 重名

## 功能性审计

### SearchPriorityAudit

| 输入 | 结果 | 详情 |
|------|------|------|
| 牛肉 | ✓ | 单一食材库 / 牛肉 |
| 猪肉 | ✓ | 单一食材库 / 猪肉 |
| 鸡肉 | ✓ | 单一食材库 / 鸡胸肉 |
| 虾仁 | ✓ | 单一食材库 / 虾仁 |
| 香蕉 | ✓ | 水果库 / 香蕉 |
| 苹果 | ✓ | 水果库 / 苹果果肉 |
| 咖啡 | ✓ | 成品食物推断 / 咖啡 |
| 拿铁 | ✓ | 饮品库 / 拿铁 |
| 牛肉面 | ✓ | 地方小吃库 / 牛肉面 |
| 牛肉烧麦 | ✓ | 成品食物推断 / 牛肉烧麦 |
| 芹菜炒牛肉 | ✓ | 菜谱模板 / 芹菜炒牛肉 |

### SuggestionBindingAudit

| 场景 | 结果 | 详情 |
|------|------|------|
| 烧麦 → 干蒸烧卖 | ✓ | 菜名知识库 / 干蒸烧卖 |
| 咖啡 → 拿铁 | ✓ | 饮品库 / 拿铁 |
| 牛肉烧麦 → 牛肉烧麦 | ✓ | 成品食物推断 / 牛肉烧麦 |

## 搜索优先级链（当前）

1. 精确成品（模板/早餐/水果/饮品/甜品/零食/品牌）
2. 菜名知识库精确
3. 成品食物推断
4. 菜名知识库模糊
5. 菜谱模板模糊
6. 产品库模糊
7. 单一食材库（最后）

## P0 冲突明细（0 条）

（无）

## P1 冲突明细（16 条）

### 「咖啡」— 建议首项与直接计算不同（未点选建议时可接受）

- **命中来源**：
  - 建议: 澳白咖啡 (饮品)
  - 计算: 咖啡 (成品食物推断)
- **当前结果**：建议→澳白 / 计算→咖啡
- **推荐修复**：用户点选建议后须绑定计算；首项排序差异可后续优化

### 「烧卖」— 建议首项与直接计算不同（未点选建议时可接受）

- **命中来源**：
  - 建议: 干蒸烧卖 (粤菜)
  - 计算: 烧麦 (地方小吃库)
- **当前结果**：建议→干蒸烧卖 / 计算→烧麦
- **推荐修复**：用户点选建议后须绑定计算；首项排序差异可后续优化

### 「奶茶」— 建议首项与直接计算不同（未点选建议时可接受）

- **命中来源**：
  - 建议: 沪上阿姨 · 沪上阿姨血糯米奶茶(大杯) (沪上阿姨)
  - 计算: 珍珠奶茶 (饮品库)
- **当前结果**：建议→沪上阿姨血糯米奶茶(大杯) / 计算→珍珠奶茶
- **推荐修复**：用户点选建议后须绑定计算；首项排序差异可后续优化

### 「牛肉」— 关键词同时被 ≥4 个数据源模糊命中，存在优先级竞争

- **命中来源**：
  - recipe_template
  - dish_knowledge
  - snack
  - ingredient_dictionary
- **当前结果**：单一食材库 → 牛肉
- **推荐修复**：确认当前优先级链是否符合预期；必要时提高精确匹配权重

### 「鸡蛋」— 关键词同时被 ≥4 个数据源模糊命中，存在优先级竞争

- **命中来源**：
  - recipe_template
  - dish_knowledge
  - breakfast
  - fruit
  - ingredient_dictionary
- **当前结果**：早餐库 → 水煮蛋
- **推荐修复**：确认当前优先级链是否符合预期；必要时提高精确匹配权重

### 「杨枝甘露」— 关键词同时被 ≥4 个数据源模糊命中，存在优先级竞争

- **命中来源**：
  - dish_knowledge
  - beverage
  - dessert
  - brand_food
- **当前结果**：地方小吃库 → 杨枝甘露
- **推荐修复**：确认当前优先级链是否符合预期；必要时提高精确匹配权重

### 「生椰拿铁」— 建议首项与直接计算不同（未点选建议时可接受）

- **命中来源**：
  - 建议: 星巴克 · 星巴克生椰拿铁(大杯) (星巴克)
  - 计算: 生椰拿铁 (饮品库)
- **当前结果**：建议→星巴克生椰拿铁(大杯) / 计算→生椰拿铁
- **推荐修复**：用户点选建议后须绑定计算；首项排序差异可后续优化

### 「饭」— 关键词同时被 ≥4 个数据源模糊命中，存在优先级竞争

- **命中来源**：
  - recipe_template
  - dish_knowledge
  - snack
  - ingredient_dictionary
- **当前结果**：菜谱模板 → 黄焖鸡
- **推荐修复**：确认当前优先级链是否符合预期；必要时提高精确匹配权重

### 「饭」— 建议首项与直接计算不同（未点选建议时可接受）

- **命中来源**：
  - 建议: 宫保鸡丁盖饭 (川菜)
  - 计算: 黄焖鸡 (菜谱模板)
- **当前结果**：建议→宫保鸡丁盖饭 / 计算→黄焖鸡
- **推荐修复**：用户点选建议后须绑定计算；首项排序差异可后续优化

### 「面」— 关键词同时被 ≥4 个数据源模糊命中，存在优先级竞争

- **命中来源**：
  - recipe_template
  - dish_knowledge
  - breakfast
  - snack
  - brand_food
  - ingredient_dictionary
- **当前结果**：菜谱模板 → 炸酱面
- **推荐修复**：确认当前优先级链是否符合预期；必要时提高精确匹配权重

### 「面」— 建议首项与直接计算不同（未点选建议时可接受）

- **命中来源**：
  - 建议: biangbiang面 (粉面类)
  - 计算: 炸酱面 (菜谱模板)
- **当前结果**：建议→biangbiang面 / 计算→炸酱面
- **推荐修复**：用户点选建议后须绑定计算；首项排序差异可后续优化

### 「卷」— 建议首项与直接计算不同（未点选建议时可接受）

- **命中来源**：
  - 建议: 老北京鸡肉卷 (肯德基)
  - 计算: 花卷 (早餐库)
- **当前结果**：建议→老北京鸡肉卷 / 计算→花卷
- **推荐修复**：用户点选建议后须绑定计算；首项排序差异可后续优化

### 「蛋糕」— 建议首项与直接计算不同（未点选建议时可接受）

- **命中来源**：
  - 建议: 星巴克蛋糕 (星巴克)
  - 计算: 鸡蛋 (单一食材库)
- **当前结果**：建议→星巴克蛋糕 / 计算→鸡蛋
- **推荐修复**：用户点选建议后须绑定计算；首项排序差异可后续优化

### 「苹果」— 建议首项与直接计算不同（未点选建议时可接受）

- **命中来源**：
  - 建议: 开心乐园苹果片 (麦当劳)
  - 计算: 苹果果肉 (水果库)
- **当前结果**：建议→开心乐园苹果片 / 计算→苹果果肉
- **推荐修复**：用户点选建议后须绑定计算；首项排序差异可后续优化

### 「拿铁」— 建议首项与直接计算不同（未点选建议时可接受）

- **命中来源**：
  - 建议: 库迪咖啡 · 潘帕斯蓝生酪拿铁(大杯) (库迪咖啡)
  - 计算: 拿铁 (饮品库)
- **当前结果**：建议→潘帕斯蓝生酪拿铁(大杯) / 计算→拿铁
- **推荐修复**：用户点选建议后须绑定计算；首项排序差异可后续优化

### 「珍珠奶茶」— 建议首项与直接计算不同（未点选建议时可接受）

- **命中来源**：
  - 建议: 肯德基 · 珍珠奶茶（大份） (肯德基)
  - 计算: 珍珠奶茶 (饮品库)
- **当前结果**：建议→珍珠奶茶（大份） / 计算→珍珠奶茶
- **推荐修复**：用户点选建议后须绑定计算；首项排序差异可后续优化

## P2 冲突明细（80 条）

### 「凉拌黄瓜」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 凉拌黄瓜
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「凉拌木耳」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 凉拌木耳
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「凉拌蒜苗」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 凉拌蒜苗
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「拍黄瓜」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 拍黄瓜
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「凉拌海带」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 凉拌海带
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「凉拌豆芽」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 凉拌豆芽
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「凉拌藕片」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 凉拌藕片
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「凉拌三丝」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 凉拌三丝
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「凉拌花生」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:凉拌花生)
  - dish_knowledge
- **当前结果**：菜谱模板 → 老醋花生米
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「凉拌西芹」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 凉拌西芹
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「凉拌粉丝」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 凉拌粉丝
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「清炒菠菜」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 清炒菠菜
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「蒜蓉菠菜」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:蒜蓉菠菜)
  - dish_knowledge
- **当前结果**：菜谱模板 → 清炒菠菜
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「蚝油生菜」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 蚝油生菜
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「蒜蓉生菜」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:蒜蓉生菜)
  - dish_knowledge
- **当前结果**：菜谱模板 → 蚝油生菜
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「酸辣土豆丝」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 酸辣土豆丝
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「醋溜土豆丝」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:醋溜土豆丝)
  - dish_knowledge
- **当前结果**：菜谱模板 → 酸辣土豆丝
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「手撕包菜」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 手撕包菜
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「干锅包菜」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:干锅包菜)
  - dish_knowledge
- **当前结果**：菜谱模板 → 手撕包菜
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「地三鲜」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 地三鲜
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「东北地三鲜」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:东北地三鲜)
  - dish_knowledge(alias:东北地三鲜)
- **当前结果**：菜谱模板 → 地三鲜
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「蒜蓉西兰花」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:蒜蓉西兰花)
  - dish_knowledge
- **当前结果**：菜谱模板 → 清炒西兰花
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「干煸豆角」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge(alias:干煸豆角)
  - dish_knowledge
- **当前结果**：菜谱模板 → 干煸豆角
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「干煸四季豆」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:干煸四季豆)
  - dish_knowledge
  - dish_knowledge(alias:干煸四季豆)
- **当前结果**：菜谱模板 → 干煸豆角
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「干锅花菜」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 干锅花菜
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「蒜蓉空心菜」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 蒜蓉空心菜
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「清炒空心菜」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:清炒空心菜)
  - dish_knowledge
- **当前结果**：菜谱模板 → 蒜蓉空心菜
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「醋溜白菜」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 醋溜白菜
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「清炒苦瓜」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 清炒苦瓜
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「番茄炒蛋」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 番茄炒蛋
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「西红柿炒鸡蛋」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:西红柿炒鸡蛋)
  - dish_knowledge(alias:西红柿炒鸡蛋)
- **当前结果**：菜谱模板 → 番茄炒蛋
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「西红柿炒蛋」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:西红柿炒蛋)
  - dish_knowledge(alias:西红柿炒蛋)
- **当前结果**：菜谱模板 → 番茄炒蛋
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「韭菜炒蛋」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 韭菜炒蛋
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「苦瓜炒蛋」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 苦瓜炒蛋
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「滑蛋虾仁」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:滑蛋虾仁)
  - dish_knowledge
- **当前结果**：菜谱模板 → 虾仁炒蛋
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「洋葱炒蛋」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 洋葱炒蛋
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「青椒炒蛋」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 青椒炒蛋
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「西葫芦炒蛋」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 西葫芦炒蛋
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「黄瓜炒蛋」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 黄瓜炒蛋
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「木耳炒蛋」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 木耳炒蛋
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「菠菜炒蛋」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 菠菜炒蛋
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「青椒肉丝」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge(alias:青椒肉丝)
- **当前结果**：菜谱模板 → 青椒肉丝
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「鱼香肉丝」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 鱼香肉丝
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「京酱肉丝」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 京酱肉丝
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「回锅肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 回锅肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「四川回锅肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:四川回锅肉)
  - dish_knowledge(alias:四川回锅肉)
- **当前结果**：菜谱模板 → 回锅肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「湖南小炒肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:湖南小炒肉)
  - dish_knowledge
- **当前结果**：菜谱模板 → 小炒肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「农家小炒肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:农家小炒肉)
  - dish_knowledge(alias:农家小炒肉)
  - dish_knowledge
- **当前结果**：菜谱模板 → 小炒肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「红烧肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 红烧肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「东坡肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:东坡肉)
  - dish_knowledge
- **当前结果**：菜谱模板 → 红烧肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「糖醋里脊」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 糖醋里脊
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「木须肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 木须肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「木樨肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:木樨肉)
  - dish_knowledge(alias:木樨肉)
- **当前结果**：菜谱模板 → 木须肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「蒜苔炒肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:蒜苔炒肉)
  - dish_knowledge
- **当前结果**：菜谱模板 → 蒜薹炒肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「木耳炒肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 木耳炒肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「白菜炒肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 白菜炒肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「黄瓜炒肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 黄瓜炒肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「蚂蚁上树」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 蚂蚁上树
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「咕噜肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 咕噜肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「古老肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:古老肉)
  - dish_knowledge(alias:古老肉)
- **当前结果**：菜谱模板 → 咕噜肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「锅包肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：地方小吃库 → 锅包肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「东北锅包肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:东北锅包肉)
  - dish_knowledge(alias:东北锅包肉)
- **当前结果**：地方小吃库 → 锅包肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「土豆烧牛肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 土豆烧牛肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「萝卜炖牛肉」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:萝卜炖牛肉)
  - dish_knowledge
- **当前结果**：菜谱模板 → 胡萝卜炖牛肉
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「宫保鸡丁」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 宫保鸡丁
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「宫保鸡」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:宫保鸡)
  - dish_knowledge(alias:宫保鸡)
- **当前结果**：菜谱模板 → 宫保鸡丁
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「辣子鸡」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 辣子鸡
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「重庆辣子鸡」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:重庆辣子鸡)
  - dish_knowledge(alias:重庆辣子鸡)
- **当前结果**：菜谱模板 → 辣子鸡
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「歌乐山辣子鸡」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:歌乐山辣子鸡)
  - dish_knowledge(alias:歌乐山辣子鸡)
- **当前结果**：菜谱模板 → 辣子鸡
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「可乐鸡翅」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 可乐鸡翅
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「白切鸡」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 白切鸡
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「小鸡炖蘑菇」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 小鸡炖蘑菇
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「东北小鸡炖蘑菇」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:东北小鸡炖蘑菇)
  - dish_knowledge(alias:东北小鸡炖蘑菇)
- **当前结果**：菜谱模板 → 小鸡炖蘑菇
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「口水鸡」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 口水鸡
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「西兰花炒虾仁」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 西兰花炒虾仁
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「油焖大虾」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 油焖大虾
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「麻婆豆腐」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 麻婆豆腐
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「陈麻婆豆腐」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template(alias:陈麻婆豆腐)
  - dish_knowledge(alias:陈麻婆豆腐)
- **当前结果**：菜谱模板 → 麻婆豆腐
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「家常豆腐」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 家常豆腐
- **推荐修复**：标记为可接受重名；长期可合并重复条目

### 「鱼香豆腐」— recipeTemplates 与 dishKnowledgeBase 跨库重名（命中稳定）

- **命中来源**：
  - recipe_template
  - dish_knowledge
- **当前结果**：菜谱模板 → 鱼香豆腐
- **推荐修复**：标记为可接受重名；长期可合并重复条目

## 已通过的核心回归用例

- `牛肉烧麦` → ✓ 成品食物推断 / 牛肉烧麦
- `猪肉包子` → ✓ 成品食物推断 / 猪肉包子
- `虾仁馄饨` → ✓ 成品食物推断 / 虾仁馄饨
- `鸡肉卷` → ✓ 成品食物推断 / 鸡肉卷
- `鸡腿堡` → ✓ 成品食物推断 / 鸡腿堡
- `肥牛饭` → ✓ 地方小吃库 / 肥牛饭
- `牛肉面` → ✓ 地方小吃库 / 牛肉面
- `香蕉蛋糕` → ✓ 成品食物推断 / 香蕉蛋糕
- `草莓奶茶` → ✓ 成品食物推断 / 草莓奶茶
- `美式` → ✓ 饮品库 / 美式
- `雪碧` → ✓ 饮品库 / 雪碧
- `香蕉` → ✓ 水果库 / 香蕉
- `牛肉` → ✓ 单一食材库 / 牛肉
- `瑞幸美式` → ✓ 连锁品牌库 / 标准美式
- `星巴克美式` → ✓ 连锁品牌库 / 美式咖啡(超大杯)
- `肯德基鸡肉卷` → ✓ 连锁品牌库 / 老北京鸡肉卷