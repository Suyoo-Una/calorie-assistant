# PerformanceReport

生成时间：2026-06-10T07:38:26.449Z

## 搜索延迟（searchFoodByName）

- 测试词：咖啡、烧麦、番茄炒蛋、农家一碗香、牛肉、珍珠奶茶、包子、香蕉
- 每词 50 次，共 400 次
- 平均：**0.36 ms**
- P95：**0.51 ms**
- 最大：**0.77 ms**

## 建议框延迟（getFoodSuggestions）

- 测试词：咖啡、烧卖、奶茶、汉堡、牛
- 每词 20 次，共 100 次
- 平均：**23.30 ms**
- P95：**45.80 ms**
- 最大：**46.45 ms**

## 体量

- 生产 JS 合计：约 **908 KB**
- **首屏主 chunk**：约 **321 KB**（gzip **98 KB**）
- 懒加载 chunks 合计：约 **587 KB**
- dishKnowledgeBaseData.ts：**497 KB**（已拆至独立 chunk）

### JS 分 chunk

- `brandFoodDatabase-DbzrYYLY.js`：241.0 KB（gzip 18.2 KB）
- `brandFoodSuggestions-DZ0E4YZw.js`：9.6 KB（gzip 3.7 KB）
- `dessertDatabase-Dawq4LEH.js`：0.4 KB（gzip 0.3 KB）
- `dishKnowledgeBase-1yYqrJyB.js`：1.1 KB（gzip 0.6 KB）
- `dishKnowledgeBase-CgDJ4e7q.js`：276.2 KB（gzip 13.0 KB）
- `foodRegistry-Ch5plGE-.js`：3.4 KB（gzip 1.5 KB）
- `getFoodSuggestions-DAdwe3Q6.js`：11.0 KB（gzip 3.8 KB）
- `index-B_dRddhR.js`：320.7 KB（gzip 97.7 KB）
- `localSnackDatabase-BHlFfStJ.js`：27.2 KB（gzip 7.6 KB）
- `searchFoodByName-iq6LQeTf.js`：13.2 KB（gzip 4.3 KB）
- `snackDatabase-Ue8mGV_A.js`：4.1 KB（gzip 1.5 KB）

## 评估

- 搜索：**优秀**（<5ms）
- 建议框：**可接受**（全量扫描，可索引优化）
- Bundle 合计：**仍偏大**（大库已 lazy）
- 首屏主 chunk：**已优化**（大库 lazy load）