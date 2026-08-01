import ComponentShowcase from '../common/ComponentShowcase';
import PropTypes from 'prop-types';

export default function InputSection({ title, desc }) {
  return (
    <>
      <h2 className="demo-section-title">{title}</h2>
      <p className="demo-section-desc">{desc}</p>

      <ComponentShowcase
        title="尺寸 Size"
        description="三种尺寸级别，与按钮等元素保持一致的视觉层级。"
        whenToUse="根据表单密度选择：小尺寸适合紧凑表单，大尺寸适合移动端或需要高可读性的场景。"
        code='<input className="input input-lg" placeholder="大尺寸" />'
      >
        <input className="input input-lg" placeholder="input-lg · 16px" />
        <input className="input input-md" placeholder="input-md · 13px (默认)" />
        <input className="input input-sm" placeholder="input-sm · 12px" />
      </ComponentShowcase>

      <ComponentShowcase
        title="状态 States"
        description="支持默认、聚焦、错误、禁用、只读等多种状态。"
        whenToUse="聚焦状态自动触发；错误状态需要配合验证逻辑；禁用用于无权限场景；只读用于展示不可编辑的数据。"
        code='<input className="input input-md input-error-state" defaultValue="错误状态" />'
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%', maxWidth: 320 }}>
          <input className="input input-md" placeholder="默认状态" />
          <input className="input input-md" defaultValue="聚焦查看效果" />
          <input className="input input-md input-error-state" defaultValue="错误状态" />
          <input className="input input-md" placeholder="禁用状态" disabled />
          <input className="input input-md" defaultValue="只读状态" readOnly />
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="变体 Variant"
        description="默认样式带边框，填充样式背景更实心。"
        whenToUse="需要输入区域明显时用默认样式；需要降低视觉权重时用填充样式。"
        code='<input className="input input-md input-filled" placeholder="填充样式" />'
      >
        <input className="input input-md" placeholder="默认样式 (带边框)" style={{ maxWidth: 280 }} />
        <input className="input input-md input-filled" placeholder="填充样式 input-filled" style={{ maxWidth: 280 }} />
      </ComponentShowcase>

      <ComponentShowcase
        title="前缀后缀 Prefix / Suffix"
        description="内置支持搜索图标、域名后缀等常见场景。"
        whenToUse="搜索框、邮箱输入、URL 输入等有明确前缀/后缀的场景。"
        code={`<div style={{ position: 'relative' }}>
  <span className="input-prefix">🔍</span>
  <input className="input input-md input-has-prefix" placeholder="搜索…" />
</div>`}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%', maxWidth: 320 }}>
          <div style={{ position: 'relative' }}>
            <span className="input-prefix">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </span>
            <input className="input input-md input-has-prefix" placeholder="搜索…" />
          </div>
          <div style={{ position: 'relative' }}>
            <span className="input-suffix">@example.com</span>
            <input className="input input-md input-has-suffix" placeholder="username" />
          </div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="标签与提示 Label + Hint + Error"
        description="完整的表单字段结构，包含标签、输入框、提示文字和错误信息。"
        whenToUse="任何需要明确标注字段含义的表单场景；错误提示帮助用户修正输入。"
        code={`<div className="input-wrap">
  <label className="input-label">邮箱地址</label>
  <input className="input input-md" placeholder="请输入邮箱" />
  <span className="input-hint">用于接收通知</span>
</div>`}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%', maxWidth: 360 }}>
          <div className="input-wrap">
            <label className="input-label">邮箱地址</label>
            <input className="input input-md" placeholder="请输入邮箱" />
            <span className="input-hint">用于接收通知，不会公开显示</span>
          </div>
          <div className="input-wrap">
            <label className="input-label">用户名</label>
            <input className="input input-md input-error-state" defaultValue="bad user name" />
            <span className="input-error">用户名格式不正确，仅允许字母、数字、下划线</span>
          </div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="多行文本 Textarea"
        description="用于长文本输入，如留言、备注、描述等场景。"
        whenToUse="需要输入多行文字时使用，如评论框、描述文本、日志输入等。"
        code='<textarea className="input input-md textarea" rows={4} placeholder="多行文本…" />'
      >
        <textarea className="input input-md textarea" placeholder="多行文本输入…" rows={4} style={{ width: '100%', maxWidth: 400 }} />
      </ComponentShowcase>

      {/* Props table */}
      <div className="card card-pad-md" style={{ marginTop: 32 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 14 }}>
          Props 速查表
        </div>
        <table className="demo-table">
          <thead>
            <tr>
              <th>属性</th>
              <th>可选值</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>className</td><td>组合使用</td><td>通过 className 组合配置样式</td></tr>
            <tr><td>尺寸</td><td>input-sm | input-md | input-lg</td><td>小/中/大三种尺寸</td></tr>
            <tr><td>变体</td><td>input-filled</td><td>填充样式</td></tr>
            <tr><td>状态</td><td>input-error-state</td><td>错误状态样式</td></tr>
            <tr><td>图标</td><td>input-has-prefix | input-has-suffix</td><td>配合 input-prefix/suffix 使用</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

InputSection.propTypes = {
  /** 组件标题 */
  title: PropTypes.string,
  /** 组件描述 */
  desc: PropTypes.string,
};
