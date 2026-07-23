import { useState } from 'react';
import Modal, { Alert, Confirm } from '../components/Modal';
import ComponentShowcase from '../components/ComponentShowcase';
import { useModal, MODAL_TYPES } from '../context/ModalContext';

export default function ModalSection() {
  const [basicOpen, setBasicOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [nonModalOpen, setNonModalOpen] = useState(false);
  const [customOpen, setCustomOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { error, success, warning, info, ask } = useModal();

  // 全局弹窗测试
  const handleGlobalError = () => {
    error('这是一个错误提示示例', '操作失败');
  };

  const handleGlobalSuccess = () => {
    success('数据保存成功！', '保存完成');
  };

  const handleGlobalWarning = () => {
    warning('此操作不可撤销，请谨慎操作', '警告');
  };

  const handleGlobalAsk = () => {
    ask({
      title: '确认删除',
      content: '确定要删除这个项目吗？此操作不可撤销。',
      type: 'warning',
      confirmText: '删除',
      cancelText: '取消',
      onConfirm: () => {
        // 删除逻辑
        console.log('已确认删除');
      },
    });
  };

  return (
    <>
      <h2 className="demo-section-title">Modal 弹窗</h2>
      <p className="demo-section-desc">模态/非模态弹窗组件，支持多种类型和全局调用</p>

      {/* 全局调用 */}
      <ComponentShowcase
        title="全局调用（推荐）"
        description="使用 useModal hook 在任意组件中调用全局弹窗，无需手动管理 state。"
        whenToUse="需要从业务组件中触发弹窗时使用，推荐方式。"
        code={`const { error, success, warning, ask } = useModal();

// 错误提示
error('错误信息', '标题');

// 成功提示  
success('成功信息', '标题');

// 警告提示
warning('警告信息', '标题');

// 确认询问
ask({ title: '确认', content: '确定吗？', onConfirm: () => {} })`}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <button className="btn btn-error" onClick={handleGlobalError}>❌ Error</button>
          <button className="btn btn-success" onClick={handleGlobalSuccess}>✅ Success</button>
          <button className="btn btn-warning" onClick={handleGlobalWarning}>⚠️ Warning</button>
          <button className="btn btn-primary" onClick={handleGlobalAsk}>🤔 Confirm</button>
        </div>
      </ComponentShowcase>

      {/* 基础弹窗 */}
      <ComponentShowcase
        title="基础弹窗"
        description="最基础的弹窗组件，可自定义标题、内容和按钮。"
        whenToUse="需要自定义弹窗内容时使用。"
        code={`<Modal
  open={open}
  onClose={() => setOpen(false)}
  title="提示"
  content="这是一条提示信息"
  primaryText="确定"
  secondaryText="取消"
/>`}
      >
        <button className="btn btn-primary" onClick={() => setBasicOpen(true)}>
          打开弹窗
        </button>
        <Modal
          open={basicOpen}
          onClose={() => setBasicOpen(false)}
          title="提示"
          content="这是一条提示信息，可以在这里显示任何内容。"
          primaryText="确定"
          secondaryText="取消"
        />
      </ComponentShowcase>

      {/* 弹窗类型 */}
      <ComponentShowcase
        title="弹窗类型"
        description="预设四种类型：info、success、warning、error，每种类型有对应的图标和颜色。"
        whenToUse="根据操作结果选择合适的类型：错误用 error、成功用 success、警告用 warning、一般提示用 info。"
        code={`<Modal open={open} type="error" title="操作失败" ... />
<Modal open={open} type="success" title="保存成功" ... />
<Modal open={open} type="warning" title="警告" ... />
<Modal open={open} type="info" title="提示" ... />`}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <button className="btn btn-primary" onClick={() => setAlertOpen(true)}>打开类型弹窗</button>
        </div>
        <Modal
          open={alertOpen}
          onClose={() => setAlertOpen(false)}
          type="error"
          title="操作失败"
          content="保存数据时发生错误，请稍后重试。如果问题持续存在，请联系管理员。"
          primaryText="重试"
          secondaryText="取消"
          onPrimary={() => {
            console.log('重试');
            setAlertOpen(false);
          }}
        />
      </ComponentShowcase>

      {/* 非模态弹窗 */}
      <ComponentShowcase
        title="非模态弹窗"
        description="没有遮罩层的弹窗，可以同时操作页面内容，支持拖拽。"
        whenToUse="需要用户在不关闭弹窗的情况下继续操作页面时使用。"
        code={`<Modal
  open={open}
  onClose={() => setOpen(false)}
  modal={false}
  draggable
  title="非模态弹窗"
  ...
/>`}
      >
        <button className="btn btn-secondary" onClick={() => setNonModalOpen(true)}>
          打开非模态弹窗（可拖拽）
        </button>
        <Modal
          open={nonModalOpen}
          onClose={() => setNonModalOpen(false)}
          modal={false}
          draggable
          title="非模态弹窗"
          content="这是一个没有遮罩的弹窗，你可以拖拽它，也可以在下面继续操作页面内容。"
          primaryText="知道了"
        />
      </ComponentShowcase>

      {/* Alert 组件 */}
      <ComponentShowcase
        title="Alert 警告框"
        description="只有一个确定按钮的简洁提示。"
        whenToUse="用于显示需要用户确认的信息，如操作成功、失败、警告等。"
        code={`<Alert
  open={open}
  onClose={() => setOpen(false)}
  type="success"
  title="保存成功"
  content="你的修改已保存"
/>`}
      >
        <button className="btn btn-primary" onClick={() => setAlertOpen(true)}>
          打开 Alert
        </button>
        <Alert
          open={alertOpen}
          onClose={() => setAlertOpen(false)}
          type="success"
          title="保存成功"
          content="你的修改已成功保存。"
        />
      </ComponentShowcase>

      {/* Confirm 组件 */}
      <ComponentShowcase
        title="Confirm 确认框"
        description="带有确定和取消按钮的询问弹窗。"
        whenToUse="需要用户确认危险操作（如删除）时使用。"
        code={`<Confirm
  open={open}
  onClose={() => setOpen(false)}
  onConfirm={() => console.log('确认')}
  title="确认删除"
  content="确定要删除吗？此操作不可撤销。"
/>`}
      >
        <button className="btn btn-warning" onClick={() => setConfirmOpen(true)}>
          打开 Confirm
        </button>
        <Confirm
          open={confirmOpen}
          onClose={() => setConfirmOpen(false)}
          onConfirm={() => console.log('已确认')}
          type="warning"
          title="确认删除"
          content="确定要删除这个项目吗？此操作不可撤销。"
          confirmText="删除"
          cancelText="取消"
        />
      </ComponentShowcase>

      {/* 动画效果 */}
      <ComponentShowcase
        title="动画效果"
        description="支持三种动画：默认 fade、从中心放大 center、侧边滑入 drawer。"
        whenToUse="默认适合大多数场景；center 适合重要提示；drawer 适合设置面板。"
        code={`<Modal open={open} transitionName="center" ... />
<Modal open={open} transitionName="drawer" ... />`}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <button className="btn btn-secondary" onClick={() => setCustomOpen(true)}>
            Fade 动画
          </button>
          <button className="btn btn-secondary" onClick={() => setDrawerOpen(true)}>
            Drawer 动画
          </button>
        </div>
        <Modal
          open={customOpen}
          onClose={() => setCustomOpen(false)}
          transitionName="center"
          title="中心放大动画"
          content="这是一个从中心放大的动画效果。"
          primaryText="好的"
        />
        <Modal
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          transitionName="drawer"
          title="侧边滑入"
          content="这是一个从右侧滑入的动画效果。"
          primaryText="好的"
        />
      </ComponentShowcase>

      {/* 自定义内容 */}
      <ComponentShowcase
        title="自定义内容"
        description="通过 children 完全自定义弹窗内容，支持复杂布局。"
        whenToUse="需要显示表单、列表、图片等复杂内容时使用。"
        code={`<Modal open={open} onClose={() => setOpen(false)} title="自定义内容">
  <form>
    <input placeholder="输入内容" />
    <button type="submit">提交</button>
  </form>
</Modal>`}
      >
        <button className="btn btn-primary" onClick={() => setCustomOpen(true)}>
          打开自定义弹窗
        </button>
        <Modal
          open={customOpen}
          onClose={() => setCustomOpen(false)}
          title="用户信息"
          width={380}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, color: 'var(--muted)', marginBottom: 6 }}>用户名</label>
              <input 
                className="input" 
                placeholder="请输入用户名" 
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, color: 'var(--muted)', marginBottom: 6 }}>邮箱</label>
              <input 
                className="input" 
                placeholder="请输入邮箱" 
                style={{ width: '100%' }}
              />
            </div>
          </div>
        </Modal>
      </ComponentShowcase>

      {/* Props */}
      <div className="card card-pad-md" style={{ marginTop: 32 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 14 }}>
          Modal Props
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
            <tr><td>open</td><td>boolean</td><td>false</td><td>控制显示/隐藏</td></tr>
            <tr><td>onClose</td><td>function</td><td>-</td><td>关闭回调</td></tr>
            <tr><td>title</td><td>string</td><td>-</td><td>标题</td></tr>
            <tr><td>content</td><td>string</td><td>-</td><td>内容文本</td></tr>
            <tr><td>type</td><td>info | success | warning | error | confirm | custom</td><td>info</td><td>弹窗类型</td></tr>
            <tr><td>modal</td><td>boolean</td><td>true</td><td>false 为非模态</td></tr>
            <tr><td>draggable</td><td>boolean</td><td>false</td><td>是否可拖拽（仅非模态）</td></tr>
            <tr><td>width</td><td>number | string</td><td>420</td><td>弹窗宽度</td></tr>
            <tr><td>primaryText</td><td>string</td><td>确定</td><td>主按钮文字</td></tr>
            <tr><td>secondaryText</td><td>string</td><td>-</td><td>次按钮文字</td></tr>
            <tr><td>transitionName</td><td>fade | center | drawer</td><td>fade</td><td>动画类型</td></tr>
          </tbody>
        </table>
      </div>

      {/* useModal Hook */}
      <div className="card card-pad-md" style={{ marginTop: 32 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 14 }}>
          useModal Hook（全局调用）
        </div>
        <table className="demo-table">
          <thead>
            <tr>
              <th>方法</th>
              <th>参数</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>error(content, title?)</td><td>消息 + 标题</td><td>显示错误提示</td></tr>
            <tr><td>success(content, title?)</td><td>消息 + 标题</td><td>显示成功提示</td></tr>
            <tr><td>warning(content, title?)</td><td>消息 + 标题</td><td>显示警告提示</td></tr>
            <tr><td>info(content, title?)</td><td>消息 + 标题</td><td>显示信息提示</td></tr>
            <tr><td>ask(options)</td><td>{`{ title, content, onConfirm }`}</td><td>显示确认框</td></tr>
            <tr><td>openModal(options)</td><td>Modal 所有 props</td><td>打开自定义弹窗</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
