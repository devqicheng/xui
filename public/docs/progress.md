# Progress 进度条

[[toc]]

## 简介

进度条用于展示操作或加载的进度。支持条形和环形两种形态，适用于多种场景。

## 使用场景

- 文件上传/下载
- 数据加载进度
- 任务完成度
- 指标达成率

## 代码示例

```jsx
// 条形进度条
<div className="progress">
  <div className="progress-bar" style={{ width: '60%' }}></div>
</div>

// 带标签
<div className="progress">
  <div className="progress-bar" style={{ width: '75%' }}>
    <span className="progress-label">75%</span>
  </div>
</div>

// 条纹动画
<div className="progress progress-striped">
  <div className="progress-bar" style={{ width: '40%' }}></div>
</div>

// 语义色彩
<div className="progress progress-success">...</div>
<div className="progress progress-warning">...</div>
<div className="progress progress-danger">...</div>
```

## 变体类型

| 变体 | 描述 |
|------|------|
| 条形 | 水平进度条 |
| 环形 | 圆形进度指示器 |
| 条纹 | 带动画条纹 |
| 带标签 | 显示百分比 |

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| value | 进度值(0-100) | `number` | `0` |
| variant | 色彩变体 | `default` \| `success` \| `warning` \| `danger` | `default` |
| striped | 是否条纹 | `boolean` | `false` |
| animated | 是否动画 | `boolean` | `false` |
| showLabel | 是否显示标签 | `boolean` | `false` |

## 最佳实践

1. **准确反馈**：进度值应真实反映实际进度
2. **避免停滞**：长时间操作提供取消选项
3. **色彩语义**：根据进度状态选择颜色
4. **可访问性**：提供 ARIA 标签
