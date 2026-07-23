// 分类配置
export const CATEGORIES = [
  {
    id: 'general',
    title: '通用',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
      </svg>
    ),
    sections: ['button', 'icon'],
  },
  {
    id: 'layout',
    title: '布局',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7"/>
        <rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/>
        <rect x="3" y="14" width="7" height="7"/>
      </svg>
    ),
    sections: ['card', 'divider'],
  },
  {
    id: 'navigation',
    title: '导航',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="3 11 22 2 13 21 11 13 3 11"/>
      </svg>
    ),
    sections: ['breadcrumb', 'segment'],
  },
  {
    id: 'data-entry',
    title: '数据录入',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="17" y1="10" x2="3" y2="10"/>
        <line x1="21" y1="6" x2="3" y2="6"/>
        <line x1="21" y1="14" x2="3" y2="14"/>
        <line x1="17" y1="18" x2="3" y2="18"/>
      </svg>
    ),
    sections: ['input', 'toggle'],
  },
  {
    id: 'data-display',
    title: '数据展示',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
    sections: ['badge', 'avatar', 'table'],
  },
  {
    id: 'feedback',
    title: '反馈',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
    ),
    sections: ['progress', 'loading', 'skeleton', 'tooltip', 'modal'],
  },
  {
    id: 'other',
    title: '其他',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="1"/>
        <circle cx="19" cy="12" r="1"/>
        <circle cx="5" cy="12" r="1"/>
      </svg>
    ),
    sections: [],
  },
];

// 所有 section 列表
export const SECTIONS = [
  // 通用
  { id: 'button', title: 'Button 按钮', category: 'general', keywords: ['btn', '按钮', 'primary', 'secondary', 'ghost'] },
  { id: 'icon', title: 'Icon 图标', category: 'general', keywords: ['icon', '图标', 'lucide', 'svg'] },
  // 布局
  { id: 'card', title: 'Card 卡片', category: 'layout', keywords: ['card', '卡片', 'panel'] },
  { id: 'divider', title: 'Divider 分隔线', category: 'layout', keywords: ['divider', '分隔线', '分割'] },
  // 导航
  { id: 'breadcrumb', title: 'Breadcrumb 面包屑', category: 'navigation', keywords: ['breadcrumb', '面包屑', '导航'] },
  { id: 'segment', title: 'Segment 分段器', category: 'navigation', keywords: ['segment', 'tab', '分段'] },
  // 数据录入
  { id: 'input', title: 'Input 输入框', category: 'data-entry', keywords: ['input', '输入框', 'text', 'search'] },
  { id: 'toggle', title: 'Toggle 开关', category: 'data-entry', keywords: ['toggle', 'switch', '开关'] },
  // 数据展示
  { id: 'badge', title: 'Badge 徽标', category: 'data-display', keywords: ['badge', 'tag', '徽标', '标签'] },
  { id: 'avatar', title: 'Avatar 头像', category: 'data-display', keywords: ['avatar', '头像', '用户'] },
  { id: 'table', title: 'Table 表格', category: 'data-display', keywords: ['table', '表格', '列表'] },
  // 反馈
  { id: 'progress', title: 'Progress 进度条', category: 'feedback', keywords: ['progress', '进度', 'loading'] },
  { id: 'loading', title: 'Loading 加载', category: 'feedback', keywords: ['loading', '加载', 'spinner', 'ring'] },
  { id: 'skeleton', title: 'Skeleton 骨架屏', category: 'feedback', keywords: ['skeleton', '骨架屏', '占位', 'placeholder'] },
  { id: 'tooltip', title: 'Tooltip 提示', category: 'feedback', keywords: ['tooltip', '提示', 'hover'] },
  { id: 'modal', title: 'Modal 弹窗', category: 'feedback', keywords: ['modal', '弹窗', 'dialog', 'alert', 'confirm', 'modal'] },
];

// Section 描述
export const SECTION_DESCS = {
  button: '提供 5 种变体、4 种尺寸、3 种边框规格的按钮组件，支持图标、禁用、加载等状态。',
  icon: '基于 Lucide Icons 风格的 SVG 图标集，60+ 图标，支持主题色继承和任意尺寸定制。',
  card: '提供 4 种变体、5 种圆角、3 种内边距，hover 可交互效果，适用于各类容器场景。',
  divider: '对内容进行视觉分隔，支持水平和垂直方向，可带文字标注。',
  breadcrumb: '显示当前页面在网站层级结构中的位置，支持导航和路径指引。',
  segment: '提供默认/填充/描边三种样式变体，3 种尺寸，圆角与胶囊规格，切换动画丝滑。',
  input: '支持默认/填充两种样式，聚焦/错误/禁用/只读等状态，可搭配前缀后缀图标。',
  toggle: '3 种尺寸、大小圆角，支持开/关/禁用三态，滑动动画流畅，适配深浅主题。',
  badge: '6 种语义色、4 种尺寸、4 种圆角规格，支持点状指示器，适用于标签与状态标记。',
  avatar: '用于展示用户头像或组织图标，支持多种尺寸和状态指示。',
  table: '用于展示结构化数据，支持排序、筛选、分页等交互。',
  progress: '支持条形/环形两种形态，5 种语义色变体，条纹动画、进度标签等扩展用法。',
  loading: '支持环形/圆点两种动画，多种尺寸规格，支持全屏、容器遮罩、内联等使用场景。',
  skeleton: '内容加载占位符，提供文本/圆形/矩形/按钮等基础变体，及卡片/头像/表格等预设组合。',
  tooltip: '鼠标悬停时显示的简短提示信息，用于补充说明。',
  modal: '模态/非模态弹窗组件，支持 error/success/warning/info 四种类型，提供全局 hooks 调用方式。',
};

export function getDesc(id) {
  return SECTION_DESCS[id] || '';
}
