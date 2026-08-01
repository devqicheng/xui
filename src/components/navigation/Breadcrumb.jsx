import PropTypes from 'prop-types';
import Icon from '../common/Icon';
import './Breadcrumb.css';

const Breadcrumb = ({ items = [], separator = '/', maxItems = 5, onClick }) => {
  const displayItems =
    items.length > maxItems
      ? [...items.slice(0, 1), { label: '...', disabled: true }, ...items.slice(-(maxItems - 1))]
      : items;

  return (
    <nav className="breadcrumb" aria-label="面包屑导航">
      <ol className="breadcrumb-list">
        {displayItems.map((item, index) => (
          <li key={index} className="breadcrumb-item">
            {index > 0 && (
              <span className="breadcrumb-separator">
                {typeof separator === 'string' ? (
                  separator
                ) : (
                  <Icon name="chevronRight" size={12} />
                )}
              </span>
            )}
            {item.href && !item.disabled ? (
              <a
                href={item.href}
                className="breadcrumb-link"
                onClick={() => onClick?.(item, index)}
              >
                {item.icon && <span className="breadcrumb-icon">{item.icon}</span>}
                {item.label}
              </a>
            ) : (
              <span className={`breadcrumb-text ${item.disabled ? 'disabled' : ''}`}>
                {item.icon && <span className="breadcrumb-icon">{item.icon}</span>}
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

Breadcrumb.propTypes = {
  /** 面包屑项列表 */
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.node.isRequired,
      href: PropTypes.string,
      disabled: PropTypes.bool,
      icon: PropTypes.node,
    })
  ),
  /** 分隔符 */
  separator: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  /** 最大显示数量 */
  maxItems: PropTypes.number,
  /** 点击回调 */
  onClick: PropTypes.func,
};

export default Breadcrumb;
