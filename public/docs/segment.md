# Segment 分段器

[[toc]]

## 简介

分段器用于在多个选项之间切换，适合平级的互斥选项组。

## 使用场景

- 视图切换
- 时间范围选择
- 筛选条件
- 模式切换

## 代码示例

```jsx
// 基础分段器
<div className="segment">
  <button className="segment-item active">选项一</button>
  <button className="segment-item">选项二</button>
  <button className="segment-item">选项三</button>
</div>

// 填充样式
<div className="segment segment-filled">
  <button className="segment-item active">日</button>
  <button className="segment-item">周</button>
  <button className="segment-item">月</button>
</div>

// 描边样式
<div className="segment segment-outlined">
  <button className="segment-item active">左</button>
  <button className="segment-item">中</button>
  <button className="segment-item">右</button>
</div>

// 胶囊样式
<div className="segment segment-pill">
  <button className="segment-item active">开启</button>
  <button className="segment-item">关闭</button>
</div>
```

## 变体类型

| 变体 | 描述 |
|------|------|
| default | 默认填充 |
| outlined | 描边样式 |
| filled | 填充背景 |
| pill | 胶囊形状 |

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| variant | 变体类型 | `default` \| `outlined` \| `filled` \| `pill` | `default` |
| size | 尺寸规格 | `sm` \| `md` \| `lg` | `md` |
| items | 选项数组 | `Array<string>` | - |
| value | 当前选中值 | `string` | - |
| onChange | 变化回调 | `function` | - |

## 最佳实践

1. **选项精简**：不超过5个选项
2. **清晰标签**：选项名称简短明了
3. **即时反馈**：切换时应立即响应
4. **状态同步**：与内容保持一致
