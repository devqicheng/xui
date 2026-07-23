import Table from '../components/Table';
import Badge from '../components/Badge';
import ComponentShowcase from '../components/ComponentShowcase';

const COLUMNS = [
  { title: '姓名', dataIndex: 'name' },
  { title: '邮箱', dataIndex: 'email' },
  { title: '角色', dataIndex: 'role', render: (val) => (
    <Badge variant={val === '管理员' ? 'accent' : 'default'}>{val}</Badge>
  )},
  { title: '状态', dataIndex: 'status', render: (val) => (
    <Badge variant={val === '活跃' ? 'success' : 'default'} dot>{val}</Badge>
  )},
];

const DATA = [
  { id: 1, name: '张三', email: 'zhangsan@example.com', role: '管理员', status: '活跃' },
  { id: 2, name: '李四', email: 'lisi@example.com', role: '编辑', status: '活跃' },
  { id: 3, name: '王五', email: 'wangwu@example.com', role: '访客', status: '停用' },
];

export default function TableSection() {
  return (
    <>
      <h2 className="demo-section-title">Table 表格</h2>
      <p className="demo-section-desc">用于展示结构化数据，支持排序、筛选、分页等交互</p>

      <ComponentShowcase
        title="基础表格"
        description="最基础的行列数据展示。"
        whenToUse="后台管理系统、数据列表页面等需要展示多条结构化数据的场景。"
        code={`<Table columns={columns} data={data} />`}
      >
        <Table columns={COLUMNS} data={DATA} />
      </ComponentShowcase>

      <ComponentShowcase
        title="带边框"
        description="单元格和表头都有边框线，视觉更明确。"
        whenToUse="需要清晰展示单元格边界的场景，如数据对比、配置表格。"
        code='<Table columns={columns} data={data} bordered />'
      >
        <Table columns={COLUMNS} data={DATA} bordered />
      </ComponentShowcase>

      <ComponentShowcase
        title="斑马纹"
        description="奇偶行交替背景色，增强行与行之间的可辨识度。"
        whenToUse="数据行较多，需要帮助用户快速定位特定行的场景。"
        code='<Table columns={columns} data={data} striped />'
      >
        <Table columns={COLUMNS} data={DATA} striped />
      </ComponentShowcase>

      <ComponentShowcase
        title="紧凑模式"
        description="减少内边距，适合数据密集的表格。"
        whenToUse="表格列数较多或需要在有限空间内展示数据的场景。"
        code='<Table columns={columns} data={data} compact />'
      >
        <Table columns={COLUMNS} data={DATA} compact bordered />
      </ComponentShowcase>

      <ComponentShowcase
        title="空状态"
        description="数据为空时显示的占位提示。"
        whenToUse="任何表格都需要配置空状态提示，提升用户体验。"
        code='<Table columns={columns} data={[]} emptyText="暂无数据" />'
      >
        <Table columns={COLUMNS} data={[]} />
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
            <tr><td>columns</td><td>array</td><td>[]</td><td>列配置，title/dataIndex/render/width/align</td></tr>
            <tr><td>data</td><td>array</td><td>[]</td><td>数据源数组</td></tr>
            <tr><td>striped</td><td>boolean</td><td>false</td><td>斑马纹</td></tr>
            <tr><td>hoverable</td><td>boolean</td><td>true</td><td>行悬停效果</td></tr>
            <tr><td>bordered</td><td>boolean</td><td>false</td><td>带边框</td></tr>
            <tr><td>compact</td><td>boolean</td><td>false</td><td>紧凑模式</td></tr>
            <tr><td>emptyText</td><td>string</td><td>暂无数据</td><td>空状态文字</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
