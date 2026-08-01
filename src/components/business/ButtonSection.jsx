import ComponentShowcase from '../common/ComponentShowcase';
import PropTypes from 'prop-types';

const BUTTONS = [
  {
    title: '尺寸 Size',
    description: '提供四个尺寸级别，适应不同场景的视觉层级需求。',
    whenToUse: '根据按钮在界面中的重要程度和空间大小选择尺寸。页面主按钮用 lg/xl，次要操作用 sm。',
    code: '<button className="btn btn-xl btn-primary">按钮</button>',
    children: (
      <>
        <button className="btn btn-xl btn-primary btn-border-md">xl</button>
        <button className="btn btn-lg btn-primary btn-border-md">lg</button>
        <button className="btn btn-md btn-primary btn-border-md">md</button>
        <button className="btn btn-sm btn-primary btn-border-md">sm</button>
      </>
    ),
  },
  {
    title: '变体 Variant',
    description: '六种样式变体，表达不同的操作语义和视觉权重。',
    whenToUse: 'primary 用于主要操作；secondary 用于次要操作；danger 用于危险操作；ghost 用于低强调场景。',
    code: '<button className="btn btn-md btn-primary">Primary</button>',
    children: (
      <>
        <button className="btn btn-md btn-primary">Primary</button>
        <button className="btn btn-md btn-secondary">Secondary</button>
        <button className="btn btn-md btn-ghost">Ghost</button>
        <button className="btn btn-md btn-danger">Danger</button>
        <button className="btn btn-md btn-outline">Outline</button>
        <button className="btn btn-md btn-success">Success</button>
      </>
    ),
  },
  {
    title: '边框 Border',
    description: '可调节边框粗细，增强按钮的边界感。',
    whenToUse: '需要按钮更突出时增加边框；与卡片背景融合时可去掉边框。',
    code: '<button className="btn btn-md btn-primary btn-border-md">带边框</button>',
    children: (
      <>
        <button className="btn btn-md btn-primary">无边框</button>
        <button className="btn btn-md btn-primary btn-border-sm">sm</button>
        <button className="btn btn-md btn-primary btn-border-md">md</button>
        <button className="btn btn-md btn-primary btn-border-lg">lg</button>
      </>
    ),
  },
  {
    title: '胶囊按钮 Pill',
    description: '药丸形状按钮，视觉上更柔和圆润。',
    whenToUse: '用于标签式按钮或需要柔和视觉风格的场景。',
    code: '<button className="btn btn-md btn-secondary btn-pill">Pill</button>',
    children: (
      <>
        <button className="btn btn-md btn-secondary btn-pill">Pill 胶囊</button>
        <button className="btn btn-md btn-primary btn-pill">Primary</button>
        <button className="btn btn-sm btn-outline btn-pill">Small</button>
      </>
    ),
  },
  {
    title: '通栏按钮 Block',
    description: '宽度撑满父容器，常用于移动端表单。',
    whenToUse: '移动端表单、底部固定操作栏、需要强调的操作。',
    code: '<button className="btn btn-md btn-primary btn-block">Block</button>',
    children: (
      <div style={{ width: '100%', maxWidth: 320 }}>
        <button className="btn btn-md btn-primary btn-block">提交</button>
      </div>
    ),
  },
  {
    title: '禁用状态 Disabled',
    description: '不可点击的按钮状态。',
    whenToUse: '表单未填写完整、操作权限不足、前置步骤未完成时使用。',
    code: '<button className="btn btn-md btn-primary" disabled>Disabled</button>',
    children: (
      <>
        <button className="btn btn-md btn-primary" disabled>Primary</button>
        <button className="btn btn-md btn-secondary" disabled>Secondary</button>
        <button className="btn btn-md btn-danger" disabled>Danger</button>
      </>
    ),
  },
  {
    title: '图标按钮 Icon',
    description: '正方形按钮，适合放置图标。',
    whenToUse: '工具栏、操作菜单、需要点击图标的场景。',
    code: '<button className="btn btn-icon btn-primary">+</button>',
    children: (
      <>
        <button className="btn btn-icon btn-primary">+</button>
        <button className="btn btn-icon btn-secondary">✕</button>
        <button className="btn btn-icon btn-ghost">☰</button>
        <button className="btn btn-icon btn-danger">⚙</button>
      </>
    ),
  },
];

export default function ButtonSection({ title, desc }) {
  return (
    <>
      <h2 className="demo-section-title">{title}</h2>
      <p className="demo-section-desc">{desc}</p>

      {BUTTONS.map((item) => (
        <ComponentShowcase
          key={item.title}
          title={item.title}
          description={item.description}
          whenToUse={item.whenToUse}
          code={item.code}
        >
          {item.children}
        </ComponentShowcase>
      ))}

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
            <tr><td>className</td><td>组合使用下方类名</td><td>按钮通过 className 组合配置</td></tr>
            <tr><td>尺寸</td><td>btn-sm | btn-md | btn-lg | btn-xl</td><td>小/中/大/特大</td></tr>
            <tr><td>变体</td><td>btn-primary | btn-secondary | btn-ghost | btn-danger | btn-outline | btn-success</td><td>样式变体</td></tr>
            <tr><td>边框</td><td>btn-border-sm | btn-border-md | btn-border-lg</td><td>边框粗细</td></tr>
            <tr><td>特殊</td><td>btn-pill | btn-block | btn-icon</td><td>胶囊/通栏/图标按钮</td></tr>
            <tr><td>disabled</td><td>disabled 属性</td><td>禁用状态</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

ButtonSection.propTypes = {
  /** 组件标题 */
  title: PropTypes.string,
  /** 组件描述 */
  desc: PropTypes.string,
};
