import Icon, { ICON_NAMES } from '../components/Icon';
import ComponentShowcase from '../components/ComponentShowcase';

// 分组图标
const ICON_GROUPS = {
  '基础': ['home', 'search', 'user', 'settings', 'bell', 'mail', 'calendar', 'clock'],
  '操作': ['plus', 'minus', 'edit', 'trash', 'download', 'upload', 'copy', 'save', 'refresh'],
  '导航': ['chevronDown', 'chevronRight', 'chevronLeft', 'arrowRight', 'arrowLeft', 'arrowUp', 'arrowDown', 'menu', 'external', 'link'],
  '主题': ['sun', 'moon', 'eye', 'eyeOff', 'lock', 'unlock', 'filter', 'grid', 'list'],
  '状态': ['check', 'checkCircle', 'x', 'xCircle', 'alert', 'alertCircle', 'info', 'help', 'zap'],
  '数据': ['barChart', 'pieChart', 'trendingUp', 'trendingDown', 'activity', 'database', 'server', 'cloud', 'cloudOff', 'wifi'],
  '媒体': ['image', 'video', 'music', 'play', 'pause', 'folder', 'file', 'package', 'box', 'layers'],
  '社交': ['heart', 'star', 'users', 'share', 'send', 'tag', 'bookmark', 'github', 'twitter'],
};

export default function IconSection() {
  return (
    <>
      <h2 className="demo-section-title">Icon 图标</h2>
      <p className="demo-section-desc">基于 Lucide Icons 风格的 SVG 图标集，轻量、支持主题色</p>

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
        <Icon name="heart" size={24} color="#e25555" />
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

      {/* 图标大全 */}
      <div className="demo-section" style={{ marginTop: 32 }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 24 }}>图标库</h3>
        {Object.entries(ICON_GROUPS).map(([groupName, icons]) => (
          <div key={groupName} className="card card-pad-md" style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 14 }}>
              {groupName}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {icons.map(name => (
                <div
                  key={name}
                  className="icon-demo-item"
                  title={name}
                >
                  <Icon name={name} size={20} />
                  <span className="icon-demo-name">{name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Props table */}
      <div className="card card-pad-md" style={{ marginTop: 32 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 14 }}>
          Props 速查表
        </div>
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
            <tr><td>className</td><td>string</td><td>''</td><td>自定义类名</td></tr>
          </tbody>
        </table>
      </div>

      <style>{`
        .icon-demo-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          padding: 10px 8px;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: background 0.15s;
          min-width: 64px;
        }
        .icon-demo-item:hover {
          background: var(--card-hover);
        }
        .icon-demo-name {
          font-size: 10px;
          color: var(--muted);
          text-align: center;
        }
        .icon-demo-item:hover .icon-demo-name {
          color: var(--text);
        }
      `}</style>
    </>
  );
}
