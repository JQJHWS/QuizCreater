export const englishQuestions = [
  {
    id: 1,
    category: '自我介绍',
    question: 'Could you please introduce yourself briefly?',
    answer: 'Good morning, professors. My name is [姓名]. I graduated from [学校] with a major in [专业]. During my undergraduate studies, I developed a strong interest in [研究方向]. I am eager to continue my academic journey in this field.',
    difficulty: 'easy',
  },
  {
    id: 2,
    category: '自我介绍',
    question: 'What are your strengths and weaknesses?',
    answer: 'I believe my greatest strength is my persistence. When facing challenges, I never give up easily. As for weaknesses, I sometimes focus too much on details, which may slow down my progress. However, I am learning to balance attention to detail with efficiency.',
    difficulty: 'medium',
  },
  {
    id: 3,
    category: '学术背景',
    question: 'Tell me about your undergraduate research experience.',
    answer: 'During my junior year, I participated in a research project on [项目名称]. My role involved [具体工作]. This experience taught me how to conduct literature review, design experiments, and analyze data. It also strengthened my research capabilities.',
    difficulty: 'medium',
  },
  {
    id: 4,
    category: '学术背景',
    question: 'What is your favorite course and why?',
    answer: 'My favorite course is [课程名称]. It not only provided me with solid theoretical knowledge but also inspired my interest in [相关领域]. The professor\'s teaching method and the practical exercises in this course were particularly helpful.',
    difficulty: 'easy',
  },
  {
    id: 5,
    category: '研究计划',
    question: 'What is your research interest?',
    answer: 'I am particularly interested in [研究方向]. I believe this field has great potential for future development. I hope to explore [具体问题] during my graduate studies and contribute to the advancement of this field.',
    difficulty: 'medium',
  },
  {
    id: 6,
    category: '研究计划',
    question: 'Why do you want to pursue graduate studies?',
    answer: 'I want to pursue graduate studies because I have a strong passion for [专业领域]. I believe that further education will provide me with the opportunity to deepen my knowledge and develop my research skills. I hope to make meaningful contributions to this field in the future.',
    difficulty: 'easy',
  },
  {
    id: 7,
    category: '未来规划',
    question: 'What are your career goals?',
    answer: 'My career goal is to become a [职业目标] in [行业领域]. I hope to apply the knowledge and skills I acquire during graduate studies to solve practical problems and contribute to society.',
    difficulty: 'medium',
  },
  {
    id: 8,
    category: '未来规划',
    question: 'Do you plan to pursue a PhD after your master\'s degree?',
    answer: 'I am open to the possibility of pursuing a PhD. It will depend on my research progress and interests during my master\'s studies. If I find myself deeply engaged in research and discover meaningful questions to explore, I would definitely consider continuing my academic journey.',
    difficulty: 'hard',
  },
  {
    id: 9,
    category: '常见问题',
    question: 'Why did you choose our university?',
    answer: 'I chose your university because of its excellent reputation in [专业领域]. The faculty members here are renowned experts in the field, and the research facilities are outstanding. I believe studying here will provide me with the best environment for academic growth.',
    difficulty: 'medium',
  },
  {
    id: 10,
    category: '常见问题',
    question: 'How do you handle stress and pressure?',
    answer: 'I handle stress by maintaining a positive attitude and breaking down large tasks into smaller, manageable steps. Regular exercise and talking with friends also help me relieve pressure. I believe that moderate stress can actually motivate me to perform better.',
    difficulty: 'easy',
  },
];

export const majorQuestions = {
  '计算机科学与技术': [
    {
      id: 1,
      category: '数据结构',
      question: '请简述快速排序的算法思想和时间复杂度。',
      answer: '快速排序采用分治策略，选择一个基准元素，将数组分为两部分，左边小于基准，右边大于基准，然后递归排序。平均时间复杂度O(nlogn)，最坏O(n²)，空间复杂度O(logn)。',
      difficulty: 'medium',
    },
    {
      id: 2,
      category: '数据结构',
      question: '什么是哈希表？如何解决哈希冲突？',
      answer: '哈希表是一种基于键值对的数据结构，通过哈希函数将键映射到存储位置。解决冲突的方法有：开放定址法（线性探测、二次探测）、链地址法、再哈希法等。',
      difficulty: 'medium',
    },
    {
      id: 3,
      category: '操作系统',
      question: '进程和线程的区别是什么？',
      answer: '进程是资源分配的基本单位，拥有独立的内存空间；线程是CPU调度的基本单位，共享进程的资源。进程间通信需要特殊机制，线程间通信更方便但需要同步机制。',
      difficulty: 'easy',
    },
    {
      id: 4,
      category: '操作系统',
      question: '什么是死锁？死锁的四个必要条件是什么？',
      answer: '死锁是指两个或多个进程因互相等待对方持有的资源而无法继续执行的状态。四个必要条件：互斥条件、请求与保持条件、不剥夺条件、循环等待条件。',
      difficulty: 'medium',
    },
    {
      id: 5,
      category: '计算机网络',
      question: 'TCP和UDP的区别是什么？',
      answer: 'TCP是面向连接的、可靠的传输协议，有流量控制和拥塞控制；UDP是无连接的、不可靠的传输协议，传输效率高。TCP适用于需要可靠传输的场景，UDP适用于实时性要求高的场景。',
      difficulty: 'easy',
    },
    {
      id: 6,
      category: '计算机网络',
      question: 'HTTP和HTTPS的区别是什么？',
      answer: 'HTTPS在HTTP基础上增加了SSL/TLS加密层，提供数据加密、身份认证和完整性保护。HTTPS更安全但性能稍低，需要申请证书。',
      difficulty: 'medium',
    },
    {
      id: 7,
      category: '数据库',
      question: '什么是事务？事务的ACID特性是什么？',
      answer: '事务是数据库操作的逻辑单元，要么全部执行，要么全部不执行。ACID特性：原子性、一致性、隔离性、持久性。',
      difficulty: 'medium',
    },
    {
      id: 8,
      category: '数据库',
      question: '索引的作用是什么？什么情况下索引会失效？',
      answer: '索引可以加快数据查询速度，但会降低插入、更新、删除的速度。索引失效的情况：使用函数、模糊查询以%开头、类型转换、违反最左前缀原则等。',
      difficulty: 'hard',
    },
    {
      id: 9,
      category: '算法',
      question: '如何判断一个链表是否有环？',
      answer: '使用快慢指针法，快指针每次走两步，慢指针每次走一步。如果快指针追上慢指针，则链表有环；如果快指针到达链表末尾，则无环。时间复杂度O(n)，空间复杂度O(1)。',
      difficulty: 'medium',
    },
    {
      id: 10,
      category: '算法',
      question: '动态规划的核心思想是什么？',
      answer: '动态规划的核心思想是将复杂问题分解为重叠的子问题，通过存储子问题的解避免重复计算。关键要素：最优子结构、重叠子问题、状态转移方程、边界条件。',
      difficulty: 'hard',
    },
  ],
  '电子信息工程': [
    {
      id: 1,
      category: '电路基础',
      question: '基尔霍夫定律的内容是什么？',
      answer: '基尔霍夫电流定律(KCL)：节点处电流代数和为零；基尔霍夫电压定律(KVL)：闭合回路电压代数和为零。这两个定律是电路分析的基础。',
      difficulty: 'easy',
    },
    {
      id: 2,
      category: '电路基础',
      question: '理想运算放大器的特性是什么？',
      answer: '理想运放具有无限大的开环增益、无限大的输入阻抗、零输出阻抗、无限大的带宽。工作在线性区时满足"虚短"和"虚断"特性。',
      difficulty: 'medium',
    },
    {
      id: 3,
      category: '信号与系统',
      question: '傅里叶变换的物理意义是什么？',
      answer: '傅里叶变换将时域信号分解为不同频率的正弦波分量，揭示了信号的频谱特性。它是信号处理和通信系统分析的重要工具。',
      difficulty: 'medium',
    },
    {
      id: 4,
      category: '信号与系统',
      question: '什么是采样定理？',
      answer: '采样定理（奈奎斯特定理）指出：为了无失真地恢复原始信号，采样频率必须大于信号最高频率的两倍。这是数字信号处理的基础。',
      difficulty: 'medium',
    },
    {
      id: 5,
      category: '数字电路',
      question: '触发器和锁存器的区别是什么？',
      answer: '锁存器是电平敏感的，在使能信号有效时输出随输入变化；触发器是边沿敏感的，只在时钟边沿时刻更新输出。触发器更适合同步时序电路设计。',
      difficulty: 'medium',
    },
    {
      id: 6,
      category: '数字电路',
      question: '什么是状态机？如何设计一个状态机？',
      answer: '状态机是描述系统状态转移的模型，由状态、输入、输出、转移函数组成。设计步骤：确定状态、画状态转移图、编码状态、设计激励方程、画电路图。',
      difficulty: 'hard',
    },
    {
      id: 7,
      category: '通信原理',
      question: '调制的作用是什么？常见调制方式有哪些？',
      answer: '调制将基带信号搬移到高频载波上，便于传输和复用。常见方式：AM（调幅）、FM（调频）、PM（调相），以及数字调制ASK、FSK、PSK、QAM等。',
      difficulty: 'medium',
    },
    {
      id: 8,
      category: '通信原理',
      question: '什么是信噪比？如何提高信噪比？',
      answer: '信噪比是信号功率与噪声功率的比值，衡量信号质量。提高方法：增加发射功率、使用低噪声放大器、采用纠错编码、优化调制方式等。',
      difficulty: 'medium',
    },
    {
      id: 9,
      category: '嵌入式系统',
      question: '中断和轮询的区别是什么？',
      answer: '中断是事件驱动的，CPU在事件发生时响应，效率高；轮询是CPU主动查询，效率低但实现简单。中断适合实时性要求高的场景。',
      difficulty: 'easy',
    },
    {
      id: 10,
      category: '嵌入式系统',
      question: '什么是DMA？它的作用是什么？',
      answer: 'DMA（直接存储器访问）允许外设直接访问内存，无需CPU干预。它可以减轻CPU负担，提高数据传输效率，常用于高速数据传输场景。',
      difficulty: 'medium',
    },
  ],
  '机械工程': [
    {
      id: 1,
      category: '力学基础',
      question: '应力和应变的区别是什么？',
      answer: '应力是单位面积上的内力，表示材料内部受力程度；应变是材料变形量与原始尺寸的比值，表示变形程度。应力与应变的关系由材料本构关系描述。',
      difficulty: 'easy',
    },
    {
      id: 2,
      category: '力学基础',
      question: '什么是疲劳破坏？影响疲劳寿命的因素有哪些？',
      answer: '疲劳破坏是材料在循环载荷作用下产生的渐进性破坏。影响因素：应力幅值、平均应力、应力集中、表面质量、材料特性、环境因素等。',
      difficulty: 'medium',
    },
    {
      id: 3,
      category: '机械设计',
      question: '齿轮传动的主要失效形式有哪些？',
      answer: '主要失效形式：齿面点蚀、齿面胶合、齿面磨损、轮齿折断。设计时需要通过材料选择、热处理、润滑等方式提高齿轮寿命。',
      difficulty: 'medium',
    },
    {
      id: 4,
      category: '机械设计',
      question: '轴承的选型原则是什么？',
      answer: '选型原则：载荷大小和方向、转速、工作温度、安装空间、寿命要求、精度要求、成本等。常用轴承类型：深沟球轴承、圆锥滚子轴承、推力轴承等。',
      difficulty: 'medium',
    },
    {
      id: 5,
      category: '制造工艺',
      question: '车削和铣削的区别是什么？',
      answer: '车削是工件旋转、刀具进给的加工方式，适合加工回转体；铣削是刀具旋转、工件进给的加工方式，适合加工平面和曲面。两者在切削运动、刀具结构、适用范围上都有区别。',
      difficulty: 'easy',
    },
    {
      id: 6,
      category: '制造工艺',
      question: '什么是公差？如何选择合理的公差等级？',
      answer: '公差是允许的尺寸变动范围，保证零件的互换性。选择公差等级需要考虑：配合要求、加工成本、功能需求、工艺能力等因素。精度越高，成本越高。',
      difficulty: 'medium',
    },
    {
      id: 7,
      category: '控制工程',
      question: 'PID控制器的三个参数各起什么作用？',
      answer: '比例(P)控制响应速度，但存在稳态误差；积分(I)消除稳态误差，但可能引起超调；微分(D)改善动态性能，抑制超调。三者需要合理配合。',
      difficulty: 'medium',
    },
    {
      id: 8,
      category: '控制工程',
      question: '什么是系统的稳定性？如何判断系统稳定性？',
      answer: '稳定性是指系统在受到扰动后能否恢复到平衡状态。判断方法：劳斯判据、奈奎斯特判据、波特图、根轨迹等。系统稳定的充分必要条件是所有极点位于左半平面。',
      difficulty: 'hard',
    },
    {
      id: 9,
      category: '流体力学',
      question: '层流和湍流的区别是什么？',
      answer: '层流是流体分层流动，流线平行，雷诺数较小；湍流是流体无序运动，有涡旋混合，雷诺数较大。两者在流动特性、能量损失、传热传质性能上有显著差异。',
      difficulty: 'medium',
    },
    {
      id: 10,
      category: '流体力学',
      question: '伯努利方程的物理意义是什么？',
      answer: '伯努利方程描述了理想流体在稳定流动中，压力能、动能和势能之间的守恒关系。它是流体力学的基本方程，广泛应用于管道流动、泵选型等工程问题。',
      difficulty: 'medium',
    },
  ],
};

export const selfIntroductionTemplates = [
  {
    id: 1,
    title: '通用型自我介绍',
    content: `各位老师好，我是[姓名]，来自[学校][专业]。

本科期间，我系统学习了[列举核心课程]等专业课程，打下了扎实的理论基础。我的GPA为[分数]，在专业排名[排名]。

在科研方面，我参与了[项目名称]项目，负责[具体工作]，培养了[能力1]和[能力2]。这段经历让我对[研究方向]产生了浓厚兴趣。

在实践方面，我曾在[公司/实验室]实习/工作，担任[职位]，参与了[项目]，锻炼了[能力]。

我选择报考贵校是因为[理由1]、[理由2]。我希望能在这里继续深造，为[领域]的发展贡献自己的力量。

谢谢各位老师！`,
    duration: '2-3分钟',
  },
  {
    id: 2,
    title: '学术型自我介绍',
    content: `尊敬的各位老师，上午好！

我是[姓名]，本科就读于[学校][专业]。在校期间，我始终保持优异的学术成绩，GPA[分数]，多次获得[奖学金名称]。

我的学术兴趣主要集中在[研究方向]。本科期间，我在[期刊/会议]上发表/投稿了[论文题目]，主要研究了[研究内容]。此外，我还参与了[科研项目]，负责[工作内容]。

在课程学习中，我最擅长的是[课程名称]，曾获得[成绩/奖项]。这些经历为我攻读研究生打下了坚实的基础。

我选择贵校是因为贵校在[领域]处于领先地位，[导师姓名]教授的研究方向与我的兴趣高度契合。希望能有机会在各位老师的指导下继续深造。

谢谢！`,
    duration: '3-4分钟',
  },
  {
    id: 3,
    title: '实践型自我介绍',
    content: `各位老师好，我是[姓名]，来自[学校][专业]。

本科期间，我不仅注重理论学习，更积极参与实践活动。我曾担任[学生干部职位]，组织了[活动]，锻炼了组织协调能力。

在实习方面，我曾在[公司]担任[职位]，参与了[项目]。通过实践，我将理论知识与实际问题相结合，积累了宝贵的经验。

在竞赛方面，我参加了[竞赛名称]，获得了[奖项]。这培养了我的[能力]和团队协作精神。

我选择考研是因为希望在[领域]深入发展。贵校的实践平台和师资力量吸引了我，我相信这里能提供最好的学习环境。

谢谢各位老师！`,
    duration: '2-3分钟',
  },
  {
    id: 4,
    title: '英语自我介绍',
    content: `Good morning, respected professors.

My name is [姓名]. I graduated from [学校] with a major in [专业]. During my undergraduate studies, I maintained a GPA of [分数] and was awarded [奖学金].

In terms of academic performance, I excelled in courses such as [课程]. I developed a strong interest in [研究方向] through these courses.

Regarding research experience, I participated in [项目名称], where I was responsible for [工作]. This experience enhanced my research capabilities and inspired me to pursue further studies.

I also gained practical experience through [实习/项目], which helped me develop [技能].

I chose this university because of its excellent reputation in [领域] and the outstanding faculty. I am eager to continue my academic journey here and contribute to the advancement of this field.

Thank you for your time and attention.`,
    duration: '2-3分钟',
  },
];

export const interviewTips = [
  {
    id: 1,
    category: '面试准备',
    title: '提前了解导师和研究方向',
    content: '在面试前，仔细阅读目标导师的论文和研究方向，了解其学术背景。这不仅能帮助你回答"为什么选择我们学校/导师"这类问题，还能在交流中展现你的诚意和准备程度。',
    importance: 'high',
  },
  {
    id: 2,
    category: '面试准备',
    title: '准备常见问题的回答',
    content: '提前准备好自我介绍、研究计划、未来规划等常见问题的回答。可以对着镜子练习，或者录制视频回看，注意语速、表情和肢体语言。',
    importance: 'high',
  },
  {
    id: 3,
    category: '面试准备',
    title: '复习核心专业课知识',
    content: '复试通常会考察专业课知识，重点复习核心课程的基本概念、原理和典型应用。准备一些开放性问题，展示你的思维深度和广度。',
    importance: 'high',
  },
  {
    id: 4,
    category: '面试技巧',
    title: '保持自信和礼貌',
    content: '面试时保持自信的姿态，回答问题时声音洪亮、条理清晰。遇到不会的问题不要慌张，可以诚实地说明自己的理解，或者表示愿意学习。',
    importance: 'high',
  },
  {
    id: 5,
    category: '面试技巧',
    title: '注意眼神交流和肢体语言',
    content: '与老师保持适当的眼神交流，展现你的专注和自信。坐姿端正，不要有小动作，如抖腿、玩笔等。这些细节会影响老师对你的印象。',
    importance: 'medium',
  },
  {
    id: 6,
    category: '面试技巧',
    title: '回答问题要有逻辑',
    content: '回答问题时先整理思路，可以采用"首先、其次、最后"的结构。对于复杂问题，可以先复述问题确认理解，再分点回答。',
    importance: 'medium',
  },
  {
    id: 7,
    category: '英语面试',
    title: '提前练习英语口语',
    content: '英语口语是很多考生的弱项，需要提前练习。可以找同学互相提问，或者使用录音设备自我纠正。注意发音准确、语速适中。',
    importance: 'high',
  },
  {
    id: 8,
    category: '英语面试',
    title: '准备专业英语词汇',
    content: '掌握本专业的核心英语词汇，能够用英语解释基本概念。可以阅读一些英文文献，积累专业表达方式。',
    importance: 'medium',
  },
  {
    id: 9,
    category: '注意事项',
    title: '着装得体',
    content: '面试着装要整洁、正式，避免过于随意或夸张的服装。男生可以穿衬衫西裤，女生可以穿职业装或得体的连衣裙。',
    importance: 'medium',
  },
  {
    id: 10,
    category: '注意事项',
    title: '提前到达考场',
    content: '提前了解面试地点，预留充足时间到达。迟到会给人留下不好的印象，也会影响自己的心态。建议提前15-30分钟到达。',
    importance: 'high',
  },
  {
    id: 11,
    category: '注意事项',
    title: '带齐材料',
    content: '准备好所有需要的材料，如身份证、成绩单、获奖证书、简历等。建议准备多份复印件，以备不时之需。',
    importance: 'high',
  },
  {
    id: 12,
    category: '心态调整',
    title: '保持平常心',
    content: '面试只是考察的一部分，不要给自己过大压力。保持平常心，正常发挥即可。过度紧张反而会影响表现。',
    importance: 'medium',
  },
  {
    id: 13,
    category: '心态调整',
    title: '积极面对挑战',
    content: '面试中可能会遇到难题，这是正常的。把它当作展示自己学习能力的机会，展现积极向上的态度。',
    importance: 'medium',
  },
  {
    id: 14,
    category: '常见问题',
    title: '如何回答"你的缺点是什么"',
    content: '选择一个真实但不致命的缺点，并说明你正在如何改进。避免说"我没有缺点"或"我太追求完美"这类套路化的回答。',
    importance: 'medium',
  },
  {
    id: 15,
    category: '常见问题',
    title: '如何回答"为什么选择我们学校"',
    content: '从学校实力、专业优势、导师方向、个人发展等多个角度回答，展现你对学校的了解和选择的合理性。',
    importance: 'high',
  },
];
