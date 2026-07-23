# Divider 分隔线

[[toc]]

## 简介

分隔线用于在内容之间创建视觉分隔，帮助组织信息层次。

## 使用场景

- 区块分隔
- 内容分组
- 表单字段分隔
- 列表项分隔

## 代码示例

```jsx
// 水平分隔线
<hr className="divider" />

// 带文字的分隔线
<div className="divider">
  <span className="divider-text">或</span>
</div>

// 垂直分隔线
<div className="divider divider-vertical"></div>

// 样式变体
<hr className="divider divider-dashed" />
<hr className="divider divider-dotted" />
```

## 变体类型

| 变体 | 描述 |
|------|------|
| solid | 实线（默认） |
| dashed | 虚线 |
| dotted | 点线 |
| vertical | 垂直方向 |

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| direction | 方向 | `horizontal` \| `vertical` | `horizontal` |
| variant | 线型 | `solid` \| `dashed` \| `dotted` | `solid` |
| withText | 是否带文字 | `boolean` | `false` |
| text | 分隔线文字 | `string` | - |

## 最佳实践

1. **适度使用**：不要过度分隔内容
2. **保持一致**：同类型分隔使用相同样式
3. **语义优先**：有意义的分组优于随机分隔
4. **留有边距**：分隔线两端留白
