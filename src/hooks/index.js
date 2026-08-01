// ============================================================
// hooks/index.js — 自定义 Hooks 统一出口
// 宪章 3.1：hooks/ 目录提供统一导出。
// ============================================================
export { useLazySections, useComponentLoadStatus, SECTION_COMPONENTS, validateComponents } from './useLazySections';
export { useErrorReporter, useErrorBoundary } from './useErrorReporter';
