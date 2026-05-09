const { academics } = require('../../data/mock')

Page({
  data: {
    academics: {
      ...academics,
      modules: academics.modules.map((item) => ({
        ...item,
        percent: Math.min(100, Math.round((item.earned / item.required) * 100)),
        tagClass: item.status === 'normal' ? 'tag-ok' : item.status === 'danger' ? 'tag-warn' : ''
      }))
    },
    percent: Math.round((academics.earnedCredits / academics.totalCredits) * 100)
  },

  uploadTranscript() {
    wx.showToast({ title: '初版使用模拟分析', icon: 'none' })
  }
})
