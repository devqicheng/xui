// ============================================================
// stores/appStore.js — 全局应用状态（Zustand）
// 宪章 4.3：共享/全局状态（主题、侧边栏等）统一使用 Zustand。
// ============================================================
import { create } from 'zustand';
import { THEME_MODES, THEME_STORAGE_KEY } from '../config/constants';

/**
 * @typedef {'dark'|'light'} ThemeMode
 */

/**
 * 读取系统主题偏好
 * @returns {ThemeMode}
 */
function getSystemTheme() {
  if (typeof window !== 'undefined' && window.matchMedia) {
    /** @type {boolean} */
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return isDark ? THEME_MODES.DARK : THEME_MODES.LIGHT;
  }
  return THEME_MODES.LIGHT;
}

/**
 * 应用主题到 DOM
 * @param {ThemeMode} theme - 目标主题
 */
function applyThemeClass(theme) {
  const html = document.documentElement;
  html.classList.remove('theme-light', 'theme-dark');
  html.classList.add(theme === THEME_MODES.DARK ? 'theme-dark' : 'theme-light');
}

/**
 * @typedef {object} AppState
 * @property {ThemeMode} theme - 当前主题
 * @property {boolean} sidebarCollapsed - 侧边栏折叠状态
 * @property {() => void} initTheme - 初始化主题
 * @property {() => void} toggleTheme - 切换主题
 * @property {(theme: ThemeMode) => void} setTheme - 显式设置主题
 * @property {() => void} toggleSidebar - 切换侧边栏
 */

/**
 * 全局应用状态 Store
 * @type {import('zustand').UseBoundStore<import('zustand').StoreApi<AppState>>}
 */
const useAppStore = create((set, get) => ({
  /** 当前主题 */
  theme: THEME_MODES.DARK,

  /** 侧边栏折叠状态 */
  sidebarCollapsed: false,

  /**
   * 初始化主题（从存储读取，无存储时跟随系统）
   * @returns {void}
   */
  initTheme: () => {
    /** @type {ThemeMode} */
    let theme = THEME_MODES.DARK;
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === THEME_MODES.DARK || saved === THEME_MODES.LIGHT) {
        theme = saved;
      } else {
        theme = getSystemTheme();
      }
    } catch {
      theme = getSystemTheme();
    }
    applyThemeClass(theme);
    set({ theme });
  },

  /**
   * 切换主题并持久化
   * @returns {void}
   */
  toggleTheme: () => {
    /** @type {ThemeMode} */
    const next =
      get().theme === THEME_MODES.DARK ? THEME_MODES.LIGHT : THEME_MODES.DARK;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // 存储不可用时仅切换 DOM
    }
    applyThemeClass(next);
    set({ theme: next });
  },

  /**
   * 显式设置主题
   * @param {'dark'|'light'} theme - 目标主题
   */
  setTheme: (theme) => {
    applyThemeClass(theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
    set({ theme });
  },
  /** 切换侧边栏 */
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
}));

export default useAppStore;
