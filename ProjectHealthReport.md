# ProjectHealthReport

生成时间：2026-06-10T07:38:26.450Z

## 总评分

| 评分类型 | 分数 | 等级 |
|----------|------|------|
| **自动评分**（分级扣分） | **83** | **B** |
| **功能性评分**（回归审计加权） | **88** | **B** |

## P0 清零状态

| 检查项 | 状态 |
|--------|------|
| P0 冲突计数 | ✓ 0 条 |
| SearchPriorityAudit（11） | ✓ 全部通过 |
| SuggestionBindingAudit（3） | ✓ 全部通过 |
| 核心回归（16） | ✓ 全部通过 |
| **P0 功能性问题** | **已清零 ✓** |

## 分项评分（自动评分口径）

| 维度 | 得分 | 等级 | 说明 |
|------|------|------|------|
| 搜索系统 | 80 | B | P0:0 P1:16 P2:80；Priority+5=Y Binding+5=Y |
| 搜索系统（功能性） | 100 | A | 仅计回归审计失败 |
| 数据库质量 | 62 | C | fatal 2 类 / warning 1 类 |
| 覆盖率 | 91 | A | 863/949 (90.9%) |
| 热量可信度 | 98 | A | 抽查偏离 1 条 |
| 性能 | 90 | A | 搜索 0.4ms / 建议 23.3ms |

## 修复前后对比（评分口径）

| 指标 | 修复前（旧口径） | 修复后（新口径） |
|------|------------------|------------------|
| 搜索系统 | 82 / B（人工校准）→ 0 / D（旧自动公式） | **80 / B**（自动） / **100 / A**（功能性） |
| 数据库质量 | 0 / D（跨库重名归零） | **62 / C** |
| 覆盖率 | 559/749（74.6%） | **863/949（90.9%）** |
| 总评 | B（81/100 人工）→ D（47/100 旧自动） | **83 / B**（自动） / **88 / B**（功能性） |
| P0 功能性 | 3 项未清零 | **已清零** |

## 主要发现

1. **搜索系统**：P0 功能性问题已通过 Priority/Binding 审计；P2 跨库重名不再拉低总分
2. **数据库**：跨库重复别名降级为 warning；仅 fatal 错误影响评分
3. **覆盖率**：863/949（90.9%）；中餐精确命中率高
4. **热量**：抽查整体合理；中餐知识库依赖食材词典完整性
5. **性能**：searchFoodByName 快速；getFoodSuggestions 全量扫描可索引优化

## 下一步优先级建议

### P0（高优先级）

- （当前无 P0 功能性问题）

1. 扩充品牌/零食/甜品库，降低 curated 补样失败率
2. 为 getFoodSuggestions 建立倒排索引，降低建议框延迟

### P1（中优先级）

3. 优化建议首项排序（当前 P1 差异 16 条，未点选时可接受）
4. 中餐知识库食材与 ingredientDictionary 对齐
5. code-split dishKnowledgeBaseData.ts，降低首屏 bundle

### P2（低优先级）

6. 梳理 template/knowledge 跨库重名（80 组，命中稳定）
7. 统一「烧卖/烧麦」等异体字规范名展示
8. 增加 CI 门禁：Priority + Binding + Coverage 阈值

## 关联报告

- [SearchAuditReport.md](./SearchAuditReport.md)
- [FoodDatabaseAudit.md](./FoodDatabaseAudit.md)
- [CalorieAudit.md](./CalorieAudit.md)
- [CoverageReport.md](./CoverageReport.md)
- [PerformanceReport.md](./PerformanceReport.md)