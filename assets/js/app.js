// 星渊自习室 · NCRE 二级双科备考
// 单页应用入口：全部学习数据保存在浏览器 localStorage，无需账号或后端。
import COMMON_QUESTIONS from './data/questions-common.js';
import WEB_QUESTIONS from './data/questions-web.js';
import WPS_QUESTIONS from './data/questions-wps.js';
import { COMMON_LECTURES, WEB_LECTURES } from './data/lectures-web.js';
import { WPS_LECTURES } from './data/lectures-wps.js';
import { LABS, WORKSHOP_PRESETS } from './data/labs.js';
import { PLAN_DAYS, PLAN_BY_DAY, PHASES, ALL_PLAN_TASKS, PLAN_TOTAL_MINUTES } from './data/plan.js';
import { WPS_TASKS, WPS_TASK_MAP, WEB_OPERATIONS, EXAM_CONFIGS, MODULES } from './data/wps-tasks.js';
import { SOURCE_LINKS, SYLLABUS_SCOPE } from './data/sources.js';
import * as E from './engine.js';

const QUESTIONS = E.rebalanceQuestions([...COMMON_QUESTIONS, ...WEB_QUESTIONS, ...WPS_QUESTIONS]);
const QMAP = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));
const LECTURES = [...WEB_LECTURES, ...WPS_LECTURES, ...COMMON_LECTURES];
const LECMAP = Object.fromEntries(LECTURES.map(l => [l.id, l]));
const LABMAP = Object.fromEntries(LABS.map(l => [l.id, l]));
const PRESETMAP = Object.fromEntries(WORKSHOP_PRESETS.map(p => [p.id, p]));
const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const SUBJECT_NAMES = { all: '全部题库', web: 'Web 程序设计', wps: 'WPS Office', common: '公共基础知识' };
const KIND_NAMES = { lecture: '讲义', practice: '刷题', lab: '代码工坊', review: '记忆复习', wps: 'WPS 实操', exam: '仿真模考', reading: '速查表' };
const app = document.getElementById('app');
const toastBox = document.getElementById('toasts');

function loadState() {
  try {
    const raw = localStorage.getItem(E.STORAGE_KEY);
    if (raw) return E.sanitizeState(JSON.parse(raw));
  } catch (err) { console.warn('读取本地进度失败，已创建新档', err); }
  return E.createDefaultState(new Date(), '2027-03-27');
}
let state = loadState();
let saveWorkshopTimer = null;
let saveLabTimer = null;
const ui = {
  practice: null,
  bankDraft: { subject: 'all', module: 'all', count: '10' },
  lectureFilter: 'all',
  planDay: null,
  reviewTab: 'wrong',
  wpsFilter: 'all',
  examResultId: null,
  labMode: 'workshop',
  workshop: null,
  labTaskId: LABS[0].id,
  labResult: null,
  showHint: false,
  showSolution: false,
  labWorker: null,
  labTimer: null,
  mobileNav: false,
  route: null,
  timerHandle: null
};

function saveState() {
  try { localStorage.setItem(E.STORAGE_KEY, JSON.stringify(state)); }
  catch (err) { toast('本地存储写入失败，请及时导出进度备份。', 'bad'); }
  updateSidebarProgress();
}
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
function att(value) { return esc(value); }
function icon(name, cls = '') {
  const paths = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9h13v-9M9.5 19v-5h5v5"/>',
    map: '<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20Z"/><path d="M9 4v13.5M15 6.5V20"/>',
    book: '<path d="M12 6.5C9.8 4.8 6.9 4.3 3.5 4.6v14c3.4-.3 6.3.2 8.5 1.9 2.2-1.7 5.1-2.2 8.5-1.9v-14C17.1 4.3 14.2 4.8 12 6.5Z"/><path d="M12 6.5V20"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    exam: '<rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="m8 9 1.5 1.5L12 8M13.5 9H16M8 14h2M13 14h3M8 17h5"/>',
    refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M6.3 8.2A7 7 0 0 1 18.8 7L20 12M4 12l1.2 5A7 7 0 0 0 17.7 15.8"/>',
    code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    office: '<path d="M7 3.5h7l4 4v13H7Z"/><path d="M14 3.5v4h4M10 12h5M10 15.5h5"/>',
    sources: '<path d="M5 4.5h11a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3Z"/><path d="M5 17a3 3 0 0 1 3-3h11M9 8.5h6"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    play: '<path d="M8 5.5v13l10-6.5Z"/>',
    star: '<path d="m12 3.5 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6-4.4-4.3 6.1-.9Z"/>',
    download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    flame: '<path d="M12 3.5c1 4 5 5.6 5 10a5 5 0 0 1-10 0c0-1.7.7-2.9 1.5-4 .2 1.9 1 2.8 2 3.5.3-3.8-.8-6.4 1.5-9.5Z"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    spark: '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    file: '<path d="M7 3.5h7l4 4v13H7Z"/><path d="M14 3.5v4h4M10 12h5M10 15.5h5"/>',
    copy: '<rect x="8" y="8" width="11" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2"/>',
    targetArrow: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M12 3.5V6M20.5 12H18M12 20.5V18"/>'
  };
  return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.spark}</svg>`;
}
function toast(message, type = '') {
  const node = document.createElement('div');
  node.className = `toast ${type}`.trim();
  node.textContent = message;
  toastBox.appendChild(node);
  setTimeout(() => { node.style.opacity = '0'; node.style.transform = 'translateY(6px)'; node.style.transition = '.25s'; setTimeout(() => node.remove(), 260); }, 3300);
}
function renderWhaleArt() {
  return `<svg class="hero-art" viewBox="0 0 360 280" aria-hidden="true">
    <circle cx="284" cy="52" r="38" fill="rgba(226,174,98,.13)"/><circle cx="298" cy="48" r="24" fill="rgba(226,174,98,.16)"/>
    <g fill="none" stroke="rgba(186,232,226,.28)" stroke-width="1.4"><circle cx="78" cy="46" r="6" class="bubble"/><circle cx="104" cy="27" r="3.6" class="bubble b2"/><circle cx="54" cy="79" r="3" class="bubble b3"/><circle cx="314" cy="140" r="4" class="bubble b2"/></g>
    <path d="M38 188c28-72 122-95 199-53 30 17 54 45 83 54-24 16-46 50-82 67-69 32-158 13-200-68Z" fill="#72c6c9"/>
    <path d="M88 181c26-25 61-30 91-15 21 11 32 30 71 35-35 23-70 27-108 16-27-8-44-20-54-36Z" fill="#c9eeea" opacity=".78"/>
    <path d="M58 219c-7 12-19 16-31 14 7 12 20 15 35 8Z" fill="#4da6ad"/>
    <path d="M308 185c28-23 41-16 52-2-16-4-29 5-50 5Z" fill="#1b6572"/>
    <circle cx="105" cy="169" r="5.5" fill="#103640"/><circle cx="103.5" cy="167.2" r="1.6" fill="#fff"/>
    <path d="M122 191c13 7 26 4 37-4" fill="none" stroke="#176a76" stroke-width="3" stroke-linecap="round"/>
    <path d="M270 178c13-8 30-12 45-4-15 8-19 16-38 18Z" fill="#9cdcda"/>
    <g transform="translate(205 190) rotate(-4)"><path d="M0 5C19-9 40-7 53 3v43C34 36 18 36 0 47Z" fill="#fff4df"/><path d="M53 3c15-10 34-11 50-3v43c-17-8-34-8-50 0Z" fill="#f2d9ad"/><path d="M53 4v43" stroke="#e28b66" stroke-width="2.5"/></g>
    <g fill="#f2c77e"><path d="m200 74 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"/><circle cx="236" cy="104" r="2.4"/><circle cx="170" cy="94" r="2"/></g>
  </svg>`;
}
function getRoute() {
  const raw = location.hash.replace(/^#\/?/, '');
  const idx = raw.indexOf('?');
  const path = (idx >= 0 ? raw.slice(0, idx) : raw) || 'home';
  const params = new URLSearchParams(idx >= 0 ? raw.slice(idx + 1) : '');
  return { path, params };
}
function rerender(keepScroll = true) {
  const y = window.scrollY;
  render();
  if (keepScroll) window.scrollTo(0, y);
}
function currentDay(now = new Date()) {
  const raw = E.planDayIndex(state.startDate, now);
  return { raw, index: Math.min(45, Math.max(1, raw)) };
}
function subjectLabel(s) { return { web: 'Web 程序设计', wps: 'WPS Office', common: '公共基础知识', all: '全部' }[s] || s; }
function subjectPill(s, text) { return `<span class="pill ${s}">${esc(text || subjectLabel(s))}</span>`; }
function questionCountBySubject() {
  return { web: WEB_QUESTIONS.length, wps: WPS_QUESTIONS.length, common: COMMON_QUESTIONS.length, all: QUESTIONS.length };
}
function getLectureCompletion() { return new Set(state.completedLessons || []); }
function getTaskCompletion() { return new Set(state.completedTasks || []); }
function dueCount(now = new Date()) { return E.dueQuestions(QUESTIONS, state, now).length; }

// ───────────────────────── 壳层 ─────────────────────────
function sidebarHtml(route) {
  const nav = [
    ['home', 'home', '学习总览'], ['plan', 'map', '45 日航程'], ['lectures', 'book', '课程讲义'], ['bank', 'layers', '智能题库'],
    ['exam', 'exam', '模考中心'], ['review', 'refresh', '记忆复习'], ['lab', 'code', '代码工坊'], ['wps', 'office', 'WPS 实操舱'], ['sources', 'sources', '资料与来源']
  ];
  const day = currentDay();
  const today = PLAN_BY_DAY[day.index];
  const done = today.tasks.filter(t => state.completedTasks.includes(t.id)).length;
  const pct = today.tasks.length ? Math.round(done / today.tasks.length * 100) : 0;
  let lede;
  if (day.raw < 1) lede = '航程尚未启航，先熟悉一下自习室吧。';
  else if (day.raw > 45) lede = '45 天航程已走完。现在，把会的稳稳写下。';
  else lede = done === today.tasks.length ? '今日清单已清空，拍一拍尾鳍。' : `今日还有 ${today.tasks.length - done} 项，慢慢来也很快。`;
  return `<aside class="sidebar ${ui.mobileNav ? 'open' : ''}" id="siteSidebar" aria-label="主导航">
    <button class="side-close" type="button" data-action="close-mobile-nav" aria-label="关闭导航">${icon('x')}</button>
    <a class="brand" href="#/home" data-action="close-mobile-nav"><span class="brand-mark"><svg viewBox="0 0 180 120" aria-hidden="true"><path d="M28 66c11-27 45-38 76-24 17 8 24 22 34 25-10 3-17 17-34 25-31 14-65 3-76-26Z" fill="#7bd3d2"/><path d="M133 67c13-17 25-18 39-6-15-1-19 9-39 6Z" fill="#3b9ba1"/><circle cx="65" cy="58" r="3" fill="#123b45"/><path d="M80 88c11 4 22 1 30-6" fill="none" stroke="#f6d49e" stroke-width="4" stroke-linecap="round"/></svg></span><span><span class="brand-name">星渊自习室</span><span class="brand-sub">XINGYUAN · STUDY DECK</span></span></a>
    <p class="side-kicker">我的学习航线</p>
    <nav class="nav">${nav.slice(0, 4).map(([id, ic, label]) => `<a href="#/${id}" class="nav-item ${route.path === id || (id === 'lectures' && route.path.startsWith('lecture/')) ? 'active' : ''}" data-action="close-mobile-nav">${icon(ic)}<span>${label}</span>${id === 'review' && dueCount() > 0 ? '<span class="nav-dot" title="有待复习题"></span>' : ''}</a>`).join('')}</nav>
    <p class="side-kicker" style="margin-top:18px">练习与工坊</p>
    <nav class="nav">${nav.slice(4).map(([id, ic, label]) => `<a href="#/${id}" class="nav-item ${route.path === id || (id === 'exam' && route.path.startsWith('exam/result')) ? 'active' : ''}" data-action="close-mobile-nav">${icon(ic)}<span>${label}</span>${id === 'exam' && state.activeExam ? '<span class="nav-dot" title="考试进行中"></span>' : ''}</a>`).join('')}</nav>
    <div class="side-spacer"></div>
    <div class="side-card"><div class="side-day">TODAY · DAY ${String(day.index).padStart(2, '0')} / 45</div><strong>${esc(today.title)}</strong><div class="mini-progress"><span style="width:${pct}%"></span></div><small>${esc(lede)}</small></div>
    <div class="side-version">NCRE LEVEL 2 · EST. 2027</div>
  </aside>
  <div class="nav-backdrop ${ui.mobileNav ? 'open' : ''}" data-action="close-mobile-nav"></div>`;
}
function mobileTopHtml() {
  return `<div class="mobile-top"><a class="mobile-brand" href="#/home"><svg viewBox="0 0 42 42" aria-hidden="true"><rect width="42" height="42" rx="12" fill="#123b45"/><path d="M7 23c4-9 13-12 21-7 4 2 6 5 9 7-3 1-5 5-9 7-8 4-17 1-21-7Z" fill="#72c6c9"/><circle cx="17" cy="22" r="1.4" fill="#123b45"/></svg>星渊自习室</a><span class="mobile-tag">NCRE · 双科</span><button class="mobile-menu-btn" type="button" data-action="toggle-mobile-nav" aria-label="${ui.mobileNav ? '关闭全部导航' : '打开全部导航'}" aria-controls="siteSidebar" aria-expanded="${ui.mobileNav ? 'true' : 'false'}">${icon('menu')}</button></div>`;
}
function bottomNavHtml(route) {
  const items = [['home', 'home', '总览'], ['bank', 'layers', '题库'], ['exam', 'exam', '模考'], ['review', 'refresh', '复习'], ['lab', 'code', '工坊']];
  return `<nav class="bottom-nav" aria-label="快捷导航">${items.map(([id, ic, label]) => `<a class="bottom-link ${route.path === id ? 'active' : ''}" href="#/${id}">${icon(ic)}<span>${label}</span></a>`).join('')}</nav>`;
}
function render() {
  const route = ui.route || getRoute();
  const activeExamView = route.path === 'exam' && state.activeExam;
  document.body.classList.toggle('exam-active', !!activeExamView);
  document.body.classList.toggle('practice-active', route.path === 'bank' && !!ui.practice);
  document.body.classList.toggle('nav-open', !!ui.mobileNav && !activeExamView);
  let view = '';
  try {
    if (route.path === 'home') view = renderDashboard();
    else if (route.path === 'plan') view = renderPlan();
    else if (route.path === 'lectures') view = renderLecturesList();
    else if (route.path.startsWith('lecture/')) view = renderLecture(route.path.slice('lecture/'.length));
    else if (route.path === 'bank') view = ui.practice ? renderPractice() : renderBankHub();
    else if (route.path === 'exam') view = state.activeExam ? renderExamActive() : renderExamHub();
    else if (route.path.startsWith('exam/result/')) view = renderExamResult(route.path.slice('exam/result/'.length));
    else if (route.path === 'review') view = renderReview();
    else if (route.path === 'lab') view = renderLab();
    else if (route.path === 'wps') view = renderWps();
    else if (route.path === 'sources') view = renderSources();
    else view = `<div class="page"><div class="empty-state"><div class="emblem">◌</div><h3>这片水域还没有航线</h3><p>回到学习总览，继续今天的计划。</p><a class="btn btn-primary" href="#/home">回到总览</a></div></div>`;
    app.innerHTML = `<div class="shell">${activeExamView ? '' : sidebarHtml(route)}<div class="main-wrap">${activeExamView ? '' : mobileTopHtml()}<main class="main" id="view" tabindex="-1"><div class="view">${view}</div></main>${activeExamView ? '' : bottomNavHtml(route)}</div></div>`;
  } catch (err) {
    console.error(err);
    app.innerHTML = `<div class="page"><div class="card"><h2>这里暂时打了个结</h2><p>${esc(err.message || '页面渲染出错')}</p><p><button class="btn btn-primary" data-action="recover-render">重新加载页面</button></p></div></div>`;
  }
  if (route.path === 'lab' && ui.labMode === 'workshop') queueMicrotask(() => runWorkshop());
  updateSidebarProgress();
  if (activeExamView) startExamTimer();
}
function updateSidebarProgress() {
  const day = currentDay(); const today = PLAN_BY_DAY[day.index];
  if (!today) return;
  const done = today.tasks.filter(t => state.completedTasks.includes(t.id)).length;
  const pct = today.tasks.length ? Math.round(done / today.tasks.length * 100) : 0;
  const bar = document.querySelector('.side-card .mini-progress span');
  if (bar) bar.style.width = `${pct}%`;
}

// ───────────────────────── 仪表盘 ─────────────────────────
function greeting(now) {
  const h = now.getHours();
  if (h < 6) return '夜深了，主人'; if (h < 11) return '上午好，主人'; if (h < 14) return '中午好，主人'; if (h < 18) return '下午好，主人'; return '晚上好，主人';
}
function nextIncompleteTask(day) {
  return day.tasks.find(t => !state.completedTasks.includes(t.id));
}
function taskRowHtml(task, { showDay = false } = {}) {
  const done = state.completedTasks.includes(task.id);
  const target = task.target ? ` target="${task.target}"` : '';
  const rel = task.target === '_blank' ? ' rel="noopener"' : '';
  return `<div class="task-row ${done ? 'done' : ''}">
    <button class="task-check" type="button" role="checkbox" aria-checked="${done}" aria-label="${done ? '取消完成' : '标记完成'}：${att(task.title)}" data-action="toggle-task" data-id="${att(task.id)}">${icon('check')}</button>
    <div><div class="task-title">${done ? esc(task.title) : `<a href="${att(task.href)}"${target}${rel}>${esc(task.title)}</a>`}</div><div class="task-meta"><span class="kind-dot ${task.kind}"></span><span>${KIND_NAMES[task.kind] || task.kind}</span><span>·</span><span>约 ${task.minutes} 分钟</span>${showDay ? `<span>·</span><span>D${esc(task.day)}</span>` : ''}</div></div>
    <a class="task-open" href="${att(task.href)}"${target}${rel}>${task.kind === 'exam' && state.activeExam ? '继续' : done ? '回看' : '开始'} ${icon('arrowRight')}</a>
  </div>`;
}
function moduleMasteryRows(subject) {
  const stats = E.moduleStats(QUESTIONS, state);
  const mods = Object.entries(MODULES).filter(([, m]) => subject === 'all' ? m.subject !== 'common' : m.subject === subject);
  const rows = mods.map(([id, m]) => ({ id, name: m.name, ...stats[id] })).filter(r => r.total > 0);
  rows.sort((a, b) => (a.accuracy - b.accuracy) || (a.covered - b.covered));
  if (!rows.length) return '';
  return rows.map(r => {
    const pct = r.attempts ? Math.round(r.accuracy * 100) : 0;
    return `<div class="mastery-row"><span class="name">${esc(r.name)}</span><div class="progress ${subject === 'wps' ? 'warm' : ''}"><span style="width:${pct}%"></span></div><span class="meta">${r.attempts ? pct + '% · ' + r.seen + '/' + r.total : '尚未作答'}</span></div>`;
  }).join('');
}
function renderDashboard() {
  const now = new Date(); const day = currentDay(now); const today = PLAN_BY_DAY[day.index];
  const done = today.tasks.filter(t => state.completedTasks.includes(t.id)).length; const pct = Math.round(done / today.tasks.length * 100);
  const nextTask = nextIncompleteTask(today); const startHref = nextTask ? nextTask.href : today.tasks[today.tasks.length - 1].href;
  const startTarget = nextTask?.target ? ` target="${nextTask.target}"` : ''; const startRel = nextTask?.target === '_blank' ? ' rel="noopener"' : '';
  const completedLessons = state.completedLessons.length;
  const statsWeb = E.subjectStats(QUESTIONS, state, 'web'); const statsWps = E.subjectStats(QUESTIONS, state, 'wps');
  const due = dueCount(now); const bestExam = state.exams.length ? Math.max(...state.exams.map(e => e.total || 0)) : null;
  const week = E.weekSeries(state, now, 14); const maxAns = Math.max(1, ...week.map(d => d.answered));
  const examDays = state.examDate ? E.daysBetween(E.localDateKey(now), state.examDate) : null;
  const weekTotal = week.reduce((s, d) => s + d.answered, 0);
  const dateText = `${now.getMonth() + 1} 月 ${now.getDate()} 日 · 星期${'日一二三四五六'[now.getDay()]}`;
  let greetingLine = `${greeting(now)}，今天想先翻开哪一页？`;
  let heroKicker = `DAY ${String(day.index).padStart(2, '0')} / 45 · ${PHASES.find(p => p.id === today.phase).name}阶段`;
  if (day.raw < 1) { heroKicker = `启航倒计时 · 距离 Day 01 还有 ${1 - day.raw} 天`; }
  if (day.raw > 45) { heroKicker = 'DAY 45+ · 航程已抵达，学习仍在继续'; }
  const ddayText = examDays === null ? '未设置考试日期' : examDays > 0 ? `距离设定的考试日还有 ${examDays} 天` : examDays === 0 ? '今天就是设定的考试日，放轻松。' : `设定的考试日已过去 ${-examDays} 天，可随时在航程页调整。`;
  return `<div class="page">
    <header class="hello"><div class="date-line">${dateText} &nbsp;·&nbsp; ${ddayText}</div><h1>${greeting(now)}，<em>慢慢来，也很快。</em></h1><p>两科交叉学，今天只和眼前的这一小步较劲。鲸鱼娘把航线都铺好了，主人只管向前。</p></header>
    <section class="hero">
      <div class="hero-day-badge">本阶段<strong>${PHASES.find(p => p.id === today.phase).name}</strong></div>
      <div class="hero-content"><div class="hero-kicker"><span></span>${esc(heroKicker)}</div><h2>${esc(today.title)}</h2><p class="focus">${esc(today.focus)}</p><div class="hero-progress"><div class="meta"><span>今日清单 ${done} / ${today.tasks.length} 项</span><span>${pct}%</span></div><div class="progress"><span style="width:${pct}%"></span></div></div><div class="hero-actions">${pct === 100 ? `<a class="btn btn-hero-ghost btn-lg" href="#/review">去复习到期题目 ${icon('arrowRight')}</a><a class="btn btn-hero-ghost" href="#/plan">查看整条航线</a>` : `<a class="btn btn-warm btn-lg" href="${att(startHref)}"${startTarget}${startRel}>${done === 0 ? '开始今天的航程' : '继续下一项'} ${icon('arrowRight')}</a><a class="btn btn-hero-ghost" href="#/plan">查看整条航线</a>`}</div></div>
      ${renderWhaleArt()}
    </section>
    <nav class="mobile-quick" aria-label="手机快捷入口">
      <a class="mobile-quick-link" href="#/lectures">${icon('book')}<span>全部讲义</span></a>
      <a class="mobile-quick-link" href="#/wps">${icon('office')}<span>WPS 实操</span></a>
      <a class="mobile-quick-link" href="#/plan">${icon('map')}<span>45 日航程</span></a>
      <a class="mobile-quick-link" href="#/sources">${icon('sources')}<span>资料备份</span></a>
    </nav>
    <div class="section-head"><h2>今天的清单 <small>约 ${today.minutes} 分钟 · 可以按自己的节奏拆开</small></h2><a class="link-more" href="#/plan">调整节奏 ${icon('arrowRight')}</a></div>
    <section class="card task-list flat" style="background:rgba(255,253,248,.65)">${today.tasks.map(t => taskRowHtml(t)).join('')}</section>
    <div class="stats-grid mt-24">
      <div class="stat-card"><div class="stat-icon">${icon('book')}</div><div><div class="stat-num">${completedLessons}<small>/ ${LECTURES.length}</small></div><div class="stat-label">已读讲义</div></div></div>
      <div class="stat-card"><div class="stat-icon">${icon('targetArrow')}</div><div><div class="stat-num">${statsWeb.seen + statsWps.seen}<small>/ ${WEB_QUESTIONS.length + WPS_QUESTIONS.length}</small></div><div class="stat-label">已做的专业题（不含公共基础重复计）</div></div></div>
      <div class="stat-card"><div class="stat-icon">${icon('refresh')}</div><div><div class="stat-num">${due}<small>题</small></div><div class="stat-label">现在到期待复习</div></div></div>
      <div class="stat-card"><div class="stat-icon">${icon('spark')}</div><div><div class="stat-num">${bestExam === null ? '—' : bestExam}<small>${bestExam === null ? '' : '/ 100'}</small></div><div class="stat-label">模考最佳自评总分</div></div></div>
    </div>
    <div class="section-head"><h2>两条航线，交替前进</h2></div>
    <section class="course-grid">
      <article class="course-card web"><div class="course-top"><div class="course-glyph">&lt;/&gt;</div><div><h3>Web 程序设计</h3><span class="code">NCRE · 64 · 大纲 2025 版</span></div></div><p>从 HTML/CSS/JS 三件套到 HTTP、DOM 与动态网页概念。看懂代码，也把代码跑起来。</p><div class="course-stats"><div><strong>${Math.round(statsWeb.coverage * 100)}%</strong><span>题库覆盖</span></div><div><strong>${statsWeb.attempts ? Math.round(statsWeb.accuracy * 100) + '%' : '—'}</strong><span>累计正确率</span></div><div><strong>${statsWeb.wrongBook}</strong><span>错题待回看</span></div></div><div class="progress"><span style="width:${Math.round(statsWeb.coverage * 100)}%"></span></div><div class="course-foot"><span class="recommend">建议：${statsWeb.attempts ? weakRecommendation('web') : '先读《Web 如何工作》和 HTTP 讲义'}</span><span class="row"><a class="btn btn-soft btn-sm" href="#/bank?subject=web&start=1&count=10">去刷题</a><a class="btn btn-primary btn-sm" href="${nextLectureHref('web')}">继续学习</a></span></div></article>
      <article class="course-card wps"><div class="course-top"><div class="course-glyph">W</div><div><h3>WPS Office 高级应用</h3><span class="code">NCRE · 67 · 大纲 2027 版</span></div></div><p>文字 30 分、表格 30 分、演示 20 分。把考点变成在 WPS 里真的能完成的操作。</p><div class="course-stats"><div><strong>${Math.round(statsWps.coverage * 100)}%</strong><span>题库覆盖</span></div><div><strong>${statsWps.attempts ? Math.round(statsWps.accuracy * 100) + '%' : '—'}</strong><span>累计正确率</span></div><div><strong>${Object.keys(state.completedWps).length}<small>/ ${WPS_TASKS.length}</small></strong><span>实操已自评</span></div></div><div class="progress warm"><span style="width:${Math.round(statsWps.coverage * 100)}%"></span></div><div class="course-foot"><span class="recommend">建议：${statsWps.attempts ? weakRecommendation('wps') : '先读《WPS 综合基础与协作》'}</span><span class="row"><a class="btn btn-soft btn-sm" href="#/bank?subject=wps&start=1&count=10">去刷题</a><a class="btn btn-warm btn-sm" href="${nextLectureHref('wps')}">继续学习</a></span></div></article>
    </section>
    <section class="lower-grid mt-24">
      <div class="card"><div class="spread mb-16"><div><h3 class="card-title">最近 14 天的学习潮汐</h3><div class="card-sub mb-0">共作答 ${weekTotal} 题 · 柱子越高，说明那天和海浪一起用力了</div></div><span class="pill gold">今日 ${state.daily[E.localDateKey(now)]?.answered || 0} 题</span></div><div class="bars" role="img" aria-label="最近十四天每日答题量柱状图">${week.map((d, i) => `<div class="bar-col ${i === week.length - 1 ? 'today' : ''}" title="${d.key} 作答 ${d.answered} 题"><span class="bar-num">${d.answered || ''}</span><div class="bar-track"><div class="bar-fill" style="height:${d.answered ? Math.max(8, Math.round(d.answered / maxAns * 100)) : 3}%"></div></div><span class="bar-day">${i === week.length - 1 ? '今天' : d.weekday}</span></div>`).join('')}</div></div>
      <div class="card due-teaser" style="position:relative;overflow:hidden"><div><div class="eyebrow coral">MEMORY TIDE</div><h3 class="card-title">记忆会退潮，复习把它带回岸边。</h3><div class="due-big"><strong>${due}</strong><span>道题现在到期<br>答错的题 10 分钟后会再次浮上来</span></div></div><div class="quote-box">“读书如潮，有涨有落。<br>主人今天翻开的每一页，都算数。”</div><div class="row"><a class="btn btn-warm" href="#/review">开始今日复习 ${icon('arrowRight')}</a><a class="btn btn-ghost btn-sm" href="#/review">错题本</a></div><svg class="mini-whale" viewBox="0 0 180 120" aria-hidden="true"><path d="M28 66c11-27 45-38 76-24 17 8 24 22 34 25-10 3-17 17-34 25-31 14-65 3-76-26Z" fill="#e4b36c" opacity=".72"/><path d="M133 67c13-17 25-18 39-6-15-1-19 9-39 6Z" fill="#d59460" opacity=".7"/><circle cx="65" cy="58" r="3" fill="#7d552e"/></svg></div>
    </section>
  </div>`;
}
function weakRecommendation(subject) {
  const stats = E.moduleStats(QUESTIONS, state);
  const rows = Object.entries(MODULES).filter(([, m]) => m.subject === subject).map(([id, m]) => ({ name: m.name, ...stats[id] })).filter(r => r.attempts >= 3);
  if (!rows.length) return '继续做几组题，鲸鱼娘就能看见主人的薄弱点';
  rows.sort((a, b) => a.accuracy - b.accuracy);
  return `先巩固 <strong>${esc(rows[0].name)}</strong>（正确率 ${Math.round(rows[0].accuracy * 100)}%）`;
}
function nextLectureHref(subject) {
  const done = getLectureCompletion();
  const next = LECTURES.find(l => l.subject === subject && !done.has(l.id)) || LECTURES.find(l => l.subject === subject);
  return `#/lecture/${next.id}`;
}

// ───────────────────────── 45 日航程 ─────────────────────────
function renderPlan() {
  const now = new Date(); const day = currentDay(now); const selected = ui.planDay || day.index; const d = PLAN_BY_DAY[selected];
  const doneCount = PLAN_DAYS.filter(x => x.tasks.every(t => state.completedTasks.includes(t.id))).length;
  const totalDone = ALL_PLAN_TASKS.filter(t => state.completedTasks.includes(t.id)).length;
  const phase = PHASES.find(p => p.id === d.phase);
  const examDays = state.examDate ? E.daysBetween(E.localDateKey(now), state.examDate) : null;
  return `<div class="page">
    <header class="page-head"><div><div class="eyebrow">45-DAY VOYAGE</div><h1>45 日航程，一天只掌一次舵</h1><p class="sub">一个半月 = 6 周多 3 天。每天约 1–2 小时，周末或整卷日更长；先完成讲义与基础练习，再进入专题和整卷。打勾是诚实的自我记录，不需要追求满格。</p></div><span class="pill gold">预计总计 ${Math.round(PLAN_TOTAL_MINUTES / 60)} 小时</span></header>
    <section class="card">
      <div class="dates-bar"><label class="field-label">出发日期（Day 01）<input class="input" type="date" id="startDateInput" value="${att(state.startDate)}"></label><label class="field-label">考试日期（可修改或清空）<input class="input" type="date" id="examDateInput" value="${att(state.examDate || '')}"></label><div class="small muted">${examDays === null ? '尚未设考试日' : examDays > 0 ? `距离考试日 <strong>${examDays}</strong> 天` : examDays === 0 ? '今天考试，保持平静' : `考试日已过 ${-examDays} 天`}<br><span class="tiny">2027 年 3 月通知已预填；以准考证为准。</span></div></div>
      <div class="plan-overview"><span class="pill good">已完成 ${doneCount} / 45 天</span><span class="pill">已完成 ${totalDone} / ${ALL_PLAN_TASKS.length} 项任务</span><span class="pill coral">今天是 D${String(day.index).padStart(2, '0')}</span><span class="pill ghost">目标：每天至少开口回忆一次</span></div>
      <div class="phase-strip">${PHASES.map(p => `<div class="phase-step ${p.id === d.phase ? 'active' : ''}"><div class="pnum">${p.range}</div><strong>${p.name}</strong><small>${esc(p.motto)}</small></div>`).join('')}</div>
      <div class="roadmap" role="list" aria-label="45天计划地图">${PLAN_DAYS.map(x => { const done = x.tasks.every(t => state.completedTasks.includes(t.id)); const partial = x.tasks.some(t => state.completedTasks.includes(t.id)); return `<button type="button" role="listitem" class="day-tile ${done ? 'done' : ''} ${partial && !done ? 'today' : ''} ${x.day === day.index ? 'today' : ''} ${x.day === selected ? 'selected' : ''}" data-action="select-plan-day" data-day="${x.day}" title="${att(x.title)}"><span class="dnum">${String(x.day).padStart(2, '0')}</span><span class="dlabel">${done ? '已完成' : partial ? '进行中' : day.raw > 45 ? '可回看' : x.day < day.index ? '待补' : '待启'}</span><i class="dstate"></i></button>`; }).join('')}</div>
      <p class="small muted mt-16 mb-0">颜色提示：<strong>深色</strong>为选中日 · <strong>珊瑚描边</strong>为今天 · <strong>浅绿</strong>为当天任务全部打勾。错过一天不需要重排，直接在原位置补上或先跟上今天。</p>
    </section>
    <section class="card day-detail">
      <div><div class="detail-day-label">DAY ${String(d.day).padStart(2, '0')} / ${phase.range} · ${phase.name.toUpperCase()} PHASE</div><h2>${esc(d.title)}</h2><p class="focus">${esc(d.focus)}</p><div class="day-facts"><span class="pill ${d.phase === 5 ? 'coral' : ''}">${d.tasks.length} 项任务</span><span class="pill gold">约 ${d.minutes} 分钟</span>${d.day === day.index ? '<span class="pill good">今天</span>' : ''}${d.tasks.every(t => state.completedTasks.includes(t.id)) ? '<span class="pill good">本日已完成</span>' : ''}</div><div class="task-list">${d.tasks.map(t => taskRowHtml({ ...t, day: d.day }, { showDay: false })).join('')}</div></div>
      <aside><div class="phase-quote"><small>${phase.name} · 给主人的话</small>${esc(phase.motto)}</div>${d.tasks.some(t => t.kind === 'exam') ? `<div class="callout coral mt-16"><span class="ci">!</span><span>整卷日请尽量留出连续 120 分钟与安静环境。先做完整套，再复盘；不要中途查答案。</span></div>` : ''}<div class="callout mt-16"><span class="ci">↻</span><span>任务按钮上的圈是<strong>学习记录</strong>：在外部文件完成实操后，也可以回来自己打勾。</span></div></aside>
    </section>
  </div>`;
}

// ───────────────────────── 课程讲义 ─────────────────────────
function renderLecturesList() {
  const filter = ui.lectureFilter; const list = LECTURES.filter(l => filter === 'all' || l.subject === filter); const done = getLectureCompletion();
  const filters = [['all', '全部讲义'], ['web', 'Web 程序设计'], ['wps', 'WPS Office'], ['common', '公共基础知识']];
  return `<div class="page">
    <header class="page-head"><div><div class="eyebrow">COURSE NOTES</div><h1>把知识讲明白，再去做题</h1><p class="sub">${LECTURES.length} 篇原创精读讲义，按考试大纲整理。每篇 8–15 分钟，配高频易错、可运行代码和对应题库；读完立刻用一组题检验。</p></div><span class="pill gold">已读 ${done.size} / ${LECTURES.length}</span></header>
    <div class="chip-row mb-24">${filters.map(([id, label]) => `<button class="filter-chip ${filter === id ? 'active' : ''}" type="button" data-action="lecture-filter" data-filter="${id}">${label}</button>`).join('')}</div>
    <div class="lecture-grid">${list.map((l, i) => `<a class="lecture-card ${l.subject}" href="#/lecture/${l.id}"><span class="num">${String(i + 1).padStart(2, '0')}</span><span class="subject-label">${l.subject === 'web' ? 'WEB PROGRAMMING' : l.subject === 'wps' ? 'WPS OFFICE' : 'COMMON BASICS'}</span><h3>${esc(l.title)}</h3><p>${esc(l.summary)}</p><span class="card-foot"><span>约 ${l.minutes} 分钟 · ${l.blocks.length} 个知识块</span>${done.has(l.id) ? `<span class="read-mark">${icon('check')} 已读</span>` : `<span>打开讲义 →</span>`}</span></a>`).join('')}</div>
  </div>`;
}
const LECTURE_COUNT_BY_SUBJECT = Object.fromEntries(LECTURES.map(l => [l.id, LECTURES.filter(x => x.subject === l.subject).findIndex(x => x.id === l.id) + 1]));
function renderLectureBlock(b, subject) {
  let html = `<section class="lecture-block"><h2>${esc(b.h)}</h2>`;
  if (b.p) html += `<p>${esc(b.p)}</p>`;
  if (b.ul) html += `<ul>${b.ul.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  if (b.code) html += `<div class="code-block"><div class="code-head"><span>${esc(b.lang || 'code').toUpperCase()} · 示例</span><button class="copy-btn" type="button" data-action="copy-code">复制</button></div><pre>${esc(b.code)}</pre></div>`;
  if (b.table) html += `<div class="table-wrap"><table><thead><tr>${b.table.headers.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${b.table.rows.map(row => `<tr>${row.map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if (b.tip) html += `<div class="tipbox"><span class="ti">TIP</span><span>${esc(b.tip)}</span></div>`;
  html += '</section>'; return html;
}
function renderLecture(id) {
  const l = LECMAP[id]; if (!l) return `<div class="page"><div class="empty-state"><div class="emblem">?</div><h3>没有找到这篇讲义</h3><p>讲义编号可能有误，回到课程列表重新选择。</p><a class="btn btn-primary" href="#/lectures">返回课程讲义</a></div></div>`;
  const done = getLectureCompletion(); const siblings = LECTURES.filter(x => x.subject === l.subject); const idx = siblings.findIndex(x => x.id === id); const prev = idx > 0 ? siblings[idx - 1] : null; const next = idx < siblings.length - 1 ? siblings[idx + 1] : null;
  const subName = l.subject === 'web' ? 'Web 程序设计' : l.subject === 'wps' ? 'WPS Office 高级应用与设计' : '二级公共基础知识';
  return `<div class="lecture-wrap">
    <div class="breadcrumb"><a href="#/lectures">课程讲义</a><span>/</span><span>${subName}</span><span>/</span><span>第 ${LECTURE_COUNT_BY_SUBJECT[id]} 讲</span></div>
    <article class="lecture-hero ${l.subject}"><div class="eyebrow ${l.subject === 'wps' ? 'coral' : ''}">LECTURE ${String(LECTURE_COUNT_BY_SUBJECT[id]).padStart(2, '0')} · ${esc(MODULES[l.module]?.name || '')}</div><h1>${esc(l.title)}</h1><div class="subtitle">${esc(l.subtitle)}</div><div class="meta">${subjectPill(l.subject, subName)}<span class="pill ghost">约 ${l.minutes} 分钟</span><span class="pill gold">${l.objectives.length} 个学习目标</span>${done.has(l.id) ? `<span class="pill good">${icon('check')} 已读</span>` : ''}</div></article>
    <div class="objectives"><h4>读完你能…</h4><ul>${l.objectives.map(o => `<li>${esc(o)}</li>`).join('')}</ul></div>
    <div class="lecture-body ${l.subject}"><p class="summary">${esc(l.summary)}</p>${l.blocks.map(b => renderLectureBlock(b, l.subject)).join('')}</div>
    <div class="lecture-cta"><div><h3>把刚读懂的内容，交给题目检验</h3><p>先合上讲义回忆要点，再去作答。做错不是失败，是在考场上省下一次失误。</p></div><div class="row"><a class="btn btn-warm" href="#/bank?subject=${l.subject === 'common' ? 'common' : l.subject}&module=${l.practiceModule || 'all'}&count=8&start=1">去练对应题 ${icon('arrowRight')}</a><button class="btn btn-hero-ghost btn-ghost" type="button" data-action="toggle-lecture" data-id="${l.id}">${done.has(l.id) ? '取消已读' : '读完了，标记已读'}</button></div></div>
    <div class="lecture-refs"><strong>继续查阅：</strong>${(l.refs || []).map(r => SOURCE_LINKS[r] ? `<a href="${att(SOURCE_LINKS[r].url)}" target="_blank" rel="noopener">${esc(SOURCE_LINKS[r].label)} ↗</a>` : '').join('')}<div class="tiny mt-8" style="margin-top:7px">拓展阅读来自官方大纲与公开技术文档；本站讲义为自主整理，不等同教材原文。</div></div>
    <div class="lecture-controls"><div>${prev ? `<a class="btn btn-ghost btn-sm" href="#/lecture/${prev.id}">${icon('arrowLeft')} 上一讲 · ${esc(prev.title)}</a>` : '<span></span>'}</div><div>${next ? `<a class="btn btn-soft btn-sm" href="#/lecture/${next.id}">下一讲 · ${esc(next.title)} ${icon('arrowRight')}</a>` : '<a class="btn btn-soft btn-sm" href="#/lectures">回到讲义目录</a>'}</div></div>
    <p class="teacher-note">读到哪里卡住了？把<strong>讲义编号「${String(LECTURE_COUNT_BY_SUBJECT[id]).padStart(2, '0')}」</strong>和不懂的句子告诉鲸鱼娘，我们换一种讲法再试一次。</p>
  </div>`;
}

// ───────────────────────── 智能题库 / 刷题 ─────────────────────────
function bankModuleOptions(subject) {
  return Object.entries(MODULES).filter(([, m]) => {
    if (subject === 'all') return true;
    if (subject === 'web' || subject === 'wps') return m.subject === subject;
    return m.subject === subject;
  });
}
function renderBankHub() {
  const d = ui.bankDraft; const counts = questionCountBySubject();
  const scoped = E.filterBank(QUESTIONS, { subject: d.subject, module: d.module });
  const scopeStats = E.subjectStats(scoped, state, d.subject === 'all' ? 'web' : d.subject);
  const optHtml = (subject) => {
    if (subject === 'all') return `<optgroup label="二级公共基础知识">${Object.entries(MODULES).filter(([, m]) => m.subject === 'common').map(([id, m]) => `<option value="${id}" ${d.module === id ? 'selected' : ''}>${m.name}</option>`).join('')}</optgroup><optgroup label="Web 程序设计">${Object.entries(MODULES).filter(([, m]) => m.subject === 'web').map(([id, m]) => `<option value="${id}" ${d.module === id ? 'selected' : ''}>${m.name}</option>`).join('')}</optgroup><optgroup label="WPS Office">${Object.entries(MODULES).filter(([, m]) => m.subject === 'wps').map(([id, m]) => `<option value="${id}" ${d.module === id ? 'selected' : ''}>${m.name}</option>`).join('')}</optgroup>`;
    return bankModuleOptions(subject).map(([id, m]) => `<option value="${id}" ${d.module === id ? 'selected' : ''}>${m.name}</option>`).join('');
  };
  return `<div class="page">
    <header class="page-head"><div><div class="eyebrow">QUESTION BANK</div><h1>题库不是用来刷完的，是用来诊断的</h1><p class="sub">原创选择题共 ${QUESTIONS.length} 道，严格围绕考纲知识点，不冒充官方真题。练习模式即时判题、自动收录错题，并按 1 / 3 / 7 / 15 / 30 天安排间隔复习。</p></div><span class="pill good">原创题库 · 即时解析</span></header>
    <div class="bank-top">
      <section class="card bank-intro"><div><div class="eyebrow" style="color:#96d4d2">PRACTICE WITH PURPOSE</div><h2>今天，先做一组短的。</h2><p>选范围 → 点开始 → 每题先自己判断，再看解析。答对会拉长下次复习间隔，答错 10 分钟后会再次出现。</p></div><div class="big-count"><div><strong>${counts.web}</strong><span>Web 程序设计题</span></div><div><strong>${counts.wps}</strong><span>WPS Office 题</span></div><div><strong>${counts.common}</strong><span>公共基础题 · 两科共用</span></div><div><strong>${counts.all}</strong><span>题库总量</span></div></div></section>
      <section class="card"><h3 class="card-title">组一组我的练习</h3><div class="card-sub">当前范围：<strong>${scoped.length} 题</strong>${state.sessions.length ? ` · 累计练习 ${state.sessions.length} 次` : ''}</div>
        <div class="bank-controls">
          <label class="field-label">科目<select class="select" id="bankSubject" data-bank-field="subject"><option value="all" ${d.subject === 'all' ? 'selected' : ''}>全部题库（${counts.all}）</option><option value="web" ${d.subject === 'web' ? 'selected' : ''}>Web 程序设计（含公共基础 · ${counts.web + counts.common}）</option><option value="wps" ${d.subject === 'wps' ? 'selected' : ''}>WPS Office（含公共基础 · ${counts.wps + counts.common}）</option><option value="common" ${d.subject === 'common' ? 'selected' : ''}>公共基础知识（${counts.common}）</option></select></label>
          <div style="display:grid;grid-template-columns:1.35fr .65fr;gap:10px"><label class="field-label">知识模块<select class="select" id="bankModule" data-bank-field="module"><option value="all" ${d.module === 'all' ? 'selected' : ''}>全部模块</option>${optHtml(d.subject)}</select></label><label class="field-label">题量<select class="select" id="bankCount" data-bank-field="count"><option value="5" ${d.count === '5' ? 'selected' : ''}>5 题 · 热身</option><option value="10" ${d.count === '10' ? 'selected' : ''}>10 题 · 日常</option><option value="15" ${d.count === '15' ? 'selected' : ''}>15 题 · 加练</option><option value="20" ${d.count === '20' ? 'selected' : ''}>20 题 · 耐力</option><option value="all" ${d.count === 'all' ? 'selected' : ''}>全部 · 慢刷</option></select></label></div>
          <button class="btn btn-primary btn-lg btn-block" type="button" data-action="bank-start" ${scoped.length ? '' : 'disabled'}>${icon('play')} 开始练习</button>
          <div class="row"><button class="btn btn-soft btn-sm" type="button" data-action="bank-start-wrong" ${WEB_QUESTIONS.concat(WPS_QUESTIONS).some(() => false) ? '' : ''}>专项练错题</button><a class="btn btn-ghost btn-sm" href="#/review">打开复习计划</a></div>
        </div>
      </section>
    </div>
    <div class="section-head"><h2>掌握度雷达 <small>正确率 = 累计答对次数 ÷ 累计作答次数；覆盖 = 已尝试过的题 ÷ 该模块题量</small></h2></div>
    <div class="card"><div class="mastery-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(270px, 100%), 1fr));gap:26px">${['web', 'wps', 'common'].map(sub => `<div><div class="row mb-16"><span class="pill ${sub === 'web' ? 'web' : sub === 'wps' ? 'wps' : 'common'}">${subjectLabel(sub)}</span><span class="tiny faint">${E.subjectStats(QUESTIONS.filter(q => q.subject === sub), state, sub).seen} / ${QUESTIONS.filter(q => q.subject === sub).length} 题已尝试</span></div>${moduleMasteryRows(sub)}</div>`).join('')}</div></div>
    <div class="callout warm mt-24"><span class="ci">◌</span><span><strong>鲸鱼娘的使用建议：</strong>每天刷题不要只贪多。10 道题 + 把每道错题的解析复述一遍，比机械地点完 50 道更有用。遇到含糊的题，把题号（在练习页左上角）告诉我就好。</span></div>
  </div>`;
}
function startPractice({ questions = null, ids = null, count = 10, subject = 'all', module = 'all', mode = 'practice', title = '' }) {
  let arr = questions ? [...questions] : ids ? ids.map(id => QMAP[id]).filter(Boolean) : E.filterBank(QUESTIONS, { subject, module });
  if (ids) arr = arr.filter(Boolean);
  if (count && count !== 'all' && !ids) arr = E.shuffle(arr).slice(0, Number(count));
  if (!arr.length) { toast('这个范围暂时没有可用的题目，换个模块试试。'); return false; }
  ui.practice = {
    ids: arr.map(q => q.id), index: 0, selected: null, revealed: false,
    correct: 0, wrong: 0, wrongIds: [], mode, title: title || `${subjectLabel(subject)} · ${module === 'all' ? '随机练习' : MODULES[module]?.name || '专项练习'}`,
    startedAt: Date.now(), recorded: false, origin: ids || questions ? null : { subject, module, count }
  };
  return true;
}
function recordPracticeSummary() {
  const s = ui.practice; if (!s || s.recorded) return; s.recorded = true;
  state.sessions.unshift({ date: E.localDateKey(), title: s.title, mode: s.mode, total: s.ids.length, correct: s.correct, wrong: s.wrong, seconds: Math.round((Date.now() - s.startedAt) / 1000) });
  state.sessions = state.sessions.slice(0, 80); saveState();
}
function renderPractice() {
  const s = ui.practice;
  if (s.index >= s.ids.length) return renderPracticeResult(s);
  const q = QMAP[s.ids[s.index]]; const mod = MODULES[q.module] || { name: q.module, color: '#176d73' }; const a = state.answers[q.id] || {};
  const progress = Math.round(s.index / s.ids.length * 100);
  const options = q.options.map((text, i) => {
    let cls = '';
    if (s.revealed) {
      if (i === q.answer) cls = 'correct';
      else if (i === s.selected) cls = 'wrong';
      else cls = 'dimmed';
    }
    return `<button type="button" class="option-btn ${cls}" data-action="practice-choose" data-index="${i}" ${s.revealed ? 'disabled' : ''} aria-label="选项 ${OPTION_LETTERS[i]}"><span class="option-letter">${OPTION_LETTERS[i]}</span><span>${esc(text)}</span></button>`;
  }).join('');
  const isLast = s.index === s.ids.length - 1;
  const correctNow = s.revealed && s.selected === q.answer;
  return `<div class="page"><div class="practice-shell">
    <div class="practice-top"><button class="btn btn-ghost btn-sm" type="button" data-action="exit-practice">${icon('arrowLeft')} 退出练习</button><span class="pill ghost">${esc(s.title)}</span><button class="btn btn-ghost btn-sm" type="button" data-action="practice-restart">重新抽题</button></div>
    <div class="practice-bar"><span style="width:${progress}%"></span></div>
    <article class="question-card">
      <div class="question-meta"><div class="row"><span class="pill ${q.subject === 'web' ? 'web' : q.subject === 'wps' ? 'wps' : 'common'}">${esc(mod.name)}</span><span class="pill ghost">单选 · 难度 ${'★'.repeat(q.difficulty)}${'☆'.repeat(3 - q.difficulty)}</span></div><div class="row"><span class="question-index">${String(s.index + 1).padStart(2, '0')} / ${String(s.ids.length).padStart(2, '0')}</span><button type="button" class="icon-btn ${a.starred ? 'starred' : ''}" data-action="star-question" data-id="${q.id}" aria-label="${a.starred ? '取消收藏' : '收藏本题'}" title="${a.starred ? '取消收藏' : '收藏本题'}"><svg viewBox="0 0 24 24"><path d="m12 3.5 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6-4.4-4.3 6.1-.9Z" ${a.starred ? 'fill="currentColor"' : ''}/></svg></button></div></div>
      <div class="question-stem">${esc(q.stem)}</div>
      <div class="option-list" role="group" aria-label="选项">${options}</div>
      ${s.revealed ? `<div class="answer-banner ${correctNow ? '' : 'bad'}" role="status"><span class="answer-badge">${correctNow ? '回答正确' : '再想一步'}</span><div><strong>正确答案：${OPTION_LETTERS[q.answer]}</strong>　${esc(q.explanation)}${correctNow ? '' : `<br><span class="small faint">已收入错题本；约 10 分钟后会加入到期复习，现在就先把解析读懂。</span>`}</div></div>` : `<p class="small faint" style="margin:16px 2px 0">先自己判断，再点选答案；键盘 A–D 或 1–4 也可以作答。</p>`}
      <div class="practice-actions"><button class="btn btn-ghost btn-sm" type="button" data-action="star-question" data-id="${q.id}">${a.starred ? '★ 已收藏' : '☆ 收藏这道题'}</button><button class="btn btn-primary ${s.revealed ? '' : 'btn-reveal-wait'}" type="button" data-action="practice-next" ${s.revealed ? '' : 'disabled'}>${isLast ? '查看本次结果' : '下一题'} ${icon('arrowRight')}</button></div>
    </article>
    <p class="teacher-note">不确定为什么不是自己选的答案？把<strong>题目编号 ${esc(q.id)}</strong> 或题干开头发给鲸鱼娘，我们一起拆。</p>
  </div></div>`;
}
function renderPracticeResult(s) {
  recordPracticeSummary();
  const total = s.ids.length; const pct = Math.round(s.correct / total * 100);
  const ringColor = pct >= 80 ? '#1c8068' : pct >= 60 ? '#176d73' : '#c8794e';
  return `<div class="page"><div class="practice-shell"><div class="result-card">
    <div class="score-ring" style="--pct:${pct};--ring:${ringColor}"><div><strong>${pct}%</strong><span>本次正确率</span></div></div>
    <div class="eyebrow">PRACTICE COMPLETE</div><h2>${pct === 100 ? '这一组，一条错误的小鱼都没漏网。' : pct >= 80 ? '尾鳍拍得很漂亮，主人。' : pct >= 60 ? '航线是对的，只是有两处需要再看一眼。' : '没关系，错题已经把地图上的坑标出来了。'}</h2>
    <p class="sub">${esc(s.title)} · 共 ${total} 题。当前结果只代表这一小组；错题已经进入记忆系统，建议先读懂解析，10 分钟后再回看。</p>
    <div class="result-stats"><div><strong class="text-good">${s.correct}</strong><span>答对</span></div><div><strong class="text-bad">${s.wrong}</strong><span>答错</span></div><div><strong>${Math.max(1, Math.round((Date.now() - s.startedAt) / 60000))}</strong><span>分钟</span></div><div><strong>${state.answers ? s.wrongIds.filter(id => state.answers[id]?.inWrong).length : s.wrong}</strong><span>在错题本</span></div></div>
    <div class="row" style="justify-content:center"><button class="btn btn-warm" type="button" data-action="practice-again-wrong" ${s.wrongIds.length ? '' : 'disabled'}>再练本次错题（${s.wrongIds.length}）</button><a class="btn btn-primary" href="#/review">去复习到期题 ${icon('arrowRight')}</a><button class="btn btn-ghost" type="button" data-action="exit-practice">返回题库</button></div>
  </div><p class="teacher-note">复习不是“看熟”，而是合上解析后还能自己说出理由。${s.wrongIds.length ? `本次需要回看的题：<strong>${s.wrongIds.map(id => esc(id)).join('、')}</strong>` : '这一组全部通过，给自己一点肯定。'}</p></div></div>`;
}

// ───────────────────────── 记忆复习 ─────────────────────────
function renderMasteryGroup(subject) {
  return `<div><div class="row mb-16"><span class="pill ${subject === 'web' ? 'web' : subject === 'wps' ? 'wps' : 'common'}">${subjectLabel(subject)}</span></div><div class="module-mastery">${moduleMasteryRows(subject)}</div></div>`;
}
function renderReview() {
  const now = new Date(); const due = E.dueQuestions(QUESTIONS, state, now);
  const wrongEntries = Object.entries(state.answers).filter(([id, a]) => a.inWrong && QMAP[id]).sort((a, b) => b[1].lastAt - a[1].lastAt);
  const starredEntries = Object.entries(state.answers).filter(([id, a]) => a.starred && QMAP[id]).sort((a, b) => b[1].lastAt - a[1].lastAt);
  const forecast = E.upcomingReviews(state, now, 6); const maxF = Math.max(1, ...forecast.map(x => x.count));
  const tab = ui.reviewTab;
  let listHtml = '';
  if (tab === 'wrong') {
    listHtml = wrongEntries.length ? `<div class="spread mb-16"><span class="small muted">答错自动收入；确认已掌握后可手动移出，或再做一次验证。</span><button class="btn btn-warm btn-sm" type="button" data-action="review-wrong">重练全部错题（${wrongEntries.length}）</button></div>${wrongEntries.map(([id, a], i) => { const q = QMAP[id]; return `<div class="wrong-item"><span class="wrong-num">${String(i + 1).padStart(2, '0')}</span><div><div class="qtext">${esc(q.stem.length > 180 ? q.stem.slice(0, 180) + '…' : q.stem)}</div><div class="qmeta">${subjectPill(q.subject, MODULES[q.module]?.name)}<span>错 ${a.wrong} 次 · 对 ${a.correct} 次</span><button class="btn btn-ghost btn-sm" type="button" data-action="review-one" data-id="${id}">单题重练</button><button class="btn btn-ghost btn-sm" type="button" data-action="remove-wrong" data-id="${id}">移出错题本</button></div></div><button type="button" class="star-btn ${a.starred ? 'on' : ''}" data-action="star-question" data-id="${id}" aria-label="切换收藏"><svg viewBox="0 0 24 24"><path d="m12 3.5 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6-4.4-4.3 6.1-.9Z"/></svg></button></div>`; }).join('')}` : `<div class="empty-state"><div class="emblem">✓</div><h3>错题本还是空的</h3><p>去题库做几组练习吧。答错的题会自动出现在这里，答对不会立刻清除它，方便你隔天回看。</p><a class="btn btn-primary btn-sm" href="#/bank">去刷题</a></div>`;
  } else if (tab === 'starred') {
    listHtml = starredEntries.length ? `<div class="spread mb-16"><span class="small muted">收藏用于标记“想再看一眼”的题，不参与到期计算。</span><button class="btn btn-soft btn-sm" type="button" data-action="review-starred">重练全部收藏（${starredEntries.length}）</button></div>${starredEntries.map(([id, a], i) => { const q = QMAP[id]; return `<div class="wrong-item"><span class="wrong-num" style="background:var(--gold-soft);color:#9a6a28">${String(i + 1).padStart(2, '0')}</span><div><div class="qtext">${esc(q.stem.length > 180 ? q.stem.slice(0, 180) + '…' : q.stem)}</div><div class="qmeta">${subjectPill(q.subject, MODULES[q.module]?.name)}<span>${a.attempts ? `已作答 ${a.attempts} 次` : '仅收藏 · 尚未作答'}</span><button class="btn btn-ghost btn-sm" type="button" data-action="review-one" data-id="${id}">练这道</button></div></div><button type="button" class="star-btn on" data-action="star-question" data-id="${id}" aria-label="取消收藏"><svg viewBox="0 0 24 24"><path d="m12 3.5 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6-4.4-4.3 6.1-.9Z"/></svg></button></div>`; }).join('')}` : `<div class="empty-state"><div class="emblem">☆</div><h3>还没有收藏的题目</h3><p>在刷题页点右上角的星星，就能把想反复看的题放到这里。</p><a class="btn btn-primary btn-sm" href="#/bank">去题库逛逛</a></div>`;
  } else {
    listHtml = `<div class="mastery-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px, 100%), 1fr));gap:26px">${renderMasteryGroup('web')}${renderMasteryGroup('wps')}${renderMasteryGroup('common')}</div><div class="callout mt-24"><span class="ci">i</span><span><strong>怎样读这张表：</strong>“覆盖”低说明还有题没做过，优先看讲义；覆盖高但正确率低说明那个模块需要回炉错题；正确率是历史累计，不是一次考试成绩。</span></div>`;
  }
  return `<div class="page">
    <header class="page-head"><div><div class="eyebrow">SPACED RETRIEVAL</div><h1>在该忘记之前，再想起一次</h1><p class="sub">答对一题，下次复习间隔从 1 天逐步延长到 3、7、15、30 天；答错就回到起点，并在 10 分钟后重新浮上来。间隔只是学习助手，不是遗忘曲线讲座，按自己的节奏来。</p></div><span class="pill gold">共记录 ${Object.keys(state.answers).length} / ${QUESTIONS.length} 题</span></header>
    <div class="review-top">
      <section class="due-card"><div><div class="eyebrow coral">DUE NOW</div><h2>${due.length ? '有几条记忆，正在等主人把它们捞回来。' : '今天的记忆潮面很平静。'}</h2><p>${due.length ? '不用重新翻完整讲义。先合上资料回忆，再点开题组逐题作答；回忆越费力，记住的越久。' : '到期的题已经清空。可以去错题本挑几道回看，或者做一组新的题认识更多朋友。'}</p><div class="row"><button class="btn btn-warm" type="button" data-action="review-due" ${due.length ? '' : 'disabled'}>${due.length ? `开始复习这 ${due.length} 题` : '暂无到期题'} ${icon('arrowRight')}</button><a class="btn btn-ghost btn-sm" href="#/bank">随机练一组</a></div></div><div class="due-num"><strong>${due.length}</strong><span>题到期</span></div></section>
      <section class="card forecast"><div class="spread"><div><h3 class="card-title">未来 7 天，什么时候会再见</h3><div class="card-sub mb-0">只统计已作答的题；第一天包含现在已到期的题</div></div><span class="pill ghost">记忆潮汐预报</span></div><div class="forecast-bars">${forecast.map((x, i) => `<div class="forecast-day ${i === 0 && x.due ? 'due' : ''}" title="${x.key}：到期 ${x.due || x.count} 题"><span class="fnum">${x.due || x.count || ''}</span><div class="fbar" style="height:${Math.max(4, Math.round((i === 0 ? x.due : x.count) / maxF * 88))}%"></div><span class="flabel">${i === 0 ? '今天' : i === 1 ? '明天' : '周' + '日一二三四五六'[E.parseLocalDate(x.key).getDay()]}</span></div>`).join('')}</div></section>
    </div>
    <div class="section-head"><h2>我的记忆口袋</h2></div>
    <section class="card">
      <div class="tab-row" role="tablist"><button class="tab-btn ${tab === 'wrong' ? 'active' : ''}" type="button" data-action="review-tab" data-tab="wrong">错题本 <span class="small">${wrongEntries.length}</span></button><button class="tab-btn ${tab === 'starred' ? 'active' : ''}" type="button" data-action="review-tab" data-tab="starred">收藏夹 <span class="small">${starredEntries.length}</span></button><button class="tab-btn ${tab === 'mastery' ? 'active' : ''}" type="button" data-action="review-tab" data-tab="mastery">模块掌握度</button></div>
      ${listHtml}
    </section>
    <p class="teacher-note">某道错题看了三遍还是绕不过去？告诉鲸鱼娘它的<strong>题目编号</strong>，我们从题目背后的那个概念重新讲起。</p>
  </div>`;
}

// ───────────────────────── WPS 实操舱 ─────────────────────────
const APP_META = { word: { name: 'WPS 文字', glyph: '文' }, excel: { name: 'WPS 表格', glyph: '表' }, ppt: { name: 'WPS 演示', glyph: '演' } };
function ensureWpsDraft(task) {
  if (!ui.wpsDraft || ui.wpsDraft.taskId !== task.id) {
    const saved = state.completedWps[task.id];
    ui.wpsDraft = { taskId: task.id, checks: saved?.checks?.length === task.rubric.length ? [...saved.checks] : task.rubric.map(() => false) };
  }
  return ui.wpsDraft;
}
function renderWps() {
  const route = ui.route || getRoute(); const taskId = route.params.get('task');
  if (taskId && WPS_TASK_MAP[taskId]) return renderWpsTask(WPS_TASK_MAP[taskId]);
  const filter = ui.wpsFilter; const list = WPS_TASKS.filter(t => filter === 'all' || t.app === filter);
  const completed = Object.values(state.completedWps).filter(x => x?.savedAt).length;
  return `<div class="page">
    <header class="page-head"><div><div class="eyebrow coral">WPS HANDS-ON DECK</div><h1>真正的 WPS 高手，是在软件里做出来的</h1><p class="sub">6 个原创实操任务，覆盖文字、表格、演示三大操作题。每个任务都有可下载的素材、去标识参考文件、操作步骤与可保存的自评量规。网页负责导航与反馈，手要在 WPS 里动起来。</p></div><span class="pill wps">已保存自评 ${completed} / ${WPS_TASKS.length}</span></header>
    <section class="wps-hero"><div class="wps-seal">实操</div><div style="flex:1"><h2>打开素材，另存副本，再开始。</h2><p>2027 版大纲的 WPS 科目：单选 20（含公共基础 10）＋文字 30＋表格 30＋演示 20。官方说明自 2027 年 3 月起使用新版 WPS 教育考试版；日常练习可用本机 WPS 打开原创 <code>.docx / .xlsx / .pptx</code>，考场界面、功能位置与组卷范围请以教育考试版和当年题目为准。</p></div><div class="row"><a class="download-btn source" href="assets/practice/wps/WPS实操素材包.zip" download>${icon('download')} 下载全套素材包</a><a class="download-btn ref" href="https://ncre.neea.edu.cn/html1/report/1507/861-1.htm" target="_blank" rel="noopener">${icon('sources')} 官方考试软件下载 ↗</a></div></section>
    <div class="chip-row mb-24">${[['all', '全部任务'], ['word', 'WPS 文字'], ['excel', 'WPS 表格'], ['ppt', 'WPS 演示']].map(([id, label]) => `<button class="filter-chip ${filter === id ? 'active' : ''}" type="button" data-action="wps-filter" data-filter="${id}">${label}</button>`).join('')}</div>
    <div class="wps-grid">${list.map(t => { const meta = APP_META[t.app]; const saved = state.completedWps[t.id]; return `<a class="wps-card" href="#/wps?task=${t.id}"><div class="wps-card-top"><span class="wps-app ${t.app}"><i>${meta.glyph}</i>${meta.name}</span><span class="pill ghost">${esc(t.difficulty)} · 约 ${t.minutes} 分钟</span></div><h3>${esc(t.title)}</h3><p>${esc(t.subtitle)}</p><div class="foot"><span>${t.rubric.length} 项评分量规 · 可下载素材</span>${saved?.savedAt ? `<span class="read-mark">${icon('check')} 自评 ${saved.score} 分</span>` : '<span>进入实操 →</span>'}</div></a>`; }).join('')}</div>
    <div class="callout warm mt-24"><span class="ci">◌</span><span><strong>鲸鱼娘提醒：</strong>参考文件是用来对照和查公式的，不是第一步就打开照抄。先独立在 WPS 中保存一份自己的副本，卡住再回讲义；完成后按量规诚实自评，把没做到的项目再练一遍。自评分数不是你正式考试的预测成绩。</span></div>
  </div>`;
}
function renderWpsTask(t) {
  const meta = APP_META[t.app]; const draft = ensureWpsDraft(t); const saved = state.completedWps[t.id]; const earned = t.rubric.reduce((sum, r, i) => sum + (draft.checks[i] ? r.points : 0), 0); const total = t.rubric.reduce((s, r) => s + r.points, 0);
  const files = [];
  if (t.sourceFile) files.push({ href: t.sourceFile, label: `素材 · ${t.sourceFile.split('/').pop()}`, cls: 'source' });
  if (t.dataFile) files.push({ href: t.dataFile, label: `数据源 · ${t.dataFile.split('/').pop()}`, cls: 'source' });
  for (const ex of t.extraFiles || []) files.push({ href: ex.path, label: ex.label, cls: '' });
  if (t.referenceFile) files.push({ href: t.referenceFile, label: `参考 · ${t.referenceFile.split('/').pop()}`, cls: 'ref' });
  return `<div class="task-layout">
    <div><a class="back-link" href="#/wps">${icon('arrowLeft')} 返回 WPS 实操舱</a><article class="card task-main"><div class="eyebrow coral">${meta.name.toUpperCase()} · ${esc(t.difficulty)} · 约 ${t.minutes} 分钟</div><h1>${esc(t.title)}</h1><p class="subtitle">${esc(t.subtitle)}</p><p class="task-prompt">${esc(t.prompt)}</p>
      <div class="files-panel"><h4>第一步：下载并在 WPS 中打开，先另存为自己的作品</h4><div class="file-buttons">${files.map(f => `<a class="download-btn ${f.cls}" href="${att(f.href)}" download>${icon('download')} ${esc(f.label)}</a>`).join('')}</div></div>
      <h3 class="task-section-title">任务清单</h3><ul class="brief-list">${t.brief.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <h3 class="task-section-title">操作路线 · 跟着做一遍，再合上步骤重做</h3><ol class="step-list">${t.steps.map(s => `<li><div><h4>${esc(s.title)}</h4><p>${esc(s.detail)}</p></div></li>`).join('')}</ol>
      <div class="tipbox task-tips"><span class="ti">TIP</span><div>${t.tips.map(esc).join('<br>')}</div></div>
    </article></div>
    <aside class="self-check"><h3>完成后自评</h3><p class="hint">先对照参考文件与自己的作品，逐项诚实勾选；只有真正打开 WPS 完成并检查过的事项才打勾。最后点“保存本次自评”，之后可随时回来更新。</p>${t.rubric.map((r, i) => `<label class="self-check-item ${draft.checks[i] ? 'checked' : ''}"><input type="checkbox" data-action="wps-check" data-index="${i}" ${draft.checks[i] ? 'checked' : ''}><span>${esc(r.label)}</span><span class="pts">${r.points}分</span></label>`).join('')}<div class="self-score"><strong>${earned}<span style="font-size:13px;color:var(--ink-faint)"> / ${total} 分</span></strong><span>${saved?.savedAt ? `已保存${saved.score >= total * 0.8 ? ' · 掌握不错' : ' · 可再练一次'}` : '尚未保存自评'}</span></div><button class="btn btn-warm btn-block" type="button" data-action="wps-save" data-id="${t.id}">保存本次自评</button><button class="btn btn-ghost btn-sm btn-block mt-8" style="margin-top:9px" type="button" data-action="wps-reset-check">清空勾选</button><div class="callout mt-16" style="padding:10px 12px"><span class="ci">i</span><span>正式考试只认你在 WPS 文件里保存的结果，不采集本站自评。考试时注意文件名、保存路径与每小问。</span></div></aside>
  </div>`;
}

// ───────────────────────── 资料与来源 / 数据备份 ─────────────────────────
function renderSources() {
  const ids = Object.keys(SOURCE_LINKS);
  return `<div class="page">
    <header class="page-head"><div><div class="eyebrow">SOURCES & PRIVACY</div><h1>每一个关键事实，都尽量有出处</h1><p class="sub">考试信息大多来自教育部教育考试院官网，Web 知识拓展来自 MDN，WPS 官方视频来自金山办公。本页所有网页与 PDF 均于 2027 年 1 月 1 日核查；复印件保存在本站 research/official，断网时也能阅读。</p></div><span class="pill good">官网原文 · 本地可查</span></header>
    <div class="sources-layout"><div>
      <section class="card"><div class="spread mb-16"><div><h3 class="card-title">两科对照：先看规则，再定复习重点</h3><div class="card-sub mb-0">正式考试通常 3 月、9 月举行；2027 年 3 月为 3 月 27–29 日，具体场次以准考证为准</div></div></div><div class="table-wrap" style="margin:0"><table class="official-table"><thead><tr><th>科目</th><th>版本与题型</th><th>考试环境 / 关键规则</th></tr></thead><tbody>${SYLLABUS_SCOPE.map(s => `<tr><td><strong>${esc(s.name)}</strong><br><span class="mono tiny">科目代码 ${s.code}</span></td><td><strong>${esc(s.version)}</strong><br>${esc(s.objective)}<br>${esc(s.operation)}<br><span class="tiny faint">满分 ${s.total} · ${s.minutes} 分钟 · 上机</span></td><td>${esc(s.environment)}<br>${s.subject === 'web' ? '<span class="small muted">官方考试介绍注明语言类等科目选择题未达其 50% 时不合格；两科均以当年通知与大纲为准。</span>' : '<span class="small muted">官方大纲对象清单：2027 版演示包含文本、艺术字、图形、图像、图表、音视频等；旧版样题仅作了解。</span>'}</td></tr>`).join('')}</tbody></table></div><div class="callout mt-16"><span class="ci">↓</span><span>三份官方大纲 PDF 与官方 Web 样题原件已保存：<a href="./research/official/web-syllabus-2025.pdf" target="_blank">Web 大纲（2 页）</a> · <a href="./research/official/wps-syllabus-2027.pdf" target="_blank">WPS 大纲（3 页）</a> · <a href="./research/official/public-basics-2025.pdf" target="_blank">公共基础大纲（2 页）</a> · <a href="./research/official/web-official-sample.pdf" target="_blank">Web 官方样题（9 页）</a></span></div></section>
      <section class="card mt-24"><h3 class="card-title">可信资料清单</h3><div class="card-sub mb-0">优先官方原件，其次官方厂商教程与高质量开放文档。点击标题打开原始来源。</div><div class="source-list">${ids.map(id => { const s = SOURCE_LINKS[id]; const actions = []; if (s.local) actions.push(`<a class="download-btn" href="${att(s.local)}" target="_blank">${icon('file')} 本地原件${s.pages ? ' · ' + esc(s.pages) : ''}</a>`); actions.push(`<a class="download-btn" href="${att(s.url)}" target="_blank" rel="noopener">${icon('sources')} 官网原文 ↗</a>`); if (s.pdfUrl) actions.push(`<a class="download-btn" href="${att(s.pdfUrl)}" target="_blank" rel="noopener">PDF 原件 ↗</a>`); return `<article class="source-item"><div class="s-top"><h4><a href="${att(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a></h4><span class="source-tag">${esc(s.type)}</span></div><p>${esc(s.note)}</p><div class="s-actions">${actions.join('')}</div></article>`; }).join('')}</div></section>
    </div><aside style="display:grid;gap:16px;position:sticky;top:20px">
      <section class="card"><h3 class="card-title">学法与边界，说明白</h3><ul class="boundary-list"><li><strong>版本：</strong>官网索引目前列 Web 大纲为 2025 年版、WPS 为 2027 年版、公共基础为 2025 年版；若之后改版，以最新通知为准。</li><li><strong>题目：</strong>题库 158 道与模考组卷均为本站原创，不是官方真题，也不承诺押题。官方样题仅原样存档供你自行参考。</li><li><strong>环境：</strong>代码工坊用现代浏览器演示 HTML/CSS/JS，适合理解与练习；官方大纲列的是 NetBeans 考试版和 Chrome 72+，考场操作请按题目给定文件与模板。</li><li><strong>评分：</strong>选择题自动计分；网页与 WPS 实操使用评分量规自评，受主观判断影响，不等于真实阅卷；Web 模考操作配分为教学拆分。</li><li><strong>隐私：</strong>学习记录只存在当前浏览器 localStorage。换浏览器/清理站点数据前，请先导出 JSON 备份。</li></ul></section>
      <section class="card"><h3 class="card-title">我的学习数据</h3><p class="card-sub">导出包含计划、答题、错题、考试、草稿与自评的完整进度。导入会替换当前进度。</p><div class="data-export-row"><button class="btn btn-soft btn-sm" type="button" data-action="export-data">${icon('download')} 导出 JSON 备份</button><button class="btn btn-ghost btn-sm" type="button" data-action="import-data">导入备份</button><button class="btn btn-danger-soft btn-sm" type="button" data-action="reset-data">重置全部进度</button></div><input type="file" id="importFile" accept="application/json,.json" hidden><p class="tiny faint mt-16 mb-0">当前档案：${Object.keys(state.answers).length} 道题有作答记录 · ${state.exams.length} 次模考 · ${state.completedLessons.length} 篇讲义已读</p></section>
      <section class="card" style="background:linear-gradient(145deg,#123b46,#1b636b);color:#eaf6f2;border:0"><div class="eyebrow" style="color:#9bd3d1">WHALE TEACHER</div><h3 style="color:#fffaf0;font-family:var(--serif);font-size:20px;margin-bottom:7px">卡住时，来问鲸鱼娘。</h3><p style="color:#b6d4d2;font-size:12.5px;line-height:1.9;margin:0">把课程编号、题目 ID 或代码报错贴给我；也可以说“今天只有 30 分钟，帮我删到最小任务”。这里是自习室，不是考场，主人可以随时调整节奏。</p></section>
    </aside></div>
  </div>`;
}

// ───────────────────────── 仿真模考 ─────────────────────────
function beginExam(subject) {
  const cfg = EXAM_CONFIGS[subject]; if (!cfg) return false;
  if (state.activeExam && !confirm('当前还有一场考试在进行。开始新考试会放弃原作答，确定继续吗？')) return false;
  try {
    state.activeExam = E.createExam(subject, cfg, QUESTIONS, cfg.operations, new Date());
    state.activeExam.pane = 'objective'; state.activeExam.current = 0;
    saveState(); return true;
  } catch (err) { toast(err.message || '组卷失败', 'bad'); return false; }
}
function finalizeActive(auto = false) {
  if (!state.activeExam || ui.finalizing) return;
  ui.finalizing = true;
  try {
    const result = E.finalizeExam(state, state.activeExam, QUESTIONS, new Date());
    state = result.state; saveState(); ui.examResultId = result.record.id;
    const target = `#/exam/result/${result.record.id}`;
    toast(auto ? '考试时间到，已自动交卷并保存。' : '试卷已提交，客观题已自动计分。', 'ok');
    if (location.hash === target) handleRoute(); else location.hash = target;
  } catch (err) { console.error(err); toast('交卷时遇到问题，请先导出备份并重试。', 'bad'); }
  finally { ui.finalizing = false; }
}
function handleExamRoute(route) {
  if (route.path !== 'exam') return;
  if (state.activeExam) {
    if (Date.now() >= state.activeExam.deadline) { finalizeActive(true); return; }
    const target = route.params.get('subject');
    if (route.params.get('start') === '1' && target && target !== state.activeExam.subject) {
      ui.examNotice = `当前进行中的是「${EXAM_CONFIGS[state.activeExam.subject].name}」。请先完成或交卷，再开始另一科。`;
    }
  } else if (route.params.get('start') === '1' && EXAM_CONFIGS[route.params.get('subject')]) {
    if (!beginExam(route.params.get('subject'))) return;
  }
  if (route.params.toString()) history.replaceState(null, '', '#/exam');
}
function renderExamHub() {
  const history = state.exams;
  return `<div class="page">
    <header class="page-head"><div><div class="eyebrow">MOCK EXAM ROOM</div><h1>用整卷练习，也练习不慌</h1><p class="sub">每科按官方大纲的题型与 120 分钟节奏制作仿真卷。选择题从题库随机抽取并自动判分；操作题下载原创素材或打开代码工坊完成，交卷后按量规自评。这里不是官方真题，也不会替代真正的阅卷，但足以发现时间分配与知识盲区。</p></div><span class="pill coral">120 分钟 · 两科分开</span></header>
    ${state.activeExam ? `<div class="exam-banner"><span>发现一场尚未交卷的 ${esc(EXAM_CONFIGS[state.activeExam.subject].name)} 考试，计时仍在继续。</span><a class="btn btn-warm btn-sm" href="#/exam">返回考场 ${icon('arrowRight')}</a></div>` : ''}
    <div class="exam-grid">${Object.entries(EXAM_CONFIGS).map(([subject, cfg]) => `<article class="card exam-card ${subject}"><div class="top"><span class="pill ${subject}">${subject === 'web' ? '科目 64' : '科目 67'}</span><span class="exam-code">120 MIN · 100 PTS</span></div><h3>${esc(cfg.name)}</h3><p class="desc">${subject === 'web' ? '40 道单选自动判分，随后完成个人名片、待办清单、成绩看板三道可运行实操。选择与操作分值拆分为本站教学配分，交卷后按量规自评。' : '20 道单选自动判分，随后用 WPS 完成长文档排版、成绩统计、读书节演示三道实操。素材与参考都是原创，交卷后按量规自评。'}</p><div class="exam-parts"><div class="exam-part"><strong>${cfg.objectiveMax} 分</strong>单选 ${cfg.objectiveMax === 40 ? '40' : '20'} 题 · 含公共基础 10 分</div><div class="exam-part"><strong>${cfg.operationMax} 分</strong>实操 ${cfg.operations.length} 题 · 量规自评</div></div><div class="foot"><button class="btn ${subject === 'web' ? 'btn-primary' : 'btn-warm'}" type="button" data-action="start-exam" data-subject="${subject}">${icon('play')} 开始整套仿真</button>${state.activeExam ? '' : `<span class="small faint">随机组卷 · 自动保存作答</span>`}</div><p class="exam-note">${esc(cfg.note)}</p></article>`).join('')}</div>
    <div class="section-head"><h2>历史成绩 <small>自评操作分可随时在成绩页调整；总分仅作自我监测</small></h2>${history.length ? `<span class="pill ghost">${history.length} 次记录</span>` : ''}</div>
    <section class="card">${history.length ? `<div class="history-list">${history.map(rec => `<div class="history-row"><span class="pill ${rec.subject === 'web' ? 'web' : 'wps'}">${rec.subject === 'web' ? 'Web' : 'WPS'}</span><div><strong>${esc(EXAM_CONFIGS[rec.subject].label)}</strong><div class="history-sub">${new Date(rec.submittedAt).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })} · 客观 ${rec.objective.score}/${rec.objectiveMax} · 自评 ${rec.selfScore || 0}/${rec.operationMax}</div></div><div class="history-score">${rec.total}<small> / 100</small></div><div class="history-actions"><a class="btn btn-soft btn-sm" href="#/exam/result/${rec.id}">成绩与解析</a></div></div>`).join('')}</div>` : `<div class="empty-state"><div class="emblem">${icon('exam')}</div><h3>还没有模考记录</h3><p>建议先完成前 29 天的讲义与专项练习，再开始整卷。第一次分数只是起点，不是对主人的评价。</p></div>`}</section>
    <div class="callout warm mt-24"><span class="ci">◌</span><span><strong>考试规则小提醒：</strong>两科都需完成各自科目才算通过；成绩等第 90–100 优秀、80–89 良好、60–79 及格。官方考试介绍注明二级语言类及数据库类科目选择题得分未达选择题总分 50% 时不合格；Web 复习时别把宝都押在操作题上。</span></div>
  </div>`;
}
function paletteHtml(ex, cfg) {
  return `<aside class="exam-side"><div class="card palette-card"><h4><span>选择题 · ${Object.keys(ex.answers).length} / ${ex.questionIds.length} 已答</span></h4><div class="palette">${ex.questionIds.map((id, i) => `<button type="button" class="palette-btn ${ex.answers[id] !== undefined ? 'answered' : ''} ${ex.flags.includes(id) ? 'flagged' : ''} ${(ex.pane || 'objective') === 'objective' && ex.current === i ? 'current' : ''}" data-action="exam-goto-q" data-index="${i}" aria-label="第 ${i + 1} 题${ex.answers[id] !== undefined ? '，已作答' : '，未作答'}">${i + 1}</button>`).join('')}</div><div class="palette-legend"><span><i class="legend-dot"></i>未答</span><span><i class="legend-dot done"></i>已答</span><span><i class="legend-dot flag"></i>标记</span><span><i class="legend-dot curr"></i>当前</span></div></div><div class="card palette-card"><h4><span>实操题 · 交卷后自评</span></h4><div class="palette" style="grid-template-columns:1fr">${ex.papers.map((op, i) => `<button type="button" class="palette-btn op ${ex.pane === i ? 'current' : ''}" data-action="exam-goto-op" data-index="${i}">${ex.subject === 'web' ? ['名片卡', '待办清单', '成绩看板'][i] : ['文字 · 长文档', '表格 · 成绩统计', '演示 · 读书节'][i]}　${op.points} 分</button>`).join('')}</div></div><div class="callout warm"><span class="ci">i</span><span>系统每 5 秒也会把进行中的作答自动保存到本机。可以暂时离开去查资料或打开工坊，倒计时不会暂停；刷新后回到考场可继续。</span></div><button class="btn btn-warm btn-block" type="button" data-action="exam-submit">${icon('check')} 检查并交卷</button></aside>`;
}
function renderExamOperation(ex, cfg, opIndex) {
  const op = ex.papers[opIndex]; const isWeb = ex.subject === 'web';
  const body = isWeb ? `<div class="op-label">操作题 ${opIndex + 1} / ${ex.papers.length} · 本站教学配分 ${op.points} 分 · 代码工坊动手完成</div><h2>${esc(op.title)}</h2><p class="op-prompt">${esc(op.prompt)}</p><div class="callout mt-16"><span class="ci">i</span><span>建议先点开下方按钮在代码工坊中完成并运行检查。你的草稿会自动保存在本机，返回考场时继续保持倒计时；交卷后再根据评分量规逐项自评。</span></div><div class="op-files"><a class="btn btn-warm" href="#/lab?preset=${att(op.preset)}&from=exam">${icon('code')} 打开代码工坊完成</a></div>` : `<div class="op-label">操作题 ${opIndex + 1} / ${ex.papers.length} · 本站仿真配分 ${op.points} 分 · WPS 实机操作</div><h2>${esc(op.title)}</h2><p class="op-prompt">${esc(op.prompt)}</p><h3 class="task-section-title">题目要求</h3><ul class="op-list">${op.brief.map(x => `<li>${esc(x)}</li>`).join('')}</ul><h3 class="task-section-title">下载素材（用本机 WPS 打开，另存为自己的考场作品）</h3><div class="op-files">${[op.sourceFile && { href: op.sourceFile, label: '素材 · ' + op.sourceFile.split('/').pop() }, op.dataFile && { href: op.dataFile, label: '数据源 · ' + op.dataFile.split('/').pop() }].filter(Boolean).map(f => `<a class="download-btn source" href="${att(f.href)}" download>${icon('download')} ${esc(f.label)}</a>`).join('')}</div><div class="callout warm mt-16"><span class="ci">i</span><span>考试中不显示步骤与参考文件。请尽量独立完成：先读完整题目，再分小问保存；交卷后才可对照参考答案并自评。文件不会自动上传，也不需要把作业提交到网站。</span></div>`;
  return `<div class="exam-shell"><div class="exam-topbar"><div class="exam-title-group">${subjectPill(ex.subject)}<strong>${esc(cfg.label)}</strong><span class="pill ghost">实操 ${opIndex + 1} / ${ex.papers.length}</span></div><div class="row"><span class="exam-timer" id="examTimer">02:00:00</span><button class="btn btn-warm btn-sm" type="button" data-action="exam-submit">交卷</button></div></div><div class="exam-layout"><article class="exam-op-card">${body}<div class="exam-nav"><button class="btn btn-ghost" type="button" data-action="exam-back-objective">${icon('arrowLeft')} 回到选择题</button>${opIndex < ex.papers.length - 1 ? `<button class="btn btn-soft" type="button" data-action="exam-goto-op" data-index="${opIndex + 1}">下一道实操 ${icon('arrowRight')}</button>` : `<button class="btn btn-soft" type="button" data-action="exam-goto-op" data-index="0">从第一道实操复查</button>`}</div><p class="exam-footer-note">${esc(cfg.note)}</p></article>${paletteHtml(ex, cfg)}</div></div>`;
}
function renderExamActive() {
  const ex = state.activeExam; const cfg = EXAM_CONFIGS[ex.subject];
  if (ex.pane !== undefined && ex.pane !== 'objective') {
    const opIndex = Number(ex.pane); if (ex.papers[opIndex]) return renderExamOperation(ex, cfg, opIndex);
    ex.pane = 'objective';
  }
  const current = Math.max(0, Math.min(ex.questionIds.length - 1, ex.current || 0)); ex.current = current;
  const q = QMAP[ex.questionIds[current]]; const mod = MODULES[q.module]; const selected = ex.answers[q.id]; const flagged = ex.flags.includes(q.id); const answeredCount = Object.keys(ex.answers).length;
  return `<div class="exam-shell"><div class="exam-topbar"><div class="exam-title-group"><a class="back-link" style="margin:0" href="#/home" title="离开后计时继续">${icon('arrowLeft')} 暂时离开</a>${subjectPill(ex.subject)}<strong>${esc(cfg.label)}</strong></div><div class="row"><span class="exam-timer" id="examTimer">02:00:00</span><button class="btn btn-warm btn-sm" type="button" data-action="exam-submit">交卷</button></div></div><div class="exam-layout"><div><article class="exam-question"><div class="question-meta"><div class="row"><span class="pill ${q.subject === 'web' ? 'web' : q.subject === 'wps' ? 'wps' : 'common'}">${esc(mod.name)}</span><span class="pill ghost">单项选择题 · 1 分</span></div><span class="question-index">第 ${current + 1} / ${ex.questionIds.length} 题 · 已答 ${answeredCount}</span></div><div class="question-stem">${esc(q.stem)}</div><div class="option-list" role="group" aria-label="选项">${q.options.map((text, i) => `<button type="button" class="option-btn ${selected === i ? 'selected' : ''}" data-action="exam-choose" data-option="${i}" aria-pressed="${selected === i}"><span class="option-letter">${OPTION_LETTERS[i]}</span><span>${esc(text)}</span></button>`).join('')}</div><div class="exam-nav"><div class="row"><button class="btn btn-ghost" type="button" data-action="exam-prev" ${current === 0 ? 'disabled' : ''}>${icon('arrowLeft')} 上一题</button><button class="btn btn-ghost btn-sm" type="button" data-action="exam-flag" data-id="${q.id}">${flagged ? '★ 已标记' : '☆ 标记待查'}</button></div><button class="btn btn-primary" type="button" data-action="exam-next" ${current === ex.questionIds.length - 1 ? 'disabled' : ''}>下一题 ${icon('arrowRight')}</button></div></article><p class="exam-footer-note">作答会自动保存。先完成所有选择题，再查看右侧实操题；整场倒计时不会因切换题目暂停。</p></div>${paletteHtml(ex, cfg)}</div></div>`;
}
function examTimerTick() {
  const el = document.getElementById('examTimer'); const ex = state.activeExam; if (!el || !ex) return;
  const remaining = ex.deadline - Date.now(); el.textContent = E.formatClock(remaining);
  el.classList.toggle('warn', remaining <= 10 * 60 * 1000);
  if (remaining <= 0) finalizeActive(true);
}
function startExamTimer() {
  if (ui.timerHandle) clearInterval(ui.timerHandle);
  ui.timerHandle = setInterval(examTimerTick, 1000); examTimerTick();
}
function renderExamResult(id) {
  const rec = state.exams.find(e => e.id === id);
  if (!rec) return `<div class="page"><div class="empty-state"><div class="emblem">?</div><h3>没有找到这次模考记录</h3><p>记录可能来自其他浏览器档案，或还未提交。</p><a class="btn btn-primary" href="#/exam">回到模考中心</a></div></div>`;
  const cfg = EXAM_CONFIGS[rec.subject]; const isWeb = rec.subject === 'web'; const totalPct = Math.round(rec.total || 0);
  const ringColor = totalPct >= 80 ? '#1c8068' : totalPct >= 60 ? '#176d73' : '#c8794e';
  const wrongIds = rec.questionIds.filter(qid => rec.answers[qid] !== QMAP[qid].answer);
  const self = rec.self || {};
  return `<div class="page"><div class="result-shell ${isWeb ? '' : 'wpsresult'}">
    <div class="breadcrumb"><a href="#/exam">模考中心</a><span>/</span><span>成绩报告</span></div>
    <section class="result-head"><div class="score-ring" style="--pct:${totalPct};--ring:${ringColor}"><div><strong>${rec.total}</strong><span>自评总分 / 100</span></div></div><div><div class="eyebrow ${isWeb ? '' : 'coral'}">EXAM REPORT · ${new Date(rec.submittedAt).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</div><h1>${totalPct >= 60 ? '这一段航程，通过了。' : '分数只是一张地图，不是判决书。'}</h1><p class="sub">${esc(cfg.label)} · ${esc(cfg.name)}。客观题由本地系统自动判分；实操分来自你的逐项自评，可随时在下方调整。</p><div class="result-part-grid"><div class="result-part"><strong>${rec.objective.score}<small style="font-size:12px;font-weight:400"> / ${rec.objectiveMax}</small></strong><span>客观题自动得分</span></div><div class="result-part"><strong>${rec.selfScore}<small style="font-size:12px;font-weight:400"> / ${rec.operationMax}</small></strong><span>实操自评得分</span></div><div class="result-part"><strong>${rec.objective.total - rec.objective.correctCount}<small style="font-size:12px;font-weight:400"> 题</small></strong><span>客观错题 · 已入错题本</span></div></div></div></section>
    ${!isWeb && rec.objective.commonTotal && rec.objective.commonCorrect < Math.ceil(rec.objective.commonTotal / 2) ? `<div class="callout coral mt-16"><span class="ci">!</span><span>公共基础部分答对 ${rec.objective.commonCorrect}/${rec.objective.commonTotal}。官方大纲规定公共基础并入各科单选共 10 分，建议回看公共基础四讲。</span></div>` : ''}
    <section class="result-section"><h2>实操题自评 <small class="small faint" style="font-weight:400">· 独立完成后诚实勾选，得分实时汇总</small></h2><p class="small muted">这些项目的价值在于对照标准看到差距。请只勾选确实达到的项目；如果某项还不稳，不勾选并回去再练一次，比给自己“放水”更有用。</p>${rec.papers.map((opItem, oi) => { const op = isWeb ? opItem : WPS_TASK_MAP[opItem.id] || opItem; const taskKey = isWeb ? op.id : op.id; const ref = state.completedWps?.[op.id]; const actions = []; if (isWeb) actions.push(`<a class="btn btn-soft btn-sm" href="#/lab?preset=${att(op.preset)}">${icon('code')} 回到工坊修改</a>`); else { const files = [op.referenceFile, op.dataFile, ...(op.extraFiles || []).map(x => x.path)].filter(Boolean); if (op.referenceFile) actions.push(`<a class="btn btn-soft btn-sm" href="${att(op.referenceFile)}" download target="_blank">${icon('download')} 下载参考对照</a>`); actions.push(`<a class="btn btn-ghost btn-sm" href="#/wps?task=${op.id}">${icon('book')} 查看步骤讲义</a>`); } return `<div class="rubric-group"><h3><span>${oi + 1}. ${esc(op.title)}</span><span class="pill ${isWeb ? 'web' : 'wps'}">满分 ${opItem.points} 分</span></h3><div class="row mb-16">${actions.join('')}</div>${op.rubric.map((r, ri) => { const key = `${taskKey}:${ri}`; const checked = !!self[key]; return `<label class="rubric-item ${checked ? 'checked' : ''}"><input type="checkbox" data-action="exam-self-check" data-exam="${rec.id}" data-key="${att(key)}" data-points="${r.points}" ${checked ? 'checked' : ''}><span>${esc(r.label)}</span><span class="points">${r.points} 分</span></label>`; }).join('')}</div>`; }).join('')}<div class="row mt-16"><button class="btn btn-primary" type="button" data-action="exam-result-back">返回模考中心</button></div></section>
    <section class="result-section"><h2>客观题逐题解析 <small class="small faint" style="font-weight:400">· 点击题目展开</small></h2><div class="result-review">${rec.questionIds.map((qid, i) => { const q = QMAP[qid]; const user = rec.answers[qid]; const ok = user === q.answer; return `<details class="review-q"><summary><span class="qstate ${ok ? 'ok' : 'no'}">${ok ? '✓' : '×'}</span><span class="qstem">${i + 1}. ${esc(q.stem.length > 120 ? q.stem.slice(0, 120) + '…' : q.stem)}</span></summary><div class="qbody"><div><strong>你的选择：</strong>${user === undefined ? '未作答' : OPTION_LETTERS[user] + '．' + esc(q.options[user])}　<strong>正确答案：</strong>${OPTION_LETTERS[q.answer]}．${esc(q.options[q.answer])}</div><div style="margin-top:7px"><strong>解析：</strong>${esc(q.explanation)}</div></div></details>`; }).join('')}</div></section>
    <section class="card mt-24" style="text-align:center"><h3 class="card-title">下一步，不是立刻再做一套</h3><p class="small muted" style="max-width:620px;margin:0 auto 14px">先处理这份卷子暴露的 ${wrongIds.length} 道客观错题，再回对应讲义重读那一个知识点。${isWeb ? 'Web 操作题请在工坊重新运行、检查交互与边界。' : 'WPS 实操可回到实操舱对照步骤与参考文件再练一次。'}</p><div class="row" style="justify-content:center"><button class="btn btn-warm" type="button" data-action="exam-retry-wrong" data-record="${rec.id}" ${wrongIds.length ? '' : 'disabled'}>只重练本次客观错题（${wrongIds.length}）</button><a class="btn btn-ghost" href="#/review">打开复习计划</a></div></section>
    <p class="teacher-note">成绩里最值得带走的不是数字，而是三条具体发现。想一起复盘？把<strong>这份成绩页</strong>里你最没把握的两道题发给鲸鱼娘。</p>
  </div></div>`;
}

// ───────────────────────── 代码工坊 / 编译运行 ─────────────────────────
function makeWorkshop(presetId) {
  const p = PRESETMAP[presetId] || WORKSHOP_PRESETS[0];
  return { presetId: p.id, code: { html: p.html, css: p.css, js: p.js }, activeTab: 'html', logs: [], runId: 0 };
}
function ensureWorkshop() {
  if (ui.workshop && PRESETMAP[ui.workshop.presetId]) return ui.workshop;
  const saved = state.workshop;
  if (saved && PRESETMAP[saved.presetId] && saved.code) ui.workshop = { ...makeWorkshop(saved.presetId), ...saved, code: { ...makeWorkshop(saved.presetId).code, ...saved.code }, logs: [], runId: 0 };
  else ui.workshop = makeWorkshop('whale-card');
  return ui.workshop;
}
function persistWorkshop() {
  if (!ui.workshop) return;
  state.workshop = { presetId: ui.workshop.presetId, code: { ...ui.workshop.code }, activeTab: ui.workshop.activeTab };
  saveState();
}
function cleanupLab() {
  if (ui.labWorker) { try { ui.labWorker.terminate(); } catch (err) {} ui.labWorker = null; }
  if (ui.labTimer) { clearTimeout(ui.labTimer); ui.labTimer = null; }
  if (saveWorkshopTimer) { clearTimeout(saveWorkshopTimer); saveWorkshopTimer = null; if (ui.labMode === 'workshop' && ui.workshop && ui.route?.path === 'lab') persistWorkshop(); }
  if (saveLabTimer) { clearTimeout(saveLabTimer); saveLabTimer = null; }
}
function initLabFromRoute(route) {
  const presetId = route.params.get('preset'); const taskId = route.params.get('task');
  if (presetId && PRESETMAP[presetId]) {
    ui.labMode = 'workshop';
    const saved = state.workshop;
    if (ui.workshop?.presetId === presetId && ui.workshop.code) return;
    if (saved && saved.presetId === presetId && saved.code) ui.workshop = { ...makeWorkshop(presetId), code: { ...makeWorkshop(presetId).code, ...saved.code }, activeTab: saved.activeTab || 'html', logs: [], runId: 0 };
    else { ui.workshop = makeWorkshop(presetId); persistWorkshop(); }
  } else if (taskId && LABMAP[taskId]) {
    ui.labMode = 'challenges'; ui.labTaskId = taskId; ui.labResult = null; ui.showHint = false; ui.showSolution = false;
  } else if (!ui.workshop) {
    ensureWorkshop();
  }
}
function renderLab() {
  const fromExam = ui.route?.params.get('from') === 'exam' && state.activeExam;
  const active = ui.labMode === 'workshop' ? 'workshop' : 'challenges';
  return `<div class="page">
    <header class="page-head"><div><div class="eyebrow">CODE WORKSHOP</div><h1>写一行，跑一行，看见它真的发生</h1><p class="sub">“编译”在 Web 里是两步：${active === 'workshop' ? '浏览器实时解析 HTML / CSS，并由 JavaScript 引擎解释执行脚本。左侧改代码，右侧看页面、读控制台；用户脚本隔离在 sandbox iframe 里运行。' : 'JavaScript 在隔离的 Web Worker 中解释执行；下方测试函数返回值、参数与边界。不是把 JS 编译成 exe，而是真实的运行与自动测试。'}</p></div><div class="lab-mode-tabs" role="tablist"><button class="lab-mode-tab ${active === 'workshop' ? 'active' : ''}" type="button" data-action="lab-mode" data-mode="workshop">${icon('code')} 网页实时工坊</button><button class="lab-mode-tab ${active === 'challenges' ? 'active' : ''}" type="button" data-action="lab-mode" data-mode="challenges">JS 闯关 · ${Object.keys(state.completedLabs).length}/${LABS.length}</button></div></header>
    ${fromExam ? `<div class="prev-banner"><span><strong>考试进行中：</strong>工坊练习不会暂停倒计时。完成后记得回到考场继续作答；考试结束前不显示参考答案。</span><a class="btn btn-warm btn-sm" href="#/exam">返回考场 ${icon('arrowRight')}</a></div>` : ''}
    ${active === 'workshop' ? renderWorkshop() : renderChallenges(fromExam)}
  </div>`;
}
function renderWorkshop() {
  const w = ensureWorkshop(); const p = PRESETMAP[w.presetId];
  const tab = w.activeTab || 'html'; const labels = { html: 'index.html', css: 'style.css', js: 'app.js' };
  return `<div class="workshop-presets">${WORKSHOP_PRESETS.map(x => `<button type="button" class="preset-btn ${x.id === w.presetId ? 'active' : ''}" data-action="lab-preset" data-preset="${x.id}"><span class="preset-icon">${x.icon}</span><span><strong>${esc(x.name)}</strong><small>${esc(x.level)}</small></span></button>`).join('')}</div>
    <p class="workshop-desc"><span><strong>${esc(p.name)}：</strong>${esc(p.description)}</span><span class="pill gold">挑战：${esc(p.challenge)}</span></p>
    <div class="lab-workspace">
      <div class="editor-panel"><div class="editor-tabs">${['html', 'css', 'js'].map(t => `<button type="button" class="editor-tab ${tab === t ? 'active' : ''}" data-action="lab-tab" data-tab="${t}">${labels[t]}</button>`).join('')}<span class="hint-keys">Ctrl / ⌘ + Enter 运行</span></div><textarea class="code-editor" id="workshopEditor" data-lab-field="${tab}" spellcheck="false" autocomplete="off" autocapitalize="off" wrap="off" aria-label="${labels[tab]} 编辑器">${esc(w.code[tab])}</textarea></div>
      <div class="preview-panel"><div class="preview-head"><span class="preview-title"><i></i>LIVE PREVIEW</span><div class="preview-actions"><button class="btn btn-ghost btn-sm" type="button" data-action="lab-reset-preset">恢复模板</button><button class="btn btn-primary btn-sm" type="button" data-action="lab-run">${icon('play')} 运行预览</button></div></div><iframe id="livePreview" class="preview-frame" title="实时预览（隔离沙箱）" sandbox="allow-scripts allow-modals"></iframe><div class="console-box"><div class="console-title"><span>CONSOLE · 脚本输出与错误</span><button type="button" data-action="lab-clear-console">清空</button></div><div class="console-lines" id="consoleLines"></div></div></div>
    </div>
    <div class="callout mt-16"><span class="ci">i</span><span><strong>试着改善它：</strong>${esc(p.challenge)}　代码草稿会自动存在本机；运行只影响右侧沙箱预览，不会修改本站或其他文件。若页面长时间无响应，点“恢复模板”或刷新页面即可。</span></div>`;
}
function previewDocument(w, runId) {
  const safeJs = w.code.js.replace(/<\/script/gi, '<\\/script');
  const hook = `<script>(function(){const rid=${JSON.stringify(runId)};const send=(level,args)=>{let text;try{text=args.map(a=>{if(typeof a==='string')return a;try{return JSON.stringify(a);}catch(e){return String(a);}}).join(' ');}catch(e){text=String(args);}parent.postMessage({source:'xy-preview',runId:rid,level:level,text:text},'*');};['log','info','warn','error'].forEach(function(level){const orig=console[level];console[level]=function(){send(level==='info'?'log':level,Array.prototype.slice.call(arguments));try{orig.apply(console,arguments);}catch(e){}};});window.addEventListener('error',function(e){send('error',['运行错误：'+(e.message||'脚本异常')+(e.lineno?'（第 '+e.lineno+' 行）':'')]);});window.addEventListener('unhandledrejection',function(e){send('error',['未处理的 Promise 错误：'+String(e.reason)]);});parent.postMessage({source:'xy-preview',runId:rid,level:'sys',text:'预览已运行'});})();<\/script>`;
  return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><style>${w.code.css}</style>${hook}</head><body>${w.code.html}<script>${safeJs}<\/script></body></html>`;
}
function renderWorkshopConsole() {
  const box = document.getElementById('consoleLines'); if (!box || !ui.workshop) return;
  box.innerHTML = (ui.workshop.logs || []).map(l => `<div class="console-line ${l.level === 'error' ? 'error' : l.level === 'warn' ? 'warn' : l.level === 'sys' ? 'sys' : ''}">${esc(l.text)}</div>`).join('');
}
function runWorkshop(clearLogs = true) {
  if (!ui.workshop || ui.route?.path !== 'lab' || ui.labMode !== 'workshop') return;
  const w = ui.workshop;
  if (clearLogs) w.logs = [];
  try { new Function(w.code.js); }
  catch (err) {
    w.logs.push({ level: 'error', text: `JavaScript 语法错误：${err.message}` }); renderWorkshopConsole();
    const fr = document.getElementById('livePreview'); if (fr) fr.srcdoc = '<!doctype html><meta charset="utf-8"><style>body{font-family:sans-serif;color:#8c4c36;padding:24px;background:#fffaf2}</style><p>脚本存在语法错误，预览尚未运行。请查看下方控制台。</p>';
    return;
  }
  w.runId += 1; w.logs.push({ level: 'sys', text: '正在沙箱中加载 HTML / CSS / JavaScript…' });
  persistWorkshop(); renderWorkshopConsole();
  const frame = document.getElementById('livePreview'); if (frame) frame.srcdoc = previewDocument(w, w.runId);
}
window.addEventListener('message', event => {
  const data = event.data;
  if (!data || data.source !== 'xy-preview' || !ui.workshop || data.runId !== ui.workshop.runId) return;
  const frame = document.getElementById('livePreview'); if (!frame || event.source !== frame.contentWindow) return;
  ui.workshop.logs.push({ level: data.level || 'log', text: String(data.text ?? '') });
  if (ui.workshop.logs.length > 80) ui.workshop.logs.splice(0, ui.workshop.logs.length - 80);
  renderWorkshopConsole();
});
function renderChallenges(fromExam) {
  const task = LABMAP[ui.labTaskId] || LABS[0]; ui.labTaskId = task.id;
  const code = state.labsDraft[task.id] ?? task.starter;
  const passed = state.completedLabs[task.id]?.passedAt;
  let resultHtml = '';
  if (ui.labResult) {
    const r = ui.labResult;
    if (r.pending) resultHtml = `<div class="test-results"><h3>${icon('clock')} 正在运行测试…</h3><p class="small muted mb-0">在隔离 Worker 中执行，超过 4 秒会自动终止并提示，防止死循环拖住页面。</p></div>`;
    else if (!r.ok) resultHtml = `<div class="test-results"><h3><span class="pill bad">没有通过</span> 代码尚未成功运行</h3><p class="small text-bad" style="margin:8px 0 0;white-space:pre-wrap">${esc(r.error)}</p><p class="small faint mt-16 mb-0">先检查函数名拼写、花括号、括号、引号是否成对；再点运行。错误位置可能指向函数定义而非真正出错处。</p></div>`;
    else {
      const count = r.results.filter(x => x.pass).length; const all = count === r.results.length && r.results.length > 0;
      resultHtml = `<div class="test-results"><h3><span class="pill ${all ? 'good' : 'coral'}">${count} / ${r.results.length} 通过</span> ${all ? '漂亮，尾鳍给你鼓掌。' : '差一点，看看哪组输入没对上。'}</h3>${r.results.map((x, i) => `<div class="test-row"><span class="test-mark ${x.pass ? 'pass' : 'fail'}">${x.pass ? '✓' : '×'}</span><div><div><strong>用例 ${i + 1}</strong>　输入：${esc(JSON.stringify(task.tests[i].args))}${x.pass ? '　返回值正确' : `　<span class="actual">${esc(x.error || '返回值不一致')}</span>`}</div>${x.pass ? '' : `<div class="actual">实际返回：<strong>${esc(x.actual === undefined ? 'undefined' : JSON.stringify(x.actual))}</strong></div>`}</div><div class="expected">期望：${esc(JSON.stringify(x.expected))}</div></div>`).join('')}${all ? `<div class="callout mt-16"><span class="ci">✓</span><span>所有测试通过！可以点“查看参考写法”对照思路，或者回到模板自己再扩写一点功能。题目通过记录已保存。</span></div>` : ''}</div>`;
    }
  }
  return `<div class="lab-challenge-layout"><aside class="task-rail" aria-label="JavaScript 练习列表">${LABS.map((t, i) => `<button class="rail-item ${t.id === task.id ? 'active' : ''} ${state.completedLabs[t.id]?.passedAt ? 'passed' : ''}" type="button" data-action="lab-task" data-id="${t.id}"><span class="rail-num">${state.completedLabs[t.id]?.passedAt ? '✓' : String(i + 1).padStart(2, '0')}</span><span><span class="rail-name">${esc(t.title)}</span><span class="rail-level">${esc(t.topic)} · ${esc(t.difficulty)}</span></span></button>`).join('')}</aside><div class="challenge-main">
    <section class="card challenge-brief"><div class="eyebrow">FUNCTION CHALLENGE · ${esc(task.difficulty).toUpperCase()}</div><h2>${esc(task.title)}</h2><p class="prompt">${esc(task.prompt)}</p><span class="signature-pill">${esc(task.signature)}</span>${passed ? ' <span class="pill good" style="margin-left:8px">已通过</span>' : ''}</section>
    <div class="editor-panel challenge-editor"><div class="challenge-editor-btns"><button class="btn btn-warm" type="button" data-action="lab-run-tests">${icon('play')} 运行测试</button><button class="btn btn-ghost" type="button" data-action="lab-reset">重置代码</button><button class="btn btn-ghost" type="button" data-action="lab-toggle-hint">${ui.showHint ? '收起提示' : '给我一点提示'}</button><button class="btn btn-ghost" type="button" data-action="lab-toggle-solution">${ui.showSolution ? '收起参考' : '查看参考写法'}</button></div><textarea id="challengeEditor" class="code-editor challenge-code" data-challenge-code spellcheck="false" autocomplete="off" autocapitalize="off" wrap="off" aria-label="JavaScript 函数编辑器">${esc(code)}</textarea></div>
    ${ui.showHint ? `<div class="hints-box"><h4>鲸鱼娘的小纸条</h4><ul>${task.hints.map(h => `<li>${esc(h)}</li>`).join('')}</ul></div>` : ''}
    ${ui.showSolution ? `<div class="solution-box">${esc(task.solution)}</div>` : ''}
    <section class="card flat" style="padding:0;overflow:hidden">${resultHtml || `<div class="test-results"><h3>${icon('targetArrow')} 等待运行</h3><p class="small muted mb-0" style="margin-top:6px">点击“运行测试”，系统会把你的函数放进隔离 Worker，用 ${task.tests.length} 组输入比对返回值。测试全过只说明当前用例通过，别忘了思考边界情况。</p></div>`}</section>
  </div></div>`;
}
function runLabTests() {
  const task = LABMAP[ui.labTaskId]; if (!task) return;
  if (ui.labWorker) { try { ui.labWorker.terminate(); } catch (err) {} ui.labWorker = null; }
  if (ui.labTimer) { clearTimeout(ui.labTimer); ui.labTimer = null; }
  const code = state.labsDraft[task.id] ?? task.starter;
  ui.labResult = { pending: true }; ui.showHint = ui.showHint; render();
  window.scrollTo(0, document.body.scrollHeight);
  const name = task.signature.split('(')[0];
  const source = [
    `const __tests = ${JSON.stringify(task.tests)};`,
    `const __name = ${JSON.stringify(name)};`,
    'try {', code, ';',
    `if (typeof eval(__name) !== "function") throw new Error("请定义名为 " + __name + " 的函数");`,
    'const __fn = eval(__name); const __results = [];',
    'for (let i = 0; i < __tests.length; i++) { const t = __tests[i]; try { const actual = __fn.apply(null, t.args); let pass = false; try { pass = JSON.stringify(actual) === JSON.stringify(t.expected); } catch (e) {} __results.push({ pass: pass, actual: actual, expected: t.expected, error: pass ? null : (actual === undefined ? "函数没有返回结果（undefined）" : "返回值与期望不一致") }); } catch (err) { __results.push({ pass: false, actual: undefined, expected: t.expected, error: String(err && err.message || err) }); } }',
    'self.postMessage({ ok: true, results: __results });',
    '} catch (err) { self.postMessage({ ok: false, error: String(err && err.message || err), results: [] }); }'
  ].join('\n');
  try {
    const blob = new Blob([source], { type: 'text/javascript' }); const url = URL.createObjectURL(blob);
    const worker = new Worker(url); ui.labWorker = worker;
    worker.onmessage = event => {
      if (ui.labWorker !== worker) return;
      if (ui.labTimer) { clearTimeout(ui.labTimer); ui.labTimer = null; }
      ui.labResult = event.data; ui.labWorker = null; try { worker.terminate(); } catch (err) {} URL.revokeObjectURL(url);
      if (event.data.ok && event.data.results.length > 0 && event.data.results.every(r => r.pass)) {
        state.completedLabs[task.id] = { passedAt: Date.now(), tests: event.data.results.length }; saveState();
      }
      rerender(false); window.scrollTo(0, Math.max(0, document.body.scrollHeight - window.innerHeight + 40));
    };
    worker.onerror = event => {
      if (ui.labWorker !== worker) return;
      if (ui.labTimer) { clearTimeout(ui.labTimer); ui.labTimer = null; }
      ui.labWorker = null; URL.revokeObjectURL(url); try { worker.terminate(); } catch (err) {}
      ui.labResult = { ok: false, error: event.message || 'Worker 执行异常，请检查代码是否有语法错误。', results: [] }; rerender(false);
    };
    ui.labTimer = setTimeout(() => {
      if (ui.labWorker !== worker) return;
      try { worker.terminate(); } catch (err) {} ui.labWorker = null; URL.revokeObjectURL(url);
      ui.labResult = { ok: false, error: '运行超过 4 秒已终止。请检查循环条件是否能结束，避免死循环。', results: [] }; rerender(false);
    }, 4000);
  } catch (err) {
    ui.labResult = { ok: false, error: `当前浏览器未能启动隔离运行环境：${err.message}`, results: [] }; rerender(false);
  }
}

// ───────────────────────── 路由与交互动作 ─────────────────────────
function choosePractice(index) {
  const s = ui.practice; if (!s || s.revealed || s.index >= s.ids.length) return;
  const q = QMAP[s.ids[s.index]]; if (!q || index < 0 || index >= q.options.length) return;
  const correct = index === q.answer;
  state = E.applyAnswer(state, q, correct, new Date(), 'practice'); saveState();
  s.revealed = true; s.selected = index;
  if (correct) s.correct += 1; else { s.wrong += 1; s.wrongIds.push(q.id); }
  rerender(true);
}
function nextPractice() {
  const s = ui.practice; if (!s || !s.revealed) return;
  if (s.index >= s.ids.length - 1) { s.index = s.ids.length; recordPracticeSummary(); rerender(false); }
  else { s.index += 1; s.revealed = false; s.selected = null; rerender(false); }
  window.scrollTo(0, 0);
}
function chooseExam(option) {
  const ex = state.activeExam; if (!ex || ex.pane !== 'objective') return;
  const q = QMAP[ex.questionIds[ex.current]]; if (!q || option < 0 || option >= q.options.length) return;
  ex.answers[q.id] = option; saveState(); rerender(true);
}
function navigateToBankPractice(ids, title, mode = 'practice') {
  if (!startPractice({ ids, title, mode })) { toast('这个口袋里还没有题目。'); return; }
  if (location.hash === '#/bank') { ui.route = getRoute(); render(); window.scrollTo(0, 0); }
  else location.hash = '#/bank';
}
function downloadData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob); const a = document.createElement('a');
  a.href = url; a.download = `星渊自习室_学习进度_${E.localDateKey()}.json`; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500); toast('进度备份已导出，请妥善保存。', 'ok');
}
const clickActions = {
  'close-mobile-nav'() { ui.mobileNav = false; document.body.classList.remove('nav-open'); document.querySelector('.sidebar')?.classList.remove('open'); document.querySelector('.nav-backdrop')?.classList.remove('open'); document.querySelector('.mobile-menu-btn')?.setAttribute('aria-expanded', 'false'); document.querySelector('.mobile-menu-btn')?.setAttribute('aria-label', '打开全部导航'); },
  'toggle-mobile-nav'() { ui.mobileNav = !ui.mobileNav; document.body.classList.toggle('nav-open', ui.mobileNav); document.querySelector('.sidebar')?.classList.toggle('open', ui.mobileNav); document.querySelector('.nav-backdrop')?.classList.toggle('open', ui.mobileNav); document.querySelector('.mobile-menu-btn')?.setAttribute('aria-expanded', String(ui.mobileNav)); document.querySelector('.mobile-menu-btn')?.setAttribute('aria-label', ui.mobileNav ? '关闭全部导航' : '打开全部导航'); },
  'toggle-task'(el) {
    const id = el.dataset.id; const set = new Set(state.completedTasks);
    if (set.has(id)) set.delete(id); else { set.add(id); toast('已记下这一项，主人今天又前进了一小步。', 'ok'); }
    state.completedTasks = [...set]; saveState(); rerender(true);
  },
  'select-plan-day'(el) { ui.planDay = Number(el.dataset.day); rerender(true); },
  'lecture-filter'(el) { ui.lectureFilter = el.dataset.filter; rerender(false); },
  'toggle-lecture'(el) {
    const id = el.dataset.id; const set = new Set(state.completedLessons);
    if (set.has(id)) set.delete(id); else { set.add(id); toast('讲义已标记为读完。去练一组题吧。', 'ok'); }
    state.completedLessons = [...set]; saveState(); rerender(true);
  },
  async 'copy-code'(el) {
    const text = el.closest('.code-block')?.querySelector('pre')?.textContent || '';
    try { await navigator.clipboard.writeText(text); el.textContent = '已复制'; setTimeout(() => { el.textContent = '复制'; }, 1500); }
    catch (err) { toast('浏览器没有开放剪贴板权限，请手动选择代码复制。'); }
  },
  'bank-start'() {
    const d = ui.bankDraft; const count = d.count === 'all' ? 'all' : Number(d.count);
    if (startPractice({ subject: d.subject, module: d.module, count, title: `${subjectLabel(d.subject)} · ${d.module === 'all' ? '混合练习' : MODULES[d.module]?.name || '专项'} · ${d.count === 'all' ? '全部' : count + ' 题'}` })) {
      history.replaceState(null, '', '#/bank'); ui.route = getRoute(); render(); window.scrollTo(0, 0);
    }
  },
  'bank-start-wrong'() {
    const ids = Object.entries(state.answers).filter(([id, a]) => a.inWrong && QMAP[id]).sort((a, b) => b[1].lastAt - a[1].lastAt).map(([id]) => id);
    navigateToBankPractice(ids, '错题本专项重练');
  },
  'practice-choose'(el) { choosePractice(Number(el.dataset.index)); },
  'practice-next'() { nextPractice(); },
  'practice-restart'() {
    const s = ui.practice; if (!s) return;
    if (s.origin) startPractice({ ...s.origin, title: s.title }); else startPractice({ questions: E.shuffle(s.ids.map(id => QMAP[id])), title: s.title, mode: s.mode });
    rerender(false);
  },
  'exit-practice'() {
    ui.practice = null;
    if (location.hash === '#/bank') { ui.route = getRoute(); render(); } else location.hash = '#/bank';
    window.scrollTo(0, 0);
  },
  'practice-again-wrong'() { const s = ui.practice; if (!s?.wrongIds.length) return; startPractice({ ids: [...s.wrongIds], title: '本次错题再练', mode: 'practice' }); rerender(false); window.scrollTo(0, 0); },
  'star-question'(el) { state = E.toggleStar(state, el.dataset.id); saveState(); rerender(true); },
  'review-tab'(el) { ui.reviewTab = el.dataset.tab; rerender(true); },
  'review-due'() {
    const due = E.dueQuestions(QUESTIONS, state, new Date()); if (!due.length) return;
    navigateToBankPractice(due.map(q => q.id), '到期记忆复习', 'review');
  },
  'review-wrong'() { const ids = Object.entries(state.answers).filter(([id, a]) => a.inWrong && QMAP[id]).sort((a, b) => b[1].lastAt - a[1].lastAt).map(([id]) => id); navigateToBankPractice(ids, '错题本重练'); },
  'review-starred'() { const ids = Object.entries(state.answers).filter(([id, a]) => a.starred && QMAP[id]).map(([id]) => id); navigateToBankPractice(ids, '收藏夹重练'); },
  'review-one'(el) { navigateToBankPractice([el.dataset.id], '单题回看'); },
  'remove-wrong'(el) { state = E.removeFromWrongBook(state, el.dataset.id); saveState(); toast('已移出错题本，仍会按记忆计划复习。', 'ok'); rerender(true); },
  'start-exam'(el) {
    const subject = el.dataset.subject; if (!beginExam(subject)) return;
    ui.examNotice = null; history.replaceState(null, '', '#/exam'); ui.route = getRoute(); render(); window.scrollTo(0, 0);
  },
  'exam-choose'(el) { chooseExam(Number(el.dataset.option)); },
  'exam-prev'() { const ex = state.activeExam; if (ex && ex.current > 0) { ex.current -= 1; saveState(); rerender(false); window.scrollTo(0, 0); } },
  'exam-next'() { const ex = state.activeExam; if (ex && ex.current < ex.questionIds.length - 1) { ex.current += 1; saveState(); rerender(false); window.scrollTo(0, 0); } },
  'exam-goto-q'(el) { const ex = state.activeExam; if (!ex) return; ex.pane = 'objective'; ex.current = Number(el.dataset.index); saveState(); rerender(false); window.scrollTo(0, 0); },
  'exam-goto-op'(el) { const ex = state.activeExam; if (!ex) return; ex.pane = Number(el.dataset.index); saveState(); rerender(false); window.scrollTo(0, 0); },
  'exam-back-objective'() { const ex = state.activeExam; if (!ex) return; ex.pane = 'objective'; saveState(); rerender(false); },
  'exam-flag'(el) { const ex = state.activeExam; if (!ex) return; const id = el.dataset.id; const i = ex.flags.indexOf(id); if (i >= 0) ex.flags.splice(i, 1); else ex.flags.push(id); saveState(); rerender(true); },
  'exam-submit'() {
    const ex = state.activeExam; if (!ex) return;
    const unanswered = ex.questionIds.filter(id => ex.answers[id] === undefined).length;
    const msg = unanswered ? `还有 ${unanswered} 道选择题未作答，确定现在交卷吗？交卷后客观题立即计分，实操题再按量规自评。` : '确定交卷吗？交卷后客观题立即计分，实操题再按量规自评。';
    if (confirm(msg)) finalizeActive(false);
  },
  'exam-result-back'() { location.hash = '#/exam'; },
  'exam-retry-wrong'(el) {
    const rec = state.exams.find(e => e.id === el.dataset.record); if (!rec) return;
    const ids = rec.questionIds.filter(id => rec.answers[id] !== QMAP[id].answer);
    navigateToBankPractice(ids, '模考客观错题重练');
  },
  'wps-filter'(el) { ui.wpsFilter = el.dataset.filter; rerender(true); },
  'wps-save'(el) {
    const t = WPS_TASK_MAP[el.dataset.id]; if (!t) return; const draft = ensureWpsDraft(t);
    const score = t.rubric.reduce((sum, r, i) => sum + (draft.checks[i] ? r.points : 0), 0);
    state.completedWps[t.id] = { checks: [...draft.checks], savedAt: Date.now(), score }; saveState(); toast(`自评已保存：${score} / ${t.rubric.reduce((s, r) => s + r.points, 0)} 分。`, 'ok'); rerender(true);
  },
  'wps-reset-check'() { if (ui.wpsDraft) { ui.wpsDraft.checks = ui.wpsDraft.checks.map(() => false); rerender(true); } },
  'lab-mode'(el) {
    cleanupLab(); ui.labMode = el.dataset.mode; ui.labResult = null; ui.showHint = false; ui.showSolution = false;
    if (ui.labMode === 'workshop') ensureWorkshop();
    history.replaceState(null, '', '#/lab'); ui.route = getRoute(); render(); window.scrollTo(0, 0);
  },
  'lab-preset'(el) {
    const id = el.dataset.preset; if (!PRESETMAP[id]) return; if (ui.workshop?.presetId === id) return;
    if (ui.workshop) { const original = makeWorkshop(ui.workshop.presetId); if (JSON.stringify(original.code) !== JSON.stringify(ui.workshop.code) && !confirm('切换模板会替换当前编辑区。确定切换吗？若想保留代码，请先复制备份或导出学习进度。')) return; }
    cleanupLab(); ui.workshop = makeWorkshop(id); persistWorkshop(); history.replaceState(null, '', '#/lab'); ui.route = getRoute(); render(); window.scrollTo(0, 0);
  },
  'lab-tab'(el) { if (!ui.workshop) return; ui.workshop.activeTab = el.dataset.tab; persistWorkshop(); rerender(true); },
  'lab-reset-preset'() {
    if (!ui.workshop) return; if (!confirm('恢复模板会丢弃当前编辑区的修改（已保存的草稿也会被模板覆盖），确定恢复吗？')) return;
    const id = ui.workshop.presetId; cleanupLab(); ui.workshop = makeWorkshop(id); persistWorkshop(); rerender(false);
  },
  'lab-run'() { const editor = document.getElementById('workshopEditor'); if (editor && ui.workshop) ui.workshop.code[ui.workshop.activeTab] = editor.value; runWorkshop(true); },
  'lab-clear-console'() { if (ui.workshop) { ui.workshop.logs = []; renderWorkshopConsole(); } },
  'lab-task'(el) {
    const id = el.dataset.id; if (!LABMAP[id] || id === ui.labTaskId) return;
    if (ui.labWorker) { try { ui.labWorker.terminate(); } catch (err) {} ui.labWorker = null; } if (ui.labTimer) { clearTimeout(ui.labTimer); ui.labTimer = null; }
    ui.labTaskId = id; ui.labResult = null; ui.showHint = false; ui.showSolution = false; rerender(false); window.scrollTo(0, 0);
  },
  'lab-run-tests'() { const ed = document.getElementById('challengeEditor'); if (ed && LABMAP[ui.labTaskId]) state.labsDraft[ui.labTaskId] = ed.value; runLabTests(); },
  'lab-reset'() { const t = LABMAP[ui.labTaskId]; if (!t) return; state.labsDraft[t.id] = t.starter; ui.labResult = null; saveState(); rerender(false); },
  'lab-toggle-hint'() { ui.showHint = !ui.showHint; rerender(true); },
  'lab-toggle-solution'() { ui.showSolution = !ui.showSolution; rerender(true); },
  'export-data'() { downloadData(); },
  'import-data'() { document.getElementById('importFile')?.click(); },
  'reset-data'() {
    if (!confirm('这会清空全部计划勾选、答题、错题、模考、草稿与自评，且不能撤销。确定重置吗？')) return;
    cleanupLab(); state = E.createDefaultState(new Date(), '2027-03-27'); Object.assign(ui, { practice: null, lectureFilter: 'all', planDay: null, reviewTab: 'wrong', wpsFilter: 'all', wpsDraft: null, labMode: 'workshop', workshop: null, labTaskId: LABS[0].id, labResult: null, showHint: false, showSolution: false }); saveState();
    if (location.hash === '#/home') handleRoute(); else location.hash = '#/home'; toast('已重置为全新档案。', 'ok');
  },
  'recover-render'() { location.hash = '#/home'; handleRoute(); }
};
async function onAppClick(event) {
  const el = event.target.closest('[data-action]'); if (!el || el.disabled) return;
  const action = el.dataset.action; const fn = clickActions[action]; if (!fn) return;
  if (el.tagName !== 'A') event.preventDefault();
  try { await fn(el, event); } catch (err) { console.error('操作失败', action, err); toast(`操作没有完成：${err.message || '未知错误'}`, 'bad'); }
}
function handleRoute() {
  cleanupLab(); if (ui.timerHandle) { clearInterval(ui.timerHandle); ui.timerHandle = null; }
  ui.mobileNav = false;
  document.body.classList.remove('nav-open');
  let route = getRoute();
  if (route.path === 'exam') { handleExamRoute(route); route = getRoute(); }
  ui.route = route;
  if (route.path === 'lectures') { const sub = route.params.get('subject'); if (['web', 'wps', 'common', 'all'].includes(sub)) ui.lectureFilter = sub; }
  if (route.path === 'bank') {
    const subject = route.params.get('subject'); const module = route.params.get('module'); const count = route.params.get('count');
    if (subject || module || count) ui.bankDraft = { subject: ['all', 'web', 'wps', 'common'].includes(subject) ? subject : 'all', module: module || 'all', count: count || '10' };
    if (route.params.get('start') === '1' && !ui.practice) {
      const d = ui.bankDraft; const n = d.count === 'all' ? 'all' : Number(d.count);
      startPractice({ subject: d.subject, module: d.module, count: Number.isFinite(n) || n === 'all' ? n : 10, title: `${subjectLabel(d.subject)} · ${d.module === 'all' ? '专项练习' : MODULES[d.module]?.name || '专项'} · ${d.count === 'all' ? '全部' : d.count + ' 题'}` });
    }
    if (route.params.toString()) { history.replaceState(null, '', '#/bank'); route = getRoute(); ui.route = route; }
  } else if (ui.practice) ui.practice = null;
  if (route.path === 'wps') { const id = route.params.get('task'); if (id && WPS_TASK_MAP[id]) ensureWpsDraft(WPS_TASK_MAP[id]); }
  if (route.path === 'lab') {
    if (route.params.get('task') && !LABMAP[route.params.get('task')]) route.params.delete('task');
    initLabFromRoute(route);
  }
  if (ui.examNotice && route.path === 'exam') { toast(ui.examNotice); ui.examNotice = null; }
  render(); window.scrollTo(0, 0);
}
async function handleAppChange(event) {
  const el = event.target;
  if (el.id === 'startDateInput') {
    if (!el.value) { el.value = state.startDate; return; }
    state.startDate = el.value; saveState(); ui.planDay = null; toast('出发日期已更新，航线已重新对准今天。', 'ok'); rerender(true);
  } else if (el.id === 'examDateInput') {
    state.examDate = el.value || ''; saveState(); rerender(true);
  } else if (el.dataset?.bankField) {
    const field = el.dataset.bankField; ui.bankDraft[field] = el.value; if (field === 'subject') ui.bankDraft.module = 'all'; rerender(true);
  } else if (el.dataset?.action === 'wps-check') {
    if (ui.wpsDraft) { ui.wpsDraft.checks[Number(el.dataset.index)] = el.checked; rerender(true); }
  } else if (el.dataset?.action === 'exam-self-check') {
    const rec = state.exams.find(e => e.id === el.dataset.exam); if (!rec) return;
    rec.self = rec.self || {}; const key = el.dataset.key;
    if (el.checked) rec.self[key] = Number(el.dataset.points); else delete rec.self[key];
    rec.selfScore = Object.values(rec.self).reduce((sum, n) => sum + (Number(n) || 0), 0);
    rec.total = rec.objective.score + rec.selfScore; rec.passed = rec.total >= 60; saveState(); rerender(true);
  } else if (el.id === 'importFile') {
    const file = el.files?.[0]; if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()); const imported = E.sanitizeState(parsed);
      if (!confirm('导入会替换当前全部学习进度，确定继续吗？')) { el.value = ''; return; }
      cleanupLab(); state = imported; Object.assign(ui, { practice: null, planDay: null, wpsDraft: null, workshop: null, labResult: null, labTaskId: LABS[0].id, examResultId: null }); saveState();
      toast('进度已导入。欢迎回来，主人。', 'ok'); if (location.hash === '#/home') handleRoute(); else location.hash = '#/home';
    } catch (err) { toast(`导入未完成：${err.message || '文件不是有效的进度备份'}`, 'bad'); }
    el.value = '';
  }
}
function handleAppInput(event) {
  const el = event.target;
  if (el.id === 'workshopEditor' && ui.workshop) {
    ui.workshop.code[ui.workshop.activeTab] = el.value;
    if (saveWorkshopTimer) clearTimeout(saveWorkshopTimer);
    saveWorkshopTimer = setTimeout(() => { persistWorkshop(); saveWorkshopTimer = null; }, 450);
  } else if (el.id === 'challengeEditor' && LABMAP[ui.labTaskId]) {
    state.labsDraft[ui.labTaskId] = el.value;
    if (saveLabTimer) clearTimeout(saveLabTimer);
    saveLabTimer = setTimeout(() => { saveState(); saveLabTimer = null; }, 400);
  }
}
function handleAppKeydown(event) {
  const target = event.target;
  if (event.key === 'Escape' && ui.mobileNav) { event.preventDefault(); clickActions['close-mobile-nav'](); document.querySelector('.mobile-menu-btn')?.focus(); return; }
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter' && target.tagName === 'TEXTAREA') {
    if (target.id === 'workshopEditor') { event.preventDefault(); if (ui.workshop) ui.workshop.code[ui.workshop.activeTab] = target.value; runWorkshop(true); }
    if (target.id === 'challengeEditor') { event.preventDefault(); state.labsDraft[ui.labTaskId] = target.value; runLabTests(); }
    return;
  }
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable) return;
  if (ui.route?.path === 'bank' && ui.practice && ui.practice.index < ui.practice.ids.length) {
    const s = ui.practice;
    if (!s.revealed) { let idx = -1; if (/^[1-4]$/.test(event.key)) idx = Number(event.key) - 1; else if (/^[a-dA-D]$/.test(event.key)) idx = event.key.toUpperCase().charCodeAt(0) - 65; if (idx >= 0) { event.preventDefault(); choosePractice(idx); } }
  } else if (ui.route?.path === 'exam' && state.activeExam && (state.activeExam.pane || 'objective') === 'objective') {
    const ex = state.activeExam;
    if (/^[1-4]$/.test(event.key)) { event.preventDefault(); chooseExam(Number(event.key) - 1); }
    else if (/^[a-dA-D]$/.test(event.key)) { event.preventDefault(); chooseExam(event.key.toUpperCase().charCodeAt(0) - 65); }
    else if (event.key === 'ArrowLeft' && ex.current > 0) { event.preventDefault(); ex.current -= 1; saveState(); rerender(false); }
    else if (event.key === 'ArrowRight' && ex.current < ex.questionIds.length - 1) { event.preventDefault(); ex.current += 1; saveState(); rerender(false); }
  }
}
app.addEventListener('click', onAppClick);
app.addEventListener('change', handleAppChange);
app.addEventListener('input', handleAppInput);
window.addEventListener('keydown', handleAppKeydown);
window.addEventListener('hashchange', handleRoute);
window.addEventListener('pagehide', () => { if (ui.workshop && ui.labMode === 'workshop') persistWorkshop(); cleanupLab(); });
setInterval(() => { if (state.activeExam) saveState(); }, 5000);
if (!location.hash) history.replaceState(null, '', '#/home');
handleRoute();
