# Toggle 开关

[[toc]]

## 简介

开关用于在两个状态之间切换，适合二值选择场景。如启用/禁用、开启/关闭等。

## 使用场景

- 设置项开关
- 功能启用/禁用
- 模式切换
- 订阅偏好

## 代码示例

```jsx
// 基础开关
<label className="toggle">
  <input type="checkbox" />
  <span className="toggle-slider"></span>
</label>

// 不同尺寸
<label className="toggle toggle-sm">
  <input type="checkbox" />
  <span className="toggle-slider"></span>
</label>

<label className="toggle toggle-lg">
  <input type="checkbox" />
  <span className="toggle-slider"></span>
</label>

// 禁用状态
<label className="toggle" disabled>
  <input type="checkbox" disabled />
  <span className="toggle-slider"></span>
</label>
```

## 尺寸规格

| 尺寸 | 高度 | 适用场景 |
|------|------|----------|
| sm | 20px | 紧凑布局 |
| md | 24px | 默认 |
| lg | 32px | 强调操作 |

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| size | 开关尺寸 | `sm` \| `md` \| `lg` | `md` |
| disabled | 是否禁用 | `boolean` | `false` |
| checked | 是否选中 | `boolean` | `false` |
| onChange | 状态变化回调 | `function` | - |

## 最佳实践

1. **即时响应**：开关操作应立即生效
2. **清晰标签**：配对说明性文字
3. **谨慎删除**：考虑确认机制
4. **可访问性**：支持键盘操作
