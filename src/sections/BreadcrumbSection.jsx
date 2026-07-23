import Breadcrumb from '../components/Breadcrumb';
import ComponentShowcase from '../components/ComponentShowcase';

const NAV_ITEMS = [
  { label: '首页', href: '/' },
  { label: '组件', href: '/components' },
  { label: '基础组件', href: '/components/basic' },
  { label: '按钮', href: '/components/button' },
];

const NAV_ITEMS_2 = [
  { label: '文档', href: '/' },
  { label: '快速开始', href: '/docs/getting-started' },
  { label: '安装', href: '/docs/installation' },
];

export default function BreadcrumbSection() {
  return (
    <>
      <h2 className="demo-section-title">Breadcrumb 面包屑</h2>
      <p className="demo-section-desc">显示当前页面在网站层级结构中的位置，支持导航和路径指引</p>

      <ComponentShowcase
        title="基础用法"
        description="最基本的面包屑导航，显示路径层级关系。"
        whenToUse="页面需要展示当前位置的路径导航时使用，帮助用户了解自己在网站结构中的位置并快速返回上级。"
        code={`<Breadcrumb items={[{ label: '首页', href: '/' }, { label: '组件' }]} />`}
      >
        <Breadcrumb items={NAV_ITEMS} />
      </ComponentShowcase>

      <ComponentShowcase
        title="带图标"
        description="面包屑项可配合图标使用，增强可读性。"
        whenToUse="需要区分不同类型页面时使用，如首页用房屋图标、文档用书本图标。"
        code={`<Breadcrumb items={[{ icon: '🏠', label: '首页' }, { icon: '📦', label: '组件' }]} />`}
      >
        <Breadcrumb
          items={[
            { label: '首页', icon: '🏠' },
            { label: '文档', icon: '📄' },
            { label: '快速开始' },
          ]}
        />
      </ComponentShowcase>

      <ComponentShowcase
        title="分隔符"
        description="支持自定义分隔符样式。"
        whenToUse="使用斜杠箭头图标更符合现代设计风格；纯文字适合简洁界面。"
        code={`<Breadcrumb items={[...]} separator=">" />`}
      >
        <Breadcrumb items={NAV_ITEMS_2} separator=">" />
      </ComponentShowcase>

      <ComponentShowcase
        title="省略显示"
        description="当路径过长时，自动省略中间部分。"
        whenToUse="页面层级较深（超过 5 层）时使用，避免面包屑占用过多空间。"
        code={`<Breadcrumb items={longItems} maxItems={3} />`}
      >
        <Breadcrumb
          items={[
            { label: '首页' },
            { label: '文档' },
            { label: 'API 参考' },
            { label: '组件' },
            { label: '基础组件' },
            { label: 'Button' },
            { label: 'Props' },
          ]}
          maxItems={4}
        />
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
            <tr><td>items</td><td>array</td><td>[]</td><td>导航项数组，每项包含 label、href、icon</td></tr>
            <tr><td>separator</td><td>string | ReactNode</td><td>/</td><td>分隔符</td></tr>
            <tr><td>maxItems</td><td>number</td><td>5</td><td>最大显示数量，超出则省略</td></tr>
            <tr><td>onClick</td><td>function</td><td>-</td><td>点击回调</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
