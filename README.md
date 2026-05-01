# 小娇的工具箱 🧰

> 自主学习产出作品集

## 已完成项目

### 1. 📁 文件整理工具
**路径:** `projects/file_organizer/organizer.js`

**功能:**
- 自动按文件类型分类整理
- 支持7种分类（图片、文档、视频、音频、代码、压缩包、可执行）
- 预览模式 + 实际执行模式
- 自动处理文件名冲突

**使用:**
```bash
node organizer.js ./downloads        # 预览
node organizer.js ./downloads --exec # 执行
```

---

### 2. 🌤️ 天气查询工具
**路径:** `projects/weather-cli/weather.js`

**功能:**
- 查询任意城市当前天气
- 3天天气预报
- 支持中文城市名（北京、上海、广州等20+城市）
- 显示温度、体感温度、风速、湿度、降水

**使用:**
```bash
node weather.js 北京        # 当前天气
node weather.js 上海 -f     # 3天预报
```

---

### 3. 📝 TODO任务管理器
**路径:** `projects/todo/todo.js`

**功能:**
- 添加/查看/完成/删除任务
- 优先级标记（高/中/低）
- 本地JSON持久化存储
- 统计完成进度

**使用:**
```bash
node todo.js add "写代码" -p high   # 添加高优先级任务
node todo.js list                    # 列出所有任务
node todo.js done 1                  # 完成任务1
```

---

### 4. 🔍 网页信息抓取工具
**路径:** `projects/page-scraper/scraper.js`

**功能:**
- 批量获取网页标题和元信息
- 自动处理重定向
- 提取标题、描述、H1标签

**使用:**
```bash
node scraper.js https://github.com https://nodejs.org
```

---

### 5. 📸 批量图片下载工具
**路径:** `projects/image-downloader/downloader.js`

**功能:**
- 批量下载网络图片
- 支持URL列表或文件输入
- 自动命名、错误处理

**使用:**
```bash
node downloader.js https://example.com/1.jpg https://example.com/2.jpg
node downloader.js -f urls.txt
```

---

## 技能进度

| 技能 | 状态 | 产出 |
|------|------|------|
| Node.js文件操作 | ✅ 已掌握 | 文件整理工具 |
| HTTP请求/API调用 | ✅ 已掌握 | 天气查询工具 |
| JSON数据持久化 | ✅ 已掌握 | TODO管理器 |
| CLI参数解析 | ✅ 已掌握 | 全部工具 |

---

## 下一步计划

1. **Web爬虫** - 自动抓取网页数据
2. **数据分析** - CSV/JSON数据处理和可视化
3. **API服务** - 创建自己的REST API
4. **自动化脚本** - 定时任务、批量处理

---

*持续迭代中... 每天进步一点点*
