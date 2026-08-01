// ============================================================
// utils/format.js — 纯格式化工具（基础设施层）
// ============================================================

/**
 * 格式化日期
 * @param {Date|string|number} date - 日期对象 / ISO 字符串 / 时间戳
 * @param {string} [pattern='YYYY-MM-DD'] - 输出模式，支持 YYYY MM DD HH mm ss
 * @returns {string}
 */
export function formatDate(date, pattern = 'YYYY-MM-DD') {
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return pattern
    .replace('YYYY', String(d.getFullYear()))
    .replace('MM', pad(d.getMonth() + 1))
    .replace('DD', pad(d.getDate()))
    .replace('HH', pad(d.getHours()))
    .replace('mm', pad(d.getMinutes()))
    .replace('ss', pad(d.getSeconds()));
}

/**
 * 千分位格式化数字
 * @param {number} value - 数值
 * @param {number} [decimals=0] - 保留小数位
 * @returns {string}
 */
export function formatNumber(value, decimals = 0) {
  return Number(value).toLocaleString('zh-CN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * 格式化文件大小
 * @param {number} bytes - 字节数
 * @returns {string} 如 "1.5 MB"
 */
export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let idx = 0;
  let value = bytes;
  while (value >= 1024 && idx < units.length - 1) {
    value /= 1024;
    idx += 1;
  }
  const isInteger = Number.isInteger(value);
  const decimals = idx === 0 || isInteger ? 0 : 1;
  return `${value.toFixed(decimals)} ${units[idx]}`;
}

export default { formatDate, formatNumber, formatBytes };
