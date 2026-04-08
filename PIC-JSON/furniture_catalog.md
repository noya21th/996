# 家具类型完整清单

## 桌子

| 类型                | 说明       | 尺寸 | 放置位置 |
| ------------------- | ---------- | ---- | -------- |
| `CUBICLE_DESK`      | 格子间工位 | 1×1  | 地板     |
| `TABLE_FRONT`       | 正面桌子   | 2×1  | 地板     |
| `SMALL_TABLE_FRONT` | 小桌子     | 1×1  | 地板     |
| `COFFEE_TABLE`      | 茶几       | 1×1  | 地板     |

## 椅子 / 沙发

| 类型                    | 说明         | 朝向变体                 |
| ----------------------- | ------------ | ------------------------ |
| `CUSHIONED_CHAIR_FRONT` | 软椅（正面） | `:left` `:right` `:back` |
| `CUSHIONED_CHAIR_SIDE`  | 软椅（侧面） | `:left`                  |
| `WOODEN_CHAIR_FRONT`    | 木椅（正面） | `:left` `:right` `:back` |
| `WOODEN_CHAIR_SIDE`     | 木椅（侧面） | `:left`                  |
| `SOFA_FRONT`            | 沙发（正面） | `:left` `:right` `:back` |
| `CUSHIONED_BENCH`       | 长凳         | -                        |
| `WOODEN_BENCH`          | 木长凳       | -                        |
| `FOLDING_BED`           | 折叠床       | -                        |

## 科技 / 电器

| 类型              | 说明         | 状态                  |
| ----------------- | ------------ | --------------------- |
| `PC_FRONT_OFF`    | 电脑（关机） | 有 `_ON_1/2/3` 动画帧 |
| `PC_BACK`         | 电脑（背面） | -                     |
| `PC_SIDE`         | 电脑（侧面） | -                     |
| `WATER_DISPENSER` | 饮水机       | -                     |
| `CARD_READER`     | 门禁打卡机   | -                     |

## 墙面挂件（必须放在 tile=2 墙格上）

| 类型               | 说明         |
| ------------------ | ------------ |
| `PROJECTOR_SCREEN` | 投影幕布     |
| `WHITEBOARD`       | 白板         |
| `SLOGAN_BANNER`    | 企业文化标语 |
| `CLOCK`            | 挂钟         |
| `SMALL_PAINTING`   | 小画         |
| `SMALL_PAINTING_2` | 小画2        |
| `LARGE_PAINTING`   | 大画         |
| `HANGING_PLANT`    | 挂墙植物     |

## 植物

| 类型           | 说明     |
| -------------- | -------- |
| `PLANT`        | 盆栽     |
| `PLANT_2`      | 盆栽2    |
| `LARGE_PLANT`  | 大型绿植 |
| `GREEN_RADISH` | 绿萝     |
| `CACTUS`       | 仙人掌   |
| `POT`          | 花盆     |

## 饮食

| 类型          | 说明   |
| ------------- | ------ |
| `COFFEE`      | 咖啡   |
| `BUBBLE_TEA`  | 奶茶   |
| `THERMOS_CUP` | 保温杯 |
| `TAKEOUT_BAG` | 外卖袋 |

## 收纳

| 类型               | 说明     |
| ------------------ | -------- |
| `FILE_CABINET`     | 文件柜   |
| `BOOKSHELF`        | 书架     |
| `DOUBLE_BOOKSHELF` | 双层书架 |
| `BIN`              | 垃圾桶   |

## 朝向说明

家具默认正面朝下（面向屏幕）。可添加后缀改变朝向：

- 无后缀 = 正面朝下
- `:left` = 朝左（侧面家具会镜像）
- `:right` = 朝右
- `:back` = 背面朝上
