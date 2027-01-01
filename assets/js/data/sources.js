// 所有网页来源均于 2027-01-01 实际打开核查；官方 PDF 原件已保存到 research/official/。
export const SOURCE_LINKS = {
  'official-index': {
    label: '教育部教育考试院 · NCRE 考试大纲索引', type: '官方 / 索引',
    url: 'https://ncre.neea.edu.cn/html1/report/2412/185-1.htm',
    note: '索引同时列出二级 Web（2025 年版）、WPS（2027 年版）与公共基础知识（2025 年版）大纲。'
  },
  'web-syllabus': {
    label: '《二级 Web 程序设计考试大纲（2025 年版）》', type: '官方 / 大纲',
    url: 'https://ncre.neea.edu.cn/res/Home/2412/7fba534a93fab9761d86f9847d01f04c.pdf',
    local: './research/official/web-syllabus-2025.pdf', pages: '2 页',
    note: '上机 120 分钟，满分 100：单选 40 分（含公共基础 10 分）＋操作 60 分。考纲列出 NetBeans 中国教育考试版（2007）、Chrome 72 及以上。'
  },
  'wps-syllabus': {
    label: '《二级 WPS Office 高级应用与设计考试大纲（2027 年版）》', type: '官方 / 大纲',
    url: 'https://ncre.neea.edu.cn/res/Home/2612/22f3eb0bdf8df1bc29f670fc511f96d7.pdf',
    local: './research/official/wps-syllabus-2027.pdf', pages: '3 页',
    note: '上机 120 分钟，满分 100：单选 20 分（含公共基础 10 分）、文字 30 分、表格 30 分、演示 20 分。软件环境为 WPS Office 教育考试版。'
  },
  'public-syllabus': {
    label: '《二级公共基础知识考试大纲（2025 年版）》', type: '官方 / 大纲',
    url: 'https://www.neea.edu.cn/res/Home/2412/7dad16783ce29eb4d7d097e962361321.pdf',
    local: './research/official/public-basics-2025.pdf', pages: '2 页',
    note: '不单独考试，并入各二级科目：10 道单项选择、共 10 分。范围包括计算机系统、数据结构与算法、程序设计、软件工程、数据库设计。'
  },
  'notice-2027': {
    label: '中国教育考试网 · 2027 年 3 月 NCRE 报名工作启动', type: '官方 / 考务通知',
    url: 'https://ncre.neea.edu.cn/html1/report/2612/54-1.htm',
    note: '通知载明 2027 年 3 月考试时间为 3 月 27–29 日，Web（64）与 WPS（67）均开考、各 120 分钟。报名时间由各省级机构规定，请以本省通知与准考证为准。'
  },
  'exam-intro': {
    label: '中国教育考试网 · 考试介绍与成绩等第', type: '官方 / 规则',
    url: 'https://ncre.neea.edu.cn/html1/folder/1507/909-1.htm',
    note: '百分制：90–100 优秀、80–89 良好、60–79 及格。页面注明二级语言类及数据库类科目选择题未达选择题总分 50% 时不合格。'
  },
  'web-sample': {
    label: '官方二级 Web 程序设计样题及参考答案', type: '官方 / 样题',
    url: 'https://ncre.neea.edu.cn/html1/report/2501/92-1.htm', pdfUrl: 'https://ncre.neea.edu.cn/res/Home/2504/86b8f852b98dd7fbd2916a19f7dc4cc5.pdf',
    local: './research/official/web-official-sample.pdf', pages: '9 页',
    note: '官方明确标注“样题”，操作题 31–35 的素材与答案标为略。可看命题风格：表格、鼠标悬停、注册表单、房贷计算器、购物车。绝不是历年真题合集。'
  },
  'wps-sample': {
    label: '官方二级 WPS Office 样题及参考答案', type: '官方 / 样题',
    url: 'https://ncre.neea.edu.cn/html1/report/2501/86-1.htm', pdfUrl: 'https://ncre.neea.edu.cn/res/Home/2508/a1a667aaf0c4fe94703259727083ec6b.pdf',
    note: '页面发布于 2025-01-02，属旧版大纲时期的官方样题；2027 版演示对象清单有调整，不用它替代 2027 大纲。'
  },
  'wps-software': {
    label: '官方一、二级 WPS 考试应用软件下载', type: '官方 / 软件环境',
    url: 'https://ncre.neea.edu.cn/html1/report/1507/861-1.htm',
    note: '页面说明：从 2027 年 3 月起，一、二级 WPS 科目使用新版教育考试版。练习前建议从此页获取，个人版界面与组卷环境可能有差异。'
  },
  'wps-academy': {
    label: 'WPS 学堂 · 计算机二级高效通关课', type: '官方厂商 / 视频',
    url: 'https://www.wps.cn/learning/course/detail/id/330010.html',
    note: '金山办公官方学习平台的免费课目录，涵盖长文档、邮件合并、VLOOKUP、统计/文本/日期函数、透视表、母版和动画等。课程较早，界面与范围以 2027 大纲和考试版为准。'
  },
  'mdn-html': {
    label: 'MDN · 使用 HTML 构建 Web', type: '高信任文档 / Web',
    url: 'https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Structuring_content',
    note: '从基础标记、文档结构、链接与图片，到表格、表单和无障碍。适合在练习 HTML 时查阅与补课。'
  },
  'mdn-css': {
    label: 'MDN · CSS 样式基础', type: '高信任文档 / Web',
    url: 'https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Styling_basics',
    note: '涵盖选择器、层叠继承、盒模型、单位、背景边框、溢出与调试等。'
  },
  'mdn-js': {
    label: 'MDN · 使用 JavaScript 添加脚本交互', type: '高信任文档 / Web',
    url: 'https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Scripting',
    note: '变量、字符串、数组、条件、循环、函数、对象、事件、DOM 脚本、JSON 与调试的完整学习路径。'
  },
  'mdn-http': {
    label: 'MDN · HTTP 概述', type: '高信任文档 / Web',
    url: 'https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Guides/Overview',
    note: '解释客户端—服务器模型、无状态、请求与响应的组成、请求方法、状态码和常用头。'
  }
};

export const SYLLABUS_SCOPE = [
  { subject: 'web', code: '64', name: '二级 Web 程序设计', version: '大纲 2025 年版', total: 100, minutes: 120, objective: '单选 40 分（公共基础 10 分）', operation: '操作 60 分（基本操作、简单应用、综合应用）', environment: '大纲列 NetBeans 中国教育考试版（2007）、Chrome 72 及以上', color: '#2e8c91' },
  { subject: 'wps', code: '67', name: '二级 WPS Office 高级应用与设计', version: '大纲 2027 年版', total: 100, minutes: 120, objective: '单选 20 分（公共基础 10 分）', operation: '文字 30 分 + 表格 30 分 + 演示 20 分', environment: 'WPS Office 教育考试版；2027 年 3 月起使用新版', color: '#b7723d' }
];
