// ============================================================
// components/common/ErrorBoundary.jsx — 错误边界组件
// 注：错误边界是 React 官方要求必须使用 class 的例外场景，
// 其余组件一律函数式（宪章 4.1）。
// ============================================================
import { Component } from 'react';
import PropTypes from 'prop-types';
import { reportError } from '../../utils/errorHandler';
import './ErrorBoundary.css';

// ============== ErrorBoundary Props ==============
/*
  <ErrorBoundary
    fallback={<div>出错了</div>}
    onError={(error, errorInfo) => {}}
    level="page" | "section" | "component"
  >
    <YourComponent />
  </ErrorBoundary>
*/

// ============== ErrorBoundary 组件 ==============
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // 上报错误
    reportError(error, {
      source: 'React.ErrorBoundary',
      componentStack: errorInfo.componentStack,
      level: this.props.level || 'component',
    });

    // 调用自定义错误回调
    this.props.onError?.(error, errorInfo);
  }

  handleReload = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.reload();
  };

  handleDismiss = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    const { hasError, error } = this.state;
    const { fallback, children, showError = true } = this.props;

    if (hasError) {
      // 自定义 fallback
      if (fallback) {
        return fallback;
      }

      // 默认错误 UI
      if (!showError) {
        return null;
      }

      return (
        <div className="error-boundary">
          <div className="error-boundary-inner">
            <div className="error-boundary-icon">⚠️</div>
            <h3 className="error-boundary-title">组件渲染出错</h3>
            <p className="error-boundary-message">
              {error?.message || '发生了未知错误'}
            </p>
            
            <div className="error-boundary-actions">
              <button 
                className="error-boundary-btn error-boundary-btn--reload"
                onClick={this.handleReload}
              >
                🔄 重新加载
              </button>
              <button 
                className="error-boundary-btn error-boundary-btn--dismiss"
                onClick={this.handleDismiss}
              >
                忽略
              </button>
            </div>

            {/* 开发环境显示堆栈 */}
            {import.meta.env.DEV && error?.stack && (
              <details className="error-boundary-stack">
                <summary>错误堆栈</summary>
                <pre>{error.stack}</pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return children;
  }
}

ErrorBoundary.propTypes = {
  /** 自定义错误 UI */
  fallback: PropTypes.node,
  /** 错误回调（error, errorInfo） */
  onError: PropTypes.func,
  /** 错误级别：page / section / component */
  level: PropTypes.oneOf(['page', 'section', 'component']),
  /** 是否显示默认错误 UI */
  showError: PropTypes.bool,
  /** 子组件 */
  children: PropTypes.node,
};

// ============== 便捷包装组件 ==============

// 页面级错误边界
export function PageErrorBoundary({ children, ...props }) {
  return (
    <ErrorBoundary
      level="page"
      showError={true}
      {...props}
    >
      {children}
    </ErrorBoundary>
  );
}

PageErrorBoundary.propTypes = {
  /** 子组件 */
  children: PropTypes.node,
};

// Section 级错误边界（不会整个页面崩溃）
export function SectionErrorBoundary({ children, ...props }) {
  return (
    <ErrorBoundary
      level="section"
      showError={true}
      fallback={
        <div className="section-error-fallback">
          <p>此部分内容加载失败</p>
        </div>
      }
      {...props}
    >
      {children}
    </ErrorBoundary>
  );
}

SectionErrorBoundary.propTypes = {
  /** 子组件 */
  children: PropTypes.node,
};
