const app = getApp();

Page({
  data: {
    currentYear: new Date().getFullYear(),
    selectedYear: new Date().getFullYear(),
    showResult: false,
    yearInfo: {},
    resultInfo: {}
  },

  onLoad() {
    // 加载当前年份信息
    const currentYear = new Date().getFullYear();
    const yearInfo = app.getYearInfo(currentYear);
    
    this.setData({
      currentYear,
      selectedYear: currentYear,
      yearInfo,
      showResult: true,
      resultInfo: yearInfo
    });
  },

  onYearChange(e) {
    const year = parseInt(e.detail.value);
    const resultInfo = app.getYearInfo(year);
    
    this.setData({
      selectedYear: year,
      resultInfo,
      showResult: true
    });
    
    wx.showToast({
      title: `已切换至${year}年`,
      icon: 'none',
      duration: 1500
    });
  },

  /** 从查询结果下方点击「查看双轨调理方案」：带当前选中年份跳转到调理方案 tab */
  goToPlanWithYear(e) {
    const year = e.currentTarget.dataset.year;
    if (year) {
      getApp().globalData.planYearFromIndex = year;
    }
    wx.switchTab({
      url: '/pages/plan/plan'
    });
  },

  /** 快捷功能里点击「调理方案」：跳转到调理方案 tab */
  goToPlanTab() {
    wx.switchTab({ url: '/pages/plan/plan' });
  },

  /** 快捷功能里点击「年历查询」：跳转到年历 tab */
  goToCalendarTab() {
    wx.switchTab({ url: '/pages/calendar/calendar' });
  },

  /** 快捷功能里点击「刻中推算」：跳转到推算 tab */
  goToCalcTab() {
    wx.switchTab({ url: '/pages/calc/calc' });
  },

  /** 快捷功能里点击「理论知识」：跳转到知识 tab */
  goToKnowledgeTab() {
    wx.switchTab({ url: '/pages/knowledge/knowledge' });
  },

  onShareAppMessage() {
    return {
      title: '五运六气推算 - 基于黄帝内经',
      path: '/pages/index/index',
      imageUrl: '/images/share.png'
    };
  },

  onShareTimeline() {
    return {
      title: '五运六气推算 - 了解年份气候特征',
      query: ''
    };
  }
});
