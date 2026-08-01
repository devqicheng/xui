// ============================================================
// hooks/useLazySections.js — 区块懒加载 Hook
// 宪章 4.2：副作用正确清理；宪章 9：JSDoc 注释。
// 宪章 7.2：IntersectionObserver 异步观察，不阻塞主线程。
// ============================================================
import { useState, useEffect, useRef, useCallback } from 'react';
import { lazy } from 'react';

// 懒加载区块组件映射（业务组件，宪章 3.1：components/business/）
export const SECTION_COMPONENTS = {
  button: lazy(() => import('../components/business/ButtonDocSection')),
  icon: lazy(() => import('../components/business/IconSection')),
  card: lazy(() => import('../components/business/CardSection')),
  divider: lazy(() => import('../components/business/DividerSection')),
  breadcrumb: lazy(() => import('../components/business/BreadcrumbSection')),
  segment: lazy(() => import('../components/business/SegmentSection')),
  input: lazy(() => import('../components/business/InputSection')),
  toggle: lazy(() => import('../components/business/ToggleSection')),
  badge: lazy(() => import('../components/business/BadgeSection')),
  avatar: lazy(() => import('../components/business/AvatarSection')),
  table: lazy(() => import('../components/business/TableSection')),
  progress: lazy(() => import('../components/business/ProgressSection')),
  loading: lazy(() => import('../components/business/LoadingSection')),
  skeleton: lazy(() => import('../components/business/SkeletonSection')),
  tooltip: lazy(() => import('../components/business/TooltipSection')),
  modal: lazy(() => import('../components/business/ModalSection')),
};

/**
 * 校验区块组件是否存在
 * @param {string[]} requiredIds - 必需区块 id 列表
 * @returns {{ valid: boolean, missing: string[] }}
 */
export function validateComponents(requiredIds) {
  const missing = requiredIds.filter((id) => !SECTION_COMPONENTS[id]);
  return { valid: missing.length === 0, missing };
}

/**
 * 区块懒加载 Hook：基于 IntersectionObserver 的按需加载
 * @returns {{ loaded: Set<string>, visible: Set<string>,
 *   observe: (el: Element, id: string) => void,
 *   forceVisible: (id: string) => void }}
 */
export function useLazySections() {
  const [loaded, setLoaded] = useState(new Set());
  const [visible, setVisible] = useState(new Set());
  const loadedRef = useRef(new Set());
  const observerRef = useRef(null);

  // 保持 ref 与 state 同步（避免重渲染，observer 直接读 ref）
  const updateLoaded = (updater) => {
    setLoaded((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : prev;
      loadedRef.current = next;
      return next;
    });
  };

  // 首批自动加载区块（Button, Icon, Input）
  useEffect(() => {
    const initial = new Set(['button', 'icon', 'input']);
    loadedRef.current = initial;
    setVisible(initial);
    setLoaded(initial);
  }, []);

  /**
   * 观察某个区块元素
   * @param {Element} el - 区块 DOM 元素
   * @param {string} id - 区块 id
   */
  const observe = useCallback((el, id) => {
    if (!observerRef.current || loadedRef.current.has(id)) return;
    observerRef.current.observe(el);
  }, []);

  /**
   * 主动将某区块设为可见（侧边栏点击跳转）
   * @param {string} id - 区块 id
   */
  const forceVisible = useCallback((id) => {
    updateLoaded((prev) => (prev.has(id) ? prev : new Set([...prev, id])));
    setVisible((prev) => (prev.has(id) ? prev : new Set([...prev, id])));
  }, []);

  // Observer 只创建一次
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.section;
            updateLoaded((prev) => (prev.has(id) ? prev : new Set([...prev, id])));
            setVisible((prev) => (prev.has(id) ? prev : new Set([...prev, id])));
          }
        });
      },
      { rootMargin: '200px' }
    );
    return () => observerRef.current?.disconnect();
  }, []);

  return { loaded, visible, observe, forceVisible };
}

/**
 * 懒加载状态监控 Hook
 * @returns {{ loadedSections: Set<string>, failedSections: Set<string>,
 *   markLoaded: (id: string) => void, markFailed: (id: string) => void,
 *   isAllReady: (ids: string[]) => boolean }}
 */
export function useComponentLoadStatus() {
  const [loadedSections, setLoadedSections] = useState(new Set());
  const [failedSections, setFailedSections] = useState(new Set());

  /** 标记区块加载成功 */
  const markLoaded = useCallback((sectionId) => {
    setLoadedSections((prev) => new Set([...prev, sectionId]));
  }, []);

  /** 标记区块加载失败 */
  const markFailed = useCallback((sectionId) => {
    setFailedSections((prev) => new Set([...prev, sectionId]));
  }, []);

  /**
   * 是否全部就绪
   * @param {string[]} requiredIds - 所需区块 id
   * @returns {boolean}
   */
  const isAllReady = (requiredIds) => requiredIds.every((id) => loadedSections.has(id));

  return { loadedSections, failedSections, markLoaded, markFailed, isAllReady };
}
