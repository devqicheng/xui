// ============== 前端错误捕获上报系统 ==============

// ============== Jitter 工具（宪章第七章：异步与非阻塞规范） ==============

/**
 * 睡眠 Promise
 * @param {number} ms - 毫秒
 */
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * 生成 [0, max] 范围内的随机数
 * @param {number} max
 */
const random = (max) => Math.random() * max;

/**
 * 完全抖动（Full Jitter）- 在 [0, cap] 内随机
 * @param {number} attempt - 重试次数
 * @param {number} base - 基础延迟（默认 500ms）
 * @param {number} cap - 上限（默认 8000ms）
 */
const backoffWithJitter = (attempt, base = 500, cap = 8000) => {
  const exponentialDelay = Math.min(base * 2 ** attempt, cap);
  return random(exponentialDelay);
};

// ============== 配置 ==============
const DEFAULT_CONFIG = {
  // 上报 API（生产环境）
  apiEndpoint: '/api/errors/report',

  // 开发环境本地日志目录
  devLogDir: './logs',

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
    hash = ((hash << 5) - hash) + char;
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
    viewport: typeof window !== 'undefined' 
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
  
  sensitivePatterns.forEach(pattern => {
    sanitized.message = sanitized.message.replace(pattern, '[REDACTED]');
    sanitized.stack = sanitized.stack.replace(pattern, '[REDACTED]');
  });
  
  return sanitized;
}

// ============== 本地存储（去重） ==============
const STORAGE_KEY = '__error_reporter_dedup__';

function getDedupCache() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function setDedupCache(cache) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // localStorage 可能不可用，忽略
  }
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
  console.group(`🚨 ${errorInfo.type}: ${errorInfo.message}`);
  console.error('Error:', errorInfo.message);
  console.error('Stack:', errorInfo.stack);
  console.error('Details:', errorInfo);
  console.groupEnd();
  
  // 发送到 Vite 插件写入文件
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

async function sendToApi(errors, retries = 3) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(DEFAULT_CONFIG.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          errors,
          appVersion: import.meta.env.VITE_APP_VERSION || '1.0.0',
          buildTime: import.meta.env.VITE_BUILD_TIME || '',
        }),
      });

      if (!response.ok) {
        console.warn('[ErrorReporter] API上报失败:', response.status);
      }

      return response.ok;
    } catch (err) {
      if (attempt < retries) {
        // 指数退避 + 随机抖动（宪章第七章）
        const jitterDelay = backoffWithJitter(attempt);
        console.warn(`[ErrorReporter] 网络错误，${jitterDelay.toFixed(0)}ms 后重试...`);
        await sleep(jitterDelay);
      } else {
        console.warn('[ErrorReporter] 上报失败，已达到最大重试次数');
        return false;
      }
    }
  }
}

async function flushBatch() {
  if (reportQueue.length === 0) return;
  
  const toSend = [...reportQueue];
  reportQueue = [];
  
  clearTimeout(batchTimer);
  
  await sendToApi(toSend);
}

function scheduleBatch() {
  clearTimeout(batchTimer);
  // 添加抖动防止流量尖峰（宪章第七章）
  const jitterDelay = DEFAULT_CONFIG.batchTimeoutMs + random(DEFAULT_CONFIG.batchTimeoutJitter);
  batchTimer = setTimeout(flushBatch, jitterDelay);
}

// ============== 核心上报函数 ==============
let sessionErrorCount = 0;

export function reportError(error, context = {}) {
  if (!DEFAULT_CONFIG.enabled) return;
  if (sessionErrorCount >= DEFAULT_CONFIG.maxErrorsPerSession) return;
  
  // 处理多种输入格式
  let errorObj = error;
  if (typeof error === 'string') {
    errorObj = new Error(error);
  }
  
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
    level: errorObj.level || 'error',
    context, // 额外上下文
  };
  
  // 根据环境处理
  if (import.meta.env.DEV) {
    // 开发环境：输出到控制台 + 文件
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
export function reportWarning(message, context) {
  reportError(new Error(message), { ...context, level: 'warning' });
}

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
    reportError(error || message, {
      source: 'window.onerror',
      sourceUrl: source,
      line: lineno,
      column: colno,
    });
    return false; // 不阻止默认行为
  };
  
  // window.onunhandledrejection
  window.addEventListener('unhandledrejection', (event) => {
    const error = event.reason;
    reportError(error, {
      source: 'unhandledrejection',
    });
  });
  
  // React ErrorBoundary 会捕获 componentDidCatch
  // 这个需要在 React 组件中配合 ErrorBoundary 使用
  
  listenersAttached = true;
}

// ============== 初始化 ==============
export function initErrorReporter(config = {}) {
  Object.assign(DEFAULT_CONFIG, config);
  attachGlobalErrorListeners();
  
  // 页面 unload 时确保发送剩余的
  if (typeof window !== 'undefined') {
    window.addEventListener('beforeunload', () => {
      flushBatch();
    });
  }
  
  console.log('[ErrorReporter] 已初始化', import.meta.env.DEV ? '(开发模式)' : '(生产模式)');
}

export default {
  init: initErrorReporter,
  report: reportError,
  reportWarning,
  reportInfo,
};
