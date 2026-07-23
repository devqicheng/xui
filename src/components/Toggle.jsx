/**
 * Toggle (Switch) Component
 * Sizes: sm | md | lg
 * States: on | off | disabled
 * color: accent color (default: accent)
 */
import { useState } from 'react';

export default function Toggle({
  checked: controlledChecked,
  defaultChecked = false,
  size = 'md',
  color,
  disabled,
  onChange,
  className = '',
  ...props
}) {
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

  const trackStyle = checked && color
    ? { background: color, borderColor: color }
    : {};

  return (
    <span
      className={cls}
      onClick={handleClick}
      role="switch"
      aria-checked={checked}
      aria-disabled={disabled}
      tabIndex={0}
      onKeyDown={e => (e.key === ' ' || e.key === 'Enter') && handleClick()}
      {...props}
    >
      <span className={trackCls} style={trackStyle}>
        <span className={thumbCls} />
      </span>
    </span>
  );
}
