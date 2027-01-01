// Web程序设计 · 原创题库（74 题）
// 范围据《二级Web程序设计考试大纲（2025年版）》，不冒充官方真题。
export default [
  // ── Web 技术基础（10） ──
  {
    id: 'w-bas-01', subject: 'web', module: 'web-basics', difficulty: 1,
    stem: 'DNS（域名系统）在用户访问网站时主要完成什么工作？',
    options: ['把域名解析为对应的 IP 地址', '把网页源代码编译为机器码', '为浏览器渲染 CSS 动画', '对 HTTP 响应正文进行加密'],
    answer: 0,
    explanation: '用户更容易记住域名，而网络寻址使用 IP 地址。DNS 的核心作用之一就是把域名解析为 IP 地址；加密与渲染分别由其他机制完成。'
  },
  {
    id: 'w-bas-02', subject: 'web', module: 'web-basics', difficulty: 1,
    stem: '在地址 http://www.example.com:8080/news/list.html 中，协议、主机名和端口依次是？',
    options: ['http、8080、www.example.com', 'www.example.com、http、8080', 'http、www.example.com、8080', '8080、www.example.com、http'],
    answer: 2,
    explanation: 'URL 的常见结构为“协议://主机名:端口/路径”。这里协议是 http，主机名是 www.example.com，冒号后的 8080 是端口号。'
  },
  {
    id: 'w-bas-03', subject: 'web', module: 'web-basics', difficulty: 1,
    stem: '在浏览器—服务器（B/S）工作模式中，下列描述正确的是？',
    options: ['浏览器发送请求，服务器处理后返回响应', '服务器主动把全部数据推给浏览器，无需请求', '浏览器只负责显示，无法运行任何脚本', '一个网页只能来自一个主机上的一个文件'],
    answer: 0,
    explanation: '典型 Web 交互由浏览器（客户端）发起 HTTP 请求，服务器处理并返回响应，浏览器解析 HTML、CSS、脚本等并呈现页面。'
  },
  {
    id: 'w-bas-04', subject: 'web', module: 'web-basics', difficulty: 1,
    stem: '构成 Web 前端页面的三项核心技术，各自的主要职责是？',
    options: ['HTML 负责行为，CSS 负责结构，JavaScript 负责表现', 'HTML 负责结构，CSS 负责表现，JavaScript 负责行为', 'HTML 负责表现，CSS 负责结构，JavaScript 负责数据存储', 'HTML 负责数据库，CSS 负责行为，JavaScript 负责结构'],
    answer: 1,
    explanation: 'HTML 用元素定义内容结构，CSS 控制布局与视觉表现，JavaScript 处理交互和行为逻辑。三者可以协作，但职责侧重点不同。'
  },
  {
    id: 'w-bas-05', subject: 'web', module: 'web-basics', difficulty: 1,
    stem: '关于 IP 地址与域名，下列说法正确的是？',
    options: ['IP 地址只能由 DNS 使用', '域名就是计算机的物理地址', '同一个域名在任何时刻都只能解析到一个 IP 地址', '域名是便于人记忆的标识，需要通过 DNS 解析为 IP 地址'],
    answer: 3,
    explanation: '域名是层次化的易记名称；DNS 可把一个域名解析到一个或多个 IP 地址，还可用于负载均衡、故障转移等，所以并非永远只对应一个 IP。'
  },
  {
    id: 'w-bas-06', subject: 'web', module: 'web-basics', difficulty: 2,
    stem: '在 URL “https://shop.example/search?q=book&page=2#results” 中，查询字符串是？',
    options: ['https', 'shop.example', 'q=book&page=2', 'results'],
    answer: 2,
    explanation: '问号后的 q=book&page=2 是查询字符串（query string），用于向服务器传递参数；#results 是片段标识符，通常只在浏览器端定位页面位置。'
  },
  {
    id: 'w-bas-07', subject: 'web', module: 'web-basics', difficulty: 1,
    stem: 'HTTPS 默认使用的端口号是？',
    options: ['21', '80', '443', '3306'],
    answer: 2,
    explanation: 'HTTPS 默认端口为 443，HTTP 默认端口为 80；HTTPS 通过 TLS 为 HTTP 通信提供加密、完整性校验和服务器身份认证。'
  },
  {
    id: 'w-bas-08', subject: 'web', module: 'web-basics', difficulty: 2,
    stem: '下列技术中，主要在浏览器端运行、用于实现页面交互的是？',
    options: ['JavaScript', 'JSP', 'Servlet', 'PHP'],
    answer: 0,
    explanation: 'JavaScript 由浏览器中的引擎执行；JSP、Servlet 和 PHP 都是服务端动态网页技术，代码在服务器端处理后把结果发送给浏览器。'
  },
  {
    id: 'w-bas-09', subject: 'web', module: 'web-basics', difficulty: 1,
    stem: '浏览器打开某个网页时，下列说法正确的是？',
    options: ['浏览器只需接收一个 HTML 文件，不会请求图片和 CSS', '浏览器解析 HTML 时可能继续请求 CSS、脚本、图片等子资源', '服务器解析 CSS 后把样式绘制成截图发给浏览器', '浏览器把 HTML 自动编译成 HTTP 状态码'],
    answer: 1,
    explanation: '完整页面通常由多个资源组成。浏览器获得 HTML 后解析文档、构建 DOM，并按照内容请求样式表、脚本、图片等资源，最后完成布局绘制。'
  },
  {
    id: 'w-bas-10', subject: 'web', module: 'web-basics', difficulty: 1,
    stem: '下列哪一项属于 Web 客户端？',
    options: ['用户电脑上的浏览器', '保存网页文件的 Nginx 服务器', '负责生成 JSP 的 Java 程序', '存放数据的数据库服务器'],
    answer: 0,
    explanation: '浏览器位于用户一侧，代表用户向 Web 服务器发起请求并接收响应，是典型的 Web 客户端软件。'
  },

  // ── HTTP 协议基础（10） ──
  {
    id: 'w-http-01', subject: 'web', module: 'http', difficulty: 1,
    stem: '下面是一个 HTTP 请求报文的首行：“GET /index.html HTTP/1.1”。其中“GET”表示？',
    options: ['请求方法', '请求的资源路径', 'HTTP 版本', '服务器域名'],
    answer: 0,
    explanation: '请求行由“方法 + 请求目标 + HTTP 版本”组成。GET 是请求方法，/index.html 是请求目标，HTTP/1.1 是协议版本。'
  },
  {
    id: 'w-http-02', subject: 'web', module: 'http', difficulty: 1,
    stem: '使用 GET 方法提交表单时，表单数据通常附加在哪里？',
    options: ['响应报头中', '请求体的末尾', 'URL 的查询字符串中', 'Cookie 的 HttpOnly 属性中'],
    answer: 2,
    explanation: 'GET 的典型用法是把查询数据编码后附在 URL 的问号之后，例如 search?q=web。POST 则通常把数据放在请求体中；GET 不应被设计为有副作用的操作。'
  },
  {
    id: 'w-http-03', subject: 'web', module: 'http', difficulty: 1,
    stem: '浏览器请求的资源不存在时，服务器最可能返回的状态码是？',
    options: ['200', '301', '404', '500'],
    answer: 2,
    explanation: '404 Not Found 表示服务器找不到请求的资源；200 表示成功，301 表示永久重定向，500 表示服务器内部错误。'
  },
  {
    id: 'w-http-04', subject: 'web', module: 'http', difficulty: 2,
    stem: '如果服务器返回状态码 304，其通常含义是？',
    options: ['请求资源已被永久移动到新位置', '服务器要求用户重新登录', '资源未修改，客户端可使用缓存副本', '服务器成功创建了一个新资源'],
    answer: 2,
    explanation: '304 Not Modified 通常出现在带条件的 GET 或 HEAD 请求中，表示资源自客户端缓存版本以来没有修改，可以继续使用缓存。'
  },
  {
    id: 'w-http-05', subject: 'web', module: 'http', difficulty: 2,
    stem: 'HTTP 响应头 Content-Type: text/html; charset=UTF-8 的主要作用是？',
    options: ['指定服务器域名', '说明响应正文的媒体类型和字符编码', '设置缓存有效期', '规定请求允许使用的 HTTP 方法'],
    answer: 1,
    explanation: 'Content-Type 告知客户端正文的数据类型（MIME 类型）；text/html 是类型，charset=UTF-8 指定字符编码。缓存时长通常由 Cache-Control 等字段控制。'
  },
  {
    id: 'w-http-06', subject: 'web', module: 'http', difficulty: 2,
    stem: '多个不同域名部署在同一台 IP 地址的 Web 服务器上时，HTTP/1.1 客户端主要用哪个请求头指明要访问的站点？',
    options: ['Host', 'Referer', 'User-Agent', 'Accept-Language'],
    answer: 0,
    explanation: 'HTTP/1.1 的请求需要 Host 头指明目标主机（必要时含端口），服务器可据此在一台 IP 上区分多个虚拟主机。User-Agent 描述客户端，Referer 表示来源页面。'
  },
  {
    id: 'w-http-07', subject: 'web', module: 'http', difficulty: 2,
    stem: '服务器要在浏览器端保存会话标识，通常使用下列哪个响应头？',
    options: ['Accept', 'Cookie', 'Set-Cookie', 'Content-Length'],
    answer: 2,
    explanation: 'Set-Cookie 是响应头，服务器用它向用户代理下发 Cookie；之后浏览器会在符合条件的请求中使用 Cookie 请求头回传。Accept 用于内容协商。'
  },
  {
    id: 'w-http-08', subject: 'web', module: 'http', difficulty: 2,
    stem: '用户已经通过身份验证，但访问一个其无权查看的管理页面，服务器通常返回？',
    options: ['401', '403', '404', '302'],
    answer: 1,
    explanation: '401 Unauthorized 通常表示缺少有效认证凭据，需要认证；403 Forbidden 表示服务器理解请求但拒绝授权访问。实际系统有时为避免泄露资源是否存在而返回 404，但常规语义应选 403。'
  },
  {
    id: 'w-http-09', subject: 'web', module: 'http', difficulty: 2,
    stem: 'HTTP 本身是无状态协议，网站需要识别同一用户的连续请求时，常用的解决方式是？',
    options: ['为每个请求重新分配一个新的 IP 地址', '把全部状态都保存在 URL 的协议名中', '使用 Cookie 或 Session 等会话机制关联多次请求', '将 GET 请求改成 HTML 标签'],
    answer: 2,
    explanation: 'HTTP 不自动记住上一次请求的上下文。Cookie 可在浏览器端保存少量标识，Session 通常在服务器端保存会话数据，两者常配合维持用户登录、购物车等状态。'
  },
  {
    id: 'w-http-10', subject: 'web', module: 'http', difficulty: 2,
    stem: '关于 HTTP 的 HEAD 方法，下列说法正确的是？',
    options: ['返回的资源正文与 GET 一样完整', '服务器只返回状态行和头信息，不返回正文', '用于删除服务器上的目标资源', '只能用于发送 HTML 表单'],
    answer: 1,
    explanation: 'HEAD 与 GET 相似，但响应不应包含消息正文，常用于只检查资源是否存在、查看 Content-Length 或 Last-Modified 等元信息。DELETE 才是常见的删除方法。'
  },

  // ── HTML（14） ──
  {
    id: 'w-htm-01', subject: 'web', module: 'html', difficulty: 1,
    stem: 'HTML5 文档开头通常应写入哪条文档类型声明？',
    options: ['<!DOCTYPE html>', '<!DOCTYPE HTML5>', '<?html version="5"?>', '<meta doctype="html">'],
    answer: 0,
    explanation: 'HTML5 的文档类型声明是 <!DOCTYPE html>，不区分大小写，写在文档最前面，用来告诉浏览器按标准模式渲染页面。'
  },
  {
    id: 'w-htm-02', subject: 'web', module: 'html', difficulty: 1,
    stem: '在标准 HTML 文档中，显示在浏览器标签页上的页面标题应由哪个元素定义？',
    options: ['<h1>', '<title>', '<header>', '<caption>'],
    answer: 1,
    explanation: '<title> 位于 <head> 内，设置浏览器标签页、收藏夹等显示的文档标题；<h1> 是正文最高级标题，<header> 是页眉区域，<caption> 是表格标题。'
  },
  {
    id: 'w-htm-03', subject: 'web', module: 'html', difficulty: 1,
    stem: '若网页中的中文出现乱码，可在文档头部加入哪条声明来指定 UTF-8 编码？',
    options: ['<meta charset="UTF-8">', '<charset>UTF-8</charset>', '<link encoding="UTF-8">', '<body charset="UTF-8">'],
    answer: 0,
    explanation: '<meta charset="UTF-8"> 声明文档的字符编码。实际保存文件时也应使用一致的编码，二者不匹配才容易乱码。'
  },
  {
    id: 'w-htm-04', subject: 'web', module: 'html', difficulty: 1,
    stem: '要创建一个点击后给 support@example.com 发邮件的链接，正确写法是？',
    options: ['<a href="support@example.com">联系</a>', '<a href="mailto:support@example.com">联系</a>', '<email>support@example.com</email>', '<a mailto="support@example.com">联系</a>'],
    answer: 1,
    explanation: '邮件链接使用 mailto: 伪协议，格式为 <a href="mailto:support@example.com">联系</a>；普通邮件地址本身不是有效的相对 URL。'
  },
  {
    id: 'w-htm-05', subject: 'web', module: 'html', difficulty: 1,
    stem: '关于 <img> 元素的 alt 属性，下列说法正确的是？',
    options: ['它是图片地址的唯一定位方式', '它用来设置图片的显示宽度', '它提供替代文本，在图片无法显示或读屏时仍可了解图片含义', '它使图片自动播放循环动画'],
    answer: 2,
    explanation: '图片地址写在 src 中，alt 是不能显示图片时的替代文本，有助于无障碍阅读和搜索引擎理解。装饰性图片可用空 alt，但应有明确意图。'
  },
  {
    id: 'w-htm-06', subject: 'web', module: 'html', difficulty: 2,
    stem: '在 HTML 表格中，要让某个单元格横向跨两列，应在该单元格的标签中设置？',
    options: ['rowspan="2"', 'colspan="2"', 'span="2"', 'cross="2"'],
    answer: 1,
    explanation: 'colspan 指定单元格横跨的列数，rowspan 指定纵跨的行数。常见结构是 <tr> 行、<th> 表头单元格、<td> 数据单元格。'
  },
  {
    id: 'w-htm-07', subject: 'web', module: 'html', difficulty: 1,
    stem: '要列出依次编号的“步骤一、步骤二、步骤三”，应使用哪组元素？',
    options: ['<ul> 与 <li>', '<ol> 与 <li>', '<dl> 与 <dt>', '<table> 与 <tr>'],
    answer: 1,
    explanation: '<ol> 是有序列表，适合有先后或次序的项目；<ul> 是无序列表；<dl> 的常见内容是术语 dt 与描述 dd。'
  },
  {
    id: 'w-htm-08', subject: 'web', module: 'html', difficulty: 2,
    stem: '一个表单希望把数据交给 /login 路径处理，并采用较适合提交较多数据的请求方式，应如何设置？',
    options: ['<form action="/login" method="post">', '<form href="/login" method="get">', '<form target="/login" method="put">', '<form url="/login" method="head">'],
    answer: 0,
    explanation: '表单的 action 指定提交地址，method 指定 HTTP 方法（常用 get 或 post）。HTML 表单标准支持 get 与 post，不应使用 head 或 put 作为表单 method。'
  },
  {
    id: 'w-htm-09', subject: 'web', module: 'html', difficulty: 1,
    stem: '表单中有 <label for="mail">邮箱</label> 和 <input id="mail" type="email">。label 的 for 值应等于？',
    options: ['输入框的 name 值', '关联控件的 id 值', '表单的 action 值', '输入框的 type 值'],
    answer: 1,
    explanation: 'label 的 for 属性要与目标控件的 id 相同，才能建立关联；点击标签时浏览器会把焦点移到对应控件。name 主要用于向服务器提交键值对。'
  },
  {
    id: 'w-htm-10', subject: 'web', module: 'html', difficulty: 2,
    stem: '关于 HTML 表单输入控件，下列说法正确的是？',
    options: ['type="checkbox" 的选项必须全部同名且只能选一个', 'type="password" 会安全地加密密码，不应使用 HTTPS', 'type="submit" 是多行文本输入区域', 'type="radio" 的同名选项通常只能选一个，type="checkbox" 可多选'],
    answer: 3,
    explanation: '单选框 radio 靠相同的 name 分组实现互斥；复选框 checkbox 可以同时勾选多个。type="password" 只遮蔽显示，传输安全仍需要 HTTPS。'
  },
  {
    id: 'w-htm-11', subject: 'web', module: 'html', difficulty: 1,
    stem: '要提供一个可以输入多行文字、“留言内容”能换行的表单区域，应使用？',
    options: ['<input type="text">', '<textarea rows="4" cols="30"></textarea>', '<input type="password">', '<select multiple></select>'],
    answer: 1,
    explanation: '<input type="text"> 是单行文本框；<textarea> 用于多行文本，默认值写在开始与结束标签之间，可用 rows、cols 或 CSS 调整大小。'
  },
  {
    id: 'w-htm-12', subject: 'web', module: 'html', difficulty: 1,
    stem: '要制作一个“选择所在城市”的下拉列表，正确的结构是？',
    options: ['<select><option>成都</option><option>重庆</option></select>', '<input><option>成都</option></input>', '<dropdown><li>成都</li></dropdown>', '<select><input>成都</input></select>'],
    answer: 0,
    explanation: '<select> 定义下拉列表，每个可选项目用 <option> 表示；给 select 设置 name，给 option 设置 value 可用于表单提交。'
  },
  {
    id: 'w-htm-13', subject: 'web', module: 'html', difficulty: 2,
    stem: '下列 HTML 元素中，默认通常作为块级元素显示的是？',
    options: ['<span> 与 <a>', '<div> 与 <p>', '<strong> 与 <em>', '<img> 与 <input>'],
    answer: 1,
    explanation: 'div、p、h1～h6、ul、ol、table 等默认通常是块级元素；span、a、strong、em、img、input 等通常按行内元素显示。CSS 的 display 可以改变其显示类型。'
  },
  {
    id: 'w-htm-14', subject: 'web', module: 'html', difficulty: 1,
    stem: '关于 HTML 元素的 id 与 class，下列说法正确的是？',
    options: ['同一文档中 id 应唯一，同一个 class 可以用于多个元素', '一个元素只能有一个 class，而 id 可以随意重复', 'id 只能用于 CSS，不能用于 JavaScript 获取元素', 'class 名称必须以数字开头'],
    answer: 0,
    explanation: 'id 标识文档中的唯一元素，常用于锚点、标签关联与脚本查找；class 是对多个元素分组以便套用样式的名称，一个元素可通过空格写多个 class。'
  },

  // ── CSS（14） ──
  {
    id: 'w-css-01', subject: 'web', module: 'css', difficulty: 1,
    stem: '下列哪一条是合法的 CSS 规则？',
    options: ['p: color = red;', 'p { color: red; }', '{ p { color: red } }', 'p(color:red)'],
    answer: 1,
    explanation: 'CSS 的基本语法是“选择器 { 属性: 值; }”。选择器 p 选中段落，color 是属性，red 是值，多个声明之间用分号分隔。'
  },
  {
    id: 'w-css-02', subject: 'web', module: 'css', difficulty: 1,
    stem: '要让一个独立文件 style.css 作用于当前 HTML 页面，常用写法是？',
    options: ['<style src="style.css"></style>', '<link rel="stylesheet" href="style.css">', '<script src="style.css"></script>', '<a href="style.css" rel="css">'],
    answer: 1,
    explanation: '<link rel="stylesheet" href="style.css"> 通常放在 head 中引入外部样式表；<style> 元素内部直接写 CSS 规则，不使用 src。'
  },
  {
    id: 'w-css-03', subject: 'web', module: 'css', difficulty: 1,
    stem: '要选中所有 class 为 “card” 的元素，应使用哪个选择器？',
    options: ['#card', '.card', 'card', '*card'],
    answer: 1,
    explanation: '类选择器以点号开头，.card 选中 class="card" 的所有元素；#card 选中 id="card" 的元素；card 是类型选择器，选择 <card> 标签。'
  },
  {
    id: 'w-css-04', subject: 'web', module: 'css', difficulty: 2,
    stem: 'CSS 选择器 “.nav a” 的含义是？',
    options: ['紧跟在 .nav 后面的所有 a 元素', 'class 含 nav 的元素本身', '位于 class 为 nav 的元素内部的所有后代 a 元素', 'id 为 nav 的元素内部的所有 a 元素'],
    answer: 2,
    explanation: '.nav a 是后代选择器：先匹配 class="nav" 的元素，再匹配它内部所有层级的 a 后代。若只想找直接子元素，应写 .nav > a；相邻兄弟用 +。'
  },
  {
    id: 'w-css-05', subject: 'web', module: 'css', difficulty: 2,
    stem: '以下四个选择器作用于同一个段落元素，在不考虑 !important 且同等来源的情况下，通常哪个优先级最高？',
    options: ['p', '.tip', '#intro', 'p.tip'],
    answer: 2,
    explanation: '同一作者样式的常规优先级按（ID 数、类/属性/伪类数、类型/伪元素数）比较。#intro 有一个 ID，优先级高于组合选择器 p.tip、单个类 .tip 和类型 p。规则权重相同时才由书写顺序决定。'
  },
  {
    id: 'w-css-06', subject: 'web', module: 'css', difficulty: 2,
    stem: 'CSS 标准盒模型（box-sizing: content-box）下，一个元素的可见外边框之间所占的宽度由哪些部分组成？',
    options: ['只有 content，padding 和 border 不占空间', 'content + padding + border，margin 是盒子外侧的空间', 'content + margin + border，padding 在盒外', 'content + padding + border + margin，四者都在边框以内'],
    answer: 1,
    explanation: '标准盒模型中设置 width 只指定内容区域的宽度，实际占用宽度为 content + 左右 padding + 左右 border（+ 左右 margin 为占位总宽）。设置 box-sizing: border-box 后，width 包含 padding 与 border。'
  },
  {
    id: 'w-css-07', subject: 'web', module: 'css', difficulty: 2,
    stem: '设置 box-sizing: border-box 后，width: 200px 的元素在增加内边距时通常会怎样？',
    options: ['总渲染宽度仍为 200px，内容区域相应缩小', '总渲染宽度在 200px 基础上再增加内边距的两倍', '内边距被浏览器忽略', '元素变得不占文档流空间'],
    answer: 0,
    explanation: 'border-box 把 padding 和 border 算在给定 width 内，因此内边距增大时内容区会缩小，整体宽度仍为 200px（不把 margin 算入）。'
  },
  {
    id: 'w-css-08', subject: 'web', module: 'css', difficulty: 1,
    stem: 'CSS 声明 “margin: 10px 20px;” 表示？',
    options: ['上 10px、下 20px，左右为 0', '上下外边距 10px，左右外边距 20px', '上左 10px，下右 20px', '四个方向都是 10px 或 20px 中较大的值'],
    answer: 1,
    explanation: 'margin 的两个值依次表示上下、左右；三个值依次是上、左右、下；四个值按上、右、下、左的顺时针顺序。'
  },
  {
    id: 'w-css-09', subject: 'web', module: 'css', difficulty: 2,
    stem: 'display: none 与 visibility: hidden 的关键区别是？',
    options: ['二者都会保留元素占位，只是颜色不同', '前者隐藏且不再占据布局空间，后者隐藏但仍占据原空间', '前者只对图片有效，后者只对文字有效', '前者一定会删除 DOM 节点，后者会删除 CSS 规则'],
    answer: 1,
    explanation: 'display: none 使元素不生成盒子，后续元素会回填空位；visibility: hidden 只是不可见，元素盒子仍参与布局。二者都不等于从 DOM 中删除节点。'
  },
  {
    id: 'w-css-10', subject: 'web', module: 'css', difficulty: 2,
    stem: '某个 position: absolute 元素的祖先中，最近的具有定位属性的元素是 position: relative 的父容器，则它的包含块通常是？',
    options: ['浏览器视口', '该最近的已定位祖先的 padding box', 'html 元素的 margin 区域', '离它最近的普通段落'],
    answer: 1,
    explanation: '绝对定位元素脱离普通文档流，相对最近的已定位祖先（position 不是 static）的 padding box 定位；若没有这样的祖先，才相对于初始包含块。fixed 通常相对于视口。'
  },
  {
    id: 'w-css-11', subject: 'web', module: 'css', difficulty: 2,
    stem: '在默认 flex-direction: row 的弹性容器中，想让子项沿主轴均匀分布，应主要设置？',
    options: ['justify-content', 'align-items', 'flex-wrap', 'background-position'],
    answer: 0,
    explanation: 'row 方向的主轴是水平方向，justify-content 控制主轴上的对齐与剩余空间分配；align-items 控制交叉轴（这里为竖直方向）的对齐。'
  },
  {
    id: 'w-css-12', subject: 'web', module: 'css', difficulty: 1,
    stem: '要使文字显示为斜体，通常使用哪个 CSS 属性？',
    options: ['font-weight: italic', 'font-style: italic', 'text-decoration: italic', 'font-family: italic'],
    answer: 1,
    explanation: 'font-style 控制文字是否倾斜，italic 表示斜体；font-weight 控制粗细（常用 bold 或 100～900），text-decoration 常用于下划线等装饰。'
  },
  {
    id: 'w-css-13', subject: 'web', module: 'css', difficulty: 2,
    stem: '若根元素 font-size 为 16px，某个元素设置 padding: 2rem，则其内边距是？',
    options: ['16px', '32px', '与元素自身字体大小相等，无法确定', '2px'],
    answer: 1,
    explanation: 'rem 相对于根元素（html）的 font-size，因此 2rem = 2 × 16px = 32px。em 则相对于当前元素自身的 font-size，父级尺寸变化时可能产生层叠影响。'
  },
  {
    id: 'w-css-14', subject: 'web', module: 'css', difficulty: 2,
    stem: '要让鼠标悬停在链接上时改变文字颜色，应使用哪个选择器？',
    options: ['a::hover', 'a:hover', 'a.hover()', 'hover:a'],
    answer: 1,
    explanation: ':hover 是伪类，在用户指针悬停到元素上时匹配，常用于交互状态；::before、::first-line 等双冒号写法通常是伪元素，用于选择元素的某部分或插入生成内容。'
  },

  // ── JavaScript（20） ──
  {
    id: 'w-js-01', subject: 'web', module: 'js', difficulty: 1,
    stem: '要在 HTML 页面中引入外部脚本文件 app.js，正确的写法是？',
    options: ['<script href="app.js"></script>', '<script src="app.js"></script>', '<script file="app.js"></script>', '<link rel="script" href="app.js">'],
    answer: 1,
    explanation: '<script src="app.js"></script> 引入外部脚本，也可以把脚本放在 body 末尾或使用 defer 控制执行时机；script 使用 src 而不是 href。'
  },
  {
    id: 'w-js-02', subject: 'web', module: 'js', difficulty: 1,
    stem: '关于 JavaScript 的变量声明，下列说法正确的是？',
    options: ['let 声明的变量具有块级作用域', 'const 声明的变量值永远无法改变，即使对象属性也一样', 'var 声明的变量只在整个程序中全局有效', 'let 可以不赋值就在同一作用域重复声明'],
    answer: 0,
    explanation: 'let 是块级作用域且同一作用域不能重复声明；const 禁止重新绑定，但若绑定对象，其属性仍可修改；var 是函数作用域，在函数内声明的 var 不一定污染全局。'
  },
  {
    id: 'w-js-03', subject: 'web', module: 'js', difficulty: 2,
    stem: '在 JavaScript 中，表达式 typeof null 的结果是？',
    options: ['"null"', '"undefined"', '"object"', '"number"'],
    answer: 2,
    explanation: '由于历史实现原因，typeof null 返回 "object"，不能据此可靠地区分 null 和普通对象；判断 null 通常直接用 value === null。'
  },
  {
    id: 'w-js-04', subject: 'web', module: 'js', difficulty: 1,
    stem: '下列 JavaScript 表达式中，结果为 true 的是？',
    options: ['5 === "5"', '5 == "5"', 'null === undefined', '0 === false'],
    answer: 1,
    explanation: '== 比较前会做类型转换，数字 5 和字符串 "5" 转换后相等；=== 要求类型和值都相同，所以 5 === "5"、null === undefined、0 === false 均为 false。实际编码优先使用 ===。'
  },
  {
    id: 'w-js-05', subject: 'web', module: 'js', difficulty: 2,
    stem: '下列值中，在 JavaScript 条件判断中会被当作假值（falsy）的是？',
    options: ['"0"', '[]', '{}', '0'],
    answer: 3,
    explanation: '常见的假值有 false、0、-0、0n、""、null、undefined、NaN；字符串 "0" 和任何对象（包括空数组、空对象）在布尔上下文中都为真。'
  },
  {
    id: 'w-js-06', subject: 'web', module: 'js', difficulty: 2,
    stem: '执行下面代码后，s 的值是？\nlet s = 0;\nfor (let i = 1; i <= 5; i++) {\n  if (i === 3) continue;\n  s += i;\n}',
    options: ['12', '15', '3', '9'],
    answer: 0,
    explanation: 'continue 只跳过本轮循环剩余语句，不终止整个循环。i 为 1、2、4、5 时累加，得到 1 + 2 + 4 + 5 = 12。'
  },
  {
    id: 'w-js-07', subject: 'web', module: 'js', difficulty: 1,
    stem: '关于 while 循环和 do...while 循环，下列说法正确的是？',
    options: ['二者都一定至少执行一次循环体', 'do...while 先判断条件，条件真才执行循环体', 'while 先判断条件，条件为真才执行；do...while 至少执行一次循环体', 'while 无法使用 break 提前结束'],
    answer: 2,
    explanation: 'while 在进入循环前检查条件，初始条件为假时一次也不执行；do...while 先执行循环体再判断条件，所以循环体至少执行一次。两者都支持 break 和 continue。'
  },
  {
    id: 'w-js-08', subject: 'web', module: 'js', difficulty: 1,
    stem: '若调用函数时少传了一个形参，且没有提供默认值，那么函数内该形参的值是？',
    options: ['undefined', 'null', '0', '自动取第一个实参的副本'],
    answer: 0,
    explanation: 'JavaScript 不会因实参个数少于形参而报错，未匹配的形参值为 undefined。ES6 可以写 function f(x = 10) 为缺省参数指定默认值。'
  },
  {
    id: 'w-js-09', subject: 'web', module: 'js', difficulty: 3,
    stem: '执行下面代码，两次输出依次是什么？\nfunction outer() {\n  let n = 0;\n  return function () { return ++n; };\n}\nconst counter = outer();\nconsole.log(counter());\nconsole.log(counter());',
    options: ['1 2', '1 1', '0 1', '2 3'],
    answer: 0,
    explanation: '返回的内部函数持有对外层局部变量 n 的闭包引用。outer 执行结束后 n 仍随该函数存在；每次调用先自增再返回，所以依次为 1、2。'
  },
  {
    id: 'w-js-10', subject: 'web', module: 'js', difficulty: 2,
    stem: '执行下列表达式后，结果数组是？\n[1, 2, 3, 4].filter(x => x > 1).map(x => x * 2)',
    options: ['[2, 4, 6, 8]', '[4, 6, 8]', '[2, 4, 8]', '[4, 6]'],
    answer: 1,
    explanation: 'filter 保留使条件为真的元素，得到 [2, 3, 4]；map 再把每个元素映射为两倍，得到 [4, 6, 8]。二者都返回新数组，不直接修改原数组。'
  },
  {
    id: 'w-js-11', subject: 'web', module: 'js', difficulty: 2,
    stem: '表达式 "hello".slice(1, 4) 的结果是？',
    options: ['"hell"', '"ell"', '"ello"', '"ellol"'],
    answer: 1,
    explanation: 'slice(start, end) 从下标 start 开始，到 end 之前结束（不包含 end）。下标从 0 开始：h=0、e=1、l=2、l=3、o=4，因此取到 "ell"。'
  },
  {
    id: 'w-js-12', subject: 'web', module: 'js', difficulty: 2,
    stem: 'JavaScript 表达式 Math.floor(-1.2) 的返回值是？',
    options: ['-1', '-2', '1', '2'],
    answer: 1,
    explanation: 'Math.floor 向下取整，结果不大于原数，因此 -1.2 向下取整为 -2；Math.trunc(-1.2) 或 parseInt 的结果才会向零截断为 -1。'
  },
  {
    id: 'w-js-13', subject: 'web', module: 'js', difficulty: 2,
    stem: '使用 Date 对象的 getMonth() 方法获取“1 月”对应的月份时，返回的数值是？',
    options: ['0', '1', '01', '"January"'],
    answer: 0,
    explanation: 'getMonth() 返回 0～11，0 表示 1 月，11 表示 12 月；getDate() 返回一个月中的第几天，getDay() 返回星期（0 为星期日）。'
  },
  {
    id: 'w-js-14', subject: 'web', module: 'js', difficulty: 1,
    stem: '已有对象 const user = { name: "小鲸", score: 92 }，下列访问 score 属性的写法中，不正确的是？',
    options: ['user.score', 'user["score"]', 'user(score)', 'const key = "score"; user[key]'],
    answer: 2,
    explanation: '对象属性可用点语法 user.score 或用方括号加字符串/变量 user["score"]、user[key] 访问；user(score) 是函数调用语法，不能用来读取对象属性。'
  },
  {
    id: 'w-js-15', subject: 'web', module: 'js', difficulty: 1,
    stem: '在浏览器中，下列哪组方法分别用于把 JavaScript 对象转换为 JSON 字符串、把 JSON 字符串解析为对象？',
    options: ['JSON.parse、JSON.stringify', 'JSON.stringify、JSON.parse', 'JSON.encode、JSON.decode', 'toString、eval'],
    answer: 1,
    explanation: 'JSON.stringify(value) 序列化为 JSON 文本，JSON.parse(text) 解析文本得到值。JSON 只支持对象、数组、字符串、数字、布尔值和 null 等数据形式，函数、undefined 等不会按原样保留。'
  },
  {
    id: 'w-js-16', subject: 'web', module: 'js', difficulty: 1,
    stem: '要在文档中获取 id 为 “result” 的元素，下列哪个 DOM 方法最直接？',
    options: ['document.getElementById("result")', 'document.getElementsByTagName("result")', 'document.getElementsByName("result")', 'document.createElement("result")'],
    answer: 0,
    explanation: 'getElementById 根据 id 返回匹配元素或 null；getElementsByTagName 按标签名查找，getElementsByName 按 name 属性查找并返回集合，createElement 是创建新元素。'
  },
  {
    id: 'w-js-17', subject: 'web', module: 'js', difficulty: 2,
    stem: '页面中有 <input id="username" value="鲸鱼">，要读取用户当前输入到文本框中的内容，应使用？',
    options: ['document.getElementById("username").textContent', 'document.getElementById("username").value', 'document.getElementById("username").innerHTML', 'document.getElementById("username").src'],
    answer: 1,
    explanation: '表单控件 input、textarea、select 的当前值通过 value 属性读取和修改；textContent 与 innerHTML 主要用于元素内的文本或 HTML 内容。'
  },
  {
    id: 'w-js-18', subject: 'web', module: 'js', difficulty: 2,
    stem: '要给 id 为 “saveBtn” 的按钮注册点击事件处理函数 onSave，正确的现代写法是？',
    options: ['button.onclick = addEventListener("saveBtn", onSave)', 'document.getElementById("saveBtn").addEventListener("click", onSave)', 'document.addEventListener(onSave, "saveBtn")', 'document.getElementById("saveBtn").addEventListener(onSave, "click")'],
    answer: 1,
    explanation: '先取得按钮元素，再调用 addEventListener(事件类型字符串, 处理函数)。事件类型名是 "click"，不是 id；也可以用 btn.onclick = onSave，但 addEventListener 可注册多个监听器。'
  },
  {
    id: 'w-js-19', subject: 'web', module: 'js', difficulty: 1,
    stem: '在浏览器 BOM 中，想让一段代码每隔 1000 毫秒重复执行一次，直到主动停止，应使用？',
    options: ['使用 setTimeout(fn, 1000)，它本身就会自动重复', '使用 setInterval(fn, 1000)，需要时调用 clearInterval', '使用 setInterval(fn, 1000)，它会自动在第一次执行后停止', '使用 clearTimeout(id)，它会启动周期任务'],
    answer: 1,
    explanation: 'setInterval(fn, ms) 按固定间隔重复触发，返回计时器标识，可用 clearInterval(id) 清除；setTimeout(fn, ms) 只延迟执行一次，常用 clearTimeout(id) 取消。'
  },
  {
    id: 'w-js-20', subject: 'web', module: 'js', difficulty: 3,
    stem: '下面代码在浏览器控制台中的输出顺序是？\nconsole.log("A");\nsetTimeout(() => console.log("B"), 0);\nconsole.log("C");',
    options: ['A B C', 'A C B', 'B A C', 'C A B'],
    answer: 1,
    explanation: '主线程先同步执行两条 console.log，依次输出 A、C；即使延迟为 0，setTimeout 的回调也要进入任务队列，等当前同步代码执行完后才执行，因此最后输出 B。'
  },

  // ── 动态网页技术概述（6） ──
  {
    id: 'w-dyn-01', subject: 'web', module: 'dynamic', difficulty: 1,
    stem: '关于静态网页与动态网页，下列描述较准确的是？',
    options: ['静态网页只能包含文字，不能包含图片', '动态网页的内容只能由浏览器端脚本生成', '动态网页可根据请求、数据或用户操作生成或更新内容', '网页中出现滚动字幕就一定是数据库驱动的动态网页'],
    answer: 2,
    explanation: '静态网页通常直接提供预先写好的文件；动态网页可在服务端根据参数、数据库等生成响应，也可在浏览器端通过脚本更新内容。视觉上的动画不等于服务端动态技术。'
  },
  {
    id: 'w-dyn-02', subject: 'web', module: 'dynamic', difficulty: 2,
    stem: 'JSP（JavaServer Pages）技术与下列说法最相符的是？',
    options: ['由浏览器直接解释 Java 字节码的纯静态格式', '一种用 Java 编写的客户端 CSS 预处理器', '一种以 HTML 等为模板、由服务器处理并生成响应的 Java 动态网页技术', '只能用于查询 DNS 的网络协议'],
    answer: 2,
    explanation: 'JSP 在服务器端运行，页面中可以结合 HTML 模板与 Java 代码或 JSP 标签，由支持 JSP 的容器处理并输出通常为 HTML 的响应，本质是服务端动态网页技术。'
  },
  {
    id: 'w-dyn-03', subject: 'web', module: 'dynamic', difficulty: 1,
    stem: 'Java Servlet 的主要特点是？',
    options: ['是运行在服务器端的 Java 程序，可处理 HTTP 请求并生成响应', '只负责浏览器 CSS 排版', '是所有图片文件的统一格式', '只在数据库客户端安装，不能部署到 Web 容器'],
    answer: 0,
    explanation: 'Servlet 是 Java Web 的核心服务端组件之一，由 Servlet 容器管理，接收 HTTP 请求、处理业务逻辑并产生 HTTP 响应，也常与 JSP 配合使用。'
  },
  {
    id: 'w-dyn-04', subject: 'web', module: 'dynamic', difficulty: 2,
    stem: '关于 ASP.NET，下列说法正确的是？',
    options: ['只支持 C# 一种开发语言，不能使用其他 .NET 语言', '只能运行在浏览器中，不需要服务器', '其页面文件扩展名通常是 .aspx，运行在 .NET 与 Web 服务器环境中', '是一种专门用于图片压缩的静态格式'],
    answer: 2,
    explanation: 'ASP.NET 是微软的服务端 Web 开发框架，页面常见扩展名为 .aspx，运行在 .NET 环境中，通常配合 IIS。可使用 C#、VB.NET 等受支持语言，而不是只限 C#。'
  },
  {
    id: 'w-dyn-05', subject: 'web', module: 'dynamic', difficulty: 1,
    stem: 'PHP 作为一种服务端脚本语言，常见的工作方式是？',
    options: ['由浏览器直接执行 PHP 源文件并自动获得数据库权限', '服务器端的 PHP 引擎解释执行脚本，把结果发送给浏览器', '专门把 HTML 编译为二进制可执行文件', '只能在 HTML 的 style 标签中执行'],
    answer: 1,
    explanation: '浏览器通常只收到 PHP 执行后的 HTML、JSON 等输出，而不是 PHP 源码。PHP 常与 Web 服务器及数据库配合生成动态页面。'
  },
  {
    id: 'w-dyn-06', subject: 'web', module: 'dynamic', difficulty: 2,
    stem: 'AJAX 技术的核心目标是？',
    options: ['把所有 CSS 规则写进 HTML 标签中', '不刷新整个页面的情况下，与服务器异步交换数据并局部更新页面', '完全在客户端完成数据库加密，不需要服务器', '把图片转换成 ASCII 文本显示'],
    answer: 1,
    explanation: 'AJAX 是“异步 JavaScript 与 XML”的合称，现代常用 Fetch API 或 XMLHttpRequest 发送请求，在后台交换数据并更新部分 DOM，从而减少整页刷新。'
  }
]
