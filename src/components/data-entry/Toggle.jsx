/**
 * Toggle (Switch) Component
 * Sizes: sm | md | lg
 * States: on | off | disabled
 * color: accent color (default: accent)
 */
import { useState } from 'react';
import PropTypes from 'prop-types';

const Toggle = ({
  checked: controlledChecked,
  defaultChecked = false,
  size = 'md',
  color,
  disabled,
  onChange,
  className = '',
  ...props
}) => {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked : internalChecked;

  const handleClick = () => {
    if (disabled) return;
    const next = !checked;
    if (!isControlled) setInternalChecked(next);
    onChange?.(next);
  };

  const cls = ['toggle', className].filter(Boolean).join(' ');
  const trackCls = ['toggle-track', `toggle-${size}`].join(' ');
  const thumbCls = ['toggle-thumb', `toggle-thumb-${size}`, checked ? 'on' : ''].join(' ');

  const trackStyle = checked && color ? { background: color, borderColor: color } : {};

  return (
    <span
      className={cls}
      onClick={handleClick}
      role="switch"
      aria-checked={checked}
      aria-disabled={disabled}
      tabIndex={0}
      onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && handleClick()}
      {...props}
    >
      <span className={trackCls} style={trackStyle}>
        <span className={thumbCls} />
      </span>
    </span>
  );
};

Toggle.propTypes = {
  /** 受控模式：是否选中 */
  checked: PropTypes.bool,
  /** 非受控模式：默认选中状态 */
  defaultChecked: PropTypes.bool,
  /** 开关尺寸 */
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  /** 激活颜色 */
  color: PropTypes.string,
  /** 禁用状态 */
  disabled: PropTypes.bool,
  /** 状态变化回调 */
  onChange: PropTypes.func,
  /** 自定义类名 */
  className: PropTypes.string,
};

export default Toggle;
