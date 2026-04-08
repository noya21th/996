# pixel-agents 布局图转 JSON

将俯视平面图转换为 pixel-agents 可导入的 layout.json。

## 使用方式

### 方式一：Claude Code 命令

```bash
# 在 pixelforge 项目目录下
/floorplan <附上平面图图片>
```

### 方式二：手动运行模板脚本

```bash
cd PIC-JSON
# 编辑 generate.py 中的房间和家具参数
python3 generate.py
# 生成 layout.json + ASCII 预览
```

### 方式三：导入到 996 扩展

1. 打开 Cursor/VS Code
2. 在 996 面板点"设置" → "导入布局"
3. 选择生成的 layout.json

## 文件说明

| 文件                   | 说明                           |
| ---------------------- | ------------------------------ |
| `floorplan.md`         | Claude Code slash command 定义 |
| `generate.py`          | 布局生成模板脚本               |
| `furniture_catalog.md` | 支持的家具类型完整清单         |
| `output/`              | 生成的 layout.json 输出目录    |
