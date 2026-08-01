import PropTypes from 'prop-types';
import Icon from '../common/Icon';
import './Avatar.css';

const Avatar = ({ src, alt = '', name, size = 'md', shape = 'circle', status, badge }) => {
  const initials = name ? name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase() : '';

  return (
    <div className={`avatar avatar-${size} avatar-${shape}`}>
      {src ? (
        <img src={src} alt={alt || name || '头像'} className="avatar-img" />
      ) : (
        <div className="avatar-fallback">
          {initials || <Icon name="user" size={16} />}
        </div>
      )}

      {status && <span className={`avatar-status avatar-status-${status}`} />}

      {badge !== undefined && <span className="avatar-badge">{badge}</span>}
    </div>
  );
};

Avatar.propTypes = {
  /** 头像图片地址 */
  src: PropTypes.string,
  /** 图片 alt 文本 */
  alt: PropTypes.string,
  /** 显示的首字母姓名 */
  name: PropTypes.string,
  /** 头像尺寸 */
  size: PropTypes.oneOf(['xs', 'sm', 'md', 'lg', 'xl']),
  /** 形状 */
  shape: PropTypes.oneOf(['circle', 'square', 'rounded']),
  /** 状态指示器 */
  status: PropTypes.oneOf(['online', 'offline', 'busy', 'away']),
  /** 徽章内容 */
  badge: PropTypes.node,
};

// Avatar Group
const AvatarGroup = ({ children, max = 4, size = 'md' }) => {
  const childArray = Array.isArray(children) ? children : [children];
  const visible = childArray.slice(0, max);
  const remaining = childArray.length - max;

  return (
    <div className="avatar-group">
      {visible.map((child, i) => (
        <div key={i} className="avatar-group-item" style={{ zIndex: visible.length - i }}>
          {child}
        </div>
      ))}
      {remaining > 0 && (
        <div className={`avatar avatar-${size} avatar-circle avatar-group-more`}>
          <span>+{remaining}</span>
        </div>
      )}
    </div>
  );
};

AvatarGroup.propTypes = {
  /** 子头像列表 */
  children: PropTypes.node,
  /** 最大显示数量 */
  max: PropTypes.number,
  /** 头像尺寸 */
  size: PropTypes.oneOf(['xs', 'sm', 'md', 'lg', 'xl']),
};

export default Avatar;
export { AvatarGroup };
