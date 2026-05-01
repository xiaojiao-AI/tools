/**
 * 批量图片下载工具
 * 功能：从URL列表下载图片到指定文件夹
 * 作者：小娇
 * 日期：2026-05-01
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

async function downloadImage(url, outputDir, filename) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https') ? https : http;
    const ext = path.extname(url) || '.jpg';
    const filepath = path.join(outputDir, filename + ext);
    
    const file = fs.createWriteStream(filepath);
    
    client.get(url, (response) => {
      if (response.statusCode !== 200) {
        file.close();
        fs.unlinkSync(filepath);
        reject(new Error(`HTTP ${response.statusCode}: ${url}`));
        return;
      }
      
      response.pipe(file);
      
      file.on('finish', () => {
        file.close();
        resolve(filepath);
      });
      
      file.on('error', (err) => {
        file.close();
        fs.unlinkSync(filepath);
        reject(err);
      });
    }).on('error', (err) => {
      file.close();
      fs.unlinkSync(filepath);
      reject(err);
    });
  });
}

async function downloadImages(urls, outputDir = './downloads', prefix = 'image') {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  const results = [];
  
  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    const filename = `${prefix}_${i + 1}`;
    
    try {
      console.log(`📥 下载中 (${i + 1}/${urls.length}): ${url}`);
      const savedPath = await downloadImage(url, outputDir, filename);
      results.push({ url, filename: path.basename(savedPath), success: true });
      console.log(`✅ 已保存: ${path.basename(savedPath)}`);
    } catch (error) {
      console.error(`❌ 下载失败: ${url} - ${error.message}`);
      results.push({ url, error: error.message, success: false });
    }
  }
  
  return results;
}

function showHelp() {
  console.log(`
📸 批量图片下载工具 v1.0

用法:
  node downloader.js <URL1> <URL2> ...        下载指定URL的图片
  node downloader.js -f urls.txt             从文件读取URL列表
  
示例:
  node downloader.js https://example.com/1.jpg https://example.com/2.jpg
  node downloader.js -f urls.txt

URL文件格式 (urls.txt):
  https://example.com/image1.jpg
  https://example.com/image2.jpg
  https://example.com/image3.jpg
`);
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    showHelp();
    return;
  }
  
  let urls = [];
  
  if (args[0] === '-f' || args[0] === '--file') {
    const filepath = args[1];
    if (!filepath || !fs.existsSync(filepath)) {
      console.error('❌ 文件不存在:', filepath);
      return;
    }
    const content = fs.readFileSync(filepath, 'utf-8');
    urls = content.split('\n')
      .map(line => line.trim())
      .filter(line => line && !line.startsWith('#'));
  } else {
    urls = args;
  }
  
  if (urls.length === 0) {
    console.error('❌ 没有有效的URL');
    return;
  }
  
  console.log(`\n🔗 准备下载 ${urls.length} 张图片...\n`);
  
  const startTime = Date.now();
  const results = await downloadImages(urls);
  const endTime = Date.now();
  
  console.log('\n' + '='.repeat(50));
  console.log('📊 下载统计');
  console.log('='.repeat(50));
  
  const successful = results.filter(r => r.success).length;
  const failed = results.filter(r => !r.success).length;
  
  console.log(`✅ 成功: ${successful} 张`);
  console.log(`❌ 失败: ${failed} 张`);
  console.log(`⏱️  用时: ${((endTime - startTime) / 1000).toFixed(2)} 秒`);
  console.log(`📁 保存到: ${path.resolve('./downloads')}`);
  
  if (failed > 0) {
    console.log('\n📋 失败详情:');
    results.filter(r => !r.success).forEach((r, i) => {
      console.log(`  ${i + 1}. ${r.url} - ${r.error}`);
    });
  }
}

main();
