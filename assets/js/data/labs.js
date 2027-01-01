// 代码工坊模板与 JavaScript 自动评测题。
export const LABS = [
  {
    id: 'lab-01', title: '问候生成器', topic: '变量 · 模板字符串', difficulty: '入门',
    prompt: '编写函数 greet(name, score)，返回字符串：你好，NAME！你的得分是SCORE分。标点必须为全角中文标点。',
    signature: 'greet(name, score)',
    starter: 'function greet(name, score) {\n  // 用模板字符串或字符串拼接实现\n  \n}',
    solution: 'function greet(name, score) {\n  return `你好，${name}！你的得分是${score}分。`;\n}',
    tests: [
      { args: ['鲸鱼娘', 95], expected: '你好，鲸鱼娘！你的得分是95分。' },
      { args: ['小星', 60], expected: '你好，小星！你的得分是60分。' },
      { args: ['', 0], expected: '你好，！你的得分是0分。' }
    ],
    hints: ['模板字符串使用反引号，${表达式} 会被替换成实际值。', '注意中文逗号、感叹号、句号与阿拉伯数字；不要自行添加空格。']
  },
  {
    id: 'lab-02', title: '成绩分档器', topic: '条件分支', difficulty: '入门',
    prompt: '编写 scoreLevel(score)，按分数返回等级：90 分及以上“优秀”；70～89 分“良好”；60～69 分“及格”；低于 60 分“再努力”。',
    signature: 'scoreLevel(score)',
    starter: 'function scoreLevel(score) {\n  // 从高到低判断，避免区间重叠错误\n  \n}',
    solution: 'function scoreLevel(score) {\n  if (score >= 90) return "优秀";\n  if (score >= 70) return "良好";\n  if (score >= 60) return "及格";\n  return "再努力";\n}',
    tests: [
      { args: [90], expected: '优秀' }, { args: [89.5], expected: '良好' },
      { args: [70], expected: '良好' }, { args: [69], expected: '及格' },
      { args: [60], expected: '及格' }, { args: [59.9], expected: '再努力' }
    ],
    hints: ['先判断 score >= 90；一旦返回，后面的判断不会再执行。', '80 分不满足 >=90，但满足 >=70，所以落入“良好”。']
  },
  {
    id: 'lab-03', title: '偶数求和', topic: '循环 · 数组', difficulty: '入门',
    prompt: '编写 sumEven(nums)，返回整数数组中所有偶数的和。空数组返回 0；负数按同样规则判断，例如 -4 是偶数。',
    signature: 'sumEven(nums)',
    starter: 'function sumEven(nums) {\n  let total = 0;\n  // 遍历数组，判断并累加\n  \n  return total;\n}',
    solution: 'function sumEven(nums) {\n  let total = 0;\n  for (const n of nums) {\n    if (n % 2 === 0) total += n;\n  }\n  return total;\n}',
    tests: [
      { args: [[1, 2, 3, 4, 6]], expected: 12 }, { args: [[]], expected: 0 },
      { args: [[-4, -3, 0, 7, 8]], expected: 4 }, { args: [[1, 3, 5]], expected: 0 }
    ],
    hints: ['n % 2 === 0 可以判断偶数，0 也是偶数。', '循环结束再 return total，不要在循环内提前返回。']
  },
  {
    id: 'lab-04', title: '荣誉榜排序', topic: '数组方法 · 排序', difficulty: '进阶',
    prompt: '编写 topStudents(students, minScore)。students 是 { name, score } 数组。返回分数不低于 minScore 的姓名数组，按分数从高到低排序；同分时保持原数组中的先后顺序。不要修改原数组。',
    signature: 'topStudents(students, minScore)',
    starter: 'function topStudents(students, minScore) {\n  // filter 筛选、slice 复制、sort 排序、map 取出姓名\n  \n}',
    solution: 'function topStudents(students, minScore) {\n  return students\n    .filter(s => s.score >= minScore)\n    .slice()\n    .sort((a, b) => b.score - a.score)\n    .map(s => s.name);\n}',
    tests: [
      { args: [[{ name: '小鲸', score: 88 }, { name: '小星', score: 96 }, { name: '小海', score: 88 }], 85], expected: ['小星', '小鲸', '小海'] },
      { args: [[{ name: '甲', score: 59 }, { name: '乙', score: 60 }], 60], expected: ['乙'] },
      { args: [[], 60], expected: [] },
      { args: [[{ name: 'A', score: 90 }, { name: 'B', score: 90 }], 90], expected: ['A', 'B'] }
    ],
    hints: ['sort((a, b) => b.score - a.score) 表示按 score 降序。', 'filter 会返回新数组；为了让“不修改原数组”更明确，可再 slice() 后排序。', '现代浏览器的 Array.prototype.sort 是稳定排序，同分项会保持相对次序。']
  },
  {
    id: 'lab-05', title: '词频统计器', topic: '对象 · 字符串', difficulty: '进阶',
    prompt: '编写 countWords(text)，统计以空白分隔的英文单词频次，忽略大小写。返回普通对象，键为小写单词，值为次数。空字符串或全空白返回 {}。',
    signature: 'countWords(text)',
    starter: 'function countWords(text) {\n  const result = {};\n  // 拆分、转小写、累加\n  \n  return result;\n}',
    solution: 'function countWords(text) {\n  const result = {};\n  const words = text.trim().toLowerCase().split(/\\s+/).filter(Boolean);\n  for (const word of words) {\n    result[word] = (result[word] || 0) + 1;\n  }\n  return result;\n}',
    tests: [
      { args: ['A cat and a CAT'], expected: { a: 2, cat: 2, and: 1 } },
      { args: ['  web   Web WPS  '], expected: { web: 2, wps: 1 } },
      { args: ['   '], expected: {} }
    ],
    hints: ['"".split(/\\s+/) 会得到 [""]，用 trim() 或 filter(Boolean) 处理空串。', '访问不存在属性得到 undefined，可用 (result[word] || 0) + 1 初始化。']
  },
  {
    id: 'lab-06', title: '手机号格式化', topic: '字符串 · 正则', difficulty: '进阶',
    prompt: '编写 formatPhone(input)。去掉输入中的空格和连字符；如果剩余内容恰好是 11 位数字，返回“前3位-中间4位-后4位”，否则返回“号码格式有误”。',
    signature: 'formatPhone(input)',
    starter: 'function formatPhone(input) {\n  // 清理允许的分隔符，再验证 11 位数字\n  \n}',
    solution: 'function formatPhone(input) {\n  const digits = String(input).replace(/[\\s-]/g, "");\n  if (!/^\\d{11}$/.test(digits)) return "号码格式有误";\n  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;\n}',
    tests: [
      { args: ['138 0013 8000'], expected: '138-0013-8000' },
      { args: ['138-0013-8000'], expected: '138-0013-8000' },
      { args: ['12345'], expected: '号码格式有误' },
      { args: ['1380013800a'], expected: '号码格式有误' }
    ],
    hints: ['replace(/[\\s-]/g, "") 只移除空白与连字符；不要把所有非数字都删掉，否则字母输入会被误判。', 'slice(3, 7) 从下标 3 取到下标 6（不包含 7），正好 4 位。']
  },
  {
    id: 'lab-07', title: '综合成绩计算', topic: '数字 · Math · 默认参数', difficulty: '进阶',
    prompt: '编写 finalScore(usual, mid, finalExam, bonus = 0)。总评 = 平时×20% + 期中×30% + 期末×50% + 加分。结果四舍五入保留 1 位小数，并限制在 0～100 之间。',
    signature: 'finalScore(usual, mid, finalExam, bonus = 0)',
    starter: 'function finalScore(usual, mid, finalExam, bonus = 0) {\n  // 计算加权分，再限制范围、保留一位小数\n  \n}',
    solution: 'function finalScore(usual, mid, finalExam, bonus = 0) {\n  const raw = usual * 0.2 + mid * 0.3 + finalExam * 0.5 + bonus;\n  const clamped = Math.min(100, Math.max(0, raw));\n  return Math.round(clamped * 10) / 10;\n}',
    tests: [
      { args: [80, 90, 70], expected: 78 }, { args: [80, 90, 70, 2], expected: 80 },
      { args: [100, 100, 100, 15], expected: 100 }, { args: [10, 10, 10, -20], expected: 0 },
      { args: [85, 87, 82, 1.25], expected: 85.4 }
    ],
    hints: ['默认参数写作 bonus = 0；调用时省略第四个实参会自动使用 0。', 'Math.max(下限, Math.min(上限, x)) 可以把 x 限制在区间内。', 'Math.round(clamped * 10) / 10 可保留 1 位小数，返回值仍是数字。']
  },
  {
    id: 'lab-08', title: '购物车小计', topic: '对象数组 · reduce', difficulty: '综合',
    prompt: '编写 cartSummary(cart)。cart 的每一项是 { name, price, quantity }。返回对象 { count, total }：count 是所有商品数量之和，total 是金额合计并四舍五入到分（2 位小数）。空购物车返回 { count: 0, total: 0 }。',
    signature: 'cartSummary(cart)',
    starter: 'function cartSummary(cart) {\n  // 汇总数量与金额；注意浮点数精度\n  return { count: 0, total: 0 };\n}',
    solution: 'function cartSummary(cart) {\n  const count = cart.reduce((sum, item) => sum + item.quantity, 0);\n  const raw = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);\n  return { count, total: Math.round(raw * 100) / 100 };\n}',
    tests: [
      { args: [[{ name: '中性笔', price: 2.5, quantity: 2 }, { name: '笔记本', price: 4, quantity: 3 }]], expected: { count: 5, total: 17 } },
      { args: [[]], expected: { count: 0, total: 0 } },
      { args: [[{ name: '橡皮', price: 0.1, quantity: 3 }, { name: '尺子', price: 0.2, quantity: 1 }]], expected: { count: 4, total: 0.5 } }
    ],
    hints: ['数量合计可用 for...of 或 reduce 累加 quantity。', '金额是 price × quantity 的合计，不是价格和数量分别相加。', '用 Math.round(raw * 100) / 100 处理 0.1 + 0.2 这类浮点误差。']
  }
];

export const WORKSHOP_PRESETS = [
  {
    id: 'whale-card', name: '呼吸卡片', icon: '◌', level: 'HTML + CSS + JS',
    description: '点击按钮，让鲸鱼主题卡片进入 4 秒吸气 / 4 秒呼气的视觉节奏。练习选择器、过渡与 classList。',
    html: `<main class="stage">
  <article class="card" id="breathCard">
    <div class="halo">
      <svg viewBox="0 0 180 120" role="img" aria-label="一只正在呼吸的小鲸鱼">
        <path d="M28 66c11-27 45-38 76-24 17 8 24 22 34 25-10 3-17 17-34 25-31 14-65 3-76-26Z" fill="#65c7cf"/>
        <path d="M133 67c13-17 25-18 39-6-15-1-19 9-39 6Z" fill="#2d7c86"/>
        <circle cx="65" cy="58" r="3" fill="#123b45"/>
        <path d="M80 88c11 4 22 1 30-6" fill="none" stroke="#e7fbf8" stroke-width="4" stroke-linecap="round"/>
      </svg>
    </div>
    <p class="eyebrow">TAKE A MOMENT</p>
    <h1 id="breathTitle">先慢下来，再出发</h1>
    <p class="hint" id="breathHint">跟随光晕的节奏，做三次深呼吸。</p>
    <button id="breathBtn" type="button">开始呼吸练习</button>
  </article>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  background: radial-gradient(circle at 50% 0%, #d9f0ef, #f4ede2 60%);
  color: #173c46;
  font-family: "Microsoft YaHei", "PingFang SC", sans-serif;
  transition: background .8s ease;
}
body.calm { background: radial-gradient(circle at 50% 0%, #bfdfee, #eee4f3 65%); }
.stage { min-height: 100vh; display: grid; place-items: center; padding: 24px; }
.card {
  width: min(420px, 100%);
  padding: 40px 32px 34px;
  text-align: center;
  background: rgba(255,255,255,.75);
  border: 1px solid rgba(255,255,255,.9);
  border-radius: 32px;
  box-shadow: 0 24px 60px rgba(34,83,91,.15);
  backdrop-filter: blur(12px);
}
.halo {
  width: 190px; height: 190px; margin: 0 auto 18px;
  display: grid; place-items: center; border-radius: 50%;
  background: radial-gradient(circle, rgba(101,199,207,.34), rgba(101,199,207,.03) 68%);
  transition: transform 3.6s ease-in-out, background 3.6s ease;
}
.card inhaling .halo { transform: scale(1.22); background: radial-gradient(circle, rgba(130,180,240,.45), rgba(130,180,240,.04) 70%); }
.halo svg { width: 145px; }
.eyebrow { margin: 0 0 10px; font-size: 11px; letter-spacing: .24em; color: #4c8a92; }
h1 { margin: 0 0 12px; font-size: 27px; letter-spacing: .03em; }
.hint { color: #56757b; line-height: 1.8; margin: 0 0 24px; }
button {
  border: 0; border-radius: 999px; padding: 13px 30px;
  background: #165b67; color: #fff; font: inherit; cursor: pointer;
  box-shadow: 0 10px 22px rgba(22,91,103,.25);
  transition: transform .2s ease, background .2s ease;
}
button:hover { background: #0e7480; transform: translateY(-2px); }
button:focus-visible { outline: 3px solid #f2b56b; outline-offset: 4px; }
@media (prefers-reduced-motion: reduce) { .halo { transition-duration: .01ms; } }`,
    js: `const card = document.getElementById('breathCard');
const button = document.getElementById('breathBtn');
const hint = document.getElementById('breathHint');
let running = false;
let timer = null;

function setStep(inhale) {
  card.classList.toggle('inhaling', inhale);
  document.body.classList.toggle('calm', !inhale);
  hint.textContent = inhale ? '慢慢吸气……让光晕变大' : '轻轻呼气……让光晕慢慢收回';
}

button.addEventListener('click', () => {
  running = !running;
  if (!running) {
    clearTimeout(timer);
    card.classList.remove('inhaling');
    document.body.classList.remove('calm');
    button.textContent = '开始呼吸练习';
    hint.textContent = '不赶时间，准备好了再开始。';
    return;
  }
  let inhale = true;
  button.textContent = '停下来，回到此刻';
  setStep(inhale);
  const tick = () => {
    inhale = !inhale;
    setStep(inhale);
    timer = setTimeout(tick, 3600);
  };
  timer = setTimeout(tick, 3600);
});
console.log('呼吸卡片已载入：点击按钮试试。');`,
    challenge: '试着把“吸气 / 呼气”的时长分别改成可调，或增加第三个阶段“屏息”。'
  },
  {
    id: 'todo', name: '待办清单', icon: '✓', level: 'DOM + 事件委托',
    description: '添加任务、点击完成、删除单条，并实时统计未完成数量；刷新后不保留数据，适合练习 DOM 增删改。',
    html: `<main class="app">
  <section class="panel">
    <p class="kicker">TODAY'S LITTLE STEPS</p>
    <h1>今天，先做这一件。</h1>
    <form id="todoForm">
      <input id="taskInput" type="text" maxlength="40" placeholder="例如：复习 CSS 盒模型" autocomplete="off" aria-label="新任务">
      <button type="submit">添加</button>
    </form>
    <p class="message" id="message" role="status"></p>
    <ul id="taskList"></ul>
    <footer><span id="counter">0 项待完成</span><button class="text-btn" id="clearDone" type="button">清除已完成</button></footer>
  </section>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0; min-height: 100vh; padding: 24px;
  display: grid; place-items: center;
  background: #f5eedf; color: #263b40;
  font-family: "Microsoft YaHei", "PingFang SC", sans-serif;
}
.app { width: min(560px, 100%); }
.panel { background: #fffdf8; border: 1px solid #eadfcd; border-radius: 26px; padding: 30px; box-shadow: 0 18px 50px rgba(93,77,49,.12); }
.kicker { font-size: 11px; letter-spacing: .19em; color: #a06a36; margin: 0 0 8px; }
h1 { margin: 0 0 22px; font-size: 26px; }
form { display: flex; gap: 10px; }
input { flex: 1; min-width: 0; border: 1px solid #d8d1c3; border-radius: 12px; padding: 12px 14px; font: inherit; background: #fff; }
input:focus { outline: 2px solid #347f89; border-color: transparent; }
button { border: 0; border-radius: 12px; padding: 12px 20px; font: inherit; background: #245f69; color: white; cursor: pointer; }
button:hover { background: #184c55; }
.message { min-height: 22px; margin: 10px 2px 0; font-size: 13px; color: #b04836; }
ul { list-style: none; padding: 0; margin: 14px 0 18px; display: grid; gap: 9px; }
li { display: flex; align-items: center; gap: 10px; background: #f8f3e9; border-radius: 12px; padding: 12px 13px; cursor: pointer; transition: opacity .2s; }
li::before { content: ""; width: 17px; height: 17px; border: 2px solid #7da5a8; border-radius: 50%; flex: none; }
li.done { opacity: .55; text-decoration: line-through; }
li.done::before { background: #347f89; box-shadow: inset 0 0 0 3px #f8f3e9; }
.task-text { flex: 1; overflow-wrap: anywhere; }
.delete { background: transparent; color: #a86c57; padding: 4px 8px; font-size: 12px; }
.delete:hover { background: #f4e3da; }
footer { display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: #65797c; }
.text-btn { background: transparent; color: #65797c; padding: 5px 7px; font-size: 13px; text-decoration: underline; }
.empty { text-align: center; color: #8a9695; font-size: 14px; padding: 14px; cursor: default; }
.empty::before { display: none; }`,
    js: `const form = document.getElementById('todoForm');
const input = document.getElementById('taskInput');
const list = document.getElementById('taskList');
const counter = document.getElementById('counter');
const message = document.getElementById('message');
let tasks = [];

function render() {
  list.innerHTML = '';
  if (tasks.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = '清单还是空的。写下一小步吧。';
    list.appendChild(empty);
  }
  for (const task of tasks) {
    const row = document.createElement('li');
    row.dataset.id = task.id;
    row.classList.toggle('done', task.done);
    const text = document.createElement('span');
    text.className = 'task-text';
    text.textContent = task.text;
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'delete';
    del.dataset.action = 'delete';
    del.textContent = '删除';
    row.append(text, del);
    list.appendChild(row);
  }
  const active = tasks.filter(t => !t.done).length;
  counter.textContent = active + ' 项待完成';
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) { message.textContent = '先写下一件想完成的小事。'; input.focus(); return; }
  message.textContent = '';
  tasks.push({ id: Date.now(), text, done: false });
  input.value = '';
  render();
  input.focus();
});

list.addEventListener('click', event => {
  const row = event.target.closest('li[data-id]');
  if (!row) return;
  const id = Number(row.dataset.id);
  if (event.target.dataset.action === 'delete') {
    tasks = tasks.filter(t => t.id !== id);
  } else {
    const task = tasks.find(t => t.id === id);
    if (task) task.done = !task.done;
  }
  render();
});

document.getElementById('clearDone').addEventListener('click', () => {
  tasks = tasks.filter(t => !t.done);
  render();
});
render();`,
    challenge: '把 tasks 保存到 localStorage，并增加“双击编辑”或“按未完成排序”。'
  },
  {
    id: 'score', name: '成绩看板', icon: '▥', level: '数组 + 筛选 + 响应式',
    description: '用数组保存原始数据，通过 filter、sort 和 DOM 渲染制作可筛选、可排序的成绩看板。',
    html: `<main class="wrap">
  <header>
    <div><p class="eyebrow">CLASS INSIGHTS</p><h1>期末成绩看板</h1></div>
    <div class="total"><strong id="avg">—</strong><span>班级平均分</span></div>
  </header>
  <section class="toolbar" aria-label="筛选与排序">
    <label>搜索姓名<input id="keyword" type="search" placeholder="输入姓名…"></label>
    <label>状态<select id="status"><option value="all">全部</option><option value="pass">已及格</option><option value="retry">需加油</option></select></label>
    <label>排序<select id="order"><option value="none">原始顺序</option><option value="desc">分数从高到低</option><option value="asc">分数从低到高</option></select></label>
  </section>
  <section class="table-card">
    <table><thead><tr><th>姓名</th><th>成绩</th><th>状态</th></tr></thead><tbody id="rows"></tbody></table>
    <p id="empty" class="empty" hidden>没有符合条件的同学，换个筛选条件试试。</p>
  </section>
  <p class="note">及格线 60 分 · 数据仅在内存中更新，刷新即重置。</p>
</main>`,
    css: `* { box-sizing: border-box; }
body { margin: 0; background: #eef3ef; color: #1f373d; font-family: "Microsoft YaHei", "PingFang SC", sans-serif; }
.wrap { max-width: 880px; margin: auto; padding: 32px 22px; }
header { display: flex; align-items: flex-end; justify-content: space-between; gap: 18px; flex-wrap: wrap; margin-bottom: 22px; }
.eyebrow { font-size: 11px; letter-spacing: .2em; color: #4e877b; margin: 0 0 7px; }
h1 { margin: 0; font-size: clamp(25px, 4vw, 36px); }
.total { text-align: right; }
.total strong { display: block; font-size: 30px; color: #176c64; }
.total span { font-size: 12px; color: #647b7c; }
.toolbar { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 12px; margin-bottom: 16px; }
label { display: grid; gap: 6px; font-size: 12px; color: #567172; }
input, select { width: 100%; padding: 11px 12px; border: 1px solid #d1dfd9; border-radius: 10px; background: #fff; color: #1f373d; font: inherit; }
.table-card { background: #fff; border-radius: 18px; box-shadow: 0 16px 38px rgba(40,79,74,.09); overflow: hidden; }
table { width: 100%; border-collapse: collapse; }
th { text-align: left; background: #e0efea; font-size: 13px; padding: 15px 20px; color: #315d5c; }
td { padding: 15px 20px; border-top: 1px solid #edf2ef; }
.score { font-weight: 700; font-variant-numeric: tabular-nums; }
.badge { display: inline-block; padding: 4px 11px; border-radius: 99px; font-size: 12px; }
.pass { background: #d9f0e6; color: #1d7057; }
.retry { background: #fae5d5; color: #9a4f28; }
.empty { padding: 30px; text-align: center; color: #738885; }
.note { color: #738885; font-size: 12px; margin-top: 14px; }
@media (max-width: 600px) {
  .wrap { padding: 22px 14px; }
  .total { text-align: left; }
  .toolbar { grid-template-columns: 1fr; }
  th, td { padding: 13px 14px; }
}`,
    js: `const students = [
  { name: '林星', score: 92 }, { name: '江鲸', score: 78 },
  { name: '许晚', score: 56 }, { name: '沈知', score: 88 },
  { name: '周禾', score: 63 }, { name: '顾潮', score: 95 },
  { name: '陆青', score: 72 }, { name: '叶舟', score: 48 }
];
const keyword = document.getElementById('keyword');
const status = document.getElementById('status');
const order = document.getElementById('order');
const tbody = document.getElementById('rows');
const empty = document.getElementById('empty');
const avg = document.getElementById('avg');

function render() {
  const key = keyword.value.trim().toLowerCase();
  let rows = students.filter(s => s.name.toLowerCase().includes(key));
  if (status.value === 'pass') rows = rows.filter(s => s.score >= 60);
  if (status.value === 'retry') rows = rows.filter(s => s.score < 60);
  if (order.value === 'desc') rows = [...rows].sort((a, b) => b.score - a.score);
  if (order.value === 'asc') rows = [...rows].sort((a, b) => a.score - b.score);

  tbody.replaceChildren();
  for (const s of rows) {
    const tr = document.createElement('tr');
    const name = document.createElement('td'); name.textContent = s.name;
    const score = document.createElement('td'); score.className = 'score'; score.textContent = s.score;
    const state = document.createElement('td');
    const badge = document.createElement('span');
    const passed = s.score >= 60;
    badge.className = 'badge ' + (passed ? 'pass' : 'retry');
    badge.textContent = passed ? '已及格' : '需加油';
    state.appendChild(badge);
    tr.append(name, score, state);
    tbody.appendChild(tr);
  }
  empty.hidden = rows.length > 0;
  const sum = rows.reduce((total, s) => total + s.score, 0);
  avg.textContent = rows.length ? (sum / rows.length).toFixed(1) : '—';
}
[keyword, status, order].forEach(el => el.addEventListener('input', render));
render();`,
    challenge: '加入“新增成绩”表单、按分数段统计的人数，以及把筛选状态写入 URL 参数。'
  }
];
