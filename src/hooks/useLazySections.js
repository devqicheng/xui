import { useState, useEffect, useRef, useCallback } from 'react';
import { lazy, Suspense } from 'react';

// Lazy-loaded section component map
export const SECTION_COMPONENTS = {
  button: lazy(() => import('../sections/ButtonDocSection')),
  icon: lazy(() => import('../sections/IconSection')),
  card: lazy(() => import('../sections/CardSection')),
  divider: lazy(() => import('../sections/DividerSection')),
  breadcrumb: lazy(() => import('../sections/BreadcrumbSection')),
  segment: lazy(() => import('../sections/SegmentSection')),
  input: lazy(() => import('../sections/InputSection')),
  toggle: lazy(() => import('../sections/ToggleSection')),
  badge: lazy(() => import('../sections/BadgeSection')),
  avatar: lazy(() => import('../sections/AvatarSection')),
  table: lazy(() => import('../sections/TableSection')),
  progress: lazy(() => import('../sections/ProgressSection')),
  loading: lazy(() => import('../sections/LoadingSection')),
  skeleton: lazy(() => import('../sections/SkeletonSection')),
  tooltip: lazy(() => import('../sections/TooltipSection')),
  modal: lazy(() => import('../sections/ModalSection')),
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
  const observerRef = useRef(null);

  // Track which sections should auto-load (first 3: Button, Icon, Input)
  useEffect(() => {
    const initial = new Set(['button', 'icon', 'input']);
    setVisible(initial);
    setLoaded(initial);
  }, []);

  const observe = useCallback((el, id) => {
    if (!observerRef.current || loaded.has(id)) return;
    observerRef.current.observe(el);
  }, [loaded]);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.dataset.section;
            if (!loaded.has(id)) {
              setLoaded(prev => new Set([...prev, id]));
              setVisible(prev => new Set([...prev, id]));
            }
          }
        });
      },
      { rootMargin: '200px' }
    );
    return () => observerRef.current?.disconnect();
  }, [loaded]);

  return { loaded, visible, observe };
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
