import ComponentShowcase from '../common/ComponentShowcase';
import PropTypes from 'prop-types';

export default function CardSection({ title, desc }) {
  return (
    <>
      <h2 className="demo-section-title">{title}</h2>
      <p className="demo-section-desc">{desc}</p>

      <ComponentShowcase
        title="变体 Variants"
        description="四种卡片样式变体，从扁平到毛玻璃效果。"
        whenToUse="默认卡片适用于大多数场景；Elevated 用于需要突出层次的内容；Outlined 用于低强调区域；Glass 用于覆盖层或悬浮元素。"
        code='<div className="card card-pad-md">Default card</div>'
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, width: '100%' }}>
          <div className="card card-pad-md">Default card · hover 查看效果</div>
          <div className="card card-elevated card-pad-md">Elevated card · 阴影提升</div>
          <div className="card card-outlined card-pad-md">Outlined card · 无背景</div>
          <div className="card card-glass card-pad-md">Glass card · 毛玻璃</div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="内边距 Padding"
        description="五种内边距规格，从紧凑到宽松。"
        whenToUse="根据卡片内容密度选择：card-pad-none 用于自定义内容；card-pad-sm 用于紧凑布局；card-pad-lg 用于需要留白的场景。"
        code='<div className="card card-pad-lg">card-pad-lg</div>'
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 14, width: '100%' }}>
          <div className="card card-pad-none" style={{ border: '1px dashed var(--card-border)' }}>
            <div style={{ fontSize: 11, color: 'var(--muted)', padding: 8 }}>none</div>
          </div>
          <div className="card card-pad-sm">sm</div>
          <div className="card card-pad-md">md</div>
          <div className="card card-pad-lg">lg</div>
          <div className="card card-pad-xl">xl</div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="圆角 Border Radius"
        description="六种圆角规格，从直角到药丸形。"
        whenToUse="根据整体风格选择：none 适合工具类界面；sm/lg 用于微调；xl 用于大卡片；pill 用于标签式卡片。"
        code='<div className="card card-radius-lg card-pad-sm">radius-lg</div>'
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: 14, width: '100%' }}>
          <div className="card card-radius-none card-pad-sm">none</div>
          <div className="card card-radius-sm card-pad-sm">sm</div>
          <div className="card card-radius-md card-pad-sm">md</div>
          <div className="card card-radius-lg card-pad-sm">lg</div>
          <div className="card card-radius-xl card-pad-sm">xl</div>
          <div className="card card-radius-pill card-pad-sm">pill</div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="带标题栏和底部栏"
        description="标准卡片结构，适合展示型内容和操作按钮。"
        whenToUse="用于页面区块、详情卡片、确认对话框等需要明确结构的内容。"
        code={`<div className="card">
  <div className="card-header">
    <div className="card-title">标题</div>
    <button className="btn btn-sm btn-ghost">操作</button>
  </div>
  <p>内容</p>
  <div className="card-footer">
    <button className="btn btn-sm btn-ghost">取消</button>
    <button className="btn btn-sm btn-primary">确认</button>
  </div>
</div>`}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14, width: '100%' }}>
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">卡片标题</div>
                <div className="card-sub">副标题描述</div>
              </div>
              <button className="btn btn-sm btn-ghost">操作</button>
            </div>
            <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>
              卡片主体内容，可以放置任意信息。
            </p>
            <div className="card-footer">
              <button className="btn btn-sm btn-ghost">取消</button>
              <button className="btn btn-sm btn-primary">确认</button>
            </div>
          </div>

          <div className="card card-clickable">
            <div className="card-header">
              <div>
                <div className="card-title">可点击卡片</div>
                <div className="card-sub">hover 查看反馈</div>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>
              添加 card-clickable 类后，hover 时会有背景色和阴影变化。
            </p>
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
            <tr><td>变体</td><td>card-elevated | card-outlined | card-glass</td><td>卡片样式变体</td></tr>
            <tr><td>内边距</td><td>card-pad-none | sm | md | lg | xl</td><td>内边距规格</td></tr>
            <tr><td>圆角</td><td>card-radius-none | sm | md | lg | xl | pill</td><td>圆角规格</td></tr>
            <tr><td>可点击</td><td>card-clickable</td><td>hover 交互效果</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

CardSection.propTypes = {
  /** 组件标题 */
  title: PropTypes.string,
  /** 组件描述 */
  desc: PropTypes.string,
};
