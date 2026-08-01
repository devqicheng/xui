import { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import './Tooltip.css';

const Tooltip = ({ children, content, placement = 'top', delay = 200 }) => {
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef(null);

  const showTooltip = () => {
    timeoutRef.current = setTimeout(() => {
      setVisible(true);
    }, delay);
  };

  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setVisible(false);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div
      className="tooltip-wrapper"
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onFocus={showTooltip}
      onBlur={hideTooltip}
    >
      {children}
      {visible && content && (
        <div className={`tooltip tooltip-${placement}`}>
          <div className="tooltip-content">{content}</div>
        </div>
      )}
    </div>
  );
};

Tooltip.propTypes = {
  /** 触发元素 */
  children: PropTypes.node.isRequired,
  /** 提示内容 */
  content: PropTypes.node,
  /** 显示位置 */
  placement: PropTypes.oneOf(['top', 'bottom', 'left', 'right']),
  /** 显示延迟（毫秒） */
  delay: PropTypes.number,
};

export default Tooltip;
