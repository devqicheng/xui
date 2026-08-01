// ============================================================
// components/business/ModalSectionDemos.jsx — Modal 文档区子组件
// 宪章 4.1：拆分自 ModalSection.jsx，每个子组件单一职责且 <200 行。
// ============================================================
import { useState } from 'react'
import Modal from '../feedback/Modal'
import { Alert, Confirm } from '../feedback/ModalPresets'
import ComponentShowcase from '../common/ComponentShowcase'
import { useModal } from '../../stores/modalStore'

/**
 * 全局调用 Demo：演示 useModal hook
 * @returns {JSX.Element}
 */
export function GlobalModalDemo() {
  const { error, success, warning, ask } = useModal()

  const handleGlobalError = () => error('这是一个错误提示示例', '操作失败')
  const handleGlobalSuccess = () => success('数据保存成功！', '保存完成')
  const handleGlobalWarning = () => warning('此操作不可撤销，请谨慎操作', '警告')
  const handleGlobalAsk = () =>
    ask({
      title: '确认删除',
      content: '确定要删除这个项目吗？此操作不可撤销。',
      type: 'warning',
      confirmText: '删除',
      cancelText: '取消',
      onConfirm: () => {
        // TODO: 接入真实删除逻辑
      },
    })

  return (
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
        <button className="btn btn-error" onClick={handleGlobalError}>
          ❌ Error
        </button>
        <button className="btn btn-success" onClick={handleGlobalSuccess}>
          ✅ Success
        </button>
        <button className="btn btn-warning" onClick={handleGlobalWarning}>
          ⚠️ Warning
        </button>
        <button className="btn btn-primary" onClick={handleGlobalAsk}>
          🤔 Confirm
        </button>
      </div>
    </ComponentShowcase>
  )
}

/**
 * 基础弹窗 Demo
 * @returns {JSX.Element}
 */
export function BasicModalDemo() {
  const [open, setOpen] = useState(false)

  return (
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
      <button className="btn btn-primary" onClick={() => setOpen(true)}>
        打开弹窗
      </button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="提示"
        content="这是一条提示信息，可以在这里显示任何内容。"
        primaryText="确定"
        secondaryText="取消"
      />
    </ComponentShowcase>
  )
}

/**
 * 弹窗类型 Demo：info / success / warning / error
 * @returns {JSX.Element}
 */
export function TypeModalDemo() {
  const [open, setOpen] = useState(false)

  return (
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
        <button className="btn btn-primary" onClick={() => setOpen(true)}>
          打开类型弹窗
        </button>
      </div>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        type="error"
        title="操作失败"
        content="保存数据时发生错误，请稍后重试。如果问题持续存在，请联系管理员。"
        primaryText="重试"
        secondaryText="取消"
        onPrimary={() => {
          // TODO: 接入重试逻辑
          setOpen(false)
        }}
      />
    </ComponentShowcase>
  )
}

/**
 * 非模态弹窗 Demo（可拖拽）
 * @returns {JSX.Element}
 */
export function NonModalDemo() {
  const [open, setOpen] = useState(false)

  return (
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
      <button className="btn btn-secondary" onClick={() => setOpen(true)}>
        打开非模态弹窗（可拖拽）
      </button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        modal={false}
        draggable
        title="非模态弹窗"
        content="这是一个没有遮罩的弹窗，你可以拖拽它，也可以在下面继续操作页面内容。"
        primaryText="知道了"
      />
    </ComponentShowcase>
  )
}

/**
 * Alert / Confirm 快捷组件 Demo
 * @returns {JSX.Element}
 */
export function AlertConfirmDemo() {
  const [alertOpen, setAlertOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  return (
    <>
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
          onConfirm={() => {
            // TODO: 接入删除逻辑
          }}
          type="warning"
          title="确认删除"
          content="确定要删除这个项目吗？此操作不可撤销。"
          confirmText="删除"
          cancelText="取消"
        />
      </ComponentShowcase>
    </>
  )
}

/**
 * 动画效果 Demo
 * @returns {JSX.Element}
 */
export function AnimationModalDemo() {
  const [customOpen, setCustomOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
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
  )
}

/**
 * 自定义内容 Demo（children 完全自定义）
 * @returns {JSX.Element}
 */
export function CustomContentDemo() {
  const [open, setOpen] = useState(false)

  return (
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
      <button className="btn btn-primary" onClick={() => setOpen(true)}>
        打开自定义弹窗
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="用户信息" width={380}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label
              style={{ display: 'block', fontSize: 12, color: 'var(--muted)', marginBottom: 6 }}
            >
              用户名
            </label>
            <input className="input" placeholder="请输入用户名" style={{ width: '100%' }} />
          </div>
          <div>
            <label
              style={{ display: 'block', fontSize: 12, color: 'var(--muted)', marginBottom: 6 }}
            >
              邮箱
            </label>
            <input className="input" placeholder="请输入邮箱" style={{ width: '100%' }} />
          </div>
        </div>
      </Modal>
    </ComponentShowcase>
  )
}

/**
 * Modal Props 属性表
 * @returns {JSX.Element}
 */
export function ModalPropsTable() {
  const rows = [
    ['open', 'boolean', 'false', '控制显示/隐藏'],
    ['onClose', 'function', '-', '关闭回调'],
    ['title', 'string', '-', '标题'],
    ['content', 'string', '-', '内容文本'],
    ['type', 'info | success | warning | error | confirm | custom', 'info', '弹窗类型'],
    ['modal', 'boolean', 'true', 'false 为非模态'],
    ['draggable', 'boolean', 'false', '是否可拖拽（仅非模态）'],
    ['width', 'number | string', '420', '弹窗宽度'],
    ['primaryText', 'string', '确定', '主按钮文字'],
    ['secondaryText', 'string', '-', '次按钮文字'],
    ['transitionName', 'fade | center | drawer', 'fade', '动画类型'],
  ]

  return (
    <div className="card card-pad-md" style={{ marginTop: 32 }}>
      <div className="demo-table-title">Modal Props</div>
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
          {rows.map(([prop, type, def, desc]) => (
            <tr key={prop}>
              <td>{prop}</td>
              <td>{type}</td>
              <td>{def}</td>
              <td>{desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/**
 * useModal Hook 方法表
 * @returns {JSX.Element}
 */
export function UseModalTable() {
  const rows = [
    ['error(content, title?)', '消息 + 标题', '显示错误提示'],
    ['success(content, title?)', '消息 + 标题', '显示成功提示'],
    ['warning(content, title?)', '消息 + 标题', '显示警告提示'],
    ['info(content, title?)', '消息 + 标题', '显示信息提示'],
    ['ask(options)', '{ title, content, onConfirm }', '显示确认框'],
    ['openModal(options)', 'Modal 所有 props', '打开自定义弹窗'],
  ]

  return (
    <div className="card card-pad-md" style={{ marginTop: 32 }}>
      <div className="demo-table-title">useModal Hook（全局调用）</div>
      <table className="demo-table">
        <thead>
          <tr>
            <th>方法</th>
            <th>参数</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([method, args, desc]) => (
            <tr key={method}>
              <td>{method}</td>
              <td>{args}</td>
              <td>{desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default {}
