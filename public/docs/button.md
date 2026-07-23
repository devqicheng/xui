# Button 按钮

[[toc]]

## 简介

按钮是用户与应用交互最直接的方式，用于触发操作如提交表单、打开对话框、执行某个动作等。

## 使用场景

- 提交表单
- 确认操作
- 打开/关闭对话框
- 切换页面
- 触发异步操作

## 代码示例

```jsx
// 基础按钮
<button className="btn btn-primary">主要按钮</button>

// 尺寸变体
<button className="btn btn-lg btn-primary">大按钮</button>
<button className="btn btn-md btn-primary">中按钮</button>
<button className="btn btn-sm btn-primary">小按钮</button>

// 样式变体
<button className="btn btn-primary">主要</button>
<button className="btn btn-secondary">次要</button>
<button className="btn btn-ghost">幽灵</button>
<button className="btn btn-danger">危险</button>
<button className="btn btn-outline">描边</button>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| variant | 按钮变体 | `primary` \| `secondary` \| `ghost` \| `danger` \| `outline` | `secondary` |
| size | 按钮尺寸 | `sm` \| `md` \| `lg` \| `xl` | `md` |
| disabled | 是否禁用 | `boolean` | `false` |
| onClick | 点击回调 | `() => void` | - |

## 最佳实践

1. **一个主按钮**：每个页面或表单尽量只有一个主要操作
2. **语义化**：使用 danger 变体表示危险操作
3. **状态反馈**：异步操作时配合 Loading 状态
4. **可访问性**：确保禁用状态有明确的视觉提示
