# 图标文件说明

## 需要的图标文件

小程序底部导航栏需要以下图标文件（共 10 个）：

### 普通状态图标（5个）
| 文件名 | 用途 | 建议尺寸 |
|--------|------|----------|
| home.png | 首页 | 81x81px |
| plan.png | 调理方案 | 81x81px |
| calendar.png | 年历 | 81x81px |
| calc.png | 推算 | 81x81px |
| book.png | 知识 | 81x81px |

### 选中状态图标（5个）
| 文件名 | 用途 | 建议尺寸 |
|--------|------|----------|
| home-active.png | 首页-选中 | 81x81px |
| plan-active.png | 调理方案-选中 | 81x81px |
| calendar-active.png | 年历-选中 | 81x81px |
| calc-active.png | 推算-选中 | 81x81px |
| book-active.png | 知识-选中 | 81x81px |

## 图标设计建议

### 颜色建议
- **普通状态**：灰色系 (#999999)
- **选中状态**：主题棕色 (#8B4513)

### 图标风格建议
- 线框风格（Outline）
- 简洁清晰，易于识别
- 保持一致的视觉风格

## 获取图标的方式

### 方式1：自己设计
使用设计软件（如 Figma、Sketch、Photoshop）制作，导出 PNG 格式。

### 方式2：使用图标库
推荐图标库：
- [Iconfont](https://www.iconfont.cn/) - 阿里巴巴图标库
- [Flaticon](https://www.flaticon.com/) 
- [FontAwesome](https://fontawesome.com/)

搜索关键词：
- 首页：home, main
- 调理方案：medical, health, plan
- 年历：calendar, date
- 推算：calculator, compute
- 知识：book, knowledge

### 方式3：临时解决方案
如果不想准备图标，可以修改 `app.json` 文件，移除 `iconPath` 和 `selectedIconPath` 配置：

```json
{
  "pagePath": "pages/index/index",
  "text": "首页"
}
```

这样小程序可以运行，只是底部导航栏没有图标，只有文字。

## 示例图标映射

| 页面 | 普通图标 | 选中图标 |
|------|----------|----------|
| 首页 | 🏠 房子图标 | 🏠 填充房子 |
| 调理方案 | 💊 药丸/健康 | 💊 填充药丸 |
| 年历 | 📅 日历 | 📅 填充日历 |
| 推算 | 🧮 算盘/计算 | 🧮 填充算盘 |
| 知识 | 📚 书籍 | 📚 填充书籍 |

---

**注意**：请将图标文件放入 `wyliu-miniapp/images/` 文件夹中，否则小程序会报错。
