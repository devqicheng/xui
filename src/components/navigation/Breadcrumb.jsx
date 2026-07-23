import './Breadcrumb.css';

export default function Breadcrumb({
  items = [],
  separator = '/',
  maxItems = 5,
  onClick,
}) {
  const displayItems = items.length > maxItems
    ? [
        ...items.slice(0, 1),
        { label: '...', disabled: true },
        ...items.slice(-(maxItems - 1)),
      ]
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
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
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
              <span
                className={`breadcrumb-text ${item.disabled ? 'disabled' : ''}`}
              >
                {item.icon && <span className="breadcrumb-icon">{item.icon}</span>}
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
