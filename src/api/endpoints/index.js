// ============================================================
// api/endpoints/index.js — 接口定义统一出口
// 宪章 3.1：按业务模块拆分接口定义，集中在此索引。
// ============================================================
import * as errors from './errors'

export const api = {
  errors,
}

export default api
