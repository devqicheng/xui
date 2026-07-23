import Tooltip from '../components/Tooltip';
import ComponentShowcase from '../components/ComponentShowcase';

export default function TooltipSection() {
  return (
    <>
      <h2 className="demo-section-title">Tooltip 提示</h2>
      <p className="demo-section-desc">鼠标悬停时显示的简短提示信息，用于补充说明</p>

      <ComponentShowcase
        title="基础用法"
        description="鼠标悬停时显示提示信息。"
        whenToUse="图标按钮、缩写词、不常用功能等需要简短说明的场景。提示信息应简洁明了。"
        code={`<Tooltip content="提示文字">
  <button>悬停查看</button>
</Tooltip>`}
      >
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <Tooltip content="这是提示文字">
            <button className="btn btn-md btn-secondary">悬停查看</button>
          </Tooltip>
          <Tooltip content="删除操作不可恢复">
            <button className="btn btn-md btn-icon btn-danger">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              </svg>
            </button>
          </Tooltip>
          <Tooltip content="发送邮件给管理员">
            <button className="btn btn-md btn-icon btn-secondary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </button>
          </Tooltip>
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="位置 Placement"
        description="支持四个方向：上、下、左、右。"
        whenToUse="根据目标元素的位置选择合适的提示方向，确保提示不被遮挡。"
        code={`<Tooltip content="顶部提示" placement="top">
  <button>Top</button>
</Tooltip>`}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Tooltip content="顶部" placement="top">
              <button className="btn btn-sm btn-secondary">Top</button>
            </Tooltip>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Tooltip content="左侧" placement="left">
              <button className="btn btn-sm btn-secondary">Left</button>
            </Tooltip>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Tooltip content="右侧" placement="right">
              <button className="btn btn-sm btn-secondary">Right</button>
            </Tooltip>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <Tooltip content="底部" placement="bottom">
              <button className="btn btn-sm btn-secondary">Bottom</button>
            </Tooltip>
          </div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="延迟显示"
        description="鼠标移入后延迟一段时间才显示提示。"
        whenToUse="鼠标快速划过时不希望显示提示的场景，防止误触。"
        code={`<Tooltip content="延迟200ms" delay={200}>
  <button>延迟提示</button>
</Tooltip>`}
      >
        <Tooltip content="移动鼠标后 200ms 才会显示" delay={200}>
          <button className="btn btn-md btn-secondary">快速划过试试</button>
        </Tooltip>
      </ComponentShowcase>

      {/* Props table */}
      <div className="card card-pad-md" style={{ marginTop: 32 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 14 }}>
          Props 速查表
        </div>
        <table className="demo-table">
          <thead>
            <tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr>
          </thead>
          <tbody>
            <tr><td>children</td><td>ReactNode</td><td>-</td><td>触发元素</td></tr>
            <tr><td>content</td><td>string</td><td>-</td><td>提示内容</td></tr>
            <tr><td>placement</td><td>top | bottom | left | right</td><td>top</td><td>显示位置</td></tr>
            <tr><td>delay</td><td>number</td><td>200</td><td>延迟显示（毫秒）</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
