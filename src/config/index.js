// ============================================================
// config/index.js — 环境配置出口
// 宪章 3.1：根据 NODE_ENV / import.meta.env 导出配置对象。
// ============================================================

/**
 * 应用配置（按环境派生）
 */
const config = {
  // 错误上报 API 地址
  errorApiEndpoint: import.meta.env.VITE_ERROR_API || '/api/errors/report',
  // 应用版本
  appVersion: import.meta.env.VITE_APP_VERSION || '1.0.0',
  // 构建时间
  buildTime: import.meta.env.VITE_BUILD_TIME || '',
  // 是否为开发环境
  isDev: import.meta.env.DEV,
};

export default config;
