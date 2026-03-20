const app = getApp();

// 简易农历转换（简化版）
function solarToLunar(year, month, day) {
  // 返回简化版农历日期
  const lunarMonths = ['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊'];
  const ganZhi = app.getGanZhi(year);
  return `${ganZhi.ganZhi}年 ${lunarMonths[month-1]}月`;
}

Page({
  data: {
    selectedDate: '',
    year: 0,
    month: 0,
    day: 0,
    lunarDate: '',
    ganZhi: {},
    wuYun: {},
    result: null,
    showSteps: false,
    showPrediction: false,
    jiGong: ''
  },

  onLoad() {
    // 默认选中今天
    const today = new Date();
    const dateStr = today.toISOString().split('T')[0];
    this.setDate(dateStr);
  },

  setDate(dateStr) {
    const [year, month, day] = dateStr.split('-').map(Number);
    const ganZhi = app.getGanZhi(year);
    const wuYun = app.getWuYun(ganZhi.gan);
    const lunarDate = solarToLunar(year, month, day);
    
    // 计算天干寄宫
    const jiGongMap = {
      '甲': '寅位（东北偏东）',
      '乙': '辰位（东南偏东）',
      '丙': '巳位（东南偏南）',
      '丁': '未位（西南偏南）',
      '戊': '巳位（东南偏南）',
      '己': '未位（西南偏南）',
      '庚': '申位（西南偏西）',
      '辛': '戌位（西北偏西）',
      '壬': '亥位（西北偏北）',
      '癸': '丑位（东北偏北）'
    };
    
    this.setData({
      selectedDate: dateStr,
      year,
      month,
      day,
      lunarDate,
      ganZhi,
      wuYun,
      jiGong: jiGongMap[ganZhi.gan]
    });
  },

  onDateChange(e) {
    this.setDate(e.detail.value);
  },

  calculate() {
    wx.showLoading({ title: '推算中...' });
    
    setTimeout(() => {
      const { year, month, day } = this.data;
      const result = app.calculateKeZhongShu(year, month, day);
      
      this.setData({
        result,
        showSteps: false
      });
      
      wx.hideLoading();
      
      wx.showToast({
        title: '推算完成',
        icon: 'success',
        duration: 1500
      });
    }, 500);
  },

  toggleSteps() {
    this.setData({
      showSteps: !this.data.showSteps
    });
  },

  togglePrediction() {
    this.setData({
      showPrediction: !this.data.showPrediction
    });
  }
});
