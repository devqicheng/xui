// ============================================================
// scripts/validate-tokens.mjs
// 宪章 5.1 / 8：校验 src/ 下不存在硬编码色值（design-tokens.json
// 为唯一视觉真理源）。宪章 7.1：Node 侧一律 fs/promises。
//
// 策略：
//  - JS/JSX 中的硬编码色值 → error（新代码禁止，须用 CSS 变量/令牌）
//  - CSS 中的存量硬编码色值 → warning（渐进治理，不阻塞门禁）
//  - 白名单：令牌源（theme.css/variables.css）、设计展示页（Design*）
// ============================================================
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const SRC_FILE = /\.(jsx?|css)$/;
const HEX_RE = /#[0-9a-fA-F]{3,8}\b/g;
const RGB_RE = /rgba?\(\s*\d{1,3}\s*,/g;

// 白名单：允许出现色值的文件（令牌源 / 设计资源展示页 / SVG 品牌视觉）
const WHITELIST = new Set([
  path.join(SRC, 'styles', 'variables.css'),
  path.join(SRC, 'theme.css'),
  path.join(SRC, 'pages', 'Design.jsx'),
  path.join(SRC, 'pages', 'Design.css'),
  path.join(SRC, 'pages', 'DesignData.js'),
  // SVG 品牌标识与图标演示：色值作为图标内容数据，非样式令牌
  path.join(SRC, 'components', 'common', 'Navbar.jsx'),
  path.join(SRC, 'components', 'business', 'IconSection.jsx'),
]);

/** @type {string[]} 违规项（error 级） */
const errors = [];
/** @type {string[]} 渐进治理项（warning 级） */
const warnings = [];

/**
 * 递归扫描目录
 * @param {string} dir - 目录
 */
async function walk(dir) {
  const entries = await readdir(dir);
  for (const entry of entries) {
    if (entry === 'node_modules') continue;
    const full = path.join(dir, entry);
    const info = await stat(full);
    if (info.isDirectory()) {
      await walk(full);
    } else if (SRC_FILE.test(entry)) {
      await checkFile(full);
    }
  }
}

/**
 * 检查单个文件是否含硬编码色值
 * @param {string} file - 文件绝对路径
 */
async function checkFile(file) {
  if (WHITELIST.has(file)) return;
  const content = await readFile(file, 'utf8');
  const isCss = file.endsWith('.css');
  // 跳过 CSS 变量兜底写法：var(--token, #fallback) 属合法令牌引用
  const sanitized = content.replace(/var\([^)]*\)/g, '');
  for (const re of [HEX_RE, RGB_RE]) {
    const matches = sanitized.match(re);
    if (matches && matches.length > 0) {
      const line = `${path.relative(ROOT, file)}: ${matches.length} 处硬编码色值 ${matches.slice(0, 3).join(', ')}${matches.length > 3 ? ' ...' : ''}`;
      if (isCss) {
        warnings.push(line);
      } else {
        errors.push(line);
      }
      return; // 每个文件只报一次
    }
  }
}

/**
 * 主流程
 */
async function main() {
  await walk(SRC);
  if (errors.length > 0) {
    console.error('[validate-tokens] ❌ JS/JSX 硬编码色值（必须改为 CSS 变量或令牌引用）：');
    errors.forEach((v) => console.error(`  - ${v}`));
    process.exitCode = 1;
  } else {
    console.log('[validate-tokens] ✅ JS/JSX 无硬编码色值（白名单除外）');
  }
  if (warnings.length > 0) {
    console.warn('[validate-tokens] ⚠️ CSS 存量硬编码色值（渐进治理，建议引用 design-tokens 变量）：');
    warnings.forEach((v) => console.warn(`  - ${v}`));
  }
}

main();
