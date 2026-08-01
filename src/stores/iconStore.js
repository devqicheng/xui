// ============================================================
// stores/iconStore.js — 图标分类全局状态（Zustand）
// 宪章 4.3：共享/全局状态统一使用 Zustand；
// 图标分类数据来自 Icon.jsx 动态扫描（无硬编码清单）。
// ============================================================
import { create } from 'zustand';
import { ICON_GROUPS, ICON_NAMES } from '../components/common/Icon';

/** 图标分类展示配置（分类 id -> 中文名） */
const CATEGORY_LABELS = {
  basic: '基础',
  action: '操作',
  navigation: '导航',
  status: '状态',
  file: '文件',
  chart: '数据',
  media: '媒体',
  brand: '品牌',
  other: '其他',
};

/**
 * @typedef {object} IconCategory
 * @property {string} id - 分类 id
 * @property {string} name - 分类中文名
 * @property {string[]} icons - 该分类下的图标名（小写）
 */

/**
 * 构建分类列表（动态来源于文件系统扫描）
 * @returns {IconCategory[]}
 */
function buildCategories() {
  return Object.entries(ICON_GROUPS).map(([id, icons]) => ({
    id,
    name: CATEGORY_LABELS[id] || id,
    icons: [...icons],
  }));
}

/**
 * @typedef {object} IconState
 * @property {IconCategory[]} categories - 全部分类（动态）
 * @property {string} activeCategory - 当前激活分类 id
 * @property {string} search - 搜索关键词
 * @property {string[]} iconNames - 全部图标名
 * @property {(id: string) => void} setActiveCategory - 切换分类
 * @property {(keyword: string) => void} setSearch - 设置搜索词
 * @property {(categoryId?: string) => string[]} getVisibleIcons - 获取当前展示图标
 */

/**
 * 图标全局状态 Store
 * @type {import('zustand').UseBoundStore<import('zustand').StoreApi<IconState>>}
 */
const useIconStore = create((set, get) => ({
  /** 全部分类（构建期从文件系统动态扫描） */
  categories: buildCategories(),

  /** 当前激活分类 */
  activeCategory: 'basic',

  /** 搜索关键词 */
  search: '',

  /** 全部图标名 */
  iconNames: [...ICON_NAMES],

  /**
   * 切换激活分类
   * @param {string} id - 分类 id
   */
  setActiveCategory: (id) => set({ activeCategory: id }),

  /**
   * 设置搜索词
   * @param {string} keyword - 搜索关键词
   */
  setSearch: (keyword) => set({ search: keyword }),

  /**
   * 获取当前展示的图标列表（按分类 + 搜索过滤）
   * @param {string} [categoryId] - 指定分类，缺省用 activeCategory
   * @returns {string[]}
   */
  getVisibleIcons: (categoryId) => {
    const { categories, activeCategory, search } = get();
    const cat = categories.find((c) => c.id === (categoryId || activeCategory));
    const base = cat ? cat.icons : [];
    if (!search) return base;
    const keyword = search.toLowerCase();
    return base.filter((name) => name.toLowerCase().includes(keyword));
  },
}));

export default useIconStore;
