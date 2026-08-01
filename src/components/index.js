// ============================================================
// components/index.js — 可复用 UI 组件统一出口
// 宪章 3.1：components/ 下应有 index.js 统一导出。
// ============================================================

export { default as Button } from './common/Button';
export { default as Icon } from './common/Icon';
export { default as Navbar } from './common/Navbar';
export { default as WelcomeScreen } from './common/WelcomeScreen';
export { default as ErrorBoundary } from './common/ErrorBoundary';
export { default as ComponentShowcase } from './common/ComponentShowcase';
export { default as DocRenderer } from './common/DocRenderer';

export { default as Input } from './data-entry/Input';
export { default as Toggle } from './data-entry/Toggle';

export { default as Avatar } from './data-display/Avatar';
export { default as Badge } from './data-display/Badge';
export { default as Table } from './data-display/Table';

export { default as Loading } from './feedback/Loading';
export { default as Modal } from './feedback/Modal';
export { default as Progress } from './feedback/Progress';
export { default as Skeleton } from './feedback/Skeleton';
export { default as Tooltip } from './feedback/Tooltip';

export { default as Card } from './layout/Card';
export { default as Divider } from './layout/Divider';

export { default as Breadcrumb } from './navigation/Breadcrumb';
export { default as Segment } from './navigation/Segment';
