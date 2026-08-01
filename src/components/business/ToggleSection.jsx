import { useState } from 'react';
import ComponentShowcase from '../common/ComponentShowcase';
import PropTypes from 'prop-types';

export default function ToggleSection({ title, desc }) {
  const [switches, setSwitches] = useState({ sm: true, md: false, lg: true });
  const [notifyOn, setNotifyOn] = useState(true);

  return (
    <>
      <h2 className="demo-section-title">{title}</h2>
      <p className="demo-section-desc">{desc}</p>

      <ComponentShowcase
        title="尺寸 Size"
        description="三种尺寸，与按钮、输入框等元素保持一致的视觉层级。"
        whenToUse="小尺寸适合紧凑的设置面板；中等为默认尺寸；大尺寸适合需要突出强调的开关控件。"
        code='<button className="toggle toggle-md toggle--on"><span className="toggle-track"/><span className="toggle-thumb"/></button>'
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, width: '100%', maxWidth: 280 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: 12, color: 'var(--muted)', width: 40 }}>sm</span>
            <button
              className={`toggle toggle-sm ${switches.sm ? 'toggle--on' : ''}`}
              onClick={() => setSwitches(p => ({ ...p, sm: !p.sm }))}
              role="switch"
              aria-checked={switches.sm}
            >
              <span className="toggle-track" /><span className="toggle-thumb" />
            </button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: 12, color: 'var(--muted)', width: 40 }}>md</span>
            <button
              className={`toggle toggle-md ${switches.md ? 'toggle--on' : ''}`}
              onClick={() => setSwitches(p => ({ ...p, md: !p.md }))}
              role="switch"
              aria-checked={switches.md}
            >
              <span className="toggle-track" /><span className="toggle-thumb" />
            </button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: 12, color: 'var(--muted)', width: 40 }}>lg</span>
            <button
              className={`toggle toggle-lg ${switches.lg ? 'toggle--on' : ''}`}
              onClick={() => setSwitches(p => ({ ...p, lg: !p.lg }))}
              role="switch"
              aria-checked={switches.lg}
            >
              <span className="toggle-track" /><span className="toggle-thumb" />
            </button>
          </div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="状态 States"
        description="支持关闭、开启、禁用等多种状态。"
        whenToUse="根据业务逻辑设置开关状态；禁用状态用于权限不足或前置条件未满足的场景。"
        code='<button className="toggle toggle-md toggle--on" disabled><span className="toggle-track"/><span className="toggle-thumb"/></button>'
      >
        <button className="toggle toggle-md" role="switch" aria-checked="false">
          <span className="toggle-track" /><span className="toggle-thumb" />
        </button>
        <button className="toggle toggle-md toggle--on" role="switch" aria-checked="true">
          <span className="toggle-track" /><span className="toggle-thumb" />
        </button>
        <button className="toggle toggle-md" disabled>
          <span className="toggle-track" /><span className="toggle-thumb" />
        </button>
        <button className="toggle toggle-md toggle--on" disabled>
          <span className="toggle-track" /><span className="toggle-thumb" />
        </button>
      </ComponentShowcase>

      <ComponentShowcase
        title="带标签 With Label"
        description="配合标签文字使用，明确表达开关控制的含义。"
        whenToUse="任何设置项都需要配合标签使用，帮助用户理解开关的作用。"
        code={`<div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
  <button className="toggle toggle-md toggle--on">...</button>
  <span className="toggle-label">深色模式</span>
</div>`}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%', maxWidth: 280 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              className={`toggle toggle-md ${switches.sm ? 'toggle--on' : ''}`}
              onClick={() => setSwitches(p => ({ ...p, sm: !p.sm }))}
            >
              <span className="toggle-track" /><span className="toggle-thumb" />
            </button>
            <span className="toggle-label">深色模式</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              className={`toggle toggle-md ${notifyOn ? 'toggle--on' : ''}`}
              onClick={() => setNotifyOn(!notifyOn)}
            >
              <span className="toggle-track" /><span className="toggle-thumb" />
            </button>
            <span className="toggle-label">接收通知</span>
          </div>
        </div>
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
            <tr><td>尺寸</td><td>toggle-sm | toggle-md | toggle-lg</td><td>三种尺寸</td></tr>
            <tr><td>状态</td><td>添加 toggle--on 类</td><td>开启状态</td></tr>
            <tr><td>禁用</td><td>disabled 属性</td><td>禁用状态</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

ToggleSection.propTypes = {
  /** 组件标题 */
  title: PropTypes.string,
  /** 组件描述 */
  desc: PropTypes.string,
};
