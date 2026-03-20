Page({
  data: {
    activeTab: 'base',
    tianganTable: [
      { gan: '甲', wuxing: '土', yinyang: '阳' },
      { gan: '乙', wuxing: '金', yinyang: '阴' },
      { gan: '丙', wuxing: '水', yinyang: '阳' },
      { gan: '丁', wuxing: '木', yinyang: '阴' },
      { gan: '戊', wuxing: '火', yinyang: '阳' },
      { gan: '己', wuxing: '土', yinyang: '阴' },
      { gan: '庚', wuxing: '金', yinyang: '阳' },
      { gan: '辛', wuxing: '水', yinyang: '阴' },
      { gan: '壬', wuxing: '木', yinyang: '阳' },
      { gan: '癸', wuxing: '火', yinyang: '阴' }
    ],
    wuyunList: [
      {
        wuxing: '木', tiangan: '丁壬', taiguo: '壬', buji: '丁',
        sheng: 3, cheng: 8, color: '#27ae60',
        feature: '风气流行，生机旺盛，易生风病'
      },
      {
        wuxing: '火', tiangan: '戊癸', taiguo: '戊', buji: '癸',
        sheng: 2, cheng: 7, color: '#e74c3c',
        feature: '炎暑流行，热病易发'
      },
      {
        wuxing: '土', tiangan: '甲己', taiguo: '甲', buji: '己',
        sheng: 5, cheng: 5, color: '#d4a574',
        feature: '湿土之气，脾胃相关'
      },
      {
        wuxing: '金', tiangan: '乙庚', taiguo: '庚', buji: '乙',
        sheng: 4, cheng: 9, color: '#f39c12',
        feature: '燥凉之气，肺系疾病'
      },
      {
        wuxing: '水', tiangan: '丙辛', taiguo: '丙', buji: '辛',
        sheng: 1, cheng: 6, color: '#3498db',
        feature: '寒水之气，肾系疾病'
      }
    ],
    liuqiList: [
      {
        name: '厥阴风木', dizhi: '巳亥', shuxing: '风',
        benwei: '亥（西北）', sheng: 3, cheng: 8,
        bgColor: '#e8f5e9',
        zangfu: '肝、胆',
        bingzheng: '头痛眩晕、情绪抑郁、目赤'
      },
      {
        name: '少阴君火', dizhi: '子午', shuxing: '热',
        benwei: '午（南）', sheng: 2, cheng: 7,
        bgColor: '#ffebee',
        zangfu: '心、小肠',
        bingzheng: '心烦失眠、口舌生疮'
      },
      {
        name: '太阴湿土', dizhi: '丑未', shuxing: '湿',
        benwei: '未（西南）', sheng: 5, cheng: 5,
        bgColor: '#fff3e0',
        zangfu: '脾、胃',
        bingzheng: '腹胀便溏、食欲不振'
      },
      {
        name: '少阳相火', dizhi: '寅申', shuxing: '暑',
        benwei: '寅（东北）', sheng: 2, cheng: 7,
        bgColor: '#fbe9e7',
        zangfu: '心包、三焦',
        bingzheng: '胸闷烦热、疮疡'
      },
      {
        name: '阳明燥金', dizhi: '卯酉', shuxing: '燥',
        benwei: '酉（西）', sheng: 4, cheng: 9,
        bgColor: '#fff8e1',
        zangfu: '肺、大肠',
        bingzheng: '干咳便秘、皮肤干燥'
      },
      {
        name: '太阳寒水', dizhi: '辰戌', shuxing: '寒',
        benwei: '子（北）', sheng: 1, cheng: 6,
        bgColor: '#e3f2fd',
        zangfu: '肾、膀胱',
        bingzheng: '腰膝冷痛、畏寒'
      }
    ],
    sitianTable: [
      { dizhi: '子午', sitian: '少阴君火', zaiquan: '阳明燥金' },
      { dizhi: '丑未', sitian: '太阴湿土', zaiquan: '太阳寒水' },
      { dizhi: '寅申', sitian: '少阳相火', zaiquan: '厥阴风木' },
      { dizhi: '卯酉', sitian: '阳明燥金', zaiquan: '少阴君火' },
      { dizhi: '辰戌', sitian: '太阳寒水', zaiquan: '太阴湿土' },
      { dizhi: '巳亥', sitian: '厥阴风木', zaiquan: '少阳相火' }
    ],
    calcSteps: [
      { step: 1, title: '积年乃减其一', desc: '计算从历元年到目标年的年数，再减一调整起点' },
      { step: 2, title: '次七因之', desc: '乘以7，对应七政周期' },
      { step: 3, title: '次十九除之', desc: '除以19，商用于下一步，余数为闰数' },
      { step: 4, title: '次十二乘之', desc: '用步骤3的商乘以12，对应十二月' },
      { step: 5, title: '乘后却加入闰数', desc: '加上闰数以补偿闰月影响' },
      { step: 6, title: '后加入本月数', desc: '加上农历月份数' },
      { step: 7, title: '次下位别张之', desc: '取数字后两位，半之取整' },
      { step: 8, title: '次出却闰数', desc: '减去闰数和五行数5' },
      { step: 11, title: '后加月下令日', desc: '加上农历日期' },
      { step: 12, title: '次六十去之', desc: '除以60取余数，对应六十甲子' },
      { step: 13, title: '乃百乘之', desc: '乘以100，除以87取余数' },
      { step: 14, title: '乃加入运数', desc: '加入五运数（太过用成数，不及用生数）' },
      { step: 15, title: '阴阳调整', desc: '阳年逢偶数加一，阴年逢奇数减一' },
      { step: 16, title: '得日下刻中之数', desc: '最终结果，1刻=14.4分钟' }
    ]
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ activeTab: tab });
  }
});
