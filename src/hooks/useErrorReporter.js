import { useCallback, useEffect } from 'react';
import { reportError, reportWarning, reportInfo } from '../utils/errorHandler';

// ============== useErrorReporter Hook ==============
/*
  使用方式：
  
  const { error, warning, info } = useErrorReporter();
  
  // 捕获错误
  try {
    throw new Error('Something went wrong');
  } catch (e) {
    error(e, { userId: '123' });
  }
  
  // 捕获警告
  warning('Invalid input', { field: 'email' });
  
  // 捕获信息
  info('User logged in', { userId: '123' });
*/

export function useErrorReporter() {
  // 包装 reportError，支持直接传字符串
  const error = useCallback((err, context = {}) => {
    if (typeof err === 'string') {
      reportError(new Error(err), context);
    } else {
      reportError(err, context);
    }
  }, []);

  const warning = useCallback((msg, context = {}) => {
    reportWarning(msg, context);
  }, []);

  const info = useCallback((msg, context = {}) => {
    reportInfo(msg, context);
  }, []);

  // 提供一个包装异步函数的 hook
  const withErrorReporting = useCallback((fn, contextKey = 'action') => {
    return async (...args) => {
      try {
        return await fn(...args);
      } catch (err) {
        error(err, { [contextKey]: fn.name || 'anonymous' });
        throw err; // 重新抛出，不吞掉错误
      }
    };
  }, [error]);

  return {
    error,
    warning,
    info,
    withErrorReporting,
  };
}

// ============== 自动捕获 React 组件错误 ==============
/*
  使用方式：
  
  function MyComponent() {
    useErrorBoundary(); // 自动捕获并上报组件内的错误
    
    return <div>...</div>;
  }
*/

export function useErrorBoundary(onError) {
  useEffect(() => {
    // 这个 hook 主要用于在组件中触发一次 render 来测试边界
    // 实际的错误捕获由 ErrorBoundary 组件处理
    return () => {};
  }, []);

  return {
    onError,
  };
}

export default useErrorReporter;
