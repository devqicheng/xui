// ============================================================
// pages/DesignData.js — 设计页常量数据（拆分自 Design.jsx）
// 宪章 4.1：数据与组件分离，保持主组件单一职责。
// 注意：图标分类/清单已改为动态扫描（见 stores/iconStore.js），
// 此处仅保留色彩等静态设计数据。
// ============================================================

/** 设计页导航配置 */
export const DESIGN_SECTIONS = [
  { id: 'colors', title: '色彩', icon: 'palette' },
  { id: 'icons', title: '图标', icon: 'grid' },
];

/** 侧边栏分类 */
export const DESIGN_CATEGORIES = [
  { id: 'colors', title: '色彩', sections: ['colors'] },
  { id: 'icons', title: '图标', sections: ['icons'] },
];

/** 语义色板 */
export const COLOR_PALETTES = [
  { name: 'Primary', key: '--accent', dark: '#22d3ee', light: '#2563eb', desc: '主色调' },
  { name: 'Secondary', key: '--accent2', dark: '#7c5cff', light: '#7c3aed', desc: '辅助色' },
  { name: 'Success', key: '--success', dark: '#34d399', light: '#059669', desc: '成功色' },
  { name: 'Warning', key: '--warning', dark: '#fbbf24', light: '#d97706', desc: '警告色' },
  { name: 'Danger', key: '--danger', dark: '#f87171', light: '#dc2626', desc: '危险色' },
  { name: 'Amber', key: '--accent3', dark: '#f59e0b', light: '#d97706', desc: '琥珀色' },
];

/** 背景色板 */
export const BG_PALETTES = [
  { name: 'Background', key: '--bg', dark: '#070b16', light: '#f5f7fa' },
  { name: 'Surface', key: '--bg2', dark: '#0d1324', light: '#ffffff' },
  { name: 'Elevated', key: '--bg3', dark: '#111827', light: '#eef1f5' },
  { name: 'Overlay', key: '--bg4', dark: '#1a2332', light: '#e2e6ec' },
];

/** 文字色板 */
export const TEXT_PALETTES = [
  { name: 'Text Primary', key: '--text', dark: '#e7ecf5', light: '#1a1f36' },
  { name: 'Text Secondary', key: '--text2', dark: '#b8c4d8', light: '#4a5568' },
  { name: 'Muted', key: '--muted', dark: '#8b97ad', light: '#8492a6' },
];
