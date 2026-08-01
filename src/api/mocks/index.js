// ============================================================
// api/mocks/index.js — Mock 数据出口
// 宪章 6.3：契约已定但后端未实现时使用；联调时替换为真实 API。
// ============================================================

/**
 * 错误上报 Mock（契约未实现时的占位数据）
 * TODO: 联调时替换为真实 API
 * @returns {Promise<{ok: boolean}>}
 */
export const mockReportErrors = async () => ({ ok: true })

export default { mockReportErrors }
