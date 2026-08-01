// ============================================================
// api/endpoints/errors.js — 错误上报接口定义
// 契约参照 docs/api-contract.json（OpenAPI 3.0）
// ============================================================
import client from '../client'

/**
 * 批量上报前端错误
 * @param {Array<object>} errors - 错误列表（message/stack/context 等）
 * @param {object} [meta] - 元信息（appVersion/buildTime）
 * @returns {Promise<object>} 上报结果
 */
export const reportErrors = (errors, meta = {}) =>
  client.post('/api/errors/report', { errors, ...meta })

/**
 * 上报单条错误（便捷方法）
 * @param {object} error - 错误对象
 * @returns {Promise<object>}
 */
export const reportError = error => reportErrors([error])

export default { reportErrors, reportError }
