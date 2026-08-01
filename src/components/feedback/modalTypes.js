// ============================================================
// components/feedback/modalTypes.js — Modal 预置类型配置
// 宪章 4.1：拆分自 Modal.jsx，保持单一职责（<200 行）。
// 宪章 5.1：图标色引用 CSS 变量（theme.css 令牌），禁止硬编码色值。
// ============================================================

/**
 * Modal 内置类型预设（图标、标题、配色、按钮风格）
 * 图标色使用 theme.css 定义的语义变量，跟随主题切换。
 */
export const MODAL_TYPES = {
  error: {
    icon: 'x',
    defaultTitle: '操作失败',
    iconBg: 'var(--danger-light, rgba(255, 107, 107, 0.15))',
    iconColor: 'var(--danger, #ff6b6b)',
    primaryBtnStyle: 'danger',
  },
  warning: {
    icon: 'alertCircle',
    defaultTitle: '警告',
    iconBg: 'var(--warning-light, rgba(255, 183, 77, 0.15))',
    iconColor: 'var(--warning, #ffb74d)',
    primaryBtnStyle: 'warning',
  },
  success: {
    icon: 'checkCircle',
    defaultTitle: '操作成功',
    iconBg: 'var(--success-light, rgba(76, 175, 80, 0.15))',
    iconColor: 'var(--success, #66bb6a)',
    primaryBtnStyle: 'success',
  },
  info: {
    icon: 'info',
    defaultTitle: '提示',
    iconBg: 'var(--accent-light, rgba(100, 181, 246, 0.15))',
    iconColor: 'var(--accent, #64b5f6)',
    primaryBtnStyle: 'primary',
  },
  confirm: {
    icon: 'help',
    defaultTitle: '确认操作',
    iconBg: 'var(--accent2-light, rgba(156, 39, 176, 0.15))',
    iconColor: 'var(--accent2, #ce93d8)',
    primaryBtnStyle: 'primary',
  },
};

export default MODAL_TYPES;
