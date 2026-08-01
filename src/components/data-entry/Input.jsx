/**
 * Input Component
 * Sizes: sm | md | lg
 * Variants: default | filled
 * States: default | error | disabled | readonly
 */
import PropTypes from 'prop-types';

const Input = ({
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
}) => {
  const inputCls = [
    'input',
    `input-${size}`,
    `input-${variant}`,
    error ? 'input-error' : '',
    disabled ? 'input-disabled' : '',
    readonly ? 'input-readonly' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="input-wrap">
      {label && <label className="input-label">{label}</label>}
      <div className="input-affix-wrap">
        {prefix && <span className="input-prefix">{prefix}</span>}
        <input className={inputCls} disabled={disabled} readOnly={readonly} {...props} />
        {suffix && <span className="input-suffix">{suffix}</span>}
      </div>
      {error && <span className="input-error">{error}</span>}
      {hint && !error && <span className="input-hint">{hint}</span>}
    </div>
  );
};

Input.propTypes = {
  /** 标签文本 */
  label: PropTypes.string,
  /** 提示文本 */
  hint: PropTypes.string,
  /** 错误信息 */
  error: PropTypes.string,
  /** 输入框尺寸 */
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  /** 样式变体 */
  variant: PropTypes.oneOf(['default', 'filled']),
  /** 前缀内容 */
  prefix: PropTypes.node,
  /** 后缀内容 */
  suffix: PropTypes.node,
  /** 禁用状态 */
  disabled: PropTypes.bool,
  /** 只读状态 */
  readonly: PropTypes.bool,
  /** 自定义类名 */
  className: PropTypes.string,
};

export default Input;
