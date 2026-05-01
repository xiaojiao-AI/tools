/**
 * 天气查询CLI工具
 * 功能：查询任意城市天气，支持当前天气和预报
 * 作者：小娇
 * 日期：2026-05-01
 */

const https = require('https');
const http = require('http');

// 城市名称映射（支持中文城市名）
const CITY_MAP = {
  '北京': 'Beijing',
  '上海': 'Shanghai',
  '广州': 'Guangzhou',
  '深圳': 'Shenzhen',
  '杭州': 'Hangzhou',
  '成都': 'Chengdu',
  '重庆': 'Chongqing',
  '武汉': 'Wuhan',
  '西安': "Xi'an",
  '南京': 'Nanjing',
  '天津': 'Tianjin',
  '苏州': 'Suzhou',
  '长沙': 'Changsha',
  '郑州': 'Zhengzhou',
  '济南': 'Jinan',
  '青岛': 'Qingdao',
  '沈阳': 'Shenyang',
  '大连': 'Dalian',
  '厦门': 'Xiamen',
  '宁波': 'Ningbo',
};

function getEnglishCity(city) {
  // 如果已经是英文，直接返回
  if (/^[a-zA-Z]/.test(city)) return city;
  return CITY_MAP[city] || city;
}

function fetchWeather(city, format = '3') {
  return new Promise((resolve, reject) => {
    const englishCity = getEnglishCity(city);
    const url = `https://wttr.in/${encodeURIComponent(englishCity)}?format=${format}&lang=zh`;
    
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode === 200) {
          resolve(data);
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${data}`));
        }
      });
    }).on('error', reject);
  });
}

function fetchForecast(city) {
  return new Promise((resolve, reject) => {
    const englishCity = getEnglishCity(city);
    const url = `https://wttr.in/${encodeURIComponent(englishCity)}?format=j1&lang=zh`;
    
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode === 200) {
          try {
            const json = JSON.parse(data);
            resolve(json);
          } catch (e) {
            reject(e);
          }
        } else {
          reject(new Error(`HTTP ${res.statusCode}`));
        }
      });
    }).on('error', reject);
  });
}

async function showCurrentWeather(city) {
  try {
    const result = await fetchWeather(city, '%l:+%c+%t+(体感%f)+%w风+%h湿度');
    console.log('\n🌤️  当前天气');
    console.log('='.repeat(40));
    console.log(result);
    console.log('='.repeat(40));
  } catch (e) {
    console.error('❌ 查询失败:', e.message);
  }
}

async function showForecast(city) {
  try {
    const data = await fetchForecast(city);
    
    console.log('\n📅 3天预报');
    console.log('='.repeat(60));
    
    data.weather.forEach((day, i) => {
      const date = new Date(day.date).toLocaleDateString('zh-CN', { 
        month: 'numeric', day: 'numeric', weekday: 'short' 
      });
      console.log(`\n📆 ${date}`);
      console.log(`   🌡️  平均: ${day.avgtempC}°C (最低: ${day.mintempC}°C, 最高: ${day.maxtempC}°C)`);
      console.log(`   ☀️  日出: ${day.astronomy[0].sunrise}, 日落: ${day.astronomy[0].sunset}`);
      console.log(`   🌤️  天气: ${day.hourly[4].weatherDesc[0].value}`);
      console.log(`   💧  降水: ${day.hourly[4].precipMM}mm`);
      console.log(`   🌬️  风速: ${day.hourly[4].windspeedKmph}km/h (${day.hourly[4].winddir16Point})`);
    });
    
    console.log('\n' + '='.repeat(60));
  } catch (e) {
    console.error('❌ 查询失败:', e.message);
  }
}

function showHelp() {
  console.log(`
🌤️  天气查询工具 v1.0

用法:
  weather <城市>              查询当前天气
  weather <城市> -f           查询3天预报
  weather <城市> -h           显示帮助

示例:
  weather 北京
  weather Shanghai
  weather 广州 -f

支持城市:
  北京、上海、广州、深圳、杭州、成都、重庆、武汉、西安、南京
  天津、苏州、长沙、郑州、济南、青岛、沈阳、大连、厦门、宁波
  以及任意英文城市名
`);
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    showHelp();
    return;
  }
  
  const city = args[0];
  const forecast = args.includes('-f') || args.includes('--forecast');
  
  console.log(`\n🔍 正在查询 ${city} 的天气...`);
  
  if (forecast) {
    await showForecast(city);
  } else {
    await showCurrentWeather(city);
  }
}

main();
