import { useState } from 'react';
import ComponentShowcase from '../common/ComponentShowcase';
import PropTypes from 'prop-types';

export default function SegmentSection({ title, desc }) {
  const [v1, setV1] = useState(0);
  const [v2, setV2] = useState(0);

  return (
    <>
      <h2 className="demo-section-title">{title}</h2>
      <p className="demo-section-desc">{desc}</p>

      <ComponentShowcase
        title="尺寸 Size"
        description="三种尺寸规格，与按钮等元素保持一致的视觉层级。"
        whenToUse="sm 用于紧凑的筛选条件；md 为默认尺寸；lg 用于需要突出显示的导航场景。"
        code={`<div className="seg seg-default seg-md">
  <button className="seg-btn active">中</button>
  <button className="seg-btn">选项二</button>
  <button className="seg-btn">选项三</button>
</div>`}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
          {[['sm', '小'], ['md', '中'], ['lg', '大']].map(([size, label]) => (
            <div key={size} className={`seg seg-default seg-${size}`}>
              {[label, '选项二', '选项三'].map((t, i) => (
                <button key={i} className={`seg-btn ${v1 === i ? 'active' : ''}`} onClick={() => setV1(i)}>{t}</button>
              ))}
            </div>
          ))}
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="样式变体 Variants"
        description="三种样式变体：默认、填充、描边。"
        whenToUse="default 适合大多数场景；filled 视觉更突出；outlined 适合低强调界面。"
        code={`<div className="seg seg-filled">
  <button className="seg-btn active">已选中</button>
  <button className="seg-btn">未选中</button>
  <button className="seg-btn" disabled>禁用</button>
</div>`}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
          {['default', 'filled', 'outlined'].map(v => (
            <div key={v} className={`seg seg-${v}`}>
              {['已选中', '未选中', '禁用'].map((t, i) => (
                <button
                  key={i}
                  className={`seg-btn ${v2 === i ? 'active' : ''}`}
                  onClick={() => setV2(i)}
                  disabled={i === 2}
                >
                  {t}{i === 0 && <span className="seg-dot" />}
                </button>
              ))}
            </div>
          ))}
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="圆角 Border Radius"
        description="四种圆角规格，控制分段器的圆润程度。"
        whenToUse="sm/md 适合大多数场景；lg 用于卡片内；pill 用于日期选择等需要柔和风格的场景。"
        code='<div className="seg seg-default seg-pill">...</div>'
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
          {['sm', 'md', 'lg', 'pill'].map(r => (
            <div key={r} className={`seg seg-default seg-${r}`}>
              {[r, '选项二'].map((t, i) => (
                <button key={i} className="seg-btn">{t}</button>
              ))}
            </div>
          ))}
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="胶囊样式"
        description="全圆角样式，常用于时间范围选择。"
        whenToUse="日期筛选、时间范围选择等需要强调选中状态的场景。"
        code={`<div className="seg seg-default seg-pill seg-sm">
  <button className="seg-btn active">日</button>
  <button className="seg-btn">周</button>
  <button className="seg-btn">月</button>
  <button className="seg-btn">年</button>
</div>`}
      >
        <div className="seg seg-default seg-pill seg-sm">
          <button className="seg-btn active">日</button>
          <button className="seg-btn">周</button>
          <button className="seg-btn">月</button>
          <button className="seg-btn">年</button>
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
            <tr><td>外层类名</td><td>seg + seg-{'{variant}'} + seg-{'{size}'} + seg-{'{radius}'}</td><td>组合配置分段器</td></tr>
            <tr><td>变体</td><td>seg-default | seg-filled | seg-outlined</td><td>样式变体</td></tr>
            <tr><td>尺寸</td><td>seg-sm | seg-md | seg-lg</td><td>三种尺寸</td></tr>
            <tr><td>圆角</td><td>seg-sm | seg-md | seg-lg | seg-pill</td><td>圆角规格</td></tr>
            <tr><td>按钮状态</td><td>seg-btn active</td><td>选中状态</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

SegmentSection.propTypes = {
  /** 组件标题 */
  title: PropTypes.string,
  /** 组件描述 */
  desc: PropTypes.string,
};
