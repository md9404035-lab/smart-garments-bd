export interface TapeFraction {
  fraction: string;
  bnFraction: string;
  decimalInch: number;
  cm: number;
  mm: number;
  garmentUsage: string;
  bnGarmentUsage: string;
}

export const TAPE_FRACTIONS: TapeFraction[] = [
  {
    fraction: '1/16"',
    bnFraction: '১/১৬"',
    decimalInch: 0.0625,
    cm: 0.159,
    mm: 1.59,
    garmentUsage: 'Fine edge stitching / Stitch Margin',
    bnGarmentUsage: 'নিখুঁত এজ স্টিচিং ও টপ স্টিচ মার্জিন'
  },
  {
    fraction: '1/8"',
    bnFraction: '১/৮"',
    decimalInch: 0.125,
    cm: 0.318,
    mm: 3.18,
    garmentUsage: 'Edge stitch distance / Collar piping margin',
    bnGarmentUsage: 'এজ স্টিচ বা কলার পাইপিং দূরত্ব'
  },
  {
    fraction: '3/16"',
    bnFraction: '৩/১৬"',
    decimalInch: 0.1875,
    cm: 0.476,
    mm: 4.76,
    garmentUsage: 'Twin needle gauge / Neckband margin',
    bnGarmentUsage: 'টুইন নিডল দূরত্ব বা নেকব্যান্ড মার্জিন'
  },
  {
    fraction: '1/4"',
    bnFraction: '১/৪"',
    decimalInch: 0.25,
    cm: 0.635,
    mm: 6.35,
    garmentUsage: 'Quarter-inch standard seam allowance / Armhole clean finish',
    bnGarmentUsage: '১/৪ ইঞ্চি স্ট্যান্ডার্ড সিম এলাউন্স বা আমহোল ফিনিশ'
  },
  {
    fraction: '5/16"',
    bnFraction: '৫/১৬"',
    decimalInch: 0.3125,
    cm: 0.794,
    mm: 7.94,
    garmentUsage: 'Light overlock seam width',
    bnGarmentUsage: 'লাইট ওভারলক সিম প্রস্থ'
  },
  {
    fraction: '3/8"',
    bnFraction: '৩/৮"',
    decimalInch: 0.375,
    cm: 0.953,
    mm: 9.53,
    garmentUsage: 'Standard 4-Thread Overlock seam allowance (Most common knit seam)',
    bnGarmentUsage: '৪-থ্রেড ওভারলক সিম এলাউন্স (নিটওয়্যারে সবচেয়ে বেশি ব্যবহৃত)'
  },
  {
    fraction: '1/2"',
    bnFraction: '১/২"',
    decimalInch: 0.5,
    cm: 1.27,
    mm: 12.7,
    garmentUsage: 'Half-inch standard woven seam allowance / Placket margin',
    bnGarmentUsage: 'ওভেন শার্টের হাফ-ইঞ্চি সিম এলাউন্স বা প্লাকেট মার্জিন'
  },
  {
    fraction: '5/8"',
    bnFraction: '৫/৮"',
    decimalInch: 0.625,
    cm: 1.588,
    mm: 15.88,
    garmentUsage: 'Tailored suit seam allowance / Heavy jacket joining',
    bnGarmentUsage: 'স্যুট বা ভারী জ্যাকেটের বডি জয়েনিং সিম'
  },
  {
    fraction: '3/4"',
    bnFraction: '৩/৪"',
    decimalInch: 0.75,
    cm: 1.905,
    mm: 19.05,
    garmentUsage: 'Sleeve cuff fold / Bottom hem fold allowance',
    bnGarmentUsage: 'স্লিভ কাফ ফোল্ড বা বটম হেম ফোল্ড'
  },
  {
    fraction: '7/8"',
    bnFraction: '৭/৮"',
    decimalInch: 0.875,
    cm: 2.223,
    mm: 22.23,
    garmentUsage: 'Wide neck rib height / Decorative waistband inset',
    bnGarmentUsage: 'চওড়া নেক রিব হাইট বা ইনসেট ওয়েস্টব্যান্ড'
  },
  {
    fraction: '1"',
    bnFraction: '১" (1 Inch)',
    decimalInch: 1.0,
    cm: 2.54,
    mm: 25.4,
    garmentUsage: 'Standard Bottom Hem allowance (T-shirt / Polo)',
    bnGarmentUsage: 'টি-শার্ট ও পোলোর সাধারণ ১ ইঞ্চি বটম হেম'
  },
  {
    fraction: '1 1/4"',
    bnFraction: '১ ১/৪"',
    decimalInch: 1.25,
    cm: 3.175,
    mm: 31.75,
    garmentUsage: 'Casual shirt collar stand height / Waistband elastic channel',
    bnGarmentUsage: 'শার্ট কলার ব্যান্ড হাইট বা ইলাস্টিক চ্যানেল'
  },
  {
    fraction: '1 1/2"',
    bnFraction: '১ ১/২"',
    decimalInch: 1.5,
    cm: 3.81,
    mm: 38.1,
    garmentUsage: 'Denim & Chino waistband height / Deep trouser hem',
    bnGarmentUsage: 'জিন্স বা চিনো প্যান্টের ওয়েস্টব্যান্ডের চওড়া'
  },
  {
    fraction: '2"',
    bnFraction: '২" (2 Inches)',
    decimalInch: 2.0,
    cm: 5.08,
    mm: 50.8,
    garmentUsage: 'Heavy jacket rib hem / Deep split vents',
    bnGarmentUsage: 'জ্যাকেট বটম রিব হেম বা ডীপ সাইড ভেন্ট'
  }
];
