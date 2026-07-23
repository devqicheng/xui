# Loading 加载

[[toc]]

## 简介

加载组件用于表示内容正在加载中。支持多种形态和尺寸，可用于不同场景。

## 使用场景

- 页面初始加载
- 数据刷新
- 按钮加载状态
- 内容区域加载

## 代码示例

```jsx
// 环形加载
<div className="loading-ring">
  <div className="loading-ring-core"></div>
</div>

// 圆点加载
<div className="loading-dots">
  <span className="loading-dot"></span>
  <span className="loading-dot"></span>
  <span className="loading-dot"></span>
</div>

// 全屏加载
<div className="loading-overlay">
  <div className="loading-ring"></div>
</div>

// 按钮内加载
<button className="btn btn-primary">
  <span className="loading-ring-sm"></span>
  加载中...
</button>
```

## 形态类型

| 形态 | 描述 |
|------|------|
| ring | 环形旋转 |
| dots | 圆点跳动 |
| pulse | 脉冲效果 |
| spinner | 经典纺锤 |

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| variant | 加载形态 | `ring` \| `dots` \| `pulse` | `ring` |
| size | 尺寸规格 | `sm` \| `md` \| `lg` | `md` |
| color | 加载颜色 | `string` | `currentColor` |

## 最佳实践

1. **明确反馈**：让用户知道正在加载
2. **避免长时间**：超过3秒考虑进度提示
3. **可取消**：考虑提供取消选项
4. **场景适配**：选择合适的加载形态
