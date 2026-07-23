# Input 输入框

[[toc]]

## 简介

输入框是收集用户输入的基础组件。支持多种状态和变体，可搭配前缀/后缀图标使用。

## 使用场景

- 文本输入
- 搜索框
- 表单字段
- 密码输入
- 数值输入

## 代码示例

```jsx
// 基础输入框
<input className="input" placeholder="请输入..." />

// 填充样式
<input className="input input-filled" placeholder="填充样式" />

// 不同状态
<input className="input" placeholder="默认" />
<input className="input" value="禁用" disabled />
<input className="input error" placeholder="错误状态" />

// 带前缀/后缀
<div className="input-wrapper">
  <span className="input-prefix">🔍</span>
  <input className="input" placeholder="搜索..." />
</div>
```

## 状态类型

| 状态 | 说明 |
|------|------|
| default | 默认状态 |
| focus | 聚焦状态 |
| disabled | 禁用状态 |
| error | 错误状态 |
| readonly | 只读状态 |

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| variant | 变体类型 | `default` \| `filled` | `default` |
| state | 输入框状态 | `default` \| `error` \| `disabled` | `default` |
| placeholder | 占位文本 | `string` | - |
| className | 自定义类名 | `string` | - |

## 最佳实践

1. **清晰标签**：每个输入框配对应标签
2. **合理提示**：placeholder 作为辅助说明
3. **即时反馈**：错误状态应及时提示原因
4. **键盘适配**：数字输入使用 inputmode
