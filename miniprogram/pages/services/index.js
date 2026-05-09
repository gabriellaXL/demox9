const { student, serviceItems, applications } = require('../../data/mock')

Page({
  data: {
    student,
    serviceItems: serviceItems.map((item, index) => ({
      ...item,
      activeClass: index === 0 ? 'service-active' : '',
      typeClass: item.type === '学院在线审批' ? 'tag-ok' : ''
    })),
    applications: applications.map((item) => ({
      ...item,
      statusClass: item.status === '审核通过' ? 'tag-ok' : 'tag-warn'
    })),
    selectedService: {
      ...serviceItems[0],
      activeClass: 'service-active',
      typeClass: serviceItems[0].type === '学院在线审批' ? 'tag-ok' : ''
    }
  },

  selectService(event) {
    const id = event.currentTarget.dataset.id
    const selectedService = serviceItems.find((item) => item.id === id)
    this.setData({
      serviceItems: serviceItems.map((item) => ({
        ...item,
        activeClass: item.id === id ? 'service-active' : '',
        typeClass: item.type === '学院在线审批' ? 'tag-ok' : ''
      })),
      selectedService: {
        ...selectedService,
        typeClass: selectedService.type === '学院在线审批' ? 'tag-ok' : ''
      }
    })
  },

  submitApplication() {
    wx.showModal({
      title: '提交成功',
      content: '系统已生成申请记录和证明预览，当前状态为待审核。',
      showCancel: false
    })
  },

  previewCertificate() {
    wx.showModal({
      title: '证明预览',
      content: `${student.name}，${student.studentNo}，${student.grade}${student.major}学生。此为演示预览，正式文件以学院审核结果为准。`,
      showCancel: false
    })
  }
})
