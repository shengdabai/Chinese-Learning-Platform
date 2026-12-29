export interface DialogueTurn {
  speaker: string;
  hanzi: string;
  pinyin: string;
  english: string;
  note: string;
}

export interface ToneBreakdownItem {
  word: string;
  pinyin: string;
  tones: string;
  contour: string;
  tip: string;
}

export interface StudyCardItem {
  prompt: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  usage: string;
}

export interface SampleLesson {
  courseId: string;
  lessonNumber: number;
  title: string;
  levelLabel: string;
  scenario: string;
  durationMinutes: number;
  dialogue: DialogueTurn[];
  toneBreakdown: ToneBreakdownItem[];
  studyCard: StudyCardItem;
}

export const sampleLessonsByCourse: Record<string, SampleLesson> = {
  '1': {
    courseId: '1',
    lessonNumber: 1,
    title: '第 1 课：声调入门与初次问候',
    levelLabel: 'HSK 1 · 零基础入门',
    scenario: '新同学第一次见面打招呼、确认姓名并礼貌寒暄',
    durationMinutes: 15,
    dialogue: [
      {
        speaker: '林同学',
        hanzi: '你好！请问你贵姓？',
        pinyin: 'Nǐ hǎo! Qǐngwèn nǐ guìxìng?',
        english: 'Hello! May I ask your family name?',
        note: '连读三声变调：nǐ hǎo 实际读接近 ní hǎo。',
      },
      {
        speaker: '陈同学',
        hanzi: '你好，我免贵姓陈，叫陈明。很高兴认识你！',
        pinyin: 'Nǐ hǎo, wǒ miǎnguì xìng Chén, jiào Chén Míng. Hěn gāoxìng rènshi nǐ!',
        english: 'Hello, my surname is Chen, given name Ming. Nice to meet you!',
        note: 'rènshi 中的 shi 读轻声，自然收短。',
      },
      {
        speaker: '林同学',
        hanzi: '我也是。你每天学多长时间中文？',
        pinyin: 'Wǒ yě shì. Nǐ měitiān xué duōcháng shíjiān Zhōngwén?',
        english: 'Me too. How long do you study Chinese every day?',
        note: '时间段「多长时间」放在动词后、宾语前。',
      },
    ],
    toneBreakdown: [
      { word: '你好', pinyin: 'nǐ hǎo', tones: '3 + 3 → 2 + 3', contour: '35 → 214', tip: '两个三声相连时，前一个三声自然变读为二声。' },
      { word: '请问', pinyin: 'qǐng wèn', tones: '3 + 4', contour: '21 → 51', tip: '前字读半三声（只降不升），后字干脆下沉。' },
      { word: '认识', pinyin: 'rèn shi', tones: '4 + 0（轻声）', contour: '51 → 轻短', tip: '首字短促有力，尾字轻拍不重读。' },
      { word: '中文', pinyin: 'Zhōng wén', tones: '1 + 2', contour: '55 → 35', tip: '一声高平稳住，二声从中间干脆上扬。' },
    ],
    studyCard: {
      prompt: '场景自测：如何礼貌询问新朋友的姓氏？',
      hanzi: '请问您贵姓？',
      pinyin: 'Qǐngwèn nín guìxìng?',
      meaning: 'May I politely ask your surname?',
      usage: '初次见面或职场寒暄时使用「您」比「你」更得体。',
    },
  },
  '2': {
    courseId: '2',
    lessonNumber: 1,
    title: '第 1 课：商务会议开场与议程对齐',
    levelLabel: '商务中级 · 实战沟通',
    scenario: '跨国项目例会中确认会议议程、交付节奏与关键结论',
    durationMinutes: 20,
    dialogue: [
      {
        speaker: '项目负责人',
        hanzi: '各位好，今天我们重点对齐季度交付时间表。',
        pinyin: 'Gèwèi hǎo, jīntiān wǒmen zhòngdiǎn duìqí jìdù jiāofù shíjiānbiǎo.',
        english: 'Hello everyone, today we will focus on aligning the quarterly delivery timeline.',
        note: '「对齐（duìqí）」是高频职场协作词，意为 align。',
      },
      {
        speaker: '合作方代表',
        hanzi: '没问题。如果设计稿周三定版，我们周五前可以给出报价。',
        pinyin: 'Méi wèntí. Rúguǒ shèjìgǎo Zhōusān dìngbǎn, wǒmen Zhōuwǔ qián kěyǐ gěichū bàojià.',
        english: 'No problem. If the design draft is finalized Wednesday, we can provide the quote before Friday.',
        note: '「定版」指最终确认版本；条件句先讲前提再给承诺。',
      },
      {
        speaker: '项目负责人',
        hanzi: '非常清楚，会后我把会议纪要和行动项发到邮件里。',
        pinyin: 'Fēicháng qīngchu, huìhòu wǒ bǎ huìyì jìyào hé xíngdòngxiàng fā dào yóujiàn lǐ.',
        english: 'Very clear. After the meeting I will email the minutes and action items.',
        note: '「会议纪要 + 行动项」是商务收尾闭环的标准表达。',
      },
    ],
    toneBreakdown: [
      { word: '对齐', pinyin: 'duì qí', tones: '4 + 2', contour: '51 → 35', tip: '四声收紧下坠后立即转二声上扬，节奏利落。' },
      { word: '报价', pinyin: 'bào jià', tones: '4 + 4', contour: '51 → 51', tip: '双四声注意第二个四声保持落差，避免读平。' },
      { word: '纪要', pinyin: 'jì yào', tones: '4 + 4', contour: '51 → 51', tip: '商务书面语高频词，清晰收尾体现专业度。' },
      { word: '行动项', pinyin: 'xíng dòng xiàng', tones: '2 + 4 + 4', contour: '35 → 51 → 51', tip: '二声起势清晰，后两字果断收尾。' },
    ],
    studyCard: {
      prompt: '场景自测：会议结束前，如何用一句专业中文确认后续跟进？',
      hanzi: '会后我把会议纪要和行动项发给大家确认。',
      pinyin: 'Huìhòu wǒ bǎ huìyì jìyào hé xíngdòngxiàng fā gěi dàjiā quèrèn.',
      meaning: 'After the meeting, I will send the minutes and action items to everyone for confirmation.',
      usage: '适用于跨部门同步、客户例会与供应商报价确认。',
    },
  },
  '3': {
    courseId: '3',
    lessonNumber: 1,
    title: '第 1 课：HSK 6 因果与转折复句精讲',
    levelLabel: 'HSK 6 · 考试冲刺',
    scenario: '阅读理解与缩写题中高频出现的「尽管……然而……」「鉴于……」结构',
    durationMinutes: 25,
    dialogue: [
      {
        speaker: '讲师',
        hanzi: '鉴于时间有限，我们先聚焦高频易错的关联词搭配。',
        pinyin: 'Jiànyú shíjiān yǒuxiàn, wǒmen xiān jùjiāo gāopín yìcuò de guānliáncí dāpèi.',
        english: 'Given the limited time, let us first focus on high-frequency error-prone conjunction pairs.',
        note: '「鉴于」引出客观前提，多用于正式书面语。',
      },
      {
        speaker: '学员',
        hanzi: '尽管我背了很多成语，然而在语境里还是容易混用。',
        pinyin: 'Jǐnguǎn wǒ bèi le hěnduō chéngyǔ, rán’ér zài yǔjìng lǐ háishi róngyì hùnyòng.',
        english: 'Although I memorized many idioms, I still mix them up in context.',
        note: '「尽管……然而……」构成强转折，需注意前后语义对立。',
      },
    ],
    toneBreakdown: [
      { word: '鉴于', pinyin: 'jiàn yú', tones: '4 + 2', contour: '51 → 35', tip: '书面因果引导词，语速略稳。' },
      { word: '尽管', pinyin: 'jǐn guǎn', tones: '3 + 3 → 2 + 3', contour: '35 → 214', tip: '注意区别于「尽量（jǐnliàng）」，前字三声变二声。' },
      { word: '然而', pinyin: 'rán ér', tones: '2 + 2', contour: '35 → 35', tip: '连续二声需清晰分节，不要连成平调。' },
    ],
    studyCard: {
      prompt: '场景自测：用正式书面语表达「考虑到预算限制」',
      hanzi: '鉴于预算有限，建议先落地核心模块。',
      pinyin: 'Jiànyú yùsuàn yǒuxiàn, jiànyì xiān luòdì héxīn mókuài.',
      meaning: 'Given the limited budget, it is advisable to ship the core module first.',
      usage: 'HSK 6 写作与高阶商务汇报通用高分句式。',
    },
  },
  '4': {
    courseId: '4',
    lessonNumber: 1,
    title: '第 1 课：传统节日中的祝福语与礼俗',
    levelLabel: '中级 · 文化表达',
    scenario: '中秋与春节向师友、同事送出自然得体的中文祝福',
    durationMinutes: 15,
    dialogue: [
      {
        speaker: '朋友 A',
        hanzi: '中秋节快到了，提前祝你阖家团圆、顺心顺意！',
        pinyin: 'Zhōngqiūjié kuài dào le, tíqián zhù nǐ héjiā tuányuán, shùnxīn shùnyì!',
        english: 'Mid-Autumn Festival is coming—wishing you family reunion and all the best in advance!',
        note: '「提前祝你……」适合在节日前三五天问候。',
      },
      {
        speaker: '朋友 B',
        hanzi: '谢谢你！也祝你节日愉快，万事如意。',
        pinyin: 'Xièxie nǐ! Yě zhù nǐ jiérì yúkuài, wànshì rúyì.',
        english: 'Thank you! Wishing you a joyful holiday and everything going your way.',
        note: '回应祝福时用「也祝你……」自然衔接。',
      },
    ],
    toneBreakdown: [
      { word: '中秋', pinyin: 'Zhōng qiū', tones: '1 + 1', contour: '55 → 55', tip: '双一声保持同一高平音高，不要滑落。' },
      { word: '团圆', pinyin: 'tuán yuán', tones: '2 + 2', contour: '35 → 35', tip: '注意撮口呼 yuán 圆唇到位。' },
      { word: '愉快', pinyin: 'yú kuài', tones: '2 + 4', contour: '35 → 51', tip: '二声舒展，四声轻快收尾。' },
    ],
    studyCard: {
      prompt: '场景自测：如何在节日前提前发送一条通用且得体的祝福？',
      hanzi: '提前祝您节日愉快，万事顺意！',
      pinyin: 'Tíqián zhù nín jiérì yúkuài, wànshì shùnyì!',
      meaning: 'Wishing you a joyful holiday in advance and every success!',
      usage: '同事、客户、长辈均适用，礼貌不浮夸。',
    },
  },
  '5': {
    courseId: '5',
    lessonNumber: 1,
    title: '第 1 课：餐厅点餐与口味偏好表达',
    levelLabel: '零基础 · 日常对话',
    scenario: '进店点菜、说明辣度与忌口、礼貌结账',
    durationMinutes: 15,
    dialogue: [
      {
        speaker: '服务员',
        hanzi: '您好，请问几位？现在可以点菜吗？',
        pinyin: 'Nínhǎo, qǐngwèn jǐ wèi? Xiànzài kěyǐ diǎncài ma?',
        english: 'Hello, how many in your party? Ready to order?',
        note: '「几位」比「几个人」更礼貌。',
      },
      {
        speaker: '顾客',
        hanzi: '两位。麻烦来一份清炒时蔬，少油少盐，谢谢。',
        pinyin: 'Liǎng wèi. Máfan lái yí fèn qīngchǎo shíshū, shǎo yóu shǎo yán, xièxie.',
        english: 'Two. Please bring one stir-fried seasonal greens, less oil and less salt, thanks.',
        note: '点餐时用「麻烦来一份……」地道且友好。',
      },
    ],
    toneBreakdown: [
      { word: '点菜', pinyin: 'diǎn cài', tones: '3 + 4', contour: '21 → 51', tip: '半三声接四声，非常顺口。' },
      { word: '麻烦', pinyin: 'má fan', tones: '2 + 0（轻声）', contour: '35 → 轻短', tip: '作礼貌请求语时第二字读轻声。' },
      { word: '少盐', pinyin: 'shǎo yán', tones: '3 + 2', contour: '21 → 35', tip: '三声低降后直接过渡到二声上扬。' },
    ],
    studyCard: {
      prompt: '场景自测：点餐时想礼貌说明「不要太辣」，怎么说最自然？',
      hanzi: '麻烦做微辣，谢谢！',
      pinyin: 'Máfan zuò wēilà, xièxie!',
      meaning: 'Mild spice please, thank you!',
      usage: '把「微辣」替换为「不辣 / 少糖 / 去冰」可覆盖绝大多数点单需求。',
    },
  },
};

export function getSampleLesson(courseId: string, lessonNumber?: number): SampleLesson {
  const base = sampleLessonsByCourse[courseId] ?? sampleLessonsByCourse['1'];
  if (lessonNumber && lessonNumber !== base.lessonNumber) {
    return {
      ...base,
      lessonNumber,
      title: `第 ${lessonNumber} 课试听精粹：${base.title.replace(/^第\s*\d+\s*课：/, '')}`,
    };
  }
  return base;
}
