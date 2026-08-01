// ============================================================
// components/business/IconSection.jsx — 图标组件文档区
// 宪章 4.3：图标分组数据来自 iconStore（Zustand，动态扫描文件系统），
// 移除硬编码 ICON_GROUPS；新增图标只需放入 public/icons/<分类>/。
// 宪章 5.2：局部样式迁移至 IconSection.css。
// ============================================================
import PropTypes from 'prop-types';
import Icon from '../common/Icon';
import ComponentShowcase from '../common/ComponentShowcase';
import useIconStore from '../../stores/iconStore';
import './IconSection.css';

/**
 * 图标大全分组展示
 * @returns {JSX.Element}
 */
function IconGallery() {
  const categories = useIconStore((s) => s.categories);

  return (
    <div className="demo-section" style={{ marginTop: 32 }}>
      <h3 className="icon-gallery-title">图标库</h3>
      {categories.map((cat) => (
        <div key={cat.id} className="card card-pad-md icon-gallery-group">
          <div className="icon-gallery-group-title">{cat.name}</div>
          <div className="icon-gallery-grid">
            {cat.icons.map((name) => (
              <div key={name} className="icon-demo-item" title={name}>
                <Icon name={name} size={20} />
                <span className="icon-demo-name">{name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * 图标组件文档区
 * @param {object} props - 组件属性
 * @returns {JSX.Element}
 */
const IconSection = ({ title, desc }) => (
  <>
    <h2 className="demo-section-title">{title}</h2>
    <p className="demo-section-desc">{desc}</p>

    <ComponentShowcase
      title="基础用法"
      description="通过 name 属性指定图标名称，支持 size、color 等属性自定义样式。"
      whenToUse="任何需要图标的地方，如按钮、导航、表单、状态展示等。图标颜色默认继承当前文本颜色。"
      code='<Icon name="home" size={20} />'
    >
      <Icon name="home" size={24} />
      <Icon name="search" size={24} />
      <Icon name="settings" size={24} />
      <Icon name="bell" size={24} />
      <Icon name="mail" size={24} />
      <Icon name="heart" size={24} />
      <Icon name="star" size={24} />
      <Icon name="zap" size={24} />
    </ComponentShowcase>

    <ComponentShowcase
      title="尺寸 Size"
      description="支持任意尺寸，通过 size 属性设置。"
      whenToUse="根据使用场景选择：工具栏用小尺寸；独立展示用大尺寸；与文字配合时与文字大小一致。"
      code='<Icon name="home" size={32} />'
    >
      <Icon name="home" size={12} />
      <Icon name="home" size={16} />
      <Icon name="home" size={20} />
      <Icon name="home" size={24} />
      <Icon name="home" size={32} />
      <Icon name="home" size={48} />
    </ComponentShowcase>

    <ComponentShowcase
      title="颜色 Color"
      description="通过 color 属性或 CSS 变量设置图标颜色。"
      whenToUse="需要表达语义或强调时使用对应颜色；与文字配合时可省略，图标自动继承文本颜色。"
      code='<Icon name="check" size={20} color="var(--success)" />'
    >
      <Icon name="check" size={24} color="var(--success)" />
      <Icon name="x" size={24} color="var(--danger)" />
      <Icon name="alert" size={24} color="var(--warning)" />
      <Icon name="zap" size={24} color="var(--accent)" />
      <Icon name="heart" size={24} color="var(--danger)" />
      <Icon name="star" size={24} color="var(--accent3)" />
    </ComponentShowcase>

    <ComponentShowcase
      title="图标按钮"
      description="图标与按钮组合使用，适合工具栏和操作菜单。"
      whenToUse="工具栏、卡片操作、表单提交等需要图标辅助的场景。"
      code={`<button className="btn btn-icon btn-primary">
  <Icon name="plus" size={16} />
</button>`}
    >
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="btn btn-icon btn-primary">
          <Icon name="plus" size={16} />
        </button>
        <button className="btn btn-icon btn-secondary">
          <Icon name="edit" size={16} />
        </button>
        <button className="btn btn-icon btn-ghost">
          <Icon name="trash" size={16} />
        </button>
        <button className="btn btn-icon btn-danger">
          <Icon name="x" size={16} />
        </button>
      </div>
    </ComponentShowcase>

    <ComponentShowcase
      title="图标与文字组合"
      description="图标配合文字使用，提升可读性和视觉层次。"
      whenToUse="导航项、列表项、按钮内的图标辅助说明。"
      code={`<button className="btn btn-md btn-primary">
  <Icon name="download" size={16} />
  下载文件
</button>`}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', maxWidth: 280 }}>
        <button className="btn btn-md btn-primary" style={{ justifyContent: 'flex-start' }}>
          <Icon name="download" size={16} />
          下载文件
        </button>
        <button className="btn btn-md btn-secondary" style={{ justifyContent: 'flex-start' }}>
          <Icon name="mail" size={16} />
          发送邮件
        </button>
        <button className="btn btn-md btn-ghost" style={{ justifyContent: 'flex-start' }}>
          <Icon name="settings" size={16} />
          系统设置
        </button>
      </div>
    </ComponentShowcase>

    <IconGallery />

    {/* Props table */}
    <div className="card card-pad-md" style={{ marginTop: 32 }}>
      <div className="demo-table-title">Props 速查表</div>
      <table className="demo-table">
        <thead>
          <tr>
            <th>属性</th>
            <th>类型</th>
            <th>默认值</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>name</td><td>string</td><td>必填</td><td>图标名称，对应 ICON_NAMES 中的值</td></tr>
          <tr><td>size</td><td>number</td><td>16</td><td>图标尺寸，单位 px</td></tr>
          <tr><td>color</td><td>string</td><td>currentColor</td><td>图标颜色，支持 CSS 变量</td></tr>
          <tr><td>strokeWidth</td><td>number</td><td>2</td><td>线条粗细</td></tr>
          <tr><td>className</td><td>string</td><td>&apos;&apos;</td><td>自定义类名</td></tr>
        </tbody>
      </table>
    </div>
  </>
);

IconSection.propTypes = {
  /** 组件标题 */
  title: PropTypes.string,
  /** 组件描述 */
  desc: PropTypes.string,
};

export default IconSection;
