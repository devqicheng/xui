// ============================================================
// scripts/generate-tokens.mjs
// 宪章 5.1：design-tokens.json 是唯一视觉真理源；
// styles/variables.css 由本脚本从令牌生成，禁止手改 variables.css。
// 宪章 7.1：Node 侧一律使用 fs/promises，禁止 *Sync。
//
// 输出策略（与 theme.css 语义变量完全同构，消除双重定义）：
//  - 颜色令牌按主题分块：:root/.theme-dark 与 .theme-light，
//    生成 --bg/--bg2/--text/--accent 等语义短名（组件实际消费方）
//  - 同时生成结构化别名（--colors-dark-* / --colors-light-*）供编程引用
//  - 主题无关令牌（spacing/typography/shadows/radius/transitions）平铺 :root
// ============================================================
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TOKENS_PATH = path.join(ROOT, 'src', 'assets', 'design-tokens.json');
const OUT_PATH = path.join(ROOT, 'src', 'styles', 'variables.css');

/** 深色主题语义短名映射：令牌路径 -> CSS 变量名 */
const DARK_SEMANTIC_MAP = {
  'colors.dark.bg.primary': 'bg',
  'colors.dark.bg.secondary': 'bg2',
  'colors.dark.bg.tertiary': 'bg3',
  'colors.dark.bg.quaternary': 'bg4',
  'colors.dark.card.default': 'card',
  'colors.dark.card.hover': 'card-hover',
  'colors.dark.card.border': 'card-border',
  'colors.dark.text.primary': 'text',
  'colors.dark.text.secondary': 'text2',
  'colors.dark.text.muted': 'muted',
  'colors.dark.accent.primary': 'accent',
  'colors.dark.accent.secondary': 'accent2',
  'colors.dark.accent.tertiary': 'accent3',
  'colors.dark.semantic.success': 'success',
  'colors.dark.semantic.danger': 'danger',
  'colors.dark.semantic.warning': 'warning',
  'scrollbar.dark.track': 'scrollbar-track',
  'scrollbar.dark.thumb': 'scrollbar-thumb',
  'scrollbar.dark.thumbHover': 'scrollbar-thumb-hover',
};

/** 浅色主题语义短名映射（含 light 色变量） */
const LIGHT_SEMANTIC_MAP = {
  'colors.light.bg.primary': 'bg',
  'colors.light.bg.secondary': 'bg2',
  'colors.light.bg.tertiary': 'bg3',
  'colors.light.bg.quaternary': 'bg4',
  'colors.light.card.default': 'card',
  'colors.light.card.hover': 'card-hover',
  'colors.light.card.border': 'card-border',
  'colors.light.card.shadow': 'card-shadow',
  'colors.light.card.shadowHover': 'card-shadow-hover',
  'colors.light.text.primary': 'text',
  'colors.light.text.secondary': 'text2',
  'colors.light.text.muted': 'muted',
  'colors.light.accent.primary': 'accent',
  'colors.light.accent.secondary': 'accent2',
  'colors.light.accent.light': 'accent-light',
  'colors.light.semantic.success': 'success',
  'colors.light.semantic.successLight': 'success-light',
  'colors.light.semantic.danger': 'danger',
  'colors.light.semantic.dangerLight': 'danger-light',
  'colors.light.semantic.warning': 'warning',
  'colors.light.semantic.warningLight': 'warning-light',
  'scrollbar.light.track': 'scrollbar-track',
  'scrollbar.light.thumb': 'scrollbar-thumb',
  'scrollbar.light.thumbHover': 'scrollbar-thumb-hover',
};

/** 主题无关令牌路径前缀（平铺 :root） */
const STATIC_PREFIXES = ['spacing', 'typography', 'radius', 'transitions'];

/**
 * 从令牌树中查找叶子值
 * @param {object} node - 令牌对象
 * @param {string[]} pathSegs - 路径段
 * @returns {string|null} 值或 null
 */
function findValue(node, pathSegs) {
  let cur = node;
  for (const seg of pathSegs) {
    if (!cur || typeof cur !== 'object') return null;
    cur = cur[seg];
  }
  return cur && typeof cur === 'object' && 'value' in cur ? cur.value : null;
}

/**
 * 生成单个主题分块
 * @param {object} tokens - 令牌树
 * @param {string} theme - 'dark' | 'light'
 * @param {object} semanticMap - 语义映射
 * @returns {string[]} CSS 声明行
 */
function buildThemeBlock(tokens, theme, semanticMap) {
  const lines = [];
  const aliases = [];
  const colors = tokens.colors?.[theme] || {};
  const scrollbar = tokens.scrollbar?.[theme] || {};

  // 语义短名（组件消费方）+ 结构化别名
  // fullPath 形如 colors.dark.bg.primary（用于语义映射查表）
  const walk = (obj, keys = [], fullPath = `colors.${theme}`) => {
    for (const [key, val] of Object.entries(obj)) {
      const nextKeys = [...keys, key];
      const nextFullPath = `${fullPath}.${key}`;
      if (val && typeof val === 'object' && 'value' in val) {
        // 结构化别名：--colors-<theme>-<path>
        aliases.push(`  --colors-${theme}-${nextKeys.join('-')}: ${val.value};`);
        // 语义短名
        const shortName = semanticMap[nextFullPath];
        if (shortName) {
          lines.push(`  --${shortName}: ${val.value};`);
        }
      } else if (val && typeof val === 'object') {
        walk(val, nextKeys, nextFullPath);
      }
    }
  };

  walk(colors);

  // scrollbar 主题令牌（路径前缀 scrollbar.<theme>）
  const walkScrollbar = (obj, keys = [], fullPath = `scrollbar.${theme}`) => {
    for (const [key, val] of Object.entries(obj)) {
      const nextKeys = [...keys, key];
      const nextFullPath = `${fullPath}.${key}`;
      if (val && typeof val === 'object' && 'value' in val) {
        aliases.push(`  --scrollbar-${nextKeys.join('-')}: ${val.value};`);
        const shortName = semanticMap[nextFullPath];
        if (shortName) {
          lines.push(`  --${shortName}: ${val.value};`);
        }
      } else if (val && typeof val === 'object') {
        walkScrollbar(val, nextKeys, nextFullPath);
      }
    }
  };

  if (Object.keys(scrollbar).length) walkScrollbar(scrollbar);
  return { semantic: lines, aliases };
}

/**
 * 生成主题无关令牌分块（spacing/typography/radius/transitions + shadows）
 * @param {object} tokens - 令牌树
 * @returns {string[]} CSS 声明行
 */
function buildStaticBlock(tokens) {
  const lines = [];

  // spacing
  const spacing = tokens.spacing || {};
  if (Object.keys(spacing).length) {
    lines.push('  /* Spacing */');
    for (const [k, v] of Object.entries(spacing)) {
      if (v && typeof v === 'object' && 'value' in v) lines.push(`  --spacing-${k}: ${v.value};`);
    }
    lines.push('');
  }

  // typography
  const typo = tokens.typography || {};
  if (Object.keys(typo).length) {
    lines.push('  /* Typography */');
    const walk = (obj, keys = []) => {
      for (const [k, v] of Object.entries(obj)) {
        const nextKeys = [...keys, k];
        if (v && typeof v === 'object' && 'value' in v) {
          lines.push(`  --typography-${nextKeys.join('-')}: ${v.value};`);
        } else if (v && typeof v === 'object') {
          walk(v, nextKeys);
        }
      }
    };
    walk(typo);
    lines.push('');
  }

  // radius
  const radius = tokens.radius || {};
  if (Object.keys(radius).length) {
    lines.push('  /* Radius */');
    for (const [k, v] of Object.entries(radius)) {
      if (v && typeof v === 'object' && 'value' in v) lines.push(`  --radius-${k}: ${v.value};`);
    }
    lines.push('');
  }

  // transitions
  const trans = tokens.transitions || {};
  if (Object.keys(trans).length) {
    lines.push('  /* Transitions */');
    for (const [k, v] of Object.entries(trans)) {
      if (v && typeof v === 'object' && 'value' in v) lines.push(`  --transitions-${k}: ${v.value};`);
    }
  }

  return lines;
}

/**
 * 生成 variables.css 内容
 * @param {object} tokens - 原始令牌
 * @returns {string}
 */
function buildCss(tokens) {
  const header = `/* ============================================================
   variables.css — 由 design-tokens.json 自动生成
   ⚠️ 请勿手动修改本文件：修改令牌后运行 pnpm generate:tokens
   ============================================================ */

/* 主题语义变量（与 theme.css 同构，组件直接消费）
   注意：深色为默认主题（:root + .theme-dark 等价），
   浅色通过 .theme-light 覆盖实现切换 */
`;

  const dark = buildThemeBlock(tokens, 'dark', DARK_SEMANTIC_MAP);
  const light = buildThemeBlock(tokens, 'light', LIGHT_SEMANTIC_MAP);

  // 阴影分主题跟随（避免 :root 内 light/dark 互覆盖）
  const darkShadows = buildShadowLines(tokens, 'dark');
  const lightShadows = buildShadowLines(tokens, 'light');

  const darkBlock = [
    ':root, .theme-dark {',
    ...dark.semantic,
    ...(darkShadows.length ? ['', '  /* Shadows */', ...darkShadows] : []),
    ...dark.aliases,
    '}',
    '',
  ];

  const lightBlock = [
    '.theme-light {',
    ...light.semantic,
    ...(lightShadows.length ? ['', '  /* Shadows */', ...lightShadows] : []),
    ...light.aliases,
    '}',
    '',
  ];

  const staticBlock = [':root {', ...buildStaticBlock(tokens), '}'];

  return header + [...darkBlock, ...lightBlock, ...staticBlock].join('\n') + '\n';
}

/**
 * 生成某主题的阴影变量
 * @param {object} tokens - 令牌树
 * @param {string} theme - 'dark' | 'light'
 * @returns {string[]} CSS 声明行
 */
function buildShadowLines(tokens, theme) {
  const shadows = tokens.shadows?.[theme] || {};
  return Object.entries(shadows)
    .filter(([, v]) => v && typeof v === 'object' && 'value' in v)
    .map(([k, v]) => `  --shadow-${k}: ${v.value};`);
}

/**
 * 主流程（异步）
 */
async function main() {
  try {
    const raw = await readFile(TOKENS_PATH, 'utf8');
    const tokens = JSON.parse(raw);
    const css = buildCss(tokens);
    await mkdir(path.dirname(OUT_PATH), { recursive: true });
    await writeFile(OUT_PATH, css, 'utf8');
    console.log(`[generate-tokens] 已生成 ${path.relative(ROOT, OUT_PATH)}`);
  } catch (err) {
    console.error('[generate-tokens] 失败:', err.message);
    process.exitCode = 1;
  }
}

main();
