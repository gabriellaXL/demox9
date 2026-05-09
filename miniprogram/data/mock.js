const student = {
  name: '张同学',
  studentNo: '2023001001',
  major: '计算机科学与技术',
  grade: '2023级',
  className: '信管 1 班',
  politicalStatus: '入党积极分子',
  tags: ['2023级', '本科生', '信息学院', '入党积极分子']
}

const policyItems = [
  {
    id: 'policy-1',
    category: '证明办理',
    question: '如何申请在读证明？',
    answer: '进入“电子服务”选择在读证明，确认个人信息后提交申请。学院审核通过后，可在申请记录中查看证明预览与办理结果。',
    keywords: ['在读证明', '证明', '开具', '申请'],
    source: '学院学生事务办公室办事指南',
    attachments: ['在读证明申请表.docx']
  },
  {
    id: 'policy-2',
    category: '党团事务',
    question: '入党积极分子需要提交哪些材料？',
    answer: '通常包括思想汇报、培养联系人意见、培训结业材料及阶段考察记录。具体材料以学院党务通知和支部要求为准。',
    keywords: ['入党', '积极分子', '思想汇报', '材料'],
    source: '学院党务工作流程说明',
    attachments: ['思想汇报模板.docx']
  },
  {
    id: 'policy-3',
    category: '奖助事务',
    question: '奖学金材料什么时候提交？',
    answer: '奖学金材料以学院当年通知为准。系统会在通知公告中按年级和专业精准推送，请关注“通知”模块的未读提醒。',
    keywords: ['奖学金', '奖助', '材料', '提交'],
    source: '学院奖助工作通知',
    attachments: ['奖学金材料清单.pdf']
  },
  {
    id: 'policy-4',
    category: '学业分析',
    question: '怎样查看毕业学分完成情况？',
    answer: '进入“学业分析”查看培养方案完成度。初版提供模拟分析结果，后续可支持上传成绩单并自动解析。',
    keywords: ['成绩', '学分', '毕业', '培养方案'],
    source: '本科培养方案',
    attachments: []
  }
]

const processNodes = [
  {
    id: 'node-1',
    title: '提交入党申请书',
    status: 'done',
    time: '2024-09-18',
    description: '已向所在党支部提交入党申请书。',
    materials: ['入党申请书'],
    statusText: '已完成',
    statusClass: 'tag-ok'
  },
  {
    id: 'node-2',
    title: '确定入党积极分子',
    status: 'done',
    time: '2025-03-21',
    description: '经支部讨论并完成备案。',
    materials: ['团组织推优表', '支委会记录'],
    statusText: '已完成',
    statusClass: 'tag-ok'
  },
  {
    id: 'node-3',
    title: '培养教育与考察',
    status: 'current',
    time: '进行中',
    description: '按季度提交思想汇报，参加党校培训与支部学习。',
    materials: ['思想汇报', '培训结业证明', '培养联系人意见'],
    statusText: '进行中',
    statusClass: 'tag-warn'
  },
  {
    id: 'node-4',
    title: '确定发展对象',
    status: 'todo',
    time: '预计 2026-06',
    description: '完成培养期后进入发展对象评议与材料审核。',
    materials: ['综合政审材料', '发展对象备案表'],
    statusText: '待开始',
    statusClass: ''
  },
  {
    id: 'node-5',
    title: '接收预备党员',
    status: 'todo',
    time: '待安排',
    description: '支部大会讨论并报上级党组织审批。',
    materials: ['入党志愿书', '支部大会决议'],
    statusText: '待开始',
    statusClass: ''
  }
]

const reminders = [
  { id: 'todo-1', title: '本季度思想汇报待提交', due: '05月20日前', level: 'important' },
  { id: 'todo-2', title: '在读证明申请待学院审核', due: '预计1个工作日', level: 'normal' },
  { id: 'todo-3', title: '奖学金材料清单已更新', due: '请尽快查看', level: 'normal' }
]

const notices = [
  {
    id: 'notice-1',
    title: '关于提交2026年春季学期党团材料的提醒',
    source: '学院党委办公室',
    publishTime: '2026-05-08 09:30',
    tag: '党团',
    unread: true,
    target: '入党积极分子、发展对象',
    content: '请相关同学于5月20日前提交思想汇报及培养联系人意见。逾期请联系辅导员说明情况。'
  },
  {
    id: 'notice-2',
    title: '本科生奖学金申报材料模板更新',
    source: '学生事务办公室',
    publishTime: '2026-05-06 16:20',
    tag: '奖助',
    unread: true,
    target: '本科生',
    content: '新版奖学金申报材料模板已上线，请在电子服务-模板下载中获取最新版本。'
  },
  {
    id: 'notice-3',
    title: '毕业年级就业手续办理说明',
    source: '就业办公室',
    publishTime: '2026-05-03 11:00',
    tag: '就业',
    unread: false,
    target: '毕业年级',
    content: '毕业去向登记、三方协议及档案转递事项请按照学校就业系统要求办理，学院提供材料审核与咨询。'
  },
  {
    id: 'notice-4',
    title: '校园安全与宿舍用电提示',
    source: '保卫处',
    publishTime: '2026-04-29 18:00',
    tag: '后勤',
    unread: false,
    target: '全体学生',
    content: '请同学们注意宿舍用电安全，离开宿舍及时关闭电源，遇到异常情况第一时间联系宿管老师。'
  }
]

const serviceItems = [
  {
    id: 'service-1',
    title: '在读证明',
    type: '学院在线审批',
    status: '可申请',
    description: '自动填充姓名、学号、专业和年级，提交后进入学院审核。',
    materials: ['学生证照片', '用途说明'],
    processingTime: '1-2个工作日'
  },
  {
    id: 'service-2',
    title: '成绩单盖章说明',
    type: '官方入口引导',
    status: '查看说明',
    description: '学校统一办理事项，系统提供材料清单和办理入口说明。',
    materials: ['电子成绩单', '身份证明'],
    processingTime: '以学校平台为准'
  },
  {
    id: 'service-3',
    title: '党团关系证明',
    type: '学院在线审批',
    status: '可申请',
    description: '用于党团关系转接、组织关系说明等场景。',
    materials: ['申请理由', '接收单位信息'],
    processingTime: '2个工作日'
  }
]

const applications = [
  {
    id: 'app-1',
    title: '在读证明申请',
    status: '待审核',
    submitTime: '2026-05-08 14:18',
    currentStep: '学院学生事务办公室审核',
    comment: '系统已生成证明预览，等待老师确认。'
  },
  {
    id: 'app-2',
    title: '党团关系证明',
    status: '审核通过',
    submitTime: '2026-04-28 10:12',
    currentStep: '已归档',
    comment: '可到学院办公室领取盖章件。'
  }
]

const academics = {
  totalCredits: 160,
  earnedCredits: 118,
  modules: [
    { name: '通识教育', required: 42, earned: 38, status: 'warning' },
    { name: '专业必修', required: 58, earned: 52, status: 'normal' },
    { name: '专业选修', required: 36, earned: 20, status: 'warning' },
    { name: '实践教学', required: 24, earned: 8, status: 'danger' }
  ],
  suggestions: [
    '优先补足专业选修模块，建议关注数据库、人工智能方向课程。',
    '实践教学学分缺口较大，请确认科研训练、实习实践和毕业设计安排。',
    '通识教育还差4学分，可在下学期选修跨学科课程。'
  ]
}

module.exports = {
  student,
  policyItems,
  processNodes,
  reminders,
  notices,
  serviceItems,
  applications,
  academics
}
