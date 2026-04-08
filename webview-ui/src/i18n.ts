/**
 * Internationalization module for PixelForge.
 * Supports zh-CN and en-US.
 */

export type Locale = 'zh-CN' | 'en-US';

const messages = {
  'en-US': {
    // Status
    idle: 'Idle',
    needsApproval: 'Needs approval',
    subtask: 'Subtask',
    waiting: 'Waiting',

    // Tool status prefixes
    reading: 'Reading',
    searching: 'Searching',
    globbing: 'Globbing',
    fetching: 'Fetching',
    searchingWeb: 'Searching web',
    writing: 'Writing',
    editing: 'Editing',
    running: 'Running',
    task: 'Task',

    // Buttons
    addAgent: '+ Agent',
    layout: 'Layout',
    settings: 'Settings',
    teamMode: 'Team',
    soloMode: 'Solo',
    closeAgent: 'Close agent',
    skipPermissions: 'Skip permissions mode',
    editOfficeLayout: 'Edit office layout',

    // Settings modal
    settingsTitle: 'Settings',
    soundNotifications: 'Sound Notifications',
    exportLayout: 'Export Layout',
    importLayout: 'Import Layout',
    hooksEnabled: 'Hooks Enabled',
    debugMode: 'Debug Mode',
    alwaysShowOverlay: 'Always Show Overlay',
    externalAssets: 'External Asset Directories',
    addDirectory: 'Add Directory',

    // Settings - remaining
    openSessionsFolder: 'Open Sessions Folder',
    watchAllSessions: 'Watch All Sessions',
    instantDetection: 'Instant Detection (Hooks)',
    alwaysShowLabels: 'Always Show Labels',
    debugView: 'Debug View',
    statusFontSize: 'Status Text Size',
    convertFloorplan: 'Floorplan → JSON',

    // Camera presets
    overview: 'Overview',
    follow: 'Follow',
    closeup: 'Close-up',

    // Changelog
    whatsNew: "What's New in v",
    updatedTo: 'Updated to v',
    seeWhatsNew: "See what's new",
    contributors: 'Contributors',
    viewOnGitHub: 'View on GitHub',

    // Hooks tooltip & modal
    instantDetectionActive: 'Instant Detection Active',
    agentsRespondRealtime: 'Your agents now respond in real-time.',
    viewMore: 'View more',
    instantDetectionOn: 'Instant Detection is ON',
    hooksDesc: 'Your 996 office now reacts in real-time:',
    hooksPermission: 'Permission prompts appear instantly',
    hooksTurnComplete: 'Turn completions detected the moment they happen',
    hooksSound: 'Sound notifications play immediately',
    hooksExplain:
      'This works through Claude Code Hooks, small event listeners that notify 996 whenever something happens in your Claude sessions.',
    gotIt: 'Got it',
    hooksDisableHint: 'To disable, go to Settings > Instant Detection',
    rotateHint: 'Rotate (R)',

    // 996 easter egg
    bubble996: '996',
    overtime: 'Overtime...',
  },
  'zh-CN': {
    // 状态
    idle: '空闲',
    needsApproval: '需要授权',
    subtask: '子任务',
    waiting: '等待中',

    // 工具状态前缀
    reading: '阅读中',
    searching: '搜索中',
    globbing: '查找文件中',
    fetching: '请求中',
    searchingWeb: '搜索网页中',
    writing: '编写中',
    editing: '编辑中',
    running: '运行中',
    task: '任务',

    // 按钮
    addAgent: '+ 智能体',
    layout: '布局',
    settings: '设置',
    teamMode: '小组',
    soloMode: '单人',
    closeAgent: '关闭智能体',
    skipPermissions: '跳过权限模式',
    editOfficeLayout: '编辑办公室布局',

    // 设置弹窗
    settingsTitle: '设置',
    soundNotifications: '声音通知',
    exportLayout: '导出布局',
    importLayout: '导入布局',
    hooksEnabled: '启用 Hooks',
    debugMode: '调试模式',
    alwaysShowOverlay: '始终显示状态',
    externalAssets: '外部素材目录',
    addDirectory: '添加目录',

    // 设置 - 其余
    openSessionsFolder: '打开会话文件夹',
    watchAllSessions: '监听所有会话',
    instantDetection: '即时检测（Hooks）',
    alwaysShowLabels: '始终显示标签',
    debugView: '调试视图',
    statusFontSize: '状态文字大小',
    convertFloorplan: '布局图转 JSON',

    // 镜头预设
    overview: '全景',
    follow: '跟随',
    closeup: '特写',

    // 更新日志
    whatsNew: 'v',
    updatedTo: '已更新至 v',
    seeWhatsNew: '查看更新内容',
    contributors: '贡献者',
    viewOnGitHub: '在 GitHub 上查看',

    // Hooks 提示
    instantDetectionActive: '即时检测已激活',
    agentsRespondRealtime: '你的智能体现在可以实时响应。',
    viewMore: '了解更多',
    instantDetectionOn: '即时检测已开启',
    hooksDesc: '你的 996 办公室现在可以实时响应：',
    hooksPermission: '权限提示立即出现',
    hooksTurnComplete: '回合完成瞬间检测',
    hooksSound: '声音通知即时播放',
    hooksExplain:
      '这是通过 Claude Code Hooks 实现的——小型事件监听器，会在你的 Claude 会话中有事发生时通知 996。',
    gotIt: '知道了',
    hooksDisableHint: '如需关闭，前往 设置 > 即时检测',
    rotateHint: '旋转 (R)',

    // 996 彩蛋
    bubble996: '996',
    overtime: '加班中…',
  },
} as const;

export type MessageKey = keyof (typeof messages)['en-US'];

let currentLocale: Locale = 'zh-CN';

export function setLocale(locale: Locale): void {
  currentLocale = locale;
}

export function getLocale(): Locale {
  return currentLocale;
}

export function t(key: MessageKey): string {
  return messages[currentLocale][key] ?? messages['en-US'][key] ?? key;
}

/** Detect locale from VS Code or browser */
export function detectLocale(): Locale {
  const lang =
    (typeof navigator !== 'undefined' && navigator.language) ||
    (typeof document !== 'undefined' && document.documentElement.lang) ||
    'en-US';
  return lang.startsWith('zh') ? 'zh-CN' : 'en-US';
}
