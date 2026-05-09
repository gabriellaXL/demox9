const { notices } = require('../../data/mock')

const tabs = ['全部', '党团', '奖助', '就业', '后勤']
const tabItems = tabs.map((title, index) => ({
  title,
  activeClass: index === 0 ? 'tab-active' : ''
}))

Page({
  data: {
    tabs: tabItems,
    activeTab: '全部',
    notices,
    filteredNotices: notices,
    unreadCount: notices.filter((notice) => notice.unread).length,
    selectedNotice: notices[0]
  },

  switchTab(event) {
    const activeTab = event.currentTarget.dataset.tab
    const filteredNotices = activeTab === '全部' ? notices : notices.filter((notice) => notice.tag === activeTab)
    this.setData({
      activeTab,
      tabs: tabs.map((title) => ({
        title,
        activeClass: title === activeTab ? 'tab-active' : ''
      })),
      filteredNotices,
      selectedNotice: filteredNotices[0] || null
    })
  },

  showNotice(event) {
    const selectedNotice = notices.find((notice) => notice.id === event.currentTarget.dataset.id)
    this.setData({ selectedNotice })
  },

  markRead() {
    if (!this.data.selectedNotice) return
    wx.showToast({ title: '已标记已读', icon: 'success' })
  }
})
