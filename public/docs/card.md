# Card 卡片

[[toc]]

## 简介

卡片是容纳和组织内容的容器组件。提供多种变体和交互效果，适用于仪表盘、表单、列表等多种场景。

## 使用场景

- 数据展示卡片
- 产品列表项
- 用户信息卡片
- 新闻/文章摘要
- 操作面板

## 代码示例

```jsx
// 基础卡片
<div className="card card-pad-md">
  <h3>卡片标题</h3>
  <p>卡片内容...</p>
</div>

// 带边框卡片
<div className="card card-border-md">
  内容
</div>

// 悬浮效果
<div className="card card-interactive">
  悬停查看效果
</div>

// 填充样式
<div className="card card-filled">
  填充背景
</div>
```

## 变体类型

| 变体 | 描述 |
|------|------|
| card | 默认透明卡片 |
| card-filled | 填充背景 |
| card-border-sm/md/lg | 不同边框粗细 |
| card-interactive | 可交互（hover效果） |
| card-pad-sm/md/lg | 不同内边距 |

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| variant | 变体类型 | `default` \| `filled` \| `interactive` | `default` |
| padding | 内边距规格 | `sm` \| `md` \| `lg` \| `none` | `md` |
| border | 边框规格 | `sm` \| `md` \| `lg` \| `none` | `none` |
| className | 自定义类名 | `string` | - |

## 最佳实践

1. **内容聚焦**：每张卡片一个核心信息
2. **视觉层次**：标题突出，内容清晰
3. **适度留白**：保持呼吸感，不要过密
4. **交互反馈**：可点击的卡片应有hover效果
