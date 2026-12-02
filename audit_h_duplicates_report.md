# RLWarehouse 数据库 `H-` 重复 SKU 专项只读巡检报告

- **巡检时间**：2026-12-02 11:14:21 -05:00
- **数据源**：`https://rlwarehouse-default-rtdb.firebaseio.com/products.json`（严格只读 GET，未对云端执行任何写入）
- **本地目录历史价目表（.xlsx / .csv）**：无（项目目录未发现 .xlsx / .xls / .csv 历史价目表）

## 一、全局统计摘要

| 指标 | 数量 |
| --- | ---: |
| 有效商品总数（排除回收站 1 条） | 794 |
| 带 `H-` / `H_` / `H ` 前缀商品总数 | 292 |
| └─ 精确配对成功组数（去前缀 SKU 或品名一致） | 227 |
| └─ 高相似度模糊配对组数 | 2 |
| └─ 孤立的 `H-` 商品（无对应不带 `H-` 版本） | 63 |
| 配对中符合「不带 H- 较贵(空运) / 带 H- 较便宜(海运)」 | 9 |
| 配对中「价格相同」 | 213 |
| 配对中「价格倒挂（带 H- 更贵）」 | 7 |
| 配对中「单边/双边缺价」 | 0 |
| 配对中「箱规 boxQty 不一致」 | 4 |
| 全库图片 SHA-256 哈希/URL 完全重复组数 | 207 |
| 全库其他「SKU 不同但品名高度雷同」疑似重复对 | 39 |

## 二、`H-` 精确配对明细（共 227 组）

### 1. `H-JMSDXW` ⇄ `JMSDXW`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIYwYGlsAQDdz7_Za` | `-P7oIYu3dOGqCK415SSi` |
| sku | `JMSDXW` | `H-JMSDXW` |
| name | 积木圣诞雪娃 高建新 | H积木圣诞雪娃 高建新 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 2. `H-SDGJBZ` ⇄ `SDGJBZ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIYurrfq2J160lP9M` | `-P7oIYuDZAKCpPrRA6Yz` |
| sku | `SDGJBZ` | `H-SDGJBZ` |
| name | 圣诞果胶包子 阿成工厂 | H圣诞果胶包子 阿成工厂 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 3. `H-DHJMDJS` ⇄ `DHJMDJS`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $4.20 vs H-有效价 $4.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIYvLfqdX06gA0acO` | `-P7oIYuPwLdep2cX9la9` |
| sku | `DHJMDJS` | `H-DHJMDJS` |
| name | 大号积木独角兽 阿成工厂 | H大号积木独角兽 阿成工厂 |
| catalogCost | $4.20 | $4.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 4. `H-SDMH` ⇄ `SDMH`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIYvfBY3ZfkmgevN3` | `-P7oIYvVS6FhqgRyNk9B` |
| sku | `SDMH` | `H-SDMH` |
| name | 圣诞盲盒 阿成工厂 | H圣诞盲盒 阿成工厂 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 5. `H-DHSDZ` ⇄ `DHSDZ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $5.30 vs H-有效价 $5.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIYxna02VzLC2OUwk` | `-P7oIYw6jcyYAvEi06jv` |
| sku | `DHSDZ` | `H-DHSDZ` |
| name | 大号史迪仔 阿成工厂 | H大号史迪仔 阿成工厂 |
| catalogCost | $5.30 | $5.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 4 / per_piece | 4 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 6. `H-JMRY` ⇄ `JMRY`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIYwicS_CrPAL_DnJ` | `-P7oIYwr2AqyLomhAhmb` |
| sku | `JMRY` | `H-JMRY` |
| name | 积木蝾螈 阿成工厂 | H积木蝾螈 阿成工厂 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 7. `H-KDMHYT` ⇄ `KDMHYT`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.30 vs H-有效价 $2.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIYyLVS9x9Yvb_BFh` | `-P7oIYy1aXuvI46HgTra` |
| sku | `KDMHYT` | `H-KDMHYT` |
| name | 凯蒂猫黄油条 | H凯蒂猫黄油条 |
| catalogCost | $2.30 | $2.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 8. `H-SDZHYT` ⇄ `SDZHYT`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.30 vs H-有效价 $2.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（2/2张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIYyqNe20gF1zfe4L` | `-P7oIYyBx0KpVW0NMp-P` |
| sku | `SDZHYT` | `H-SDZHYT` |
| name | 史迪仔黄油条 | H史迪仔黄油条 |
| catalogCost | $2.30 | $2.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 2 张 | 2 张 |

### 9. `H-SDDDLGLQXBZ` ⇄ `SDDDLGLQXBZ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $6.30 vs H-有效价 $6.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（11/11张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIYzVNI6AsCuk1t6m` | `-P7oIYz2qntKLRC3ocUn` |
| sku | `SDDDLGLQXBZ` | `H-SDDDLGLQXBZ` |
| name | 圣诞洞洞乐格林奇小包子 | H圣诞洞洞乐格林奇小包子 |
| catalogCost | $6.30 | $6.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 11 张 | 11 张 |

### 10. `H-KLMYYG` ⇄ `KLMYYG`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.70 vs H-有效价 $1.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZ03bEISNiI8YlCU` | `-P7oIZ-E8UC9rgj_TQUJ` |
| sku | `KLMYYG` | `H-KLMYYG` |
| name | 库洛米摇摇罐 | H库洛米摇摇罐 |
| catalogCost | $1.70 | $1.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 11. `H-KTYYG` ⇄ `KTYYG`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.70 vs H-有效价 $1.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（4/4张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZ-sYRF5ZaxKNrB_` | `-P7oIZ-Qp0HZW7iiRN7o` |
| sku | `KTYYG` | `H-KTYYG` |
| name | KT摇摇罐 | H-KT摇摇罐 |
| catalogCost | $1.70 | $1.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 8 / per_piece | 8 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 4 张 | 4 张 |

### 12. `H-MWYYG-1` ⇄ `MWYYG-1`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.70 vs H-有效价 $1.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（4/4张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZ1RK3U1nDgX-uDW` | `-P7oIZ0w4AUiiGxpdH7N` |
| sku | `MWYYG-1` | `H-MWYYG-1` |
| name | 漫威摇摇罐-1 | H漫威摇摇罐-1 |
| catalogCost | $1.70 | $1.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 8 / per_piece | 8 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 4 张 | 4 张 |

### 13. `H-SDZYYG` ⇄ `SDZYYG`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.70 vs H-有效价 $1.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZ1cY08ouGsi1Y0B` | `-P7oIZ1mr_N19Ake1kB0` |
| sku | `SDZYYG` | `H-SDZYYG` |
| name | 史迪仔摇摇罐 | H史迪仔摇摇罐 |
| catalogCost | $1.70 | $1.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 14. `H-PKQYYG` ⇄ `PKQYYG`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.70 vs H-有效价 $1.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIYzhMNx2RtjUTRFE` | `-P7oIZ2Bx54QHd2Q_NVA` |
| sku | `PKQYYG` | `H-PKQYYG` |
| name | 皮卡丘摇摇罐 | H皮卡丘摇摇罐 |
| catalogCost | $1.70 | $1.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 8 / per_piece | 8 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 15. `H-KLJCJJL` ⇄ `KLJCJJL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.10 vs H-有效价 $1.10，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZ2oDxjhJI3jtxbQ` | `-P7oIZ2d-biVs989KDuk` |
| sku | `KLJCJJL` | `H-KLJCJJL` |
| name | 可乐积木 | H可乐积木 |
| catalogCost | $1.10 | $1.10 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 16 / per_piece | 16 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 16. `H-FSLCD` ⇄ `FSLCD`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.90 vs H-有效价 $1.90，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（12/12张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZ3twNHJkdcN03O0` | `-P7oIZ3DoQ8qDN-RH81B` |
| sku | `FSLCD` | `H-FSLCD` |
| name | 凡士林彩带 | H凡士林彩带 |
| catalogCost | $1.90 | $1.90 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 12 张 | 12 张 |

### 17. `H-BSYM` ⇄ `BSYM`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZ54V0lSMDOzH8gI` | `-P7oIZ4p4HfA0CB139PD` |
| sku | `BSYM` | `H-BSYM` |
| name | 冰沙玉米 | H冰沙玉米 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 18. `H-BSHS` ⇄ `BSHS`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.50 vs H-有效价 $1.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（14/14张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZ6QiPWKOPYoLtpc` | `-P7oIZ5YJHyktuqGasZ_` |
| sku | `BSHS` | `H-BSHS` |
| name | 冰沙花生 | H冰沙花生 |
| catalogCost | $1.50 | $1.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 14 张 | 14 张 |

### 19. `H-HYFSLPG` ⇄ `HYFSLPG`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.50 vs H-有效价 $1.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZ6FysJeOoN8E8oL` | `-P7oIZ5lIjDW_UZjXG7M` |
| sku | `HYFSLPG` | `H-HYFSLPG` |
| name | 海洋凡士林苹果 | H海洋凡士林苹果 |
| catalogCost | $1.50 | $1.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 20. `H-SDXCNNLLY` ⇄ `SDXCNNLLY`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZ73b-8XgZbJjQBh` | `-P7oIZ6sBxYm-5DFRbyB` |
| sku | `SDXCNNLLY` | `H-SDXCNNLLY` |
| name | 圣诞小丑捏捏乐 | H圣诞小丑捏捏乐 |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 21. `H-JMBL` ⇄ `JMBL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZ7UmXI4KWzoTI8m` | `-P7oIZ8Kux74PHGyGMab` |
| sku | `JMBL` | `H-JMBL` |
| name | 积木菠萝 | H积木菠萝 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 22. `H-CTFSL` ⇄ `CTFSL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.00 vs H-有效价 $2.00，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（11/11张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZ9W6MPFUspgaTTl` | `-P7oIZ9HdTbF2_lX7JCb` |
| sku | `CTFSL` | `H-CTFSL` |
| name | 长条凡士林 | H长条凡士林 |
| catalogCost | $2.00 | $2.00 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 11 张 | 11 张 |

### 23. `H-67FSL` ⇄ `67FSL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $0.80 vs H-有效价 $0.80，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（13/13张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZ883PJZW-rptWEV` | `-P7oIZ9f-gooCZsGWbbH` |
| sku | `67FSL` | `H-67FSL` |
| name | 67凡士林 | H67凡士林 |
| catalogCost | $0.80 | $0.80 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 13 张 | 13 张 |

### 24. `H-FSLBZ` ⇄ `FSLBZ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.90 vs H-有效价 $1.90，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（13/13张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZC0255XE--bBjjx` | `-P7oIZ9qIGCRx5tNSwb1` |
| sku | `FSLBZ` | `H-FSLBZ` |
| name | 凡士林包子 | H凡士林包子 |
| catalogCost | $1.90 | $1.90 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 13 张 | 13 张 |

### 25. `H-JMYT` ⇄ `JMYT`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZAKmuX49RlOmlb7` | `-P7oIZAYGzOYY3j-RQyW` |
| sku | `JMYT` | `H-JMYT` |
| name | 积木樱桃 | H积木樱桃 |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 26. `H-DJSDMH` ⇄ `DJSDMH`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $4.20 vs H-有效价 $4.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZCjwcHHyIp5Lbcx` | `-P7oIZBJHkrYhFv-m3Xr` |
| sku | `DJSDMH` | `H-DJSDMH` |
| name | 滴胶圣诞盲盒 | H滴胶圣诞盲盒 |
| catalogCost | $4.20 | $4.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 27. `H-JMSCSJT` ⇄ `JMSCSJT`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $4.50 vs H-有效价 $4.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZB5FnByW2Md0qQl` | `-P7oIZCWqCdut__KH_ai` |
| sku | `JMSCSJT` | `H-JMSCSJT` |
| name | 积木蔬菜四件套 | H积木蔬菜四件套 |
| catalogCost | $4.50 | $4.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 28. `H-SJNCPTY` ⇄ `SJNCPTY`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.60 vs H-有效价 $1.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZDatgFs6vhhab0B` | `-P7oIZEA_dXA5ums2mRX` |
| sku | `SJNCPTY` | `H-SJNCPTY` |
| name | 水晶泥脆皮汤圆 | H水晶泥脆皮汤圆 |
| catalogCost | $1.60 | $1.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 29. `H-CPHD` ⇄ `CPHD`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $0.70 vs H-有效价 $0.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（12/12张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZEZ-mKWnV-kUraG` | `-P7oIZEO5V9MRzVnZ8HD` |
| sku | `CPHD` | `H-CPHD` |
| name | 脆皮蝴蝶 | H脆皮蝴蝶 |
| catalogCost | $0.70 | $0.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 12 张 | 12 张 |

### 30. `H-CPYD` ⇄ `CPYD`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $0.60 vs H-有效价 $0.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（13/13张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZIGGP-6FkxrwxX_` | `-P7oIZGGyWu1sF1uxzhz` |
| sku | `CPYD` | `H-CPYD` |
| name | 脆皮云朵 | H脆皮云朵 |
| catalogCost | $0.60 | $0.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 13 张 | 13 张 |

### 31. `H-CPJT` ⇄ `CPJT`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $0.70 vs H-有效价 $0.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（9/9张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZH8hvRBLf7EvGE4` | `-P7oIZGT1rWxz155ss7h` |
| sku | `CPJT` | `H-CPJT` |
| name | 脆皮鸡腿 | H脆皮鸡腿 |
| catalogCost | $0.70 | $0.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 9 张 | 9 张 |

### 32. `H-CPBL` ⇄ `CPBL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $0.70 vs H-有效价 $0.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（12/12张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZI1X-M10Onb3SPB` | `-P7oIZGweysVnLvVOKNJ` |
| sku | `CPBL` | `H-CPBL` |
| name | 脆皮菠萝 | H脆皮菠萝 |
| catalogCost | $0.70 | $0.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 12 张 | 12 张 |

### 33. `H-CPNL` ⇄ `CPNL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $0.70 vs H-有效价 $0.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（10/10张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZF3NaORozVQF_Xp` | `-P7oIZIRTc03Ocwl82Ml` |
| sku | `CPNL` | `H-CPNL` |
| name | 脆皮奶酪 | H脆皮奶酪 |
| catalogCost | $0.70 | $0.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 10 张 | 10 张 |

### 34. `H-CPXZ` ⇄ `CPXZ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $0.70 vs H-有效价 $0.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZFlD_slammJKaNN` | `-P7oIZIaVEl0DqJ4O7Qa` |
| sku | `CPXZ` | `H-CPXZ` |
| name | 脆皮香皂 | H脆皮香皂 |
| catalogCost | $0.70 | $0.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 35. `H-CPTTQ` ⇄ `CPTTQ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $0.60 vs H-有效价 $0.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（12/12张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZMGHmiS3rKoc9Ov` | `-P7oIZJZ5ZI54NYWr15m` |
| sku | `CPTTQ` | `H-CPTTQ` |
| name | 脆皮甜甜圈 | H脆皮甜甜圈 |
| catalogCost | $0.60 | $0.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 12 张 | 12 张 |

### 36. `H-SDCP` ⇄ `SDCP`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.50 vs H-有效价 $1.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（4/4张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZKa9DbXI_vGYRA4` | `-P7oIZJvWCJYUOj-EDkq` |
| sku | `SDCP` | `H-SDCP` |
| name | 圣诞脆皮 | H圣诞脆皮 |
| catalogCost | $1.50 | $1.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 4 张 | 4 张 |

### 37. `H-CPKSQKL` ⇄ `CPKSQKL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $0.70 vs H-有效价 $0.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZFZeWtVLcCl54hU` | `-P7oIZKPYXqAOvxKgTPX` |
| sku | `CPKSQKL` | `H-CPKSQKL` |
| name | 脆皮咖色巧克力 | H脆皮咖色巧克力 |
| catalogCost | $0.70 | $0.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 38. `H-CPSD` ⇄ `CPSD`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.00 vs H-有效价 $1.00，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZJNpSHz0D1DWIkE` | `-P7oIZKl_ds3TWOutEVK` |
| sku | `CPSD` | `H-CPSD` |
| name | 脆皮圣诞 | H脆皮圣诞 |
| catalogCost | $1.00 | $1.00 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 39. `H-CPYM` ⇄ `CPYM`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $0.70 vs H-有效价 $0.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZJjbLtLnrkop3Lv` | `-P7oIZMXWrlnCMPng23u` |
| sku | `CPYM` | `H-CPYM` |
| name | 脆皮玉米 | H脆皮玉米 |
| catalogCost | $0.70 | $0.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 40. `H-CPAJ` ⇄ `CPAJ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：✅ 符合「不带H-较贵(空运) / 带H-较便宜(海运)」（主品有效价 $0.70 vs H-有效价 $0.60，差额 +$0.10 (14.3%)）
- **图片关系**：完全重复（13/13张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZNQew2_Yz_O3gFA` | `-P7oIZMj9CReKW8xmWV3` |
| sku | `CPAJ` | `H-CPAJ` |
| name | 脆皮按键 | H脆皮按键 |
| catalogCost | $0.70 | $0.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 14 张 | 14 张 |

### 41. `H-CPCM` ⇄ `CPCM`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $0.70 vs H-有效价 $0.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZO8SzSGtEnfU9He` | `-P7oIZMurXSyAzw29p0O` |
| sku | `CPCM` | `H-CPCM` |
| name | 脆皮草莓 | H脆皮草莓 |
| catalogCost | $0.70 | $0.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 42. `H-CPMZ` ⇄ `CPMZ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $0.60 vs H-有效价 $0.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZOJfH_Qg0ce1cDy` | `-P7oIZNw3t4eGBwaKMRJ` |
| sku | `CPMZ` | `H-CPMZ` |
| name | 脆皮猫爪 | H脆皮猫爪 |
| catalogCost | $0.60 | $0.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 43. `H-JMKTMGJX` ⇄ `JMKTMGJX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全互补（0 重叠：H- 3张 vs 主 3张）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZPUBlXOXdtkI0gB` | `-P7oIZOn7poyKld_Y6b_` |
| sku | `JMKTMGJX` | `H-JMKTMGJX` |
| name | 积木KT猫 | 积木KT猫 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 44. `H-JMXXGJX` ⇄ `JMXXGJX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全互补（0 重叠：H- 5张 vs 主 3张）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZPhOobua3s8Snds` | `-P7oIZP-aP3WuuAhYjgR` |
| sku | `JMXXGJX` | `H-JMXXGJX` |
| name | 积木小象 | 积木小象 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 5 张 |

### 45. `H-SJNCPTYYB` ⇄ `SJNCPTY`（品名去 H- 前缀及符号后精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.60 vs H-有效价 $1.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZDatgFs6vhhab0B` | `-P7oIZQjhLFSMzE1spZ5` |
| sku | `SJNCPTY` | `H-SJNCPTYYB` |
| name | 水晶泥脆皮汤圆 | H-水晶泥脆皮汤圆 |
| catalogCost | $1.60 | $1.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 46. `H-HYFSLPGYB` ⇄ `HYFSLPG`（品名去 H- 前缀及符号后精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.50 vs H-有效价 $1.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZ6FysJeOoN8E8oL` | `-P7oIZR-9h6xnFoyOwp8` |
| sku | `HYFSLPG` | `H-HYFSLPGYB` |
| name | 海洋凡士林苹果 | H-海洋凡士林苹果 |
| catalogCost | $1.50 | $1.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 47. `H-FSLTJHYXZ` ⇄ `FSLTKHYXZ`（品名去 H- 前缀及符号后精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.10 vs H-有效价 $2.10，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（9/9张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZTxy6lrQ5fNv5_v` | `-P7oIZRDFgpCBmBkTzIB` |
| sku | `FSLTKHYXZ` | `H-FSLTJHYXZ` |
| name | 凡士林太空旋转黄油巷子 | H-凡士林太空旋转黄油巷子 |
| catalogCost | $2.10 | $2.10 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 9 张 | 9 张 |

### 48. `H-JMNYJSXZ` ⇄ `JMNYTSXZ`（品名去 H- 前缀及符号后精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZSnoheAVEf7Ik00` | `-P7oIZRNUvt-exiUYyiO` |
| sku | `JMNYTSXZ` | `H-JMNYJSXZ` |
| name | 积木奶油吐司巷子 | H-积木奶油吐司巷子 |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 49. `H-SDJMJYXZ` ⇄ `SDJMHYXZ`（品名去 H- 前缀及符号后精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.80 vs H-有效价 $1.80，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZTVrdL8OrRw60Gc` | `-P7oIZRtMRsD1IVWp4CH` |
| sku | `SDJMHYXZ` | `H-SDJMJYXZ` |
| name | 圣诞积木黄油巷子 | H-圣诞积木黄油巷子 |
| catalogCost | $1.80 | $1.80 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 50. `H-SDLJJZJMNXZ` ⇄ `SDLJBZJMNXZ`（品名去 H- 前缀及符号后精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.60 vs H-有效价 $1.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZTHsjOBqpSSJ-yQ` | `-P7oIZS56B-qcTm5jGHB` |
| sku | `SDLJBZJMNXZ` | `H-SDLJJZJMNXZ` |
| name | 圣诞鹿角包子积木泥巷子 | H-圣诞鹿角包子积木泥巷子 |
| catalogCost | $1.60 | $1.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 51. `H-JMBQJZSX` ⇄ `JMBQXZSX`（品名去 H- 前缀及符号后精确一致）

- **价差与规格分析**：✅ 符合「不带H-较贵(空运) / 带H-较便宜(海运)」（主品有效价 $1.30 vs H-有效价 $1.20，差额 +$0.10 (7.7%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZbYM7pFusCRL0Bl` | `-P7oIZS_gSosVzDD5-AS` |
| sku | `JMBQXZSX` | `H-JMBQJZSX` |
| name | 积木表情香皂顺希 | H-积木表情香皂顺希 |
| catalogCost | $1.30 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 52. `H-JMMCDWBZSX` ⇄ `JMMCDWBZSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.80 vs H-有效价 $1.80，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZYU1wpq2QTG_mjJ` | `-P7oIZYHICEBAh-ZOAFx` |
| sku | `JMMCDWBZSX` | `H-JMMCDWBZSX` |
| name | 积木萌宠动物包子顺希 | H-积木萌宠动物包子顺希 |
| catalogCost | $1.80 | $1.80 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 53. `H-JMTDGSX` ⇄ `JMTDGSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZZbfn65iV_qgLpg` | `-P7oIZZOtR1lYGHjy1dL` |
| sku | `JMTDGSX` | `H-JMTDGSX` |
| name | 积木泰迪狗顺希 | H-积木泰迪狗顺希 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 54. `H-JMZCMSX` ⇄ `JMZCMSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（12/12张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZZxgxxbH-mVm_wi` | `-P7oIZZm8I1DCQC5nOSL` |
| sku | `JMZCMSX` | `H-JMZCMSX` |
| name | 积木招财猫顺希 | H-积木招财猫顺希 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 12 张 | 12 张 |

### 55. `H-JMLFYGGSX` ⇄ `JMLFYGGSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.80 vs H-有效价 $1.80，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZ_dDOxIpihWL85v` | `-P7oIZ_R13LRikWRxpTJ` |
| sku | `JMLFYGGSX` | `H-JMLFYGGSX` |
| name | 积木蓝粉玉桂狗顺希 | H-积木蓝粉玉桂狗顺希 |
| catalogCost | $1.80 | $1.80 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 56. `H-FSLMGHSX` ⇄ `FSLMGHSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZaL8ljhjyC1g6Hd` | `-P7oIZa8RgmwWcxwmkc_` |
| sku | `FSLMGHSX` | `H-FSLMGHSX` |
| name | 凡士林玫瑰花顺希 | H-凡士林玫瑰花顺希 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 57. `H-JMXDWSX` ⇄ `JMXDWSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（14/14张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZb3uFc7Ju-V9od6` | `-P7oIZaqhlZOcf1oikLp` |
| sku | `JMXDWSX` | `H-JMXDWSX` |
| name | 积木小动物顺希 | H-积木小动物顺希 |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 14 张 | 14 张 |

### 58. `H-JMKTM` ⇄ `JMKTMGJX`（品名去 H- 前缀及符号后精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全互补（0 重叠：H- 3张 vs 主 3张）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZPUBlXOXdtkI0gB` | `-P7oIZibs3GcuOORoaHx` |
| sku | `JMKTMGJX` | `H-JMKTM` |
| name | 积木KT猫 | H-积木kt猫 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 59. `H-MYTSDZSX` ⇄ `MYTSDZSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.10 vs H-有效价 $1.10，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（2/2张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZl31sUIbHcDUBii` | `-P7oIZk4cI2AHGr3ieUT` |
| sku | `MYTSDZSX` | `H-MYTSDZSX` |
| name | 麦芽糖史迪仔顺希 | H-麦芽糖史迪仔顺希 |
| catalogCost | $1.10 | $1.10 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 2 张 | 2 张 |

### 60. `H-26JPSX` ⇄ `26JPSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.60 vs H-有效价 $1.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（12/12张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZnuOO-W0cLTO9rU` | `-P7oIZlIqFBx9pkRtImK` |
| sku | `26JPSX` | `H-26JPSX` |
| name | 26键不带灯顺希 | H-26键不带灯顺希 |
| catalogCost | $1.60 | $1.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 12 张 | 12 张 |

### 61. `H-26JPZDDSX` ⇄ `26JPZDDSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.90 vs H-有效价 $1.90，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（12/12张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZmuXVKsljeDqmVt` | `-P7oIZlYGKkQYeOZCp1h` |
| sku | `26JPZDDSX` | `H-26JPZDDSX` |
| name | 26键带震动灯顺希 | H-26键带震动灯顺希 |
| catalogCost | $1.90 | $1.90 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 12 张 | 12 张 |

### 62. `H-14JPDDSX` ⇄ `14JPDDSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.90 vs H-有效价 $2.90，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（11/11张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZnACFF95_2jG7Ju` | `-P7oIZliN0GkzNlKGLHX` |
| sku | `14JPDDSX` | `H-14JPDDSX` |
| name | 14键带灯顺希 | H-14键带灯顺希 |
| catalogCost | $2.90 | $2.90 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 11 张 | 11 张 |

### 63. `H-14JPSX` ⇄ `14JPSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：⚠️ 价格倒挂（带H-反而更贵）（主品有效价 $1.40 vs H-有效价 $1.70，差额 -$0.30 (-21.4%)）
- **图片关系**：完全重复（12/12张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZncLM3QOp5gD0Pw` | `-P7oIZmF1BUtVMW8lPPL` |
| sku | `14JPSX` | `H-14JPSX` |
| name | 14键不带灯顺希 | H-14键不带灯顺希 |
| catalogCost | $1.40 | $1.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 12 张 | 12 张 |

### 64. `H-MYTMSX` ⇄ `MYTMSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.10 vs H-有效价 $1.10，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（2/2张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZmicud6GOc66fqM` | `-P7oIZoLqPG-O_U9S2Bb` |
| sku | `MYTMSX` | `H-MYTMSX` |
| name | 麦芽糖猫顺希 | H-麦芽糖猫顺希 |
| catalogCost | $1.10 | $1.10 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 2 张 | 2 张 |

### 65. `H-DP-011` ⇄ `DP-011`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.60 vs H-有效价 $1.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（14/14张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZuGEP-AU_gearN_` | `-P7oIZrm1wYl6k8AXg01` |
| sku | `DP-011` | `H-DP-011` |
| name | 麦芽糖25CM长 | H-麦芽糖25CM长 |
| catalogCost | $1.60 | $1.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 14 张 | 14 张 |

### 66. `H-DP-010` ⇄ `DP-010`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.90 vs H-有效价 $1.90，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（12/12张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZuelMqreME7rMdp` | `-P7oIZsR4z-J7qgegzIG` |
| sku | `DP-010` | `H-DP-010` |
| name | 包子 | H-包子 |
| catalogCost | $1.90 | $1.90 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 12 张 | 12 张 |

### 67. `H-DP-009` ⇄ `DP-009`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.90 vs H-有效价 $1.90，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZoYEWZomKJ0d0x0` | `-P7oIZsusWiMY34PTIdU` |
| sku | `DP-009` | `H-DP-009` |
| name | 14cm黄油棒 | H-14cm黄油棒 |
| catalogCost | $1.90 | $1.90 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 68. `H-DP-004` ⇄ `DP-004`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZqDi5ZV5RuKht9l` | `-P7oIZt75ZOvVOi0pcEV` |
| sku | `DP-004` | `H-DP-004` |
| name | 积木蓝萌外星 | H-积木蓝萌外星 |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 16 / per_piece | 16 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 69. `H-DP-005` ⇄ `DP-005`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同 | ⚠️ 箱规 boxQty 不一致 (12 vs 16)（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全互补（0 重叠：H- 3张 vs 主 3张）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZrM97X6OoSnPADX` | `-P7oIZu0Dc_bpT3qDfjf` |
| sku | `DP-005` | `H-DP-005` |
| name | 积木小猫 | H-积木小猫eva |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 16 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 70. `H-DP-006` ⇄ `DP-006`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZqtZKm-ectAmaKD` | `-P7oIZuTP9apDGjANYvQ` |
| sku | `DP-006` | `H-DP-006` |
| name | 积木兔兔 | H-积木兔兔 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 16 / per_piece | 16 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 71. `H-DP-007` ⇄ `DP-007`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZr_BsZuzwBgCaUu` | `-P7oIZvAF56b-rrtmY-m` |
| sku | `DP-007` | `H-DP-007` |
| name | 积木焦糖熊宝 | H-积木焦糖熊宝 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 16 / per_piece | 16 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 72. `H-DP-001` ⇄ `DP-001`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：✅ 符合「不带H-较贵(空运) / 带H-较便宜(海运)」（主品有效价 $1.70 vs H-有效价 $1.60，差额 +$0.10 (5.9%)）
- **图片关系**：完全重复（13/13张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZpx9v-RyaTB8SjG` | `-P7oIZvMJs-9EAmRLqTG` |
| sku | `DP-001` | `H-DP-001` |
| name | 凡士林包子 | H-凡士林包子 |
| catalogCost | $1.70 | $1.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 13 张 | 13 张 |

### 73. `H-DP-002` ⇄ `DP-002`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.50 vs H-有效价 $1.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全互补（0 重叠：H- 3张 vs 主 6张）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZpRZpL6TivAluRY` | `-P7oIZvYagxUSDUeS8ot` |
| sku | `DP-002` | `H-DP-002` |
| name | 积木款小鸡 | H-积木款 |
| catalogCost | $1.50 | $1.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 3 张 |

### 74. `H-DP-003` ⇄ `DP-003`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $3.40 vs H-有效价 $3.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（9/9张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZqNpq9sHVC90qW-` | `-P7oIZvzBcZy-8OKqPBm` |
| sku | `DP-003` | `H-DP-003` |
| name | 12cm积木云朵 | H-12cm积木云朵 |
| catalogCost | $3.40 | $3.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 9 张 | 9 张 |

### 75. `H-JMMYLLL` ⇄ `JMMYLLL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZx0Nv9mi_j3oRdg` | `-P7oIZwW8bN6XtI56Djb` |
| sku | `JMMYLLL` | `H-JMMYLLL` |
| name | 积木沐浴露丽丽 | H-积木沐浴露丽丽 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 76. `H-JMGPMYLLL` ⇄ `JMGPMYLLL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZy7vuP4vPgfwe1K` | `-P7oIZxDVOu8zX0ILsTv` |
| sku | `JMGPMYLLL` | `H-JMGPMYLLL` |
| name | 积木高瓶沐浴露丽丽 | H-积木高瓶沐浴露丽丽 |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 77. `H-JMKT7788` ⇄ `JMKT7788`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZysf2eoCq_IybiN` | `-P7oIZyOVsVCxHTMoQT-` |
| sku | `JMKT7788` | `H-JMKT7788` |
| name | 积木kt7788 | H-积木kt7788 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 78. `H-JMMZ7788` ⇄ `JMMZ7788`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（10/10张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZzcU9usplsNmbWO` | `-P7oIZz8rTZrztUk4B0P` |
| sku | `JMMZ7788` | `H-JMMZ7788` |
| name | 积木猫抓7788 | H-积木猫抓7788 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 10 张 | 10 张 |

### 79. `H-JMSLO7788` ⇄ `JMSLO7788`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $3.40 vs H-有效价 $3.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_-IgYx7cMPzAwSr` | `-P7oIZzqtQcvo49bKIgR` |
| sku | `JMSLO7788` | `H-JMSLO7788` |
| name | 积木三丽欧7788 | H-积木三丽欧7788 |
| catalogCost | $3.40 | $3.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 80. `H-MFSLO7788` ⇄ `MFSLO7788`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：⚠️ 价格倒挂（带H-反而更贵）（主品有效价 $2.20 vs H-有效价 $2.40，差额 -$0.20 (-9.1%)）
- **图片关系**：完全重复（12/12张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_-yA2aIjI_1V0Cg` | `-P7oI_-WMdeyBfnI7Pyh` |
| sku | `MFSLO7788` | `H-MFSLO7788` |
| name | 面粉三丽鸥7788 | H-面粉三丽鸥7788 |
| catalogCost | $2.20 | $2.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 12 张 | 12 张 |

### 81. `H-CPYMSX` ⇄ `CPYMSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.10 vs H-有效价 $1.10，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_3nqKJZ9iUBvEQX` | `-P7oI_0cayFscgrC0hgU` |
| sku | `CPYMSX` | `H-CPYMSX` |
| name | 脆皮玉米顺希 | H-脆皮玉米顺希 |
| catalogCost | $1.10 | $1.10 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 82. `H-JMRGSX` ⇄ `JMRGSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.70 vs H-有效价 $1.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（4/4张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_0q4BT2qe-marOq` | `-P7oI_1of073SOY_6KJJ` |
| sku | `JMRGSX` | `H-JMRGSX` |
| name | 积木热狗顺希 | H-积木热狗顺希 |
| catalogCost | $1.70 | $1.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 4 张 | 4 张 |

### 83. `H-JMMHTSX` ⇄ `JMMHTSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_3_SlJi3ECrDfy7` | `-P7oI_23KkqOAx09MNM8` |
| sku | `JMMHTSX` | `H-JMMHTSX` |
| name | 积木棉花糖顺希 | H-积木棉花糖顺希 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 84. `H-JMAXMSX` ⇄ `JMAXMSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（14/14张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_2v1KoXRPmEaG6p` | `-P7oI_2E4Sjbox5CL9zI` |
| sku | `JMAXMSX` | `H-JMAXMSX` |
| name | 积木爱心猫顺希 | H-积木爱心猫顺希 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 14 张 | 14 张 |

### 85. `H-CPHSSX` ⇄ `CPHSSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.10 vs H-有效价 $1.10，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_4Ec1QLy_Fv0fWq` | `-P7oI_2PMhHyf_M6tNXl` |
| sku | `CPHSSX` | `H-CPHSSX` |
| name | 脆皮花生顺希 | H-脆皮花生顺希 |
| catalogCost | $1.10 | $1.10 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 86. `H-JMMZSX` ⇄ `JMMZSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全互补（0 重叠：H- 5张 vs 主 4张）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_0AHxB_wssuCp2g` | `-P7oI_38_x_G41tPMgY2` |
| sku | `JMMZSX` | `H-JMMZSX` |
| name | 积木猫抓顺希 | H-积木猫爪顺希 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 4 张 | 5 张 |

### 87. `H-XGBSJX` ⇄ `XGBSJX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_4xZj9TuaBUJtcf` | `-P7oI_5Awg5iFiAzI3T1` |
| sku | `XGBSJX` | `H-XGBSJX` |
| name | 西瓜冰沙见新 | H-西瓜冰沙见新 |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 88. `H-MHTBSJX` ⇄ `MHTBSJX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_82hSLqcnd9Fsah` | `-P7oI_63UgdfATkmjU3N` |
| sku | `MHTBSJX` | `H-MHTBSJX` |
| name | 猕猴桃冰沙见新 | H-猕猴桃冰沙见新 |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 89. `H-BLYJX` ⇄ `BLYJX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $3.20 vs H-有效价 $3.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_6jGdaWppDrmdZP` | `-P7oI_7BcjsX3siOAY8Z` |
| sku | `BLYJX` | `H-BLYJX` |
| name | 菠萝鸭见新 | H-菠萝鸭见新 |
| catalogCost | $3.20 | $3.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 90. `H-CMGPJX` ⇄ `CMGPJX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $3.20 vs H-有效价 $3.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_8WixiS1VI5E8Mn` | `-P7oI_7ejRAory_16r8F` |
| sku | `CMGPJX` | `H-CMGPJX` |
| name | 草莓狗趴见新 | H-草莓狗趴见新 |
| catalogCost | $3.20 | $3.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 91. `H-TDBSJX` ⇄ `TDBSJX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_6J2xuMWKyIoZBt` | `-P7oI_7rNhnVHQrndzQR` |
| sku | `TDBSJX` | `H-TDBSJX` |
| name | 土豆冰沙见新 | H-土豆冰沙见新 |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 92. `H-CMGZJX` ⇄ `CMGZJX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $3.20 vs H-有效价 $3.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_6Vr4OdmnfOR-FL` | `-P7oI_9-gjfWGisIxKK6` |
| sku | `CMGZJX` | `H-CMGZJX` |
| name | 草莓狗坐见新 | H-草莓狗坐见新 |
| catalogCost | $3.20 | $3.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 93. `H-JMMYB` ⇄ `JMMYB`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_CKtFbHwwM25y_E` | `-P7oI_C8fEOZ1Um-Jb01` |
| sku | `JMMYB` | `H-JMMYB` |
| name | 积木猫豫滨 | H-积木猫豫滨 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | $1.40 / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 20 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 17 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 94. `H-PGYB` ⇄ `PGYB`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $4.00 vs H-有效价 $4.00，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（4/4张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_D-lMVyggZA3Amv` | `-P7oI_CnQ78ayuW8ipfr` |
| sku | `PGYB` | `H-PGYB` |
| name | 苹果豫滨 | H-苹果豫滨 |
| catalogCost | $4.00 | $4.00 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 4 张 | 4 张 |

### 95. `H-FSLHYANNIE` ⇄ `FSLHYANNIE`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同 | ⚠️ 箱规 boxQty 不一致 (6 vs 12)（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（11/11张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_F-0skw4qfFhLzd` | `-P7oI_EoNBVdGSBy1Ckw` |
| sku | `FSLHYANNIE` | `H-FSLHYANNIE` |
| name | 凡士林三色黄油annie | H-凡士林三色黄油annie |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 11 张 | 11 张 |

### 96. `H-CMGYB` ⇄ `CMGYB`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $3.20 vs H-有效价 $3.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_FhLnmbnL3lC3a9` | `-P7oI_FF-FyDdwQWdwzy` |
| sku | `CMGYB` | `H-CMGYB` |
| name | 草莓狗豫滨 | H-草莓狗豫滨 |
| catalogCost | $3.20 | $3.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 97. `H-JMMZYB` ⇄ `JMMZYB`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_DTh_g2Zi3Xk667` | `-P7oI_Ft_lh6-h6cAyWK` |
| sku | `JMMZYB` | `H-JMMZYB` |
| name | 积木猫抓豫滨 | H-积木猫抓豫滨 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 98. `H-JMQWYB` ⇄ `JMQWYB`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（9/9张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_GZzf_D1NO9ZoYq` | `-P7oI_GLJXygjnT1YOkm` |
| sku | `JMQWYB` | `H-JMQWYB` |
| name | 积木青蛙豫滨 | H-积木青蛙豫滨 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 9 张 | 9 张 |

### 99. `H-MHTYB` ⇄ `MHTYB`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（4/4张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_HD_TcvtBQlZwRQ` | `-P7oI_H-OzZ1lhJ44aGS` |
| sku | `MHTYB` | `H-MHTYB` |
| name | 棉花糖豫滨 | H-棉花糖豫滨 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 4 张 | 4 张 |

### 100. `H-JMBCYB` ⇄ `JMBCYB`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（12/12张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_Huiz6Us3_bAv4m` | `-P7oI_Hg6JJMD6XutMk7` |
| sku | `JMBCYB` | `H-JMBCYB` |
| name | 积木包菜豫滨 | H-积木包菜豫滨 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 12 张 | 12 张 |

### 101. `H-QQBGJMJH` ⇄ `QQBGJMJH`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.50 vs H-有效价 $1.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_JHjkBfeEkzSEE8` | `-P7oI_IlyHjQF1kCLiUg` |
| sku | `QQBGJMJH` | `H-QQBGJMJH` |
| name | 曲奇饼干积木金华 | H-曲奇饼干积木金华 |
| catalogCost | $1.50 | $1.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 102. `H-QQBGYZYJH` ⇄ `QQBGYZYJH`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.80 vs H-有效价 $1.80，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（10/10张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_Jhq4tB8TqGvMW_` | `-P7oI_JVbdjzyk10YKn5` |
| sku | `QQBGYZYJH` | `H-QQBGYZYJH` |
| name | 曲奇饼干椰子油金华 | H-曲奇饼干椰子油金华 |
| catalogCost | $1.80 | $1.80 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 10 张 | 10 张 |

### 103. `H-HDYZYSX` ⇄ `HDYZYSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（14/14张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_KNduoPNYAvyskl` | `-P7oI_KArXkGWV-CBFWH` |
| sku | `HDYZYSX` | `H-HDYZYSX` |
| name | 花朵椰子油金华 | H-花朵椰子油金华 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 14 张 | 14 张 |

### 104. `H-JMXNSX` ⇄ `JMXNSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_L4uaZBg-KhKl8t` | `-P7oI_KrWWX2k4-_ogkK` |
| sku | `JMXNSX` | `H-JMXNSX` |
| name | 积木小脑sx | H-积木小脑sx |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 105. `H-WJ-004` ⇄ `WJ-004`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全互补（0 重叠：H- 6张 vs 主 3张）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_yotIyvF-in3lle` | `-P7oI_La-ansffh_CGYi` |
| sku | `WJ-004` | `H-WJ-004` |
| name | 15CM，HK毛绒盲袋EVA | H-WJ-004 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 6 张 |

### 106. `H-MQBQJMFK` ⇄ `MQBQJMFK`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_So9BTIkOb5iIHV` | `-P7oI_Rr1pLjG_ie7N_D` |
| sku | `MQBQJMFK` | `H-MQBQJMFK` |
| name | 萌趣表情积木方块 | H-萌趣表情积木方块 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 107. `H-BQJMFK` ⇄ `BQJMFK`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（12/12张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_U-WpIzkDMABa8g` | `-P7oI_S30Q_Qe0YnK9LJ` |
| sku | `BQJMFK` | `H-BQJMFK` |
| name | 表情积木方块 | H-表情积木方块 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 12 张 | 12 张 |

### 108. `H-JMBBZSX` ⇄ `JMBBZSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（10/10张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_TWKsof7y6uniCn` | `-P7oI_TIib32NMOrCNIQ` |
| sku | `JMBBZSX` | `H-JMBBZSX` |
| name | 积木趴趴猪 | H-积木趴趴猪 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 10 张 | 10 张 |

### 109. `H-JMYD` ⇄ `JMYD`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_UDxO83vFDvfzm5` | `-P7oI_V7JkrCiQ5VSCUp` |
| sku | `JMYD` | `H-JMYD` |
| name | 积木云朵 | H-积木云朵 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 110. `H-JMBQSDQ` ⇄ `JMBQSDQ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.10 vs H-有效价 $2.10，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_Sac1L7CNPa7Dst` | `-P7oI_VNmwtc46B6qR_B` |
| sku | `JMBQSDQ` | `H-JMBQSDQ` |
| name | 积木表情圣诞球 | H-积木表情圣诞球 |
| catalogCost | $2.10 | $2.10 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 111. `H-BDXRJJ` ⇄ `BDXRJJ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $0.80 vs H-有效价 $0.80，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（4/4张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_YN07N45pLy3ys8` | `-P7oI_VoUHclqMG59wcZ` |
| sku | `BDXRJJ` | `H-BDXRJJ` |
| name | 背带小人JJ | H-背带小人JJ |
| catalogCost | $0.80 | $0.80 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 4 张 | 4 张 |

### 112. `H-JMXJJJ` ⇄ `JMXJJJ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.00 vs H-有效价 $1.00，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（2/2张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_ZWk1AmV53HgSID` | `-P7oI_WHBOdgirwDLdev` |
| sku | `JMXJJJ` | `H-JMXJJJ` |
| name | 积木香蕉jj | H-积木香蕉jj |
| catalogCost | $1.00 | $1.00 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 2 张 | 2 张 |

### 113. `H-JMDJSJJ` ⇄ `JMDJSJJ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（2/2张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_XtU5uxHEQ8PJUr` | `-P7oI_WnAsy0_3hzia_M` |
| sku | `JMDJSJJ` | `H-JMDJSJJ` |
| name | 积木独角兽jj | H-积木独角兽jj |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 114. `H-JMAGJJ` ⇄ `JMAGJJ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_XfpOdCQFJclGv5` | `-P7oI_X-wE4-ze_brr0i` |
| sku | `JMAGJJ` | `H-JMAGJJ` |
| name | 积木矮瓜jj | H-积木矮瓜jj |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 115. `H-CPBZ5.5JJ` ⇄ `CPBZ5.5JJ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $0.70 vs H-有效价 $0.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_YarpalGXoe7_q1` | `-P7oI_XBcEzciZMs0uMB` |
| sku | `CPBZ5.5JJ` | `H-CPBZ5.5JJ` |
| name | 脆皮包子5.5jj | H-脆皮包子5.5jj |
| catalogCost | $0.70 | $0.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 24 / per_piece | 24 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 116. `H-MHTNYZLL` ⇄ `MHTNYZLL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.20 vs H-有效价 $2.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（12/12张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI__J03-s99zlh7QY` | `-P7oI__4At5xO2e_FMTe` |
| sku | `MHTNYZLL` | `H-MHTNYZLL` |
| name | 慢回弹奶油猪丽丽 | H-慢回弹奶油猪丽丽 |
| catalogCost | $2.20 | $2.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 12 张 | 12 张 |

### 117. `H-FSLHCSX` ⇄ `FSLHCSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.50 vs H-有效价 $1.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI__zCHhrEjpMm9Ps` | `-P7oI__V0yhz-sj0bcME` |
| sku | `FSLHCSX` | `H-FSLHCSX` |
| name | 凡士林红唇顺希 | H-凡士林红唇顺希 |
| catalogCost | $1.50 | $1.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 118. `H-JMNYJSX` ⇄ `JMNYJSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_ai635kRYONnjKN` | `-P7oI_aDcUcNTQaKqrBZ` |
| sku | `JMNYJSX` | `H-JMNYJSX` |
| name | 积木奶油卷sx | H-积木奶油卷sx |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 119. `H-BLBJMYB` ⇄ `BLBJMYB`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_bRrLVuEncVsqrE` | `-P7oI_axwix-vEol7NUJ` |
| sku | `BLBJMYB` | `H-BLBJMYB` |
| name | 菠萝包积木豫滨 | H-菠萝包积木豫滨 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 120. `H-BLHZYB` ⇄ `BLHZYB`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.30 vs H-有效价 $2.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_c_UGMjZ7C9Ndmi` | `-P7oI_bejU5FFJoK3bb8` |
| sku | `BLHZYB` | `H-BLHZYB` |
| name | 菠萝混装豫滨 | H-菠萝混装豫滨 |
| catalogCost | $2.30 | $2.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 20 / per_piece | 20 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 121. `H-ZCMJBSX` ⇄ `ZCMJBSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_de6j0MWVV1dJPA` | `-P7oI_dR3tFyhkopU0TB` |
| sku | `ZCMJBSX` | `H-ZCMJBSX` |
| name | 招财猫金币顺希 | H-招财猫金币顺希 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 122. `H-FSLNL7EVA` ⇄ `FSLNL7EVA`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.80 vs H-有效价 $1.80，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（16/16张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_i14ZS8tafcCWBR` | `-P7oI_e8IQRWhpa9MvSo` |
| sku | `FSLNL7EVA` | `H-FSLNL7EVA` |
| name | 7.0凡士林奶酪EVA | H-7.0凡士林奶酪EVA |
| catalogCost | $1.80 | $1.80 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 16 张 | 16 张 |

### 123. `H-FSLNL5EVA` ⇄ `FSLNL5EVA`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（16/16张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_hXKkpcLy2BMk9W` | `-P7oI_eMOBvSsEcuyUmy` |
| sku | `FSLNL5EVA` | `H-FSLNL5EVA` |
| name | 5.0凡士林奶酪EVA | H-5.0凡士林奶酪EVA |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 16 张 | 16 张 |

### 124. `H-FSLLZ7EVA` ⇄ `FSLLZ7EVA`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $3.00 vs H-有效价 $3.00，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_f1SLRVJr35knSP` | `-P7oI_hpn9oEzDbNzlbz` |
| sku | `FSLLZ7EVA` | `H-FSLLZ7EVA` |
| name | 凡士林梨子EVA | H-凡士林梨子EVA |
| catalogCost | $3.00 | $3.00 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 125. `H-D-008EVA` ⇄ `D-008EVA`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $3.00 vs H-有效价 $3.00，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_jWpxVP5k1EN4MR` | `-P7oI_iD9F18pz-4gB00` |
| sku | `D-008EVA` | `H-D-008EVA` |
| name | 凡士林梨子EVA | H-凡士林梨子EVA |
| catalogCost | $3.00 | $3.00 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 126. `H-D-006EVA` ⇄ `D-006EVA`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（16/16张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_jnEgwzfCdPG5fC` | `-P7oI_ilBgk_YrJnBdNg` |
| sku | `D-006EVA` | `H-D-006EVA` |
| name | 5.0凡士林奶酪EVA | H-5.0凡士林奶酪EVA |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 16 张 | 16 张 |

### 127. `H-D-005EVA` ⇄ `D-005EVA`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.80 vs H-有效价 $1.80，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（16/16张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_kGJCMKd2ERtc_U` | `-P7oI_jIU3ZLeidkl4ir` |
| sku | `D-005EVA` | `H-D-005EVA` |
| name | 7.0凡士林奶酪EVA | H-7.0凡士林奶酪EVA |
| catalogCost | $1.80 | $1.80 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 16 张 | 16 张 |

### 128. `H-NYJJMSX` ⇄ `NYJJMSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_kZNCrJRN7kAWAA` | `-P7oI_l-I4498akH6tpN` |
| sku | `NYJJMSX` | `H-NYJJMSX` |
| name | 奶油卷积木 | H-奶油卷积木 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 129. `H-BBJMSX` ⇄ `BBJMSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $0.80 vs H-有效价 $0.80，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_lDfZDYfyR-IMWx` | `-P7oI_mAwppOaGAmIgst` |
| sku | `BBJMSX` | `H-BBJMSX` |
| name | 便便积木 | H-便便积木 |
| catalogCost | $0.80 | $0.80 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 130. `H-BQLJJL` ⇄ `BQLJJL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $0.90 vs H-有效价 $0.90，差额 +$0.00 (0.0%)）
- **图片关系**：完全互补（0 重叠：H- 5张 vs 主 7张）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIYrCBN0_5Pi-8F9l` | `-P7oI_mQ0Dp1STRRs9dI` |
| sku | `BQLJJL` | `H-BQLJJL` |
| name | 表情脸 | H-表情脸静家 |
| catalogCost | $0.90 | $0.90 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 5 张 |

### 131. `H-XQBSX` ⇄ `XQBSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_mh513TRwlFdNNa` | `-P7oI_muF3xMriJaJ5Fl` |
| sku | `XQBSX` | `H-XQBSX` |
| name | 小铅笔顺希 | H-小铅笔顺希 |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 132. `H-SDFKSX3.5` ⇄ `SDFKSX3.5`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.60 vs H-有效价 $1.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全互补（0 重叠：H- 6张 vs 主 6张）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_sCwKQqlhbHjNo3` | `-P7oI_nSRBPeE-qSaT8k` |
| sku | `SDFKSX3.5` | `H-SDFKSX3.5` |
| name | 3.5公分圣诞小方块 | 3.5公分圣诞小方块 |
| catalogCost | $1.60 | $1.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 133. `H-DHMFPGSX` ⇄ `DHMFPGSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $4.40 vs H-有效价 $4.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全互补（0 重叠：H- 4张 vs 主 3张）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_rchSkv_WGVcSaO` | `-P7oI_oErFAuIv7PL7Gp` |
| sku | `DHMFPGSX` | `H-DHMFPGSX` |
| name | 大号面粉苹果 | 大号面粉苹果 |
| catalogCost | $4.40 | $4.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 4 / per_piece | 4 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 4 张 |

### 134. `H-SRLSWXRSX` ⇄ `SRLSWXRSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $4.20 vs H-有效价 $4.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全互补（0 重叠：H- 4张 vs 主 1张）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_rQ0Q3_FGbqzIHV` | `-P7oI_oQNveIrpN-QAeJ` |
| sku | `SRLSWXRSX` | `H-SRLSWXRSX` |
| name | 双耳绿色外星人 | 双耳绿色外星人 |
| catalogCost | $4.20 | $4.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 1 张 | 4 张 |

### 135. `H-JMMFBZSX` ⇄ `JMMFBZSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIa1Kudy2MYgWNi2b` | `-P7oIa208RF0NuybQ0MK` |
| sku | `JMMFBZSX` | `H-JMMFBZSX` |
| name | 积木面粉包子 顺希 | H积木面粉包子 顺希 |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 136. `H-JMEDBZSX` ⇄ `JMEDBZSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.90 vs H-有效价 $1.90，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（10/10张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIa0sc5GQGJXmHuOt` | `-P7oIa2tSl9EWQ7NEEjf` |
| sku | `JMEDBZSX` | `H-JMEDBZSX` |
| name | 积木二代包子 顺希 | H积木二代包子 顺希 |
| catalogCost | $1.90 | $1.90 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 10 张 | 10 张 |

### 137. `H-SDJXQJFSX` ⇄ `SDJXQJFSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $6.60 vs H-有效价 $6.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIa1o4g3PC4osrL-W` | `-P7oIa3DRDDjLvYJ99f4` |
| sku | `SDJXQJFSX` | `H-SDJXQJFSX` |
| name | 圣诞惊喜全家福 顺希 | H圣诞惊喜全家福 顺希 |
| catalogCost | $6.60 | $6.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 138. `H-HTJMSX` ⇄ `HTJMSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（10/10张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIa3RHp7jDVJ5oIba` | `-P7oIa3cKmG1mZilzKf8` |
| sku | `HTJMSX` | `H-HTJMSX` |
| name | 海豚积木 顺希 | H海豚积木 顺希 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 10 张 | 10 张 |

### 139. `H-SJNCPHBD` ⇄ `SJNCPHBD`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.50 vs H-有效价 $1.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（13/13张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIa4IwS0o7zwFrZfK` | `-P7oIa4l9ZTQ8KKRWBJs` |
| sku | `SJNCPHBD` | `H-SJNCPHBD` |
| name | 水晶泥脆皮荷包蛋 红胜 | H水晶泥脆皮荷包蛋 红胜 |
| catalogCost | $1.50 | $1.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 13 张 | 13 张 |

### 140. `H-WDSJBZJJL` ⇄ `WDSJBZJJL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.90 vs H-有效价 $1.90，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（12/12张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIa66Vwfa9JG1CnDh` | `-P7oIa4zNVCZqfCzKgBF` |
| sku | `WDSJBZJJL` | `H-WDSJBZJJL` |
| name | 我的世界包子 金静浪 | H我的世界包子 金静浪 |
| catalogCost | $1.90 | $1.90 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 12 张 | 12 张 |

### 141. `H-XYBZJJL` ⇄ `XYBZJJL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.90 vs H-有效价 $1.90，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIa5e7l-98cQzyeJM` | `-P7oIa5RAAcB2UrUVeIA` |
| sku | `XYBZJJL` | `H-XYBZJJL` |
| name | 小羊包子 金静浪 | H小羊包子 金静浪 |
| catalogCost | $1.90 | $1.90 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 142. `H-YLBSMY` ⇄ `YLBSMY`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIa7pp8ZeCUBrY_BR` | `-P7oIa7_bshgp0k_9pFY` |
| sku | `YLBSMY` | `H-YLBSMY` |
| name | 月亮冰沙 梦阳 | H月亮冰沙 梦阳 |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 143. `H-JMXLPP` ⇄ `JMXLPP`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（4/4张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIa83qqyT7NpvkI-u` | `-P7oIa8cbE_9nEJAEbng` |
| sku | `JMXLPP` | `H-JMXLPP` |
| name | 积木小鹿 萍萍 | H积木小鹿 萍萍 |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 4 张 | 4 张 |

### 144. `H-BLBSLY` ⇄ `BLBSLY`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.50 vs H-有效价 $1.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（14/14张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIa9E0I0YiQ1kgO9l` | `-P7oIa9V4oifPrS5wAiY` |
| sku | `BLBSLY` | `H-BLBSLY` |
| name | 菠萝冰沙 龙勇 | H菠萝冰沙 龙勇 |
| catalogCost | $1.50 | $1.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 14 张 | 14 张 |

### 145. `H-MGRJM` ⇄ `MGRJM`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（11/11张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaAmZL77350TWwIW` | `-P7oIaALMA4Z0pcp1RFL` |
| sku | `MGRJM` | `H-MGRJM` |
| name | 木棍人积木 | H木棍人积木 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 11 张 | 11 张 |

### 146. `H-JMKPBL` ⇄ `JMKPBL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：✅ 符合「不带H-较贵(空运) / 带H-较便宜(海运)」（主品有效价 $2.20 vs H-有效价 $1.20，差额 +$1.00 (45.5%)）
- **图片关系**：完全重复（4/4张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaBgSafR2JJ0xfdQ` | `-P7oIaCEhd1kNUoGi_3N` |
| sku | `JMKPBL` | `H-JMKPBL` |
| name | 积木卡皮巴拉 | H积木卡皮巴拉 |
| catalogCost | $2.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 147. `H-BKMJM` ⇄ `BKMJM`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaCS2oFJYSKMou1u` | `-P7oIaCeU3avLb0V0pfy` |
| sku | `BKMJM` | `H-BKMJM` |
| name | 宝可梦积木 | H宝可梦积木 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 148. `H-3DJBSBZ` ⇄ `3DJBSBZ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.80 vs H-有效价 $1.80，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（2/2张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaAaeV56p42utb-Y` | `-P7oIaD6tj1xGuRHyX3L` |
| sku | `3DJBSBZ` | `H-3DJBSBZ` |
| name | 3D渐变色包子 迪新 | H-3D渐变色包子 迪新 |
| catalogCost | $1.80 | $1.80 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 2 张 | 2 张 |

### 149. `H-FSLGGX` ⇄ `FSLGGX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaDzAu3IvBSoobHd` | `-P7oIaDKGS4ZW4VnZAXA` |
| sku | `FSLGGX` | `H-FSLGGX` |
| name | 凡士林高跟鞋 | H凡士林高跟鞋 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 150. `H-FSLYGYZ` ⇄ `FSLYGYZ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.80 vs H-有效价 $1.80，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaERnNesmjhUYdvA` | `-P7oIaDmwngqBe9gO7rv` |
| sku | `FSLYGYZ` | `H-FSLYGYZ` |
| name | 凡士林夜光鸭子 | H凡士林夜光鸭子 |
| catalogCost | $1.80 | $1.80 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 151. `H-JMALAJXBG` ⇄ `JMALAJXBG`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.00 vs H-有效价 $1.00，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（14/14张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaF7OAW-HyspK75Z` | `-P7oIaEeWJnobDQHKBXQ` |
| sku | `JMALAJXBG` | `H-JMALAJXBG` |
| name | 积木奥利奥夹心饼干 | H积木奥利奥夹心饼干 |
| catalogCost | $1.00 | $1.00 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 14 张 | 14 张 |

### 152. `H-BGJYAJ` ⇄ `BGJYAJ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.10 vs H-有效价 $1.10，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaGUaoaQeNTRS3rt` | `-P7oIaFLoGrXA_yzXzny` |
| sku | `BGJYAJ` | `H-BGJYAJ` |
| name | 饼干解压按键 | H饼干解压按键 |
| catalogCost | $1.10 | $1.10 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 153. `H-QSJYAJ` ⇄ `QSJYAJ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.10 vs H-有效价 $1.10，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaGD9FX8wy1rbBgR` | `-P7oIaGgAZlI0nV8wdDD` |
| sku | `QSJYAJ` | `H-QSJYAJ` |
| name | 汽水解压按键 | H汽水解压按键 |
| catalogCost | $1.10 | $1.10 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 154. `H-BSXZ` ⇄ `BSXZ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.70 vs H-有效价 $1.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaH_xWH_THOm5mkB` | `-P7oIaGvsffNoXKIsly3` |
| sku | `BSXZ` | `H-BSXZ` |
| name | 冰沙香皂 | H冰沙香皂 |
| catalogCost | $1.70 | $1.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 155. `H-FSLLJBZ` ⇄ `FSLLJBZ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.60 vs H-有效价 $1.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaI1lUdy2KNF0vOu` | `-P7oIaHNwYT_XDbeioVU` |
| sku | `FSLLJBZ` | `H-FSLLJBZ` |
| name | 凡士林鹿角包子 | H凡士林鹿角包子 |
| catalogCost | $1.60 | $1.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 156. `H-JMXZ` ⇄ `JMXZ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaIWijOgZJxL3wgF` | `-P7oIaIlonjVW3iwOLRg` |
| sku | `JMXZ` | `H-JMXZ` |
| name | 积木小猪 | H积木小猪 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 157. `H-GDNMH` ⇄ `GDNMH`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $4.20 vs H-有效价 $4.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（4/4张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaIymvtffaNXxyws` | `-P7oIaJQLA8SCr-G6TBs` |
| sku | `GDNMH` | `H-GDNMH` |
| name | 高地牛盲盒 | H高地牛盲盒 |
| catalogCost | $4.20 | $4.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 4 张 | 4 张 |

### 158. `H-SDZJM` ⇄ `SDZJM`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.50 vs H-有效价 $1.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（9/9张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaJdqPOmU95x_kAS` | `-P7oIaKnQfBmeJ0pAG99` |
| sku | `SDZJM` | `H-SDZJM` |
| name | 史迪仔积木 | H史迪仔积木 |
| catalogCost | $1.50 | $1.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 9 张 | 9 张 |

### 159. `H-YLBS` ⇄ `YLBS`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：✅ 符合「不带H-较贵(空运) / 带H-较便宜(海运)」（主品有效价 $1.50 vs H-有效价 $1.30，差额 +$0.20 (13.3%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaKYV1h_67ArrlFE` | `-P7oIaL0AAoaMpHG7P9d` |
| sku | `YLBS` | `H-YLBS` |
| name | 月亮冰沙 | H月亮冰沙 |
| catalogCost | $1.50 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 160. `H-SDGDN` ⇄ `SDGDN`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $4.20 vs H-有效价 $4.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（2/2张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaMBYo04xasv98gc` | `-P7oIaLEz1cfoGZfcEOl` |
| sku | `SDGDN` | `H-SDGDN` |
| name | 圣诞高地牛 | H圣诞高地牛 |
| catalogCost | $4.20 | $4.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 2 张 | 2 张 |

### 161. `H-PKQJM` ⇄ `PKQJM`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：⚠️ 价格倒挂（带H-反而更贵）（主品有效价 $1.40 vs H-有效价 $1.70，差额 -$0.30 (-21.4%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaLgIwPi_y3ximqz` | `-P7oIaMPf3fIx_inhMqU` |
| sku | `PKQJM` | `H-PKQJM` |
| name | 皮卡丘积木 | H皮卡丘积木 |
| catalogCost | $1.40 | $1.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 162. `H-QL-25MH` ⇄ `QL-25MH`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.00 vs H-有效价 $2.00，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaMcvs5bvj9eE5-2` | `-P7oIaN4JWUN-eBNlzwE` |
| sku | `QL-25MH` | `H-QL-25MH` |
| name | QL-25盲盒 | H-QL-25盲盒 |
| catalogCost | $2.00 | $2.00 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 163. `H-PKQYQFSL` ⇄ `PKQYQFSL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（4/4张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaNoHh3qJTS0V7oc` | `-P7oIaO0pg9Lt6reeE33` |
| sku | `PKQYQFSL` | `H-PKQYQFSL` |
| name | 皮卡丘圆球凡士林 | H-皮卡丘圆球凡士林 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 4 张 | 4 张 |

### 164. `H-HKYQFSL` ⇄ `HKYQFSL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：⚠️ 价格倒挂（带H-反而更贵）（主品有效价 $1.20 vs H-有效价 $1.40，差额 -$0.20 (-16.7%)）
- **图片关系**：完全重复（4/4张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaNbxi2RMobMjs65` | `-P7oIaOv-NwWvxDUFALq` |
| sku | `HKYQFSL` | `H-HKYQFSL` |
| name | Hellokitty圆球凡士林 | H-Hellokitty圆球凡士林 |
| catalogCost | $1.20 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 4 张 | 4 张 |

### 165. `H-XHYMH` ⇄ `XHYMH`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $5.10 vs H-有效价 $5.10，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIYtn4TJAhFSHqOcx` | `-P7oIaPT6rMtKuGoxAK5` |
| sku | `XHYMH` | `H-XHYMH` |
| name | 小黄鸭盲盒 | H小黄鸭盲盒 |
| catalogCost | $5.10 | $5.10 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 166. `H-HFHY 1688` ⇄ `HFHY1688`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.90 vs H-有效价 $1.90，差额 +$0.00 (0.0%)）
- **图片关系**：完全互补（0 重叠：H- 10张 vs 主 6张）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIa00_cT7FFiVRdhW` | `-P7oIaPtY-__86FsA4gn` |
| sku | `HFHY1688` | `H-HFHY 1688` |
| name | 黑粉黄油1688 | H-黑粉黄油 1688 |
| catalogCost | $1.90 | $1.90 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 10 张 |

### 167. `H-SDQYB` ⇄ `SDQYB`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $4.10 vs H-有效价 $4.10，差额 +$0.00 (0.0%)）
- **图片关系**：完全互补（0 重叠：H- 1张 vs 主 5张）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_psYyPKf9DESdPa` | `-P7oIaQNdQ2lwps866Gk` |
| sku | `SDQYB` | `H-SDQYB` |
| name | 圣诞球 | H-圣诞球YB |
| catalogCost | $4.10 | $4.10 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 1 张 |

### 168. `H-RYYB` ⇄ `RYYB`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：⚠️ 价格倒挂（带H-反而更贵）（主品有效价 $3.10 vs H-有效价 $3.40，差额 -$0.30 (-9.7%)）
- **图片关系**：完全互补（0 重叠：H- 6张 vs 主 6张）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_qt5ArEXKexj8D6` | `-P7oIaQr6HJyVfREW3pH` |
| sku | `RYYB` | `H-RYYB` |
| name | 蝾螈 | H-蝾螈 YB |
| catalogCost | $3.10 | $3.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 169. `H-DQBYB` ⇄ `DQBYB`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $4.00 vs H-有效价 $4.00，差额 +$0.00 (0.0%)）
- **图片关系**：完全互补（0 重叠：H- 1张 vs 主 4张）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oI_peCbJTd1FQ3U2T` | `-P7oIaRHrmw5MgeDSjdI` |
| sku | `DQBYB` | `H-DQBYB` |
| name | 大铅笔 | H-大号铅笔YB |
| catalogCost | $4.00 | $4.00 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 8 / per_piece | 8 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 4 张 | 1 张 |

### 170. `H-GLQRLMHC` ⇄ `GLQRLMHC`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：⚠️ 价格倒挂（带H-反而更贵）（主品有效价 $3.60 vs H-有效价 $4.10，差额 -$0.50 (-13.9%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaU-CUpiCP2-YCp1` | `-P7oIaUUhcyeg_1Ms2QZ` |
| sku | `GLQRLMHC` | `H-GLQRLMHC` |
| name | 格林奇日历盲合 晨 | H格林奇日历盲合 晨 |
| catalogCost | $3.60 | $4.10 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 171. `H-JMKTMLH` ⇄ `JMKTMLH`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.60 vs H-有效价 $1.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaWf89YzV9uY4Rze` | `-P7oIaUi711XMwJjgS4Z` |
| sku | `JMKTMLH` | `H-JMKTMLH` |
| name | 积木KT猫 lumi harbour | H积木KT猫 lumi harbour |
| catalogCost | $1.60 | $1.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 172. `H-PDJMLH` ⇄ `PDJMLH`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.60 vs H-有效价 $1.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaVW316sTDquUekb` | `-P7oIaVA-P5ELHCeUDOB` |
| sku | `PDJMLH` | `H-PDJMLH` |
| name | 胖丁积木 lumi harbour | H胖丁积木 lumi harbour |
| catalogCost | $1.60 | $1.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 173. `H-SDZMHXS` ⇄ `SDZMHXS`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $4.40 vs H-有效价 $4.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（4/4张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaX-E2qtCRsQt3Av` | `-P7oIaXCpZB-fKdyVdRN` |
| sku | `SDZMHXS` | `H-SDZMHXS` |
| name | 史迪仔盲合 XS | H史迪仔盲合 XS |
| catalogCost | $4.40 | $4.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 4 张 | 4 张 |

### 174. `H-RYDHJMJJ` ⇄ `RYDHJMJJ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $4.10 vs H-有效价 $4.10，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（2/2张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaYIvBvfNXwVAAOA` | `-P7oIaXOB9wCYbniT0Nm` |
| sku | `RYDHJMJJ` | `H-RYDHJMJJ` |
| name | 蝾螈大号积木 佳佳 | H蝾螈大号积木 佳佳 |
| catalogCost | $4.10 | $4.10 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 2 张 | 2 张 |

### 175. `H-3DKTMXH` ⇄ `3DKTMXH`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.00 vs H-有效价 $1.00，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaZAPW_v4ySVbfyi` | `-P7oIaYxRuivsHvglOG-` |
| sku | `3DKTMXH` | `H-3DKTMXH` |
| name | 3DKT猫小号 | H3DKT猫小号 |
| catalogCost | $1.00 | $1.00 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 24 / per_piece | 24 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 176. `H-MGX+MGM3D` ⇄ `MGX+MGM3D`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaZNogM7wgCTHk1Y` | `-P7oIa_763wG71iUp9r3` |
| sku | `MGX+MGM3D` | `H-MGX+MGM3D` |
| name | 玫瑰熊+玫瑰马混装 3D | H玫瑰熊+玫瑰马混装 3D |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 24 / per_piece | 24 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 177. `H-JSSMBZTZLY` ⇄ `JSSMBZTZLY`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $5.60 vs H-有效价 $5.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（1/1张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaaM80wfNosVnUZb` | `-P7oIa_ogWbC2VQ5Hh19` |
| sku | `JSSMBZTZLY` | `H-JSSMBZTZLY` |
| name | 橘色神秘包子套装 龙勇 | H橘色神秘包子套装 龙勇 |
| catalogCost | $5.60 | $5.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 1 张 | 1 张 |

### 178. `H-QRJNNDDLMH2` ⇄ `QRJNNDDLMH2`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $3.30 vs H-有效价 $3.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaab5ndAthjocqfb` | `-P7oIaat6AvW0IE690Ob` |
| sku | `QRJNNDDLMH2` | `H-QRJNNDDLMH2` |
| name | 情人节捏捏洞洞乐盲盒2 琴 | H情人节捏捏洞洞乐盲盒2 琴 |
| catalogCost | $3.30 | $3.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 179. `H-CPMW` ⇄ `CPMW`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.80 vs H-有效价 $2.80，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（1/1张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIadAHD4Z4iwojq-b` | `-P7oIacv5A_m8EAVFYQr` |
| sku | `CPMW` | `H-CPMW` |
| name | 脆皮漫威 | H脆皮漫威 |
| catalogCost | $2.80 | $2.80 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 1 张 | 1 张 |

### 180. `H-MTYBQBZ` ⇄ `MTYBQBZ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $4.00 vs H-有效价 $4.00，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIadjjJxk2LomiMhF` | `-P7oIaeD4G9bI_Fuzz9J` |
| sku | `MTYBQBZ` | `H-MTYBQBZ` |
| name | 猫头鹰表情包子 晨 | H猫头鹰表情包子 晨 |
| catalogCost | $4.00 | $4.00 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 181. `H-FHJSJT` ⇄ `FHJSJT`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.80 vs H-有效价 $1.80，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（2/2张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaeRTEbD2dNlxw6J` | `-P7oIaecZbHQqkZ2_-PZ` |
| sku | `FHJSJT` | `H-FHJSJT` |
| name | 复活节四件套 时光玩具 | H复活节四件套 时光玩具 |
| catalogCost | $1.80 | $1.80 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 2 张 | 2 张 |

### 182. `H-PUDWMBJH` ⇄ `PUDWMBJH`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：✅ 符合「不带H-较贵(空运) / 带H-较便宜(海运)」（主品有效价 $1.30 vs H-有效价 $0.70，差额 +$0.60 (46.2%)）
- **图片关系**：完全重复（12/12张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIafUOHKZWqkoAMyS` | `-P7oIafAewz4DRBMSV9s` |
| sku | `PUDWMBJH` | `H-PUDWMBJH` |
| name | PU动物面包 君辉 | HPU动物面包 君辉 |
| catalogCost | $1.30 | $0.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 12 张 | 12 张 |

### 183. `H-SZQHL` ⇄ `SZQHL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIagOrvGSf8QS6FlI` | `-P7oIagfUlB7KyMK8SgX` |
| sku | `SZQHL` | `H-SZQHL` |
| name | 手作球 好乐 | H手作球 好乐 |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 184. `H-NTDHFSLXJHL` ⇄ `NTDHFSLXJHL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $3.30 vs H-有效价 $3.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（4/4张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIahAkMXyKhRVrnC-` | `-P7oIagymocUkcqqwvfg` |
| sku | `NTDHFSLXJHL` | `H-NTDHFSLXJHL` |
| name | 女团大号凡士林香蕉 好乐 | H女团大号凡士林香蕉 好乐 |
| catalogCost | $3.30 | $3.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 4 张 | 4 张 |

### 185. `H-HNJM1688` ⇄ `HNJM1688`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.20 vs H-有效价 $1.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIahjiOGZC8ocCLXO` | `-P7oIaiD8xzDaMFHmAlf` |
| sku | `HNJM1688` | `H-HNJM1688` |
| name | 黄牛积木 1688 | H-黄牛积木 1688 |
| catalogCost | $1.20 | $1.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 186. `H-DLYGJD` ⇄ `DLYGJD`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.40 vs H-有效价 $1.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaiR5J6tYzCqeaV9` | `-P7oIaijvm2Wtk96gBgk` |
| sku | `DLYGJD` | `H-DLYGJD` |
| name | 大粒牙膏 JUDY | H大粒牙膏 JUDY |
| catalogCost | $1.40 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 187. `H-BDMHTAL` ⇄ `BDMHTAL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $3.70 vs H-有效价 $3.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIajTxoATVSavg7Bn` | `-P7oIajBZ47z4LdHUTPe` |
| sku | `BDMHTAL` | `H-BDMHTAL` |
| name | 布丁慢回弹 奥利 | H布丁慢回弹 奥利 |
| catalogCost | $3.70 | $3.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 188. `H-XNBXSQ` ⇄ `XNBXSQ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同 | ⚠️ 箱规 boxQty 不一致 (1 vs 12)（主品有效价 $1.80 vs H-有效价 $1.80，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（2/2张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIamiPdIFNPcw5yqo` | `-P7oIajyduCqWkqEBeTp` |
| sku | `XNBXSQ` | `H-XNBXSQ` |
| name | 小牛抱心 帅奇 | H小牛抱心 帅奇 |
| catalogCost | $1.80 | $1.80 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 2 张 | 2 张 |

### 189. `H-DHAXMHTSQ` ⇄ `DHAXMHTSQ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $14.50 vs H-有效价 $14.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIalJTWV9oj0Bc7Iu` | `-P7oIakAPkp4UItsMgwD` |
| sku | `DHAXMHTSQ` | `H-DHAXMHTSQ` |
| name | 大号爱心(慢回弹) 帅奇 | H大号爱心(慢回弹) 帅奇 |
| catalogCost | $14.50 | $14.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 190. `H-MGHFSLSQ` ⇄ `MGHFSLSQ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $4.50 vs H-有效价 $4.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIalWjzu6UpjopLC8` | `-P7oIalj4RnnR60HXxTU` |
| sku | `MGHFSLSQ` | `H-MGHFSLSQ` |
| name | 玫瑰花(凡士林) 帅奇 | H玫瑰花(凡士林) 帅奇 |
| catalogCost | $4.50 | $4.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 191. `H-FHJBZJFGJSQ` ⇄ `FHJBZJFGJSQ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $4.00 vs H-有效价 $4.00，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（12/12张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIal3cJFjX26rSC15` | `-P7oIamDL516s4JGB-Cf` |
| sku | `FHJBZJFGJSQ` | `H-FHJBZJFGJSQ` |
| name | 复活节包子(金粉果胶） 帅奇 | H复活节包子(金粉果胶） 帅奇 |
| catalogCost | $4.00 | $4.00 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 12 张 | 12 张 |

### 192. `H-QRJAXXMBZGJX` ⇄ `QRJAXXMBZGJX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.50 vs H-有效价 $1.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIamyUswTRnZEoNlm` | `-P7oIan90eu9GqiEk7bO` |
| sku | `QRJAXXMBZGJX` | `H-QRJAXXMBZGJX` |
| name | 情人节爱心熊猫包子 高健新 | H情人节爱心熊猫包子 高健新 |
| catalogCost | $1.50 | $1.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 193. `H-WDSJYQFSLBBZ` ⇄ `WDSJYQFSLBBZ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.50 vs H-有效价 $2.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（1/1张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIancrpJGscdgOenY` | `-P7oIanqvYWu0sFSBuaG` |
| sku | `WDSJYQFSLBBZ` | `H-WDSJYQFSLBBZ` |
| name | 我的世界圆球凡士林 波比张 | H我的世界圆球凡士林 波比张 |
| catalogCost | $2.50 | $2.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 1 张 | 1 张 |

### 194. `H-CPLJBZJJL` ⇄ `CPLJBZJJL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.50 vs H-有效价 $1.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaoZBYjS7Dz8WvCl` | `-P7oIaoKxp6E6XqN4cXm` |
| sku | `CPLJBZJJL` | `H-CPLJBZJJL` |
| name | 脆皮鹿脚包子 金静浪 | H脆皮鹿脚包子 金静浪 |
| catalogCost | $1.50 | $1.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 195. `H-QRJAXJMSX` ⇄ `QRJAXJMSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIapex_j6lWFoY7rT` | `-P7oIapwGOt3fumsg2Xd` |
| sku | `QRJAXJMSX` | `H-QRJAXJMSX` |
| name | 情人节爱心积木 顺希 | H情人节爱心积木 顺希 |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 196. `H-STB HL` ⇄ `STB HL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $8.00 vs H-有效价 $8.00，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaqQDN1aIjnK0MzE` | `-P7oIaq9kL5R8SGwdoDr` |
| sku | `STB HL` | `H-STB HL` |
| name | 手提包 好乐 | H手提包 好乐 |
| catalogCost | $8.00 | $8.00 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 1 / per_piece | 1 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 197. `H-FSLYQMWSX` ⇄ `FSLYQMWSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.10 vs H-有效价 $2.10，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIas6VK_ZwroDan74` | `-P7oIaquzFa5f8vylgWj` |
| sku | `FSLYQMWSX` | `H-FSLYQMWSX` |
| name | 凡士林圆球漫威 顺希 | H凡士林圆球漫威 顺希 |
| catalogCost | $2.10 | $2.10 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 198. `H-FSLSPSX` ⇄ `FSLSPSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $3.90 vs H-有效价 $3.90，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIardMXBZsvNieb-S` | `-P7oIasK03YhJAsdD6NW` |
| sku | `FSLSPSX` | `H-FSLSPSX` |
| name | 凡士林薯片 顺希 | H凡士林薯片 顺希 |
| catalogCost | $3.90 | $3.90 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 199. `H-FSLAXCBSX` ⇄ `FSLAXCBSX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：✅ 符合「不带H-较贵(空运) / 带H-较便宜(海运)」（主品有效价 $2.60 vs H-有效价 $1.30，差额 +$1.30 (50.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIarQCwjr2Z7N7Ucl` | `-P7oIasnLTOA1NeEjSsz` |
| sku | `FSLAXCBSX` | `H-FSLAXCBSX` |
| name | 凡士林爱心翅膀 顺希 | H凡士林爱心翅膀 顺希 |
| catalogCost | $2.60 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 200. `H-SLMCPSZQ` ⇄ `SLMCPSZQ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.20 vs H-有效价 $2.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIavT5cKAYM53foc1` | `-P7oIat0QNP652INejAh` |
| sku | `SLMCPSZQ` | `H-SLMCPSZQ` |
| name | 史莱姆脆皮手作球 JUDY | H史莱姆脆皮手作球 JUDY |
| catalogCost | $2.20 | $2.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 201. `H-CPZSNG` ⇄ `CPZSNG`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.30 vs H-有效价 $2.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIatyVERC0FLKNHSD` | `-P7oIauF8w0D-MHL8v5M` |
| sku | `CPZSNG` | `H-CPZSNG` |
| name | 脆皮芝士年糕 JUDY | H脆皮芝士年糕 JUDY |
| catalogCost | $2.30 | $2.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 202. `H-GTXMGH` ⇄ `GTXMGH`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：✅ 符合「不带H-较贵(空运) / 带H-较便宜(海运)」（主品有效价 $3.10 vs H-有效价 $1.40，差额 +$1.70 (54.8%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIauz1do1uuIT-wcE` | `-P7oIaukJLOFlMD0irAg` |
| sku | `GTXMGH` | `H-GTXMGH` |
| name | 高透熊玫瑰花 JUDY | H高透熊玫瑰花 JUDY |
| catalogCost | $3.10 | $1.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 203. `H-NTCPHZ` ⇄ `NTCPHZ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIavyahq1eX_pLOax` | `-P7oIawCLkW1wp1lh1yO` |
| sku | `NTCPHZ` | `H-NTCPHZ` |
| name | 粘土脆皮混装 JUDY | H粘土脆皮混装 JUDY |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 18 / per_piece | 18 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 204. `H-DHAXNSQ` ⇄ `DHAXNSQ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $8.60 vs H-有效价 $8.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（5/5张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIay1g6qkJBRFRr53` | `-P7oIawvHJJeQ8LjI3MN` |
| sku | `DHAXNSQ` | `H-DHAXNSQ` |
| name | 大号爱心牛 帅奇 | H大号爱心牛 帅奇 |
| catalogCost | $8.60 | $8.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 5 张 |

### 205. `H-DHS` ⇄ `DHS`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $1.10 vs H-有效价 $1.10，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIawQfm0L1JJfJ4-g` | `-P7oIax9vL9PVtU5Ms4k` |
| sku | `DHS` | `H-DHS` |
| name | 蛋黄酥 JUDY | H蛋黄酥 JUDY |
| catalogCost | $1.10 | $1.10 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 206. `H-FSLYGMG` ⇄ `FSLYGMG`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $3.00 vs H-有效价 $3.00，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIayHfe6jbB6vZlRe` | `-P7oIayUm0StJzZaiSqn` |
| sku | `FSLYGMG` | `H-FSLYGMG` |
| name | 凡士林牙膏玫瑰 JUDY | H凡士林牙膏玫瑰 JUDY |
| catalogCost | $3.00 | $3.00 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 207. `H-HYFK` ⇄ `HYFK`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.80 vs H-有效价 $2.80，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（13/13张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIb-g9-Da-1VB2Vvc` | `-P7oIayfF3oq2gnkS0QE` |
| sku | `HYFK` | `H-HYFK` |
| name | 海洋方块 金华捏捏 | H海洋方块 金华捏捏 |
| catalogCost | $2.80 | $2.80 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 13 张 | 13 张 |

### 208. `H-PJFZ` ⇄ `PJFZ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.40 vs H-有效价 $2.40，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（4/4张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIb-1km9_EJ-UIGWE` | `-P7oIazboI4VLqPFhq0d` |
| sku | `PJFZ` | `H-PJFZ` |
| name | 配件肥皂 金华捏捏 | H配件肥皂 金华捏捏 |
| catalogCost | $2.40 | $2.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 4 张 | 4 张 |

### 209. `H-HDFK` ⇄ `HDFK`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.80 vs H-有效价 $2.80，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaz70OQhr9PMsRk_` | `-P7oIazpjgounzyozinE` |
| sku | `HDFK` | `H-HDFK` |
| name | 蝴蝶方块 金华捏捏 | H蝴蝶方块 金华捏捏 |
| catalogCost | $2.80 | $2.80 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 210. `H-JMBQFK` ⇄ `JMBQFK`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.10 vs H-有效价 $2.10，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（2/2张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIb-TsjbM9ZcQxC8C` | `-P7oIb09pSW1uDUGvDlx` |
| sku | `JMBQFK` | `H-JMBQFK` |
| name | 积木表情方块 金华捏捏 | H积木表情方块 金华捏捏 |
| catalogCost | $2.10 | $2.10 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 2 张 | 2 张 |

### 211. `H-HSYZY` ⇄ `HSYZY`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.60 vs H-有效价 $2.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIb0NCMf1kRX5png3` | `-P7oIb1IT8N0MvEyc08g` |
| sku | `HSYZY` | `H-HSYZY` |
| name | 花生椰子油 金华捏捏 | H花生椰子油 金华捏捏 |
| catalogCost | $2.60 | $2.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 212. `H-CDBKJHNN` ⇄ `CDBKJHNN`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $3.90 vs H-有效价 $3.90，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIb1p2j8HSCmo3sO2` | `-P7oIb1ZgBhdPPC1GU73` |
| sku | `CDBKJHNN` | `H-CDBKJHNN` |
| name | 彩带冰块 金华捏捏 | H彩带冰块 金华捏捏 |
| catalogCost | $3.90 | $3.90 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 213. `H-NNMHTPP` ⇄ `NNMHTPP`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：✅ 符合「不带H-较贵(空运) / 带H-较便宜(海运)」（主品有效价 $7.40 vs H-有效价 $3.40，差额 +$4.00 (54.1%)）
- **图片关系**：完全重复（3/3张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIb2V1uVDAaCM1iYB` | `-P7oIb21O-Mf44ugSde1` |
| sku | `NNMHTPP` | `H-NNMHTPP` |
| name | 奶牛慢回弹 萍萍 | H奶牛慢回弹 萍萍 |
| catalogCost | $7.40 | $3.40 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 3 张 | 3 张 |

### 214. `H-XMJMLXM` ⇄ `XMJMLXM`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.60 vs H-有效价 $2.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（4/4张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIb4p6QFnWJCQVS4D` | `-P7oIb2z2fltmvHmzPxP` |
| sku | `XMJMLXM` | `H-XMJMLXM` |
| name | 小猫积木 连学明 | H小猫积木 连学明 |
| catalogCost | $2.60 | $2.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 4 张 | 4 张 |

### 215. `H-CWJMLXM` ⇄ `CWJMLXM`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.70 vs H-有效价 $2.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（10/10张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIb3sHBsXiCfKGlSy` | `-P7oIb3CMuwVmSAXLEyc` |
| sku | `CWJMLXM` | `H-CWJMLXM` |
| name | 刺猬积木 连学明 | H刺猬积木 连学明 |
| catalogCost | $2.70 | $2.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 10 张 | 10 张 |

### 216. `H-XYJMLXM` ⇄ `XYJMLXM`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.60 vs H-有效价 $2.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIb6V7kzR3Bzo4jfz` | `-P7oIb3PFbB-VaP5wz7l` |
| sku | `XYJMLXM` | `H-XYJMLXM` |
| name | 小羊积木 连学明 | H小羊积木 连学明 |
| catalogCost | $2.60 | $2.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 217. `H-NNJMLXM` ⇄ `NNJMLXM`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.70 vs H-有效价 $2.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（8/8张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIb5kq6eLp4NWqVVl` | `-P7oIb45dbfEwykLWGro` |
| sku | `NNJMLXM` | `H-NNJMLXM` |
| name | 奶牛积木 连学明 | H奶牛积木 连学明 |
| catalogCost | $2.70 | $2.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 8 张 |

### 218. `H-HLJMLXM` ⇄ `HLJMLXM`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.70 vs H-有效价 $2.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIb4a4hUSwZEBo43f` | `-P7oIb60FVjCZ56U2CEA` |
| sku | `HLJMLXM` | `H-HLJMLXM` |
| name | 狐狸积木 连学明 | H狐狸积木 连学明 |
| catalogCost | $2.70 | $2.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 219. `H-BQGTXZLL` ⇄ `BQGTXZLL`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.50 vs H-有效价 $2.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（13/13张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIb7GuMipVuhOZHti` | `-P7oIb7_Vq_uUmyxGUud` |
| sku | `BQGTXZLL` | `H-BQGTXZLL` |
| name | 表情高透香皂 丽丽 | H表情高透香皂 丽丽 |
| catalogCost | $2.50 | $2.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 13 张 | 13 张 |

### 220. `H-QRJYQJ` ⇄ `QRJYQJ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.70 vs H-有效价 $2.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIb86zalg5aOFMRxV` | `-P7oIb8Mkwm69BhUXjGc` |
| sku | `QRJYQJ` | `H-QRJYQJ` |
| name | 情人节圆球 金 | H情人节圆球 金 |
| catalogCost | $2.70 | $2.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 221. `H-FKQRJJ` ⇄ `FKQRJJ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.70 vs H-有效价 $2.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIb92Ckquk1FTXAlJ` | `-P7oIb9zdY_MmhePh46C` |
| sku | `FKQRJJ` | `H-FKQRJJ` |
| name | 方块情人节 金 | H方块情人节 金 |
| catalogCost | $2.70 | $2.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 222. `H-HYSZQLX` ⇄ `HYSZQLX`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.60 vs H-有效价 $2.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIb8oTQ8oU0SoY-tB` | `-P7oIbAG0pC_C1Z14lAm` |
| sku | `HYSZQLX` | `H-HYSZQLX` |
| name | 海洋手作球 澜星 | H海洋手作球 澜星 |
| catalogCost | $2.60 | $2.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 223. `H-PTZJD` ⇄ `PTZJD`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.60 vs H-有效价 $2.60，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIbAhd-d5wxbs3Jc0` | `-P7oIbAUKhZf2ti61pHO` |
| sku | `PTZJD` | `H-PTZJD` |
| name | 葡萄汁 JUDY | H葡萄汁 JUDY |
| catalogCost | $2.60 | $2.60 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 224. `H-KTTGTJFJD` ⇄ `KTTGTJFJD`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $2.50 vs H-有效价 $2.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIbBAheB_gn-LXE6c` | `-P7oIbBPNrlaG74qBDMF` |
| sku | `KTTGTJFJD` | `H-KTTGTJFJD` |
| name | KT头高透金粉 JUDY | HKT头高透金粉 JUDY |
| catalogCost | $2.50 | $2.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

### 225. `H-MHTDBEJD` ⇄ `MHTDBEJD`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $11.50 vs H-有效价 $11.50，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIbBtDqbZa65x1QSn` | `-P7oIbC7VdV1S3igMkD9` |
| sku | `MHTDBEJD` | `H-MHTDBEJD` |
| name | 慢回弹大白鹅 JUDY | H慢回弹大白鹅 JUDY |
| catalogCost | $11.50 | $11.50 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 4 / per_piece | 4 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 226. `H-FSLLMNTXLDGZ` ⇄ `FSLLMNTXLDGZ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $4.20 vs H-有效价 $4.20，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（6/6张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIbCq1FI-T0VfGNn5` | `-P7oIbCb11etd1JEJNao` |
| sku | `FSLLMNTXLDGZ` | `H-FSLLMNTXLDGZ` |
| name | 凡士林猎魔女团系列大公仔 波比张 | H凡士林猎魔女团系列大公仔 波比张 |
| catalogCost | $4.20 | $4.20 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 6 张 | 6 张 |

### 227. `H-FSLNMQBBZ` ⇄ `FSLNMQBBZ`（SKU 去 H- 前缀精确一致）

- **价差与规格分析**：价格相同（主品有效价 $7.70 vs H-有效价 $7.70，差额 +$0.00 (0.0%)）
- **图片关系**：完全重复（7/7张一致）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIbDZEeVnzsivzCv5` | `-P7oIbDI6M92QebCYJsV` |
| sku | `FSLNMQBBZ` | `H-FSLNMQBBZ` |
| name | 凡士林女米奇 波比张 | H凡士林女米奇 波比张 |
| catalogCost | $7.70 | $7.70 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 6 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 7 张 | 7 张 |

## 三、`H-` 高相似度模糊配对明细（共 2 组）

### 1. `H-DGSX` ⇄ `JMDGSX`（去前缀品名包含匹配）

- **价差与规格分析**：⚠️ 价格倒挂（带H-反而更贵） | ⚠️ 箱规 boxQty 不一致 (6 vs 12)（主品有效价 $1.00 vs H-有效价 $4.10，差额 -$3.10 (-310.0%)）
- **图片关系**：完全互补（0 重叠：H- 7张 vs 主 5张）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIZjsBkWHUek6iU0j` | `-P7oI_BUU4eMbz9H4ZyS` |
| sku | `JMDGSX` | `H-DGSX` |
| name | 积木蛋糕顺希 | H-蛋糕顺希 |
| catalogCost | $1.00 | $4.10 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 6 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 5 张 | 7 张 |

### 2. `H-JYBS1XZ` ⇄ `JYBS`（去前缀品名包含匹配）

- **价差与规格分析**：价格相同（主品有效价 $1.30 vs H-有效价 $1.30，差额 +$0.00 (0.0%)）
- **图片关系**：完全互补（0 重叠：H- 3张 vs 主 8张）

| 对比项 | 不带 H-（主商品） | 带 H- 商品 |
| --- | --- | --- |
| id | `-P7oIaSd1opOitu0ihsL` | `-P7oIb6ivcllCKxPpYBx` |
| sku | `JYBS` | `H-JYBS1XZ` |
| name | 金鱼冰沙 | H金鱼冰沙1 巷子 |
| catalogCost | $1.30 | $1.30 |
| airCost / seaCost | -- / -- | -- / -- |
| boxQty / pricingMode | 12 / per_piece | 12 / per_piece |
| 现有库存 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 待入库 (空/海) | 空 0 / 海 0 | 空 0 / 海 0 |
| 图片数量 | 8 张 | 3 张 |

## 四、孤立的 `H-` 商品清单（共 63 件，库内未找到对应不带 `H-` 版本）

| # | id | sku | name | catalogCost | airCost/seaCost | boxQty/mode | 库存(空/海) | 待入库(空/海) | 图片数 |
| ---: | --- | --- | --- | ---: | --- | --- | --- | --- | ---: |
| 1 | `-P7oIZ7g5ugUt1RaBZtZ` | `H-ZGQFSL` | H珠光球凡士林 | $1.10 | --/-- | 12/per_piece | 0/0 | 0/0 | 6 |
| 2 | `-P7oIZBoVDjB43KHU-lu` | `H-HZSDMH` | H混装圣诞盲盒 | $4.70 | --/-- | 1/per_piece | 0/0 | 0/0 | 4 |
| 3 | `-P7oIZU9fXvgLkuGSfZh` | `H-QL25` | 转脸人偶钥匙扣QL25 | $1.00 | --/-- | 12/per_piece | 0/0 | 0/0 | 2 |
| 4 | `-P7oIZV8_vGZJYIqf5dR` | `H-QL22` | 苹果碎钻钥匙扣QL22 | $0.90 | --/-- | 12/per_piece | 0/0 | 0/0 | 1 |
| 5 | `-P7oIZVN_68lAKunIf5J` | `H-QL23` | 米奇碎钻钥匙扣QL23 | $0.90 | --/-- | 12/per_piece | 0/0 | 0/0 | 1 |
| 6 | `-P7oIZVYDrvChFoTvnm6` | `H-QL17` | 头盔钥匙扣QL17 | $0.70 | --/-- | 12/per_piece | 0/0 | 0/0 | 1 |
| 7 | `-P7oIZVmjnbaqIE42XEZ` | `H-QL18` | 零食钥匙扣QL18 | $1.00 | --/-- | 15/per_piece | 0/0 | 0/0 | 3 |
| 8 | `-P7oIZWEb42tOCEfOe6f` | `H-QL19` | 钥匙扣QL19 | $0.50 | --/-- | 12/per_piece | 0/0 | 0/0 | 6 |
| 9 | `-P7oIZWlt6RrwkUFpV__` | `H-QL20` | 爆炸头娃娃钥匙扣QL20 | $0.80 | --/-- | 12/per_piece | 0/0 | 0/0 | 1 |
| 10 | `-P7oIZWyhVvQH28R9Xlt` | `H-QL21` | 甲虫碎钻钥匙扣QL21 | $1.00 | --/-- | 12/per_piece | 0/0 | 0/0 | 6 |
| 11 | `-P7oIZX8uk8xzxF9wGVu` | `H-JMGEFQXZ` | H-积木高尔夫球巷子 | $0.90 | --/-- | 12/per_piece | 0/0 | 0/0 | 4 |
| 12 | `-P7oIZXarW09YMtN83Hi` | `H-JMDGXZ` | H-积木蛋糕巷子 | $1.40 | --/-- | 12/per_piece | 0/0 | 0/0 | 8 |
| 13 | `-P7oIZXnnQY3rmmeyGzw` | `H-CDHYTXZ` | H-彩带黄油条巷子 | $1.60 | --/-- | 12/per_piece | 0/0 | 0/0 | 4 |
| 14 | `-P7oIZblDg-QwRz5VsiZ` | `H-JMXLFKSX` | H-积木笑脸方块顺希 | $1.20 | --/-- | 12/per_piece | 0/0 | 0/0 | 6 |
| 15 | `-P7oIZciloI8L0B6ts8N` | `H-WDSJSX` | H-我的世界巷子 | $3.50 | --/-- | 6/per_piece | 0/0 | 0/0 | 4 |
| 16 | `-P7oIZcyalYFdtGs5Pkx` | `H-QKLKLL` | H-巧克力宽丽丽 | $1.10 | --/-- | 12/per_piece | 0/0 | 0/0 | 8 |
| 17 | `-P7oIZd979jfkVw4-2W5` | `H-QKLCLL` | H-巧克力长丽丽 | $1.20 | --/-- | 12/per_piece | 0/0 | 0/0 | 8 |
| 18 | `-P7oIZdKCV134k66PkcW` | `H-QL13` | 带灯按压球QL13 | $0.80 | --/-- | 12/per_piece | 0/0 | 0/0 | 4 |
| 19 | `-P7oIZdqNmyVl-7tC8UM` | `H-QL14` | 按压球QL14 | $0.80 | --/-- | 12/per_piece | 0/0 | 0/0 | 3 |
| 20 | `-P7oIZfcyweH5qIxIiAE` | `H-QL12` | 按压球QL12 | $0.80 | --/-- | 12/per_piece | 0/0 | 0/0 | 4 |
| 21 | `-P7oIZfuI6gCZh3eXarO` | `H-QL06` | 钥匙扣QL06 | $1.00 | --/-- | 12/per_piece | 0/0 | 0/0 | 2 |
| 22 | `-P7oIZguA1RSLY9pnY1s` | `H-QL07` | 钥匙扣QL07 | $0.70 | --/-- | 12/per_piece | 0/0 | 0/0 | 6 |
| 23 | `-P7oIZhA0DF6PQqkCXlc` | `H-QL15` | 带灯按压球QL15 | $0.80 | --/-- | 12/per_piece | 0/0 | 0/0 | 3 |
| 24 | `-P7oIZheoNbgH3Q3Noaa` | `H-QL09` | 带灯按压球QL09 | $0.80 | --/-- | 12/per_piece | 0/0 | 0/0 | 3 |
| 25 | `-P7oIZhr0hQpEEFHuO5s` | `H-GEFQ` | H-高尔夫球 | $0.90 | --/-- | 12/per_piece | 0/0 | 0/0 | 7 |
| 26 | `-P7oIZiPP2NEz4jyVopb` | `H-JMHZ` | H-积木混装 | $3.40 | --/-- | 6/per_piece | 0/0 | 0/0 | 8 |
| 27 | `-P7oIZj9gpAJktxSSixm` | `H-SZYB` | H-手指豫滨 | $3.20 | --/-- | 1/per_piece | 0/0 | 0/0 | 7 |
| 28 | `-P7oIZjL9Qw6R5Zz0Sus` | `H-HTYB` | H-河豚豫滨 | $4.20 | --/-- | 6/per_piece | 0/0 | 0/0 | 4 |
| 29 | `-P7oIZsE4h5pgUYeqg-M` | `H-DP-012` | H-黄油条 | $2.20 | --/-- | 12/per_piece | 0/0 | 0/0 | 7 |
| 30 | `-P7oI_4S7uK5q79cTDah` | `H-JQLXCSX` | H-冰淇淋小丑顺希 | $2.00 | --/-- | 8/per_piece | 0/0 | 0/0 | 4 |
| 31 | `-P7oI_9BPsrIfHhKHld7` | `H-JMXMANNIE` | H-积木熊猫annie | $1.40 | --/-- | 12/per_piece | 0/0 | 0/0 | 5 |
| 32 | `-P7oI_A6lXRBFsMU__QN` | `H-JMDFXZ` | H-积木豆腐巷子 | $1.50 | --/-- | 12/per_piece | 0/0 | 0/0 | 6 |
| 33 | `-P7oI_AMftvojPTNswXP` | `H-JMQKLANNIE` | H-积木巧克力派annie | $1.10 | --/-- | 12/per_piece | 0/0 | 0/0 | 3 |
| 34 | `-P7oI_AouPzUDjEr12h4` | `H-JMXMXZ` | H-积木熊猫巷子 | $1.40 | --/-- | 12/per_piece | 0/0 | 0/0 | 5 |
| 35 | `-P7oI_B0OnuduBJMlsoO` | `H-JMDFANNIE` | H-积木豆腐annie | $1.50 | --/-- | 12/per_piece | 0/0 | 0/0 | 7 |
| 36 | `-P7oI_BgePy7PlNiI4ER` | `H-LWMHTSX` | H-礼物慢回弹顺希 | $4.10 | --/-- | 6/per_piece | 0/0 | 0/0 | 4 |
| 37 | `-P7oI_DfslCZ6i5w2ymE` | `H-TDBQXZ` | H-土豆表情巷子 | $1.40 | --/-- | 12/per_piece | 0/0 | 0/0 | 4 |
| 38 | `-P7oI_E_xlgv_hLknKb2` | `H-JMBQLXZ` | H-积木冰淇淋巷子 | $1.40 | --/-- | 16/per_piece | 0/0 | 0/0 | 4 |
| 39 | `-P7oI_Lp-vDQrRwha-fl` | `H-QH468719` | H-QH468719 | $5.90 | --/-- | 1/per_piece | 0/0 | 0/0 | 6 |
| 40 | `-P7oI_MkheHUvhNfMWpN` | `H-WJ-001` | H-WJ-001 | $0.80 | --/-- | 12/per_piece | 0/0 | 0/0 | 8 |
| 41 | `-P7oI_N09JIRjJU7wlHR` | `H-WJ-342` | H-WJ-342 | $7.60 | --/-- | 1/per_piece | 0/0 | 0/0 | 8 |
| 42 | `-P7oI_NCLeuVPLZjDjLC` | `H-WJ-331` | H-WJ-331 | $6.20 | --/-- | 1/per_piece | 0/0 | 0/0 | 6 |
| 43 | `-P7oI_NSw_UcgOPQug5w` | `H-WJ-344` | H-WJ-344 | $5.00 | --/-- | 1/per_piece | 0/0 | 0/0 | 3 |
| 44 | `-P7oI_Nx4uYXi7M9PUD8` | `H-WJ-333` | H-WJ-333 | $5.30 | --/-- | 1/per_piece | 0/0 | 0/0 | 7 |
| 45 | `-P7oI_OVg2AU5U_vqCNB` | `H-WJ-340` | H-WJ-340 | $1.30 | --/-- | 1/per_piece | 0/0 | 0/0 | 6 |
| 46 | `-P7oI_Oi2ZSvfxzdQesj` | `H-WJ-339` | H-WJ-339 | $8.30 | --/-- | 1/per_piece | 0/0 | 0/0 | 7 |
| 47 | `-P7oI_PCTyMaU6ce8HFi` | `H-WJ-346` | H-WJ-346 | $10.00 | --/-- | 1/per_piece | 0/0 | 0/0 | 7 |
| 48 | `-P7oI_PQmASq_LX4YP_6` | `H-WJ-335` | H-WJ-335 | $1.10 | --/-- | 1/per_piece | 0/0 | 0/0 | 4 |
| 49 | `-P7oI_PvxpxCbR5t2yrQ` | `H-WJ-338` | H-WJ-338 | $0.70 | --/-- | 12/per_piece | 0/0 | 0/0 | 4 |
| 50 | `-P7oI_Q8WuvQ7CKxBEsB` | `H-WJ-337` | H-WJ-337 | $7.50 | --/-- | 1/per_piece | 0/0 | 0/0 | 7 |
| 51 | `-P7oI_R50gqOW2BkgGJr` | `H-QH468720` | H-QH468720 | $5.90 | --/-- | 1/per_piece | 0/0 | 0/0 | 6 |
| 52 | `-P7oI_RM0hy7IOKONC6W` | `H-QH468722` | H-QH468722 | $9.50 | --/-- | 1/per_piece | 0/0 | 0/0 | 6 |
| 53 | `-P7oI_VZFsyjSS1Ihor4` | `H-CPFZJJ` | H-脆皮肥皂jj | $0.70 | --/-- | 12/per_piece | 0/0 | 0/0 | 6 |
| 54 | `-P7oI_nwKqh0PC9MYu_-` | `H-GSYQBBTSX` | 搞怪眼球棒棒糖 | $3.30 | --/-- | 6/per_piece | 0/0 | 0/0 | 3 |
| 55 | `-P7oI_ovpJlsDL5S3zEA` | `H-DEFSWXRSX` | 单耳粉色外星人 | $4.20 | --/-- | 6/per_piece | 0/0 | 0/0 | 7 |
| 56 | `-P7oIa-_7XI0etMlcduf` | `H-LSDCH1688` | H-零食袋彩盒1688 | $1.20 | --/-- | 12/per_piece | 0/0 | 0/0 | 7 |
| 57 | `-P7oIa6L11n-Tl84tBY-` | `H-ZZXJJL` | H卡通动物 金静浪 | $0.70 | --/-- | 15/per_piece | 0/0 | 0/0 | 7 |
| 58 | `-P7oIa7IlmPEI6fqcAmP` | `H-KTDWGJJL` | H卡通动物狗 金静浪 | $0.70 | --/-- | 15/per_piece | 0/0 | 0/0 | 5 |
| 59 | `-P7oIa9jFC3jQTOClzPz` | `H-LTJMLS` | H轮胎积木 | $1.20 | --/-- | 12/per_piece | 0/0 | 0/0 | 5 |
| 60 | `-P7oIaSQmkC7UY_L_QVd` | `H-MFXCYB` | 面粉小丑豫滨 | $3.90 | --/-- | 6/per_piece | 0/0 | 0/0 | 7 |
| 61 | `-P7oIabxrVsxI80Oq7aS` | `H-KLMDSMHCS` | H库洛米倒数盲盒 从商 | $8.50 | --/-- | 1/per_piece | 0/0 | 0/0 | 6 |
| 62 | `-P7oIachHDmJVMBHpKfs` | `H-SDZDSMHCS` | H史迪仔倒数盲盒 从商 | $8.50 | --/-- | 1/per_piece | 0/0 | 0/0 | 1 |
| 63 | `-P7oIbQb51TrCg2xldhz` | `H- QRJKTML` | H情人节H T猫 乐靖 | $9.10 | --/-- | 4/per_piece | 0/0 | 0/0 | 7 |

## 五、全库其他疑似重复排查

### 5.1 图片 SHA-256 哈希 / URL 完全重复组（共 207 组）

1. `hash:9394d479389501fedbb8fee5` → `H-JMAXMSX` H-积木爱心猫顺希 (cat:$1.40, box:12, 图:14) ⇄ `JMAXMSX` 积木爱心猫顺希 (cat:$1.40, box:12, 图:14)
2. `hash:8e149c2e9c792a141c783f81` → `BKMJM` 宝可梦积木 (cat:$1.20, box:12, 图:8) ⇄ `H-BKMJM` H宝可梦积木 (cat:$1.20, box:12, 图:8)
3. `hash:b4401353eea1e0048d7a871a` → `NYJJMSX` 奶油卷积木 (cat:$1.20, box:12, 图:8) ⇄ `H-NYJJMSX` H-奶油卷积木 (cat:$1.20, box:12, 图:8)
4. `hash:04eda0d5567bebc45586d187` → `H-JMDJSJJ` H-积木独角兽jj (cat:$1.40, box:12, 图:3) ⇄ `JMDJSJJ` 积木独角兽jj (cat:$1.40, box:12, 图:3)
5. `hash:36681ef3bcc609b7a4a00abb` → `H-DJSDMH` H滴胶圣诞盲盒 (cat:$4.20, box:1, 图:6) ⇄ `DJSDMH` 滴胶圣诞盲盒 (cat:$4.20, box:1, 图:6)
6. `hash:136abc9ed4f9420b5654b5f1` → `H-BSXZ` H冰沙香皂 (cat:$1.70, box:12, 图:6) ⇄ `BSXZ` 冰沙香皂 (cat:$1.70, box:12, 图:6)
7. `hash:501aad0828e3a43f3d331011` → `JMSCSJT` 积木蔬菜四件套 (cat:$4.50, box:1, 图:6) ⇄ `H-JMSCSJT` H积木蔬菜四件套 (cat:$4.50, box:1, 图:6)
8. `hash:b92da50c30c83f86f70f64ba` → `YLBS` 月亮冰沙 (cat:$1.50, box:12, 图:6) ⇄ `H-YLBS` H月亮冰沙 (cat:$1.30, box:12, 图:6)
9. `hash:5e5204806eb187ba05f455f5` → `FHJBZJFGJSQ` 复活节包子(金粉果胶） 帅奇 (cat:$4.00, box:12, 图:12) ⇄ `H-FHJBZJFGJSQ` H复活节包子(金粉果胶） 帅奇 (cat:$4.00, box:12, 图:12)
10. `hash:fee7c338055f2f89c4142108` → `MHTDBEJD` 慢回弹大白鹅 JUDY (cat:$11.50, box:4, 图:6) ⇄ `H-MHTDBEJD` H慢回弹大白鹅 JUDY (cat:$11.50, box:4, 图:6)
11. `hash:b62b48d29c4d17fe7b1ff1ff` → `CPZSNG` 脆皮芝士年糕 JUDY (cat:$2.30, box:12, 图:7) ⇄ `H-CPZSNG` H脆皮芝士年糕 JUDY (cat:$2.30, box:12, 图:7)
12. `hash:892f9852d4da20436c04d57f` → `H-MQBQJMFK` H-萌趣表情积木方块 (cat:$1.40, box:12, 图:7) ⇄ `MQBQJMFK` 萌趣表情积木方块 (cat:$1.40, box:12, 图:7)
13. `hash:d20e034de51fd38c8d9384ef` → `H-CWJMLXM` H刺猬积木 连学明 (cat:$2.70, box:12, 图:10) ⇄ `CWJMLXM` 刺猬积木 连学明 (cat:$2.70, box:12, 图:10)
14. `hash:84c854681f7ec7380bebc32d` → `H-HYFK` H海洋方块 金华捏捏 (cat:$2.80, box:12, 图:13) ⇄ `HYFK` 海洋方块 金华捏捏 (cat:$2.80, box:12, 图:13)
15. `hash:0934a6baa5de0864a98fb912` → `H-FSLYQMWSX` H凡士林圆球漫威 顺希 (cat:$2.10, box:12, 图:6) ⇄ `FSLYQMWSX` 凡士林圆球漫威 顺希 (cat:$2.10, box:12, 图:6)
16. `hash:3e67da5a133c034feb25621b` → `CPKSQKL` 脆皮咖色巧克力 (cat:$0.70, box:12, 图:5) ⇄ `H-CPKSQKL` H脆皮咖色巧克力 (cat:$0.70, box:12, 图:5)
17. `hash:a436d111fd0646a5c9a58d17` → `H-DP-011` H-麦芽糖25CM长 (cat:$1.60, box:12, 图:14) ⇄ `DP-011` 麦芽糖25CM长 (cat:$1.60, box:12, 图:14)
18. `hash:5e42e473a489c29a5c061e0d` → `JMXLPP` 积木小鹿 萍萍 (cat:$1.30, box:12, 图:4) ⇄ `H-JMXLPP` H积木小鹿 萍萍 (cat:$1.30, box:12, 图:4)
19. `hash:6baa7a312bf5a4ed3c0f48ba` → `H-MGRJM` H木棍人积木 (cat:$1.20, box:12, 图:11) ⇄ `MGRJM` 木棍人积木 (cat:$1.20, box:12, 图:11)
20. `hash:2398824aa97c8b30d4895398` → `H-FSLNL5EVA` H-5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16) ⇄ `FSLNL5EVA` 5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16) ⇄ `H-D-006EVA` H-5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16) ⇄ `D-006EVA` 5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16)
21. `hash:9f99a501719b9d8fa9641874` → `H-FSLNL7EVA` H-7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16) ⇄ `FSLNL7EVA` 7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16) ⇄ `H-D-005EVA` H-7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16) ⇄ `D-005EVA` 7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16)
22. `hash:820eb61798dd06a073df3ad8` → `H-QQBGYZYJH` H-曲奇饼干椰子油金华 (cat:$1.80, box:12, 图:10) ⇄ `QQBGYZYJH` 曲奇饼干椰子油金华 (cat:$1.80, box:12, 图:10)
23. `hash:5d12a9da117c1eea89a99bb5` → `CPYM` 脆皮玉米 (cat:$0.70, box:12, 图:3) ⇄ `H-CPYM` H脆皮玉米 (cat:$0.70, box:12, 图:3)
24. `hash:48d0e3c925002db09c556f42` → `H-CPTTQ` H脆皮甜甜圈 (cat:$0.60, box:12, 图:12) ⇄ `CPTTQ` 脆皮甜甜圈 (cat:$0.60, box:12, 图:12)
25. `hash:a83a7fc8b91043bdf735a353` → `H-14JPSX` H-14键不带灯顺希 (cat:$1.70, box:1, 图:12) ⇄ `14JPSX` 14键不带灯顺希 (cat:$1.40, box:1, 图:12)
26. `hash:5693fa33ea62963ed7b17d15` → `HNJM1688` 黄牛积木 1688 (cat:$1.20, box:1, 图:6) ⇄ `H-HNJM1688` H-黄牛积木 1688 (cat:$1.20, box:1, 图:6)
27. `hash:f07e155f2b0e9e1b1684ae8c` → `H-JMBCYB` H-积木包菜豫滨 (cat:$1.40, box:12, 图:12) ⇄ `JMBCYB` 积木包菜豫滨 (cat:$1.40, box:12, 图:12)
28. `hash:3f099836adc5cf5f1c6bdeff` → `H-JMXNSX` H-积木小脑sx (cat:$1.40, box:12, 图:5) ⇄ `JMXNSX` 积木小脑sx (cat:$1.40, box:12, 图:5)
29. `hash:0b5501b0a76904248840a369` → `H-JMALAJXBG` H积木奥利奥夹心饼干 (cat:$1.00, box:12, 图:14) ⇄ `JMALAJXBG` 积木奥利奥夹心饼干 (cat:$1.00, box:12, 图:14)
30. `hash:953fd6f35e6eaccdbca8a241` → `H-FSLCD` H凡士林彩带 (cat:$1.90, box:12, 图:12) ⇄ `FSLCD` 凡士林彩带 (cat:$1.90, box:12, 图:12)
31. `hash:90128e6f61c9d5f6ed73c08f` → `H-DHSDZ` H大号史迪仔 阿成工厂 (cat:$5.30, box:4, 图:7) ⇄ `DHSDZ` 大号史迪仔 阿成工厂 (cat:$5.30, box:4, 图:7)
32. `hash:9f824115f0b5dc67eb22636f` → `KTTGTJFJD` KT头高透金粉 JUDY (cat:$2.50, box:12, 图:7) ⇄ `H-KTTGTJFJD` HKT头高透金粉 JUDY (cat:$2.50, box:12, 图:7)
33. `hash:585f96552c57aacaeed23cda` → `H-CPBL` H脆皮菠萝 (cat:$0.70, box:12, 图:12) ⇄ `CPBL` 脆皮菠萝 (cat:$0.70, box:12, 图:12)
34. `hash:05b75b2c9ad90e018ba8d1f6` → `H-14JPDDSX` H-14键带灯顺希 (cat:$2.90, box:1, 图:11) ⇄ `14JPDDSX` 14键带灯顺希 (cat:$2.90, box:1, 图:11)
35. `hash:e88ac14e756c58cc4a9a6c0e` → `SDJXQJFSX` 圣诞惊喜全家福 顺希 (cat:$6.60, box:1, 图:8) ⇄ `H-SDJXQJFSX` H圣诞惊喜全家福 顺希 (cat:$6.60, box:1, 图:8)
36. `hash:298a7d3b2332a007bed8c980` → `H-KDMHYT` H凯蒂猫黄油条 (cat:$2.30, box:6, 图:5) ⇄ `KDMHYT` 凯蒂猫黄油条 (cat:$2.30, box:6, 图:5)
37. `hash:135d2ac9c19057004c286ca6` → `HDFK` 蝴蝶方块 金华捏捏 (cat:$2.80, box:12, 图:3) ⇄ `H-HDFK` H蝴蝶方块 金华捏捏 (cat:$2.80, box:12, 图:3)
38. `hash:a76b96a6fc0e3f95f1d38807` → `HFHY 1688` 黑粉黄油 1688 (cat:$1.90, box:12, 图:10) ⇄ `H-HFHY 1688` H-黑粉黄油 1688 (cat:$1.90, box:12, 图:10)
39. `hash:94fa1a605717509a8e5a5e7f` → `H-JMMYB` H-积木猫豫滨 (cat:$1.40, box:12, 图:5) ⇄ `JMMYB` 积木猫豫滨 (cat:$1.40, box:12, 图:5)
40. `hash:814f7ea7dfc53e27a91efd68` → `H-FSLBZ` H凡士林包子 (cat:$1.90, box:12, 图:13) ⇄ `FSLBZ` 凡士林包子 (cat:$1.90, box:12, 图:13) ⇄ `DP-001` 凡士林包子 (cat:$1.70, box:12, 图:13) ⇄ `H-DP-001` H-凡士林包子 (cat:$1.60, box:12, 图:13)
41. `hash:c7de96276c9b29a33ab03315` → `H-BSYM` H冰沙玉米 (cat:$1.40, box:12, 图:6) ⇄ `BSYM` 冰沙玉米 (cat:$1.40, box:12, 图:6)
42. `hash:773cb0b84398e49e07cd49ea` → `67FSL` 67凡士林 (cat:$0.80, box:12, 图:13) ⇄ `H-67FSL` H67凡士林 (cat:$0.80, box:12, 图:13)
43. `hash:847325e105a14788978eef1c` → `H-CPMZ` H脆皮猫爪 (cat:$0.60, box:12, 图:7) ⇄ `CPMZ` 脆皮猫爪 (cat:$0.60, box:12, 图:7)
44. `hash:8e703e5bd2fb64634267487c` → `H-CPJT` H脆皮鸡腿 (cat:$0.70, box:12, 图:9) ⇄ `CPJT` 脆皮鸡腿 (cat:$0.70, box:12, 图:9)
45. `hash:bac5429faeb63a5d42eb24d6` → `H-DHAXMHTSQ` H大号爱心(慢回弹) 帅奇 (cat:$14.50, box:1, 图:6) ⇄ `DHAXMHTSQ` 大号爱心(慢回弹) 帅奇 (cat:$14.50, box:1, 图:6)
46. `hash:6f7dfd51b9d8f037106aaeff` → `JMYD` 积木云朵 (cat:$1.40, box:12, 图:3) ⇄ `H-JMYD` H-积木云朵 (cat:$1.40, box:12, 图:3)
47. `hash:1607e2acbd68f60d28a0dacc` → `H-MFSLO7788` H-面粉三丽鸥7788 (cat:$2.40, box:6, 图:12) ⇄ `MFSLO7788` 面粉三丽鸥7788 (cat:$2.20, box:6, 图:12)
48. `hash:c732c755983874c2ef201d91` → `PKQYQFSL` 皮卡丘圆球凡士林 (cat:$1.40, box:12, 图:4) ⇄ `H-PKQYQFSL` H-皮卡丘圆球凡士林 (cat:$1.40, box:12, 图:4)
49. `hash:f68b94de671d6f6f0498d729` → `FSLSPSX` 凡士林薯片 顺希 (cat:$3.90, box:12, 图:6) ⇄ `H-FSLSPSX` H凡士林薯片 顺希 (cat:$3.90, box:12, 图:6)
50. `hash:d2d343b4506b5737eab5d71c` → `H-FSLYGYZ` H凡士林夜光鸭子 (cat:$1.80, box:12, 图:6) ⇄ `FSLYGYZ` 凡士林夜光鸭子 (cat:$1.80, box:12, 图:6)
51. `hash:ab26bb1d2dea548c560e35b1` → `H-JMAGJJ` H-积木矮瓜jj (cat:$1.20, box:12, 图:7) ⇄ `JMAGJJ` 积木矮瓜jj (cat:$1.20, box:12, 图:7)
52. `hash:7f30b7b14fe40474efa08e3c` → `H-JMMCDWBZSX` H-积木萌宠动物包子顺希 (cat:$1.80, box:12, 图:7) ⇄ `JMMCDWBZSX` 积木萌宠动物包子顺希 (cat:$1.80, box:12, 图:7)
53. `hash:e82bbc2d94163e586b60bcd9` → `H-KTYYG` H-KT摇摇罐 (cat:$1.70, box:8, 图:4) ⇄ `KTYYG` KT摇摇罐 (cat:$1.70, box:8, 图:4)
54. `hash:0f25b0a91e252d702867f5eb` → `H-CPYD` H脆皮云朵 (cat:$0.60, box:12, 图:13) ⇄ `CPYD` 脆皮云朵 (cat:$0.60, box:12, 图:13)
55. `hash:6450427b811e04e6ac0eb68e` → `JMRY` 积木蝾螈 阿成工厂 (cat:$1.20, box:12, 图:5) ⇄ `H-JMRY` H积木蝾螈 阿成工厂 (cat:$1.20, box:12, 图:5)
56. `hash:5b20b5d6389ccf7ded878c29` → `BQGTXZLL` 表情高透香皂 丽丽 (cat:$2.50, box:12, 图:13) ⇄ `H-BQGTXZLL` H表情高透香皂 丽丽 (cat:$2.50, box:12, 图:13)
57. `hash:1678357d34ff88a23ad807b1` → `FSLYGMG` 凡士林牙膏玫瑰 JUDY (cat:$3.00, box:12, 图:6) ⇄ `H-FSLYGMG` H凡士林牙膏玫瑰 JUDY (cat:$3.00, box:12, 图:6)
58. `hash:501244efa232d393ad424427` → `H-BLHZYB` H-菠萝混装豫滨 (cat:$2.30, box:20, 图:3) ⇄ `BLHZYB` 菠萝混装豫滨 (cat:$2.30, box:20, 图:3)
59. `hash:b678d450c8e6a06469831989` → `H-JMLFYGGSX` H-积木蓝粉玉桂狗顺希 (cat:$1.80, box:12, 图:8) ⇄ `JMLFYGGSX` 积木蓝粉玉桂狗顺希 (cat:$1.80, box:12, 图:8)
60. `hash:c3de978bc50c06ed301451b3` → `JMXZ` 积木小猪 (cat:$1.20, box:12, 图:5) ⇄ `H-JMXZ` H积木小猪 (cat:$1.20, box:12, 图:5)
61. `hash:b85f3df256e1e292c43a7511` → `H-MYTSDZSX` H-麦芽糖史迪仔顺希 (cat:$1.10, box:12, 图:2) ⇄ `MYTSDZSX` 麦芽糖史迪仔顺希 (cat:$1.10, box:12, 图:2)
62. `hash:63ae2d37c7355301cb4ad1db` → `H-26JPZDDSX` H-26键带震动灯顺希 (cat:$1.90, box:1, 图:12) ⇄ `26JPZDDSX` 26键带震动灯顺希 (cat:$1.90, box:1, 图:12)
63. `hash:ff042cbacd92074635b83c4d` → `H-JMKT7788` H-积木kt7788 (cat:$1.40, box:12, 图:7) ⇄ `JMKT7788` 积木kt7788 (cat:$1.40, box:12, 图:7)
64. `hash:44912fdca7b1dade384e2299` → `H-QQBGJMJH` H-曲奇饼干积木金华 (cat:$1.50, box:12, 图:7) ⇄ `QQBGJMJH` 曲奇饼干积木金华 (cat:$1.50, box:12, 图:7)
65. `hash:7cf7dde2f22cc883c3e56caf` → `H-SLMCPSZQ` H史莱姆脆皮手作球 JUDY (cat:$2.20, box:12, 图:6) ⇄ `SLMCPSZQ` 史莱姆脆皮手作球 JUDY (cat:$2.20, box:12, 图:6)
66. `hash:b057e04f1285f237fe9c466a` → `DP-009` 14cm黄油棒 (cat:$1.90, box:12, 图:7) ⇄ `H-DP-009` H-14cm黄油棒 (cat:$1.90, box:12, 图:7)
67. `hash:fd53c297c09b90d039536221` → `NTCPHZ` 粘土脆皮混装 JUDY (cat:$1.30, box:18, 图:8) ⇄ `H-NTCPHZ` H粘土脆皮混装 JUDY (cat:$1.30, box:18, 图:8)
68. `hash:1e699e41576ec9674e655739` → `H-CPAJ` H脆皮按键 (cat:$0.60, box:12, 图:14) ⇄ `CPAJ` 脆皮按键 (cat:$0.70, box:12, 图:14)
69. `hash:b5dc02fa6d270855e38662ca` → `H-JMMZ7788` H-积木猫抓7788 (cat:$1.20, box:12, 图:10) ⇄ `JMMZ7788` 积木猫抓7788 (cat:$1.20, box:12, 图:10)
70. `hash:a68b3e9c8220071b4765e135` → `H-FSLLMNTXLDGZ` H凡士林猎魔女团系列大公仔 波比张 (cat:$4.20, box:12, 图:6) ⇄ `FSLLMNTXLDGZ` 凡士林猎魔女团系列大公仔 波比张 (cat:$4.20, box:12, 图:6)
71. `hash:264bfc20675d084680073460` → `DP-003` 12cm积木云朵 (cat:$3.40, box:6, 图:9) ⇄ `H-DP-003` H-12cm积木云朵 (cat:$3.40, box:6, 图:9)
72. `hash:9556acc2577e2aa9a1751bae` → `XGBSJX` 西瓜冰沙见新 (cat:$1.30, box:12, 图:8) ⇄ `H-XGBSJX` H-西瓜冰沙见新 (cat:$1.30, box:12, 图:8)
73. `hash:ed48072f282d7899b37889f9` → `XQBSX` 小铅笔顺希 (cat:$1.30, box:12, 图:7) ⇄ `H-XQBSX` H-小铅笔顺希 (cat:$1.30, box:12, 图:7)
74. `hash:11b86737c18039b630bfa319` → `H-JMBBZSX` H-积木趴趴猪 (cat:$1.20, box:12, 图:10) ⇄ `JMBBZSX` 积木趴趴猪 (cat:$1.20, box:12, 图:10)
75. `hash:5aab49b5d1593882f38daa0d` → `H-BLBJMYB` H-菠萝包积木豫滨 (cat:$1.40, box:12, 图:8) ⇄ `BLBJMYB` 菠萝包积木豫滨 (cat:$1.40, box:12, 图:8)
76. `hash:25f9bdffe0f17a7079e5cefc` → `JMBL` 积木菠萝 (cat:$1.20, box:12, 图:8) ⇄ `H-JMBL` H积木菠萝 (cat:$1.20, box:12, 图:8)
77. `hash:b7b4419972398d2651049e18` → `H-WDSJBZJJL` H我的世界包子 金静浪 (cat:$1.90, box:12, 图:12) ⇄ `WDSJBZJJL` 我的世界包子 金静浪 (cat:$1.90, box:12, 图:12)
78. `hash:7b2031141c293a9f340fd19c` → `H-PDJMLH` H胖丁积木 lumi harbour (cat:$1.60, box:12, 图:6) ⇄ `PDJMLH` 胖丁积木 lumi harbour (cat:$1.60, box:12, 图:6)
79. `hash:7c8fac734602047ab3acf4db` → `H-JMXDWSX` H-积木小动物顺希 (cat:$1.30, box:12, 图:14) ⇄ `JMXDWSX` 积木小动物顺希 (cat:$1.30, box:12, 图:14)
80. `hash:fcdbe61c50061e11c9f5e528` → `H-26JPSX` H-26键不带灯顺希 (cat:$1.60, box:1, 图:12) ⇄ `26JPSX` 26键不带灯顺希 (cat:$1.60, box:1, 图:12)
81. `hash:20c4de620f3984111476ebc4` → `QRJNNDDLMH2` 情人节捏捏洞洞乐盲盒2 琴 (cat:$3.30, box:1, 图:5) ⇄ `H-QRJNNDDLMH2` H情人节捏捏洞洞乐盲盒2 琴 (cat:$3.30, box:1, 图:5)
82. `hash:414e0efc693f2fd0e41c7474` → `H-KLJCJJL` H可乐积木 (cat:$1.10, box:16, 图:3) ⇄ `KLJCJJL` 可乐积木 (cat:$1.10, box:16, 图:3)
83. `hash:3298b867243a858aad90a666` → `H-SDDDLGLQXBZ` H圣诞洞洞乐格林奇小包子 (cat:$6.30, box:1, 图:11) ⇄ `SDDDLGLQXBZ` 圣诞洞洞乐格林奇小包子 (cat:$6.30, box:1, 图:11)
84. `hash:398531afb9f2832b87152190` → `H-SDLJJZJMNXZ` H-圣诞鹿角包子积木泥巷子 (cat:$1.60, box:12, 图:3) ⇄ `SDLJBZJMNXZ` 圣诞鹿角包子积木泥巷子 (cat:$1.60, box:12, 图:3)
85. `hash:cf192cc6403717fd1cfbb91b` → `JMKPBL` 积木卡皮巴拉 (cat:$2.20, box:12, 图:6) ⇄ `H-JMKPBL` H积木卡皮巴拉 (cat:$1.20, box:12, 图:6)
86. `hash:6f6b55e72b1135a1388a0b26` → `H-JMMHTSX` H-积木棉花糖顺希 (cat:$1.20, box:12, 图:5) ⇄ `JMMHTSX` 积木棉花糖顺希 (cat:$1.20, box:12, 图:5)
87. `hash:9e04b9339ed49695bc561802` → `H-FSLMGHSX` H-凡士林玫瑰花顺希 (cat:$1.40, box:12, 图:6) ⇄ `FSLMGHSX` 凡士林玫瑰花顺希 (cat:$1.40, box:12, 图:6)
88. `hash:d9bb68562623c5150eae7beb` → `JMMFBZSX` 积木面粉包子 顺希 (cat:$1.30, box:12, 图:3) ⇄ `H-JMMFBZSX` H积木面粉包子 顺希 (cat:$1.30, box:12, 图:3)
89. `hash:260fb49f5e61471118878b78` → `H-CPHD` H脆皮蝴蝶 (cat:$0.70, box:12, 图:12) ⇄ `CPHD` 脆皮蝴蝶 (cat:$0.70, box:12, 图:12)
90. `hash:9e1d8d7703430603acffc04e` → `CMGZJX` 草莓狗坐见新 (cat:$3.20, box:6, 图:6) ⇄ `H-CMGZJX` H-草莓狗坐见新 (cat:$3.20, box:6, 图:6)
91. `hash:2e9ebba4eb302883a5f2f292` → `H-PTZJD` H葡萄汁 JUDY (cat:$2.60, box:12, 图:7) ⇄ `PTZJD` 葡萄汁 JUDY (cat:$2.60, box:12, 图:7)
92. `hash:40cbf4c065b6ffc6ada2f9c9` → `H-DP-010` H-包子 (cat:$1.90, box:12, 图:12) ⇄ `DP-010` 包子 (cat:$1.90, box:12, 图:12)
93. `hash:2712fd04ecdfe85d96efb5e8` → `FSLAXCBSX` 凡士林爱心翅膀 顺希 (cat:$2.60, box:12, 图:8) ⇄ `H-FSLAXCBSX` H凡士林爱心翅膀 顺希 (cat:$1.30, box:12, 图:8)
94. `hash:60412869a7c64456b37479c5` → `MGHFSLSQ` 玫瑰花(凡士林) 帅奇 (cat:$4.50, box:12, 图:8) ⇄ `H-MGHFSLSQ` H玫瑰花(凡士林) 帅奇 (cat:$4.50, box:12, 图:8)
95. `hash:89c0cf969a587b6a7264877a` → `SDZJM` 史迪仔积木 (cat:$1.50, box:12, 图:9) ⇄ `H-SDZJM` H史迪仔积木 (cat:$1.50, box:12, 图:9)
96. `hash:ec8bf7e817263556f97208bb` → `H-CMGYB` H-草莓狗豫滨 (cat:$3.20, box:6, 图:6) ⇄ `CMGYB` 草莓狗豫滨 (cat:$3.20, box:6, 图:6)
97. `hash:82cad8ab87cec6fbb059a58a` → `H-PUDWMBJH` HPU动物面包 君辉 (cat:$0.70, box:12, 图:12) ⇄ `PUDWMBJH` PU动物面包 君辉 (cat:$1.30, box:12, 图:12)
98. `hash:9f1b6cd097cc5e1613d8a745` → `QSJYAJ` 汽水解压按键 (cat:$1.10, box:12, 图:5) ⇄ `H-QSJYAJ` H汽水解压按键 (cat:$1.10, box:12, 图:5)
99. `hash:0a83667e35ef8a90070abcbf` → `H-HDYZYSX` H-花朵椰子油金华 (cat:$1.20, box:12, 图:14) ⇄ `HDYZYSX` 花朵椰子油金华 (cat:$1.20, box:12, 图:14)
100. `hash:7fc04d46765a51c650c83e2c` → `SJNCPHBD` 水晶泥脆皮荷包蛋 红胜 (cat:$1.50, box:12, 图:13) ⇄ `H-SJNCPHBD` H水晶泥脆皮荷包蛋 红胜 (cat:$1.50, box:12, 图:13)
101. `hash:d3be46857ef19f0d1d36f28d` → `H-JMSLO7788` H-积木三丽欧7788 (cat:$3.40, box:6, 图:6) ⇄ `JMSLO7788` 积木三丽欧7788 (cat:$3.40, box:6, 图:6)
102. `hash:3b88e41466b5cb11b72048b6` → `QL-25MH` QL-25盲盒 (cat:$2.00, box:12, 图:5) ⇄ `H-QL-25MH` H-QL-25盲盒 (cat:$2.00, box:12, 图:5)
103. `hash:890d70ba71b573ec0a62ceb3` → `H-SDXCNNLLY` H圣诞小丑捏捏乐 (cat:$1.30, box:12, 图:7) ⇄ `SDXCNNLLY` 圣诞小丑捏捏乐 (cat:$1.30, box:12, 图:7)
104. `hash:b76776c54d609487e8d17ca2` → `H-JMKTMLH` H积木KT猫 lumi harbour (cat:$1.60, box:12, 图:7) ⇄ `JMKTMLH` 积木KT猫 lumi harbour (cat:$1.60, box:12, 图:7)
105. `hash:04a69bdf028fc847e68292ff` → `DHS` 蛋黄酥 JUDY (cat:$1.10, box:12, 图:6) ⇄ `H-DHS` H蛋黄酥 JUDY (cat:$1.10, box:12, 图:6)
106. `hash:7e29aa82eb5bcadb62412d8e` → `H-JMBQJZSX` H-积木表情香皂顺希 (cat:$1.20, box:12, 图:5) ⇄ `JMBQXZSX` 积木表情香皂顺希 (cat:$1.30, box:12, 图:5)
107. `hash:afd86a0b5c1821a2b41813da` → `H-BQJMFK` H-表情积木方块 (cat:$1.40, box:12, 图:12) ⇄ `BQJMFK` 表情积木方块 (cat:$1.40, box:12, 图:12)
108. `hash:b1f9cc62bdcfc03026f49a77` → `PKQJM` 皮卡丘积木 (cat:$1.40, box:12, 图:3) ⇄ `H-PKQJM` H皮卡丘积木 (cat:$1.70, box:12, 图:3)
109. `hash:ab9406c72224864d2c3ff8db` → `H-MHTNYZLL` H-慢回弹奶油猪丽丽 (cat:$2.20, box:6, 图:12) ⇄ `MHTNYZLL` 慢回弹奶油猪丽丽 (cat:$2.20, box:6, 图:12)
110. `hash:6634e997b7d1d3caec35fbca` → `HSYZY` 花生椰子油 金华捏捏 (cat:$2.60, box:12, 图:8) ⇄ `H-HSYZY` H花生椰子油 金华捏捏 (cat:$2.60, box:12, 图:8)
111. `hash:f8e35a6ba3f9a61bc1e6be14` → `H-FSLGGX` H凡士林高跟鞋 (cat:$1.20, box:12, 图:6) ⇄ `FSLGGX` 凡士林高跟鞋 (cat:$1.20, box:12, 图:6)
112. `hash:07e5fc7733d7d11a5e0ea88d` → `MGX+MGM3D` 玫瑰熊+玫瑰马混装 3D (cat:$1.30, box:24, 图:6) ⇄ `H-MGX+MGM3D` H玫瑰熊+玫瑰马混装 3D (cat:$1.30, box:24, 图:6)
113. `hash:a8d47dc4189f1c7bff45a919` → `H-CMGPJX` H-草莓狗趴见新 (cat:$3.20, box:6, 图:6) ⇄ `CMGPJX` 草莓狗趴见新 (cat:$3.20, box:6, 图:6)
114. `hash:c8d2791215a878adab0d5695` → `H-GTXMGH` H高透熊玫瑰花 JUDY (cat:$1.40, box:12, 图:3) ⇄ `GTXMGH` 高透熊玫瑰花 JUDY (cat:$3.10, box:12, 图:3)
115. `hash:49c2ad8d507d2c9d71f7f400` → `H-BDXRJJ` H-背带小人JJ (cat:$0.80, box:12, 图:4) ⇄ `BDXRJJ` 背带小人JJ (cat:$0.80, box:12, 图:4)
116. `hash:8412d50999838176ac353914` → `H-JMMYLLL` H-积木沐浴露丽丽 (cat:$1.20, box:12, 图:7) ⇄ `JMMYLLL` 积木沐浴露丽丽 (cat:$1.20, box:12, 图:7)
117. `hash:0774ef02239a5e333f53f3b4` → `H-DHAXNSQ` H大号爱心牛 帅奇 (cat:$8.60, box:6, 图:5) ⇄ `DHAXNSQ` 大号爱心牛 帅奇 (cat:$8.60, box:6, 图:5)
118. `hash:1eb104ba56ac1c19fb4cee5d` → `BLBSLY` 菠萝冰沙 龙勇 (cat:$1.50, box:12, 图:14) ⇄ `H-BLBSLY` H菠萝冰沙 龙勇 (cat:$1.50, box:12, 图:14)
119. `hash:cddb9bb8ee525a8aa4eaf107` → `BBJMSX` 便便积木 (cat:$0.80, box:12, 图:7) ⇄ `H-BBJMSX` H-便便积木 (cat:$0.80, box:12, 图:7)
120. `hash:c515de4bf63aaf7288c99dfb` → `H-NNJMLXM` H奶牛积木 连学明 (cat:$2.70, box:12, 图:8) ⇄ `NNJMLXM` 奶牛积木 连学明 (cat:$2.70, box:12, 图:8)
121. `hash:90d0c931af5e1b85c642d13e` → `HYSZQLX` 海洋手作球 澜星 (cat:$2.60, box:12, 图:6) ⇄ `H-HYSZQLX` H海洋手作球 澜星 (cat:$2.60, box:12, 图:6)
122. `hash:59878dada59ac76c6baed4d5` → `JMRGSX` 积木热狗顺希 (cat:$1.70, box:12, 图:4) ⇄ `H-JMRGSX` H-积木热狗顺希 (cat:$1.70, box:12, 图:4)
123. `hash:ef6cb249b4a9f81228bcaeb5` → `SDZMHXS` 史迪仔盲合 XS (cat:$4.40, box:1, 图:4) ⇄ `H-SDZMHXS` H史迪仔盲合 XS (cat:$4.40, box:1, 图:4)
124. `hash:154cad97aab3b27cb65c858a` → `H-SDCP` H圣诞脆皮 (cat:$1.50, box:12, 图:4) ⇄ `SDCP` 圣诞脆皮 (cat:$1.50, box:12, 图:4)
125. `hash:61e61f87b590cb8a5390d847` → `H-CPCM` H脆皮草莓 (cat:$0.70, box:12, 图:6) ⇄ `CPCM` 脆皮草莓 (cat:$0.70, box:12, 图:6)
126. `hash:b92abe7275dd6932b6ac2eb3` → `BLYJX` 菠萝鸭见新 (cat:$3.20, box:6, 图:8) ⇄ `H-BLYJX` H-菠萝鸭见新 (cat:$3.20, box:6, 图:8)
127. `hash:eabb832944a12774a3f23390` → `DP-007` 积木焦糖熊宝 (cat:$1.20, box:16, 图:7) ⇄ `H-DP-007` H-积木焦糖熊宝 (cat:$1.20, box:16, 图:7)
128. `hash:7636b8911d6f6408623f62c3` → `FSLLZ7EVA` 凡士林梨子EVA (cat:$3.00, box:12, 图:3) ⇄ `H-FSLLZ7EVA` H-凡士林梨子EVA (cat:$3.00, box:12, 图:3) ⇄ `H-D-008EVA` H-凡士林梨子EVA (cat:$3.00, box:12, 图:3) ⇄ `D-008EVA` 凡士林梨子EVA (cat:$3.00, box:12, 图:3)
129. `hash:7d2d16ae901df094df8567d4` → `FKQRJJ` 方块情人节 金 (cat:$2.70, box:12, 图:6) ⇄ `H-FKQRJJ` H方块情人节 金 (cat:$2.70, box:12, 图:6)
130. `hash:baf04fff10e6b264036366e5` → `TDBSJX` 土豆冰沙见新 (cat:$1.30, box:12, 图:8) ⇄ `H-TDBSJX` H-土豆冰沙见新 (cat:$1.30, box:12, 图:8)
131. `hash:66719bcd2332bc9729e7cf8b` → `CPNL` 脆皮奶酪 (cat:$0.70, box:12, 图:10) ⇄ `H-CPNL` H脆皮奶酪 (cat:$0.70, box:12, 图:10)
132. `hash:34fdc8e742ea9de263e6a5d2` → `JMMZYB` 积木猫抓豫滨 (cat:$1.40, box:12, 图:8) ⇄ `H-JMMZYB` H-积木猫抓豫滨 (cat:$1.40, box:12, 图:8)
133. `hash:6feb40bf7c6674b4688a5566` → `H-CTFSL` H长条凡士林 (cat:$2.00, box:12, 图:11) ⇄ `CTFSL` 长条凡士林 (cat:$2.00, box:12, 图:11)
134. `hash:e2b7d96c113049aa6d95c8f8` → `CPXZ` 脆皮香皂 (cat:$0.70, box:12, 图:7) ⇄ `H-CPXZ` H脆皮香皂 (cat:$0.70, box:12, 图:7)
135. `hash:c834f23ef0d7a85198bc2457` → `H-XYJMLXM` H小羊积木 连学明 (cat:$2.60, box:12, 图:8) ⇄ `XYJMLXM` 小羊积木 连学明 (cat:$2.60, box:12, 图:8)
136. `hash:d8209ef092c0b97470ae18e7` → `H-HYFSLPG` H海洋凡士林苹果 (cat:$1.50, box:12, 图:8) ⇄ `HYFSLPG` 海洋凡士林苹果 (cat:$1.50, box:12, 图:8) ⇄ `H-HYFSLPGYB` H-海洋凡士林苹果 (cat:$1.50, box:12, 图:8)
137. `hash:780b0493c2955ece58e8bff8` → `H-MHTBSJX` H-猕猴桃冰沙见新 (cat:$1.30, box:12, 图:8) ⇄ `MHTBSJX` 猕猴桃冰沙见新 (cat:$1.30, box:12, 图:8)
138. `hash:49e0b2699cdd17b3cfb7867b` → `H-MHTYB` H-棉花糖豫滨 (cat:$1.20, box:12, 图:4) ⇄ `MHTYB` 棉花糖豫滨 (cat:$1.20, box:12, 图:4)
139. `hash:b38a41b394f3c4fe43b67caf` → `H-FSLHYANNIE` H-凡士林三色黄油annie (cat:$1.40, box:6, 图:11) ⇄ `FSLHYANNIE` 凡士林三色黄油annie (cat:$1.40, box:12, 图:11)
140. `hash:39c956bde331768ce0781aa3` → `DP-004` 积木蓝萌外星 (cat:$1.30, box:16, 图:6) ⇄ `H-DP-004` H-积木蓝萌外星 (cat:$1.30, box:16, 图:6)
141. `hash:da7df96f0d0762973279c719` → `H-JMSDXW` H积木圣诞雪娃 高建新 (cat:$1.20, box:12, 图:6) ⇄ `JMSDXW` 积木圣诞雪娃 高建新 (cat:$1.20, box:12, 图:6)
142. `hash:380d02b6ab87a906c05c89a7` → `H-3DKTMXH` H3DKT猫小号 (cat:$1.00, box:24, 图:5) ⇄ `3DKTMXH` 3DKT猫小号 (cat:$1.00, box:24, 图:5)
143. `hash:bbb2f0f09d41910bd762dc2b` → `QRJAXJMSX` 情人节爱心积木 顺希 (cat:$1.30, box:12, 图:3) ⇄ `H-QRJAXJMSX` H情人节爱心积木 顺希 (cat:$1.30, box:12, 图:3)
144. `hash:d4e83e158240b89fac612e1f` → `HLJMLXM` 狐狸积木 连学明 (cat:$2.70, box:12, 图:7) ⇄ `H-HLJMLXM` H狐狸积木 连学明 (cat:$2.70, box:12, 图:7)
145. `hash:073341fcf73c8d2e02eb5349` → `H-JMQWYB` H-积木青蛙豫滨 (cat:$1.40, box:12, 图:9) ⇄ `JMQWYB` 积木青蛙豫滨 (cat:$1.40, box:12, 图:9)
146. `hash:6b0c65f61873baa0d5293fea` → `MTYBQBZ` 猫头鹰表情包子 晨 (cat:$4.00, box:12, 图:6) ⇄ `H-MTYBQBZ` H猫头鹰表情包子 晨 (cat:$4.00, box:12, 图:6)
147. `hash:ff6edd0ffd3e891b1fb7ce60` → `H-SDGDN` H圣诞高地牛 (cat:$4.20, box:1, 图:2) ⇄ `SDGDN` 圣诞高地牛 (cat:$4.20, box:1, 图:2)
148. `hash:b5908ce6bc24fab00a746afc` → `H-JMTDGSX` H-积木泰迪狗顺希 (cat:$1.40, box:12, 图:6) ⇄ `JMTDGSX` 积木泰迪狗顺希 (cat:$1.40, box:12, 图:6)
149. `hash:c287afabacec4a6327862dd7` → `H-FSLNMQBBZ` H凡士林女米奇 波比张 (cat:$7.70, box:6, 图:7) ⇄ `FSLNMQBBZ` 凡士林女米奇 波比张 (cat:$7.70, box:6, 图:7)
150. `hash:52a5a9d0af4f60fe2ac7f21f` → `H-JMZCMSX` H-积木招财猫顺希 (cat:$1.40, box:12, 图:12) ⇄ `JMZCMSX` 积木招财猫顺希 (cat:$1.40, box:12, 图:12)
151. `hash:d9fc31df169b63706cdba14c` → `H-YLBSMY` H月亮冰沙 梦阳 (cat:$1.30, box:12, 图:7) ⇄ `YLBSMY` 月亮冰沙 梦阳 (cat:$1.30, box:12, 图:7)
152. `hash:fe937ef5b387d4cb045577a1` → `H-JSSMBZTZLY` H橘色神秘包子套装 龙勇 (cat:$5.60, box:1, 图:1) ⇄ `JSSMBZTZLY` 橘色神秘包子套装 龙勇 (cat:$5.60, box:1, 图:1)
153. `hash:61667c78aadd6bdcaf24a2bc` → `H-PGYB` H-苹果豫滨 (cat:$4.00, box:6, 图:4) ⇄ `PGYB` 苹果豫滨 (cat:$4.00, box:6, 图:4)
154. `hash:1545a97143d5a75fbb47a3ef` → `DP-006` 积木兔兔 (cat:$1.20, box:16, 图:6) ⇄ `H-DP-006` H-积木兔兔 (cat:$1.20, box:16, 图:6)
155. `hash:9f99b6d2109cba2609518564` → `GDNMH` 高地牛盲盒 (cat:$4.20, box:1, 图:4) ⇄ `H-GDNMH` H高地牛盲盒 (cat:$4.20, box:1, 图:4)
156. `hash:d8e19f15c9d6c5578fdf1fde` → `QRJYQJ` 情人节圆球 金 (cat:$2.70, box:12, 图:6) ⇄ `H-QRJYQJ` H情人节圆球 金 (cat:$2.70, box:12, 图:6)
157. `hash:27a2eeebec6b8e194cc1fc58` → `H-JMNYJSXZ` H-积木奶油吐司巷子 (cat:$1.30, box:12, 图:8) ⇄ `JMNYTSXZ` 积木奶油吐司巷子 (cat:$1.30, box:12, 图:8)
158. `hash:ecc3a57292d8ca03b65dc276` → `JMEDBZSX` 积木二代包子 顺希 (cat:$1.90, box:12, 图:10) ⇄ `H-JMEDBZSX` H积木二代包子 顺希 (cat:$1.90, box:12, 图:10)
159. `hash:4f1338375cb2fb6146d6cdc4` → `H-SDGJBZ` H圣诞果胶包子 阿成工厂 (cat:$1.40, box:12, 图:3) ⇄ `SDGJBZ` 圣诞果胶包子 阿成工厂 (cat:$1.40, box:12, 图:3)
160. `hash:e03ba22620d30d5cbf81446f` → `SDZYYG` 史迪仔摇摇罐 (cat:$1.70, box:12, 图:5) ⇄ `H-SDZYYG` H史迪仔摇摇罐 (cat:$1.70, box:12, 图:5)
161. `hash:fcf76983a5d3b9e75f4ca18e` → `H-JMNYJSX` H-积木奶油卷sx (cat:$1.30, box:12, 图:6) ⇄ `JMNYJSX` 积木奶油卷sx (cat:$1.30, box:12, 图:6)
162. `hash:cc94e039ddc9f7066f472477` → `JMYT` 积木樱桃 (cat:$1.30, box:6, 图:5) ⇄ `H-JMYT` H积木樱桃 (cat:$1.30, box:6, 图:5)
163. `hash:4ff1ef119b5c34564b89e787` → `H-DHJMDJS` H大号积木独角兽 阿成工厂 (cat:$4.20, box:6, 图:5) ⇄ `DHJMDJS` 大号积木独角兽 阿成工厂 (cat:$4.20, box:6, 图:5)
164. `hash:c6597449c6d332bb541e678a` → `H-XNBXSQ` H小牛抱心 帅奇 (cat:$1.80, box:1, 图:2) ⇄ `XNBXSQ` 小牛抱心 帅奇 (cat:$1.80, box:12, 图:2)
165. `hash:ab871aeb9199eb71f0217ad9` → `H-BSHS` H冰沙花生 (cat:$1.50, box:12, 图:14) ⇄ `BSHS` 冰沙花生 (cat:$1.50, box:12, 图:14)
166. `hash:4eab11d590127ef8989b38bb` → `HTJMSX` 海豚积木 顺希 (cat:$1.20, box:12, 图:10) ⇄ `H-HTJMSX` H海豚积木 顺希 (cat:$1.20, box:12, 图:10)
167. `hash:dae9413b52392210eec332ad` → `H-MWYYG-1` H漫威摇摇罐-1 (cat:$1.70, box:8, 图:4) ⇄ `MWYYG-1` 漫威摇摇罐-1 (cat:$1.70, box:8, 图:4)
168. `hash:4858b48950974ca048e5cc5f` → `H-CPBZ5.5JJ` H-脆皮包子5.5jj (cat:$0.70, box:24, 图:8) ⇄ `CPBZ5.5JJ` 脆皮包子5.5jj (cat:$0.70, box:24, 图:8)
169. `hash:b134ee7ef4447806c5d18f00` → `H-CPYMSX` H-脆皮玉米顺希 (cat:$1.10, box:12, 图:7) ⇄ `CPYMSX` 脆皮玉米顺希 (cat:$1.10, box:12, 图:7)
170. `hash:6553b3d18ebc69733b047910` → `MYTMSX` 麦芽糖猫顺希 (cat:$1.10, box:12, 图:2) ⇄ `H-MYTMSX` H-麦芽糖猫顺希 (cat:$1.10, box:12, 图:2)
171. `hash:d1d885ddb293d2f13e97159e` → `H-BDMHTAL` H布丁慢回弹 奥利 (cat:$3.70, box:1, 图:7) ⇄ `BDMHTAL` 布丁慢回弹 奥利 (cat:$3.70, box:1, 图:7)
172. `hash:a08a6f6f17231a58ad65a7f0` → `H-CDBKJHNN` H彩带冰块 金华捏捏 (cat:$3.90, box:12, 图:7) ⇄ `CDBKJHNN` 彩带冰块 金华捏捏 (cat:$3.90, box:12, 图:7)
173. `hash:3310f9b1228c70ec2835a0c4` → `GLQRLMHC` 格林奇日历盲合 晨 (cat:$3.60, box:1, 图:6) ⇄ `H-GLQRLMHC` H格林奇日历盲合 晨 (cat:$4.10, box:1, 图:6)
174. `hash:3ad909374b702e5bf983dd1f` → `H-BGJYAJ` H饼干解压按键 (cat:$1.10, box:12, 图:6) ⇄ `BGJYAJ` 饼干解压按键 (cat:$1.10, box:12, 图:6)
175. `hash:116dfb20b50ac43f8cbd62d4` → `SZQHL` 手作球 好乐 (cat:$1.40, box:12, 图:3) ⇄ `H-SZQHL` H手作球 好乐 (cat:$1.40, box:12, 图:3)
176. `hash:2d08117dc87b9eec5abc9c99` → `H-FSLLJBZ` H凡士林鹿角包子 (cat:$1.60, box:12, 图:5) ⇄ `FSLLJBZ` 凡士林鹿角包子 (cat:$1.60, box:12, 图:5)
177. `hash:229883a457588db5bf5f1726` → `SJNCPTY` 水晶泥脆皮汤圆 (cat:$1.60, box:12, 图:5) ⇄ `H-SJNCPTY` H水晶泥脆皮汤圆 (cat:$1.60, box:12, 图:5) ⇄ `H-SJNCPTYYB` H-水晶泥脆皮汤圆 (cat:$1.60, box:12, 图:5)
178. `hash:5f7bbdcaa804d6203dc2b54c` → `H-ZCMJBSX` H-招财猫金币顺希 (cat:$1.40, box:12, 图:5) ⇄ `ZCMJBSX` 招财猫金币顺希 (cat:$1.40, box:12, 图:5)
179. `hash:e530e9c382a91db0b673d68f` → `H-KLMYYG` H库洛米摇摇罐 (cat:$1.70, box:12, 图:5) ⇄ `KLMYYG` 库洛米摇摇罐 (cat:$1.70, box:12, 图:5)
180. `hash:4fa7322fe2c78b27192c6193` → `3DJBSBZ` 3D渐变色包子 迪新 (cat:$1.80, box:12, 图:2) ⇄ `H-3DJBSBZ` H-3D渐变色包子 迪新 (cat:$1.80, box:12, 图:2)
181. `hash:c14c5d7c5386677f270897da` → `H-SDZHYT` H史迪仔黄油条 (cat:$2.30, box:6, 图:2) ⇄ `SDZHYT` 史迪仔黄油条 (cat:$2.30, box:6, 图:2)
182. `hash:f37824d7d47fee80936786e9` → `H-XYBZJJL` H小羊包子 金静浪 (cat:$1.90, box:12, 图:6) ⇄ `XYBZJJL` 小羊包子 金静浪 (cat:$1.90, box:12, 图:6)
183. `hash:b04f896742addb0f0c2bcaeb` → `CPSD` 脆皮圣诞 (cat:$1.00, box:12, 图:5) ⇄ `H-CPSD` H脆皮圣诞 (cat:$1.00, box:12, 图:5)
184. `hash:b670c709a55c45529e058e9d` → `H-FSLTJHYXZ` H-凡士林太空旋转黄油巷子 (cat:$2.10, box:12, 图:9) ⇄ `FSLTKHYXZ` 凡士林太空旋转黄油巷子 (cat:$2.10, box:12, 图:9)
185. `hash:a6c2fb2ff4878fa089000f4e` → `QRJAXXMBZGJX` 情人节爱心熊猫包子 高健新 (cat:$1.50, box:12, 图:3) ⇄ `H-QRJAXXMBZGJX` H情人节爱心熊猫包子 高健新 (cat:$1.50, box:12, 图:3)
186. `hash:9850a9a485bfce92cb94042d` → `H-PJFZ` H配件肥皂 金华捏捏 (cat:$2.40, box:12, 图:4) ⇄ `PJFZ` 配件肥皂 金华捏捏 (cat:$2.40, box:12, 图:4)
187. `hash:2ae141f1a8e2d794e3fb3bd5` → `H-CPHSSX` H-脆皮花生顺希 (cat:$1.10, box:12, 图:3) ⇄ `CPHSSX` 脆皮花生顺希 (cat:$1.10, box:12, 图:3)
188. `hash:4f0972e35934e918bddf70fa` → `H-SDMH` H圣诞盲盒 阿成工厂 (cat:$1.40, box:6, 图:6) ⇄ `SDMH` 圣诞盲盒 阿成工厂 (cat:$1.40, box:6, 图:6)
189. `hash:812247dadccc47cd9d0223d1` → `H-JMGPMYLLL` H-积木高瓶沐浴露丽丽 (cat:$1.30, box:12, 图:7) ⇄ `JMGPMYLLL` 积木高瓶沐浴露丽丽 (cat:$1.30, box:12, 图:7)
190. `hash:24b1a25728675cfc3b9b3a0d` → `HKYQFSL` Hellokitty圆球凡士林 (cat:$1.20, box:12, 图:4) ⇄ `H-HKYQFSL` H-Hellokitty圆球凡士林 (cat:$1.40, box:12, 图:4)
191. `hash:157b5b6a83e474c51d0f28db` → `H-FSLHCSX` H-凡士林红唇顺希 (cat:$1.50, box:12, 图:6) ⇄ `FSLHCSX` 凡士林红唇顺希 (cat:$1.50, box:12, 图:6)
192. `hash:0d8ae5fd83dd9fabb200e323` → `H-NTDHFSLXJHL` H女团大号凡士林香蕉 好乐 (cat:$3.30, box:12, 图:4) ⇄ `NTDHFSLXJHL` 女团大号凡士林香蕉 好乐 (cat:$3.30, box:12, 图:4)
193. `hash:60619d0fee6e85d1a4dc43ff` → `PKQYYG` 皮卡丘摇摇罐 (cat:$1.70, box:8, 图:3) ⇄ `H-PKQYYG` H皮卡丘摇摇罐 (cat:$1.70, box:8, 图:3)
194. `hash:4d450c8f13b9910cb6a47d04` → `XHYMH` 小黄鸭盲盒 (cat:$5.10, box:1, 图:3) ⇄ `H-XHYMH` H小黄鸭盲盒 (cat:$5.10, box:1, 图:3)
195. `hash:1abc0dd69605399df251e6de` → `DLYGJD` 大粒牙膏 JUDY (cat:$1.40, box:1, 图:3) ⇄ `H-DLYGJD` H大粒牙膏 JUDY (cat:$1.40, box:1, 图:3)
196. `hash:c8bb3b09632d82d81662994f` → `JMBQSDQ` 积木表情圣诞球 (cat:$2.10, box:12, 图:3) ⇄ `H-JMBQSDQ` H-积木表情圣诞球 (cat:$2.10, box:12, 图:3)
197. `hash:1f4ad165b99d74c20b64b4af` → `H-CPLJBZJJL` H脆皮鹿脚包子 金静浪 (cat:$1.50, box:12, 图:3) ⇄ `CPLJBZJJL` 脆皮鹿脚包子 金静浪 (cat:$1.50, box:12, 图:3)
198. `hash:3c708590b715e0d73207aede` → `FHJSJT` 复活节四件套 时光玩具 (cat:$1.80, box:12, 图:2) ⇄ `H-FHJSJT` H复活节四件套 时光玩具 (cat:$1.80, box:12, 图:2)
199. `hash:63e91e5311797673b7134801` → `H-RYDHJMJJ` H蝾螈大号积木 佳佳 (cat:$4.10, box:1, 图:2) ⇄ `RYDHJMJJ` 蝾螈大号积木 佳佳 (cat:$4.10, box:1, 图:2)
200. `hash:7fb622dc149d28c7c1f4f2aa` → `H-STB HL` H手提包 好乐 (cat:$8.00, box:1, 图:3) ⇄ `STB HL` 手提包 好乐 (cat:$8.00, box:1, 图:3)
201. `hash:a16191f22713d09acee86ac9` → `H-XMJMLXM` H小猫积木 连学明 (cat:$2.60, box:12, 图:4) ⇄ `XMJMLXM` 小猫积木 连学明 (cat:$2.60, box:12, 图:4)
202. `hash:d4f5d8e7a40535c345289986` → `H-JMXJJJ` H-积木香蕉jj (cat:$1.00, box:12, 图:2) ⇄ `JMXJJJ` 积木香蕉jj (cat:$1.00, box:12, 图:2)
203. `hash:d1ca2073e878d4a61f390266` → `WDSJYQFSLBBZ` 我的世界圆球凡士林 波比张 (cat:$2.50, box:12, 图:1) ⇄ `H-WDSJYQFSLBBZ` H我的世界圆球凡士林 波比张 (cat:$2.50, box:12, 图:1)
204. `hash:a10d549b85fe0a798f0fa744` → `H-SDJMJYXZ` H-圣诞积木黄油巷子 (cat:$1.80, box:12, 图:3) ⇄ `SDJMHYXZ` 圣诞积木黄油巷子 (cat:$1.80, box:12, 图:3)
205. `hash:30e018e9f874c3b1255e006b` → `JMBQFK` 积木表情方块 金华捏捏 (cat:$2.10, box:12, 图:2) ⇄ `H-JMBQFK` H积木表情方块 金华捏捏 (cat:$2.10, box:12, 图:2)
206. `hash:0ddf8810debb26eae8945bd6` → `H-NNMHTPP` H奶牛慢回弹 萍萍 (cat:$3.40, box:6, 图:3) ⇄ `NNMHTPP` 奶牛慢回弹 萍萍 (cat:$7.40, box:6, 图:3)
207. `hash:0b1480e94fdabd39dc2d54a7` → `H-CPMW` H脆皮漫威 (cat:$2.80, box:12, 图:1) ⇄ `CPMW` 脆皮漫威 (cat:$2.80, box:12, 图:1)

### 5.2 非 H- 配对的「SKU 不同但品名高度雷同」疑似重复对（共 39 对）

1. [去符号品名完全一致] `FSLCMEVA` 凡士林草莓eva (cat:$1.90, box:12, 图:3) ⇄ `D-014` 凡士林草莓EVA (cat:$1.90, box:12, 图:5)
2. [去符号品名完全一致] `CPHYBJJL` 脆皮黄油棒 (cat:$0.70, box:12, 图:8) ⇄ `CPHYB` 脆皮黄油棒 (cat:$0.70, box:12, 图:3)
3. [去符号品名完全一致] `FSLBZ` 凡士林包子 (cat:$1.90, box:12, 图:13) ⇄ `DP-001` 凡士林包子 (cat:$1.70, box:12, 图:13)
4. [去符号品名完全一致] `FSLBZ` 凡士林包子 (cat:$1.90, box:12, 图:13) ⇄ `H-DP-001` H-凡士林包子 (cat:$1.60, box:12, 图:13)
5. [去符号品名完全一致] `H-JMKTMGJX` 积木KT猫 (cat:$1.40, box:12, 图:3) ⇄ `H-JMKTM` H-积木kt猫 (cat:$1.40, box:12, 图:3)
6. [品名相似度 100%] `H-FSLNL7EVA` H-7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16) ⇄ `H-FSLNL5EVA` H-5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16)
7. [品名相似度 100%] `H-FSLNL7EVA` H-7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16) ⇄ `FSLNL5EVA` 5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16)
8. [品名相似度 100%] `H-FSLNL7EVA` H-7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16) ⇄ `H-D-006EVA` H-5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16)
9. [去符号品名完全一致] `H-FSLNL7EVA` H-7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16) ⇄ `H-D-005EVA` H-7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16)
10. [品名相似度 100%] `H-FSLNL7EVA` H-7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16) ⇄ `D-006EVA` 5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16)
11. [去符号品名完全一致] `H-FSLNL7EVA` H-7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16) ⇄ `D-005EVA` 7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16)
12. [品名相似度 100%] `H-FSLNL5EVA` H-5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16) ⇄ `FSLNL7EVA` 7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16)
13. [去符号品名完全一致] `H-FSLNL5EVA` H-5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16) ⇄ `H-D-006EVA` H-5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16)
14. [品名相似度 100%] `H-FSLNL5EVA` H-5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16) ⇄ `H-D-005EVA` H-7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16)
15. [去符号品名完全一致] `H-FSLNL5EVA` H-5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16) ⇄ `D-006EVA` 5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16)
16. [品名相似度 100%] `H-FSLNL5EVA` H-5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16) ⇄ `D-005EVA` 7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16)
17. [去符号品名完全一致] `FSLLZ7EVA` 凡士林梨子EVA (cat:$3.00, box:12, 图:3) ⇄ `H-D-008EVA` H-凡士林梨子EVA (cat:$3.00, box:12, 图:3)
18. [去符号品名完全一致] `FSLLZ7EVA` 凡士林梨子EVA (cat:$3.00, box:12, 图:3) ⇄ `D-008EVA` 凡士林梨子EVA (cat:$3.00, box:12, 图:3)
19. [品名相似度 100%] `FSLNL5EVA` 5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16) ⇄ `FSLNL7EVA` 7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16)
20. [去符号品名完全一致] `FSLNL5EVA` 5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16) ⇄ `H-D-006EVA` H-5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16)
21. [品名相似度 100%] `FSLNL5EVA` 5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16) ⇄ `H-D-005EVA` H-7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16)
22. [去符号品名完全一致] `FSLNL5EVA` 5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16) ⇄ `D-006EVA` 5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16)
23. [品名相似度 100%] `FSLNL5EVA` 5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16) ⇄ `D-005EVA` 7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16)
24. [去符号品名完全一致] `H-FSLLZ7EVA` H-凡士林梨子EVA (cat:$3.00, box:12, 图:3) ⇄ `H-D-008EVA` H-凡士林梨子EVA (cat:$3.00, box:12, 图:3)
25. [去符号品名完全一致] `H-FSLLZ7EVA` H-凡士林梨子EVA (cat:$3.00, box:12, 图:3) ⇄ `D-008EVA` 凡士林梨子EVA (cat:$3.00, box:12, 图:3)
26. [品名相似度 100%] `FSLNL7EVA` 7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16) ⇄ `H-D-006EVA` H-5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16)
27. [去符号品名完全一致] `FSLNL7EVA` 7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16) ⇄ `H-D-005EVA` H-7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16)
28. [品名相似度 100%] `FSLNL7EVA` 7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16) ⇄ `D-006EVA` 5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16)
29. [去符号品名完全一致] `FSLNL7EVA` 7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16) ⇄ `D-005EVA` 7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16)
30. [品名相似度 100%] `H-D-006EVA` H-5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16) ⇄ `H-D-005EVA` H-7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16)
31. [品名相似度 100%] `H-D-006EVA` H-5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16) ⇄ `D-005EVA` 7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16)
32. [品名相似度 100%] `H-D-005EVA` H-7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16) ⇄ `D-006EVA` 5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16)
33. [品名相似度 100%] `D-006EVA` 5.0凡士林奶酪EVA (cat:$1.20, box:12, 图:16) ⇄ `D-005EVA` 7.0凡士林奶酪EVA (cat:$1.80, box:12, 图:16)
34. [去符号品名完全一致] `D-016` 凡士林苹果EVA (cat:$3.20, box:9, 图:3) ⇄ `D-003` 凡士林苹果EVA (cat:$1.30, box:12, 图:5)
35. [去符号品名完全一致] `HFHY1688` 黑粉黄油1688 (cat:$1.90, box:12, 图:6) ⇄ `HFHY 1688` 黑粉黄油 1688 (cat:$1.90, box:12, 图:10)
36. [品名相似度 83%] `H-YLBSMY` H月亮冰沙 梦阳 (cat:$1.30, box:12, 图:7) ⇄ `H-YLBS` H月亮冰沙 (cat:$1.30, box:12, 图:6)
37. [品名相似度 80%] `YLBSMY` 月亮冰沙 梦阳 (cat:$1.30, box:12, 图:7) ⇄ `YLBS` 月亮冰沙 (cat:$1.50, box:12, 图:6)
38. [去符号品名完全一致] `HFHY 1688` 黑粉黄油 1688 (cat:$1.90, box:12, 图:10) ⇄ `H-HFHY 1688` H-黑粉黄油 1688 (cat:$1.90, box:12, 图:10)
39. [品名相似度 88%] `FSLYGMG` 凡士林牙膏玫瑰 JUDY (cat:$3.00, box:12, 图:6) ⇄ `fslygmg` 凡士林牙膏玫瑰 (cat:$3.00, box:12, 图:7)

