// ============================================================
// components/common/Navbar.jsx — 顶部导航栏
// 宪章 4.3：主题为全局状态，统一走 appStore（Zustand），
// UI 层禁止直接操作 localStorage。
// ============================================================
import { Link, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import Icon from './Icon';
import useAppStore from '../../stores/appStore';
import { THEME_MODES } from '../../config/constants';
import './Navbar.css';

/**
 * 顶部导航栏（品牌 + 导航链接 + 主题切换）
 * @param {object} props - 组件属性
 * @returns {JSX.Element}
 */
const Navbar = ({ navItems = NAV_DEFAULT_ITEMS }) => {
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  const isDark = theme === THEME_MODES.DARK;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Group 1 - 左对齐：品牌标识 */}
        <div className="navbar-group navbar-group--left">
          <Link className="navbar-brand" to="/" style={{ textDecoration: 'none' }}>
            <div className="navbar-logo">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
                <defs>
                  <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#7c5cff" />
                  </linearGradient>
                </defs>
                <rect width="32" height="32" rx="6" fill="#070b16" />
                <text
                  x="16"
                  y="23"
                  fontFamily="system-ui,-apple-system,sans-serif"
                  fontSize="18"
                  fontWeight="700"
                  fill="url(#g)"
                  textAnchor="middle"
                >
                  X
                </text>
              </svg>
            </div>
            <div>
              <div className="navbar-title">XUI</div>
              <div className="navbar-sub">组件库</div>
            </div>
          </Link>
        </div>

        {/* Group 2 - 中间：留空或放搜索等 */}
        <div className="navbar-group navbar-group--center" />

        {/* Group 3 - 右对齐：导航链接 + 主题切换 */}
        <div className="navbar-group navbar-group--right">
          <div className="navbar-links">
            {navItems.map((item) => (
              <Link
                key={item.path}
                className={`navbar-link ${isActive(item.path) ? 'active' : ''}`}
                to={item.path}
              >
                <Icon name={item.icon} size={12} />
                {item.label}
              </Link>
            ))}
          </div>

          <button className="navbar-theme" onClick={toggleTheme} title="切换主题">
            {isDark ? <Icon name="moon" size={16} /> : <Icon name="sun" size={16} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

const NAV_DEFAULT_ITEMS = [
  { path: '/', label: '首页', icon: 'home' },
  { path: '/coms', label: '组件', icon: 'grid' },
  { path: '/design', label: '设计', icon: 'palette' },
];

Navbar.propTypes = {
  /** 导航项列表 */
  navItems: PropTypes.arrayOf(
    PropTypes.shape({
      path: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      icon: PropTypes.string,
    })
  ),
};

export default Navbar;
