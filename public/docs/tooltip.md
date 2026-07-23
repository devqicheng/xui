# Tooltip 提示

[[toc]]

## 简介

工具提示在鼠标悬停时显示，提供补充说明或操作提示。

## 使用场景

- 图标说明
- 省略文本补充
- 操作提示
- 快捷键提示

## 代码示例

```jsx
// 基础提示
<div className="tooltip" data-tooltip="这是一段提示文字">
  <span>悬停查看</span>
</div>

// 不同位置
<div className="tooltip tooltip-top" data-tooltip="上方提示">上</div>
<div className="tooltip tooltip-bottom" data-tooltip="下方提示">下</div>
<div className="tooltip tooltip-left" data-tooltip="左侧提示">左</div>
<div className="tooltip tooltip-right" data-tooltip="右侧提示">右</div>

// 带HTML内容
<div className="tooltip" data-tooltip="<strong>加粗</strong>提示">
  悬停查看
</div>
```

## 位置变体

| 位置 | 描述 |
|------|------|
| top | 上方（默认） |
| bottom | 下方 |
| left | 左侧 |
| right | 右侧 |

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| content | 提示内容 | `string` | - |
| position | 显示位置 | `top` \| `bottom` \| `left` \| `right` | `top` |
| delay | 延迟显示(ms) | `number` | `200` |
| disabled | 是否禁用 | `boolean` | `false` |

## 最佳实践

1. **简洁精炼**：提示文字应简短
2. **及时响应**：延迟不宜过长
3. **避免遮挡**：注意提示位置不遮挡重要信息
4. **可访问性**：提供 aria-label
