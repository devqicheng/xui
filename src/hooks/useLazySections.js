import { useState, useEffect, useRef, useCallback } from 'react';
import { lazy, Suspense } from 'react';

// Lazy-loaded section component map
export const SECTION_COMPONENTS = {
  button: lazy(() => import('../components/docs/ButtonDocSection')),
  icon: lazy(() => import('../components/docs/IconSection')),
  card: lazy(() => import('../components/docs/CardSection')),
  divider: lazy(() => import('../components/docs/DividerSection')),
  breadcrumb: lazy(() => import('../components/docs/BreadcrumbSection')),
  segment: lazy(() => import('../components/docs/SegmentSection')),
  input: lazy(() => import('../components/docs/InputSection')),
  toggle: lazy(() => import('../components/docs/ToggleSection')),
  badge: lazy(() => import('../components/docs/BadgeSection')),
  avatar: lazy(() => import('../components/docs/AvatarSection')),
  table: lazy(() => import('../components/docs/TableSection')),
  progress: lazy(() => import('../components/docs/ProgressSection')),
  loading: lazy(() => import('../components/docs/LoadingSection')),
  skeleton: lazy(() => import('../components/docs/SkeletonSection')),
  tooltip: lazy(() => import('../components/docs/TooltipSection')),
  modal: lazy(() => import('../components/docs/ModalSection')),
};

// 验证组件是否存在
export function validateComponents(requiredIds) {
  const missing = requiredIds.filter(id => !SECTION_COMPONENTS[id]);
  return { valid: missing.length === 0, missing };
}

// Track which sections have been loaded
export function useLazySections() {
  const [loaded, setLoaded] = useState(new Set());
  const [visible, setVisible] = useState(new Set());
  const loadedRef = useRef(new Set());
  const observerRef = useRef(null);

  // Keep ref in sync with state (no re-render, observer reads it)
  const updateLoaded = (updater) => {
    setLoaded(prev => {
      const next = typeof updater === 'function' ? updater(prev) : prev;
      loadedRef.current = next;
      return next;
    });
  };

  // Track which sections should auto-load (first 3: Button, Icon, Input)
  useEffect(() => {
    const initial = new Set(['button', 'icon', 'input']);
    loadedRef.current = initial;
    setVisible(initial);
    setLoaded(initial);
  }, []);

  const observe = useCallback((el, id) => {
    if (!observerRef.current || loadedRef.current.has(id)) return;
    observerRef.current.observe(el);
  }, []);

  // 主动将某个 section 设为 visible（侧边栏点击跳转时调用）
  const forceVisible = useCallback((id) => {
    updateLoaded(prev => prev.has(id) ? prev : new Set([...prev, id]));
    setVisible(prev => prev.has(id) ? prev : new Set([...prev, id]));
  }, []);

  // Observer 只创建一次，不依赖 loaded
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.section;
            updateLoaded(prev => prev.has(id) ? prev : new Set([...prev, id]));
            setVisible(prev => prev.has(id) ? prev : new Set([...prev, id]));
          }
        });
      },
      { rootMargin: '200px' }
    );
    return () => observerRef.current?.disconnect();
  }, []);

  return { loaded, visible, observe, forceVisible };
}

// 懒加载状态监控 hook
export function useComponentLoadStatus() {
  const [loadedSections, setLoadedSections] = useState(new Set());
  const [failedSections, setFailedSections] = useState(new Set());

  const markLoaded = useCallback((sectionId) => {
    setLoadedSections(prev => new Set([...prev, sectionId]));
  }, []);

  const markFailed = useCallback((sectionId) => {
    setFailedSections(prev => new Set([...prev, sectionId]));
  }, []);

  return {
    loadedSections,
    failedSections,
    markLoaded,
    markFailed,
    isAllReady: (requiredIds) => requiredIds.every(id => loadedSections.has(id)),
  };
}
