export interface BuyerGarmentSpec {
  id: string;
  buyer: string;
  country: 'USA' | 'Europe' | 'Japan' | 'UK' | 'Global';
  countryLabel: string;
  bnCountryLabel: string;
  category:
    | 'T-Shirt'
    | 'Polo Shirt'
    | 'Hoodie'
    | 'Woven Shirt'
    | 'Denim / Pants'
    | 'Kids CM (98–176)'
    | 'Girls / Teens (10–18)'
    | 'Ladies EU (34–46)';
  fitType: string;
  bnFitType: string;
  description: string;
  bnDescription: string;
  gradingRule: string;
  bnGradingRule: string;
  shrinkageAllowance: string;
  sizes: {
    size: string;
    isSmall?: boolean;
    bodyLengthHsp: number; // বডি লেন্থ (HSP)
    halfChest: number;     // ১/২ চেস্ট
    acrossShoulder: number;// শোল্ডার
    sleeveLength: number;  // হাতার দৈর্ঘ্য
    armholeCurved: number; // আমহোল
    neckOpening: number;   // নেক ওপেনিং
    bottomSweep: number;   // বটম সুইপ / ঘের
    waistRelaxed?: number; // কোমর
    inseamLength?: number; // ইনসিম (প্যান্টের জন্য)
  }[];
  criticalPoints: string[];
  bnCriticalPoints: string[];
}

export const BUYER_SPECS: BuyerGarmentSpec[] = [
  // 1. H&M - Europe Standard Polo Shirt
  {
    id: 'hm-polo-eu',
    buyer: 'H&M',
    country: 'Europe',
    countryLabel: 'Europe / Sweden Standard',
    bnCountryLabel: 'ইউরোপ / সুইডেন স্ট্যান্ডার্ড',
    category: 'Polo Shirt',
    fitType: 'European Regular Fit',
    bnFitType: 'ইউরোপিয়ান রেগুলার ফিট',
    description: 'Classic pique knit polo for European retail market with balanced shoulders and clean placket.',
    bnDescription: 'ইউরোপিয়ান মার্কেটের জন্য ক্লাসিক পিকে নিট পোলো শার্ট। ব্যালান্সড শোল্ডার ও নিখুঁত প্লাকেট ফিনিশ।',
    gradingRule: 'Chest +4cm per size, Body Length +2cm per size, Shoulder +1.5cm.',
    bnGradingRule: 'সাইজ প্রতি চেস্টে +৪ সেমি, বডি লেন্থে +২ সেমি, শোল্ডারে +১.৫ সেমি গ্রেডিং।',
    shrinkageAllowance: 'Length: -3.5%, Width: -4.0% after 30°C normal wash',
    sizes: [
      { size: 'XS', bodyLengthHsp: 68.0, halfChest: 47.0, acrossShoulder: 41.5, sleeveLength: 20.5, armholeCurved: 22.0, neckOpening: 17.5, bottomSweep: 46.5 },
      { size: 'S', isSmall: true, bodyLengthHsp: 70.0, halfChest: 50.0, acrossShoulder: 43.0, sleeveLength: 21.5, armholeCurved: 23.0, neckOpening: 18.0, bottomSweep: 49.5 },
      { size: 'M', bodyLengthHsp: 72.0, halfChest: 53.0, acrossShoulder: 44.5, sleeveLength: 22.5, armholeCurved: 24.0, neckOpening: 18.5, bottomSweep: 52.5 },
      { size: 'L', bodyLengthHsp: 74.0, halfChest: 57.0, acrossShoulder: 46.5, sleeveLength: 23.5, armholeCurved: 25.5, neckOpening: 19.0, bottomSweep: 56.5 },
      { size: 'XL', bodyLengthHsp: 76.0, halfChest: 61.0, acrossShoulder: 48.5, sleeveLength: 24.5, armholeCurved: 27.0, neckOpening: 19.5, bottomSweep: 60.5 },
      { size: 'XXL', bodyLengthHsp: 78.0, halfChest: 65.0, acrossShoulder: 50.5, sleeveLength: 25.5, armholeCurved: 28.5, neckOpening: 20.0, bottomSweep: 64.5 }
    ],
    criticalPoints: [
      'Collar points must sit flat without roll-up',
      'Placket top stitch must be 1/16" edge stitch',
      'Side vent reinforced with herringbone tape'
    ],
    bnCriticalPoints: [
      'কলার পয়েন্ট কুঁকড়ে যাওয়া যাবে না, ফ্ল্যাট থাকতে হবে',
      'প্লাকেটের টপ স্টিচ নিখুঁত ১/১৬ ইঞ্চি এজ স্টিচ হবে',
      'সাইড ভেন্টে হেরিংবোন টেপ রিইনফোর্সমেন্ট নিশ্চিত করুন'
    ]
  },

  // 2. Uniqlo - Japan / Asian Fit Crew Tee
  {
    id: 'uniqlo-tee-jp',
    buyer: 'Uniqlo',
    country: 'Japan',
    countryLabel: 'Japan / Asian Precision Fit',
    bnCountryLabel: 'জাপান / এশিয়ান প্রিসিশন ফিট',
    category: 'T-Shirt',
    fitType: 'Asian Compact & High-Armhole Fit',
    bnFitType: 'এশিয়ান কমপ্যাক্ট ও হাই-আমহোল ফিট',
    description: 'Japanese fit engineered with shorter body drop, narrower shoulders, and fitted sleeves to suit Asian proportions.',
    bnDescription: 'জাপানি ও এশিয়ান শারীরিক গঠনের জন্য বিশেষ কাটিং। ছোট বডি লেন্থ, কমপ্যাক্ট শোল্ডার এবং ড্রপ ছাড়া খাড়া আমহোল।',
    gradingRule: 'Chest +3.5cm, Body Length +1.5cm, Sleeve Length +1.0cm (Asian small increments).',
    bnGradingRule: 'চেস্ট +৩.৫ সেমি, বডি লেন্থ +১.৫ সেমি, স্লিভ লেন্থ +১ সেমি (ক্ষুদ্র ইনক্রিমেন্ট গ্রেডিং)।',
    shrinkageAllowance: 'Pre-shrunk fabric spec: Length max -2.0%, Width max -2.0%',
    sizes: [
      { size: 'XS', bodyLengthHsp: 64.0, halfChest: 44.5, acrossShoulder: 39.5, sleeveLength: 18.0, armholeCurved: 20.5, neckOpening: 17.0, bottomSweep: 44.0 },
      { size: 'S', isSmall: true, bodyLengthHsp: 66.0, halfChest: 47.0, acrossShoulder: 41.0, sleeveLength: 19.0, armholeCurved: 21.5, neckOpening: 17.5, bottomSweep: 46.5 },
      { size: 'M', bodyLengthHsp: 68.0, halfChest: 50.0, acrossShoulder: 43.0, sleeveLength: 20.0, armholeCurved: 22.5, neckOpening: 18.0, bottomSweep: 49.5 },
      { size: 'L', bodyLengthHsp: 70.5, halfChest: 53.5, acrossShoulder: 45.0, sleeveLength: 21.0, armholeCurved: 23.5, neckOpening: 18.5, bottomSweep: 53.0 },
      { size: 'XL', bodyLengthHsp: 73.0, halfChest: 57.0, acrossShoulder: 47.0, sleeveLength: 22.0, armholeCurved: 24.5, neckOpening: 19.0, bottomSweep: 56.5 },
      { size: 'XXL', bodyLengthHsp: 75.0, halfChest: 61.0, acrossShoulder: 49.0, sleeveLength: 23.0, armholeCurved: 25.5, neckOpening: 19.5, bottomSweep: 60.5 }
    ],
    criticalPoints: [
      'Shoulder forward slope must be tilted 1.2cm frontward',
      'Neck rib must recover 100% after 5 pull tests',
      'Sleeve hem must not flare out; slight taper inward'
    ],
    bnCriticalPoints: [
      'শোল্ডারের সিম লাইন ১.২ সেমি সামনের দিকে ফরওয়ার্ড থাকবে',
      'নেক রিব ৫ বার টানার পরও যেন ঢিলা না হয়ে আগের আকারে ফেরে',
      'হাতার মুখের বটম হেম যাতে ছড়িয়ে না থাকে, ভেতরের দিকে টেপার্ড হবে'
    ]
  },

  // 3. Walmart / George - USA Relaxed Fit T-Shirt
  {
    id: 'walmart-tee-usa',
    buyer: 'Walmart',
    country: 'USA',
    countryLabel: 'USA American Relaxed Fit',
    bnCountryLabel: 'আমেরিকা / ইউএসএ রিলাক্সড ফিট',
    category: 'T-Shirt',
    fitType: 'American Comfort Easy Fit',
    bnFitType: 'আমেরিকান কমফোর্ট ইজি ফিট (বড় সাইজ)',
    description: 'Generous chest ease and long body length designed for the North American retail market.',
    bnDescription: 'উত্তর আমেরিকার ক্রেতাদের জন্য তৈরি। পর্যাপ্ত চেস্ট স্পেস, লম্বা বডি লেন্থ ও গভীর আমহোল।',
    gradingRule: 'Chest +5cm per size, Body Length +2.5cm, Armhole +1.8cm.',
    bnGradingRule: 'চেস্টে +৫ সেমি, বডি লেন্থে +২.৫ সেমি, আমহোলে +১.৮ সেমি জাম্প।',
    shrinkageAllowance: 'Tumble dry shrinkage: Length -4.5%, Width -4.0%',
    sizes: [
      { size: 'S', isSmall: true, bodyLengthHsp: 72.0, halfChest: 52.0, acrossShoulder: 45.5, sleeveLength: 22.0, armholeCurved: 24.5, neckOpening: 18.5, bottomSweep: 51.5 },
      { size: 'M', bodyLengthHsp: 74.5, halfChest: 56.0, acrossShoulder: 48.0, sleeveLength: 23.0, armholeCurved: 26.0, neckOpening: 19.0, bottomSweep: 55.5 },
      { size: 'L', bodyLengthHsp: 77.0, halfChest: 60.5, acrossShoulder: 50.5, sleeveLength: 24.0, armholeCurved: 27.5, neckOpening: 19.5, bottomSweep: 60.0 },
      { size: 'XL', bodyLengthHsp: 79.5, halfChest: 65.0, acrossShoulder: 53.0, sleeveLength: 25.0, armholeCurved: 29.0, neckOpening: 20.0, bottomSweep: 64.5 },
      { size: 'XXL', bodyLengthHsp: 82.0, halfChest: 70.0, acrossShoulder: 56.0, sleeveLength: 26.0, armholeCurved: 30.5, neckOpening: 20.5, bottomSweep: 69.5 },
      { size: '3XL', bodyLengthHsp: 84.0, halfChest: 75.0, acrossShoulder: 59.0, sleeveLength: 27.0, armholeCurved: 32.0, neckOpening: 21.0, bottomSweep: 74.5 }
    ],
    criticalPoints: [
      'Double needle collar top stitch with 1/4" gauge',
      'Shoulder to shoulder self-fabric reinforcement neck tape',
      'Generous chest roominess: Small size is equivalent to EU Medium'
    ],
    bnCriticalPoints: [
      'কলার জয়েন্টে ১/৪ ইঞ্চি গেজে টুইন নিডল টপ স্টিচ আবশ্যক',
      'শোল্ডার থেকে শোল্ডার পর্যন্ত বডি ফেব্রিকের নেক টেপ থাকবে',
      'আমেরিকান Small সাইজ ইউরোপের Medium সাইজের সমান বড়'
    ]
  },

  // 4. Zara / Inditex - Europe Slim Tailored Shirt (Woven)
  {
    id: 'zara-shirt-eu',
    buyer: 'Zara',
    country: 'Europe',
    countryLabel: 'Europe / Spain Fashion Fit',
    bnCountryLabel: 'ইউরোপ / স্পেন ফ্যাশন ফিট',
    category: 'Woven Shirt',
    fitType: 'Slim Tapered Fashion Cut',
    bnFitType: 'স্লিম টেপার্ড বডি ও ফিটেড ওয়েস্ট',
    description: 'European high-street slim fit woven shirt with high armhole rise and back waist darts.',
    bnDescription: 'ইউরোপীয় হাই-ফ্যাশন ওভেন শার্ট। পিঠের অংশে ডার্ট ও ফিটেড কোমর, হাই আমহোল কাটিং।',
    gradingRule: 'Chest +4cm, Waist +3.5cm, Collar +1.2cm per size.',
    bnGradingRule: 'চেস্ট +৪ সেমি, কোমর +৩.৫ সেমি, কলার সাইজ প্রতি +১.২ সেমি।',
    shrinkageAllowance: 'Woven cotton poplin: Length -1.5%, Width -1.5%',
    sizes: [
      { size: 'XS', bodyLengthHsp: 71.0, halfChest: 48.0, acrossShoulder: 42.0, sleeveLength: 63.0, armholeCurved: 22.5, neckOpening: 37.0, bottomSweep: 47.0, waistRelaxed: 43.0 },
      { size: 'S', isSmall: true, bodyLengthHsp: 73.0, halfChest: 50.5, acrossShoulder: 43.5, sleeveLength: 64.0, armholeCurved: 23.5, neckOpening: 38.0, bottomSweep: 49.5, waistRelaxed: 45.5 },
      { size: 'M', bodyLengthHsp: 75.0, halfChest: 53.5, acrossShoulder: 45.0, sleeveLength: 65.0, armholeCurved: 24.5, neckOpening: 39.5, bottomSweep: 52.5, waistRelaxed: 48.5 },
      { size: 'L', bodyLengthHsp: 77.0, halfChest: 57.0, acrossShoulder: 47.0, sleeveLength: 66.0, armholeCurved: 26.0, neckOpening: 41.0, bottomSweep: 56.0, waistRelaxed: 52.0 },
      { size: 'XL', bodyLengthHsp: 79.0, halfChest: 61.0, acrossShoulder: 49.0, sleeveLength: 67.0, armholeCurved: 27.5, neckOpening: 42.5, bottomSweep: 60.0, waistRelaxed: 56.0 }
    ],
    criticalPoints: [
      'Collar band height 3.2cm, collar point length 6.5cm',
      'French seam or clean 1/4" single needle felled seam on sides',
      'Sleeve placket with buttonhole for secure rollup'
    ],
    bnCriticalPoints: [
      'কলার ব্যান্ডের উচ্চতা ৩.২ সেমি এবং পয়েন্ট লেন্থ ৬.৫ সেমি',
      'সাইড সিমে ফ্রেঞ্চ সিম অথবা নিখুঁত ১/৪ ইঞ্চি ফেল্ড সিম হবে',
      'স্লিভ প্লাকেটে ছোট বাটনহোল সহ ফিনিশিং দিতে হবে'
    ]
  },

  // 5. Target / Goodfellow - USA Standard Heavyweight Hoodie
  {
    id: 'target-hoodie-usa',
    buyer: 'Target',
    country: 'USA',
    countryLabel: 'USA Modern Comfort Fit',
    bnCountryLabel: 'আমেরিকা / মডার্ন কমফোর্ট ফিট',
    category: 'Hoodie',
    fitType: 'Modern Boxy & Relaxed Drop Shoulder',
    bnFitType: 'মডার্ন ড্রপ শোল্ডার ও চওড়া চেস্ট ফিট',
    description: '320 GSM brushed fleece hooded pullover with deep front kangaroo pocket and reinforced eyelets.',
    bnDescription: '৩২০ জিএসএম ব্রাশড ফ্লিস হুডি। গভীর ক্যাঙ্গারু পকেট, ড্রপ শোল্ডার এবং বড় হুড কাভার।',
    gradingRule: 'Chest +5cm, Length +2cm, Cross Shoulder +2cm.',
    bnGradingRule: 'চেস্ট +৫ সেমি, লেন্থ +২ সেমি, শোল্ডারে +২ সেমি গ্রেডিং।',
    shrinkageAllowance: 'Heavy fleece: Length -4.0%, Width -3.5%',
    sizes: [
      { size: 'XS', bodyLengthHsp: 67.0, halfChest: 55.0, acrossShoulder: 49.0, sleeveLength: 59.0, armholeCurved: 25.0, neckOpening: 26.0, bottomSweep: 45.0 },
      { size: 'S', isSmall: true, bodyLengthHsp: 69.5, halfChest: 58.0, acrossShoulder: 51.0, sleeveLength: 60.5, armholeCurved: 26.5, neckOpening: 27.0, bottomSweep: 48.0 },
      { size: 'M', bodyLengthHsp: 72.0, halfChest: 61.0, acrossShoulder: 53.0, sleeveLength: 62.0, armholeCurved: 28.0, neckOpening: 28.0, bottomSweep: 51.0 },
      { size: 'L', bodyLengthHsp: 74.5, halfChest: 64.5, acrossShoulder: 55.5, sleeveLength: 63.5, armholeCurved: 29.5, neckOpening: 29.0, bottomSweep: 54.5 },
      { size: 'XL', bodyLengthHsp: 77.0, halfChest: 68.5, acrossShoulder: 58.0, sleeveLength: 65.0, armholeCurved: 31.0, neckOpening: 30.0, bottomSweep: 58.5 },
      { size: 'XXL', bodyLengthHsp: 79.5, halfChest: 73.0, acrossShoulder: 61.0, sleeveLength: 66.5, armholeCurved: 32.5, neckOpening: 31.0, bottomSweep: 63.0 }
    ],
    criticalPoints: [
      'Hood height 38cm, double layered fabric hood',
      'Bartack at pocket openings must withstand 15kg pull force',
      'Rib bottom and cuff recovery elastane min 5%'
    ],
    bnCriticalPoints: [
      'হুডের উচ্চতা ৩৮ সেমি, দুই লেয়ার কাপড়ের হুড হবে',
      'ক্যাঙ্গারু পকেটের দুই কর্নারে বারট্যাক অন্তত ১৫ কেজি টান সহ্য করবে',
      'বটম ও কাফ রিব কাপড়ে অন্তত ৫% স্প্যানডেক্স রিকভারি থাকতে হবে'
    ]
  },

  // 6. Levi's / Global Denim - 5-Pocket Classic Chino / Pant
  {
    id: 'levis-pant-global',
    buyer: 'Levi\'s',
    country: 'USA',
    countryLabel: 'USA / Global Core Denim Standard',
    bnCountryLabel: 'আমেরিকা ও গ্লোবাল ডেনিম স্ট্যান্ডার্ড',
    category: 'Denim / Pants',
    fitType: 'Straight Taper 5-Pocket',
    bnFitType: 'স্ট্রেইট টেপার ক্লাসিক ৫-পকেট প্যান্ট',
    description: 'Universal benchmark bottoms specification with calibrated front rise, knee, and leg opening.',
    bnDescription: 'আন্তর্জাতিক ডেনিম ও চিনো প্যান্টের বেঞ্চমার্ক স্পেক। নিখুঁত রাইজ ও বটম লেগ ওপেনিং।',
    gradingRule: 'Waist +2.5cm (1 inch), Inseam +1.5cm or fixed 30/32/34 length.',
    bnGradingRule: 'ওয়েস্টে সাইজ প্রতি +১ ইঞ্চি (+২.৫ সেমি), ইনসিমে গ্রেড বা নির্দিষ্ট দৈর্ঘ্য।',
    shrinkageAllowance: 'Washed Twill / Denim: Length -3.0%, Waist -1.5%',
    sizes: [
      { size: 'XS', isSmall: false, bodyLengthHsp: 102.0, halfChest: 0, acrossShoulder: 0, sleeveLength: 0, armholeCurved: 0, neckOpening: 0, bottomSweep: 17.5, waistRelaxed: 37.0, inseamLength: 79.0 },
      { size: 'S', isSmall: true, bodyLengthHsp: 104.0, halfChest: 0, acrossShoulder: 0, sleeveLength: 0, armholeCurved: 0, neckOpening: 0, bottomSweep: 18.0, waistRelaxed: 39.5, inseamLength: 81.0 },
      { size: 'M', bodyLengthHsp: 105.0, halfChest: 0, acrossShoulder: 0, sleeveLength: 0, armholeCurved: 0, neckOpening: 0, bottomSweep: 19.0, waistRelaxed: 42.0, inseamLength: 81.0 },
      { size: 'L', bodyLengthHsp: 106.5, halfChest: 0, acrossShoulder: 0, sleeveLength: 0, armholeCurved: 0, neckOpening: 0, bottomSweep: 20.0, waistRelaxed: 45.0, inseamLength: 82.0 },
      { size: 'XL', bodyLengthHsp: 108.0, halfChest: 0, acrossShoulder: 0, sleeveLength: 0, armholeCurved: 0, neckOpening: 0, bottomSweep: 21.0, waistRelaxed: 48.0, inseamLength: 82.0 }
    ],
    criticalPoints: [
      'Front rise Small/Size 30: 25.5cm, Back rise: 36.5cm',
      'Chain stitch on waistband with lockstitch corners',
      'YKK #4.5 brass metal zipper insertion'
    ],
    bnCriticalPoints: [
      'স্মল/সাইজ ৩০ এর ফ্রন্ট রাইজ ২৫.৫ সেমি, ব্যাক রাইজ ৩৬.৫ সেমি',
      'ওয়েস্টব্যান্ডে চেইন স্টিচ এবং কর্নারে লকস্টিচ ফিনিশ',
      'ওয়াইকেকে (YKK) মেটাল ৪.৫ নম্বর ব্রাস জিপার সংযোজন'
    ]
  },

  // 7. H&M Kids / Girls & Boys - European Height CM (98 to 164 cm)
  {
    id: 'hm-kids-cm-eu',
    buyer: 'H&M',
    country: 'Europe',
    countryLabel: 'Europe Kids Height CM (98–164)',
    bnCountryLabel: 'ইউরোপ কিডস হাইট CM (৯৮–১৬৪)',
    category: 'Kids CM (98–176)',
    fitType: 'European Kids Crew & Girls/Boys Standard',
    bnFitType: 'কিডস ও গার্লস/বয়েজ হাইট CM ফিট (৯৮–১৬৪)',
    description: 'European height-based grading from 98cm (2-3Y) through 110, 122, 128cm up to 164cm (13-14Y).',
    bnDescription: 'ইউরোপিয়ান কিডস ও গার্লস-বয়েজ হাইট CM স্ট্যান্ডার্ড। ৯৮, ১১০, ১২২, ১২৮ থেকে ১৬৪ সেমি পর্যন্ত সম্পূর্ণ বডি ও চেস্ট স্পেক।',
    gradingRule: 'Child Height +6cm per step; Body Length +2.5cm, 1/2 Chest +1.5cm to +2cm per size.',
    bnGradingRule: 'শিশুর উচ্চতা +৬ সেমি করে বাড়ে (৯৮ → ১০৪ → ১১০ → ১১৬ → ১২২ → ১২৮...); বডি লেন্থ +২.৫ সেমি, ১/২ চেস্ট +১.৫–২ সেমি।',
    shrinkageAllowance: 'Kids Knit Jersey 160-180 GSM: Length -3.5%, Width -3.5%',
    sizes: [
      { size: '98', isSmall: true, bodyLengthHsp: 40.0, halfChest: 31.0, acrossShoulder: 25.5, sleeveLength: 12.5, armholeCurved: 14.5, neckOpening: 13.5, bottomSweep: 31.0 },
      { size: '104', bodyLengthHsp: 42.5, halfChest: 32.5, acrossShoulder: 26.5, sleeveLength: 13.0, armholeCurved: 15.0, neckOpening: 14.0, bottomSweep: 32.5 },
      { size: '110', bodyLengthHsp: 45.0, halfChest: 34.0, acrossShoulder: 28.0, sleeveLength: 13.5, armholeCurved: 15.5, neckOpening: 14.5, bottomSweep: 34.0 },
      { size: '116', bodyLengthHsp: 47.5, halfChest: 35.5, acrossShoulder: 29.0, sleeveLength: 14.0, armholeCurved: 16.0, neckOpening: 15.0, bottomSweep: 35.5 },
      { size: '122', bodyLengthHsp: 50.0, halfChest: 37.0, acrossShoulder: 30.5, sleeveLength: 14.5, armholeCurved: 16.5, neckOpening: 15.5, bottomSweep: 37.0 },
      { size: '128', bodyLengthHsp: 52.5, halfChest: 38.5, acrossShoulder: 32.0, sleeveLength: 15.5, armholeCurved: 17.5, neckOpening: 16.0, bottomSweep: 38.5 },
      { size: '134/140', bodyLengthHsp: 56.5, halfChest: 41.0, acrossShoulder: 34.0, sleeveLength: 16.5, armholeCurved: 18.5, neckOpening: 16.5, bottomSweep: 41.0 },
      { size: '146/152', bodyLengthHsp: 61.5, halfChest: 44.0, acrossShoulder: 36.5, sleeveLength: 18.0, armholeCurved: 19.5, neckOpening: 17.0, bottomSweep: 44.0 },
      { size: '158/164', bodyLengthHsp: 66.0, halfChest: 47.0, acrossShoulder: 39.0, sleeveLength: 19.5, armholeCurved: 21.0, neckOpening: 17.5, bottomSweep: 47.0 }
    ],
    criticalPoints: [
      'Child safety EN 14682: Zero functional hood drawstrings up to size 134',
      'Neck opening stretch test must pass 52cm circumference safely',
      'Dual-size packs often label 98/104, 110/116, 122/128'
    ],
    bnCriticalPoints: [
      'শিশু নিরাপত্তা EN 14682 নিয়ম অনুযায়ী ১৩৪ সাইজ পর্যন্ত হুডে কোনো ফিতা/ড্র-স্ট্রিং দেওয়া নিষিদ্ধ',
      'নেক ওপেনিং টানলে যেন শিশুর মাথা আরামে ঢোকে (সর্বনিম্ন ৫২ সেমি স্ট্রেচ)',
      'অনেক ইউরোপ বায়ার ডুয়েল সাইজ নেয়—যেমন 98/104, 110/116, 122/128'
    ]
  },

  // 8. Walmart / Target Teens & Girls/Boys Numeric (Size 8, 10, 12, 14, 16, 18, 20)
  {
    id: 'walmart-teens-10-18',
    buyer: 'Walmart',
    country: 'USA',
    countryLabel: 'USA Big Kids / Teens (10–18)',
    bnCountryLabel: 'আমেরিকা বিগ কিডস / টিনেজার (১০–১৮)',
    category: 'Girls / Teens (10–18)',
    fitType: 'USA Big Girls & Boys Numeric (8 to 20)',
    bnFitType: 'আমেরিকান গার্লস/বয়েজ ১০–১৮ (৮ থেকে ২০) ফিট',
    description: 'Numeric kids & teens grading from size 8 through 10, 12, 14, 16, 18 up to 20 (Youth).',
    bnDescription: 'আমেরিকান গার্লস, বয়েজ ও টিনেজারদের নিউমেরিক ১০–১৮ (৮, ১০, ১২, ১৪, ১৬, ১৮, ২০) সাইজ স্পেক।',
    gradingRule: 'Size steps every 2 numbers (8, 10, 12, 14, 16, 18, 20): 1/2 Chest +2.0cm to +2.5cm, Body Length +2.5cm.',
    bnGradingRule: '২-সংখ্যা পরপর গ্রেড হয় (১০, ১২, ১৪, ১৬, ১৮, ২০): ১/২ চেস্টে +২ থেকে +২.৫ সেমি, বডি লেন্থে +২.৫ সেমি।',
    shrinkageAllowance: 'Brushed Fleece / Jersey: Length -3.5%, Width -3.5%',
    sizes: [
      { size: '8', bodyLengthHsp: 54.0, halfChest: 39.5, acrossShoulder: 33.0, sleeveLength: 48.0, armholeCurved: 18.0, neckOpening: 16.0, bottomSweep: 38.0 },
      { size: '10', isSmall: true, bodyLengthHsp: 57.0, halfChest: 41.5, acrossShoulder: 34.5, sleeveLength: 50.5, armholeCurved: 19.0, neckOpening: 16.5, bottomSweep: 40.0 },
      { size: '12', bodyLengthHsp: 60.0, halfChest: 43.5, acrossShoulder: 36.5, sleeveLength: 53.0, armholeCurved: 20.0, neckOpening: 17.0, bottomSweep: 42.0 },
      { size: '14', bodyLengthHsp: 63.0, halfChest: 46.0, acrossShoulder: 38.5, sleeveLength: 55.5, armholeCurved: 21.0, neckOpening: 17.5, bottomSweep: 44.5 },
      { size: '16', bodyLengthHsp: 66.0, halfChest: 48.5, acrossShoulder: 40.5, sleeveLength: 58.0, armholeCurved: 22.0, neckOpening: 18.0, bottomSweep: 47.0 },
      { size: '18', bodyLengthHsp: 68.5, halfChest: 51.0, acrossShoulder: 42.5, sleeveLength: 60.0, armholeCurved: 23.0, neckOpening: 18.5, bottomSweep: 49.5 },
      { size: '20', bodyLengthHsp: 71.0, halfChest: 53.5, acrossShoulder: 44.5, sleeveLength: 62.0, armholeCurved: 24.0, neckOpening: 19.0, bottomSweep: 52.0 }
    ],
    criticalPoints: [
      'Size 10/12 (Medium Kids) is the primary buyer fit sample size',
      'Size 18 Youth equals approx. Adult Small (S)',
      'Sleeve & bottom rib recovery must maintain elasticity after wash'
    ],
    bnCriticalPoints: [
      '১০ ও ১২ সাইজ (কিডস মিডিয়াম) হলো বায়ারের প্রধান ফিট স্যাম্পল সাইজ',
      '১৮ সাইজ ইয়ুথ প্রায় অ্যাডাল্ট স্মল (S) এর সমান হয়',
      'স্লিভ ও বটম রিব ওয়াশের পর ইলাস্টিসিটি ধরে রাখতে হবে'
    ]
  },

  // 9. Zara Ladies & Girls Numeric (EU 34 – 44 / UK 6 – 16)
  {
    id: 'zara-ladies-eu-numeric',
    buyer: 'Zara',
    country: 'Europe',
    countryLabel: 'Europe Ladies Numeric (EU 34–44)',
    bnCountryLabel: 'ইউরোপ লেডিস নিউমেরিক (EU ৩৪–৪৪)',
    category: 'Ladies EU (34–46)',
    fitType: 'European Women & Young Girls Tailored Fit',
    bnFitType: 'লেডিস ও গার্লস ইউরোপীয় টেইলার্ড ফিট',
    description: 'European numeric sizing (34 to 44) mapped cleanly to UK 6–16 and Alpha XS–XXL.',
    bnDescription: 'ইউরোপের লেডিস ও গার্লস ৩৪, ৩৬, ৩৮, ৪০, ৪২, ৪৪ নিউমেরিক সাইজ (UK ৬–১৬ ও XS–XXL সমতুল্য)।',
    gradingRule: 'Numeric step +2 = +4cm Full Bust/Chest (+2cm 1/2 Chest), Body Length +1.5cm.',
    bnGradingRule: 'প্রতি +২ নাম্বারে (৩৪→৩৬→৩৮) ১/২ চেস্ট +২ সেমি ও বডি লেন্থ +১.৫ সেমি বাড়ে।',
    shrinkageAllowance: 'Viscose / Cotton Woven: Length -2.5%, Width -2.0%',
    sizes: [
      { size: '34 (XS)', bodyLengthHsp: 60.0, halfChest: 44.0, acrossShoulder: 36.5, sleeveLength: 59.0, armholeCurved: 19.5, neckOpening: 18.0, bottomSweep: 45.0, waistRelaxed: 36.0 },
      { size: '36 (S)', isSmall: true, bodyLengthHsp: 61.5, halfChest: 46.0, acrossShoulder: 37.5, sleeveLength: 60.0, armholeCurved: 20.5, neckOpening: 18.5, bottomSweep: 47.0, waistRelaxed: 38.0 },
      { size: '38 (M)', bodyLengthHsp: 63.0, halfChest: 48.0, acrossShoulder: 39.0, sleeveLength: 61.0, armholeCurved: 21.5, neckOpening: 19.0, bottomSweep: 49.0, waistRelaxed: 40.0 },
      { size: '40 (L)', bodyLengthHsp: 64.5, halfChest: 50.5, acrossShoulder: 40.5, sleeveLength: 62.0, armholeCurved: 22.5, neckOpening: 19.5, bottomSweep: 51.5, waistRelaxed: 42.5 },
      { size: '42 (XL)', bodyLengthHsp: 66.0, halfChest: 53.0, acrossShoulder: 42.0, sleeveLength: 63.0, armholeCurved: 23.5, neckOpening: 20.0, bottomSweep: 54.0, waistRelaxed: 45.0 },
      { size: '44 (XXL)', bodyLengthHsp: 67.5, halfChest: 56.0, acrossShoulder: 43.5, sleeveLength: 64.0, armholeCurved: 24.5, neckOpening: 20.5, bottomSweep: 57.0, waistRelaxed: 48.0 }
    ],
    criticalPoints: [
      'EU 36 (Small) / UK 8 is standard Zara development prototype size',
      'Bust dart apex sits 25cm below HSP on Size 36',
      'Check viscose shrinkage before bulk cutting'
    ],
    bnCriticalPoints: [
      'EU ৩৬ (স্মল / UK ৮) হলো Zara ও ইউরোপ লেডিসের মূল ডেভেলপমেন্ট প্রোটো সাইজ',
      '৩৬ সাইজে বাস্ট ডার্ট অ্যাপেক্স HSP থেকে ২৫ সেমি নিচে বসবে',
      'ভিসকস বা লিনেন কাপড়ে কাটিংয়ের আগে শ্রিঙ্কেজ টেস্ট অবশ্যই করবেন'
    ]
  }
];
