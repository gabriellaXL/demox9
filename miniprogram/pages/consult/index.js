const { policyItems } = require('../../data/mock')

function matchesPolicy(item, keyword) {
  if (!keyword) return true
  const text = [item.question, item.answer, item.category].concat(item.keywords).join('')
  return text.toLowerCase().includes(keyword.toLowerCase())
}

Page({
  data: {
    keyword: '',
    policyItems,
    results: policyItems,
    activeResult: null,
    hotQuestions: policyItems.map((item) => item.question)
  },

  onInput(event) {
    this.setData({ keyword: event.detail.value })
  },

  search() {
    const keyword = this.data.keyword.trim()
    const results = policyItems.filter((item) => matchesPolicy(item, keyword))
    this.setData({
      results,
      activeResult: results[0] || null
    })
  },

  useQuestion(event) {
    const keyword = event.currentTarget.dataset.question
    const results = policyItems.filter((item) => matchesPolicy(item, keyword))
    this.setData({
      keyword,
      results,
      activeResult: results[0] || null
    })
  },

  showDetail(event) {
    const activeResult = policyItems.find((item) => item.id === event.currentTarget.dataset.id)
    this.setData({ activeResult })
  },

  copyAnswer() {
    if (!this.data.activeResult) return
    wx.setClipboardData({ data: this.data.activeResult.answer })
  }
})
