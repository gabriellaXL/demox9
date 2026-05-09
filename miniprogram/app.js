App({
  onLaunch() {
    const profile = wx.getStorageSync('studentProfile')
    if (profile) {
      this.globalData.student = profile
    }
  },

  globalData: {
    hasLogin: true,
    student: null
  }
})
