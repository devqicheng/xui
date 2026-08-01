// ============================================================
// components/common/Icon.jsx — 图标组件（动态扫描分类目录）
// 宪章 3.1 / 5.1：SVG 资源存放于 src/assets/icons/<category>/，
// 无任何硬编码清单；新增图标只需放入对应分类目录。
// 宪章 7.2：import.meta.glob 构建期静态分析，运行时零请求。
// 注意：必须位于 src/ 内（?raw 导入），public 目录不可被 JS import。
// ============================================================
import PropTypes from 'prop-types';

// 动态扫描 src/assets/icons/<分类>/*.svg（构建期静态收集，?raw 内联内容）
const svgModules = import.meta.glob('/src/assets/icons/*/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

/**
 * 图标数据映射结构：
 * {
 *   category: { lowerName: { raw: string, fileName: string } }
 * }
 */
const CATEGORY_ICON_MAP = {};
const ALL_ICON_MAP = {}; // lowerName -> raw svg content
const ALL_ICON_NAME_MAP = {}; // lowerName -> 原名
const ALL_ICON_CATEGORIES = {}; // category -> [names]

Object.entries(svgModules).forEach(([path, content]) => {
  const segments = path.split('/');
  const category = segments[segments.length - 2]; // 分类目录名
  const fileName = segments[segments.length - 1].replace('.svg', '');
  const lowerName = fileName.toLowerCase();

  if (!CATEGORY_ICON_MAP[category]) CATEGORY_ICON_MAP[category] = {};
  CATEGORY_ICON_MAP[category][lowerName] = { raw: content, fileName };

  if (!ALL_ICON_CATEGORIES[category]) ALL_ICON_CATEGORIES[category] = [];
  ALL_ICON_CATEGORIES[category].push(lowerName);

  ALL_ICON_MAP[lowerName] = content;
  ALL_ICON_NAME_MAP[lowerName] = fileName;
});

// 按分类名称排序，保证稳定输出
const ICON_GROUPS = Object.fromEntries(
  Object.entries(ALL_ICON_CATEGORIES)
    .map(([cat, names]) => [cat, names.sort()])
    .sort(([a], [b]) => a.localeCompare(b))
);

// 导出所有可用图标名称
const ICON_NAMES = Object.keys(ALL_ICON_MAP);

// 兜底 SVG（内嵌，不依赖外部文件）
const FALLBACK_SVG =
  '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>';

/**
 * 解析 SVG 字符串，提取内部元素
 * @param {string} svgString - 原始 SVG 字符串
 * @returns {string} SVG 内部元素 (path, circle 等)
 */
function parseSvgContent(svgString) {
  if (!svgString) return FALLBACK_SVG;
  const match = svgString.match(/<svg[^>]*>([\s\S]*?)<\/svg>/i);
  return match ? match[1] : FALLBACK_SVG;
}

/**
 * Icon 组件
 * @param {object} props - 组件属性
 * @param {string} props.name - 图标名称（不带 .svg 后缀）
 * @param {number} [props.size=20] - 图标尺寸
 * @param {string} [props.color='currentColor'] - 图标颜色
 * @param {string} [props.className=''] - 自定义类名
 * @returns {JSX.Element}
 */
const Icon = ({ name, size = 20, color = 'currentColor', className = '', ...props }) => {
  const lowerName = (name || '').toLowerCase();
  const iconContent = ALL_ICON_MAP[lowerName];
  const isFallback = !iconContent;

  if (isFallback) {
    console.warn(`[Icon] "${name}" not found, using fallback`);
  }

  const svgContent = parseSvgContent(iconContent);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon ${className}`.trim()}
      {...props}
      dangerouslySetInnerHTML={{ __html: svgContent }}
    />
  );
};

Icon.propTypes = {
  /** 图标名称 */
  name: PropTypes.string.isRequired,
  /** 图标尺寸 */
  size: PropTypes.number,
  /** 图标颜色 */
  color: PropTypes.string,
  /** 自定义类名 */
  className: PropTypes.string,
};

export default Icon;
export { CATEGORY_ICON_MAP, ICON_GROUPS, ALL_ICON_MAP as ICON_MAP, ALL_ICON_NAME_MAP as ICON_NAME_MAP, ICON_NAMES };
