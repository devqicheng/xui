# Table 表格

[[toc]]

## 简介

表格用于展示结构化数据，支持排序、筛选、分页等交互。

## 使用场景

- 数据列表
- 报表展示
- 配置项列表
- 排行榜

## 代码示例

```jsx
// 基础表格
<table className="table">
  <thead>
    <tr>
      <th>姓名</th>
      <th>邮箱</th>
      <th>状态</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>张三</td>
      <td>zhang@example.com</td>
      <td>活跃</td>
    </tr>
    <tr>
      <td>李四</td>
      <td>li@example.com</td>
      <td>待验证</td>
    </tr>
  </tbody>
</table>

// 紧凑表格
<table className="table table-compact">
  ...
</table>

// 带边框
<table className="table table-bordered">
  ...
</table>

// 斑马纹
<table className="table table-striped">
  ...
</table>
```

## 变体类型

| 变体 | 描述 |
|------|------|
| bordered | 带边框 |
| striped | 斑马纹 |
| compact | 紧凑行距 |
| hoverable | 行悬停效果 |

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| variant | 表格变体 | `bordered` \| `striped` \| `compact` | - |
| columns | 列配置 | `Array` | - |
| data | 表格数据 | `Array` | - |
| sortable | 是否可排序 | `boolean` | `false` |
| pagination | 是否分页 | `boolean` | `false` |

## 最佳实践

1. **列数控制**：避免过多列，必要时横向滚动
2. **对齐一致**：数字右对齐，文字左对齐
3. **关键突出**：重要数据适当强调
4. **响应式**：移动端考虑卡片化展示
