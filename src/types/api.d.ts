// ============================================================
// types/api.d.ts — 从契约生成的接口类型（供 JSDoc 引用）
// 宪章 3.1 / 6.2：与 docs/api-contract.json 保持同步。
// ============================================================

/**
 * 错误上报请求载荷
 */
export interface ErrorReportItem {
  message: string;
  stack?: string;
  level?: 'error' | 'warning' | 'info';
  context?: Record<string, unknown>;
}

/**
 * 错误上报响应
 */
export interface ErrorReportResponse {
  ok: boolean;
}
