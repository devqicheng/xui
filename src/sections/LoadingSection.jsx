import Loading from '../components/Loading';
import ComponentShowcase from '../components/ComponentShowcase';

export default function LoadingSection() {
  return (
    <>
      <h2 className="demo-section-title">Loading</h2>
      <p className="demo-section-desc">加载状态指示器，支持多种尺寸和场景</p>

      <ComponentShowcase
        title="尺寸 Size"
        description="三种尺寸规格：sm 紧凑、md 默认、lg 大尺寸。"
        whenToUse="按钮内加载用 sm；内联内容加载用 md；页面/模块加载用 lg。"
        code='<Loading size="md" />'
      >
        <Loading size="sm" />
        <Loading size="md" />
        <Loading size="lg" />
      </ComponentShowcase>

      <ComponentShowcase
        title="带文字"
        description="可配合说明文字，明确加载状态。"
        whenToUse="需要告知用户正在加载什么内容时使用。"
        code='<Loading size="md" text="加载中…" />'
      >
        <Loading size="sm" text="加载中…" />
        <Loading size="md" text="加载中…" />
        <Loading size="lg" text="正在加载" />
      </ComponentShowcase>

      <ComponentShowcase
        title="容器内遮罩"
        description="覆盖在容器内容上方，显示区域级别的加载状态。"
        whenToUse="表格数据加载、表单提交、卡片内容加载等局部场景。"
        code={`<div style={{ position: 'relative' }}>
  <div>内容…</div>
  <Loading overlay size="md" text="加载中…" />
</div>`}
      >
        <div style={{ position: 'relative', height: 120, borderRadius: 'var(--radius-lg)', border: '1px solid var(--card-border)', overflow: 'hidden' }}>
          <div style={{ padding: 20, color: 'var(--text2)', lineHeight: 1.8 }}>
            <p>这是一段模拟的内容，用于展示容器级别的加载遮罩效果。</p>
            <p>当内容正在加载时，可以在容器上方显示 loading 状态。</p>
          </div>
          <Loading overlay size="md" text="加载中…" />
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="自定义颜色"
        description="使用语义色主题色，表达不同的加载含义。"
        whenToUse="success 表示成功加载；danger 表示加载失败；warning 表示加载缓慢；accent2 紫色主题。"
        code='<Loading size="md" color="var(--success)" />'
      >
        <Loading size="md" color="var(--success)" />
        <Loading size="md" color="var(--danger)" />
        <Loading size="md" color="var(--warning)" />
        <Loading size="md" color="var(--accent2)" />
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
            <tr><td>size</td><td>sm | md | lg</td><td>三种尺寸</td></tr>
            <tr><td>text</td><td>字符串</td><td>可选的加载说明文字</td></tr>
            <tr><td>overlay</td><td>boolean</td><td>容器遮罩模式</td></tr>
            <tr><td>color</td><td>CSS 变量</td><td>自定义颜色，如 var(--success)</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
