// ============================================================
// pages/DesignWidgets.jsx — 设计页子组件
// 宪章 4.1：IconCard / IconMasonry / Toast 等子组件独立成文件。
// 宪章 7.2：改用 React 状态驱动懒加载（避免渲染路径 DOM 查询），
// 修复原实现中 data-icon 缺失导致图标永不加载的缺陷。
// ============================================================
import { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import Icon from '../components/common/Icon';

/**
 * 单个图标卡片组件（懒加载显示）
 * @param {object} props - 组件属性
 * @returns {JSX.Element}
 */
export function IconCard({ name, onCopy, visible }) {
  if (!visible) {
    return <div className="icon-card-skeleton" />;
  }

  return (
    <button
      className="icon-card"
      data-icon={name}
      onClick={() => onCopy(`<Icon name="${name}" />`)}
      title={`<Icon name="${name}" />`}
    >
      <div className="icon-preview">
        <Icon name={name} size={32} />
      </div>
      <span className="icon-name">{name}</span>
    </button>
  );
}

IconCard.propTypes = {
  /** 图标名称 */
  name: PropTypes.string.isRequired,
  /** 点击复制回调 */
  onCopy: PropTypes.func,
  /** 是否已进入视口（懒加载） */
  visible: PropTypes.bool,
};

/**
 * 图标瀑布流组件（基于 IntersectionObserver 的按需显示 + 加载更多）
 * @param {object} props - 组件属性
 * @returns {JSX.Element}
 */
export function IconMasonry({ icons, onCopy }) {
  const [visibleCount, setVisibleCount] = useState(20);
  const [visibleIcons, setVisibleIcons] = useState(() => new Set());
  const loadMoreRef = useRef(null);

  // 滚动到底部加载更多
  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 20, icons.length));
  };

  // 图标进入视口后置为可见（React 状态驱动，替代 DOM 查询）
  const handleObserve = (node, name) => {
    if (!node || visibleIcons.has(name)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleIcons((prev) => new Set([...prev, name]));
            observer.disconnect();
          }
        });
      },
      { rootMargin: '100px', threshold: 0.1 }
    );
    observer.observe(node);
  };

  const displayIcons = icons.slice(0, visibleCount);

  return (
    <>
      <div className="icon-masonry">
        {displayIcons.map((name) => (
          <div key={name} ref={(node) => handleObserve(node, name)}>
            <IconCard name={name} onCopy={onCopy} visible={visibleIcons.has(name)} />
          </div>
        ))}
      </div>
      {visibleCount < icons.length && (
        <div ref={loadMoreRef} className="icon-load-more" onClick={handleLoadMore}>
          <span>加载更多...</span>
        </div>
      )}
    </>
  );
}

IconMasonry.propTypes = {
  /** 图标名称列表 */
  icons: PropTypes.arrayOf(PropTypes.string).isRequired,
  /** 点击复制回调 */
  onCopy: PropTypes.func,
};

/**
 * Toast 提示
 * @param {object} props - 组件属性
 * @returns {JSX.Element}
 */
export function Toast({ message, visible }) {
  return (
    <div className={`toast ${visible ? 'toast--visible' : ''}`}>
      <Icon name="check" size={16} />
      {message}
    </div>
  );
}

Toast.propTypes = {
  /** 提示内容 */
  message: PropTypes.string,
  /** 是否可见 */
  visible: PropTypes.bool,
};

export default { IconCard, IconMasonry, Toast };
