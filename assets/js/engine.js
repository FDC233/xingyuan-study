// 学习引擎：纯函数与可测试的状态迁移，不依赖 DOM。
export const MINUTE = 60 * 1000;
export const DAY = 24 * 60 * MINUTE;
export const SRS_INTERVALS = [0, 1, 3, 7, 15, 30];
export const STORAGE_KEY = 'xingyuan-ncre-v1';
export const SCHEMA_VERSION = 1;

export function localDateKey(value = new Date()) {
  const d = value instanceof Date ? value : new Date(value);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseLocalDate(key) {
  const [y, m, d] = String(key).split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function addDays(value, n) {
  const d = value instanceof Date ? new Date(value.getTime()) : parseLocalDate(value);
  d.setDate(d.getDate() + Number(n || 0));
  return d;
}

export function startOfDay(value = new Date()) {
  const d = value instanceof Date ? new Date(value.getTime()) : new Date(value);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function daysBetween(a, b) {
  const start = typeof a === 'string' ? parseLocalDate(a) : startOfDay(a);
  const end = typeof b === 'string' ? parseLocalDate(b) : startOfDay(b);
  return Math.round((end.getTime() - start.getTime()) / DAY);
}

export function planDayIndex(startDate, now = new Date()) {
  return daysBetween(startDate, startOfDay(now)) + 1;
}

export function formatDateCN(value, withYear = false) {
  const d = value instanceof Date ? value : parseLocalDate(value);
  const md = `${d.getMonth() + 1}月${d.getDate()}日`;
  return withYear ? `${d.getFullYear()}年${md}` : md;
}

export function formatClock(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h, m, s].map(x => String(x).padStart(2, '0')).join(':');
}

export function shuffle(items, rng = Math.random) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

// 展示用题库：轮转选项，使正确答案在 A/B/C/D 上分布均衡，避免位置线索。
// 未作答前即固定，保存的作答与解析始终对应当前展示顺序。
export function rebalanceQuestions(list) {
  return list.map((q, idx) => {
    const target = idx % 4;
    const shift = (target - q.answer + 4) % 4;
    const options = q.options.map((_, i) => q.options[(i - shift + 4) % 4]);
    return { ...q, options, answer: target };
  });
}

export function createDefaultState(now = new Date(), suggestedExamDate = '2027-03-27') {
  return {
    version: SCHEMA_VERSION,
    startDate: localDateKey(now),
    examDate: suggestedExamDate,
    answers: {},
    completedLessons: [],
    completedTasks: [],
    completedLabs: {},
    completedWps: {},
    labsDraft: {},
    workshop: null,
    exams: [],
    activeExam: null,
    daily: {},
    sessions: [],
    settings: { dailyGoal: 15, minutesGoal: 100, reducedMotion: false },
    createdAt: now.getTime(),
    updatedAt: now.getTime()
  };
}

export function ensureDaily(state, dateKey) {
  if (!state.daily[dateKey]) state.daily[dateKey] = { answered: 0, correct: 0, minutes: 0, exams: 0, xp: 0 };
  return state.daily[dateKey];
}

export function applyAnswer(state, question, correct, now = new Date(), mode = 'practice') {
  const incoming = state || createDefaultState(now);
  const s = clone(incoming);
  const timestamp = now.getTime();
  const previous = s.answers[question.id] || {
    attempts: 0, correct: 0, wrong: 0, box: 0, due: 0, lastAt: 0,
    lastCorrect: null, starred: false, inWrong: false
  };
  previous.attempts += 1;
  previous.lastAt = timestamp;
  previous.lastCorrect = !!correct;
  if (correct) {
    previous.correct += 1;
    previous.box = Math.min(5, previous.box + 1);
    previous.due = timestamp + SRS_INTERVALS[Math.max(1, previous.box)] * DAY;
  } else {
    previous.wrong += 1;
    previous.inWrong = true;
    previous.box = 0;
    previous.due = timestamp + 10 * MINUTE;
  }
  s.answers[question.id] = previous;
  const day = ensureDaily(s, localDateKey(now));
  day.answered += 1;
  if (correct) day.correct += 1;
  if (mode !== 'exam') day.xp += correct ? 10 : 2;
  s.updatedAt = timestamp;
  return s;
}

export function toggleStar(state, qid) {
  const s = clone(state);
  const a = s.answers[qid] || { attempts: 0, correct: 0, wrong: 0, box: 0, due: 0, lastAt: 0, lastCorrect: null, inWrong: false };
  a.starred = !a.starred;
  s.answers[qid] = a;
  s.updatedAt = Date.now();
  return s;
}

export function removeFromWrongBook(state, qid) {
  const s = clone(state);
  if (s.answers[qid]) s.answers[qid].inWrong = false;
  s.updatedAt = Date.now();
  return s;
}

export function dueQuestions(questions, state, now = new Date()) {
  const t = now.getTime();
  return questions.filter(q => {
    const a = state.answers[q.id];
    return a && a.attempts > 0 && a.due > 0 && a.due <= t;
  }).sort((a, b) => state.answers[a.id].due - state.answers[b.id].due);
}

export function upcomingReviews(state, now = new Date(), horizonDays = 7) {
  const t0 = now.getTime();
  const result = Array.from({ length: horizonDays + 1 }, (_, i) => ({ key: localDateKey(t0 + i * DAY), count: 0, due: 0 }));
  for (const a of Object.values(state.answers || {})) {
    if (!a.attempts || !a.due) continue;
    const delta = daysBetween(localDateKey(t0), localDateKey(a.due));
    if (a.due <= t0) result[0].due += 1;
    else if (delta >= 0 && delta < result.length) result[delta].count += 1;
  }
  return result;
}

export function filterBank(questions, { subject = 'all', module = 'all', search = '', starredOnly = false, wrongOnly = false }, state = null) {
  const term = search.trim().toLowerCase();
  return questions.filter(q => {
    if (subject === 'web' && !['web', 'common'].includes(q.subject)) return false;
    if (subject === 'wps' && !['wps', 'common'].includes(q.subject)) return false;
    if (!['all', 'web', 'wps'].includes(subject) && q.subject !== subject) return false;
    if (module !== 'all' && q.module !== module) return false;
    if (term && !(`${q.stem} ${q.options.join(' ')} ${q.explanation}`.toLowerCase().includes(term))) return false;
    if (state && starredOnly && !state.answers[q.id]?.starred) return false;
    if (state && wrongOnly && !state.answers[q.id]?.inWrong) return false;
    return true;
  });
}

export function pickByCounts(questions, counts, rng = Math.random) {
  const picked = [];
  for (const [module, count] of Object.entries(counts)) {
    const pool = questions.filter(q => module === 'common' ? q.subject === 'common' : q.module === module);
    if (pool.length < count) throw new Error(`题库不足：${module} 需要 ${count}，现有 ${pool.length}`);
    picked.push(...shuffle(pool, rng).slice(0, count));
  }
  return shuffle(picked, rng);
}

export function createExam(subject, config, questions, papers, now = new Date(), rng = Math.random) {
  const chosen = pickByCounts(questions, config.counts, rng);
  return {
    id: `exam-${now.getTime()}-${Math.floor(rng() * 1e6)}`,
    subject,
    createdAt: now.getTime(),
    deadline: now.getTime() + config.duration * MINUTE,
    duration: config.duration,
    questionIds: chosen.map(q => q.id),
    answers: {},
    flags: [],
    current: 0,
    status: 'active',
    papers: papers || [],
    self: {}
  };
}

export function objectiveScore(subject, exam, questionMap) {
  let score = 0;
  let correctCount = 0;
  let commonCorrect = 0;
  let commonTotal = 0;
  for (const qid of exam.questionIds) {
    const q = questionMap[qid];
    if (!q) continue;
    if (q.subject === 'common') commonTotal += 1;
    if (exam.answers[qid] === q.answer) {
      score += 1;
      correctCount += 1;
      if (q.subject === 'common') commonCorrect += 1;
    }
  }
  return { score, correctCount, total: exam.questionIds.length, commonCorrect, commonTotal };
}

export function finalizeExam(state, exam, questions, now = new Date()) {
  const questionMap = Object.fromEntries(questions.map(q => [q.id, q]));
  let s = clone(state);
  const objective = objectiveScore(exam.subject, exam, questionMap);
  const selfScore = Object.values(exam.self || {}).reduce((sum, n) => sum + (Number(n) || 0), 0);
  const maxObjective = exam.subject === 'web' ? 40 : 20;
  const maxOperation = exam.subject === 'web' ? 60 : 80;
  const record = {
    ...clone(exam),
    status: 'submitted',
    submittedAt: now.getTime(),
    objective,
    selfScore,
    objectiveMax: maxObjective,
    operationMax: maxOperation,
    total: objective.score + selfScore,
    passed: objective.score + selfScore >= 60
  };
  // 只对本次试卷中已作答的题目更新记忆状态；答错进入错题本。
  for (const qid of exam.questionIds) {
    if (!(qid in exam.answers)) continue;
    const q = questionMap[qid];
    const correct = exam.answers[qid] === q.answer;
    const tmp = applyAnswer({ ...s, answers: s.answers }, q, correct, now, 'exam');
    s.answers = tmp.answers;
    s.daily = tmp.daily;
  }
  const day = ensureDaily(s, localDateKey(now));
  day.exams += 1;
  day.xp += Math.round(objective.score * 2 + selfScore);
  s.exams.unshift(clone(record));
  s.exams = s.exams.slice(0, 30);
  s.activeExam = null;
  s.updatedAt = now.getTime();
  return { state: s, record };
}

export function moduleStats(questions, state) {
  const result = {};
  for (const q of questions) {
    if (!result[q.module]) result[q.module] = { total: 0, seen: 0, covered: 0, attempts: 0, correct: 0, wrong: 0, accuracy: 0 };
    const r = result[q.module];
    r.total += 1;
    const a = state.answers?.[q.id];
    if (a?.attempts) {
      r.seen += 1;
      r.attempts += a.attempts;
      r.correct += a.correct;
      r.wrong += a.wrong;
    }
  }
  for (const r of Object.values(result)) {
    r.covered = r.total ? r.seen / r.total : 0;
    r.accuracy = r.attempts ? r.correct / r.attempts : 0;
  }
  return result;
}

export function subjectStats(questions, state, subject) {
  let total = 0, seen = 0, attempts = 0, correct = 0, wrongBook = 0;
  for (const q of questions) {
    if (q.subject !== subject) continue;
    total += 1;
    const a = state.answers?.[q.id];
    if (a?.attempts) {
      seen += 1; attempts += a.attempts; correct += a.correct;
      if (a.inWrong) wrongBook += 1;
    }
  }
  return { total, seen, attempts, correct, wrongBook, coverage: total ? seen / total : 0, accuracy: attempts ? correct / attempts : 0 };
}

export function weekSeries(state, now = new Date(), days = 14) {
  const result = [];
  const today = startOfDay(now);
  for (let i = days - 1; i >= 0; i--) {
    const d = addDays(today, -i);
    const key = localDateKey(d);
    const entry = state.daily?.[key] || { answered: 0, correct: 0, minutes: 0, exams: 0, xp: 0 };
    result.push({ key, ...entry, weekday: '日一二三四五六'[d.getDay()] });
  }
  return result;
}

export function sanitizeState(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('备份文件格式不正确');
  if (input.version !== SCHEMA_VERSION) throw new Error('备份版本不受支持');
  const base = createDefaultState(new Date(), '2027-03-27');
  const state = { ...base, ...input };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(state.startDate)) throw new Error('开始日期无效');
  if (state.examDate && !/^\d{4}-\d{2}-\d{2}$/.test(state.examDate)) throw new Error('考试日期无效');
  for (const key of ['answers', 'completedLabs', 'completedWps', 'labsDraft', 'daily']) {
    if (!state[key] || typeof state[key] !== 'object' || Array.isArray(state[key])) state[key] = {};
  }
  for (const key of ['completedLessons', 'completedTasks', 'exams']) {
    if (!Array.isArray(state[key])) state[key] = [];
  }
  if (!state.settings || typeof state.settings !== 'object') state.settings = base.settings;
  state.version = SCHEMA_VERSION;
  return state;
}
