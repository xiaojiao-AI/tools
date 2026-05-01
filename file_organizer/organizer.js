/**
 * 文件自动整理工具
 * 功能：根据文件类型自动整理到对应文件夹
 * 作者：小娇
 * 日期：2026-05-01
 */

const fs = require('fs');
const path = require('path');

// 文件类型分类规则
const FILE_CATEGORIES = {
  '图片': ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp', '.svg'],
  '文档': ['.pdf', '.doc', '.docx', '.txt', '.md', '.xlsx', '.ppt', '.pptx'],
  '视频': ['.mp4', '.avi', '.mov', '.mkv', '.flv', '.wmv'],
  '音频': ['.mp3', '.wav', '.flac', '.aac', '.m4a'],
  '代码': ['.py', '.js', '.ts', '.html', '.css', '.java', '.cpp', '.c', '.go', '.rs', '.json'],
  '压缩包': ['.zip', '.rar', '.7z', '.tar', '.gz'],
  '可执行': ['.exe', '.msi', '.app', '.dmg', '.sh'],
};

function getCategory(fileExt) {
  const ext = fileExt.toLowerCase();
  for (const [category, extensions] of Object.entries(FILE_CATEGORIES)) {
    if (extensions.includes(ext)) {
      return category;
    }
  }
  return '其他';
}

function organizeFolder(targetPath, dryRun = true) {
  if (!fs.existsSync(targetPath)) {
    return { error: '路径不存在' };
  }

  const stats = { total: 0, moved: 0, skipped: 0, categories: {} };
  const items = fs.readdirSync(targetPath);

  for (const item of items) {
    const itemPath = path.join(targetPath, item);
    const itemStat = fs.statSync(itemPath);

    if (itemStat.isFile()) {
      stats.total++;
      const fileExt = path.extname(item);
      const category = getCategory(fileExt);
      const categoryFolder = path.join(targetPath, category);

      stats.categories[category] = (stats.categories[category] || 0) + 1;

      if (dryRun) {
        console.log(`[预览] ${item} -> ${category}/${item}`);
      } else {
        // 创建分类文件夹
        if (!fs.existsSync(categoryFolder)) {
          fs.mkdirSync(categoryFolder, { recursive: true });
        }

        let targetFile = path.join(categoryFolder, item);
        
        // 避免覆盖同名文件
        if (fs.existsSync(targetFile)) {
          const baseName = path.basename(item, fileExt);
          let counter = 1;
          while (fs.existsSync(targetFile)) {
            targetFile = path.join(categoryFolder, `${baseName}_${counter}${fileExt}`);
            counter++;
          }
        }

        fs.renameSync(itemPath, targetFile);
        console.log(`[移动] ${item} -> ${path.relative(targetPath, targetFile)}`);
        stats.moved++;
      }
    }
  }

  return stats;
}

function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
    console.log(`
文件自动整理工具 v1.0

用法:
  node organizer.js <路径>           预览模式（不实际移动）
  node organizer.js <路径> --exec    实际执行移动操作

示例:
  node organizer.js ./downloads
  node organizer.js ./downloads --exec

分类规则:
  图片: jpg, png, gif, webp...
  文档: pdf, doc, txt, md...
  视频: mp4, avi, mov...
  音频: mp3, wav, flac...
  代码: py, js, ts, html...
  压缩包: zip, rar, 7z...
`);
    return;
  }

  const targetPath = args[0];
  const execute = args.includes('--exec') || args.includes('-e');

  console.log('\n' + '='.repeat(50));
  console.log(`文件整理工具 | ${execute ? '实际执行' : '预览模式'}`);
  console.log(`目标路径: ${targetPath}`);
  console.log('='.repeat(50) + '\n');

  const result = organizeFolder(targetPath, !execute);

  console.log('\n' + '='.repeat(50));
  console.log('统计结果:');
  console.log(`  总文件数: ${result.total}`);
  if (result.categories) {
    for (const [cat, count] of Object.entries(result.categories).sort()) {
      console.log(`  ${cat}: ${count} 个文件`);
    }
  }
  console.log('='.repeat(50) + '\n');
}

main();
