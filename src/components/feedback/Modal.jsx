// ============================================================
// components/feedback/Modal.jsx — 通用弹窗组件
// 宪章 4.1：函数组件 + Hooks，PropTypes 校验，单一职责。
// 类型预设（MODAL_TYPES）见 modalTypes.js，
// Alert/Confirm 便捷包装见 ModalPresets.jsx。
// ============================================================
import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import Icon from '../common/Icon';
import { MODAL_TYPES } from './modalTypes';
import './Modal.css';

/**
 * 通用弹窗组件（支持模态/非模态、拖拽、键盘关闭、多种动画）
 * @param {object} props - 组件属性
 * @returns {JSX.Element|null}
 */
const Modal = ({
  open = false,
  onClose,
  title,
  children,
  type = 'info',
  width = 420,
  maxWidth = '90vw',
  modal = true,
  maskClosable = true,
  keyboard = true,
  icon,
  iconBg,
  iconColor,
  content,
  showClose = true,
  closeText = '关闭',
  primaryText = '确定',
  secondaryText,
  primaryBtnStyle = 'primary',
  onPrimary,
  primaryBtnProps = {},
  animation = true,
  transitionName = 'modal',
  className = '',
  style = {},
  zIndex = 9999,
  bodyStyle = {},
  footer,
  draggable = false,
}) => {
  const [visible, setVisible] = useState(false);
  const [animated, setAnimated] = useState(false);
  const modalRef = useRef(null);
  const dragStartRef = useRef(null);

  const preset = MODAL_TYPES[type] || MODAL_TYPES.info;
  const finalIcon = icon || preset.icon;
  const finalIconBg = iconBg || preset.iconBg;
  const finalIconColor = iconColor || preset.iconColor;
  const finalTitle = title || preset.defaultTitle;

  const transitionClass = useMemo(() => {
    if (!animation) return '';
    if (transitionName === 'drawer') return 'modal-drawer';
    if (transitionName === 'center') return 'modal-center';
    return 'modal-fade';
  }, [animation, transitionName]);

  useEffect(() => {
    if (open) {
      setVisible(true);
      requestAnimationFrame(() => setAnimated(true));
    } else {
      setAnimated(false);
      const timer = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!keyboard || !open || !modal) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keyboard, open, modal, onClose]);

  const handleMaskClick = useCallback(
    (e) => {
      if (e.target === e.currentTarget && maskClosable) onClose?.();
    },
    [maskClosable, onClose]
  );

  const handleDragStart = useCallback(
    (e) => {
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
    },
    [draggable, modal]
  );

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
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={`modal-root ${modal ? 'modal-root--masked' : 'modal-root--float'}`}
      onClick={modal ? handleMaskClick : undefined}
      role="dialog"
      aria-modal={modal}
      style={{ zIndex }}
    >
      <div ref={modalRef} className={modalClass} style={modalStyle} onMouseDown={handleDragStart}>
        {(title || showClose) && (
          <div className="modal-header">
            <div className="modal-header-content">
              {icon !== null && (
                <span className="modal-icon" style={{ background: finalIconBg, color: finalIconColor }}>
                  <Icon name={finalIcon} size={20} />
                </span>
              )}
              <span className="modal-title">{finalTitle}</span>
            </div>
            {showClose && (
              <button className="modal-close" onClick={onClose} aria-label={closeText}>
                <Icon name="x" size={16} />
              </button>
            )}
          </div>
        )}

        <div className="modal-body" style={bodyStyle}>
          {children || content}
        </div>

        {(primaryText || secondaryText || footer) && (
          <div className="modal-footer">
            {footer || (
              <>
                {secondaryText && (
                  <button className="modal-btn modal-btn--secondary" onClick={onClose}>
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
};

Modal.propTypes = {
  /** 是否打开 */
  open: PropTypes.bool,
  /** 关闭回调 */
  onClose: PropTypes.func,
  /** 标题 */
  title: PropTypes.node,
  /** 内容 */
  children: PropTypes.node,
  /** 预置类型 */
  type: PropTypes.oneOf(['info', 'success', 'warning', 'error', 'confirm', 'custom']),
  /** 宽度 */
  width: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  /** 最大宽度 */
  maxWidth: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  /** 是否模态（遮罩） */
  modal: PropTypes.bool,
  /** 点击遮罩关闭 */
  maskClosable: PropTypes.bool,
  /** ESC 键关闭 */
  keyboard: PropTypes.bool,
  /** 自定义图标名称 */
  icon: PropTypes.string,
  /** 图标背景色 */
  iconBg: PropTypes.string,
  /** 图标颜色 */
  iconColor: PropTypes.string,
  /** 内容文本 */
  content: PropTypes.node,
  /** 显示关闭按钮 */
  showClose: PropTypes.bool,
  /** 关闭按钮 aria-label */
  closeText: PropTypes.string,
  /** 主按钮文本 */
  primaryText: PropTypes.string,
  /** 次按钮文本 */
  secondaryText: PropTypes.string,
  /** 主按钮样式 */
  primaryBtnStyle: PropTypes.oneOf(['primary', 'danger', 'success', 'warning', 'secondary']),
  /** 主按钮点击回调 */
  onPrimary: PropTypes.func,
  /** 主按钮额外属性 */
  primaryBtnProps: PropTypes.object,
  /** 动画开关 */
  animation: PropTypes.bool,
  /** 动画类型 */
  transitionName: PropTypes.oneOf(['modal', 'drawer', 'center']),
  /** 自定义类名 */
  className: PropTypes.string,
  /** 自定义样式 */
  style: PropTypes.object,
  /** z-index */
  zIndex: PropTypes.number,
  /** 内容区样式 */
  bodyStyle: PropTypes.object,
  /** 自定义底部 */
  footer: PropTypes.node,
  /** 可拖拽 */
  draggable: PropTypes.bool,
};

export default Modal;
