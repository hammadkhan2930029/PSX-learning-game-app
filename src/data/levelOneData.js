import AppImages from '../constants/appImages';

export const levelOneData = {
  id: 'level-1-money',
  levelNumber: 1,
  title: {
    en: 'What is Money?',
    ur: 'پیسہ کیا ہے؟',
  },
  description: {
    en: 'Learn why money is used and how it makes buying and selling easier.',
    ur: 'جانیں کہ پیسہ کیوں استعمال ہوتا ہے اور خرید و فروخت کو کیسے آسان بناتا ہے۔',
  },
  mission: {
    en: 'Today you will learn what money is, why people use it and why it matters in daily life.',
    ur: 'آج آپ سیکھیں گے کہ پیسہ کیا ہے، لوگ اسے کیوں استعمال کرتے ہیں اور روزمرہ زندگی میں یہ کیوں اہم ہے۔',
  },
  rewards: {
    xp: 50,
    coins: 20,
    badge: {
      en: 'Beginner Badge Progress',
      ur: 'بگنر بیج پروگریس',
    },
  },
  slides: [
    {
      image: AppImages.slide3,
      text: {
        en: 'Before money, people exchanged things directly.',
        ur: 'پیسے سے پہلے لوگ چیزوں کا براہ راست تبادلہ کرتے تھے۔',
      },
      highlight: {
        en: 'This was barter.',
        ur: 'یہ بارٹر تھا۔',
      },
    },
    {
      image: AppImages.slide3,
      text: {
        en: 'This was called the barter system.',
        ur: 'اسے اشیاء کا تبادلہ یعنی بارٹر سسٹم کہا جاتا تھا۔',
      },
      highlight: {
        en: 'Goods were traded for goods.',
        ur: 'چیزوں کے بدلے چیزیں لی جاتی تھیں۔',
      },
    },
    {
      image: AppImages.slide4,
      text: {
        en: 'Barter was difficult when both people did not need each other’s items.',
        ur: 'بارٹر مشکل تھا کیونکہ ہر بار دونوں لوگوں کو ایک دوسرے کی چیز کی ضرورت نہیں ہوتی تھی۔',
      },
      highlight: {
        en: 'Matching needs was hard.',
        ur: 'ضرورتوں کا ملنا مشکل تھا۔',
      },
    },
    {
      image: AppImages.story2,
      text: {
        en: 'Money made buying and selling easier.',
        ur: 'پیسے نے خرید و فروخت کو آسان بنا دیا۔',
      },
      highlight: {
        en: 'Money became a common way to trade.',
        ur: 'پیسہ لین دین کا مشترک طریقہ بن گیا۔',
      },
    },
    {
      image: AppImages.scene04,
      text: {
        en: 'In Pakistan, we use Pakistani Rupee.',
        ur: 'پاکستان میں ہم پاکستانی روپیہ استعمال کرتے ہیں۔',
      },
      highlight: {
        en: 'Rupee is our currency.',
        ur: 'روپیہ ہماری کرنسی ہے۔',
      },
    },
  ],
  learningCards: [
    {
      image: AppImages.moneyCash01,
      text: {
        en: 'Money is something people accept to buy and sell things.',
        ur: 'پیسہ وہ چیز ہے جسے لوگ خرید و فروخت کے لیے قبول کرتے ہیں۔',
      },
      icon: '💵',
    },
    {
      image: AppImages.barter,
      text: {
        en: 'Before money, people used the barter system.',
        ur: 'پیسے سے پہلے لوگ بارٹر سسٹم استعمال کرتے تھے۔',
      },
      icon: '🔁',
    },
    {
      image: AppImages.investAndGrow,
      text: {
        en: 'Money helps us spend, save and invest.',
        ur: 'پیسہ ہمیں خرچ، بچت اور سرمایہ کاری میں مدد دیتا ہے۔',
      },
      icon: '⭐',
    },
    {
      image: AppImages.scene04,
      text: {
        en: 'Pakistani Rupee is the currency of Pakistan.',
        ur: 'پاکستانی روپیہ پاکستان کی کرنسی ہے۔',
      },
      icon: '🇵🇰',
    },
    {
      image: AppImages.books,
      text: {
        en: 'Learning about money is the first step toward investing.',
        ur: 'پیسے کے بارے میں سیکھنا سرمایہ کاری کی طرف پہلا قدم ہے۔',
      },
      icon: '📈',
    },
  ],
  miniGame: {
    title: {
      en: 'Barter or Money?',
      ur: 'بارٹر یا پیسہ؟',
    },
    instruction: {
      en: 'Choose the correct category.',
      ur: 'درست کیٹیگری منتخب کریں۔',
    },
    categories: [
      {
        key: 'barter',
        image: AppImages.basketGreen,
        label: {
          en: 'Barter',
          ur: 'بارٹر',
        },
        hint: {
          en: 'Thing for thing',
          ur: 'چیز کے بدلے چیز',
        },
      },
      {
        key: 'money',
        image: AppImages.basketpurple,
        label: {
          en: 'Money',
          ur: 'پیسہ',
        },
        hint: {
          en: 'Related to payment',
          ur: 'ادائیگی سے متعلق',
        },
      },
    ],
    items: [
      { image: AppImages.books, icon: '🍎📚', label: { en: 'Apple for Book', ur: 'کتاب کے بدلے سیب' }, answer: 'barter' },
      { image: AppImages.goatWheat, icon: '🐐🌾', label: { en: 'Goat for Wheat', ur: 'گندم کے بدلے بکری' }, answer: 'barter' },
      { image: AppImages.fishRice, icon: '🐟🍚', label: { en: 'Fish for Rice', ur: 'چاول کے بدلے مچھلی' }, answer: 'barter' },
      { image: AppImages.scene04, icon: '💵', label: { en: 'Rs. 100 Note', ur: '100 روپے کا نوٹ' }, answer: 'money' },
      { image: AppImages.coin, icon: '🪙', label: { en: 'Coins', ur: 'سکے' }, answer: 'money' },
      { image: AppImages.money01, icon: '💳', label: { en: 'Debit Card', ur: 'ڈیبٹ کارڈ' }, answer: 'money' },
    ],
  },
  quiz: [
    {
      question: {
        en: 'What is the basic use of money?',
        ur: 'پیسے کا بنیادی استعمال کیا ہے؟',
      },
      options: [
        { key: 'A', text: { en: 'Playing games', ur: 'کھیل کھیلنا' } },
        { key: 'B', text: { en: 'Buying and selling things', ur: 'چیزیں خریدنا اور بیچنا' } },
        { key: 'C', text: { en: 'Only keeping it in the bank', ur: 'صرف بینک میں رکھنا' } },
        { key: 'D', text: { en: 'Only for rich people', ur: 'صرف امیر لوگوں کے لیے' } },
      ],
      correctOption: 'B',
    },
    {
      question: {
        en: 'What is the barter system?',
        ur: 'بارٹر سسٹم کیا ہے؟',
      },
      options: [
        { key: 'A', text: { en: 'Buying with money', ur: 'پیسے سے چیز خریدنا' } },
        { key: 'B', text: { en: 'Exchanging one thing for another', ur: 'ایک چیز کے بدلے دوسری چیز لینا' } },
        { key: 'C', text: { en: 'Online shopping', ur: 'آن لائن شاپنگ' } },
        { key: 'D', text: { en: 'Opening a bank account', ur: 'بینک اکاؤنٹ کھولنا' } },
      ],
      correctOption: 'B',
    },
    {
      question: {
        en: 'What is Pakistan’s currency?',
        ur: 'پاکستان کی کرنسی کیا ہے؟',
      },
      options: [
        { key: 'A', text: { en: 'Dollar', ur: 'ڈالر' } },
        { key: 'B', text: { en: 'Riyal', ur: 'ریال' } },
        { key: 'C', text: { en: 'Pakistani Rupee', ur: 'پاکستانی روپیہ' } },
        { key: 'D', text: { en: 'Euro', ur: 'یورو' } },
      ],
      correctOption: 'C',
    },
    {
      question: {
        en: 'What can we do with money?',
        ur: 'ہم پیسے سے کیا کر سکتے ہیں؟',
      },
      options: [
        { key: 'A', text: { en: 'Spend', ur: 'خرچ' } },
        { key: 'B', text: { en: 'Save', ur: 'بچت' } },
        { key: 'C', text: { en: 'Invest', ur: 'سرمایہ کاری' } },
        { key: 'D', text: { en: 'All of these', ur: 'یہ سب' } },
      ],
      correctOption: 'D',
    },
    {
      question: {
        en: 'What problem did money solve?',
        ur: 'پیسے نے کون سا مسئلہ حل کیا؟',
      },
      options: [
        { key: 'A', text: { en: 'It made exchange easier', ur: 'اس نے لین دین آسان بنا دیا' } },
        { key: 'B', text: { en: 'It wasted more time', ur: 'اس نے زیادہ وقت ضائع کیا' } },
        { key: 'C', text: { en: 'It made shopping impossible', ur: 'اس نے خریداری ناممکن بنا دی' } },
        { key: 'D', text: { en: 'Nothing', ur: 'کچھ نہیں' } },
      ],
      correctOption: 'A',
    },
  ],
};
