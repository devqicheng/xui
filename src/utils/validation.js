// ============================================================
// utils/validation.js — 表单校验规则（基础设施层）
// ============================================================

/**
 * 校验必填
 * @param {*} value - 待校验值
 * @returns {boolean} 非空返回 true
 */
export function isRequired(value) {
  if (value === null || value === undefined) return false;
  return String(value).trim().length > 0;
}

/**
 * 校验邮箱格式
 * @param {string} email - 邮箱
 * @returns {boolean}
 */
export function isEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

/**
 * 校验手机号（中国大陆 11 位）
 * @param {string} phone - 手机号
 * @returns {boolean}
 */
export function isPhone(phone) {
  return /^1[3-9]\d{9}$/.test(String(phone || '').trim());
}

/**
 * 校验字符串长度区间
 * @param {string} value - 字符串
 * @param {number} [min=0] - 最小长度
 * @param {number} [max=Infinity] - 最大长度
 * @returns {boolean}
 */
export function lengthBetween(value, min = 0, max = Infinity) {
  const len = String(value || '').length;
  return len >= min && len <= max;
}

export default { isRequired, isEmail, isPhone, lengthBetween };
