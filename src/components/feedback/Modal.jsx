import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import Icon from '../common/Icon';
import './Modal.css';

// ============== 内置类型预设 ==============
export const MODAL_TYPES = {
  error: {
    icon: 'xCircle',
    defaultTitle: '操作失败',
    iconBg: 'rgba(255, 107, 107, 0.15)',
    iconColor: '#ff6b6b',
    primaryBtnStyle: 'danger',
  },
  warning: {
    icon: 'alertCircle',
    defaultTitle: '警告',
    iconBg: 'rgba(255, 183, 77, 0.15)',
    iconColor: '#ffb74d',
    primaryBtnStyle: 'warning',
  },
  success: {
    icon: 'checkCircle',
    defaultTitle: '操作成功',
    iconBg: 'rgba(76, 175, 80, 0.15)',
    iconColor: '#66bb6a',
    primaryBtnStyle: 'success',
  },
  info: {
    icon: 'info',
    defaultTitle: '提示',
    iconBg: 'rgba(100, 181, 246, 0.15)',
    iconColor: '#64b5f6',
    primaryBtnStyle: 'primary',
  },
  confirm: {
    icon: 'help',
    defaultTitle: '确认操作',
    iconBg: 'rgba(156, 39, 176, 0.15)',
    iconColor: '#ce93d8',
    primaryBtnStyle: 'primary',
  },
};

// ============== Modal 组件 ==============
const Modal = ({
  // 基础
  open = false,
  onClose,
  title,
  children,
  type = 'info',

  // 尺寸
  width = 420,
  maxWidth = '90vw',

  // 模态设置
  modal = true,
  maskClosable = true,
  keyboard = true,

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
  primaryBtnStyle = 'primary',
  onPrimary,
  primaryBtnProps = {},

  // 动画
  animation = true,
  transitionName = 'modal',

  // 高级
  className = '',
  style = {},
  zIndex = 9999,
  bodyStyle = {},
  footer,

  // 拖拽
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
      requestAnimationFrame(() => {
        setAnimated(true);
      });
    } else {
      setAnimated(false);
      const timer = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [open]);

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

  const handleMaskClick = useCallback(
    (e) => {
      if (e.target === e.currentTarget && maskClosable) {
        onClose?.();
      }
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
        {/* Header */}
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
              <button className="modal-close" onClick={onClose} aria-label="关闭">
                <Icon name="x" size={16} />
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
  /** 关闭按钮文本 */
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

// ============== 便捷包装组件 ==============
const Alert = ({ open, onClose, type = 'info', title, content, ...props }) => {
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
};

Alert.propTypes = {
  open: PropTypes.bool,
  onClose: PropTypes.func,
  type: PropTypes.oneOf(['info', 'success', 'warning', 'error', 'confirm']),
  title: PropTypes.node,
  content: PropTypes.node,
};

const Confirm = ({
  open,
  onClose,
  onConfirm,
  type = 'confirm',
  title,
  content,
  confirmText = '确定',
  cancelText = '取消',
  ...props
}) => {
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
};

Confirm.propTypes = {
  open: PropTypes.bool,
  onClose: PropTypes.func,
  onConfirm: PropTypes.func,
  type: PropTypes.oneOf(['info', 'success', 'warning', 'error', 'confirm']),
  title: PropTypes.node,
  content: PropTypes.node,
  confirmText: PropTypes.string,
  cancelText: PropTypes.string,
};

export default Modal;
export { Alert, Confirm };