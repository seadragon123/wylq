// app.js - 小程序入口
App({
  globalData: {
    userInfo: null,
    /** 从首页「查看双轨调理方案」传入的年份（tabBar 无法通过 url 传参，用此传递） */
    planYearFromIndex: null,
    // 基础数据配置
    tiangan: ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'],
    dizhi: ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'],
    wuxing: {
      tiangan: { '甲': '土', '乙': '金', '丙': '水', '丁': '木', '戊': '火', '己': '土', '庚': '金', '辛': '水', '壬': '木', '癸': '火' },
      dizhi: { '子': '水', '丑': '土', '寅': '木', '卯': '木', '辰': '土', '巳': '火', '午': '火', '未': '土', '申': '金', '酉': '金', '戌': '土', '亥': '水' }
    },
    // 五运生成数
    yunNumbers: {
      '木': { sheng: 3, cheng: 8 },
      '火': { sheng: 2, cheng: 7 },
      '土': { sheng: 5, cheng: 5 },
      '金': { sheng: 4, cheng: 9 },
      '水': { sheng: 1, cheng: 6 }
    },
    // 地支河图数
    dizhiNumbers: { '子': 1, '丑': 5, '寅': 8, '卯': 3, '辰': 5, '巳': 4, '午': 9, '未': 5, '申': 2, '酉': 7, '戌': 5, '亥': 6 },
    // 司天在泉对照
    sitianZaiquan: {
      '子午': { sitian: '少阴君火', zaiquan: '阳明燥金', shuxing: '热', sheng: 2, cheng: 7 },
      '丑未': { sitian: '太阴湿土', zaiquan: '太阳寒水', shuxing: '湿', sheng: 5, cheng: 5 },
      '寅申': { sitian: '少阳相火', zaiquan: '厥阴风木', shuxing: '暑', sheng: 2, cheng: 7 },
      '卯酉': { sitian: '阳明燥金', zaiquan: '少阴君火', shuxing: '燥', sheng: 4, cheng: 9 },
      '辰戌': { sitian: '太阳寒水', zaiquan: '太阴湿土', shuxing: '寒', sheng: 1, cheng: 6 },
      '巳亥': { sitian: '厥阴风木', zaiquan: '少阳相火', shuxing: '风', sheng: 3, cheng: 8 }
    },
    
    // ===== 新增：三因司天方药库 =====
    wuyunFang: {
      '甲': {
        name: '苓术汤',
        composition: '茯苓15g、白术12g、厚朴10g、青皮6g、干姜6g、半夏9g、草果3g、甘草6g',
        functions: '健脾燥湿，行气消胀',
        indications: '土运太过之年，湿困脾胃，症见腹胀、泄泻、身体困重',
        usage: '水煎服，每日1剂，分2次温服',
        color: '#d4a574'
      },
      '乙': {
        name: '紫菀汤',
        composition: '紫菀12g、桑白皮10g、人参6g、黄芪15g、地骨皮10g、杏仁10g、甘草6g',
        functions: '补肺益气，止咳平喘',
        indications: '金运不及之年，肺气虚弱，症见气短、咳嗽无力、易感冒',
        usage: '水煎服，每日1剂，分2次温服',
        color: '#f39c12'
      },
      '丙': {
        name: '川连茯苓汤',
        composition: '黄连6g、茯苓15g、麦冬12g、五味子6g、人参6g、桂枝6g、白术10g、甘草6g',
        functions: '清热利湿，养阴益气',
        indications: '水运太过之年，湿热内蕴，症见小便不利、水肿、心烦',
        usage: '水煎服，每日1剂，分2次温服',
        color: '#3498db'
      },
      '丁': {
        name: '苁蓉牛膝汤',
        composition: '肉苁蓉15g、牛膝12g、枸杞子12g、木瓜10g、杜仲12g、菟丝子10g、当归10g、甘草6g',
        functions: '补肝养血，强筋壮骨',
        indications: '木运不及之年，肝血不足，症见目涩、筋挛、腰膝酸软',
        usage: '水煎服，每日1剂，分2次温服',
        color: '#27ae60'
      },
      '戊': {
        name: '麦门冬汤',
        composition: '麦冬15g、黄连6g、莲子心3g、竹叶10g、生地15g、五味子6g、人参6g、甘草6g',
        functions: '清心泻火，养阴生津',
        indications: '火运太过之年，心火亢盛，症见心烦、口渴、口舌生疮',
        usage: '水煎服，每日1剂，分2次温服',
        color: '#e74c3c'
      },
      '己': {
        name: '白术厚朴汤',
        composition: '白术15g、厚朴10g、半夏9g、藿香10g、陈皮6g、砂仁6g、茯苓15g、甘草6g',
        functions: '健脾和胃，行气化湿',
        indications: '土运不及之年，脾胃虚弱，症见食少、腹胀、便溏',
        usage: '水煎服，每日1剂，分2次温服',
        color: '#d4a574'
      },
      '庚': {
        name: '牛膝木瓜汤',
        composition: '牛膝12g、木瓜10g、白芍12g、黄柏6g、知母10g、生地15g、龟板15g、甘草6g',
        functions: '柔肝润燥，养阴清热',
        indications: '金运太过之年，燥邪伤肝，症见干咳、咽干、筋脉拘急',
        usage: '水煎服，每日1剂，分2次温服',
        color: '#f39c12'
      },
      '辛': {
        name: '五味子汤',
        composition: '五味子10g、熟地15g、山茱萸12g、附子6g、肉桂3g、茯苓15g、山药15g、甘草6g',
        functions: '温补肾阳，固精缩尿',
        indications: '水运不及之年，肾阳不足，症见腰膝酸软、畏寒、耳鸣',
        usage: '水煎服，每日1剂，分2次温服',
        color: '#3498db'
      },
      '壬': {
        name: '枇杷叶散',
        composition: '枇杷叶12g、栀子10g、黄芩10g、桑白皮12g、杏仁10g、前胡10g、瓜蒌15g、甘草6g',
        functions: '清肺泻肝，止咳平喘',
        indications: '木运太过之年，肝火犯肺，症见咳嗽、胸闷、头痛眩晕',
        usage: '水煎服，每日1剂，分2次温服',
        color: '#27ae60'
      },
      '癸': {
        name: '黄芪茯神汤',
        composition: '黄芪20g、茯神15g、远志6g、酸枣仁15g、人参6g、当归10g、龙眼肉12g、甘草6g',
        functions: '补心益气，养血安神',
        indications: '火运不及之年，心阳不足，症见心悸、失眠、精神萎靡',
        usage: '水煎服，每日1剂，分2次温服',
        color: '#e74c3c'
      }
    },
    
    // ===== 新增：五运详细预测数据（化数、民病、气候物候病候）=====
    wuyunPrediction: {
      '甲': {
        name: '土运太过',
        huaShu: { sheng: 5, cheng: 5, desc: '土用成数五，雨湿流行' },
        minBing: '腹痛、清厥、意不乐、体重、烦冤、肌肉痿、足痿不收、行善瘈、脚下痛、饮发中满、食减、四肢不举',
        yearFeature: '湿气偏胜，土胜水负，肾水受邪。岁土太过，雨湿流行，肾水受邪。上应镇星（土星）',
        climate: {
          spring: '春寒多雨，土气偏胜',
          summer: '湿热交蒸，雨水偏多',
          autumn: '湿凉相搏，雾气重',
          winter: '冬暖多湿，雪水交融'
        },
        wuHou: {
          plants: '草木茂盛而多湿，谷物易生虫霉变',
          animals: '虫兽多疾，鱼类繁殖过盛',
          geography: '江河泛滥，地气潮湿，泉水上涌'
        },
        bingHou: {
          season1: '初之气（大寒-春分）：民病多得温病',
          season2: '二之气（春分-小满）：湿热相搏，民病湿温',
          season3: '三之气（小满-大暑）：土气盛，民病腹胀',
          season4: '四之气（大暑-秋分）：湿热未退，民病泄泻',
          season5: '五之气（秋分-小雪）：湿凉相搏，民病咳喘',
          season6: '终之气（小雪-大寒）：寒湿气胜，民病关节痛'
        }
      },
      '乙': {
        name: '金运不及',
        huaShu: { sheng: 4, cheng: 9, desc: '金从生数四，炎火乃行' },
        minBing: '肩背瞀重、鼽嚏、血便注下、咳逆、心胁暴痛、不能反侧、嗌干、面尘、身无膏泽、足外反热',
        yearFeature: '火气来胜，燥气后退，肺金受邪。岁金不及，炎火乃行，生气乃用，长气专胜，庶物以茂',
        climate: {
          spring: '温风时至，万物早荣',
          summer: '炎热过盛，干旱少雨',
          autumn: '秋行夏令，应凉反热',
          winter: '冬温少雪，蛰虫不藏'
        },
        wuHou: {
          plants: '草木茂盛而结实不实，白谷不成',
          animals: '肺病多，毛虫类繁盛',
          geography: '金石之地气泄，山泽多热'
        },
        bingHou: {
          season1: '初之气：风火相搏，民病头痛',
          season2: '二之气：火热偏胜，民病血热',
          season3: '三之气：炎暑盛行，民病热中',
          season4: '四之气：湿热相蒸，民病黄疸',
          season5: '五之气：燥气来复，民病咳嗽',
          season6: '终之气：寒水司令，民病寒泄'
        }
      },
      '丙': {
        name: '水运太过',
        huaShu: { sheng: 1, cheng: 6, desc: '水用成数六，寒气流行' },
        minBing: '身热、烦心、躁悸、阴厥、上下中寒、谵妄、心痛、血溢、血泄、不时立、善谵、善忘、善悲、厥逆、痞坚、腹满',
        yearFeature: '寒气偏胜，水胜火负，心火受邪。岁水太过，寒气流行，邪害心火。上应辰星（水星）',
        climate: {
          spring: '春寒严重，冰雪晚融',
          summer: '夏凉多雨，热气不行',
          autumn: '早寒早霜，凉气逼人',
          winter: '严寒酷冷，冰雪累月'
        },
        wuHou: {
          plants: '草木晚生早凋，谷物不熟',
          animals: '鳞虫类盛，猪鱼繁衍',
          geography: '河水泛滥，冰雪厚积，泉水多冰'
        },
        bingHou: {
          season1: '初之气：寒始肃，民病心寒',
          season2: '二之气：寒气不行，民病热中',
          season3: '三之气：寒雨数至，民病寒湿',
          season4: '四之气：风雨交争，民病水肿',
          season5: '五之气：寒气早至，民病痹厥',
          season6: '终之气：寒冰凛冽，民病关节拘急'
        }
      },
      '丁': {
        name: '木运不及',
        huaShu: { sheng: 3, cheng: 8, desc: '木从生数三，燥气乃行' },
        minBing: '中清、胠胁痛、少腹痛、肠鸣、溏泄、凉雨时至、上应太白（金星）',
        yearFeature: '燥金来胜，风气后退，肝木受邪。岁木不及，燥乃大行，生气失应，草木晚荣',
        climate: {
          spring: '春寒多风，草木晚荣',
          summer: '夏行秋令，凉气时至',
          autumn: '燥气早行，霜降早至',
          winter: '冬寒风冽，草木早凋'
        },
        wuHou: {
          plants: '草木晚生，谷物少实',
          animals: '毛虫类不育，介虫类盛',
          geography: '山林枯槁，泉源减流'
        },
        bingHou: {
          season1: '初之气：地气迁，燥气始',
          season2: '二之气：燥凉相搏，民病咳逆',
          season3: '三之气：凉气乃行，民病胁痛',
          season4: '四之气：风雨交争，民病暴仆',
          season5: '五之气：燥令行，民病皮肤皴',
          season6: '终之气：寒大举，民病骨节痛'
        }
      },
      '戊': {
        name: '火运太过',
        huaShu: { sheng: 2, cheng: 7, desc: '火用成数七，炎暑流行' },
        minBing: '疟、少气、咳喘、血溢、血泄、注下、嗌燥、耳聋、中热、肩背热、胸中痛、胁支满、胁痛、膺背肩胛间痛、两臂内痛',
        yearFeature: '热气偏胜，火胜金负，肺金受邪。岁火太过，炎暑流行，肺金受邪。上应荧惑（火星）',
        climate: {
          spring: '春温早至，草木早荣',
          summer: '酷热亢旱，烈日炎炎',
          autumn: '秋阳肆虐，应凉反热',
          winter: '冬温少雪，蛰虫不伏'
        },
        wuHou: {
          plants: '草木早荣晚凋，谷物早实',
          animals: '羽虫类盛，禽鸟繁殖',
          geography: '金石流烁，河井干涸'
        },
        bingHou: {
          season1: '初之气：地气迁，暑气始',
          season2: '二之气：大火正，民病温疠',
          season3: '三之气：炎暑至，民病热厥',
          season4: '四之气：寒热交争，民病疟',
          season5: '五之气：阳气乃降，民病中寒',
          season6: '终之气：水气来复，民病肿'
        }
      },
      '己': {
        name: '土运不及',
        huaShu: { sheng: 5, cheng: 5, desc: '土用生数五，风乃大行' },
        minBing: '飧泄、霍乱、体重、腹痛、筋骨繇复、肌肉瞤酸、善怒、胸胁暴痛、下引少腹、善太息',
        yearFeature: '风气来胜，湿气后退，脾土受邪。岁土不及，风乃大行，化气不令，草木茂荣',
        climate: {
          spring: '春风暴至，时有大风',
          summer: '风雨不时，湿气不调',
          autumn: '秋风早至，燥湿相搏',
          winter: '冬寒风冽，土气不藏'
        },
        wuHou: {
          plants: '草木茂荣而不实，谷物徒长',
          animals: '毛虫类盛，狐兔繁衍',
          geography: '地气不藏，尘土飞扬'
        },
        bingHou: {
          season1: '初之气：风气流行，民病泄泻',
          season2: '二之气：风湿相搏，民病胀满',
          season3: '三之气：土气虚弱，民病飧泄',
          season4: '四之气：风雨交争，民病痿厥',
          season5: '五之气：燥气来复，民病咳嗽',
          season6: '终之气：寒大举，民病腹满'
        }
      },
      '庚': {
        name: '金运太过',
        huaShu: { sheng: 4, cheng: 9, desc: '金用成数九，燥气流行' },
        minBing: '肩背痛、胸中痛、胁支满、胁痛、膺背肩胛间痛、两臂内痛、喘咳逆气、肩背痛、尻阴股膝髀腨䯒足皆病',
        yearFeature: '燥气偏胜，金胜木负，肝木受邪。岁金太过，燥气流行，肝木受邪。上应太白（金星）',
        climate: {
          spring: '春行秋令，凉气早至',
          summer: '夏有凉意，燥热相搏',
          autumn: '燥气亢盛，草木早凋',
          winter: '冬寒风燥，冰雪坚凝'
        },
        wuHou: {
          plants: '草木早凋，谷物坚成',
          animals: '介虫类盛，鸡雉繁衍',
          geography: '山泽多燥，金石气盛'
        },
        bingHou: {
          season1: '初之气：燥气始行，民病咳嗽',
          season2: '二之气：燥凉相搏，民病胁痛',
          season3: '三之气：燥令行，民病身重',
          season4: '四之气：寒雨害物，民病痿',
          season5: '五之气：燥气复行，民病皮毛皴',
          season6: '终之气：寒气举，民病关节不利'
        }
      },
      '辛': {
        name: '水运不及',
        huaShu: { sheng: 1, cheng: 6, desc: '水从生数一，湿乃大行' },
        minBing: '喘咳、血溢、血泄、鼽嚏、目赤、眦疡、寒厥入胃、心痛、腰痛、大关节不利、屈伸不便、善厥逆、痞坚、腹满',
        yearFeature: '湿气来胜，寒气后退，肾水受邪。岁水不及，湿乃大行，长气反用，其化乃速',
        climate: {
          spring: '春温多湿，雨雾蒙蒙',
          summer: '暑雨数至，湿热相蒸',
          autumn: '秋雨连绵，湿气未退',
          winter: '冬温少寒，蛰虫不藏'
        },
        wuHou: {
          plants: '草木茂荣而多湿，谷物生虫',
          animals: '鳞虫类不育，倮虫类盛',
          geography: '泉源涌出，地气多湿'
        },
        bingHou: {
          season1: '初之气：地气迁，湿气胜',
          season2: '二之气：湿热相搏，民病黄疸',
          season3: '三之气：暑雨至，民病水肿',
          season4: '四之气：风湿交争，民病痿厥',
          season5: '五之气：燥气行，民病皮皴',
          season6: '终之气：寒大举，民病骨节痛'
        }
      },
      '壬': {
        name: '木运太过',
        huaShu: { sheng: 3, cheng: 8, desc: '木用成数八，风气流行' },
        minBing: '飧泄、食减、体重、烦冤、肠鸣、胁支满、眩冒、巅疾、呕吐、甚则忽忽善怒、眩冒巅疾',
        yearFeature: '风气偏胜，木胜土负，脾土受邪。岁木太过，风气流行，脾土受邪。上应岁星（木星）',
        climate: {
          spring: '春风大至，木气偏胜',
          summer: '风暑相搏，雨少风多',
          autumn: '秋行春令，凉风不至',
          winter: '冬寒风冽，木气未藏'
        },
        wuHou: {
          plants: '草木早荣，枝条茂长',
          animals: '毛虫类盛，虎豹繁衍',
          geography: '山林震动，风气大行'
        },
        bingHou: {
          season1: '初之气：风气始行，民病泄泻',
          season2: '二之气：风暑相搏，民病热中',
          season3: '三之气：风气盛，民病胀满',
          season4: '四之气：风雨交争，民病暴仆',
          season5: '五之气：燥气行，民病皮燥',
          season6: '终之气：寒大举，民病关节痛'
        }
      },
      '癸': {
        name: '火运不及',
        huaShu: { sheng: 2, cheng: 7, desc: '火从生数二，寒乃大行' },
        minBing: '胸中痛、胁支满、两胁痛、膺背肩胛间及两臂内痛、郁冒、朦昧、心痛、暴喑、胸腹大、胁下与腰背相引而痛',
        yearFeature: '寒气来胜，热气后退，心火受邪。岁火不及，寒乃大行，长政不用，物荣而下',
        climate: {
          spring: '春寒严重，阳气不布',
          summer: '夏行冬令，寒凉时至',
          autumn: '秋早寒凉，霜露早降',
          winter: '严寒凛冽，寒气过盛'
        },
        wuHou: {
          plants: '草木晚荣早凋，阳谷不登',
          animals: '羽虫类不育，介虫类盛',
          geography: '冰雪厚积，阳气伏藏'
        },
        bingHou: {
          season1: '初之气：寒始肃，民病心寒',
          season2: '二之气：寒不去，民病热中',
          season3: '三之气：寒气行，民病肢冷',
          season4: '四之气：风雨交争，民病暴仆',
          season5: '五之气：阳气乃回，民病温',
          season6: '终之气：寒大举，民病痹厥'
        }
      }
    },

    // 地支六气方
    liuqiFang: {
      '子午': {
        name: '正阳汤',
        composition: '黄连6g、阿胶10g（烊化）、麦冬15g、生地15g、鸡子黄1枚、黄芩10g、白芍12g、甘草6g',
        functions: '清心润燥，养阴安神',
        indications: '少阴君火司天之年，心火亢盛，燥热伤阴',
        usage: '水煎服，每日1剂，分2次温服',
        sitian: '少阴君火',
        zaiquan: '阳明燥金'
      },
      '丑未': {
        name: '备化汤',
        composition: '白术15g、茯苓15g、附子6g、干姜6g、桂枝6g、厚朴10g、苍术10g、甘草6g',
        functions: '温阳燥湿，健脾利水',
        indications: '太阴湿土司天之年，寒湿困脾，阳气不振',
        usage: '水煎服，每日1剂，分2次温服',
        sitian: '太阴湿土',
        zaiquan: '太阳寒水'
      },
      '寅申': {
        name: '升明汤',
        composition: '柴胡10g、黄芩10g、栀子10g、龙胆草6g、车前子10g、泽泻10g、当归10g、甘草6g',
        functions: '清肝泻火，利湿退黄',
        indications: '少阳相火司天之年，肝胆湿热，肝火亢盛',
        usage: '水煎服，每日1剂，分2次温服',
        sitian: '少阳相火',
        zaiquan: '厥阴风木'
      },
      '卯酉': {
        name: '审平汤',
        composition: '桑白皮12g、杏仁10g、石膏30g、知母10g、麦冬15g、地骨皮12g、黄芩10g、甘草6g',
        functions: '清肺泻火，润燥止咳',
        indications: '阳明燥金司天之年，肺热燥咳，阴虚火旺',
        usage: '水煎服，每日1剂，分2次温服',
        sitian: '阳明燥金',
        zaiquan: '少阴君火'
      },
      '辰戌': {
        name: '静顺汤',
        composition: '附子6g、桂枝10g、白术15g、茯苓15g、干姜6g、猪苓10g、泽泻10g、甘草6g',
        functions: '温阳利水，健脾祛湿',
        indications: '太阳寒水司天之年，寒水泛滥，肾阳不足',
        usage: '水煎服，每日1剂，分2次温服',
        sitian: '太阳寒水',
        zaiquan: '太阴湿土'
      },
      '巳亥': {
        name: '敷和汤',
        composition: '半夏10g、茯苓15g、酸枣仁15g、五味子6g、干姜6g、枳实6g、青皮6g、甘草6g',
        functions: '疏肝和胃，理气化痰',
        indications: '厥阴风木司天之年，肝气犯胃，痰湿内阻',
        usage: '水煎服，每日1剂，分2次温服',
        sitian: '厥阴风木',
        zaiquan: '少阳相火'
      }
    },
    
    // ===== 新增：食疗配方库 =====
    // 五运岁谷配方
    wuyunFood: {
      '甲': {
        name: '健脾燥湿粥',
        suigu: { name: '小米', amount: '60g', wuxing: '土', color: '黄' },
        jiangu: { name: '薏米', amount: '30g', wuxing: '土', color: '白' },
        zuoliao: { name: '陈皮', amount: '5g', wuxing: '土', color: '橙' },
        shiliao: { name: '茯苓粉', amount: '3g', wuxing: '土', color: '白' },
        functions: '健脾燥湿，行气消胀',
        indications: '湿困脾胃，腹胀泄泻',
        cooking: '小米、薏米浸泡1小时，加水煮沸后小火慢熬30分钟，加陈皮、茯苓粉再煮10分钟',
        color: '#d4a574'
      },
      '乙': {
        name: '补肺益气粥',
        suigu: { name: '大米', amount: '60g', wuxing: '金', color: '白' },
        jiangu: { name: '百合', amount: '20g', wuxing: '金', color: '白' },
        zuoliao: { name: '杏仁', amount: '5g', wuxing: '金', color: '白' },
        shiliao: { name: '蜂蜜', amount: '适量', wuxing: '土', color: '黄' },
        functions: '补肺益气，润燥止咳',
        indications: '肺气虚弱，气短咳嗽',
        cooking: '大米浸泡30分钟，百合洗净，加水煮沸后小火慢熬40分钟，加杏仁、蜂蜜调味',
        color: '#f39c12'
      },
      '丙': {
        name: '清热利湿汤',
        suigu: { name: '黑豆', amount: '60g', wuxing: '水', color: '黑' },
        jiangu: { name: '薏米', amount: '30g', wuxing: '土', color: '白' },
        zuoliao: { name: '冬瓜', amount: '100g', wuxing: '水', color: '绿' },
        shiliao: { name: '玉米须', amount: '5g', wuxing: '水', color: '黄' },
        functions: '清热利湿，健脾益肾',
        indications: '湿热内蕴，小便不利',
        cooking: '黑豆浸泡4小时，加薏米、玉米须煮沸后小火煮40分钟，加冬瓜再煮20分钟',
        color: '#3498db'
      },
      '丁': {
        name: '补肝养血汤',
        suigu: { name: '绿豆', amount: '60g', wuxing: '木', color: '青' },
        jiangu: { name: '黑芝麻', amount: '30g', wuxing: '水', color: '黑' },
        zuoliao: { name: '枸杞', amount: '10g', wuxing: '水', color: '红' },
        shiliao: { name: '玫瑰花', amount: '3g', wuxing: '木', color: '红' },
        functions: '补肝养血，滋阴明目',
        indications: '肝血不足，目涩筋挛',
        cooking: '绿豆浸泡2小时，加水煮沸后小火煮30分钟，加黑芝麻、枸杞再煮15分钟，加玫瑰花焖5分钟',
        color: '#27ae60'
      },
      '戊': {
        name: '清心泻火汤',
        suigu: { name: '红豆', amount: '60g', wuxing: '火', color: '红' },
        jiangu: { name: '莲子', amount: '30g', wuxing: '火', color: '白' },
        zuoliao: { name: '百合', amount: '20g', wuxing: '金', color: '白' },
        shiliao: { name: '竹叶', amount: '3g', wuxing: '木', color: '绿' },
        functions: '清心泻火，养心安神',
        indications: '心火亢盛，心烦失眠',
        cooking: '红豆浸泡4小时，莲子去心，加水煮沸后小火煮50分钟，加百合、竹叶再煮15分钟',
        color: '#e74c3c'
      },
      '己': {
        name: '健脾和胃粥',
        suigu: { name: '小米', amount: '60g', wuxing: '土', color: '黄' },
        jiangu: { name: '山药', amount: '30g', wuxing: '土', color: '白' },
        zuoliao: { name: '茯苓', amount: '10g', wuxing: '土', color: '白' },
        shiliao: { name: '大枣', amount: '3枚', wuxing: '火', color: '红' },
        functions: '健脾和胃，益气养血',
        indications: '脾胃虚弱，食少腹胀',
        cooking: '小米、山药洗净，茯苓打粉，加水煮沸后小火熬40分钟，加大枣再煮10分钟',
        color: '#d4a574'
      },
      '庚': {
        name: '柔肝润燥粥',
        suigu: { name: '大米', amount: '60g', wuxing: '金', color: '白' },
        jiangu: { name: '百合', amount: '30g', wuxing: '金', color: '白' },
        zuoliao: { name: '银耳', amount: '15g', wuxing: '金', color: '白' },
        shiliao: { name: '麦冬', amount: '10g', wuxing: '金', color: '白' },
        functions: '柔肝润燥，养阴清热',
        indications: '燥邪伤肝，干咳咽干',
        cooking: '银耳泡发撕小朵，大米、百合、麦冬加水煮沸后小火熬50分钟至粘稠',
        color: '#f39c12'
      },
      '辛': {
        name: '温阳补肾粥',
        suigu: { name: '黑豆', amount: '60g', wuxing: '水', color: '黑' },
        jiangu: { name: '黑米', amount: '30g', wuxing: '水', color: '黑' },
        zuoliao: { name: '核桃', amount: '20g', wuxing: '水', color: '褐' },
        shiliao: { name: '肉桂粉', amount: '1g', wuxing: '火', color: '红' },
        functions: '温阳补肾，益精填髓',
        indications: '肾阳不足，腰膝酸软',
        cooking: '黑豆、黑米浸泡4小时，加水煮沸后小火煮50分钟，加核桃再煮10分钟，加肉桂粉搅匀',
        color: '#3498db'
      },
      '壬': {
        name: '清肺泻肝汤',
        suigu: { name: '绿豆', amount: '60g', wuxing: '木', color: '青' },
        jiangu: { name: '菊花', amount: '10g', wuxing: '金', color: '黄' },
        zuoliao: { name: '桑叶', amount: '5g', wuxing: '木', color: '绿' },
        shiliao: { name: '薄荷', amount: '3g', wuxing: '木', color: '绿' },
        functions: '清肺泻肝，疏风清热',
        indications: '肝火犯肺，头痛眩晕',
        cooking: '绿豆浸泡2小时，加水煮沸后小火煮30分钟，加菊花、桑叶再煮10分钟，加薄荷焖5分钟',
        color: '#27ae60'
      },
      '癸': {
        name: '补心益气粥',
        suigu: { name: '红豆', amount: '60g', wuxing: '火', color: '红' },
        jiangu: { name: '红枣', amount: '30g', wuxing: '火', color: '红' },
        zuoliao: { name: '龙眼肉', amount: '15g', wuxing: '火', color: '褐' },
        shiliao: { name: '酸枣仁', amount: '10g', wuxing: '木', color: '褐' },
        functions: '补心益气，养血安神',
        indications: '心阳不足，心悸失眠',
        cooking: '红豆浸泡4小时，酸枣仁捣碎，加水煮沸后小火煮40分钟，加红枣、龙眼再煮20分钟',
        color: '#e74c3c'
      }
    },
    
    // 体质类型
    constitutionTypes: [
      { key: 'pinghe', name: '平和质', desc: '阴阳气血调和', adjust: '标准配方' },
      { key: 'qixu', name: '气虚质', desc: '元气不足，易疲劳', adjust: '增加补气药/食' },
      { key: 'yangxu', name: '阳虚质', desc: '阳气不足，畏寒', adjust: '增加温阳药/食' },
      { key: 'yinxu', name: '阴虚质', desc: '阴液亏少，口干', adjust: '增加养阴药/食' },
      { key: 'tanshi', name: '痰湿质', desc: '痰湿凝聚，肥胖', adjust: '增加化痰利湿' },
      { key: 'shire', name: '湿热质', desc: '湿热内蕴，面油', adjust: '增加清热利湿' },
      { key: 'xueyu', name: '血瘀质', desc: '血行不畅，色斑', adjust: '增加活血化瘀' },
      { key: 'qiyu', name: '气郁质', desc: '气机郁滞，抑郁', adjust: '增加理气解郁' },
      { key: 'tebing', name: '特禀质', desc: '先天失常，过敏', adjust: '简化配方，避过敏' }
    ]
  },

  onLaunch() {
    console.log('五运六气小程序启动');
  },

  // 获取年份的干支
  getGanZhi(year) {
    const baseYear = 1984;
    const offset = (year - baseYear + 60) % 60;
    const tg = this.globalData.tiangan;
    const dz = this.globalData.dizhi;
    return {
      gan: tg[offset % 10],
      zhi: dz[offset % 12],
      ganZhi: tg[offset % 10] + dz[offset % 12]
    };
  },

  // 判断阴阳
  isYang(gan) {
    return ['甲', '丙', '戊', '庚', '壬'].includes(gan);
  },

  // 计算五运
  getWuYun(gan) {
    const wx = this.globalData.wuxing.tiangan[gan];
    const isYang = this.isYang(gan);
    return {
      wuxing: wx,
      type: isYang ? '太过' : '不及',
      number: isYang ? this.globalData.yunNumbers[wx].cheng : this.globalData.yunNumbers[wx].sheng,
      isYang: isYang
    };
  },

  // 计算司天在泉
  getSitianZaiquan(zhi) {
    const pairs = [
      ['子', '午'], ['丑', '未'], ['寅', '申'],
      ['卯', '酉'], ['辰', '戌'], ['巳', '亥']
    ];
    for (let pair of pairs) {
      if (pair.includes(zhi)) {
        return this.globalData.sitianZaiquan[pair[0] + pair[1]];
      }
    }
    return null;
  },

  // 判断正化对化
  getZhengDuiHua(zhi, sitian) {
    const zhengWei = {
      '少阴君火': '午', '太阴湿土': '未', '少阳相火': '寅',
      '阳明燥金': '酉', '太阳寒水': '子', '厥阴风木': '亥'
    };
    const isZheng = zhi === zhengWei[sitian];
    return {
      type: isZheng ? '正化' : '对化',
      desc: isZheng ? '气盛而实，胜而不复' : '气盛而不实，胜而有复'
    };
  },

  // 获取健康建议
  getHealthAdvice(sitian) {
    const adviceMap = {
      '少阴君火': {
        zangfu: '心、小肠', zhengzhuang: '心烦、失眠、口舌生疮',
        shiliao: '苦瓜、莲子芯、竹叶茶', yangsheng: '清心降火',
        jinji: '辛辣燥热、羊肉、辣椒', color: '#e74c3c'
      },
      '太阴湿土': {
        zangfu: '脾、胃', zhengzhuang: '腹胀、便溏、食欲不振',
        shiliao: '薏米、红豆、山药', yangsheng: '健脾祛湿',
        jinji: '生冷油腻、甜腻食物', color: '#d4a574'
      },
      '少阳相火': {
        zangfu: '心包、三焦', zhengzhuang: '胸闷、烦热、疮疡',
        shiliao: '绿豆、冬瓜、菊花', yangsheng: '清热泻火',
        jinji: '熬夜、烧烤煎炸', color: '#e67e22'
      },
      '阳明燥金': {
        zangfu: '肺、大肠', zhengzhuang: '干咳、便秘、皮肤干燥',
        shiliao: '梨、百合、银耳', yangsheng: '润肺生津',
        jinji: '辛辣伤肺、葱蒜', color: '#f39c12'
      },
      '太阳寒水': {
        zangfu: '肾、膀胱', zhengzhuang: '腰膝冷痛、尿频、畏寒',
        shiliao: '羊肉、核桃、黑芝麻', yangsheng: '温补肾阳',
        jinji: '寒凉伤肾、生冷食物', color: '#3498db'
      },
      '厥阴风木': {
        zangfu: '肝、胆', zhengzhuang: '头痛、眩晕、情绪抑郁',
        shiliao: '绿色蔬菜、枸杞、菊花', yangsheng: '疏肝理气',
        jinji: '情绪压抑、过量饮酒', color: '#27ae60'
      }
    };
    return adviceMap[sitian] || {};
  },

  // 获取五运方（药疗）
  getWuyunFang(gan) {
    return this.globalData.wuyunFang[gan] || null;
  },

  // 获取六气方（药疗）
  getLiuqiFang(zhi) {
    const pairs = [
      ['子', '午'], ['丑', '未'], ['寅', '申'],
      ['卯', '酉'], ['辰', '戌'], ['巳', '亥']
    ];
    for (let pair of pairs) {
      if (pair.includes(zhi)) {
        return this.globalData.liuqiFang[pair[0] + pair[1]];
      }
    }
    return null;
  },

  // 获取五运食疗方
  getWuyunFood(gan) {
    return this.globalData.wuyunFood[gan] || null;
  },

  // 根据体质调整方案
  adjustByConstitution(basePlan, constitution) {
    const adjustments = {
      'pinghe': { desc: '标准配方，无需调整', factor: 1.0 },
      'qixu': { desc: '增加补气食材如黄芪、党参', factor: 1.1 },
      'yangxu': { desc: '增加温阳食材如肉桂、干姜', factor: 1.1 },
      'yinxu': { desc: '增加养阴食材如麦冬、玉竹', factor: 1.1 },
      'tanshi': { desc: '增加利湿食材如薏米、茯苓', factor: 1.2 },
      'shire': { desc: '增加清热食材如绿豆、苦瓜', factor: 1.2 },
      'xueyu': { desc: '增加活血食材如红花、山楂', factor: 1.1 },
      'qiyu': { desc: '增加理气食材如陈皮、玫瑰花', factor: 1.1 },
      'tebing': { desc: '简化配方，避免过敏原', factor: 0.8 }
    };
    
    const adj = adjustments[constitution] || adjustments['pinghe'];
    return {
      ...basePlan,
      constitution: constitution,
      adjustment: adj.desc,
      factor: adj.factor
    };
  },

  // 获取完整调理方案（新增核心方法）
  getCompletePlan(year, constitution = 'pinghe') {
    const gz = this.getGanZhi(year);
    const wy = this.getWuYun(gz.gan);
    const st = this.getSitianZaiquan(gz.zhi);
    const zd = this.getZhengDuiHua(gz.zhi, st.sitian);
    const health = this.getHealthAdvice(st.sitian);
    
    // 获取药疗方案
    const wuyunFang = this.getWuyunFang(gz.gan);
    const liuqiFang = this.getLiuqiFang(gz.zhi);
    
    // 获取食疗方案
    const wuyunFood = this.getWuyunFood(gz.gan);
    
    // 获取五运预测数据
    const wuyunPred = this.globalData.wuyunPrediction[gz.gan];
    
    // 基础方案
    const basePlan = {
      year,
      ganZhi: gz.ganZhi,
      gan: gz.gan,
      zhi: gz.zhi,
      wuYun: wy,
      sitian: st.sitian,
      zaiquan: st.zaiquan,
      shuxing: st.shuxing,
      zhengDui: zd,
      healthAdvice: health,
      huaShu: wy.number,
      prediction: wuyunPred,
      medication: {
        wuyunFang: wuyunFang,
        liuqiFang: liuqiFang
      },
      diet: {
        wuyunFood: wuyunFood
      }
    };
    
    // 根据体质调整
    return this.adjustByConstitution(basePlan, constitution);
  },

  // 获取完整年份信息（兼容旧方法）
  getYearInfo(year) {
    return this.getCompletePlan(year, 'pinghe');
  },

  // 计算日下刻中之数（《占候气运纪篇》十六步算法）
  calculateKeZhongShu(year, month, day) {
    const ganZhi = this.getGanZhi(year);
    const wuYun = this.getWuYun(ganZhi.gan);
    
    // 步骤1：积年乃减其一
    const step1 = year - 664 - 1;
    
    // 步骤2：次七因之
    const step2 = step1 * 7;
    
    // 步骤3：次十九除之（得闰数）
    const step3 = Math.floor(step2 / 19);
    const runShu = step2 % 19; // 闰数
    
    // 步骤4：次十二乘之
    const step4 = step3 * 12;
    
    // 步骤5：乘后却加入闰数
    const step5 = step4 + runShu;
    
    // 步骤6：后加入本月数
    const step6 = step5 + month;
    
    // 步骤7：次下位别张之，半之（取后两位，除以2）
    const step7 = Math.floor((step6 % 100) / 2);
    
    // 步骤8：次出却闰数，虚去五行
    const step8 = step7 - runShu - 5;
    
    // 步骤11：后加月下令日
    const step11 = step8 + day;
    
    // 步骤12：次六十去之
    const step12 = step11 % 60;
    
    // 步骤13：乃百乘之，又八十七去之
    const step13 = (step12 * 100) % 87;
    
    // 步骤14：乃加入运数（太过用成数，不及用生数）
    const yunNumber = wuYun.type === '太过' ? 
      this.globalData.yunNumbers[wuYun.wuxing].cheng : 
      this.globalData.yunNumbers[wuYun.wuxing].sheng;
    const step14 = step13 + yunNumber;
    
    // 步骤15：阴阳调整（阳年逢偶数加一，阴年逢奇数减一）
    let result = step14;
    const isEven = step14 % 2 === 0;
    if (wuYun.isYang && isEven) {
      result = step14 + 1;
    } else if (!wuYun.isYang && !isEven) {
      result = step14 - 1;
    }
    
    // 确保结果在合理范围（1-100刻）
    result = ((result - 1) % 100 + 100) % 100 + 1;
    
    // 计算对应时辰和时间段
    const shichenList = [
      { name: '子时', start: 0, end: 10, phase: '夜半', desc: '23:00-01:00' },
      { name: '丑时', start: 10, end: 20, phase: '鸡鸣', desc: '01:00-03:00' },
      { name: '寅时', start: 20, end: 30, phase: '平旦', desc: '03:00-05:00' },
      { name: '卯时', start: 30, end: 40, phase: '日出', desc: '05:00-07:00' },
      { name: '辰时', start: 40, end: 50, phase: '食时', desc: '07:00-09:00' },
      { name: '巳时', start: 50, end: 60, phase: '隅中', desc: '09:00-11:00' },
      { name: '午时', start: 60, end: 70, phase: '日中', desc: '11:00-13:00' },
      { name: '未时', start: 70, end: 80, phase: '日昳', desc: '13:00-15:00' },
      { name: '申时', start: 80, end: 90, phase: '晡时', desc: '15:00-17:00' },
      { name: '酉时', start: 90, end: 100, phase: '日入', desc: '17:00-19:00' }
    ];
    
    // 根据刻数找到对应时辰
    let shichen = shichenList[Math.floor((result - 1) / 10)] || shichenList[0];
    
    // 计算具体时间（1刻 = 14.4分钟）
    const totalMinutes = (result - 1) * 14.4;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = Math.floor(totalMinutes % 60);
    const timeStr = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
    
    // 获取五运预测数据
    const wuyunPred = this.globalData.wuyunPrediction[ganZhi.gan];
    
    // 获取司天在泉信息
    const sitianZaiquan = this.getSitianZaiquan(ganZhi.zhi);
    
    return {
      ke: result,
      timeStr: timeStr,
      shichen: shichen,
      ganZhi: ganZhi,
      wuYun: wuYun,
      sitianZaiquan: sitianZaiquan,
      prediction: wuyunPred,
      steps: {
        step1,
        step2,
        step3,
        runShu,
        step4,
        step5,
        step6,
        step7,
        step8,
        step11,
        step12,
        step13,
        step14,
        result
      }
    };
  }
});
