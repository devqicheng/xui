// ============================================================
// stores/modalStore.jsx — 全局弹窗状态与 Provider
// 宪章 4.3：弹窗为共享/全局 UI 状态，统一收敛于 stores/。
// ============================================================
import { createContext, useContext, useState, useCallback, useRef } from 'react';
import PropTypes from 'prop-types';
import Modal from '../components/feedback/Modal';
import { Alert, Confirm } from '../components/feedback/ModalPresets';
import { MODAL_TYPES } from '../components/feedback/modalTypes';

// ============== Context ==============
const ModalContext = createContext(null);

// ============== ID 生成器 ==============
let modalIdCounter = 0;
const generateId = () => `modal_${++modalIdCounter}_${Date.now()}`;

// ============== 内部弹窗管理器 ==============
function ModalManager({ modals, onClose }) {
  return (
    <>
      {modals.map(modal => (        <Modal
          key={modal.id}
          open={modal.open}
          onClose={() => onClose(modal.id)}
          title={modal.title}
          content={modal.content}
          type={modal.type}
          icon={modal.icon}
          iconBg={modal.iconBg}
          iconColor={modal.iconColor}
          width={modal.width}
          maxWidth={modal.maxWidth}
          modal={modal.modal}
          maskClosable={modal.maskClosable}
          keyboard={modal.keyboard}
          showClose={modal.showClose}
          closeText={modal.closeText}
          primaryText={modal.primaryText}
          secondaryText={modal.secondaryText}
          primaryBtnStyle={modal.primaryBtnStyle}
          onPrimary={() => {
            modal.onPrimary?.();
            if (modal.closeOnPrimary !== false) {
              onClose(modal.id);
            }
          }}
          animation={modal.animation}
          transitionName={modal.transitionName}
          className={modal.className}
          style={modal.style}
          zIndex={modal.zIndex}
          bodyStyle={modal.bodyStyle}
          footer={modal.footer}
          draggable={modal.draggable}
        >
          {modal.children}
        </Modal>
      ))}
    </>
  );
}

ModalManager.propTypes = {
  /** 弹窗列表 */
  modals: PropTypes.array,
  /** 关闭回调 */
  onClose: PropTypes.func,
};

// ============== Alert/Confirm 弹窗管理器 ==============
function AlertConfirmManager({ alerts, confirms, onAlertClose, onConfirmClose, onConfirmConfirm: _onConfirmConfirm }) {
  return (
    <>
      {alerts.map(alert => (
        <Alert
          key={alert.id}
          open={alert.open}
          onClose={() => onAlertClose(alert.id)}
          type={alert.type}
          title={alert.title}
          content={alert.content}
          primaryText={alert.primaryText || '确定'}
          showClose={alert.showClose}
          maskClosable={alert.maskClosable}
          animation={alert.animation}
          zIndex={alert.zIndex}
        >
          {alert.children}
        </Alert>
      ))}
      {confirms.map(confirm => (
        <Confirm
          key={confirm.id}
          open={confirm.open}
          onClose={() => onConfirmClose(confirm.id)}
          onConfirm={() => {
            confirm.onConfirm?.();
            if (confirm.closeOnConfirm !== false) {
              onConfirmClose(confirm.id);
            }
          }}
          type={confirm.type}
          title={confirm.title}
          content={confirm.content}
          confirmText={confirm.confirmText || '确定'}
          cancelText={confirm.cancelText || '取消'}
          animation={confirm.animation}
          zIndex={confirm.zIndex}
        >
          {confirm.children}
        </Confirm>
      ))}
    </>
  );
}

AlertConfirmManager.propTypes = {
  /** Alert 列表 */
  alerts: PropTypes.array,
  /** Confirm 列表 */
  confirms: PropTypes.array,
  /** Alert 关闭回调 */
  onAlertClose: PropTypes.func,
  /** Confirm 关闭回调 */
  onConfirmClose: PropTypes.func,
  /** Confirm 确认回调 */
  onConfirmConfirm: PropTypes.func,
};

// ============== Provider ==============
export function ModalProvider({ children }) {
  const [modals, setModals] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [confirms, setConfirms] = useState([]);
  
  // z-index 堆栈管理
  const zIndexStackRef = useRef(9999);
  const getNextZIndex = useCallback(() => {
    zIndexStackRef.current += 1;
    return zIndexStackRef.current;
  }, []);

  // 关闭弹窗
  const closeModal = useCallback((id) => {
    setModals(prev => prev.filter(m => m.id !== id));
  }, []);

  // 关闭 Alert
  const closeAlert = useCallback((id) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  }, []);

  // 关闭 Confirm
  const closeConfirm = useCallback((id) => {
    setConfirms(prev => prev.filter(c => c.id !== id));
  }, []);

  // 打开弹窗（通用）
  const openModal = useCallback((options = {}) => {
    const id = generateId();
    const modal = {
      id,
      open: true,
      modal: true,
      animation: true,
      transitionName: 'modal',
      showClose: true,
      maskClosable: true,
      keyboard: true,
      closeOnPrimary: true,
      zIndex: getNextZIndex(),
      ...options,
    };
    setModals(prev => [...prev, modal]);
    return id;
  }, [getNextZIndex]);

  // Alert
  const alert = useCallback((options = {}) => {
    const id = generateId();
    const alertModal = {
      id,
      open: true,
      type: options.type || 'info',
      title: options.title,
      content: options.content,
      children: options.children,
      primaryText: options.primaryText || '确定',
      showClose: false,
      maskClosable: false,
      animation: true,
      zIndex: getNextZIndex(),
      ...options,
    };
    setAlerts(prev => [...prev, alertModal]);
    return id;
  }, [getNextZIndex]);

  // Confirm
  const confirm = useCallback((options = {}) => {
    const id = generateId();
    const confirmModal = {
      id,
      open: true,
      type: options.type || 'confirm',
      title: options.title,
      content: options.content,
      children: options.children,
      confirmText: options.confirmText || '确定',
      cancelText: options.cancelText || '取消',
      onConfirm: options.onConfirm,
      closeOnConfirm: options.closeOnConfirm !== false,
      animation: true,
      zIndex: getNextZIndex(),
      ...options,
    };
    setConfirms(prev => [...prev, confirmModal]);
    return id;
  }, [getNextZIndex]);

  // 便捷方法 - 错误提示
  const error = useCallback((content, title) => {
    return alert({ type: 'error', title, content });
  }, [alert]);

  // 便捷方法 - 成功提示
  const success = useCallback((content, title) => {
    return alert({ type: 'success', title, content });
  }, [alert]);

  // 便捷方法 - 警告提示
  const warning = useCallback((content, title) => {
    return alert({ type: 'warning', title, content });
  }, [alert]);

  // 便捷方法 - 信息提示
  const info = useCallback((content, title) => {
    return alert({ type: 'info', title, content });
  }, [alert]);

  // 便捷方法 - 确认询问
  const ask = useCallback((options) => {
    return confirm(options);
  }, [confirm]);

  const value = {
    // 核心方法
    openModal,
    closeModal,
    alert,
    confirm,
    
    // 便捷方法
    error,
    success,
    warning,
    info,
    ask,
    
    // 快捷语法糖
    alertError: (content, title) => error(content, title),
    alertSuccess: (content, title) => success(content, title),
    alertWarning: (content, title) => warning(content, title),
    alertInfo: (content, title) => info(content, title),
  };

  return (
    <ModalContext.Provider value={value}>
      {children}
      
      {/* 全局弹窗渲染 */}
      <ModalManager modals={modals} onClose={closeModal} />
      <AlertConfirmManager
        alerts={alerts}
        confirms={confirms}
        onAlertClose={closeAlert}
        onConfirmClose={closeConfirm}
        onConfirmConfirm={() => {}}
      />
    </ModalContext.Provider>
  );
}

ModalProvider.propTypes = {
  /** 子组件 */
  children: PropTypes.node,
};

// ============== Hook ==============
export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
}

// ============== 导出 ==============
export { MODAL_TYPES };
export default Modal;
