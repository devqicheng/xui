# Badge 徽标

[[toc]]

## 简介

徽标组件用于显示数量、状态或标签。提供多种语义色彩和尺寸规格，适用于各类状态标记场景。

## 使用场景

- 消息数量提醒
- 在线状态指示
- 标签分类
- 步骤完成状态
- 角标提示

## 代码示例

```jsx
// 基础徽标
<Badge>Default</Badge>

// 语义色彩
<Badge variant="primary">Primary</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="danger">Danger</Badge>

// 尺寸规格
<Badge size="sm">小</Badge>
<Badge size="md">中</Badge>
<Badge size="lg">大</Badge>

// 带点状指示
<Badge dot>在线</Badge>
<Badge dot variant="success">忙碌</Badge>
```

## 变体类型

| 变体 | 语义 | 使用场景 |
|------|------|----------|
| default | 默认 | 一般信息 |
| primary | 主要 | 重要内容 |
| success | 成功 | 正面状态 |
| warning | 警告 | 注意提示 |
| danger | 危险 | 错误/危险 |

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| variant | 颜色变体 | `default` \| `primary` \| `success` \| `warning` \| `danger` | `default` |
| size | 尺寸规格 | `sm` \| `md` \| `lg` | `md` |
| dot | 是否显示点状指示器 | `boolean` | `false` |
| className | 自定义类名 | `string` | - |

## 最佳实践

1. **语义化使用**：根据状态选择对应色彩
2. **数量限制**：超过99显示99+
3. **避免滥用**：不要在每个元素上都加徽标
4. **可访问性**：确保颜色不是唯一的信息载体
