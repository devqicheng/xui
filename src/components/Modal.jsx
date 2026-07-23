import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import './Modal.css';

// ============== 内置类型预设 ==============
export const MODAL_TYPES = {
  error: {
    icon: '❌',
    defaultTitle: '操作失败',
    iconBg: 'rgba(255, 107, 107, 0.15)',
    iconColor: '#ff6b6b',
    primaryBtnStyle: 'danger',
  },
  warning: {
    icon: '⚠️',
    defaultTitle: '警告',
    iconBg: 'rgba(255, 183, 77, 0.15)',
    iconColor: '#ffb74d',
    primaryBtnStyle: 'warning',
  },
  success: {
    icon: '✅',
    defaultTitle: '操作成功',
    iconBg: 'rgba(76, 175, 80, 0.15)',
    iconColor: '#66bb6a',
    primaryBtnStyle: 'success',
  },
  info: {
    icon: 'ℹ️',
    defaultTitle: '提示',
    iconBg: 'rgba(100, 181, 246, 0.15)',
    iconColor: '#64b5f6',
    primaryBtnStyle: 'primary',
  },
  confirm: {
    icon: '🤔',
    defaultTitle: '确认操作',
    iconBg: 'rgba(156, 39, 176, 0.15)',
    iconColor: '#ce93d8',
    primaryBtnStyle: 'primary',
  },
};

// ============== 图标配置 ==============
const ICONS = {
  close: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  ),
  info: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="16" x2="12" y2="12"/>
      <line x1="12" y1="8" x2="12.01" y2="8"/>
    </svg>
  ),
  success: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
  ),
  warning: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13"/>
      <line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  ),
  error: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <line x1="15" y1="9" x2="9" y2="15"/>
      <line x1="9" y1="9" x2="15" y2="15"/>
    </svg>
  ),
  confirm: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
      <line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  ),
};

// ============== Modal 组件 ==============
export default function Modal({
  // 基础
  open = false,
  onClose,
  title,
  children,
  type = 'info', // info | success | warning | error | confirm | custom
  
  // 尺寸
  width = 420,
  maxWidth = '90vw',
  
  // 模态设置
  modal = true, // true = 模态(遮罩)，false = 非模态(无遮罩)
  maskClosable = true, // 点击遮罩是否关闭
  keyboard = true, // ESC 键是否关闭
  
  // 内容
  icon,
  iconBg,
  iconColor,
  content,
  
  // 按钮
  showClose = true,
  closeText = '关闭',
  primaryText = '确定',
  secondaryText,
  primaryBtnStyle = 'primary', // primary | danger | success | warning | secondary
  onPrimary,
  primaryBtnProps = {},
  
  // 动画
  animation = true,
  transitionName = 'modal', // modal | drawer | center
  
  // 高级
  className = '',
  style = {},
  zIndex = 9999,
  bodyStyle = {},
  footer,
  
  // 拖拽（非模态时可用）
  draggable = false,
}) {
  const [visible, setVisible] = useState(false);
  const [animated, setAnimated] = useState(false);
  const modalRef = useRef(null);
  const dragStartRef = useRef(null);

  // 预设配置
  const preset = MODAL_TYPES[type] || MODAL_TYPES.info;
  const finalIcon = icon || ICONS[type] || ICONS.info;
  const finalIconBg = iconBg || preset.iconBg;
  const finalIconColor = iconColor || preset.iconColor;
  const finalTitle = title || preset.defaultTitle;

  // 动画类名
  const transitionClass = useMemo(() => {
    if (!animation) return '';
    if (transitionName === 'drawer') return 'modal-drawer';
    if (transitionName === 'center') return 'modal-center';
    return 'modal-fade';
  }, [animation, transitionName]);

  // 控制显隐
  useEffect(() => {
    if (open) {
      setVisible(true);
      requestAnimationFrame(() => {
        setAnimated(true);
      });
    } else {
      setAnimated(false);
      const timer = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [open]);

  // ESC 键盘关闭
  useEffect(() => {
    if (!keyboard || !open || !modal) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keyboard, open, modal, onClose]);

  // 遮罩点击
  const handleMaskClick = useCallback((e) => {
    if (e.target === e.currentTarget && maskClosable) {
      onClose?.();
    }
  }, [maskClosable, onClose]);

  // 拖拽逻辑
  const handleDragStart = useCallback((e) => {
    if (!draggable || modal) return;
    e.preventDefault();
    dragStartRef.current = {
      x: e.clientX - modalRef.current.offsetLeft,
      y: e.clientY - modalRef.current.offsetTop,
    };
    
    const handleMouseMove = (moveEvent) => {
      if (!dragStartRef.current) return;
      const left = moveEvent.clientX - dragStartRef.current.x;
      const top = moveEvent.clientY - dragStartRef.current.y;
      modalRef.current.style.left = `${left}px`;
      modalRef.current.style.top = `${top}px`;
      modalRef.current.style.transform = 'none';
    };
    
    const handleMouseUp = () => {
      dragStartRef.current = null;
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, [draggable, modal]);

  if (!visible) return null;

  const modalStyle = {
    width: typeof width === 'number' ? `${width}px` : width,
    maxWidth,
    zIndex,
    ...style,
  };

  const modalClass = [
    'modal',
    !modal && 'modal--non-modal',
    animated && 'modal--visible',
    draggable && !modal && 'modal--draggable',
    transitionClass,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div
      className={`modal-root ${modal ? 'modal-root--masked' : 'modal-root--float'}`}
      onClick={modal ? handleMaskClick : undefined}
      role="dialog"
      aria-modal={modal}
      style={{ zIndex }}
    >
      <div
        ref={modalRef}
        className={modalClass}
        style={modalStyle}
        onMouseDown={handleDragStart}
      >
        {/* Header */}
        {(title || showClose) && (
          <div className="modal-header">
            <div className="modal-header-content">
              {icon !== null && (
                <span 
                  className="modal-icon" 
                  style={{ background: finalIconBg, color: finalIconColor }}
                >
                  {finalIcon}
                </span>
              )}
              <span className="modal-title">{finalTitle}</span>
            </div>
            {showClose && (
              <button
                className="modal-close"
                onClick={onClose}
                aria-label="关闭"
              >
                {ICONS.close}
              </button>
            )}
          </div>
        )}

        {/* Body */}
        <div className="modal-body" style={bodyStyle}>
          {children || content}
        </div>

        {/* Footer */}
        {(primaryText || secondaryText || footer) && (
          <div className="modal-footer">
            {footer || (
              <>
                {secondaryText && (
                  <button
                    className="modal-btn modal-btn--secondary"
                    onClick={onClose}
                  >
                    {secondaryText}
                  </button>
                )}
                {primaryText && (
                  <button
                    className={`modal-btn modal-btn--${primaryBtnStyle}`}
                    onClick={onPrimary || onClose}
                    {...primaryBtnProps}
                  >
                    {primaryText}
                  </button>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ============== 便捷包装组件 ==============

// Alert 警告框（只有一个确定按钮）
export function Alert({
  open,
  onClose,
  type = 'info',
  title,
  content,
  ...props
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      type={type}
      title={title}
      content={content}
      secondaryText={null}
      showClose={false}
      maskClosable={false}
      {...props}
    />
  );
}

// Confirm 确认框（确定 + 取消）
export function Confirm({
  open,
  onClose,
  onConfirm,
  type = 'confirm',
  title,
  content,
  confirmText = '确定',
  cancelText = '取消',
  ...props
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      type={type}
      title={title}
      content={content}
      primaryText={confirmText}
      secondaryText={cancelText}
      onPrimary={onConfirm}
      {...props}
    />
  );
}
