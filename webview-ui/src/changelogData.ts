interface ChangelogSection {
  title: string;
  items: string[];
}

interface ChangelogContributor {
  name: string;
  url: string;
  description: string;
}

interface ChangelogEntry {
  version: string;
  sections: ChangelogSection[];
  contributors: ChangelogContributor[];
}

/** Extract "major.minor" from a semver string (e.g. "1.1.1" → "1.1") */
export function toMajorMinor(version: string): string {
  const parts = version.split('.');
  return parts.length >= 2 ? `${parts[0]}.${parts[1]}` : version;
}

export const CHANGELOG_REPO_URL = 'https://github.com/noya21th/996';

export const changelogEntries: ChangelogEntry[] = [
  {
    version: '0.2',
    sections: [
      {
        title: '新功能',
        items: [
          '品牌焕新 — 全新 996 主题像素风图标和横幅',
          '镜头预设 — 全景/跟随/特写三个快捷视角按钮',
          '日夜循环 — 根据真实时间自动切换办公室光照氛围',
          '团队联动升级 — 发命令时全员归位忙碌，任务结束后逐步松弛',
        ],
      },
    ],
    contributors: [],
  },
  {
    version: '0.1',
    sections: [
      {
        title: '新功能',
        items: [
          '6 个 CodePet 角色 + NPC 同事系统',
          '24×18 中国风像素办公室（会议室/格子间/休息区/储物间）',
          '14 个中国元素家具 + 悬浮提示',
          '点击角色显示工牌',
          '996 加班彩蛋（21:00 后冒气泡）',
          '中英双语国际化',
          '布局编辑器（地板/墙壁/家具/撤销重做）',
          '团队模式 — NPC 同事自动坐工位干活、休息、出门',
        ],
      },
    ],
    contributors: [],
  },
];
