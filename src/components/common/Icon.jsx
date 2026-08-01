/**
 * Icon Component — X UI
 * 直接从 public/icons 目录动态加载 SVG 文件
 * 使用方式: <Icon name="home" size={16} />
 *
 * 图标来源: public/icons/*.svg (无硬编码，新增图标只需添加文件)
 */
import PropTypes from 'prop-types';

// 使用 Vite 的 glob 动态导入所有 SVG 文件
const svgModules = import.meta.glob('/public/icons/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

// 构建图标映射表（小写 key 方便查找）
const ICON_MAP = {};
const ICON_NAME_MAP = {}; // 小写 -> 原名

Object.entries(svgModules).forEach(([path, content]) => {
  const fileName = path.split('/').pop().replace('.svg', '');
  const lowerName = fileName.toLowerCase();
  ICON_MAP[lowerName] = content;
  ICON_NAME_MAP[lowerName] = fileName;
});

// 导出所有可用图标名称
const ICON_NAMES = Object.keys(ICON_MAP);

// 兜底 SVG（内嵌，不依赖外部文件）
const FALLBACK_SVG = '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>';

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
 * @param {Object} props
 * @param {string} props.name - 图标名称（不带 .svg 后缀）
 * @param {number} [props.size=20] - 图标尺寸
 * @param {string} [props.color='currentColor'] - 图标颜色
 * @param {string} [props.className=''] - 自定义类名
 * @returns {JSX.Element}
 */
const Icon = ({ name, size = 20, color = 'currentColor', className = '', ...props }) => {
  const lowerName = (name || '').toLowerCase();
  const iconContent = ICON_MAP[lowerName];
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
export { ICON_MAP, ICON_NAME_MAP, ICON_NAMES };
