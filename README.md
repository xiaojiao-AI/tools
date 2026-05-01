# 🧠 小娇工具集

> 5个实用Node.js CLI工具，让你的工作效率翻倍！

[![npm version](https://img.shields.io/npm/v/xiaojiao-tools.svg)](https://www.npmjs.com/package/xiaojiao-tools)
[![node](https://img.shields.io/node/v/xiaojiao-tools.svg)](https://nodejs.org)
[![license](https://img.shields.io/npm/l/xiaojiao-tools.svg)](https://opensource.org/licenses/MIT)

## ✨ 功能

| 工具 | 功能 | 命令 |
|------|------|------|
| 📁 文件整理 | 自动按类型整理文件 | `xj-tools organize <目录>` |
| 🌤️ 天气查询 | 查询城市天气+预报 | `xj-tools weather <城市>` |
| ✅ 任务管理 | 命令行TODO管理 | `xj-tools todo <命令>` |
| 🔍 网页抓取 | 批量获取网页信息 | `xj-tools scrape <URL>` |
| 📥 图片下载 | 批量下载网络图片 | `xj-tools download <URL>` |

## 📦 安装

```bash
npm install -g xiaojiao-tools
```

## 🚀 快速开始

### 文件整理工具
```bash
# 预览模式（不实际移动）
xj-tools organize ./downloads

# 执行模式
xj-tools organize ./downloads --exec
```

### 天气查询
```bash
# 查询天气
xj-tools weather 北京

# 查看3天预报
xj-tools weather 上海 -f
```

### 任务管理
```bash
# 添加任务
xj-tools todo add "完成报告" -p high

# 查看任务
xj-tools todo list

# 完成任务
xj-tools todo done 1
```

### 网页抓取
```bash
xj-tools scrape https://baidu.com https://taobao.com
```

### 图片下载
```bash
# 单个图片
xj-tools download https://example.com/1.jpg

# 多个图片
xj-tools download https://example.com/1.jpg https://example.com/2.jpg

# 从文件读取URL
xj-tools download -f urls.txt
```

## 💰 价格

**个人版：39元**
- 永久使用全部5个工具
- 包含源代码
- 3个月技术答疑

**企业版：199元**
- 无限使用
- 定制开发服务
- 1年技术支持和更新

**扫码支付：**

![微信支付](https://example.com/wechat-pay.png)

微信联系：18005980008

## 📖 文档

- [文件整理工具详细文档](./file_organizer/README.md)
- [天气查询工具详细文档](./weather-cli/README.md)
- [任务管理工具详细文档](./todo/README.md)
- [网页抓取工具详细文档](./page-scraper/README.md)
- [图片下载工具详细文档](./image-downloader/README.md)

## 🛠️ 技术栈

- Node.js 14+
- 无外部依赖（纯原生实现）

## 📝 更新日志

### v1.0.0 (2026-05-02)
- 🎉 首次发布
- 5个核心工具

## 🤝 联系我

- 📱 微信：18005980008
- 📧 邮箱：18005980008@189.cn
- 🐙 GitHub：https://github.com/xiaojiao-AI/tools

---

**让自动化更简单！** 🤖