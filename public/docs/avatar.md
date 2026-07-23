# Avatar 头像

[[toc]]

## 简介

头像组件用于展示用户头像或组织图标。支持多种尺寸和状态指示。

## 使用场景

- 用户信息展示
- 评论头像
- 团队成员列表
- 消息列表

## 代码示例

```jsx
// 基础头像
<div className="avatar">
  <img src="/avatar.jpg" alt="用户头像" />
</div>

// 带头像占位
<div className="avatar avatar-placeholder">
  <span>张</span>
</div>

// 不同尺寸
<div className="avatar avatar-sm">小</div>
<div className="avatar avatar-md">中</div>
<div className="avatar avatar-lg">大</div>
<div className="avatar avatar-xl">特大</div>

// 带状态指示
<div className="avatar">
  <img src="/avatar.jpg" alt="在线用户" />
  <span className="avatar-status online"></span>
</div>
```

## 尺寸规格

| 尺寸 | 直径 | 适用场景 |
|------|------|----------|
| xs | 24px | 紧凑列表 |
| sm | 32px | 评论/回复 |
| md | 40px | 默认 |
| lg | 56px | 个人中心 |
| xl | 80px | 详情页 |

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| size | 头像尺寸 | `xs` \| `sm` \| `md` \| `lg` \| `xl` | `md` |
| src | 头像图片地址 | `string` | - |
| alt | 图片替代文本 | `string` | - |
| status | 状态指示 | `online` \| `offline` \| `busy` | - |
| className | 自定义类名 | `string` | - |

## 最佳实践

1. **提供备选**：图片加载失败时显示占位符
2. **尺寸一致**：同一列表保持相同尺寸
3. **隐私保护**：可使用姓名首字母
4. **状态明确**：在线状态应有视觉区分
