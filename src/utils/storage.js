// ============================================================
// utils/storage.js — localStorage 统一封装
// 宪章 3.2：UI 层禁止直接操作 localStorage，必须经由本工具层。
// 宪章 7.2：轻量单次键值读取可接受，禁止渲染路径反复同步访问。
// ============================================================

const PREFIX = 'xui:';

/**
 * 读取 JSON 值（带容错）
 * @param {string} key - 存储键
 * @param {*} [fallback=null] - 解析失败或不存在时的兜底值
 * @returns {*} 解析后的值
 */
export function getItem(key, fallback = null) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/**
 * 写入 JSON 值
 * @param {string} key - 存储键
 * @param {*} value - 任意可序列化值
 * @returns {boolean} 是否写入成功
 */
export function setItem(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/**
 * 删除指定键
 * @param {string} key - 存储键
 */
export function removeItem(key) {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    // 存储不可用时静默失败
  }
}

/**
 * 读取原始字符串（不经过 JSON 解析）
 * @param {string} key - 存储键
 * @param {string} [fallback=''] - 兜底字符串
 * @returns {string}
 */
export function getRaw(key, fallback = '') {
  try {
    return localStorage.getItem(PREFIX + key) ?? fallback;
  } catch {
    return fallback;
  }
}

/**
 * 写入原始字符串
 * @param {string} key - 存储键
 * @param {string} value - 字符串值
 * @returns {boolean} 是否写入成功
 */
export function setRaw(key, value) {
  try {
    localStorage.setItem(PREFIX + key, value);
    return true;
  } catch {
    return false;
  }
}

export default {
  getItem,
  setItem,
  removeItem,
  getRaw,
  setRaw,
};
