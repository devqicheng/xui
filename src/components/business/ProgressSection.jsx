import { useState } from 'react';
import ComponentShowcase from '../common/ComponentShowcase';
import PropTypes from 'prop-types';

export default function ProgressSection({ title, desc }) {
  const [pct, setPct] = useState(68);

  return (
    <>
      <h2 className="demo-section-title">{title}</h2>
      <p className="demo-section-desc">{desc}</p>

      <ComponentShowcase
        title="语义色 Variants"
        description="五种语义色变体，表达不同的进度含义。"
        whenToUse="default/gradient 用于常规进度；success 表示完成；warning 表示警告；danger 表示错误或危险。"
        code='<div className="progress-fill progress-fill-success" style={{ width: "60%" }} />'
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
          {[
            { label: 'default', cls: 'progress-fill-default' },
            { label: 'gradient', cls: 'progress-fill-gradient' },
            { label: 'success', cls: 'progress-fill-success' },
            { label: 'warning', cls: 'progress-fill-warning' },
            { label: 'danger', cls: 'progress-fill-danger' },
          ].map(c => (
            <div key={c.label} className="progress progress-sm progress-radius-pill">
              <div className="progress-track">
                <div className={`progress-fill ${c.cls}`} style={{ width: `${pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="尺寸 Size"
        description="三种尺寸规格，适应不同密度的布局需求。"
        whenToUse="sm 用于紧凑列表或表格中；md 为默认尺寸；lg 用于需要突出显示进度的场景。"
        code='<div className="progress progress-lg"><div className="progress-track"><div className="progress-fill" /></div></div>'
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
          {['sm', 'md', 'lg'].map(size => (
            <div key={size} className={`progress progress-${size} progress-radius-pill`}>
              <div className="progress-track">
                <div className="progress-fill progress-fill-gradient" style={{ width: `${pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="圆角 Border Radius"
        description="三种圆角规格，控制进度条端点的圆润程度。"
        whenToUse="sm/md 适合大多数场景；pill 用于卡片内或需要柔和风格的进度条。"
        code='<div className="progress progress-md progress-radius-pill">...</div>'
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
          {['sm', 'md', 'pill'].map(r => (
            <div key={r} className={`progress progress-md progress-radius-${r}`}>
              <div className="progress-track">
                <div className="progress-fill progress-fill-success" style={{ width: `${pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="条纹动画 + 标签"
        description="带动画条纹和进度标签，适用于长时间运行的任务。"
        whenToUse="文件上传、数据处理、安装进度等需要用户等待的场景。"
        code={`<div className="progress progress-lg progress-striped">
  <div className="progress-label"><span>正在处理…</span><strong>75%</strong></div>
  <div className="progress-track">
    <div className="progress-fill progress-fill-warning" style={{ width: "75%" }} />
  </div>
</div>`}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
          <div className="progress progress-lg progress-radius-pill progress-striped">
            <div className="progress-label"><span>正在处理…</span><strong>75%</strong></div>
            <div className="progress-track">
              <div className="progress-fill progress-fill-warning" style={{ width: '75%' }} />
            </div>
          </div>
          <div className="progress progress-md progress-radius-pill progress-striped">
            <div className="progress-label"><span>上传中</span><strong>42%</strong></div>
            <div className="progress-track">
              <div className="progress-fill progress-fill-default" style={{ width: '42%' }} />
            </div>
          </div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="可调节进度"
        description="拖动滑块实时查看不同进度值的效果。"
        whenToUse="用于演示或配置界面，让用户直观地看到不同进度值的显示效果。"
        code={`<div className="progress progress-md">
  <div className="progress-label"><span>下载进度</span><strong>68%</strong></div>
  <div className="progress-track progress-radius-pill">
    <div className="progress-fill progress-fill-gradient" style={{ width: "68%" }} />
  </div>
</div>`}
      >
        <div style={{ width: '100%', maxWidth: 400 }}>
          <div className="progress progress-md" style={{ marginBottom: 10 }}>
            <div className="progress-label">
              <span>下载进度</span>
              <strong>{pct}%</strong>
            </div>
            <div className="progress-track progress-radius-pill">
              <div className="progress-fill progress-fill-gradient" style={{ width: `${pct}%` }} />
            </div>
          </div>
          <input
            type="range" min={0} max={100} value={pct}
            onChange={e => setPct(Number(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--accent)' }}
          />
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
            <tr><td>尺寸</td><td>progress-sm | progress-md | progress-lg</td><td>三种尺寸</td></tr>
            <tr><td>颜色</td><td>progress-fill-default | gradient | success | warning | danger</td><td>语义色变体</td></tr>
            <tr><td>圆角</td><td>progress-radius-sm | md | pill</td><td>圆角规格</td></tr>
            <tr><td>条纹</td><td>progress-striped</td><td>动画条纹效果</td></tr>
            <tr><td>标签</td><td>progress-label</td><td>配合进度值显示</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

ProgressSection.propTypes = {
  /** 组件标题 */
  title: PropTypes.string,
  /** 组件描述 */
  desc: PropTypes.string,
};
