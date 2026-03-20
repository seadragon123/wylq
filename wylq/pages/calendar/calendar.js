const app = getApp();

Page({
  data: {
    startYear: 2020,
    endYear: 2030,
    currentFilter: 'all',
    yearList: [],
    filteredList: [],
    showModal: false,
    selectedYearInfo: {},
    pageSize: 20,
    currentPage: 1
  },

  onLoad() {
    this.generateYearList();
  },

  // 生成年份列表
  generateYearList() {
    const { startYear, endYear } = this.data;
    const list = [];
    
    for (let year = startYear; year <= endYear; year++) {
      list.push(app.getYearInfo(year));
    }
    
    this.setData({
      yearList: list,
      filteredList: list.slice(0, this.data.pageSize)
    });
  },

  // 起始年变化
  onStartYearChange(e) {
    const year = parseInt(e.detail.value);
    if (year > this.data.endYear) {
      wx.showToast({
        title: '起始年不能大于结束年',
        icon: 'none'
      });
      return;
    }
    this.setData({ startYear: year }, () => {
      this.generateYearList();
    });
  },

  // 结束年变化
  onEndYearChange(e) {
    const year = parseInt(e.detail.value);
    if (year < this.data.startYear) {
      wx.showToast({
        title: '结束年不能小于起始年',
        icon: 'none'
      });
      return;
    }
    this.setData({ endYear: year }, () => {
      this.generateYearList();
    });
  },

  // 设置筛选
  setFilter(e) {
    const type = e.currentTarget.dataset.type;
    let filtered = this.data.yearList;
    
    if (type !== 'all') {
      filtered = this.data.yearList.filter(item => item.sitian === type);
    }
    
    this.setData({
      currentFilter: type,
      filteredList: filtered.slice(0, this.data.pageSize),
      currentPage: 1
    });
  },

  // 加载更多
  loadMore() {
    const { currentPage, pageSize, yearList, currentFilter } = this.data;
    let list = yearList;
    
    if (currentFilter !== 'all') {
      list = yearList.filter(item => item.sitian === currentFilter);
    }
    
    const nextPage = currentPage + 1;
    const newList = list.slice(0, nextPage * pageSize);
    
    this.setData({
      filteredList: newList,
      currentPage: nextPage
    });
  },

  // 显示详情
  showDetail(e) {
    const year = e.currentTarget.dataset.year;
    const info = this.data.yearList.find(item => item.year === year);
    
    this.setData({
      selectedYearInfo: info,
      showModal: true
    });
  },

  // 关闭弹窗
  closeModal() {
    this.setData({ showModal: false });
  }
});
