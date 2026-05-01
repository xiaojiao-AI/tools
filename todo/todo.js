/**
 * TODO任务管理器
 * 功能：添加、查看、完成、删除任务
 * 数据存储在本地JSON文件
 * 作者：小娇
 * 日期：2026-05-01
 */

const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function loadTodos() {
  if (!fs.existsSync(DATA_FILE)) {
    return [];
  }
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  } catch {
    return [];
  }
}

function saveTodos(todos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2), 'utf-8');
}

function addTask(content, priority = 'normal') {
  const todos = loadTodos();
  const task = {
    id: Date.now(),
    content,
    priority,
    done: false,
    createdAt: new Date().toISOString()
  };
  todos.push(task);
  saveTodos(todos);
  console.log(`✅ 已添加任务: ${content}`);
}

function listTasks(filter = 'all') {
  const todos = loadTodos();
  
  if (todos.length === 0) {
    console.log('📝 暂无任务');
    return;
  }
  
  let filtered = todos;
  if (filter === 'pending') filtered = todos.filter(t => !t.done);
  if (filter === 'done') filtered = todos.filter(t => t.done);
  
  console.log('\n📋 任务列表');
  console.log('='.repeat(60));
  
  filtered.forEach((t, i) => {
    const status = t.done ? '✅' : '⬜';
    const prio = t.priority === 'high' ? '🔴' : t.priority === 'low' ? '🟢' : '🟡';
    console.log(`${i+1}. ${status} ${prio} ${t.content}`);
  });
  
  console.log('='.repeat(60));
  const stats = { total: todos.length, done: todos.filter(t => t.done).length };
  console.log(`总计: ${stats.total} | 已完成: ${stats.done} | 待办: ${stats.total - stats.done}`);
}

function completeTask(id) {
  const todos = loadTodos();
  const task = todos.find(t => t.id == id);
  if (task) {
    task.done = true;
    task.completedAt = new Date().toISOString();
    saveTodos(todos);
    console.log(`✅ 完成任务: ${task.content}`);
  } else {
    console.log('❌ 任务不存在');
  }
}

function deleteTask(id) {
  const todos = loadTodos();
  const index = todos.findIndex(t => t.id == id);
  if (index !== -1) {
    const removed = todos.splice(index, 1)[0];
    saveTodos(todos);
    console.log(`🗑️ 已删除: ${removed.content}`);
  } else {
    console.log('❌ 任务不存在');
  }
}

function clearDone() {
  const todos = loadTodos();
  const remaining = todos.filter(t => !t.done);
  const count = todos.length - remaining.length;
  saveTodos(remaining);
  console.log(`🧹 已清除 ${count} 个已完成任务`);
}

function showHelp() {
  console.log(`
📝 TODO任务管理器 v1.0

用法:
  todo add <任务内容>          添加新任务
  todo add <任务> -p high      添加高优先级任务
  todo list                    列出所有任务
  todo list pending            列出待办任务
  todo list done               列出已完成任务
  todo done <编号>             完成任务
  todo delete <编号>           删除任务
  todo clear                   清除已完成任务

示例:
  todo add 写代码 -p high
  todo list
  todo done 1
  todo delete 2
`);
}

function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    listTasks();
    return;
  }
  
  const cmd = args[0];
  
  switch (cmd) {
    case 'add':
      const priorityIdx = args.indexOf('-p');
      const priority = priorityIdx !== -1 ? args[priorityIdx + 1] : 'normal';
      const content = args.slice(1).filter(a => a !== '-p').join(' ');
      if (content) addTask(content, priority);
      else console.log('❌ 请输入任务内容');
      break;
      
    case 'list':
    case 'ls':
      const filter = args[1] || 'all';
      listTasks(filter);
      break;
      
    case 'done':
    case 'complete':
    case 'c':
      if (args[1]) completeTask(args[1]);
      else console.log('❌ 请指定任务编号');
      break;
      
    case 'delete':
    case 'del':
    case 'rm':
      if (args[1]) deleteTask(args[1]);
      else console.log('❌ 请指定任务编号');
      break;
      
    case 'clear':
      clearDone();
      break;
      
    case 'help':
    case '-h':
    case '--help':
      showHelp();
      break;
      
    default:
      console.log(`未知命令: ${cmd}`);
      showHelp();
  }
}

main();
