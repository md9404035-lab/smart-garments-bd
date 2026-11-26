export interface SizeRow {
  intl: string;
  usa: string;
  uk: string;
  eu: string;
  japan: string;
  chestCm: string;
  waistCm: string;
  fitNuance: string;
  bnFitNuance: string;
}

export const MEN_SIZE_GUIDE: SizeRow[] = [
  {
    intl: 'XS',
    usa: '32 - 34',
    uk: '34',
    eu: '44',
    japan: 'S',
    chestCm: '84 - 88',
    waistCm: '70 - 74',
    fitNuance: 'US fit runs slightly loose; Asian cuts feature higher armholes and shorter sleeves.',
    bnFitNuance: 'ইউএস সাইজ তুলনামূলক ঢিলা; এশিয়ান কাটে হাতার ঝুল ও শোল্ডার কিছুটা ছোট রাখা হয়।'
  },
  {
    intl: 'S (Small)',
    usa: '34 - 36',
    uk: '36',
    eu: '46',
    japan: 'M (১ সাইজ ছোট)',
    chestCm: '88 - 94',
    waistCm: '76 - 80',
    fitNuance: 'Japan S buyers usually wear M in domestic Asian sizing.',
    bnFitNuance: 'জাপানে ইউএস/ইউরোপীয় Small সাইজটি সাধারণত M সাইজের সমতুল্য।'
  },
  {
    intl: 'M (Medium)',
    usa: '38 - 40',
    uk: '38',
    eu: '48',
    japan: 'L',
    chestCm: '96 - 102',
    waistCm: '82 - 86',
    fitNuance: 'European standard regular chest; USA medium is roomier (+2.5cm across chest).',
    bnFitNuance: 'ইউরোপ স্ট্যান্ডার্ড রেগুলার বডি; ইউএস মিডিয়াম তুলনামূলকভাবে +২.৫ সেমি চওড়া থাকে।'
  },
  {
    intl: 'L (Large)',
    usa: '42 - 44',
    uk: '40',
    eu: '50',
    japan: 'XL / LL',
    chestCm: '104 - 110',
    waistCm: '88 - 94',
    fitNuance: 'Japanese L pattern needs adjusted bicep taper and forward shoulder tilt.',
    bnFitNuance: 'জাপানি সাইজে বাইসেপ টেপার এবং ফরওয়ার্ড শোল্ডার স্লান্ট নিখুঁত রাখতে হয়।'
  },
  {
    intl: 'XL (Extra Large)',
    usa: '46 - 48',
    uk: '42',
    eu: '52',
    japan: 'XXL / 3L',
    chestCm: '112 - 118',
    waistCm: '96 - 104',
    fitNuance: 'American XL has generous armhole depth and longer torso drop.',
    bnFitNuance: 'আমেরিকান XL সাইজে আমহোল বেশ গভীর এবং বডি ড্রপ লম্বা হয়।'
  },
  {
    intl: 'XXL (2XL)',
    usa: '50 - 52',
    uk: '44',
    eu: '54 - 56',
    japan: '4L / Big',
    chestCm: '120 - 128',
    waistCm: '106 - 116',
    fitNuance: 'Extended size; ensure neckline does not gap or stretch during sewing.',
    bnFitNuance: 'বড় সাইজ; কলার ও নেক ওপেনিং যেন সেলাইয়ের পর বেশি চওড়া না হয়ে পড়ে।'
  }
];

export const BOTTOMS_SIZE_GUIDE: SizeRow[] = [
  {
    intl: '28 / XS',
    usa: '28 (29" actual)',
    uk: '28',
    eu: '38',
    japan: '71 cm',
    chestCm: 'N/A',
    waistCm: '71 - 74',
    fitNuance: 'US denim vanity sizing adds 1 to 1.5 inches to stamped waist tag.',
    bnFitNuance: 'ইউএস ব্র্যান্ডগুলো ভ্যানিটি সাইজিং করে, ট্যাগ ২৮ হলেও মাপ ২৯-২৯.৫ ইঞ্চি হতে পারে।'
  },
  {
    intl: '30 / S',
    usa: '30 (31" actual)',
    uk: '30',
    eu: '40',
    japan: '76 cm',
    chestCm: 'N/A',
    waistCm: '76 - 79',
    fitNuance: 'Slim thigh fit for EU; relaxed thigh and rise for USA casual.',
    bnFitNuance: 'ইউরোপের জন্য স্লিম থাই ফিট; ইউএসের জন্য ফ্রন্ট ও ব্যাক রাইজ ডিপ থাকে।'
  },
  {
    intl: '32 / M',
    usa: '32 (33" actual)',
    uk: '32',
    eu: '42',
    japan: '81 cm',
    chestCm: 'N/A',
    waistCm: '81 - 84',
    fitNuance: 'Core production base size (Sample Size) for most commercial tech packs.',
    bnFitNuance: 'বেশিরভাগ ট্রাউজার ও ডেনিম টেক প্যাকের বেস বা স্যাম্পল সাইজ ৩২/৩২ থাকে।'
  },
  {
    intl: '34 / L',
    usa: '34 (35" actual)',
    uk: '34',
    eu: '44',
    japan: '86 cm',
    chestCm: 'N/A',
    waistCm: '86 - 90',
    fitNuance: 'Check crotch curve gradient to avoid front whisker wrinkling.',
    bnFitNuance: 'ক্রোচ কার্ভ এঙ্গেল ঠিক রাখুন যেন সামনের অংশে কোনো কুঞ্চন বা টান না পড়ে।'
  },
  {
    intl: '36 / XL',
    usa: '36 (37.5" actual)',
    uk: '36',
    eu: '46',
    japan: '91 cm',
    chestCm: 'N/A',
    waistCm: '91 - 96',
    fitNuance: 'Reinforced back rise and pocket bag depth required.',
    bnFitNuance: 'পেছনের রাইজে ডাবল স্টিচ রিইনফোর্সমেন্ট ও পকেট ব্যাগ পর্যাপ্ত গভীর করুন।'
  }
];
