import Avatar, { AvatarGroup } from '../components/Avatar';
import ComponentShowcase from '../components/ComponentShowcase';

export default function AvatarSection() {
  return (
    <>
      <h2 className="demo-section-title">Avatar 头像</h2>
      <p className="demo-section-desc">用于展示用户头像或组织图标，支持多种尺寸和状态指示</p>

      <ComponentShowcase
        title="基础用法"
        description="支持图片头像和文字头像两种形式。"
        whenToUse="展示用户头像、评论列表、用户卡片等需要区分不同用户/组织的场景。"
        code='<Avatar name="张三" />'
      >
        <Avatar name="张" size="sm" />
        <Avatar name="李四" size="md" />
        <Avatar name="王五" size="lg" />
        <Avatar name="赵六" size="xl" />
      </ComponentShowcase>

      <ComponentShowcase
        title="图片头像"
        description="使用图片 URL 展示头像。"
        whenToUse="用户上传了头像照片时使用。"
        code='<Avatar src="/avatar.jpg" alt="用户头像" />'
      >
        <Avatar
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
          name="Felix"
          size="lg"
        />
        <Avatar
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka"
          name="Aneka"
          size="lg"
        />
        <Avatar
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Luna"
          name="Luna"
          size="lg"
        />
      </ComponentShowcase>

      <ComponentShowcase
        title="尺寸 Size"
        description="五种尺寸规格，适应不同密度的布局需求。"
        whenToUse="xs 用于表格等紧凑场景；sm 用于评论列表；md 为默认尺寸；lg 用于用户卡片；xl 用于个人主页。"
        code='<Avatar name="张三" size="lg" />'
      >
        <Avatar name="张" size="xs" />
        <Avatar name="李" size="sm" />
        <Avatar name="王" size="md" />
        <Avatar name="赵" size="lg" />
        <Avatar name="孙" size="xl" />
      </ComponentShowcase>

      <ComponentShowcase
        title="形状 Shape"
        description="支持圆形、方形、圆角矩形三种形状。"
        whenToUse="用户头像用圆形；产品/组织图标用方形或圆角矩形。"
        code='<Avatar name="张三" shape="square" />'
      >
        <Avatar name="张" shape="circle" />
        <Avatar name="李" shape="square" />
        <Avatar name="王" shape="rounded" />
      </ComponentShowcase>

      <ComponentShowcase
        title="状态指示器"
        description="显示用户的在线状态。"
        whenToUse="实时通讯应用、团队协作工具等需要显示用户在线状态的功能。"
        code='<Avatar name="张三" status="online" />'
      >
        <Avatar name="张" status="online" />
        <Avatar name="李" status="offline" />
        <Avatar name="王" status="busy" />
        <Avatar name="赵" status="away" />
      </ComponentShowcase>

      <ComponentShowcase
        title="头像组"
        description="多个头像堆叠显示，适合团队成员展示。"
        whenToUse="项目团队成员、文章共同作者、群组成员等需要展示多个相关用户的场景。"
        code={`<AvatarGroup max={3}>
  <Avatar name="张" />
  <Avatar name="李" />
  <Avatar name="王" />
  <Avatar name="赵" />
</AvatarGroup>`}
      >
        <AvatarGroup max={4}>
          <Avatar name="张" />
          <Avatar name="李" />
          <Avatar name="王" />
          <Avatar name="赵" />
        </AvatarGroup>
      </ComponentShowcase>

      <ComponentShowcase
        title="徽标 Badge"
        description="头像右上角显示数字徽标。"
        whenToUse="消息数量、未读通知数等需要用数字强调的场景。"
        code='<Avatar name="张三" badge={5} />'
      >
        <Avatar name="张" badge={3} />
        <Avatar name="李" badge={99} />
        <Avatar name="王" badge="NEW" />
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
            <tr><td>src</td><td>string</td><td>-</td><td>图片 URL</td></tr>
            <tr><td>name</td><td>string</td><td>-</td><td>显示的首字母</td></tr>
            <tr><td>size</td><td>xs | sm | md | lg | xl</td><td>md</td><td>尺寸</td></tr>
            <tr><td>shape</td><td>circle | square | rounded</td><td>circle</td><td>形状</td></tr>
            <tr><td>status</td><td>online | offline | busy | away</td><td>-</td><td>在线状态</td></tr>
            <tr><td>badge</td><td>number | string</td><td>-</td><td>徽标内容</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
