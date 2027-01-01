import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as E from '../assets/js/engine.js';
import common from '../assets/js/data/questions-common.js';
import web from '../assets/js/data/questions-web.js';
import wps from '../assets/js/data/questions-wps.js';
import { LABS, WORKSHOP_PRESETS } from '../assets/js/data/labs.js';
import { PLAN_DAYS, ALL_PLAN_TASKS } from '../assets/js/data/plan.js';
import { WPS_TASKS, WPS_TASK_MAP, WEB_OPERATIONS, EXAM_CONFIGS, MODULES } from '../assets/js/data/wps-tasks.js';
import { COMMON_LECTURES, WEB_LECTURES } from '../assets/js/data/lectures-web.js';
import { WPS_LECTURES } from '../assets/js/data/lectures-wps.js';
import { SOURCE_LINKS } from '../assets/js/data/sources.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const raw = [...common, ...web, ...wps];
const questions = E.rebalanceQuestions(raw);
const map = Object.fromEntries(questions.map(q => [q.id, q]));
let passed = 0;
function test(name, fn) { fn(); passed += 1; console.log('  ✓', name); }

console.log('题库与内容');
test('题目总数 158，ID 唯一，选项与答案合法', () => {
  assert.equal(common.length, 20); assert.equal(web.length, 74); assert.equal(wps.length, 64); assert.equal(questions.length, 158);
  assert.equal(new Set(raw.map(q => q.id)).size, 158);
  for (const q of raw) {
    assert.equal(q.options.length, 4, q.id); assert.equal(new Set(q.options).size, 4, q.id);
    assert.ok(q.answer >= 0 && q.answer < 4, q.id); assert.ok(q.explanation.length > 8, q.id);
    assert.ok(MODULES[q.module], q.id);
  }
});
test('展示选项轮转后答案分布均衡且内容等价', () => {
  const dist = [0,1,2,3].map(i => questions.filter(q => q.answer === i).length);
  assert.deepEqual(dist, [40, 40, 39, 39]);
  raw.forEach((orig, i) => {
    const q = questions[i];
    assert.equal(q.options[q.answer], orig.options[orig.answer], q.id);
    assert.deepEqual([...q.options].sort(), [...orig.options].sort(), q.id);
  });
});
test('全部讲义 ID、引用、题目模块有效', () => {
  const lectures = [...COMMON_LECTURES, ...WEB_LECTURES, ...WPS_LECTURES];
  assert.equal(lectures.length, 28); assert.equal(new Set(lectures.map(l => l.id)).size, 28);
  for (const l of lectures) {
    assert.ok(l.objectives.length >= 2 && l.blocks.length >= 3, l.id);
    assert.ok(MODULES[l.module], l.id);
    for (const ref of l.refs) assert.ok(SOURCE_LINKS[ref], `${l.id} ${ref}`);
    if (l.practiceModule) assert.ok(Object.values(questions).some(q => q.module === l.practiceModule), l.id);
  }
});

console.log('45 日计划');
test('连续 45 天、任务 ID 唯一、每科均被安排', () => {
  assert.equal(PLAN_DAYS.length, 45); assert.deepEqual(PLAN_DAYS.map(d => d.day), Array.from({length:45}, (_,i)=>i+1));
  assert.equal(new Set(ALL_PLAN_TASKS.map(t => t.id)).size, ALL_PLAN_TASKS.length);
  assert.ok(PLAN_DAYS.every(d => d.tasks.length >= 2 && d.minutes > 0));
  assert.ok(ALL_PLAN_TASKS.filter(t => t.kind === 'exam').length >= 6);
  for (const task of ALL_PLAN_TASKS) assert.ok(task.href.startsWith('#/') || task.href.startsWith('./reference/'), task.id);
});

console.log('记忆调度与判题');
test('首次答错 10 分钟后到期并入错题本，答对后按间隔延长', () => {
  const t0 = new Date('2027-01-01T10:00:00+08:00'); const q = questions.find(x => x.subject === 'web');
  let s = E.createDefaultState(t0); s = E.applyAnswer(s, q, false, t0);
  let a = s.answers[q.id]; assert.equal(a.box, 0); assert.equal(a.due, t0.getTime() + 10 * E.MINUTE); assert.equal(a.inWrong, true); assert.equal(s.daily['2027-01-01'].wrong, undefined); assert.equal(s.daily['2027-01-01'].answered, 1);
  assert.equal(E.dueQuestions(questions, s, new Date(t0.getTime() + 9 * E.MINUTE)).length, 0);
  assert.equal(E.dueQuestions(questions, s, new Date(t0.getTime() + 10 * E.MINUTE)).length, 1);
  s = E.applyAnswer(s, q, true, t0); a = s.answers[q.id]; assert.equal(a.box, 1); assert.equal(a.due, t0.getTime() + E.DAY); assert.equal(a.inWrong, true, '答对不自动移出错题本');
  s = E.applyAnswer(s, q, true, new Date(t0.getTime() + E.DAY)); assert.equal(s.answers[q.id].box, 2); assert.equal(s.answers[q.id].due, t0.getTime() + E.DAY + 3 * E.DAY);
  s = E.removeFromWrongBook(s, q.id); assert.equal(s.answers[q.id].inWrong, false); assert.equal(s.answers[q.id].correct, 2);
});
test('收藏与取消收藏不产生作答次数', () => { const s = E.toggleStar(E.createDefaultState(), 'w-http-01'); assert.equal(s.answers['w-http-01'].starred, true); assert.equal(s.answers['w-http-01'].attempts, 0); });
test('模块与科目统计正确', () => {
  const q = questions.find(x => x.module === 'http'); let s = E.createDefaultState(); s = E.applyAnswer(s,q,true,new Date()); s = E.applyAnswer(s,q,false,new Date());
  const ms = E.moduleStats(questions, s)['http']; assert.equal(ms.attempts, 2); assert.equal(ms.correct, 1); assert.equal(ms.seen, 1); assert.equal(ms.total, 10); assert.ok(Math.abs(ms.accuracy - .5) < 1e-9);
  assert.equal(E.filterBank(questions, {subject:'common'}, s).length, 20); assert.equal(E.filterBank(questions, {subject:'web'}, s).length, 94);
});

console.log('组卷与交卷');
test('两科标准组卷题量与模块分布正确（多种随机种子）', () => {
  for (const cfg of Object.values(EXAM_CONFIGS)) for (let seed = 1; seed <= 30; seed++) {
    const ex = E.createExam(cfg.subject, cfg, questions, cfg.operations, new Date(), () => (seed * 9301 + 49297) % 233280 / 233280);
    assert.equal(ex.questionIds.length, cfg.objectiveMax); assert.equal(new Set(ex.questionIds).size, cfg.objectiveMax);
    for (const [m, n] of Object.entries(cfg.counts)) assert.equal(ex.questionIds.map(id => map[id]).filter(q => m === 'common' ? q.subject === 'common' : q.module === m).length, n, `${cfg.subject}/${m}`);
  }
});
test('Web 整套交卷自动计分、错题入库、记录持久化', () => {
  const now = new Date('2027-01-05T09:00:00+08:00'); const cfg = EXAM_CONFIGS.web; let s = E.createDefaultState(now); const ex = E.createExam('web', cfg, questions, cfg.operations, now);
  ex.questionIds.forEach((id, i) => { ex.answers[id] = i === 0 ? (map[id].answer + 1) % 4 : map[id].answer; });
  const { state, record } = E.finalizeExam(s, ex, questions, now);
  assert.equal(record.objective.score, 39); assert.equal(record.objectiveMax, 40); assert.equal(record.selfScore, 0); assert.equal(record.total, 39); assert.equal(record.passed, false); assert.equal(state.activeExam, null); assert.equal(state.exams.length, 1); assert.equal(state.exams[0].id, record.id);
  assert.equal(state.answers[ex.questionIds[0]].inWrong, true); assert.equal(state.answers[ex.questionIds[1]].correct, 1);
});
test('WPS 整套交卷与自评加总口径', () => {
  const now = new Date('2027-01-05T09:00:00+08:00'); const cfg = EXAM_CONFIGS.wps; const ex = E.createExam('wps', cfg, questions, cfg.operations, now);
  ex.questionIds.forEach(id => { ex.answers[id] = map[id].answer; }); ex.self = { a: 30, b: 25, c: 15 };
  const { record } = E.finalizeExam(E.createDefaultState(now), ex, questions, now); assert.equal(record.objective.score, 20); assert.equal(record.selfScore, 70); assert.equal(record.total, 90); assert.equal(record.passed, true);
});
test('未作答不计入答题统计；备份校验与拒绝坏数据', () => {
  const now = new Date(); const ex = E.createExam('web', EXAM_CONFIGS.web, questions, EXAM_CONFIGS.web.operations, now); const { state } = E.finalizeExam(E.createDefaultState(now), ex, questions, now); assert.equal(Object.keys(state.answers).length, 0); assert.equal(state.exams[0].objective.score, 0);
  const round = E.sanitizeState(JSON.parse(JSON.stringify(state))); assert.equal(round.startDate,state.startDate); assert.throws(()=>E.sanitizeState(null)); assert.throws(()=>E.sanitizeState({version:99}));
});
test('倒计时与本地日期工具', () => { assert.equal(E.formatClock(120*60*1000),'02:00:00'); assert.equal(E.formatClock(3661000),'01:01:01'); assert.equal(E.planDayIndex('2027-01-01', new Date(2027,0,1,23,59)),1); assert.equal(E.planDayIndex('2027-01-01', new Date(2027,0,2,0,1)),2); assert.equal(E.daysBetween('2027-01-01','2027-03-27'),85); });

console.log('代码实验室');
test('8 道 JavaScript 参考解法通过全部公开测试', () => {
  assert.equal(LABS.length, 8);
  for (const lab of LABS) {
    const name = lab.signature.split('(')[0]; const fn = new Function(`${lab.solution}; return ${name};`)();
    for (const t of lab.tests) assert.deepEqual(fn(...t.args), t.expected, `${lab.id} ${JSON.stringify(t.args)}`);
    assert.ok(lab.hints.length >= 2 && lab.starter !== lab.solution);
  }
});
test('所有工坊模板引用的元素 ID 与脚本匹配', () => {
  const presets = [{ id:'whale-card', html:'breathCard breathBtn breathHint', js:'breathCard breathBtn breathHint' }, { id:'todo', html:'todoForm taskInput message taskList counter clearDone', js:'todoForm taskInput message taskList counter clearDone' }, { id:'score', html:'keyword status order rows empty avg', js:'keyword status order rows empty avg' }];
  for (const p of presets) { const preset = WORKSHOP_PRESETS.find(x => x.id === p.id); assert.ok(preset); for (const id of p.html.split(' ')) assert.ok(preset.html.includes(`id="${id}"`), `${p.id} html missing ${id}`); for (const id of p.js.split(' ')) assert.ok(preset.js.includes(id), `${p.id} js missing ${id}`); }
});

console.log('WPS 实操文件');
test('任务分值、考试实操配比与文件存在', () => {
  assert.equal(WPS_TASKS.length, 6); assert.equal(new Set(WPS_TASKS.map(t => t.id)).size, 6);
  const sum = t => t.rubric.reduce((s,r)=>s+r.points,0);
  assert.equal(sum(WPS_TASK_MAP['word-longdoc']),30); assert.equal(sum(WPS_TASK_MAP['excel-scores']),30); assert.equal(sum(WPS_TASK_MAP['ppt-launch']),20);
  assert.deepEqual(EXAM_CONFIGS.wps.operations.map(op => op.points), [30, 30, 20]);
  assert.equal(EXAM_CONFIGS.wps.operations.reduce((s,t)=>s+sum(t),0),80); assert.equal(WEB_OPERATIONS.reduce((s,t)=>s+t.points,0),60);
  assert.equal(WPS_TASK_MAP['excel-sales'].sourceFile,'assets/practice/wps/excel-sales/销售明细分析_素材.xlsx');
  for (const t of WPS_TASKS) for (const rel of [t.sourceFile,t.dataFile,t.referenceFile,...(t.extraFiles || []).map(x=>x.path)].filter(Boolean)) assert.ok(fs.existsSync(path.join(root, rel)), rel);
  for (const op of WEB_OPERATIONS) assert.ok(op.rubric.reduce((s,r)=>s+r.points,0) === op.points);
  assert.ok(fs.existsSync(path.join(root,'assets/practice/wps/WPS实操素材包.zip')));
});
console.log(`\n通过 ${passed} 组测试。`);
