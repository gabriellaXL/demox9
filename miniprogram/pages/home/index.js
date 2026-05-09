const { student, reminders, notices, applications, academics } = require('../../data/mock')

Page({
  data: {
    student,
    reminders: reminders.map((item) => ({
      ...item,
      dotClass: item.level === 'important' ? 'todo-dot-hot' : ''
    })),
    notices: notices.slice(0, 3),
    applications: applications.slice(0, 2),
    progressPercent: Math.round((academics.earnedCredits / academics.totalCredits) * 100),
    quickActions: [
      { title: '智能咨询', desc: '政策问答与模板检索', url: '/pages/consult/index', color: 'blue' },
      { title: '党团流程', desc: '查看当前阶段与待办', url: '/pages/party/index', color: 'red' },
      { title: '通知公告', desc: '精准推送与未读提醒', url: '/pages/notices/index', color: 'green' },
      { title: '电子服务', desc: '证明申请与办理引导', url: '/pages/services/index', color: 'purple' },
      { title: '学业分析', desc: '学分完成与选课建议', url: '/pages/academics/index', color: 'orange' }
    ]
  },

  navigate(event) {
    const url = event.currentTarget.dataset.url
    const tabPages = ['/pages/consult/index', '/pages/party/index', '/pages/notices/index', '/pages/profile/index']
    if (tabPages.includes(url)) {
      wx.switchTab({ url })
      return
    }
    wx.navigateTo({ url })
  },

  switchTab(event) {
    wx.switchTab({ url: event.currentTarget.dataset.url })
  }
})
