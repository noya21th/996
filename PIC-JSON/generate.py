#!/usr/bin/env python3
"""
pixel-agents 布局生成模板脚本
用法：编辑下方参数后运行 python3 generate.py
输出：output/layout.json + ASCII 预览
"""

import json
import os

# ═══════════════════════════════════════════════════
# 配置区：修改这里的参数
# ═══════════════════════════════════════════════════

COLS = 24  # 地图宽度（格子数）
ROWS = 18  # 地图高度（格子数）
OUTPUT_FILE = os.path.join(os.path.dirname(__file__), "output", "layout.json")

# ═══════════════════════════════════════════════════
# 工具函数
# ═══════════════════════════════════════════════════

tiles = [0] * (COLS * ROWS)
furniture = []
uid_counter = [1]


def s(r, c, v):
    """设置单个格子的 tile 值"""
    if 0 <= r < ROWS and 0 <= c < COLS:
        tiles[r * COLS + c] = v


def room(r1, c1, r2, c2):
    """画房间：外框 wall(2)，内部 floor(1)"""
    for r in range(r1, r2 + 1):
        for c in range(c1, c2 + 1):
            s(r, c, 2 if (r in (r1, r2) or c in (c1, c2)) else 1)


def fill(r1, c1, r2, c2, v):
    """填充矩形区域"""
    for r in range(r1, r2 + 1):
        for c in range(c1, c2 + 1):
            s(r, c, v)


def door(r, c):
    """在墙上开门洞"""
    s(r, c, 1)


def wall_line(r1, c1, r2, c2):
    """画一条墙线（水平或垂直）"""
    if r1 == r2:
        for c in range(min(c1, c2), max(c1, c2) + 1):
            s(r1, c, 2)
    elif c1 == c2:
        for r in range(min(r1, r2), max(r1, r2) + 1):
            s(r, c1, 2)


def f(type_, col, row, area_prefix="f"):
    """添加一件家具"""
    furniture.append({
        "uid": f"{area_prefix}-{uid_counter[0]:03d}",
        "type": type_,
        "col": col,
        "row": row
    })
    uid_counter[0] += 1


# ═══════════════════════════════════════════════════
# 布局定义区：在这里描述你的办公室
# ═══════════════════════════════════════════════════

# 示例：一个简单的办公室
# room(1, 1, 16, 22)          # 外墙
# door(16, 11)                 # 入口
# wall_line(8, 1, 8, 10)       # 会议室隔墙
# door(8, 5)                   # 会议室门

# 家具示例
# f("CUBICLE_DESK", 3, 4)
# f("CUSHIONED_CHAIR_FRONT", 3, 5)
# f("WHITEBOARD", 2, 1)        # 墙面挂件放在 tile=2 上
# f("WATER_DISPENSER", 20, 2)


# ═══════════════════════════════════════════════════
# 生成输出（不需要修改）
# ═══════════════════════════════════════════════════

def main():
    os.makedirs(os.path.dirname(OUTPUT_FILE), exist_ok=True)

    layout = {
        "version": 1,
        "cols": COLS,
        "rows": ROWS,
        "layoutRevision": 1,
        "tiles": tiles,
        "tileColors": [None] * (COLS * ROWS),
        "furniture": furniture
    }

    with open(OUTPUT_FILE, "w", encoding="utf-8") as fp:
        json.dump(layout, fp, ensure_ascii=False, indent=2)

    print(f"✓ {OUTPUT_FILE} 生成完毕：{COLS}×{ROWS}={COLS*ROWS} tiles，{len(furniture)} 件家具")
    print()

    # ASCII 预览
    fpos = {(fi["col"], fi["row"]) for fi in furniture}
    print(f"   {''.join(str(c % 10) for c in range(COLS))}")
    print(f"   {'─' * COLS}")
    for r in range(ROWS):
        row = ""
        for c in range(COLS):
            t = tiles[r * COLS + c]
            row += ("F" if (c, r) in fpos else
                    " " if t == 0 else
                    "." if t == 1 else "█")
        print(f"{r:02d}│{row}│")
    print(f"   {'─' * COLS}")
    print()
    print("图例： (空格)=void  .=地板  █=墙  F=家具")

    # 校验
    errors = []
    if len(tiles) != COLS * ROWS:
        errors.append(f"tiles 长度 {len(tiles)} != cols×rows {COLS * ROWS}")
    for fi in furniture:
        idx = fi["row"] * COLS + fi["col"]
        if idx < 0 or idx >= len(tiles):
            errors.append(f"家具 {fi['uid']} 坐标越界: ({fi['col']}, {fi['row']})")
        elif tiles[idx] == 0:
            errors.append(f"家具 {fi['uid']} 放在了 void 上: ({fi['col']}, {fi['row']})")
        elif tiles[idx] == 2 and fi["type"] not in (
            "PROJECTOR_SCREEN", "WHITEBOARD", "SLOGAN_BANNER", "CLOCK",
            "SMALL_PAINTING", "LARGE_PAINTING", "HANGING_PLANT", "SMALL_PAINTING_2"
        ):
            errors.append(f"家具 {fi['uid']} ({fi['type']}) 放在了墙上: ({fi['col']}, {fi['row']})")

    uids = [fi["uid"] for fi in furniture]
    if len(uids) != len(set(uids)):
        errors.append("有重复的 uid！")

    if errors:
        print("\n⚠️ 校验发现问题：")
        for e in errors:
            print(f"  - {e}")
    else:
        print("\n✅ 校验通过，可以导入 996 扩展")


if __name__ == "__main__":
    main()
