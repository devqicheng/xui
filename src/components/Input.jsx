/**
 * Input Component
 * Sizes: sm | md | lg
 * Variants: default | filled
 * States: default | error | disabled | readonly
 */
export default function Input({
  label,
  hint,
  error,
  size = 'md',
  variant = 'default',
  prefix,
  suffix,
  disabled,
  readonly,
  className = '',
  ...props
}) {
  const inputCls = [
    'input',
    `input-${size}`,
    `input-${variant}`,
    error ? 'input-error' : '',
    disabled ? 'input-disabled' : '',
    readonly ? 'input-readonly' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className="input-wrap">
      {label && <label className="input-label">{label}</label>}
      <div className="input-affix-wrap">
        {prefix && <span className="input-prefix">{prefix}</span>}
        <input
          className={inputCls}
          disabled={disabled}
          readOnly={readonly}
          {...props}
        />
        {suffix && <span className="input-suffix">{suffix}</span>}
      </div>
      {error && <span className="input-error">{error}</span>}
      {hint && !error && <span className="input-hint">{hint}</span>}
    </div>
  );
}
