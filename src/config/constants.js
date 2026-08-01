// ============================================================
// config/constants.js — 业务常量
// 宪章 3.1：ROLE_ENUM、STATUS_MAP 等业务常量集中定义。
// ============================================================

/**
 * @typedef {'dark'|'light'} ThemeMode
 */

/** 主题模式（字面量类型，供 JSDoc 引用） */
/** @type {{ DARK: ThemeMode, LIGHT: ThemeMode }} */
export const THEME_MODES = {
  DARK: 'dark',
  LIGHT: 'light',
};

/** 主题存储键（与 index.html 内联脚本保持一致） */
export const THEME_STORAGE_KEY = 'wmsui-theme';

/** 弹窗类型 */
export const MODAL_TYPE_ENUM = ['info', 'success', 'warning', 'error', 'confirm', 'custom'];

export default { THEME_MODES, THEME_STORAGE_KEY, MODAL_TYPE_ENUM };
