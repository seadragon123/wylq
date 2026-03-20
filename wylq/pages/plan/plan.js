const app = getApp();

Page({
  data: {
    selectedYear: new Date().getFullYear(),
    constitutionIndex: 0,
    selectedConstitution: { key: 'pinghe', name: '平和质', desc: '阴阳气血调和' },
    constitutionNames: [],
    plan: null
  },

  onLoad(options) {
    // 初始化体质类型列表
    const constitutions = app.globalData.constitutionTypes;
    const names = constitutions.map(item => item.name);
    
    // 获取年份：优先 url 参数，其次首页传入的 globalData（tabBar 无法通过 url 传参）
    let year = options.year ? parseInt(options.year) : null;
    if (year == null && app.globalData.planYearFromIndex != null) {
      year = app.globalData.planYearFromIndex;
      app.globalData.planYearFromIndex = null; // 用后清空，避免影响其他入口
    }
    if (year == null) {
      year = new Date().getFullYear();
    }
    
    this.setData({
      constitutionNames: names,
      selectedYear: year
    });
    
    // 加载当前年份的方案
    this.loadPlan();
  },

  // 加载调理方案
  loadPlan() {
    const { selectedYear, selectedConstitution } = this.data;
    const plan = app.getCompletePlan(selectedYear, selectedConstitution.key);
    
    this.setData({
      plan: plan
    });
    
    console.log('加载调理方案:', plan);
  },

  // 年份选择变化
  onYearChange(e) {
    const year = parseInt(e.detail.value);
    this.setData({
      selectedYear: year
    }, () => {
      this.loadPlan();
      wx.showToast({
        title: `已切换至${year}年`,
        icon: 'none',
        duration: 1500
      });
    });
  },

  // 体质选择变化
  onConstitutionChange(e) {
    const index = e.detail.value;
    const constitutions = app.globalData.constitutionTypes;
    
    this.setData({
      constitutionIndex: index,
      selectedConstitution: constitutions[index]
    }, () => {
      this.loadPlan();
      wx.showToast({
        title: `已选择${constitutions[index].name}`,
        icon: 'none',
        duration: 1500
      });
    });
  },

  // 分享给朋友
  onShareAppMessage() {
    const { plan } = this.data;
    return {
      title: `${plan.year}年五运六气调理方案 - ${plan.ganZhi}`,
      path: `/pages/plan/plan?year=${plan.year}&constitution=${plan.constitution}`,
      imageUrl: '/images/share-plan.png'
    };
  },

  // 分享到朋友圈
  onShareTimeline() {
    const { plan } = this.data;
    return {
      title: `${plan.year}年(${plan.ganZhi})五运六气双轨调理方案`,
      query: `year=${plan.year}&constitution=${plan.constitution}`
    };
  }
});
