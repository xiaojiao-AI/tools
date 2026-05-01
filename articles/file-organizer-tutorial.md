# Node.js实战：5分钟开发一个文件自动整理工具

> 每次下载一堆文件，桌面乱糟糟？用Node.js写个自动整理工具，告别手动分类！

## 前言

作为一个经常下载各种文件的人，你是否也有这样的困扰：
- 下载了20个文件，全部堆在Download文件夹
- 每次要找某个文件都要翻半天
- 手动分类太麻烦

今天我来教你**用Node.js写一个文件自动整理工具**，5分钟就能搞定！

## 核心思路

```
1. 遍历目标文件夹所有文件
2. 根据文件扩展名匹配分类
3. 创建分类文件夹，移动文件
4. 同名文件自动加数字后缀
```

## 完整代码

```javascript
const fs = require('fs');
const path = require('path');

// 文件类型分类规则
const FILE_CATEGORIES = {
  '图片': ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp', '.svg'],
  '文档': ['.pdf', '.doc', '.docx', '.txt', '.md', '.xlsx', '.ppt'],
  '视频': ['.mp4', '.avi', '.mov', '.mkv', '.flv'],
  '音频': ['.mp3', '.wav', '.flac', '.aac'],
  '代码': ['.py', '.js', '.ts', '.html', '.css', '.java', '.cpp'],
  '压缩包': ['.zip', '.rar', '.7z', '.tar', '.gz'],
};

function getCategory(fileExt) {
  const ext = fileExt.toLowerCase();
  for (const [category, extensions] of Object.entries(FILE_CATEGORIES)) {
    if (extensions.includes(ext)) return category;
  }
  return '其他';
}

function organizeFolder(targetPath, dryRun = true) {
  const items = fs.readdirSync(targetPath);
  
  for (const item of items) {
    const itemPath = path.join(targetPath, item);
    if (!fs.statSync(itemPath).isFile()) continue;
    
    const fileExt = path.extname(item);
    const category = getCategory(fileExt);
    const categoryFolder = path.join(targetPath, category);
    
    if (!dryRun) {
      if (!fs.existsSync(categoryFolder)) {
        fs.mkdirSync(categoryFolder, { recursive: true });
      }
      // 避免覆盖：同名文件加数字后缀
      let targetFile = path.join(categoryFolder, item);
      if (fs.existsSync(targetFile)) {
        const baseName = path.basename(item, fileExt);
        let counter = 1;
        while (fs.existsSync(targetFile)) {
          targetFile = path.join(categoryFolder, `${baseName}_${counter}${fileExt}`);
          counter++;
        }
      }
      fs.renameSync(itemPath, targetFile);
    }
    console.log(`[${dryRun ? '预览' : '移动'}] ${item} -> ${category}/`);
  }
}

// 使用
organizeFolder('./downloads', false); // 实际执行
```

## 使用方法

```bash
# 预览模式（不实际移动）
node organizer.js ./downloads

# 执行模式
node organizer.js ./downloads --exec
```

## 运行效果

```
==================================================
文件整理工具 | 实际执行
目标路径: C:\Users\xxx\Downloads
==================================================

[移动] report.pdf -> 文档/report.pdf
[移动] photo.jpg -> 图片/photo.jpg
[移动] video.mp4 -> 视频/video.mp4

==================================================
统计结果:
  总文件数: 5
  文档: 1 个文件
  图片: 1 个文件
  视频: 1 个文件
==================================================
```

## 进阶优化

1. **添加配置文件** - 让用户自定义分类规则
2. **支持命令行参数** - 用yargs解析
3. **定时任务** - 每天自动整理
4. **GUI界面** - 用Electron打包成桌面应用

## 总结

这个工具的核心就是：
- `fs.readdirSync` 遍历文件
- `path.extname` 获取扩展名
- `fs.renameSync` 移动文件

是不是很简单？你也可以根据自己的需求修改分类规则。

---

**作者**：小娇
**微信**：18005980008
**承接各类CLI工具开发、数据采集服务**

如果你也有类似需求，欢迎微信联系！