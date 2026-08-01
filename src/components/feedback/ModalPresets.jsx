// ============================================================
// components/feedback/ModalPresets.jsx — Modal 便捷包装组件
// 宪章 4.1：Alert / Confirm 拆分自 Modal.jsx，单一职责。
// ============================================================
import PropTypes from 'prop-types'
import Modal from './Modal'

/**
 * Alert 便捷弹窗：单按钮信息提示
 * @param {object} props - 组件属性
 * @returns {JSX.Element}
 */
const Alert = ({ open, onClose, type = 'info', title, content, ...props }) => (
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
)

Alert.propTypes = {
  /** 是否打开 */
  open: PropTypes.bool,
  /** 关闭回调 */
  onClose: PropTypes.func,
  /** 预置类型 */
  type: PropTypes.oneOf(['info', 'success', 'warning', 'error', 'confirm']),
  /** 标题 */
  title: PropTypes.node,
  /** 内容 */
  content: PropTypes.node,
}

/**
 * Confirm 确认弹窗：确定/取消双按钮
 * @param {object} props - 组件属性
 * @returns {JSX.Element}
 */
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
}) => (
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
)

Confirm.propTypes = {
  /** 是否打开 */
  open: PropTypes.bool,
  /** 关闭回调 */
  onClose: PropTypes.func,
  /** 确认回调 */
  onConfirm: PropTypes.func,
  /** 预置类型 */
  type: PropTypes.oneOf(['info', 'success', 'warning', 'error', 'confirm']),
  /** 标题 */
  title: PropTypes.node,
  /** 内容 */
  content: PropTypes.node,
  /** 确定按钮文本 */
  confirmText: PropTypes.string,
  /** 取消按钮文本 */
  cancelText: PropTypes.string,
}

export { Alert, Confirm }
