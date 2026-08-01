// ============================================================
// hooks/useErrorReporter.js — 错误上报业务 Hook
// 宪章 4.2：自定义 Hook 以 use 前缀命名，副作用正确清理；
// 宪章 9：导出 Hook 必须编写 JSDoc。
// ============================================================
import { useCallback, useEffect } from 'react';
import { reportError, reportWarning, reportInfo } from '../utils/errorHandler';

/**
 * 错误上报 Hook：包装上报方法，支持字符串/Error/包装异步函数
 * @returns {{ error: (err: Error|string, context?: object) => void,
 *   warning: (msg: string, context?: object) => void,
 *   info: (msg: string, context?: object) => void,
 *   withErrorReporting: (fn: Function, contextKey?: string) => Function }}
 */
export function useErrorReporter() {
  /** 上报错误（支持字符串与 Error） */
  const error = useCallback((err, context = {}) => {
    if (typeof err === 'string') {
      reportError(new Error(err), context);
    } else {
      reportError(err, context);
    }
  }, []);

  /** 上报警告 */
  const warning = useCallback((msg, context = {}) => {
    reportWarning(msg, context);
  }, []);

  /** 上报信息 */
  const info = useCallback((msg, context = {}) => {
    reportInfo(msg, context);
  }, []);

  /**
   * 包装异步函数：失败自动上报并重新抛出
   * @param {Function} fn - 待包装的异步函数
   * @param {string} [contextKey='action'] - 上下文中动作名
   * @returns {Function} 包装后的异步函数
   */
  const withErrorReporting = useCallback(
    (fn, contextKey = 'action') =>
      async (...args) => {
        try {
          return await fn(...args);
        } catch (err) {
          error(err, { [contextKey]: fn.name || 'anonymous' });
          throw err; // 重新抛出，不吞掉错误
        }
      },
    [error]
  );

  return { error, warning, info, withErrorReporting };
}

/**
 * 组件错误边界辅助 Hook（配合 ErrorBoundary 组件使用）
 * @param {Function} [onError] - 错误回调
 * @returns {{ onError: Function | undefined }}
 */
export function useErrorBoundary(onError) {
  useEffect(() => {
    // 实际的错误捕获由 ErrorBoundary 组件处理
    return () => {};
  }, [onError]);

  return { onError };
}

export default useErrorReporter;
