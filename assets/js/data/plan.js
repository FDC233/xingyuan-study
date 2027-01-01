// 45 天航行计划：每日可执行、可手动打勾，也可从学习行为获得反馈。
const pad = n => String(n).padStart(2, '0');
const lecture = (id, title, minutes = 10) => ({ kind: 'lecture', title: `精读 · ${title}`, minutes, href: `#/lecture/${id}` });
const practice = (subject, module, label, count = 8, minutes = 15) => ({
  kind: 'practice', title: `${label} · ${count} 题`, minutes,
  href: `#/bank?subject=${subject}&module=${module || 'all'}&count=${count}&start=1`
});
const lab = (id, title, minutes = 18) => ({ kind: 'lab', title: `工坊 · ${title}`, minutes, href: `#/lab?task=${id}` });
const workshop = (preset, title, minutes = 30) => ({ kind: 'lab', title: `工坊综合 · ${title}`, minutes, href: `#/lab?preset=${preset}` });
const office = (id, title, minutes = 35) => ({ kind: 'wps', title: `WPS 实操 · ${title}`, minutes, href: `#/wps?task=${id}` });
const review = (label = '到期复习与错题回看', minutes = 15) => ({ kind: 'review', title: label, minutes, href: `#/review` });
const mock = (subject, label, minutes = 120) => ({
  kind: 'exam', title: `${label}（120 分钟仿真）`, minutes, href: `#/exam?subject=${subject}&start=1`
});
const reading = (title, href, minutes = 8) => ({ kind: 'reading', title, minutes, href, target: '_blank' });
const day = (n, phase, title, focus, tasks) => ({
  day: n, phase, title, focus,
  minutes: tasks.reduce((sum, t) => sum + t.minutes, 0),
  tasks: tasks.map((t, i) => ({ ...t, id: `d${pad(n)}-t${i + 1}` }))
});

export const PHASES = [
  { id: 1, name: '启航', range: 'D1–D8', color: '#2e8c91', motto: '先搭好两科骨架，不求一次记住。' },
  { id: 2, name: '精进', range: 'D9–D18', color: '#3f7eb5', motto: '把知识点变成能写出来、能做出来的技能。' },
  { id: 3, name: '联结', range: 'D19–D29', color: '#7e6cbd', motto: '跨章节综合，开始像出题人一样思考。' },
  { id: 4, name: '磨卷', range: 'D30–D37', color: '#c27a42', motto: '整卷训练不是比谁做得多，而是每次找到可改进的一点。' },
  { id: 5, name: '靠岸', range: 'D38–D45', color: '#bb5f6a', motto: '保手感、保睡眠、保心态，把会做的题拿稳。' }
];

export const PLAN_DAYS = [
  // ═════════ 阶段一 · 启航 D1–D8 ═════════
  day(1, 1, '两张地图，先跑通一个页面', 'Web 全景 + WPS 全景 + 第一行 JS', [
    lecture('w-01', 'Web 如何工作'), lecture('p-01', 'WPS 综合基础与协作'), lab('lab-01', '问候生成器', 15)
  ]),
  day(2, 1, '看懂一次“请求—响应”', 'HTTP 起步 + 文字基础', [
    lecture('w-02', '一次 HTTP 请求的旅程'), practice('web', 'http', 'HTTP 基础', 6),
    lecture('p-02', 'WPS 文字基础排版'), practice('wps', 'word', '文字基础', 6, 12)
  ]),
  day(3, 1, '公共基础不是配角', '计算机系统 + 条件分支', [
    lecture('u-01', '计算机系统与操作系统', 12), practice('common', 'common-arch', '计算机系统', 8),
    lab('lab-02', '成绩分档器', 15), review('回看错题标记', 10)
  ]),
  day(4, 1, '搭起网页的骨架', 'HTML 结构与列表', [
    lecture('w-03', 'HTML 文档结构与语义标记', 12), practice('web', 'html', 'HTML 基础', 10),
    practice('wps', 'word', '文字格式巩固', 8, 12)
  ]),
  day(5, 1, '表单会收集什么', 'HTML 表单 + 长文档初体验', [
    lecture('w-04', 'HTML 表单与常用控件', 12), practice('web', 'html', 'HTML 混合', 8),
    lecture('p-03', '长文档：样式、分节、目录', 12), office('word-longdoc', '《星渊读书会》长文档排版', 30)
  ]),
  day(6, 1, '让页面有一双会挑元素的手', 'CSS 选择器、层叠、继承', [
    lecture('w-05', 'CSS 选择器与层叠优先级', 12), practice('web', 'css', 'CSS 选择器与基础', 8),
    practice('wps', 'word', '文字长文档巩固', 8, 12), lab('lab-03', '偶数求和', 15)
  ]),
  day(7, 1, '盒子、图文与批量信函', '盒模型 + 图文环绕 + 邮件合并', [
    lecture('w-06', '盒模型、单位与文本样式', 12), practice('web', 'css', 'CSS 盒模型', 8),
    lecture('p-04', '表格、图文、审阅与邮件合并', 12), office('word-mailmerge', '批量制作录取通知书', 25)
  ]),
  day(8, 1, '第一周闭环：错题就是导航', '周复盘 + CSS 巩固 + WPS 混合题', [
    review('本周到期复习与错题回炉', 20), practice('web', 'css', 'CSS 阶段检测', 10),
    practice('wps', 'word', 'WPS 文字阶段检测', 10, 15)
  ]),

  // ═════════ 阶段二 · 精进 D9–D18 ═════════
  day(9, 2, '变量、函数与返回值', 'JavaScript 基础语法 + 排序练习', [
    lecture('w-08', 'JavaScript 变量、类型与运算符', 12), practice('web', 'js', 'JS 基础语法', 8),
    lab('lab-04', '荣誉榜排序', 22), practice('wps', 'general', 'WPS 综合基础', 6, 10)
  ]),
  day(10, 2, '让程序学会判断与重复', '流程控制 + 函数作用域', [
    lecture('w-09', '分支、循环、函数与闭包', 12), practice('web', 'js', 'JS 流程与函数', 10),
    practice('wps', 'word', 'WPS 文字易错点', 8, 12), review('只看错题解释', 10)
  ]),
  day(11, 2, '数据结构与算法的底层秩序', '公共基础 + 引用与公式入门', [
    lecture('u-02', '线性表、栈、队列、树与查找排序', 14), practice('common', 'common-ds', '数据结构与算法', 10),
    lecture('p-05', 'WPS 表格：引用、公式与基础函数', 12)
  ]),
  day(12, 2, '字符串、数组与内置对象', 'JS 常用内置对象 + Excel 公式首练', [
    lecture('w-10', '数组、字符串、Math、Date 与 JSON', 14), lab('lab-05', '词频统计器', 22),
    practice('web', 'js', 'JS 内置对象', 8), office('excel-scores', '成绩统计与班均分', 35)
  ]),
  day(13, 2, '公式会思考：条件与统计', 'IF / COUNTIF / SUMIF + 字符串处理', [
    lecture('p-06', 'WPS 表格：条件逻辑与条件统计', 12), practice('wps', 'excel', '函数与统计', 10),
    lab('lab-06', '手机号格式化', 20), review('间隔复习', 10)
  ]),
  day(14, 2, '从文档流到弹性盒子', 'CSS 布局 + 表格函数混合练', [
    lecture('w-07', 'Flex 布局、定位与响应式思维', 12), practice('web', 'css', 'CSS 布局与综合', 10),
    practice('wps', 'excel', '表格基础与函数', 8, 12)
  ]),
  day(15, 2, 'DOM：把数据变成页面', 'DOM 查询与修改 + 购物车综合', [
    lecture('w-11', 'DOM 查询、修改与节点操作', 12), lab('lab-08', '购物车小计', 25),
    practice('web', 'js', 'DOM 基础', 8)
  ]),
  day(16, 2, '程序、软件与调试', '程序设计 + 软件工程 + 数值巩固', [
    lecture('u-03', '程序设计基础与软件工程', 14), practice('common', 'common-se', '软件工程', 8),
    lab('lab-07', '综合成绩计算', 20), practice('wps', 'excel', 'WPS 表格巩固', 8, 12)
  ]),
  day(17, 2, '事件驱动页面，也驱动销售分析', '事件、BOM、定时器 + Excel 综合', [
    lecture('w-12', '事件、BOM、定时器与异步入门', 14), practice('web', 'js', '事件与 BOM', 10),
    office('excel-sales', '销售明细分析与查询', 40)
  ]),
  day(18, 2, '阶段小考：用成绩单找弱项', '查找引用函数 + Web 综合小测', [
    lecture('p-07', 'WPS 表格：VLOOKUP、INDEX 与 MATCH', 14), practice('wps', 'excel', '查找引用函数', 10),
    practice('web', 'js', 'JS 阶段检测', 12), review('阶段复盘', 15)
  ]),

  // ═════════ 阶段三 · 联结 D19–D29 ═════════
  day(19, 3, '数据库思维与表格汇总', '数据库基础 + 分类汇总、透视表', [
    lecture('u-04', '数据库设计基础与关系运算', 14), practice('common', 'common-db', '数据库基础', 8),
    lecture('p-08', '排序筛选、图表、透视表与打印', 12), practice('wps', 'excel', '排序筛选与透视表', 8, 12)
  ]),
  day(20, 3, '动态网页的六种面孔', '动态网页概述 + 演示基础', [
    lecture('w-13', 'JSP、Servlet、ASP.NET、PHP、AJAX', 14), practice('web', 'dynamic', '动态网页技术', 8),
    lecture('p-09', 'WPS 演示：主题、母版与版式', 12), practice('wps', 'ppt', '演示基础', 6, 10)
  ]),
  day(21, 3, '把内容放进有秩序的画面', 'Web 综合回炉 + 演示动画', [
    practice('web', 'html', 'HTML 综合巩固', 10), practice('web', 'css', 'CSS 综合巩固', 10, 16),
    lecture('p-10', 'WPS 演示：图表、动画、切换与超链接', 14), office('ppt-launch', '设计《校园读书节》演示文稿', 40)
  ]),
  day(22, 3, '放映与输出，像真正的演讲者', '公共基础混合测 + 演示输出', [
    lecture('p-11', '排练计时、放映设置与打包输出', 12), practice('wps', 'ppt', '演示综合', 10),
    practice('common', 'all', '公共基础混合', 10, 15), review('抽查一张旧错题', 10)
  ]),
  day(23, 3, '让演示有叙事，也让代码有数据', 'PPT 数据故事 + JS/HTML 串联', [
    office('ppt-report', '《阅读数据故事》交互演示', 40), practice('wps', 'ppt', '演示易错点', 8),
    practice('web', 'html', 'HTML 易错点', 8, 12)
  ]),
  day(24, 3, '第一个网页综合小项目', '用真实交互检验 HTML/CSS/JS', [
    workshop('score', '做出可筛选、可排序的成绩看板', 35), practice('web', 'js', 'JS 综合', 10),
    practice('wps', 'excel', 'WPS 表格易错点', 10, 15)
  ]),
  day(25, 3, '限时排版：把会做变成做快', 'Word 30 分钟重做 + HTTP 回看', [
    office('word-longdoc', '限时重做长文档（先看题目再动手）', 30), practice('web', 'http', 'HTTP 综合', 8),
    practice('wps', 'word', 'WPS 文字综合', 10, 15)
  ]),
  day(26, 3, '客观题速度与耐力', '双科混合题量训练', [
    practice('web', 'all', 'Web 混合抽题', 20, 30), practice('wps', 'all', 'WPS 混合抽题', 20, 30),
    review('错题回看：先复述，再看答案', 15)
  ]),
  day(27, 3, 'WPS 表格函数串烧', '查找引用 + 数据汇总 + 公共基础', [
    practice('wps', 'excel', 'WPS 表格强化', 20, 28), practice('common', 'common-ds', '公共基础回炉', 8, 12),
    review('到期复习与错题', 15)
  ]),
  day(28, 3, '网页三件套串联日', '待办清单项目 + HTML/CSS/JS 交叉', [
    workshop('todo', '独立完成待办清单并尝试扩展', 35), practice('web', 'css', 'CSS 综合抽题', 10, 15),
    practice('web', 'js', 'JS 综合抽题', 12, 18)
  ]),
  day(29, 3, '错题清仓，不带疑问进入磨卷', '错题本 + 表格快问快答', [
    review('错题本重做与消除', 25), practice('wps', 'excel', 'WPS 表格综合复测', 12, 18),
    practice('web', 'http', 'HTTP 与 Web 基础复测', 10, 15)
  ]),

  // ═════════ 阶段四 · 磨卷 D30–D37 ═════════
  day(30, 4, '第一套 Web 仿真整卷', '按 120 分钟节奏完成，结束后立刻复盘', [
    mock('web', 'Web 程序设计仿真卷 A'), review('成绩复盘：只看错题与不确定题', 20)
  ]),
  day(31, 4, '第一套 WPS 仿真整卷', '先做客观题，再按顺序完成三大实操', [
    mock('wps', 'WPS 仿真卷 A'), review('核对操作评分项，整理薄弱操作', 20)
  ]),
  day(32, 4, 'Web 专项补漏日', '针对成绩单选弱项，先修最痛的两块', [
    practice('web', 'css', 'CSS 弱项巩固', 12, 18), practice('web', 'js', 'JS 弱项巩固', 12, 20),
    review('回做昨天标记的错题', 20)
  ]),
  day(33, 4, 'WPS 表格专项限时', '不看步骤独立重做成绩统计', [
    office('excel-scores', '限时重做：只完成题目要求，再对照检查', 35),
    practice('wps', 'excel', '表格强化抽题', 15, 22), review('复习表格错题', 15)
  ]),
  day(34, 4, 'WPS 文字与演示专项限时', '排版速度 + 母版与动画检查', [
    office('word-mailmerge', '限时重做邮件合并', 25), office('ppt-launch', '限时重做演示文稿', 35),
    review('操作题自评未满项，再做一次', 15)
  ]),
  day(35, 4, '第二套 WPS 仿真整卷', '换一套随机组卷，检验是否真的掌握', [
    mock('wps', 'WPS 仿真卷 B'), review('对比两次模考，找出稳定性问题', 20)
  ]),
  day(36, 4, '第二套 Web 仿真整卷', '注意时间分配：先拿稳基础分，再攻综合题', [
    mock('web', 'Web 仿真卷 B'), review('复盘操作思路和选择题陷阱', 20)
  ]),
  day(37, 4, '错题回炉与速度训练', '两科各一组混合题，查漏补缺', [
    practice('web', 'all', 'Web 错题回炉后混合', 20, 28), practice('wps', 'all', 'WPS 混合速度练', 20, 28),
    review('把仍然模糊的题收入收藏/错题本', 15)
  ]),

  // ═════════ 阶段五 · 靠岸 D38–D45 ═════════
  day(38, 5, '高频公式默写日', '合上资料，回忆统计、查找、文本、日期函数', [
    reading('打开 WPS 公式速查表，自测后遮挡读数', './reference/wps-functions.html', 10),
    practice('wps', 'excel', '表格高频函数', 18, 25), review('公式错题回炉', 15)
  ]),
  day(39, 5, '手写代码肌肉记忆', '不看答案完成 JS 题，重点在模板字符串与 DOM 事件', [
    lab('lab-08', '购物车小计（尝试一行 reduce 版）', 18), practice('web', 'js', 'JS 高频易错', 12, 20),
    workshop('whale-card', '不看模板，自己默写一个小交互', 25)
  ]),
  day(40, 5, '第三套 Web 仿真整卷', '保持考试节奏，不因一道题卡住', [
    mock('web', 'Web 仿真卷 C'), review('只记录三条最重要的改进', 15)
  ]),
  day(41, 5, '第三套 WPS 仿真整卷', '比正确率更重要的是操作顺序与保存习惯', [
    mock('wps', 'WPS 仿真卷 C'), review('检查文件名、保存位置与漏做小问', 15)
  ]),
  day(42, 5, '错题、收藏与不熟悉的题', '把复习范围越缩越小', [
    review('到期复习 + 错题重做', 25), practice('common', 'all', '公共基础保温', 10, 15),
    practice('wps', 'word', 'WPS 文字保温', 10, 12)
  ]),
  day(43, 5, '读速查表，做减法', '两科高频清单过一遍，只标记仍卡住的地方', [
    reading('Web 高频速查表：遮住解释自测', './reference/web-cheatsheet.html', 10),
    reading('WPS 函数表：口述每个参数的作用', './reference/wps-functions.html', 10), review('请教鲸鱼娘仍不懂的两三个点', 15)
  ]),
  day(44, 5, 'Web 最后一套仿真整卷', '正常作息、正常节奏，把它当作一次普通练习', [
    mock('web', 'Web 仿真卷 D'), review('轻量复盘，不再开新难点', 10)
  ]),
  day(45, 5, 'WPS 最后一套仿真整卷 · 毕业复盘', '把稳定发挥交给自己，把焦虑留在这里', [
    mock('wps', 'WPS 仿真卷 D'), review('写下 45 天里最稳的三个做题习惯', 10),
    reading('保留原稿，关闭资料，早点休息', '#/', 5)
  ])
];

export const PLAN_BY_DAY = Object.fromEntries(PLAN_DAYS.map(d => [d.day, d]));
export const PLAN_TOTAL_MINUTES = PLAN_DAYS.reduce((sum, d) => sum + d.minutes, 0);
export const ALL_PLAN_TASKS = PLAN_DAYS.flatMap(d => d.tasks);
