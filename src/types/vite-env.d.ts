// ============================================================
// src/types/vite-env.d.ts — Vite 客户端类型声明
// 宪章 3.1：types/ 目录承载 JSDoc 与类型声明。
// ============================================================
/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** 错误上报 API 地址 */
  readonly VITE_ERROR_API?: string;
  /** 应用版本 */
  readonly VITE_APP_VERSION?: string;
  /** 构建时间 */
  readonly VITE_BUILD_TIME?: string;
  /** API 基础地址 */
  readonly VITE_API_BASE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
  /** Vite glob 导入（图标目录扫描） */
  readonly glob: (pattern: string) => Record<string, unknown>;
}
