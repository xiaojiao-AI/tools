/**
 * 网页标题抓取工具
 * 功能：批量获取网页标题和元信息
 * 作者：小娇
 * 日期：2026-05-01
 */

const https = require('https');
const http = require('http');

function fetchPage(url, maxRedirects = 3) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https') ? https : http;
    
    const req = client.get(url, { 
      timeout: 10000,
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ClawdBot/1.0)' }
    }, (res) => {
      // 处理重定向
      if ((res.statusCode === 301 || res.statusCode === 302 || res.statusCode === 307) && res.headers.location) {
        if (maxRedirects > 0) {
          const redirectUrl = res.headers.location.startsWith('http') 
            ? res.headers.location 
            : new URL(res.headers.location, url).href;
          resolve(fetchPage(redirectUrl, maxRedirects - 1));
          return;
        }
      }
      
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        // 提取标题
        const titleMatch = data.match(/<title[^>]*>([^<]+)<\/title>/i);
        const title = titleMatch ? titleMatch[1].trim() : '无标题';
        
        // 提取meta描述
        const descMatch = data.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i);
        const description = descMatch ? descMatch[1].trim() : '无描述';
        
        // 提取h1
        const h1Match = data.match(/<h1[^>]*>([^<]+)<\/h1>/i);
        const h1 = h1Match ? h1Match[1].trim() : null;
        
        resolve({
          url,
          status: res.statusCode,
          title,
          description: description.substring(0, 100) + (description.length > 100 ? '...' : ''),
          h1
        });
      });
    });
    
    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('请求超时'));
    });
  });
}

async function main() {
  const urls = process.argv.slice(2);
  
  if (urls.length === 0) {
    console.log(`
🔍 网页标题抓取工具 v1.0

用法:
  node scraper.js <URL1> <URL2> ...

示例:
  node scraper.js https://github.com https://nodejs.org
`);
    return;
  }
  
  console.log(`\n🔍 正在抓取 ${urls.length} 个网页...\n`);
  
  const results = await Promise.allSettled(
    urls.map(async (url) => {
      // 确保URL有协议
      let targetUrl = url;
      if (!targetUrl.startsWith('http')) {
        targetUrl = 'https://' + targetUrl;
      }
      return fetchPage(targetUrl);
    })
  );
  
  console.log('='.repeat(80));
  
  results.forEach((result, i) => {
    if (result.status === 'fulfilled') {
      const r = result.value;
      console.log(`\n📄 [${i+1}] ${r.url}`);
      console.log(`   状态: ${r.status}`);
      console.log(`   标题: ${r.title}`);
      if (r.h1) console.log(`   H1: ${r.h1}`);
      console.log(`   描述: ${r.description}`);
    } else {
      console.log(`\n❌ [${i+1}] ${urls[i]}`);
      console.log(`   错误: ${result.reason.message}`);
    }
  });
  
  console.log('\n' + '='.repeat(80));
  
  const success = results.filter(r => r.status === 'fulfilled').length;
  console.log(`\n✅ 成功: ${success}/${urls.length}`);
}

main();