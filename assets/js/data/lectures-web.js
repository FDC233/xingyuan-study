// 讲义：Web 程序设计 13 讲 + 公共基础知识 4 讲。
// 内容面向大纲掌握层级的应试理解，示例为教学原创。
export const COMMON_LECTURES = [
  {
    id: 'u-01', subject: 'common', module: 'common-arch', title: '计算机系统与操作系统', subtitle: 'CPU 在忙什么？操作系统怎样管理一切？', minutes: 10, refs: ['public-syllabus'],
    summary: '用“硬件分层 + 操作系统四大管理对象”把散点串起来，能区分内存、外存、Cache、进程和线程。',
    objectives: ['识记 CPU、Cache、主存、外存的分工', '说出操作系统的五项常见功能及进程/线程区别', '在选择题中避开“Cache 永久保存”“线程是资源分配单位”等陷阱'],
    blocks: [
      { h: '计算机系统的两层', p: '计算机系统由硬件系统和软件系统组成。硬件是物理基础，软件包括系统软件（操作系统、语言处理程序、数据库管理系统等）和应用软件。没有安装软件的裸机很难直接高效使用。' },
      { h: 'CPU 与存储层次', ul: ['CPU 主要由运算器、控制器以及寄存器等组成：运算器做算术与逻辑运算，控制器指挥各部件协调执行指令。', '存储体系从快到慢、容量从小到大通常为：寄存器 → Cache → 主存（内存）→ 外存（磁盘、固态硬盘等）。Cache 解决 CPU 与主存速度不匹配问题，断电后内容不能像磁盘那样永久保存。', '总线是连接 CPU、内存和 I/O 设备的公共信息通道，分为数据总线、地址总线和控制总线。外设通过接口与主机交换数据。'] },
      { h: '操作系统管哪些事', table: { headers: ['功能', '核心任务', '常见关键词'], rows: [['进程管理', '创建、调度、同步、通信、终止；处理死锁', '就绪 / 运行 / 阻塞、时间片'], ['存储管理', '内存分配回收、地址转换、虚拟存储、保护与共享', '页式、段式、逻辑地址 → 物理地址'], ['文件管理', '文件与目录组织、读写、存储空间、访问权限', '目录、文件名、只读 / 隐藏'], ['设备管理', '设备分配、缓冲、驱动、中断与 I/O 控制', '缓冲区、SPOOLing']] } },
      { h: '进程 vs 线程（高频）', ul: ['进程是系统进行资源分配和保护的基本单位，拥有自己的地址空间。', '线程是 CPU 调度和分派的基本单位。一个进程可包含多个线程，它们共享该进程的地址空间与大部分资源。', '并发不等于同时：单核 CPU 可通过快速切换在宏观上同时推进多个任务；多核才能真正并行。'] },
      { tip: '记忆抓手：CPU 里“控制 + 运算”；Cache 是速度缓冲不是仓库；操作系统靠“进程、内存、文件、设备”四条线管理计算机资源。' }
    ]
  },
  {
    id: 'u-02', subject: 'common', module: 'common-ds', title: '数据结构与算法', subtitle: '从栈、队列到二叉树和查找排序', minutes: 14, refs: ['public-syllabus'],
    summary: '用生活模型理解抽象结构：栈像一摞盘子，队列像排队，树用来描述层次。掌握遍历顺序与基本性质即可稳拿基础分。',
    objectives: ['区分逻辑结构与存储结构', '掌握栈、队列、二叉树、二分查找的基本性质', '能写出简单二叉树的前序、中序、后序序列'],
    blocks: [
      { h: '算法与复杂度', p: '算法是解决问题的有限操作序列，应具备有穷性、确定性、可行性、输入和输出。时间复杂度 T(n)=O(f(n)) 描述基本运算次数随规模 n 的增长趋势；空间复杂度描述额外存储空间的增长趋势，二者不能混为一谈。' },
      { h: '线性表、栈与队列', table: { headers: ['结构', '特点', '典型操作'], rows: [['线性表', '元素之间有唯一前驱和后继（除首尾），一对一', '顺序表支持随机存取；链表插入删除方便但查找需沿链逐个'], ['栈', '仅在栈顶插入、删除，后进先出 LIFO', '入栈 push、出栈 pop、取栈顶 top'], ['队列', '队尾插入、队头删除，先进先出 FIFO', '入队、出队；循环队列用取模解决假溢出'], ['链表', '结点由数据域和指针域组成，物理存储不要求连续', '单链、双链、循环链；不能像数组那样随机访问第 i 个']] } },
      { h: '树与二叉树', ul: ['树是非线性结构，体现一对多的层次关系；根没有前驱，其余结点只有一个前驱，可有多个后继。', '二叉树每个结点最多两棵子树，且左右子树有严格次序。满二叉树的每层都满；完全二叉树除最后一层外各层满，最后一层从左到右连续排列。', '前序遍历：根 → 左 → 右；中序遍历：左 → 根 → 右；后序遍历：左 → 右 → 根。', '例：A 的左孩子 B 的左右孩子为 D、E，A 的右孩子为 C。前序 A B D E C，中序 D B E A C，后序 D E B C A。'] },
      { h: '查找与排序', ul: ['顺序查找从一端逐个比较，对有序性没有要求；二分查找每次取中间位置，每次淘汰一半，必须基于有序序列，通常用顺序存储。', '交换类排序：冒泡排序、快速排序；选择类排序：简单选择排序、堆排序；插入类排序：直接插入排序、希尔排序。', '快速排序每趟以基准划分左右分区；冒泡排序相邻元素逆序就交换。考试常考类型归类与基本过程，不必在此阶段推导平均复杂度。'] },
      { tip: '二叉树遍历题先在纸上照题意画树，再按名字写顺序。记住“前根、中左、后左右”：根在哪个位置，就是哪种遍历。' }
    ]
  },
  {
    id: 'u-03', subject: 'common', module: 'common-se', title: '程序设计基础与软件工程', subtitle: '结构化、面向对象、软件生命周期与测试', minutes: 12, refs: ['public-syllabus'],
    summary: '把“写程序”和“开发软件”放在生命周期里理解，重点区分需求分析、测试与调试、黑盒与白盒。',
    objectives: ['掌握结构化三种基本结构', '理解封装、继承、多态', '区分黑盒/白盒测试、测试/调试及常见生命周期活动'],
    blocks: [
      { h: '结构化与面向对象', ul: ['结构化程序设计强调自顶向下、逐步求精、模块化，基本控制结构只有顺序、选择、循环。限制 goto，任何单入口单出口结构都可由这三种结构组合表示。', '面向对象把数据与操作封装在对象中。封装隐藏实现并保护数据；继承使子类复用扩展父类；多态使同一消息作用于不同对象产生不同行为。', '类是对象的抽象描述，对象是类的实例；属性描述状态，方法描述行为。'] },
      { h: '软件工程与结构化分析', p: '软件工程用工程化方法开发和维护软件，关注成本、进度和质量。软件生命周期包括可行性研究、需求分析、设计、编码、测试、维护等阶段。需求分析回答“做什么”，输出软件需求规格说明书，常用数据流图（DFD）和数据字典；设计回答“怎么做”，分为总体设计与详细设计。' },
      { h: '测试的分类与方法', table: { headers: ['维度', '类别', '重点'], rows: [['是否看内部结构', '黑盒测试', '按功能规格设计输入输出，不关心内部实现；等价类划分、边界值等'], ['是否看内部结构', '白盒测试', '依据程序内部逻辑设计用例；语句覆盖、分支覆盖等'], ['测试层次', '单元测试', '检查单个模块 / 单元内部'], ['测试层次', '集成测试', '检查模块接口及组装后的协同'], ['测试层次', '系统测试', '整机 / 系统是否满足需求，含功能、性能等']] } },
      { h: '测试 ≠ 调试', p: '软件测试是为了发现错误而执行程序；调试是在发现错误后定位原因并修正。成功的测试是发现了尚未被发现的错误，而不是证明“一个错误都没有”。调试可借助静态检查与动态运行分析。' },
      { tip: '选择题陷阱：黑盒不是“只测界面”，白盒不是“只测代码”。黑盒=看不见内部，按需求测功能；白盒=看得见内部逻辑，按结构测覆盖。' }
    ]
  },
  {
    id: 'u-04', subject: 'common', module: 'common-db', title: '数据库设计基础', subtitle: 'E-R 图、关系运算与规范化', minutes: 12, refs: ['public-syllabus'],
    summary: '围绕“数据如何建模、查询、消除冗余”三条主线掌握数据库基础概念。',
    objectives: ['区分 DB、DBMS、DBS', '读懂 E-R 图和关系代数三大基本运算', '知道数据库设计阶段与规范化目的'],
    blocks: [
      { h: '三个容易混的概念', ul: ['数据库（DB）是长期存储、有组织、可共享的数据集合，不仅存数据还存数据间联系。', '数据库管理系统（DBMS）是管理数据库的系统软件，提供数据定义、操纵、运行管理与建立维护功能。', '数据库系统（DBS）通常由数据库、DBMS、应用程序、数据库管理员和用户等构成。'] },
      { h: 'E-R 模型与关系模型', ul: ['E-R 图：矩形表示实体，椭圆表示属性，菱形表示联系。联系的类型有一对一（1:1）、一对多（1:n）、多对多（m:n）。', '将 E-R 图转换为关系模型时，实体通常转为关系；m:n 联系通常需单独转为关系，1:n 可在 n 端加入外键，或按具体规则转换。', '关系表的行称为元组，列称为属性。候选键能唯一标识元组；从候选键中选一个主键，主键不能重复且不能为空。'] },
      { h: '关系代数基本运算', table: { headers: ['运算', '作用', '直观记忆'], rows: [['选择 σ', '选出满足条件的元组', '筛行'], ['投影 π', '选出指定属性列并去掉重复', '筛列'], ['并 / 差 / 交', '集合层面的合并、差、公共部分', '要求属性结构相容'], ['连接 ⋈', '依据公共属性把两个关系组合', '先按条件匹配行再拼接列']] } },
      { h: '规范化与设计阶段', p: '关系规范化通过模式分解消除不合适的数据依赖，减少冗余和插入、删除、更新异常。常见范式从低到高有 1NF、2NF、3NF、BCNF 等，正常设计不必盲目追求最高范式，要兼顾实际查询。数据库设计一般经历需求分析、概念结构设计（E-R 图）、逻辑结构设计（关系模式）、物理结构设计及实施维护。' },
      { tip: 'E-R 图先看符号再读联系；关系运算先看“要行还是要列”。规范化题目抓关键词：消除冗余、消除部分函数依赖、消除传递函数依赖。' }
    ]
  }
];

export const WEB_LECTURES = [
  {
    id: 'w-01', subject: 'web', module: 'web-basics', title: 'Web 如何工作', subtitle: '从地址栏敲下回车，到看见一张网页', minutes: 10, refs: ['web-syllabus','mdn-http'], practiceModule: 'web-basics',
    summary: '把 DNS、URL、浏览器、服务器、前端三件套和端口放进一次真实的访问过程。',
    objectives: ['解释 DNS、IP、域名、URL 各是什么', '描述浏览器请求页面并呈现的基本流程', '区分静态/动态、客户端/服务端与常见端口'],
    blocks: [
      { h: '一个地址，四种信息', p: '示例 https://www.example.com:443/news/list.html?id=2#top。https 是协议；www.example.com 是主机名（域名）；443 是端口（省略时用协议默认端口）；/news/list.html 是路径，?id=2 是查询字符串，#top 是片段。HTTP 默认 80，HTTPS 默认 443。' },
      { h: '从输入网址到呈现的旅程', ul: ['① 浏览器解析 URL，经 DNS 把域名解析为 IP 地址。', '② 与服务器建立网络连接（HTTPS 还要进行 TLS 握手），发送 HTTP 请求。', '③ Web 服务器接收请求，静态资源可直接返回；动态页面则由程序处理并生成 HTML 等响应。', '④ 浏览器收到 HTML 后解析、构建 DOM；遇到 CSS、JavaScript、图片等资源继续请求。', '⑤ 浏览器应用样式、执行脚本，完成布局绘制并响应用户交互。'] },
      { h: '三件套各司其职', table: { headers: ['技术', '角色', '最小例子'], rows: [['HTML', '结构：标题、段落、列表、表单等标记', '<h1>星渊自习室</h1>'], ['CSS', '表现：颜色、字体、间距、布局', 'h1 { color: #176c64; }'], ['JavaScript', '行为：计算、事件响应、修改 DOM', 'btn.addEventListener("click", fn);']] } },
      { h: '静态、动态与前后端', ul: ['静态网页通常直接提供预先写好的 .html 等文件；动态网页内容可因请求参数、时间、用户或数据库数据而改变。', '浏览器端脚本（如 JavaScript）可以只更新页面局部，仍是“动态”交互；服务端动态技术则由服务器生成响应。', '常见服务端动态技术：JSP、Servlet、ASP.NET、PHP；AJAX 是浏览器异步与服务器交换数据的方式，不是一种新的 HTML 标签。B/S 架构的客户端主要是浏览器。'] },
      { tip: '概念题不要只背缩写：端口用于区分同一主机上的不同网络服务；DNS 是名称到地址的翻译；浏览器负责请求与呈现，服务器负责处理并响应。' }
    ]
  },
  {
    id: 'w-02', subject: 'web', module: 'http', title: '一次 HTTP 请求的旅程', subtitle: '报文、方法、状态码与常用头', minutes: 12, refs: ['web-syllabus','mdn-http'], practiceModule: 'http',
    summary: '读懂 HTTP 报文的三段结构，用方法—状态码—消息头三张表解决绝大多数学考概念题。',
    objectives: ['写出请求行与状态行并识别报文各部分', '区分 GET、POST、HEAD 等常见方法及 2xx/3xx/4xx/5xx', '掌握 Host、Content-Type、Cookie、Set-Cookie、Location、Cache-Control 等高频头'],
    blocks: [
      { h: 'HTTP 的五个基本认识', ul: ['HTTP 是应用层协议，通常基于可靠的 TCP 传输；HTTPS 在 HTTP 与传输层之间加入 TLS 加密。', '采用客户端—服务器请求响应模型：浏览器通常主动发起请求，服务器返回响应。', 'HTTP 本身无状态，Cookie/Session 等会话机制可把多次请求关联起来。', 'HTTP 报文由首部（首行 + 若干头字段 + 空行）和可选的消息正文构成。', 'HTTP 可扩展、无连接（不保持应用层连接本身），但底层可使用持久连接。'] },
      { h: '请求报文长什么样', code: 'POST /api/login HTTP/1.1\nHost: study.example.com\nContent-Type: application/x-www-form-urlencoded\nContent-Length: 29\nCookie: sid=abc123\n\nusername=whale&pass=123', lang: 'http' },
      { p: '首行由请求方法、请求目标（通常为路径和查询）与 HTTP 版本组成；各行头字段使用“名称: 值”。请求头与正文之间有一个空行。GET 的典型查询参数在 URL 中，POST 的数据通常在正文中。' },
      { h: '常用请求方法', table: { headers: ['方法', '典型用途', '需要记住'], rows: [['GET', '获取资源', '参数常附在 URL；不应产生修改服务器状态的副作用'], ['POST', '提交数据、创建资源、发送表单', '数据通常放请求体，长度限制较少'], ['HEAD', '只取响应头', '与 GET 类似但不返回正文，可查是否可访问、文件大小等'], ['PUT', '上传或替换目标资源', '常见于 REST，不是 HTML 表单 method 常用值'], ['DELETE', '请求删除资源', '不是表单标准方法'], ['OPTIONS', '查询可用方法或跨域预检', '响应可含 Allow']] } },
      { h: '响应状态码：记类别，再记代表', table: { headers: ['类别', '含义', '常考状态码'], rows: [['1xx', '信息', '100 Continue'], ['2xx', '成功', '200 OK；201 Created；204 无正文；206 部分内容'], ['3xx', '重定向或缓存', '301 永久；302 临时；304 未修改，可用缓存'], ['4xx', '客户端错误', '400 请求错误；401 需认证；403 禁止访问；404 未找到；405 方法不允许'], ['5xx', '服务器错误', '500 内部错误；502 错误网关；503 服务不可用']] } },
      { h: '常用 HTTP 头速查', table: { headers: ['头字段', '方向', '作用'], rows: [['Host', '请求', '目标主机及可选端口，HTTP/1.1 必填，虚拟主机依赖它'], ['User-Agent', '请求', '客户端软件标识'], ['Accept', '请求', '客户端能接受的媒体类型'], ['Accept-Language', '请求', '期望语言'], ['Cookie', '请求', '浏览器回传存储的 Cookie'], ['Content-Type', '请求或响应', '正文媒体类型及可选 charset'], ['Content-Length', '请求或响应', '正文的字节长度'], ['Set-Cookie', '响应', '向客户端下发 Cookie'], ['Location', '响应', '重定向目标地址，常配 3xx'], ['Cache-Control', '请求或响应', '缓存策略，如 no-cache、max-age'], ['Last-Modified / ETag', '响应', '资源版本标识，用于缓存与条件请求']] } },
      { tip: '典型示例：GET /a HTTP/1.1；HTTP/1.1 200 OK；浏览器缓存命中时条件请求可收到 304；已经登录但权限不足是 403，没登录需要认证是 401。' }
    ]
  },
  {
    id: 'w-03', subject: 'web', module: 'html', title: 'HTML 文档结构与语义标记', subtitle: '先有正确骨架，再谈漂亮样式', minutes: 12, refs: ['web-syllabus','mdn-html'], practiceModule: 'html',
    summary: '能徒手写出标准文档骨架，正确使用标题、段落、列表、链接、图片、表格和结构元素。',
    objectives: ['背写 HTML5 基本骨架', '区分 head/body、块级/行内、ul/ol/dl 等', '正确设置链接、图片、表格跨行跨列和语义标签'],
    blocks: [
      { h: '最小标准页面', code: '<!DOCTYPE html>\n<html lang="zh-CN">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>星渊自习室</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>今天也要慢慢向前</h1>\n  <p>这是正文段落。</p>\n</body>\n</html>', lang: 'html' },
      { h: '骨架里每行在干什么', ul: ['<!DOCTYPE html> 告诉浏览器按 HTML5 标准模式解析。', '<html> 是根元素；lang 声明页面语言，对无障碍和翻译有意义。', '<head> 放元数据：title 是标签页标题；meta charset="UTF-8" 防乱码；link 引入外部 CSS；脚本也可放在这里并用 defer。', '<body> 放用户在页面上看到的内容。HTML 元素由开始标签、内容和结束标签构成；如 <img>、<br>、<input> 等空元素不需要结束标签。标签名、属性名通常不区分大小写，但建议小写。'] },
      { h: '文本、列表与超链接', code: '<h1>一级标题</h1>\n<p>段落 <strong>重要</strong> <em>强调</em></p>\n<ul><li>无序项</li></ul>\n<ol><li>有序项</li></ol>\n<dl><dt>术语</dt><dd>解释</dd></dl>\n<a href="https://example.com" target="_blank" rel="noopener">新窗口打开</a>\n<a href="mailto:hi@example.com">发邮件</a>\n<a href="#section2">跳到页内锚点</a>\n<img src="whale.png" alt="小鲸鱼正在看书" width="200">' },
      { h: '表格：按行写，再想跨格', code: '<table>\n  <caption>本周复习时长</caption>\n  <thead><tr><th>科目</th><th>周一</th><th>周二</th></tr></thead>\n  <tbody>\n    <tr><td>Web</td><td>40 分钟</td><td>50 分钟</td></tr>\n    <tr><td colspan="2">WPS 实操</td><td>60 分钟</td></tr>\n  </tbody>\n</table>' },
      { p: 'table 的 caption 是表格标题；tr 是一行，th 表头单元格，td 数据单元格；colspan 横向跨列、rowspan 纵向跨行。跨格后要在相应行少写被占位的单元格，才能保持表格结构正确。' },
      { h: '常用语义与显示类型', table: { headers: ['分类', '元素', '说明'], rows: [['文档语义', 'header / nav / main / article / section / aside / footer', '描述区域角色，不等于自动获得某种视觉样式'], ['块级默认', 'div / p / h1–h6 / ul / ol / table', '通常占满可用宽度，前后换行'], ['行内默认', 'span / a / strong / em / img / input', '通常与其他行内内容同行；可被 CSS display 修改'], ['通用属性', 'id / class / style / title', 'id 在文档中应唯一；class 可复用多个；title 提供提示']] } },
      { tip: '书写顺序：先结构后样式。alt 不是可有可无的装饰：图片失效或屏幕阅读器会读取它。链接用 a 的 href，图片用 img 的 src，两者不要混。' }
    ]
  },
  {
    id: 'w-04', subject: 'web', module: 'html', title: 'HTML 表单与常用控件', subtitle: '让用户输入数据、选择选项并提交', minutes: 11, refs: ['web-syllabus','mdn-html'], practiceModule: 'html',
    summary: '掌握 form、label、input、select、textarea、button 的用途与关键属性，区分 name、id、value。',
    objectives: ['正确设置表单 action 与 method', '按需求选择输入控件类型和属性', '理解 name 提交键名、id 文档标识、label for 关联'],
    blocks: [
      { h: '表单容器', p: '<form action="/register" method="post"> 定义表单。action 是提交处理地址，method 常用 get 或 post。浏览器通常只提交带 name 属性的成功控件；没有 name 的输入即使有 id/value 也可能不会出现在提交数据中。' },
      { h: '输入控件：type 决定交互', table: { headers: ['控件写法', '用途 / 要点'], rows: [['<input type="text">', '单行文本框'], ['<input type="password">', '遮蔽输入显示；传输安全要用 HTTPS，不是前端加密'], ['<input type="email"> / type="url"', '语义输入类型，可触发格式校验和移动键盘优化'], ['<input type="checkbox">', '复选，可多选；可设 checked'], ['<input type="radio" name="gender">', '单选；同一 name 为一组，通常只有一个可选中'], ['<input type="file" accept=".jpg,.png" multiple>', '文件选择；accept 给提示，服务端仍需校验'], ['<input type="hidden">', '随表单提交但界面不可见的隐藏数据，不能用来保存秘密'], ['<input type="submit"> / <button type="submit">', '提交按钮；button 在表单内默认也是 submit']] } },
      { h: '选择、多行输入与标签', code: '<form id="signup" action="/signup" method="post">\n  <label for="nick">昵称</label>\n  <input id="nick" name="nickname" type="text" placeholder="2～12 个字符" required>\n\n  <label>所在年级\n    <select name="grade">\n      <option value="">请选择</option>\n      <option value="1">大一</option>\n      <option value="2">大二</option>\n    </select>\n  </label>\n\n  <label for="bio">一句话介绍</label>\n  <textarea id="bio" name="bio" rows="4" cols="30"></textarea>\n\n  <button type="submit">提交</button>\n</form>' },
      { h: '高频属性和易错点', ul: ['label 的 for 必须等于目标控件的 id；也可以把 input 嵌套在 label 内部建立隐式关联，点击标签文字即可聚焦输入。', 'placeholder 是输入提示，不是默认值，也不能代替 label；value 是控件的当前值，checkbox/radio 提交被选中项的 value。', 'textarea 的初始文本写在标签之间；select 的选项是 option，可给 multiple 允许多选、size 显示多行。', 'required 表示必填，readonly 只读可提交，disabled 禁用且通常不提交。novalidate 可关闭表单自带约束校验。', '常用事件：submit 在表单提交时触发，input 在输入值变化时持续触发，change 在值确认改变时触发。'] },
      { tip: '操作题步骤：先找接口与提交方式，再按截图搭结构，最后核对每个控件的 type、name、id、label for、选项文本和按钮类型。' }
    ]
  },
  {
    id: 'w-05', subject: 'web', module: 'css', title: 'CSS 选择器与层叠优先级', subtitle: '把规则写到正确的元素上，并算清谁赢', minutes: 12, refs: ['web-syllabus','mdn-css'], practiceModule: 'css',
    summary: '掌握三种引入方式、常用选择器和权重比较，理解层叠、继承与就近原则。',
    objectives: ['正确书写 CSS 规则与注释', '区分 class/id/后代/子代/伪类选择器', '比较选择器优先级并知道 !important、顺序、继承的影响'],
    blocks: [
      { h: '语法、注释与引入', code: '/* 这是 CSS 注释 */\nh1, h2 {\n  color: #174b55;\n  font-family: "Microsoft YaHei", sans-serif;\n  line-height: 1.5;\n}' },
      { p: '规则由选择器和声明块组成，每条声明为“属性: 值;”。引入方式有：行内样式 <p style="color:red">、内部样式表 <style>…</style>（常放 head）、外部样式表 <link rel="stylesheet" href="site.css">。避免大量行内样式，便于统一维护。' },
      { h: '选择器家族', table: { headers: ['写法', '名称', '匹配对象'], rows: [['*', '通配', '所有元素'], ['p / h1', '类型', '指定标签元素'], ['.card', '类', 'class 含 card 的元素，可多个'], ['#top', 'ID', 'id 为 top 的唯一元素'], ['div p', '后代', 'div 内部任意层级的 p'], ['div > p', '子代', 'div 的直接子元素 p'], ['h1 + p', '相邻兄弟', '紧接在 h1 后面的同级 p'], ['h1 ~ p', '通用兄弟', 'h1 后面所有同级 p'], ['a:hover / p::first-line', '伪类 / 伪元素', '状态 / 元素的一部分或生成内容']] } },
      { h: '优先级：先分层，再比权重', ul: ['来源与重要性优先：浏览器默认 < 作者普通样式 < 作者 !important（用户样式等还涉及其来源规则，基础应试先抓常规作者样式）。', '同一来源普通样式下权重可写成三元组（ID 数, 类/属性/伪类数, 类型/伪元素数）。例：#intro 为 (1,0,0)，.nav a.active 为 (0,2,1)，p.tip 为 (0,1,1)，p 为 (0,0,1)。', '权重相同才比较书写先后，后写的覆盖先写的；继承来的样式没有直接匹配的选择器权重高。', '!important 会强行提高某条声明优先级，但会使维护困难；通配符 * 和继承不增加 ID/类权重。'] },
      { h: '层叠、继承与可继承属性', p: '层叠是多个来源规则冲突时的综合决策，包括来源、重要性、权重与顺序；继承是某些属性从父元素传给后代。color、font-family、font-size、line-height、text-align 通常可继承；margin、padding、border、background 等盒模型属性通常不自动继承。' },
      { tip: '算优先级的小技巧：直接把选择器写成三位数（ID，类/伪类/属性，元素/伪元素），逐位比较即可；行内 style 权重最高于普通作者选择器。' }
    ]
  },
  {
    id: 'w-06', subject: 'web', module: 'css', title: '盒模型、单位与文本样式', subtitle: '看懂 margin、padding、border 与 box-sizing', minutes: 12, refs: ['web-syllabus','mdn-css'], practiceModule: 'css',
    summary: '页面里几乎一切都是盒子。掌握 content/padding/border/margin 和常见属性简写，尺寸计算不再丢分。',
    objectives: ['区分 content、padding、border、margin', '计算 content-box 与 border-box 的实际宽度', '熟悉颜色、单位、字体与文本属性及 display 差异'],
    blocks: [
      { h: '四层盒子，从里到外', table: { headers: ['层', '作用', '常用属性'], rows: [['content', '内容区域，文本或图片所在', 'width、height'], ['padding', '内容与边框之间的内边距；背景色默认延伸到它', 'padding、padding-top…'], ['border', '边框，占据实际空间', 'border-width / style / color；border: 1px solid #ccc'], ['margin', '盒子与外部的间距；透明，不计入元素边框盒宽度', 'margin、margin-top…；水平 auto 可居中块元素']] } },
      { h: '一个尺寸计算例子', code: '/* 标准 content-box */\n.box {\n  width: 200px;\n  padding: 10px 20px;\n  border: 2px solid #333;\n  margin: 16px;\n}\n/* 内容宽 = 200；边框盒渲染宽 = 200 + 20×2 + 2×2 = 244px */\n\n/* 更直观的替代方案 */\n* { box-sizing: border-box; }\n.box { width: 244px; padding: 10px 20px; border: 2px solid #333; }' },
      { p: 'content-box 下 width 只代表内容区；border-box 下 width 包含内容、padding 与 border，不包含 margin。padding 不能为负；margin 可为负值，相邻垂直外边距会发生折叠（取较大者等规则），但并非总是简单相加。' },
      { h: '简写记忆', ul: ['margin / padding 四个值：上、右、下、左；三个值：上、左右、下；两个值：上下、左右；一个值：四周。', 'font-weight 控制粗细（bold 等）；font-style: italic 斜体；font-family 字体族；font-size 字号；line-height 行高。', 'text-align 控制行内内容水平对齐（left/center/right/justify），text-decoration 常用于下划线，text-indent 首行缩进。', 'border-radius 圆角、box-shadow 阴影、background-color 背景色、opacity 元素整体不透明度。'] },
      { h: '单位与颜色', table: { headers: ['单位', '含义'], rows: [['px', '绝对像素单位（在网页逻辑分辨率语境下）'], ['%', '相对于包含块或参照对象的属性值'], ['em', '相对于当前元素 font-size；用于 padding 会受自身字体影响'], ['rem', '相对于根元素 html 的 font-size'], ['vw / vh', '视口宽 / 高的 1%'], ['deg / s / ms', '角度 / 秒 / 毫秒，常用于旋转、过渡']] } },
      { p: '颜色可写关键字 red、十六进制 #1f7a8c、rgb(31,122,140)、rgba(31,122,140,.5) 或 hsl(…)。display 常见值：block 块盒、inline 行内盒（宽高常不生效）、inline-block 行内块、none 不生成盒；visibility:hidden 不可见但仍占位。' },
      { tip: '计算题画出内容→padding→border→margin；只有 width 声明时默认 content-box；全局 box-sizing:border-box 是现代项目常见做法，但考试要看清题目给的模型。' }
    ]
  },
  {
    id: 'w-07', subject: 'web', module: 'css', title: 'Flex 布局、定位与响应式思维', subtitle: '把盒子摆到该在的位置', minutes: 12, refs: ['web-syllabus','mdn-css'], practiceModule: 'css',
    summary: '用弹性盒子解决一维排列与居中，用定位理解层叠，能读懂基础媒体查询。',
    objectives: ['说出 flex container 主轴/交叉轴相关属性', '区分 static、relative、absolute、fixed、sticky', '会写基础媒体查询与居中布局'],
    blocks: [
      { h: 'Flex：一维布局的默认选择', code: '.nav {\n  display: flex;\n  flex-direction: row;        /* 主轴默认水平；column 则竖直 */\n  justify-content: space-between; /* 主轴对齐 */\n  align-items: center;        /* 交叉轴对齐 */\n  gap: 16px;\n  flex-wrap: wrap;            /* 空间不够时换行 */\n}\n.nav .grow { flex: 1; }        /* 可伸缩占用剩余空间 */' },
      { p: '给父容器 display:flex 后，其直接子项成为 flex items。flex-direction 决定主轴；justify-content 控制主轴（flex-start/flex-end/center/space-between/space-around/space-evenly）；align-items 控制单行交叉轴对齐；flex-wrap 决定是否换行。子项可用 flex 简写、flex-grow、flex-shrink、flex-basis、align-self 微调。' },
      { h: '定位：元素参照谁、是否占位', table: { headers: ['position', '参照 / 特点', '是否脱离普通文档流'], rows: [['static', '默认，没有定位偏移', '不脱离'], ['relative', '相对自身原位置偏移，常作绝对定位子元素的参照', '不脱离，原位置仍占位'], ['absolute', '最近的非 static 定位祖先的 padding box；无则初始包含块', '脱离'], ['fixed', '通常相对浏览器视口固定，滚动时不动', '脱离'], ['sticky', '在滚动到阈值前像相对定位，之后像固定，受滚动容器约束', '通常保留原占位，需配合 top 等']] } },
      { p: '定位偏移用 top/right/bottom/left，常配 z-index 控制重叠顺序（通常只对定位元素等有效）。绝对定位居中示例：.center { position:absolute; left:50%; top:50%; transform: translate(-50%, -50%); }；Flex 居中更简单：display:flex; justify-content:center; align-items:center;。' },
      { h: '响应式与媒体查询', code: '/* 移动优先：窄屏单列，宽屏两列 */\n.cards { display: grid; gap: 16px; grid-template-columns: 1fr; }\n@media (min-width: 720px) {\n  .cards { grid-template-columns: repeat(2, 1fr); }\n}' },
      { p: '响应式页面会随屏幕、窗口或设备特性调整布局。媒体查询 @media (min-width: 720px) { … } 表示视口宽度至少 720px 时应用；移动优先先写窄屏默认，再逐步增强。还需在 head 写 viewport meta，图片可设 max-width:100%; height:auto。Grid 用于二维行列，Flex 更适合一维导航、工具栏、卡片内部。' },
      { tip: '布局题优先级：普通排列先 Flex，等分网格用 Grid，独立覆盖层/徽标用 absolute，始终可见的返回顶部用 fixed。绝对定位参照找最近已定位祖先，不是“找父级”这么简单。' }
    ]
  },
  {
    id: 'w-08', subject: 'web', module: 'js', title: 'JavaScript 变量、类型与运算符', subtitle: '从第一行脚本到可预测的计算', minutes: 12, refs: ['web-syllabus','mdn-js'], practiceModule: 'js',
    summary: '掌握脚本引入、变量声明、七种数据类型要点、类型转换、相等比较和模板字符串。',
    objectives: ['区分 let、const、var 的作用域与重复声明', '判断常见 typeof 与真假值', '正确使用 ===、算术、逻辑与字符串操作'],
    blocks: [
      { h: '脚本怎么执行', code: '<script src="app.js" defer></script>\n<script>\n  let score = 92;\n  console.log(`你的得分是 ${score} 分`);\n</script>' },
      { p: 'JavaScript 是解释执行的脚本语言，浏览器内置引擎（如 V8）解析并运行。CSS 管表现，JavaScript 管逻辑与交互。外部脚本用 src 指向 .js 文件，标签内通常不再写代码；defer 让脚本下载后等文档解析完再按序执行，常放 head 中也可。' },
      { h: '声明与数据类型', ul: ['let：块级作用域，可重新赋值，同一作用域不能重复声明。', 'const：块级作用域，声明时必须初始化且不能重新绑定；绑定对象后属性仍可修改。', 'var：函数作用域，可重复声明，存在变量提升，现代代码较少用；不代表它在任何地方都是全局变量。', '原始类型常用：string、number、boolean、undefined、null、symbol、bigint；对象类型包括对象、数组、函数等。typeof 返回 "string"/"number"/"boolean"/"undefined"/"function"/"object" 等；注意 typeof null 为 "object"，typeof [] 也是 "object"。'] },
      { h: '类型转换与相等', code: 'console.log("3" + 2);      // "32"：+ 遇到字符串倾向拼接\nconsole.log("3" - 1);      // 2：- 等数学运算转数字\nconsole.log(5 == "5");     // true：先类型转换再比较\nconsole.log(5 === "5");    // false：类型不同直接不相等\nconsole.log(null == undefined);  // true\nconsole.log(null === undefined); // false\nNumber("42"); // 42    String(42); // "42"    Boolean(0); // false' },
      { p: '优先使用严格相等 === / !==。假值集合：false、0、-0、0n、""、null、undefined、NaN；其余值在条件上下文中为真，包括 "0"、[]、{}、函数。NaN 与任何值（包括自己）用 === 比较都不相等，可用 Number.isNaN(x)。' },
      { h: '运算符速记', ul: ['算术 + - * / % **；% 取余，** 幂运算；自增 ++ / 自减 -- 注意前置与后置的返回值不同。', '逻辑 &&（与，返回第一个假值或最后一个真值）、||（或，返回第一个真值或最后一个值）、!（取反）。', '空值合并 ??：仅当左侧为 null 或 undefined 时取右侧；可选链 ?. 在左侧为空时安全短路。', '模板字符串用反引号，${表达式} 插值，可保留换行；字符串可用单引号、双引号或反引号。'] },
      { tip: '常见选择题：typeof null === "object"；5 == "5" 为真而 5 === "5" 为假；"3"+2 为 "32"；const 不能重新绑定不等于对象内部冻结。' }
    ]
  },
  {
    id: 'w-09', subject: 'web', module: 'js', title: '分支、循环、函数与闭包', subtitle: '把重复逻辑封装成可复用的积木', minutes: 12, refs: ['web-syllabus','mdn-js'], practiceModule: 'js',
    summary: '会读会写 if、switch、for、while、函数与作用域链，并能预测 continue、break 和执行顺序。',
    objectives: ['正确写出多条件分支与循环条件', '区分 for、for...of、for...in、while、do...while 的适用场景', '理解函数参数、返回值、默认参数和闭包'],
    blocks: [
      { h: '分支：从窄到宽或从高到低', code: 'if (score >= 90) {\n  level = "优秀";\n} else if (score >= 60) {\n  level = "及格";\n} else {\n  level = "再努力";\n}\n\nswitch (day) {\n  case 1: name = "周一"; break;\n  case 2: name = "周二"; break;\n  default: name = "其他";\n}' },
      { p: 'if...else if 自上而下只执行第一个成立分支，条件顺序会影响结果。switch 把表达式与 case 值比较，匹配后从该位置向下执行，直到遇到 break 或结束；漏写 break 会“穿透”到下一个 case。三元表达式 condition ? A : B 适合简单二选一，不要堆叠到难读。' },
      { h: '循环：四件套', table: { headers: ['写法', '适用', '关键点'], rows: [['for (let i=0; i<n; i++)', '已知次数、按索引', '初始化；条件；更新；适合数组下标'], ['for...of', '遍历可迭代对象的值', '数组得到元素，字符串得到字符，不能直接遍历普通对象'], ['for...in', '遍历对象的可枚举属性名', '得到字符串键；数组下标也是字符串，不建议拿它遍历数组'], ['while', '先判断再执行', '初始条件假则一次也不执行'], ['do...while', '至少执行一次', '末尾分号可选；先执行循环体再条件判断']] } },
      { h: '中断控制', p: 'break 用于循环或 switch，立即结束所在最近一层循环/switch；continue 只结束当前这一轮循环的剩余语句，进入下一次迭代。二者都不能像“退出 if”那样使用。嵌套循环时 break 只退出最内层一层。' },
      { h: '函数、作用域与闭包', code: 'function sumEven(nums = []) {\n  let sum = 0;\n  for (const n of nums) {\n    if (n % 2 === 0) sum += n;\n  }\n  return sum;\n}\n\nfunction makeCounter() {\n  let n = 0;\n  return () => ++n;\n}\nconst counter = makeCounter();\ncounter(); // 1\ncounter(); // 2' },
      { p: '函数声明 function f(){} 可在声明前调用（有提升）；函数表达式 const f = function(){} 不会。形参少于实参时对应形参为 undefined；可用 = 默认值。没有 return 的函数返回 undefined。函数内声明的变量通常不影响外部。闭包是内部函数保留对外层函数局部变量的引用，即使外层已返回，这些变量仍随闭包存活。' },
      { tip: '读代码题先标初值，再按轮次列 i、判断、是否 continue/break、累加结果。for 循环常考 1～5 跳过 3 的累加；do...while 先做一次；闭包计数器每次调用共享同一个 n。' }
    ]
  },
  {
    id: 'w-10', subject: 'web', module: 'js', title: '数组、字符串、Math、Date 与 JSON', subtitle: '内置对象是写操作题的工具箱', minutes: 14, refs: ['web-syllabus','mdn-js'], practiceModule: 'js',
    summary: '按“要处理的是列表、文本、数字、日期还是数据交换”来回忆方法和返回值。',
    objectives: ['熟练使用数组常用方法与三种高阶操作', '区分字符串 slice/substring 等常见方法', '掌握 Math、Date、JSON 高频考点'],
    blocks: [
      { h: '数组：创建、读写与变化', code: 'const a = [1, 2, 3];\na.length;           // 3\na.push(4);          // 末尾加，返回新长度\na.pop();            // 删除并返回末尾\na.unshift(0);       // 开头加\na.slice(0, 2);      // [1,2]，不修改原数组\na.splice(1, 1, 9);  // 从下标1删除1个并插入9，修改原数组\n[1,2,3,4].filter(x => x > 1).map(x => x * 2); // [4,6,8]' },
      { p: '数组索引从 0 开始，length 是元素个数，最后一个下标是 length-1。map 一一映射返回等长新数组；filter 按条件保留元素返回新数组；reduce 把数组合并成一个值；forEach 对每项执行但返回 undefined 且不负责链式返回。find 返回第一个满足条件的元素，some/every 返回布尔值。' },
      { h: '字符串：位置与切片', table: { headers: ['表达式', '结果', '要点'], rows: [['"hello".length', '5', '字符个数'], ['"hello".charAt(1)', '"e"', '下标1'], ['"hello"[1]', '"e"', '方括号访问'], ['"hello".slice(1, 4)', '"ell"', '含头不含尾，支持负索引'], ['"hello".substring(1, 4)', '"ell"', '含头不含尾，负数按0处理，可自动交换起止'], ['"  hi  ".trim()', '"hi"', '去两端空白，不改原串'], ['"a,b,c".split(",")', '["a","b","c"]', '按分隔符切成数组'], ['"book".toUpperCase()', '"BOOK"', '转大写；toLowerCase 转小写'], ['"abc".indexOf("b")', '1', '找到返回首次下标，否则 -1'], ['"ha".repeat(3)', '"hahaha"', '重复']] } },
      { p: '字符串不可变：所有修改方法都返回新串，不会原地改原字符串。模板字符串用反引号；+ 可拼接；slice 的结束下标本身不包含，常用 str.slice(-4) 取末四位。' },
      { h: 'Math、Number 与 Date', ul: ['Math.round(x) 四舍五入到整数；Math.floor(x) 向下取整（-1.2 → -2）；Math.ceil(x) 向上（-1.2 → -1）；Math.trunc(x) 向零截断（-1.2 → -1）。', 'Math.max(...arr) / Math.min 返回最值；Math.random() 返回 [0,1) 的伪随机数；Math.abs 绝对值；Math.pow 或 ** 幂。', 'Number.prototype.toFixed(n) 返回保留 n 位小数的字符串，注意它用于显示；parseInt 解析整数、parseFloat 解析浮点数，parseInt("12px") 得 12。', 'Date：new Date() 当前时间；getFullYear() 四位年；getMonth() 返回 0～11；getDate() 为月内日期 1～31；getDay() 星期 0 为周日；getHours 等取时分秒。'] },
      { h: 'JSON：数据交换的文本格式', code: 'const user = { name: "小鲸", scores: [88, 95], active: true };\nconst text = JSON.stringify(user);\n// {\'name\':\'小鲸\',...} 实际 text 为合法 JSON 字符串\nconst copy = JSON.parse(text);\nconsole.log(copy.name); // 小鲸\n// JSON.parse 遇到不合法 JSON 会抛 SyntaxError，实际可 try...catch' },
      { p: 'JSON 支持对象、数组、字符串、数字、布尔值和 null；键必须用双引号字符串。undefined、函数、Symbol 作为对象属性会被 stringify 忽略；Date 等经 toJSON 序列化为字符串。JSON.stringify 用于“值 → 文本”，JSON.parse 用于“文本 → 值”。' },
      { tip: '读方法题抓返回值：slice/filter/map 返回新结果不修改原数据；splice/sort/push 等常原地修改。Math.floor 负数更小；getMonth 的 0 是陷阱；JSON.stringify 后不能直接点属性访问。' }
    ]
  },
  {
    id: 'w-11', subject: 'web', module: 'js', title: 'DOM：把数据变成页面', subtitle: '查询、创建、修改、删除与事件', minutes: 12, refs: ['web-syllabus','mdn-js'], practiceModule: 'js',
    summary: 'DOM 是 HTML 文档的树形对象表示。学会选元素、改内容与样式、创建和追加节点，就能完成操作题大半。',
    objectives: ['区分 getElementById、querySelector、querySelectorAll', '正确选择 textContent、innerHTML、value、classList', '会用 createElement、appendChild、remove 修改节点'],
    blocks: [
      { h: 'DOM 树与节点关系', p: '浏览器把 HTML 解析成 Document 对象，html、head、body 以及各标签、文本等都是节点。元素之间是父子、兄弟关系。document 是 JavaScript 访问页面的入口，DOM 操作必须在目标元素已经解析后执行，可把 script 放 body 末尾或使用 defer。' },
      { h: '选择元素：常用四种', code: 'const title = document.getElementById("title"); // 单个 Element 或 null\nconst first = document.querySelector(".card"); // 第一个匹配的元素或 null\nconst all = document.querySelectorAll(".card"); // 静态 NodeList，可 forEach\nconst btns = document.getElementsByClassName("btn"); // 动态 HTMLCollection\nconst links = document.getElementsByTagName("a");' },
      { p: 'querySelector 使用完整 CSS 选择器语法：#id、.class、"nav a"、input[name="q"] 等，取第一个；querySelectorAll 取所有匹配并返回静态 NodeList。getElementById 只接收 id 字符串，不带 #。NodeList 可用 forEach 或 for...of；旧式 HTMLCollection 通常需要转数组或按下标遍历。' },
      { h: '读内容、改内容、改样式', table: { headers: ['属性 / 方法', '用途'], rows: [['element.textContent', '读取或设置纯文本内容；保留换行与空白，不解析 HTML'], ['element.innerHTML', '读取或设置元素内部 HTML，可解析标签；不要拼接不可信用户输入'], ['input.value / textarea.value / select.value', '读写表单控件当前值'], ['element.classList.add/remove/toggle("active")', '增删切换 class 而不用直接覆盖 className'], ['element.style.color = "red"', '改行内样式；CSS 多属性更推荐切换 class'], ['element.getAttribute / setAttribute / removeAttribute', '读写移除属性'], ['element.dataset.id', '读写 data-id 这样的自定义数据属性'], ['element.hidden = true / element.disabled = true', '隐藏元素 / 禁用控件']] } },
      { h: '创建、插入与删除', code: 'const li = document.createElement("li");\nli.textContent = "复习 DOM"; // 文本用 textContent，防注入\nli.classList.add("task");\nlist.appendChild(li);            // 追加为最后一个子节点\n// list.prepend(li);             // 插到最前\n// li.remove();                 // 删除自己\n// parent.replaceChildren();    // 清空全部子节点（现代浏览器）' },
      { p: '通过 innerHTML = "" 清空也可用，但 replaceChildren 更直接。插入 HTML 文本应优先 textContent；若确需解析可控 HTML 再用 innerHTML。遍历查询结果时，没有子节点的元素 textContent 是空串，不要误把 getElementById 结果当数组。' },
      { tip: '高频错误：getElementsByClassName 写多个类要空格分隔；querySelectorAll 返回 NodeList 不是数组；取输入框值用 value 而不是 innerText；真实用户输入展示到页面用 textContent 避免 XSS。' }
    ]
  },
  {
    id: 'w-12', subject: 'web', module: 'js', title: '事件、BOM、定时器与异步入门', subtitle: '用户一操作，页面就回应', minutes: 14, refs: ['web-syllabus','mdn-js'], practiceModule: 'js',
    summary: '把 addEventListener、常见事件、事件冒泡、BOM 对象和定时器连成交互操作题的解题框架。',
    objectives: ['正确注册与移除事件处理函数', '区分 focus/blur、click/input/change/submit 等事件', '掌握 window、location、history、navigator、定时器与同步/异步输出顺序'],
    blocks: [
      { h: '事件三要素：谁、什么时候、做什么', code: 'const btn = document.getElementById("calcBtn");\nbtn.addEventListener("click", function (event) {\n  event.preventDefault(); // 阻止默认行为；用于某些场景\n  const n = Number(document.getElementById("price").value);\n  document.getElementById("out").textContent = `总计：${n * 2} 元`;\n});\n\n// 移除需要同一函数引用：btn.removeEventListener("click", handler);' },
      { p: '事件是用户或浏览器发生的动作。常见鼠标事件 click、dblclick、mouseover、mouseout（鼠标经过/离开，会受子元素影响）、mouseenter、mouseleave；键盘 keydown、keyup、keypress；表单 focus 获得焦点、blur 失去焦点、input 值变化、change 提交/确认改变；表单提交 submit；文档加载 DOMContentLoaded/load；滚动 scroll、窗口尺寸 resize。' },
      { h: '事件对象与传播', ul: ['监听函数接收 event 对象：event.target 是实际触发事件的最深元素，currentTarget 是当前执行监听器的元素；event.preventDefault() 阻止链接跳转、表单提交等浏览器默认动作（并非所有事件都可取消）。', '事件流分为捕获、目标、冒泡。DOM0 的 onclick 和 addEventListener(..., false) 默认在冒泡阶段处理。从子元素向外逐层触发，可在父元素用事件委托统一处理多个动态子项。', 'event.stopPropagation() 停止继续传播；return false 在 addEventListener 中不能像内联 onclick 那样通用地阻止默认行为，应调用 preventDefault。'] },
      { h: 'BOM：浏览器窗口对象模型', table: { headers: ['对象 / API', '常用成员'], rows: [['window', '全局对象，浏览器窗口；方法 alert、confirm、prompt、open、close、setTimeout、setInterval；scrollTo 等'], ['navigator', 'appName、userAgent、language、onLine 等客户端与浏览器信息；不应只依赖 UA 做精确能力判断'], ['location', 'href 当前地址、hostname、port、pathname、search、hash；assign/replace/reload；修改 href 可导航'], ['history', 'length；back()、forward()、go(n)'], ['screen', 'width、height、availWidth 等屏幕信息'], ['document', 'BOM 中重要对象，也是 DOM 入口；cookie、title、getElementById 等'], ['localStorage / sessionStorage', 'setItem、getItem、removeItem、clear；只存字符串，前者近似持久、后者标签页会话']] } },
      { h: '定时器与执行顺序', code: 'console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");\n// 输出：A D C B' },
      { p: 'setTimeout(fn, ms) 延迟后执行一次，返回数值 id，可 clearTimeout(id) 取消；setInterval(fn, ms) 周期执行直到 clearInterval(id)。同步代码先执行；Promise.then 等微任务在当前同步代码后、下一轮定时器宏任务前运行；setTimeout(fn,0) 也不是立即执行，而要排队。' },
      { tip: '操作题常用套路：查询元素 → 绑定事件 → 读取 value → 计算/校验 → 更新 textContent/innerHTML → 必要时 preventDefault 或 alert。鼠标悬停变色可用 CSS :hover，也可用 mouseenter/mouseleave 修改 style/class。' }
    ]
  },
  {
    id: 'w-13', subject: 'web', module: 'dynamic', title: '动态网页的六种面孔', subtitle: 'JSP、Servlet、ASP.NET、PHP、AJAX 一次理清', minutes: 14, refs: ['web-syllabus','mdn-http'], practiceModule: 'dynamic',
    summary: '大纲对动态技术只要求基本概念与原理。抓住“谁运行、在哪运行、生成什么、怎么交互”就不会混。',
    objectives: ['区分静态页面与动态页面、客户端脚本与服务端技术', '识记 Servlet/JSP、ASP.NET、PHP 的基本定位', '理解 AJAX 异步交换与局部更新的意义'],
    blocks: [
      { h: '先分清“动态”的两种语境', ul: ['内容动态：网页可根据请求参数、时间、数据库或用户操作生成不同内容。前后端都可以让页面“动起来”。', '视觉动态：GIF、CSS 动画、JavaScript 轮播、滚动字幕等。视觉上会动不等于采用服务端动态网页技术；静态页面也可嵌入 CSS/JS。', '静态文件常见扩展名 .html/.htm；服务端动态页面可由 .jsp、.aspx、.php、Servlet 映射路径等提供。实际静态外壳可以调用接口呈现动态数据，因此不能只凭扩展名机械判断。'] },
      { h: '六项逐一击破', table: { headers: ['技术', '运行位置与语言', '核心记忆'], rows: [['Servlet', '服务器端 Java 程序，由 Servlet 容器管理', '接收 HTTP 请求、处理、输出响应；偏控制器/业务逻辑'], ['JSP', '服务器端 JavaServer Pages，模板中含 HTML 与 Java/JSP 元素', '最终由容器处理；常编译为 Servlet；适合视图模板，不是浏览器直接跑 Java'], ['ASP.NET', '微软服务端 Web 开发框架，运行在 .NET、常配 IIS', '页面常见 .aspx；可用 C#、VB.NET 等，不是只支持 C#；不是纯客户端技术'], ['PHP', '服务器端脚本语言，常配 Apache/Nginx 等与 MySQL 等数据库', 'PHP 引擎解释执行，浏览器收到结果而非源码；适合生成 HTML/JSON'], ['AJAX', 'Asynchronous JavaScript and XML，浏览器端异步通信方法', '用 XMLHttpRequest 或 Fetch 在后台与服务器交换数据，更新局部 DOM，无需整页刷新；不限于 XML，常用 JSON'], ['Cookie / Session', '会话状态辅助机制，不是动态页面语言', 'Cookie 存浏览器，Session 主要存服务器；常配合登录购物车']] } },
      { h: 'AJAX 的请求—更新链路', p: '以异步提交评论为例：用户点击按钮 → JavaScript 阻止整页提交 → Fetch 将内容发送给服务器接口 → 服务器处理后返回 JSON → JavaScript 解析响应并用 DOM 把新评论添加到列表。页面其他部分保持不变，动作可以在后台进行，所以体验更流畅。' },
      { h: '一张判断表', table: { headers: ['题干关键词', '优先选'], rows: [['嵌入 Java 代码的 HTML 模板、由容器处理', 'JSP'], ['Java 类、doGet/doPost、处理请求响应', 'Servlet'], ['C#/VB.NET、.NET、IIS、.aspx', 'ASP.NET'], ['服务器端脚本、常与 MySQL 搭配', 'PHP'], ['异步请求、局部刷新、XMLHttpRequest / Fetch', 'AJAX'], ['纯视觉滚动字幕、CSS 动画', '不等于服务端动态网页']] } },
      { tip: '此部分为 8 分左右级别概念记忆，不必现在搭 Tomcat 或 IIS。把每项的一句话定位和运行位置说清，遇到“ASP.NET 只能用 C#”“JSP 在浏览器运行”“AJAX 仅支持 XML”这类绝对表述要警惕。' }
    ]
  }
];
