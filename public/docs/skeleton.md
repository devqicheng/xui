# Skeleton 骨架屏

[[toc]]

## 简介

骨架屏是在内容加载前显示的占位符，提供视觉反馈。避免用户面对空白屏幕。

## 使用场景

- 页面初始加载
- 列表数据加载
- 卡片内容加载
- 图片占位

## 代码示例

```jsx
// 文本骨架
<div className="skeleton skeleton-text"></div>
<div className="skeleton skeleton-text" style={{ width: '60%' }}></div>

// 圆形骨架（头像）
<div className="skeleton skeleton-circle"></div>

// 矩形骨架
<div className="skeleton skeleton-rect"></div>

// 组合骨架
<div className="skeleton-card">
  <div className="skeleton skeleton-rect" style={{ height: 120 }}></div>
  <div className="skeleton skeleton-text" style={{ width: '70%' }}></div>
  <div className="skeleton skeleton-text"></div>
</div>
```

## 骨架类型

| 类型 | 类名 | 用途 |
|------|------|------|
| 文本 | skeleton-text | 文字行 |
| 圆形 | skeleton-circle | 头像 |
| 矩形 | skeleton-rect | 图片/卡片 |
| 按钮 | skeleton-btn | 按钮占位 |

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| variant | 骨架类型 | `text` \| `circle` \| `rect` | `text` |
| width | 宽度 | `string` \| `number` | `100%` |
| height | 高度 | `string` \| `number` | 适应类型 |
| className | 自定义类名 | `string` | - |

## 最佳实践

1. **匹配结构**：骨架应与实际内容结构相似
2. **适度动画**：shimmer 动画提供动态感
3. **快速切换**：内容加载后立即切换
4. **避免闪烁**：不要让骨架闪烁或跳动
