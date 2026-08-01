// ============================================================
// types/models.d.ts — 业务实体类型（供 JSDoc 引用）
// ============================================================

/**
 * 主题模式
 */
export type ThemeMode = 'dark' | 'light';

/**
 * 导航项
 */
export interface NavItem {
  id: string;
  title: string;
  icon?: string;
}

/**
 * 组件分类
 */
export interface Category {
  id: string;
  title: string;
  icon: JSX.Element;
  sections: string[];
}

/**
 * 设计令牌调色板展示项
 */
export interface ColorPaletteItem {
  name: string;
  key: string;
  dark: string;
  light: string;
  desc?: string;
}
