import ComponentShowcase from '../common/ComponentShowcase';
import PropTypes from 'prop-types';

export default function BadgeSection({ title, desc }) {
  return (
    <>
      <h2 className="demo-section-title">{title}</h2>
      <p className="demo-section-desc">{desc}</p>

      <ComponentShowcase
        title="语义色 Variants"
        description="七种语义色，表达不同的状态含义。"
        whenToUse="success 用于成功/在线状态；warning 用于警告/进行中；danger 用于危险/离线；accent 用于强调/新；purple 用于特殊分类。"
        code='<span className="badge badge-success">在线</span>'
      >
        <span className="badge badge-default">default</span>
        <span className="badge badge-accent">accent</span>
        <span className="badge badge-purple">purple</span>
        <span className="badge badge-success">success</span>
        <span className="badge badge-warning">warning</span>
        <span className="badge badge-danger">danger</span>
        <span className="badge badge-yellow">yellow</span>
      </ComponentShowcase>

      <ComponentShowcase
        title="带点状指示器"
        description="左侧带圆点，增强状态可辨识度。"
        whenToUse="用于需要即时感知状态的场景，如用户在线状态、任务进度、服务器状态等。"
        code='<span className="badge badge-success"><span className="badge-dot" />在线</span>'
      >
        <span className="badge badge-success"><span className="badge-dot" />在线</span>
        <span className="badge badge-warning"><span className="badge-dot" />进行中</span>
        <span className="badge badge-danger"><span className="badge-dot" />离线</span>
        <span className="badge badge-accent"><span className="badge-dot" />新</span>
      </ComponentShowcase>

      <ComponentShowcase
        title="尺寸 Size"
        description="三种尺寸级别，适应不同密度的布局。"
        whenToUse="高密度表格用 sm；普通列表用 md（默认）；需要突出的内容用 lg。"
        code='<span className="badge badge-sm badge-accent">sm</span>'
      >
        <span className="badge badge-sm badge-accent">sm</span>
        <span className="badge badge-md badge-accent">md (默认)</span>
        <span className="badge badge-lg badge-accent">lg</span>
      </ComponentShowcase>

      <ComponentShowcase
        title="圆角 Border Radius"
        description="四种圆角规格，控制徽标的外观柔和度。"
        whenToUse="默认 md；需要柔和风格用 pill；需要锐利风格用 sm 或 none。"
        code='<span className="badge badge-radius-pill badge-purple">pill</span>'
      >
        <span className="badge badge-radius-none badge-purple">none</span>
        <span className="badge badge-radius-sm badge-purple">sm</span>
        <span className="badge badge-radius-md badge-purple">md</span>
        <span className="badge badge-radius-pill badge-purple">pill</span>
      </ComponentShowcase>

      <ComponentShowcase
        title="Tag 标签"
        description="可点击的标签样式，适合分类筛选。"
        whenToUse="用于标签筛选、技术栈展示、分类选择等需要交互的场景。"
        code='<span className="tag clickable">React</span>'
      >
        <span className="tag">React</span>
        <span className="tag">Vue</span>
        <span className="tag clickable">Angular</span>
        <span className="tag clickable">Svelte</span>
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
            <tr><td>颜色</td><td>badge-default | accent | purple | success | warning | danger | yellow</td><td>语义色变体</td></tr>
            <tr><td>尺寸</td><td>badge-sm | badge-md | badge-lg</td><td>三种尺寸</td></tr>
            <tr><td>圆角</td><td>badge-radius-none | sm | md | pill</td><td>圆角规格</td></tr>
            <tr><td>指示器</td><td>badge-dot</td><td>左侧点状指示器</td></tr>
            <tr><td>Tag</td><td>tag | tag.clickable</td><td>标签样式</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

BadgeSection.propTypes = {
  /** 组件标题 */
  title: PropTypes.string,
  /** 组件描述 */
  desc: PropTypes.string,
};
