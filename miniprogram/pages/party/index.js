const { student, processNodes, reminders } = require('../../data/mock')

Page({
  data: {
    student,
    processNodes,
    reminders,
    completedCount: processNodes.filter((node) => node.status === 'done').length,
    currentNode: processNodes.find((node) => node.status === 'current')
  },

  submitReport() {
    wx.showToast({ title: '已记录提交意向', icon: 'success' })
  }
})
