# Icon 图标

[[toc]]

## 简介

图标组件基于 Lucide Icons 风格设计，提供简洁、一致的 SVG 图标集。所有图标支持主题色继承，可以任意调整尺寸。

## 使用场景

- 按钮图标
- 导航指示
- 状态提示
- 功能说明
- 装饰元素

## 代码示例

```jsx
// 基础用法
<Icon name="home" />

// 不同尺寸
<Icon name="star" size={16} />
<Icon name="star" size={20} />
<Icon name="star" size={24} />
<Icon name="star" size={32} />

// 使用主题色
<Icon name="check" color="var(--success)" />

// 自定义颜色
<Icon name="alert" color="#f59e0b" />
```

## 可用图标

| 图标名 | 描述 |
|--------|------|
| home | 首页 |
| user | 用户 |
| settings | 设置 |
| star | 星标 |
| heart | 心形 |
| check | 对勾 |
| close | 关闭 |
| plus | 添加 |
| minus | 减少 |
| search | 搜索 |
| menu | 菜单 |
| arrow-right | 箭头 |

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| name | 图标名称 | `string` | - |
| size | 图标尺寸 | `number` | `20` |
| color | 图标颜色 | `string` | `currentColor` |
| className | 自定义类名 | `string` | - |

## 最佳实践

1. **尺寸一致**：同一功能区域的图标保持相同尺寸
2. **颜色协调**：使用 CSS 变量保持主题一致性
3. **语义化命名**：图标名称应表达其功能含义
