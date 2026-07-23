import Skeleton, { SkeletonCard, SkeletonAvatar, SkeletonTable } from '../components/Skeleton';
import ComponentShowcase from '../components/ComponentShowcase';

export default function SkeletonSection() {
  return (
    <>
      <h2 className="demo-section-title">Skeleton 骨架屏</h2>
      <p className="demo-section-desc">内容加载占位符，提供多种预设和基础变体</p>

      <ComponentShowcase
        title="基础变体"
        description="四种基础骨架形状：文本、圆形、矩形、按钮。"
        whenToUse="text 用于单行文本占位；circle 用于头像占位；rect 用于图片/卡片占位；button 用于按钮占位。"
        code='<Skeleton variant="text" width={120} />'
      >
        <Skeleton variant="text" width={120} />
        <Skeleton variant="circle" width={40} height={40} />
        <Skeleton variant="rect" width={120} height={60} />
        <Skeleton variant="button" width={100} height={36} />
      </ComponentShowcase>

      <ComponentShowcase
        title="文本组合"
        description="模拟文章、段落等文本内容的骨架。"
        whenToUse="列表项、文章卡片、评论等需要展示文本内容的场景。"
        code={`<Skeleton variant="text" width="30%" height={20} />
<Skeleton variant="text" height={14} />
<Skeleton variant="text" height={14} />
<Skeleton variant="text" width="75%" height={14} />`}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 400 }}>
          <Skeleton variant="text" width="30%" height={20} />
          <Skeleton variant="text" height={14} />
          <Skeleton variant="text" height={14} />
          <Skeleton variant="text" width="75%" height={14} />
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="卡片骨架"
        description="模拟商品卡片、文章卡片等带图片的内容。"
        whenToUse="电商列表、新闻列表、媒体卡片等有图片+文字组合的内容加载。"
        code='<SkeletonCard lines={2} />'
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, width: '100%' }}>
          <SkeletonCard lines={2} />
          <SkeletonCard lines={3} />
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="头像+文字"
        description="模拟用户信息、评论列表等场景。"
        whenToUse="用户列表、评论列表、好友列表等有头像+文字组合的内容。"
        code='<SkeletonAvatar />'
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 320 }}>
          <SkeletonAvatar />
          <SkeletonAvatar avatarSize={32} />
          <SkeletonAvatar avatarSize={48} lines={3} />
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="表格骨架"
        description="模拟数据表格加载状态。"
        whenToUse="表格数据加载、数据列表加载等需要展示多行多列数据的场景。"
        code='<SkeletonTable rows={4} cols={4} />'
      >
        <SkeletonTable rows={3} cols={4} />
      </ComponentShowcase>

      <ComponentShowcase
        title="批量生成"
        description="通过 count 属性批量生成多个骨架元素。"
        whenToUse="需要展示多个相同类型骨架元素的场景，如加载评论列表、搜索结果等。"
        code='<Skeleton variant="text" count={3} />'
      >
        <Skeleton variant="text" count={3} />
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
            <tr><td>variant</td><td>text | circle | rect | button | card</td><td>骨架形状</td></tr>
            <tr><td>width / height</td><td>数值或字符串</td><td>自定义尺寸</td></tr>
            <tr><td>count</td><td>数值</td><td>批量生成数量</td></tr>
            <tr><td>className</td><td>字符串</td><td>自定义样式类</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
