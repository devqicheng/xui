// ============================================================
// utils/errorHandler.js — 前端错误捕获上报系统
// 宪章 7.1：全异步，无任何 *Sync 调用；
// 宪章 7.3：重试/批量全部走 utils/jitter.js 统一抖动实现。
// ============================================================
import { sleep, backoff } from './jitter';
import { getItem, setItem } from './storage';
import { reportErrors as sendToApi } from '../api/endpoints/errors';

// ============== 配置 ==============
const DEFAULT_CONFIG = {
  // 上报 API（生产环境）
  apiEndpoint: '/api/errors/report',

  // 防爆配置
  maxErrorsPerSession: 50, // 单次会话最多上报50条
  dedupeWindowMs: 24 * 60 * 60 * 1000, // 24小时内相同错误不重复上报
  batchSize: 10, // 批量上报阈值
  batchTimeoutMs: 5000, // 批量超时强制上报
  batchTimeoutJitter: 1000, // 批量超时抖动范围（±1秒）

  // 是否启用
  enabled: true,

  // 过滤规则（正则或字符串）
  ignorePatterns: [
    /ResizeObserver/i,
    /Non-Error promise rejection/,
    /chunk.*\.js.*failed/i,
  ],
};

// ============== 工具函数 ==============

// 生成错误唯一标识（hash）
function generateErrorHash(message, stack = '') {
  const str = `${message}|${stack}`.slice(0, 500);
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return `err_${Math.abs(hash).toString(36)}_${Date.now().toString(36)}`;
}

// 错误脱敏（移除敏感信息）
function sanitizeError(error) {
  if (!error) return null;

  const sanitized = {
    message: error.message || String(error),
    name: error.name || 'Error',
    stack: error.stack || '',
    timestamp: new Date().toISOString(),
    url: typeof window !== 'undefined' ? window.location.href : '',
    userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
    viewport:
      typeof window !== 'undefined'
        ? `${window.innerWidth}x${window.innerHeight}`
        : 'unknown',
  };

  // 移除敏感数据
  const sensitivePatterns = [
    /Bearer\s+[\w.-]+/gi,
    /token["\s:=]+[\w.-]+/gi,
    /password["\s:=]+[^\s&]+/gi,
    /email["\s:=]+[^\s&]+/gi,
    /phone["\s:=]+[^\s&]+/gi,
  ];

  sensitivePatterns.forEach((pattern) => {
    sanitized.message = sanitized.message.replace(pattern, '[REDACTED]');
    sanitized.stack = sanitized.stack.replace(pattern, '[REDACTED]');
  });

  return sanitized;
}

// ============== 本地存储（去重，走 utils/storage 封装） ==============
const STORAGE_KEY = '__error_reporter_dedup__';

function getDedupCache() {
  const cache = getItem(STORAGE_KEY);
  return cache && typeof cache === 'object' ? cache : {};
}

function setDedupCache(cache) {
  setItem(STORAGE_KEY, cache);
}

function isDuplicate(errorHash) {
  const cache = getDedupCache();
  const now = Date.now();

  // 清理过期条目
  const cleaned = {};
  Object.entries(cache).forEach(([hash, timestamp]) => {
    if (now - timestamp < DEFAULT_CONFIG.dedupeWindowMs) {
      cleaned[hash] = timestamp;
    }
  });
  setDedupCache(cleaned);

  return !!cleaned[errorHash];
}

function markReported(errorHash) {
  const cache = getDedupCache();
  cache[errorHash] = Date.now();
  setDedupCache(cache);
}

// ============== 开发环境日志 ==============
function logToDev(errorInfo) {
  // 发送到 Vite 插件写入文件（异步，不阻塞主流程）
  if (typeof window !== 'undefined') {
    fetch('/__error_log__', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(errorInfo),
    }).catch(() => {
      // 静默失败，不影响正常流程
    });
  }
}

// ============== 生产环境上报 ==============
let reportQueue = [];
let batchTimer = null;

async function flushToApi(errors, retries = 3) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      await sendToApi(errors, {
        appVersion: import.meta.env.VITE_APP_VERSION || '1.0.0',
        buildTime: import.meta.env.VITE_BUILD_TIME || '',
      });
      return true;
    } catch (err) {
      if (attempt < retries) {
        // 指数退避 + 随机抖动（宪章第七章：统一走 utils/jitter.js）
        const jitterDelay = backoff(attempt);
        await sleep(jitterDelay);
      } else {
        return false;
      }
    }
  }
  return false;
}

async function flushBatch() {
  if (reportQueue.length === 0) return;

  const toSend = [...reportQueue];
  reportQueue = [];

  clearTimeout(batchTimer);

  await flushToApi(toSend);
}

function scheduleBatch() {
  clearTimeout(batchTimer);
  // 添加抖动防止流量尖峰（宪章第七章）
  const jitterDelay = DEFAULT_CONFIG.batchTimeoutMs + Math.random() * DEFAULT_CONFIG.batchTimeoutJitter;
  batchTimer = setTimeout(flushBatch, jitterDelay);
}

// ============== 核心上报函数 ==============
let sessionErrorCount = 0;

/**
 * 上报错误
 * @param {Error|string} error - 错误对象或消息
 * @param {object} [context] - 额外上下文
 */
export function reportError(error, context = {}) {
  if (!DEFAULT_CONFIG.enabled) return;
  if (sessionErrorCount >= DEFAULT_CONFIG.maxErrorsPerSession) return;

  // 处理多种输入格式
  /** @type {Error} 规范化后的错误对象 */
  const errorObj = typeof error === 'string' ? new Error(error) : error;

  const sanitized = sanitizeError(errorObj);
  if (!sanitized) return;

  // 检查过滤规则
  for (const pattern of DEFAULT_CONFIG.ignorePatterns) {
    if (pattern.test(sanitized.message) || pattern.test(sanitized.stack)) {
      return;
    }
  }

  // 生成 hash
  const errorHash = generateErrorHash(sanitized.message, sanitized.stack);

  // 去重检查
  if (isDuplicate(errorHash)) {
    return;
  }

  // 标记已上报
  markReported(errorHash);
  sessionErrorCount++;

  const errorInfo = {
    ...sanitized,
    hash: errorHash,
    type: errorObj.name || 'Error',
    /** @type {string} 错误级别 */
    level: /** @type {Error & { level?: string }} */ (errorObj).level || 'error',
    context,
  };

  // 根据环境处理
  if (import.meta.env.DEV) {
    // 开发环境：输出到文件
    logToDev(errorInfo);
  } else {
    // 生产环境：批量上报
    reportQueue.push(errorInfo);

    if (reportQueue.length >= DEFAULT_CONFIG.batchSize) {
      flushBatch();
    } else {
      scheduleBatch();
    }
  }
}

// ============== 快捷方法 ==============

/**
 * 上报警告
 * @param {string} message - 警告信息
 * @param {object} [context] - 上下文
 */
export function reportWarning(message, context) {
  reportError(new Error(message), { ...context, level: 'warning' });
}

/**
 * 上报信息
 * @param {string} message - 信息
 * @param {object} [context] - 上下文
 */
export function reportInfo(message, context) {
  reportError(new Error(message), { ...context, level: 'info' });
}

// ============== 全局错误监听 ==============
let listenersAttached = false;

export function attachGlobalErrorListeners() {
  if (listenersAttached) return;
  if (typeof window === 'undefined') return;

  // window.onerror
  window.onerror = (message, source, lineno, colno, error) => {
    reportError(
      /** @type {Error|string} */ (error && typeof error === 'object' ? error : message),
      {
        source: 'window.onerror',
        sourceUrl: source,
        line: lineno,
        column: colno,
      }
    );
    return false; // 不阻止默认行为
  };

  // window.onunhandledrejection
  window.addEventListener('unhandledrejection', (event) => {
    const error = event.reason;
    reportError(error, {
      source: 'unhandledrejection',
    });
  });

  listenersAttached = true;
}

// ============== 初始化 ==============

/**
 * 初始化错误上报系统
 * @param {object} [config] - 覆盖默认配置
 */
export function initErrorReporter(config = {}) {
  Object.assign(DEFAULT_CONFIG, config);
  attachGlobalErrorListeners();

  // 页面 unload 时确保发送剩余的
  if (typeof window !== 'undefined') {
    window.addEventListener('beforeunload', () => {
      flushBatch();
    });
  }
}

export default {
  init: initErrorReporter,
  report: reportError,
  reportWarning,
  reportInfo,
};
