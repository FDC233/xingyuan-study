// 二级公共基础知识 · 原创题库（20 题）
// 考查范围对应《二级公共基础知识考试大纲（2025年版）》，非官方真题。
export default [
  {
    id: 'c-arch-01', subject: 'common', module: 'common-arch', difficulty: 1,
    stem: '中央处理器（CPU）主要由哪两部分组成？',
    options: ['运算器和控制器', '内存和硬盘', '输入设备和输出设备', '系统软件和应用软件'],
    answer: 0,
    explanation: 'CPU 的核心是运算器与控制器；存储器、输入设备和输出设备属于其他硬件部件。'
  },
  {
    id: 'c-arch-02', subject: 'common', module: 'common-arch', difficulty: 1,
    stem: '在计算机存储体系中，高速缓冲存储器（Cache）的主要作用是？',
    options: ['永久保存用户文件', '缓解 CPU 与主存之间的速度差异', '代替显示器输出图像', '把高级语言翻译成机器语言'],
    answer: 1,
    explanation: 'Cache 位于 CPU 与主存之间，利用程序访问的局部性存放近期常用数据，从而减少 CPU 等待主存的时间。'
  },
  {
    id: 'c-arch-03', subject: 'common', module: 'common-arch', difficulty: 2,
    stem: '关于操作系统中的进程与线程，下列说法正确的是？',
    options: ['线程是资源分配的基本单位', '进程不能并发执行', '进程是资源分配的基本单位，线程是调度的基本单位', '一个进程内的所有线程各自拥有完全独立的地址空间'],
    answer: 2,
    explanation: '传统操作系统模型中，进程拥有独立的地址空间，是资源分配的基本单位；线程共享所属进程的资源，是 CPU 调度的基本单位。'
  },
  {
    id: 'c-arch-04', subject: 'common', module: 'common-arch', difficulty: 1,
    stem: '下列哪一项属于操作系统的文件管理功能？',
    options: ['进程调度和死锁处理', '目录组织和文件存取控制', '逻辑地址到物理地址转换', '设备驱动和中断处理'],
    answer: 1,
    explanation: '目录管理、文件存储空间分配、文件读写与存取权限控制属于文件管理；进程调度属于进程管理，地址转换属于存储管理。'
  },
  {
    id: 'c-ds-01', subject: 'common', module: 'common-ds', difficulty: 1,
    stem: '栈这种数据结构的基本特点是？',
    options: ['先进先出，删除队头元素', '先进后出，只能在栈顶插入和删除', '可以任意位置随机存取', '结点之间不能有先后关系'],
    answer: 1,
    explanation: '栈是限定在一端进行插入和删除的线性表，原则是后进先出（LIFO），插入删除都在栈顶进行。'
  },
  {
    id: 'c-ds-02', subject: 'common', module: 'common-ds', difficulty: 1,
    stem: '在循环队列中，通常用哪两个指针指示队头和队尾？',
    options: ['头指针和尾指针', '根指针和叶指针', '前驱指针和后继指针', '入栈指针和出栈指针'],
    answer: 0,
    explanation: '循环队列用头指针 front 指向队头、尾指针 rear 指向队尾，并通过取模使下标成为环状。'
  },
  {
    id: 'c-ds-03', subject: 'common', module: 'common-ds', difficulty: 2,
    stem: '某二叉树根结点为 A，A 的左孩子为 B、右孩子为 C，B 的左孩子为 D、右孩子为 E。它的前序遍历序列是？',
    options: ['D B E A C', 'A B C D E', 'D B E C A', 'A B D E C'],
    answer: 3,
    explanation: '前序遍历顺序是根—左子树—右子树：先 A，再遍历 B 的子树得到 B、D、E，最后访问右子树 C。'
  },
  {
    id: 'c-ds-04', subject: 'common', module: 'common-ds', difficulty: 2,
    stem: '使用二分查找在一个序列中查找目标值，必须满足的前提条件是？',
    options: ['序列中的元素各不相同', '序列必须按照关键字有序排列', '序列必须采用链式存储', '序列长度必须是 2 的整数次幂'],
    answer: 1,
    explanation: '二分查找每次与中间元素比较并根据大小舍弃一半区间，因此要求数据按关键字有序；通常使用顺序存储以支持随机访问。'
  },
  {
    id: 'c-ds-05', subject: 'common', module: 'common-ds', difficulty: 1,
    stem: '算法的时间复杂度主要衡量的是？',
    options: ['编写程序所需的字符数', '算法运行时占用的输入设备数量', '随着问题规模增大，算法执行时间的增长趋势', '算法能够处理的最大整数'],
    answer: 2,
    explanation: '时间复杂度用基本运算执行次数的量级描述时间随规模 n 的增长趋势，不表示某个具体机器上的精确秒数。'
  },
  {
    id: 'c-prog-01', subject: 'common', module: 'common-prog', difficulty: 1,
    stem: '结构化程序设计的三种基本控制结构是？',
    options: ['顺序、选择、循环', '输入、处理、输出', '变量、函数、数组', '对象、类、继承'],
    answer: 0,
    explanation: '结构化程序设计依靠顺序结构、选择结构和循环结构组织流程，限制使用无条件跳转，使程序结构清晰。'
  },
  {
    id: 'c-prog-02', subject: 'common', module: 'common-prog', difficulty: 1,
    stem: '面向对象程序设计中的“封装”主要指？',
    options: ['让子类自动获得父类的全部属性', '同一消息作用于不同对象可产生不同行为', '用同一名称表示多个不同含义的函数', '把对象的属性和操作结合成一个整体，并控制外部访问'],
    answer: 3,
    explanation: '封装把数据和对数据的操作放在类中，并通过访问权限隐藏内部实现；继承强调复用与扩展，多态强调同一消息的不同响应。'
  },
  {
    id: 'c-prog-03', subject: 'common', module: 'common-prog', difficulty: 2,
    stem: '程序调试（Debug）的主要任务是？',
    options: ['证明程序中不存在任何错误', '在程序中尽量多地加入打印语句', '限制程序能够处理的数据量', '定位并修正已发现的程序错误'],
    answer: 3,
    explanation: '测试的目的是尽可能发现错误，调试则是在错误已经暴露后，通过分析现象定位原因并修改程序。'
  },
  {
    id: 'c-se-01', subject: 'common', module: 'common-se', difficulty: 1,
    stem: '软件生命周期中，确定“软件应当做什么”的阶段通常是？',
    options: ['需求分析', '详细设计', '编码实现', '系统测试'],
    answer: 0,
    explanation: '需求分析明确用户需求和系统应达到的功能、性能等要求；设计阶段解决“怎么做”，编码实现设计，测试验证是否满足需求。'
  },
  {
    id: 'c-se-02', subject: 'common', module: 'common-se', difficulty: 1,
    stem: '结构化分析方法中，用于描述数据在系统中流动和处理过程的图形工具是？',
    options: ['程序流程图', '数据流图（DFD）', '类图', '状态迁移图'],
    answer: 1,
    explanation: '数据流图从数据加工和流动的角度描述系统功能，常与数据字典配合使用；程序流程图更接近具体算法实现。'
  },
  {
    id: 'c-se-03', subject: 'common', module: 'common-se', difficulty: 2,
    stem: '黑盒测试与白盒测试的主要区别在于？',
    options: ['黑盒测试只测试界面，白盒测试只测试代码', '黑盒测试适合个人，白盒测试适合团队', '黑盒测试仅用于单元测试，白盒测试仅用于验收测试', '黑盒测试关注输入输出与功能规格，白盒测试关注程序内部逻辑'],
    answer: 3,
    explanation: '黑盒法把程序看作不透明盒子，根据功能需求设计用例；白盒法依据程序内部结构设计用例，如语句覆盖、分支覆盖。两者并非按界面或测试阶段简单划分。'
  },
  {
    id: 'c-se-04', subject: 'common', module: 'common-se', difficulty: 2,
    stem: '关于软件测试，下列说法正确的是？',
    options: ['测试用例只需设计合法输入', '软件测试只能由程序员本人完成', '单元测试通常检查模块之间的接口参数', '集成测试主要检查模块组装后能否协同工作'],
    answer: 3,
    explanation: '单元测试聚焦单个模块的内部逻辑，集成测试检查模块接口与协作，系统测试检查整体是否满足需求。测试通常也由独立测试人员参与。'
  },
  {
    id: 'c-db-01', subject: 'common', module: 'common-db', difficulty: 1,
    stem: '数据库管理系统（DBMS）的主要功能不包括下列哪一项？',
    options: ['数据定义', '数据操纵', '数据库运行管理', '制造计算机硬件'],
    answer: 3,
    explanation: 'DBMS 是位于用户与操作系统之间的系统软件，负责数据定义、数据操纵、运行管理、数据库建立与维护等，不负责生产计算机硬件。'
  },
  {
    id: 'c-db-02', subject: 'common', module: 'common-db', difficulty: 1,
    stem: '在 E-R（实体—联系）图中，用菱形表示的成分是？',
    options: ['实体', '属性', '联系', '主键'],
    answer: 2,
    explanation: 'E-R 图中矩形表示实体，椭圆表示属性，菱形表示实体之间的联系；联系可以是一对一、一对多或多对多。'
  },
  {
    id: 'c-db-03', subject: 'common', module: 'common-db', difficulty: 2,
    stem: '关系代数中，从关系表中选出满足指定条件的元组所使用的基本运算是？',
    options: ['投影', '选择', '并', '连接'],
    answer: 1,
    explanation: '选择运算按行筛选满足条件的元组；投影按属性列进行筛选；连接按公共属性把两个关系拼接起来。'
  },
  {
    id: 'c-db-04', subject: 'common', module: 'common-db', difficulty: 2,
    stem: '关系数据库规范化的主要目的之一是？',
    options: ['尽量减少数据的冗余并避免插入、删除、更新异常', '让每个关系表中的列数尽可能多', '取消关系表之间的所有联系', '将所有属性都合并到一个表中'],
    answer: 0,
    explanation: '规范化通过分解关系、消除不合适的数据依赖，降低数据冗余和异常；实际设计还要兼顾查询性能与应用需求。'
  }
]
