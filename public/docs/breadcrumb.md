# Breadcrumb 面包屑

[[toc]]

## 简介

面包屑导航显示当前页面在网站层级中的位置，帮助用户理解网站结构并快速返回上级。

## 使用场景

- 多层级页面导航
- 分类页面路径
- 商品详情页
- 文档页面导航

## 代码示例

```jsx
// 基础面包屑
<nav className="breadcrumb">
  <a href="/">首页</a>
  <span className="breadcrumb-separator">/</span>
  <a href="/products">产品</a>
  <span className="breadcrumb-separator">/</span>
  <span className="breadcrumb-current">详情</span>
</nav>

// 带图标
<nav className="breadcrumb">
  <a href="/">🏠 首页</a>
  <span className="breadcrumb-separator">/</span>
  <a href="/products">📦 产品</a>
</nav>

// 省略显示
<nav className="breadcrumb">
  <a href="/">首页</a>
  <span className="breadcrumb-separator">/</span>
  <span className="breadcrumb-ellipsis">...</span>
  <span className="breadcrumb-separator">/</span>
  <span className="breadcrumb-current">当前页面</span>
</nav>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| separator | 分隔符 | `string` | `/` |
| items | 面包屑项数组 | `Array` | - |

## 最佳实践

1. **路径完整**：显示完整导航路径
2. **当前页高亮**：最后一项不应可点击
3. **合理层级**：避免过深的嵌套
4. **响应式**：移动端可折叠
