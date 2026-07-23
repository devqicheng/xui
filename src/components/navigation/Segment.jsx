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

export default function Segment({
  options = [],
  value: controlledValue,
  defaultValue,
  variant = 'default',
  size = 'md',
  radius,
  pill,
  onChange,
  className = '',
}) {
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
  ].filter(Boolean).join(' ');

  return (
    <div className={cls} role="tablist">
      {options.map((opt, i) => {
        const isActive = opt.value === activeValue;
        const btnCls = [
          'seg-btn',
          isActive ? 'seg-btn-active' : '',
          opt.disabled ? 'seg-btn-disabled' : '',
        ].filter(Boolean).join(' ');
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
}
