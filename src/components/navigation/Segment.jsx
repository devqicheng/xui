/**
 * Segmented Control Component
 * Variants: default | filled | outlined
 * Sizes: sm | md | lg
 * Radius: sm | md | lg | pill
 * options: array of { label, value, disabled? }
 * value: controlled selected value
 * defaultValue: uncontrolled default value
 * onChange: (value) => void
 */
import { useState } from 'react';
import PropTypes from 'prop-types';

const Segment = ({
  options = [],
  value: controlledValue,
  defaultValue,
  variant = 'default',
  size = 'md',
  radius,
  pill,
  onChange,
  className = '',
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue ?? options[0]?.value);
  const activeValue = controlledValue !== undefined ? controlledValue : internalValue;

  const handleSelect = (opt) => {
    if (opt.disabled) return;
    if (controlledValue === undefined) setInternalValue(opt.value);
    onChange?.(opt.value);
  };

  const cls = [
    'seg',
    `seg-${variant}`,
    `seg-${size}`,
    radius ? `seg-${radius}` : '',
    pill ? 'seg-pill' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cls} role="tablist">
      {options.map((opt, i) => {
        const isActive = opt.value === activeValue;
        const btnCls = ['seg-btn', isActive ? 'seg-btn-active' : '', opt.disabled ? 'seg-btn-disabled' : '']
          .filter(Boolean)
          .join(' ');
        return (
          <button
            key={opt.value ?? i}
            className={btnCls}
            role="tab"
            aria-selected={isActive}
            disabled={opt.disabled}
            onClick={() => handleSelect(opt)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};

Segment.propTypes = {
  /** 选项列表 */
  options: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.node.isRequired,
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      disabled: PropTypes.bool,
    })
  ),
  /** 受控值 */
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  /** 默认值 */
  defaultValue: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  /** 样式变体 */
  variant: PropTypes.oneOf(['default', 'filled', 'outlined']),
  /** 尺寸 */
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  /** 圆角样式 */
  radius: PropTypes.oneOf(['sm', 'md', 'lg', 'pill']),
  /** 药丸形状 */
  pill: PropTypes.bool,
  /** 值变化回调 */
  onChange: PropTypes.func,
  /** 自定义类名 */
  className: PropTypes.string,
};

export default Segment;
