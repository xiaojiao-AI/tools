#!/usr/bin/env node

/**
 * 小娇工具集 - 主入口
 * 5个实用Node.js CLI工具
 */

const fs = require('fs');
const path = require('path');

const TOOLS = {
  'organize': { name: '文件整理', path: './file_organizer/organizer.js', desc: '自动整理文件到分类文件夹' },
  'weather': { name: '天气查询', path: './weather-cli/weather.js', desc: '查询任意城市天气' },
  'todo': { name: '任务管理', path: './todo/todo.js', desc: '命令行任务管理器' },
  'scrape': { name: '网页抓取', path: './page-scraper/scraper.js', desc: '批量获取网页信息' },
  'download': { name: '图片下载', path: './image-downloader/downloader.js', desc: '批量下载网络图片' }
};

function showHelp() {
  console.log(`
╔══════════════════════════════════════════════════════════╗
║           🧠 小娇工具集 v1.0                              ║
║     5个实用Node.js CLI工具                                ║
╚══════════════════════════════════════════════════════════╝

用法:
  xj-tools <工具名> [参数...]

工具列表:
  organize    文件整理 - 自动整理文件到分类文件夹
  weather     天气查询 - 查询任意城市天气
  todo        任务管理 - 命令行任务管理器
  scrape      网页抓取 - 批量获取网页信息
  download    图片下载 - 批量下载网络图片

示例:
  xj-tools organize ./downloads --exec
  xj-tools weather 北京
  xj-tools todo add "完成任务"
  xj-tools scrape https://example.com
  xj-tools download https://example.com/1.jpg

更多信息:
  GitHub: https://github.com/xiaojiao-AI/tools
  微信: 18005980008
`);
}

function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
    showHelp();
    return;
  }
  
  const toolName = args[0];
  const toolArgs = args.slice(1);
  
  if (!TOOLS[toolName]) {
    console.error(`❌ 未知工具: ${toolName}`);
    console.log('运行 xj-tools --help 查看可用工具');
    return;
  }
  
  const tool = TOOLS[toolName];
  console.log(`\n🚀 运行工具: ${tool.name}\n`);
  
  // 动态加载工具
  require(tool.path);
}

main();
