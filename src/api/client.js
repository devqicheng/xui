// ============================================================
// api/client.js — 数据请求层统一客户端（axios 实例）
// 宪章 3.1 / 6.1：baseURL、拦截器、超时统一在此配置。
// 宪章 7.1：网络请求一律基于 Promise 异步，禁止同步阻塞。
// ============================================================
import axios from 'axios'

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '/',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器：附加认证信息（若有 token）
client.interceptors.request.use(config => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

/**
 * 读取认证 token（统一走 storage 封装，禁止散落各处直接操作 localStorage）
 * @returns {string|null}
 */
function getToken() {
  try {
    const raw = localStorage.getItem('xui:auth_token')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

// 响应拦截器：统一错误码映射
client.interceptors.response.use(
  response => response.data,
  error => {
    const status = error.response?.status
    // 统一错误信息
    const message =
      error.response?.data?.message ||
      (status === 401
        ? '未登录或登录已过期'
        : status === 403
          ? '没有访问权限'
          : status >= 500
            ? '服务器繁忙，请稍后重试'
            : error.message)
    const wrapped = new Error(message)
    /** @type {Error & { status?: number, config?: object }} */
    const enriched = wrapped
    enriched.status = status
    enriched.config = error.config
    return Promise.reject(enriched)
  }
)

export default client
