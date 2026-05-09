const { student, applications, reminders } = require('../../data/mock')

Page({
  data: {
    student,
    applications,
    reminders,
    settings: [
      '个人信息脱敏展示',
      '通知订阅与已读管理',
      '常用模板下载记录',
      '联系学院管理员'
    ]
  },

  goServices() {
    wx.navigateTo({ url: '/pages/services/index' })
  },

  goAcademics() {
    wx.navigateTo({ url: '/pages/academics/index' })
  },

  contactAdmin(event) {
    const title = event.currentTarget.dataset.title
    wx.showModal({
      title,
      content: title === '联系学院管理员' ? '请联系学院学生事务办公室或辅导员处理人工咨询。' : '该功能将在后续版本接入真实后台。',
      showCancel: false
    })
  }
})
