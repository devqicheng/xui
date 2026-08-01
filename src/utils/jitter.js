// ============================================================
// utils/jitter.js — 异步重试/轮询/批量任务的统一抖动工具
// 宪章第七章：所有重试、轮询、批量任务必须加入 Jitter 抖动，
// 本文件为全项目唯一实现，禁止各处手写不一致逻辑。
// ============================================================

/**
 * 睡眠 Promise（异步非阻塞）
 * @param {number} ms - 等待毫秒数
 * @returns {Promise<void>}
 */
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * 完全抖动（Full Jitter）：在 [0, 退避上限] 内随机
 * @param {number} attempt - 已重试次数（0 起）
 * @param {number} base - 基础延迟（默认 500ms）
 * @param {number} cap - 退避上限（默认 8000ms）
 * @returns {number} 抖动后的等待毫秒数
 */
export const backoff = (attempt, base = 500, cap = 8000) =>
  Math.min(base * 2 ** attempt, cap) * Math.random();

/**
 * 带指数退避 + 随机抖动的 fetch 重试封装
 * @param {string} url - 请求地址
 * @param {object} [options] - fetch 选项
 * @param {number} [options.retries=3] - 最大重试次数
 * @param {number} [options.base=500] - 基础退避延迟
 * @returns {Promise<Response>}
 */
export async function fetchWithRetry(url, { retries = 3, base = 500, ...fetchOptions } = {}) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fetch(url, fetchOptions);
    } catch (error) {
      if (attempt >= retries) throw error;
      await sleep(backoff(attempt, base));
    }
  }
}

/**
 * 轮询间隔抖动：基础周期 + 20% 随机浮动，避免多实例同频尖峰
 * @param {number} base - 基础轮询周期（ms）
 * @returns {number} 抖动后的间隔（ms）
 */
export const jitteredInterval = (base) => base + Math.random() * base * 0.2;

/**
 * 批量任务错峰启动延迟：第 i 个请求延迟 i * base + jitter
 * @param {number} index - 批次内序号（0 起）
 * @param {number} [base=50] - 每项基础错峰间隔（ms）
 * @returns {number} 应延迟的毫秒数
 */
export const staggerDelay = (index, base = 50) => index * base + Math.random() * base;

export default {
  sleep,
  backoff,
  fetchWithRetry,
  jitteredInterval,
  staggerDelay,
};
