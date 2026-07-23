import Divider from '../components/Divider';
import ComponentShowcase from '../components/ComponentShowcase';

export default function DividerSection() {
  return (
    <>
      <h2 className="demo-section-title">Divider 分隔线</h2>
      <p className="demo-section-desc">对内容进行视觉分隔，支持水平和垂直方向</p>

      <ComponentShowcase
        title="水平分隔线"
        description="最常用的分隔线，用于内容区块之间的分隔。"
        whenToUse="页面区块之间、表单分组之间、卡片内容分段处使用。"
        code='<Divider />'
      >
        <div style={{ width: '100%', maxWidth: 400 }}>
          <p style={{ color: 'var(--text2)', margin: 0 }}>这是第一段内容</p>
          <Divider />
          <p style={{ color: 'var(--text2)', margin: 0 }}>这是第二段内容</p>
          <Divider />
          <p style={{ color: 'var(--text2)', margin: 0 }}>这是第三段内容</p>
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="带文字"
        description="分隔线中间显示文字，用于需要标注分组的场景。"
        whenToUse="表单中的分组标题、设置项分类、日期分组等场景。"
        code='<Divider>分组标题</Divider>'
      >
        <div style={{ width: '100%', maxWidth: 400 }}>
          <p style={{ color: 'var(--text2)', margin: 0 }}>个人信息设置</p>
          <Divider>账户安全</Divider>
          <p style={{ color: 'var(--text2)', margin: 0 }}>修改密码、二次验证</p>
          <Divider>通知偏好</Divider>
          <p style={{ color: 'var(--text2)', margin: 0 }}>邮件、短信、应用通知</p>
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="文字位置"
        description="文字可以靠左或靠右显示。"
        whenToUse="需要强调分组起始位置时使用靠左；需要保持视觉平衡时使用居中。"
        code='<Divider orientation="left">左侧</Divider>'
      >
        <div style={{ width: '100%', maxWidth: 400 }}>
          <Divider orientation="left">靠左</Divider>
          <Divider orientation="center">居中</Divider>
          <Divider orientation="right">靠右</Divider>
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="虚线"
        description="使用虚线样式，更轻量的分隔效果。"
        whenToUse="需要更柔和/次要的分隔效果；打印场景中使用虚线。"
        code='<Divider dashed />'
      >
        <div style={{ width: '100%', maxWidth: 400 }}>
          <p style={{ color: 'var(--text2)', margin: 0 }}>第一区块</p>
          <Divider dashed />
          <p style={{ color: 'var(--text2)', margin: 0 }}>第二区块</p>
          <Divider dashed />
          <p style={{ color: 'var(--text2)', margin: 0 }}>第三区块</p>
        </div>
      </ComponentShowcase>

      <ComponentShowcase
        title="垂直分隔线"
        description="垂直方向的分隔，用于内联元素之间的分隔。"
        whenToUse="按钮组之间的分隔、标签列表的分隔、面包屑导航中的分隔。"
        code='<Divider direction="vertical" />'
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: 'var(--text2)' }}>首页</span>
          <Divider direction="vertical" />
          <span style={{ color: 'var(--text2)' }}>文档</span>
          <Divider direction="vertical" />
          <span style={{ color: 'var(--text2)' }}>组件</span>
          <Divider direction="vertical" />
          <span style={{ color: 'var(--accent)' }}>Button</span>
        </div>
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
            <tr><td>direction</td><td>horizontal | vertical</td><td>horizontal</td><td>方向</td></tr>
            <tr><td>dashed</td><td>boolean</td><td>false</td><td>虚线样式</td></tr>
            <tr><td>plain</td><td>boolean</td><td>false</td><td>纯文字样式</td></tr>
            <tr><td>orientation</td><td>left | center | right</td><td>center</td><td>文字位置</td></tr>
            <tr><td>children</td><td>ReactNode</td><td>-</td><td>中间文字</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
