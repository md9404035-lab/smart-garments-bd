export interface DummyFittingStep {
  step: string;
  areaEn: string;
  areaBn: string;
  checkRuleBn: string;
  defectIfWrongBn: string;
  fixActionBn: string;
}

export interface DummyDefectFix {
  symptomBn: string;
  symptomEn: string;
  causeBn: string;
  patternFixBn: string;
}

export interface BodyMeasurementPoint {
  num: string;
  nameBn: string;
  nameEn: string;
  whereToHoldTapeBn: string;
  easeRuleBn: string;
}

export interface TailorWorkflowStep {
  step: string;
  titleBn: string;
  descBn: string;
}

export interface TailorGarmentRecipe {
  id: string;
  garmentBn: string;
  garmentEn: string;
  fabricRequiredBn: string;
  cuttingFormulasBn: string[];
  allowancesAndInterliningBn: string;
  stitchingOrderBn: string;
  trimsNeededBn: string;
}

export type AccessoryCategory =
  | 'Elastics'
  | 'Labels'
  | 'Buttons & Snaps'
  | 'Zippers'
  | 'Interlining & Padding'
  | 'Threads & Tapes'
  | 'Packaging'
  | 'Tailor Tools';

export interface AccessoryItem {
  id: string;
  category: AccessoryCategory;
  nameBn: string;
  nameEn: string;
  specAndSizes: string;
  whereUsedBn: string;
  qualityCheckBn: string;
}

export interface ButtonLigneRow {
  ligne: string;
  mm: string;
  inch: string;
  commonUseBn: string;
}

export const DUMMY_FITTING_STEPS: DummyFittingStep[] = [
  {
    step: '০১',
    areaEn: 'Center Front & Center Back Plumb Balance',
    areaBn: 'সেন্টার ফ্রন্ট (CF) ও সেন্টার ব্যাক (CB) সোজা ব্যালেন্স',
    checkRuleBn: 'ডামিতে পোশাক পরিয়ে বোতাম/জিপার আটকে দেখুন সামনের প্লাকেট ও পেছনের সেন্টার লাইন মাটির সাথে ৯০° খাড়া ও সোজা আছে কিনা।',
    defectIfWrongBn: 'প্লাকেট ডানে-বামে বেঁকে যাওয়া বা সামনের হেম উঁচু হয়ে থাকা (Front Lift)।',
    fixActionBn: 'বুকে চাপ পড়ে সামনের হেম উঠে গেলে সামনের বডি লেন্থ +১.০–১.৫ সেমি বাড়ান বা ফ্রন্ট চেস্ট ডার্ট যোগ করুন।',
  },
  {
    step: '০২',
    areaEn: 'Shoulder Seam Slope & Neck Collar Sit',
    areaBn: 'শোল্ডার সিম পজিশন ও কলার বসা',
    checkRuleBn: 'শোল্ডারের সেলাই ঠিক কাঁধের মাঝের হাড়ের ওপর বসবে এবং কলার পেছনের ঘাড়ে ফাঁকা না থেকে আলতোভাবে লেগে থাকবে।',
    defectIfWrongBn: 'পেছনের ঘাড়ে গলার কাপড় ভাঁজ হয়ে ফুলে থাকা বা কলার গলা থেকে সরে যাওয়া (Collar Gaping)।',
    fixActionBn: 'শোল্ডার স্লোপ ১ সেমি বাড়ান অথবা ব্যাক নেক ড্রপ সামান্য কমিয়ে কলার স্ট্যান্ড কার্ভ ঠিক করুন।',
  },
  {
    step: '০৩',
    areaEn: 'Armhole Depth & Sleeve Pitch Angle',
    areaBn: 'বগল (Armhole) ও হাতার পিচ অ্যাঙ্গেল',
    checkRuleBn: 'ডামির হাত ঝোলানো অবস্থায় হাতার সামনে বা পেছনে কোনো কোনাকুনি ভাঁজ (Diagonal Wrinkle) ছাড়াই হাতা সুন্দর নামতে হবে।',
    defectIfWrongBn: 'হাতার পেছনে বা সামনে কোনাকুনি টান পড়া অথবা হাত তুলতে বগল টান খাওয়া।',
    fixActionBn: 'পেছনে ভাঁজ পড়লে স্লিভ-হেড নচ ১ সেমি পেছনে ঘোরান; বগলে চেপে ধরলে আমহোল ০.৫ সেমি স্কুপ (Scoop) করুন।',
  },
  {
    step: '০৪',
    areaEn: 'Bust / Chest Darts & Waist Shaping',
    areaBn: 'ব্লাউজ/শার্টের ডার্ট পয়েন্ট ও কোমর ফিটিং',
    checkRuleBn: 'ব্লাউজ বা ফিট কুর্তিতে সামনের প্রিন্সেস/বাস্ট ডার্টের মুখ বুক-পয়েন্টের (Apex) ঠিক ১ ইঞ্চি আগে শেষ হতে হবে।',
    defectIfWrongBn: 'ডার্ট বেশি উঁচুতে বা নিচে গেলে বুক চ্যাপ্টা বা কুঁচকানো দেখায়; চেস্টে টান থাকলে বোতামের মাঝখান ফাঁকা হয়ে যায়।',
    fixActionBn: 'ডামিতে পিন দিয়ে ডার্টের মুখ নতুন করে এঁকে নিন এবং বোতাম টান খেলে চেস্ট ইজ +০.৫" বাড়ান।',
  },
  {
    step: '০৫',
    areaEn: 'Side Seam Vertical Line & Hip Ease',
    areaBn: 'সাইড সিম ও হিপ/প্যান্ট ব্যালেন্স',
    checkRuleBn: 'দুই পাশের সাইড সিম ডামির বগল থেকে নিচের হেম পর্যন্ত সামনে-পেছনে না হেলে সোজা নিচে নামবে; প্যান্টের ক্রচে ভাঁজ থাকবে না।',
    defectIfWrongBn: 'সাইড সিম সামনে/পেছনে ঘুরে যাওয়া (Twisting) বা প্যান্টের পেছনে ঝুলে পড়া (Saggy Seat)।',
    fixActionBn: 'প্যান্টে ঝুলে থাকলে ব্যাক রাইজ কার্ভ ভিতরে চাপুন; ফ্রন্ট ও ব্যাক সাইড সিমের নচ মার্ক এক সমানে মিলাতে হবে।',
  },
  {
    step: '০৬',
    areaEn: 'Pinning, Chalk Marking & Pattern Transfer',
    areaBn: 'ডামিতে পিন মেরে চক দিয়ে প্যাটার্নে পরিবর্তন তোলা',
    checkRuleBn: 'যেখানে কাপড় বেশি আছে সেখানে আড়াআড়ি নয়, সেলাই লাইনের সমান্তরালে পিন মারুন এবং টেইলর চক দিয়ে দাগ দিয়ে ফিতা দিয়ে মিলিমিটার মাপ লিখুন।',
    defectIfWrongBn: 'এক পাশে ঠিক করে অন্য পাশ না মাপলে গার্মেন্টস বাঁকা (Asymmetrical) হয়ে যায়।',
    fixActionBn: 'একপাশে ০.৫ সেমি পিন তুললে ডান-বাম দুই পাশ মিলিয়ে প্যাটার্ন কার্ডবোর্ডে সাথে সাথে সংশোধন করে লিখুন।',
  },
];

export const DUMMY_DEFECT_FIXES: DummyDefectFix[] = [
  {
    symptomBn: 'পেছনের ঘাড় থেকে গলা ফাঁকা হয়ে সরে থাকে (Collar Gaping)',
    symptomEn: 'Collar stands away from back neck',
    causeBn: 'শোল্ডার স্লোপ বেশি খাড়া বা ব্যাক নেক ওপেনিং বেশি বড় কাটা হয়েছে।',
    patternFixBn: 'সেন্টার ব্যাকে গলার ওপর দিক ০.৫–১.০ সেমি চাপিয়ে নিন এবং কলার স্ট্যান্ড কার্ভ আরও বাঁকা করুন।',
  },
  {
    symptomBn: 'বুক বা পেটের বোতামের মাঝখান টান খেয়ে ফাঁকা হয় (Gaping Placket)',
    symptomEn: 'Pull lines / gap between front buttons',
    causeBn: 'চেস্ট বা ওয়েস্টে পোশাকের ঘের (Ease) শরীরের চেয়ে কম পড়েছে।',
    patternFixBn: 'চেস্ট/হিপ সাইড সিমে ১.০–১.৫ সেমি অ্যালাউন্স বাড়ান অথবা অতিরিক্ত বাটন যোগ করুন।',
  },
  {
    symptomBn: 'প্যান্টের সামনের জিপারের নিচে হাসির মতো ভাঁজ (Smile Wrinkles / Whiskers)',
    symptomEn: 'Horizontal smile lines across front crotch',
    causeBn: 'ফ্রন্ট রাইজ/ক্রচ লম্বায় কম অথবা উরু/থাই বেশি টাইট।',
    patternFixBn: 'ফ্রন্ট ক্রচ লেন্থ (আসন) ১.০–১.৫ সেমি গভীর করুন ও ফ্রন্ট ফর্ক এক্সটেনশন ০.৫ সেমি বাড়ান।',
  },
  {
    symptomBn: 'হাতা ওপরে তুললে পুরো শার্ট/ব্লাউজ উঠে আসে',
    symptomEn: 'Entire garment lifts when raising arm',
    causeBn: 'বগল (Armhole) বেশি নিচে নামানো (Deep Armhole) বা হাতার ক্যাপ বেশি উঁচু।',
    patternFixBn: 'বগল বেশি নিচে নামাবেন না — বরং আমহোল ০.৫" উপরে তুলে হাতার ক্যাপ হাইট ১ সেমি কমালে হাত সহজে ওঠে।',
  },
];

export const BODY_MEASUREMENT_GUIDE: BodyMeasurementPoint[] = [
  {
    num: '০১',
    nameBn: 'পুরো বডি দৈর্ঘ্য (Full Length / Top Length)',
    nameEn: 'Full Garment Length (from HSP)',
    whereToHoldTapeBn: 'ঘাড় ও কাঁধের সংযোগস্থল (HSP) থেকে বুকের উঁচু অংশের ওপর দিয়ে ঠিক নিচের কাঙ্ক্ষিত লম্বা পর্যন্ত।',
    easeRuleBn: 'শার্ট/কুর্তিতে তৈরি মাপ + ১" থেকে ১.৫" হেম ও শোল্ডার সেলাই মার্জিন।',
  },
  {
    num: '০২',
    nameBn: 'কাঁধ / তীরা (Across Shoulder)',
    nameEn: 'Shoulder Width (Bone to Bone)',
    whereToHoldTapeBn: 'পেছন দিক থেকে বাম কাঁধের শেষ হাড় থেকে ঘাড়ের নিচের হাড় ছুঁয়ে ডান কাঁধের শেষ হাড় পর্যন্ত।',
    easeRuleBn: 'টাইট ব্লাউজে শোল্ডার ০.৫"–১" কম কাটতে হয়; ক্যাজুয়াল শার্টে আসল মাপ + ১" সেলাই।',
  },
  {
    num: '০৩',
    nameBn: 'বুক / চেস্ট ঘের (Chest / Full Bust)',
    nameEn: 'Full Chest / Bust Circumference',
    whereToHoldTapeBn: 'বগলের নিচ দিয়ে বুকের সবচেয়ে উঁচু অংশ বরাবর ফিতা সোজা রেখে চারপাশে ঘুরিয়ে মাপুন।',
    easeRuleBn: 'শার্ট/কুর্তি: ২ আঙুল ঢিলা (+৩" থেকে +৪" লুজ); ফিটিং ব্লাউজ: ঠিক গায়ের মাপ (+১.৫"–২" ইজ)।',
  },
  {
    num: '০৪',
    nameBn: 'আপার চেস্ট ও আন্ডার বাস্ট (Upper & Under Bust)',
    nameEn: 'Upper Chest & Ribcage (Blouse Critical)',
    whereToHoldTapeBn: 'আপার চেস্ট: বগলের ঠিক ওপরে ঘুরিয়ে মাপুন; আন্ডার বাস্ট: ব্রা বেল্ট লাইনের ঠিক নিচে বুক চাপা ধরে মাপুন।',
    easeRuleBn: 'ডিপ-নেক ব্লাউজের গলা যাতে কাঁধ থেকে পড়ে না যায় সেজন্য আপার চেস্ট অনুযায়ী বগল ও কাঁধ মাপা হয়।',
  },
  {
    num: '০৫',
    nameBn: 'কোমর (Natural Waist / Pant Waist)',
    nameEn: 'Waist Circumference',
    whereToHoldTapeBn: 'জামার কোমর: নাভির ঠিক ওপরে সবচেয়ে চিকন জায়গা; প্যান্টের কোমর: যেখানে বেল্ট পরা হয় ঠিক সেখানে।',
    easeRuleBn: 'প্যান্টের কোমরে ১ আঙুল ঢিলা রাখুন; কামিজে +২"–৩" ও জ্যাকেটে +৪"–৫" ইজ যোগ হয়।',
  },
  {
    num: '০৬',
    nameBn: 'হিপ / নিতম্ব (Full Seat / Hip)',
    nameEn: 'Full Hip Circumference',
    whereToHoldTapeBn: 'নিতম্বের সবচেয়ে চওড়া/উঁচু অংশের চারদিকে ফিতা মাটির সমান্তরাল রেখে মাপুন (প্যান্টে পকেট খালি রাখুন)।',
    easeRuleBn: 'জিন্স/প্যান্টে +২"–২.৫" ইজ; কামিজের চাক পয়েন্ট কোমর থেকে ৭"–৮" নিচে হিপ বরাবর বসে।',
  },
  {
    num: '০৭',
    nameBn: 'ব্লাউজ বাস্ট পয়েন্ট (Apex / Dart Point)',
    nameEn: 'Shoulder to Bust Point & Span',
    whereToHoldTapeBn: 'কাঁধের HSP থেকে বুকের ঠিক মাঝের উঁচু বিন্দু (সাধারণত ৯.৫"–১০.৫") ও দুই পয়েন্টের মাঝের দূরত্ব।',
    easeRuleBn: 'ব্লাউজে ডার্টের মুখ এই পয়েন্টের ১" আগে থামে — এটি ভুল হলে ব্লাউজ ফিটিং নষ্ট হয়।',
  },
  {
    num: '০৮',
    nameBn: 'হাতার দৈর্ঘ্য ও মোহরা (Sleeve & Bicep/Opening)',
    nameEn: 'Sleeve Length & Arm Opening',
    whereToHoldTapeBn: 'কাঁধের হাড় থেকে কনুই হালকা বাঁকিয়ে কব্জি পর্যন্ত ফুল হাতা মাপুন (বা ৩/৪, হাফ হাতার মাপ) + মোহরার ঘের।',
    easeRuleBn: 'হাত ভাঁজ না করলে ফুল হাতা পরার পর ছোট হয়ে যায়; মোহরায় কমপক্ষে ১"–১.৫" ঢিলা রাখুন।',
  },
  {
    num: '০৯',
    nameBn: 'কলার / গলার ঘের ও ডিপ (Neck Round & Depth)',
    nameEn: 'Collar Circumference & Front/Back Drop',
    whereToHoldTapeBn: 'গলার গোড়ার চারদিকে ১ আঙুল ফাঁকা রেখে মাপুন; সামনের ডিপ (৫"–৭") ও পেছনের ডিপ কোণাকুণি মাপুন।',
    easeRuleBn: 'ফরমাল শার্টে গলার মাপের সাথে +০.৫" বাটন ওভারল্যাপ যোগ করে কলার ব্যান্ড কাটা হয়।',
  },
  {
    num: '১০',
    nameBn: 'প্যান্টের ফুল লম্বা, আসন/হাই ও উরু (Outseam, Rise, Thigh)',
    nameEn: 'Pant Length, Crotch Rise & Thigh',
    whereToHoldTapeBn: 'বাইরের বেল্ট থেকে গোড়ালি পর্যন্ত আউটসিম; চেয়ারে সোজা বসে বেল্ট থেকে সিটের সমান পর্যন্ত আসন (Crotch Rise); উরুর গোড়ায় ঘের।',
    easeRuleBn: 'প্যান্টে আসনের মাপ ঠিক না হলে বসতে গেলে টাইট লাগে বা ঝুলে থাকে; ফরমাল প্যান্টে +২.৫" হেম রাখবেন।',
  },
];

export const TAILOR_WORKFLOW_STEPS: TailorWorkflowStep[] = [
  { step: '১', titleBn: 'কাপড় ও বহর (Panna) পরীক্ষা', descBn: 'গ্রাহকের আনা কাপড়ে কোনো ছেঁড়া/দাগ আছে কিনা এবং কাপড়ের বহর (৩৬", ৪৪", ৫৮") ও শ্রিঙ্কেজ দেখে সুতি কাপড় হলে ভিজিয়ে বা স্টিম প্রেস দিন।' },
  { step: '২', titleBn: 'শরীর ও স্যাম্পল মাপ লেখা', descBn: 'লম্বা, বুক, পেট, হিপ, শোল্ডার, হাতা, গলা, বটম ও গ্রাহকের পছন্দ (টাইট/লুজ ফিট, পকেট স্টাইল) স্পষ্ট খাতায় লিখে রাখুন।' },
  { step: '৩', titleBn: 'সোজা করে কাপড় ভাঁজ ও মার্কিং', descBn: 'কাপড়ের উল্টো পিঠ (Wrong Side) বাইরে রেখে ২ ভাঁজ বা ৪ ভাঁজ করে টেবিলে বিছিয়ে L-স্কেয়ার দিয়ে মাথা সমান করে কাটুন।' },
  { step: '৪', titleBn: 'চক ড্রাফটিং ও শেপার ব্যবহার', descBn: 'সূত্র অনুযায়ী (১/৪ বুক + ইজ + অ্যালাউন্স) দাগ টানুন এবং আমহোল স্কেল ও লেগ শেপার দিয়ে সুন্দর কার্ভ এঁকে নিন।' },
  { step: '৫', titleBn: 'নচ মার্ক ও ফিউজিং/বকরম কাটা', descBn: 'কাটার সময় কোমর, হিপ, পকেট ও চাক পয়েন্টে ছোট নচ কাট দিন; শার্টের কলার/কাফ ও কামিজের গলার বকরম কেটে আয়রন প্রেস দিয়ে বসান।' },
  { step: '৬', titleBn: 'ছোট পার্ট থেকে বড় পার্ট সেলাই', descBn: 'আগে পকেট, প্লাকেট, কলার, কাফ ও ডার্ট তৈরি করুন; এরপর কাঁধ জোড়া দিয়ে হাতা লাগিয়ে বগল থেকে নিচ পর্যন্ত সাইড সিম দিন।' },
  { step: '৭', titleBn: 'ট্রায়াল ফিটিং ও চক কারেকশন', descBn: 'শার্ট/কোট/ব্লাউজে গ্রাহক বা ডামিতে পরিয়ে গলা, বগল ও কোমরের ফিট পরীক্ষা করে কোনো ঢিলা/টাইট থাকলে ঠিক করুন।' },
  { step: '৮', titleBn: 'ওভারলক, বাটন-হোল, আয়রন ও ডেলিভারি', descBn: 'ভেতরের কাঁচা প্রান্ত ওভারলক/ফোল্ড করে, কাচ-বোতাম বা হুক-আই বসিয়ে, স্টিম আয়রনে ভাঁজ করে পরিষ্কার প্যাকেটে ডেলিভারি দিন।' },
];

export const TAILOR_GARMENT_RECIPES: TailorGarmentRecipe[] = [
  {
    id: 't-blouse',
    garmentBn: '১. মেয়েদের ব্লাউজ (৪-ডার্ট / প্রিন্সেস কাট)',
    garmentEn: 'Ladies Blouse (4-Dart & Princess Cut)',
    fabricRequiredBn: '৮০ সেমি (৩৬" বহর বড় সাইজে ১ মিটার) + আস্তর থাকলে সমপরিমাণ ভয়েল/রুবিনা লাইনিং',
    cuttingFormulasBn: [
      'লম্বা = তৈরি লম্বা (১৪"–১৫") + ১" বা ১.৫" সেলাই ও নিচের ভাঁজ',
      'কাঁধ (ডীপ নেক হলে): ১/২ শোল্ডার − ১.২৫" থেকে ১.৫" (গলা ৮"–১০" ডিপ হলে কাঁধ খসে না পড়ার জন্য কমাতে হয়)',
      'আমহোল লম্বা = বুক (Chest) ÷ ৬ + ০.৫" (যেমন ৩৬" বুকে = ৬.৫")',
      'বুক ও কোমর ভাগ: ১/৪ বুক + ১.৫" সেলাই মার্জিন | ১/৪ কোমর + ১" ডার্ট + ১.৫" মার্জিন',
      'ডার্ট পয়েন্ট (Apex) = বুক ÷ ৪ + ১" (যেমন ৩৬" বুকে = ১০" নিচে ও ৩.৫" প্রস্থে)',
    ],
    allowancesAndInterliningBn: 'সাইড সিমে ১.৫" ভেতরে বাড়তি মার্জিন রাখুন (পরে ঢিলা করার জন্য); গলায় বকরম নয়, বাঁকা উরেব/বায়াস পট্টি (Bias Strip) দিয়ে হেম/পাইপিং করতে হয়।',
    stitchingOrderBn: 'প্রথমে ৪টি ডার্ট বা প্রিন্সেস প্যানেল জোড়া → হুক/আই পট্টি (বা পেছনে জিপার) → গলার বায়াস পট্টি → কাঁধ জোড়া → বগলে হাতা ও সাইড সিম → নিচের হেম ফিনিশ।',
    trimsNeededBn: 'ব্লাউজ হুক ও আই সেট (৬–৮টি) / ইনভিজিবল জিপার (#3) + শো-পাইপিং কর্ড + ম্যাচিং ১৬"–১৮" ট্যাসেল লটকন।',
  },
  {
    id: 't-kameez',
    garmentBn: '২. মেয়েদের সালোয়ার কামিজ / কুর্তি ও প্লাজো',
    garmentEn: 'Ladies Salwar Kameez / Kurti & Palazzo',
    fabricRequiredBn: 'কামিজ: ২.২৫–২.৫০ মিটার (৪৪" বহর) | সালোয়ার/প্লাজো: ২.০০–২.২৫ মিটার',
    cuttingFormulasBn: [
      'বডি বুক (Bust): ১/৪ বুক + ০.৫" ইজ + ১.৫" সেলাই মার্জিন (লুজ কুর্তি হলে +১" ইজ)',
      'কোমর দাগ (Waist Point): কাঁধ থেকে ১৪"–১৪.৫" নিচে | ১/৪ কোমর + ০.৭৫" ইজ + ১.৫" মার্জিন',
      'হিপ / চাক পয়েন্ট (Slit): কাঁধ থেকে ২০"–২১" নিচে | ১/৪ হিপ + ০.৫" ইজ + ১" চাক ফোল্ড মার্জিন',
      'সালোয়ার/প্লাজো আসন (Crotch): ১/৩ হিপ + ১" (বেল্ট হলে বেল্ট ৬" বাদ দিয়ে বাকি আসন কাটুন)',
    ],
    allowancesAndInterliningBn: 'চাকের (Slit) সাইডে ১" সমান ভাঁজ ও গলার ডিজাইনে মিডিয়াম ক্যানভাস বকরম (১২"×৮") আয়রন প্রেস করে বসাতে হবে।',
    stitchingOrderBn: 'গলার বকরম পেস্টিং ও সামনের ডিজাইন → শোল্ডার জয়েন্ট → বগলে হাতা লাগানো → সাইড সিম চাক পয়েন্ট পর্যন্ত → চাক ভাঁজ ও নিচের দমন হেম।',
    trimsNeededBn: 'গলার বকরম (Buckram), পাইপিং/লেস, পুঁতি/শো-বাটন, সালোয়ারের ভেতরে ১"–১.২৫" ইলাস্টিক বা নাড়া ফিতা।',
  },
  {
    id: 't-shirt',
    garmentBn: '৩. ছেলেদের ফরমাল ও ক্যাজুয়াল শার্ট',
    garmentEn: 'Gents Formal & Casual Shirt',
    fabricRequiredBn: 'বড় বহর (৫৮"/৬০" পনা): ১.৬০–১.৭৫ মিটার | ছোট বহর (৩৬" পনা): ২.২৫–২.৫০ মিটার',
    cuttingFormulasBn: [
      'ফ্রন্ট প্যানেল = ১/৪ বুক + ২" ঢিলা (Ease) + ১.৫" বোতাম ও কাচ প্লাকেট + ০.৫" সাইড সিম',
      'ব্যাক প্যানেল = ১/৪ বুক + ১.৫" ঢিলা (তীরা/ইয়ক ডাবল পার্ট ৪.৫"–৫.৫" উচ্চতায় আলাদা কাটবেন)',
      'শার্ট কলার ব্যান্ড কাটিং = গলার মাপের ১/২ + ০.৫" ওভারল্যাপ + ০.৫" সেলাই; কলার দাঁত ২.৭৫"–৩"',
      'হাতার আমহোল = ১/৪ বুক (মোটের ওপর প্রায় ৭.৫"–৮.৫" ডিপ, ক্যাপ ড্রপ ৩.৫"–৪")',
    ],
    allowancesAndInterliningBn: 'কলার ও কাফে হার্ড ওভেন ফিউজিং (১৫০°C প্রেস) ও প্লাকেটে হালকা নন-ওভেন/ওভেন পেপার ফিউজিং। সাইডে ১/৪" (৬ মিমি) ফোল্ডেড সিম।',
    stitchingOrderBn: 'বাম বুক পকেট ও সামনের প্লাকেট → ডাবল তীরায় ফ্রন্ট-ব্যাক বুরিটো জয়েন্ট → স্লিভ প্লাকেট (চাকপট্টি) → হাতা বগলে জোড়া → সাইড সিম → কলার ও কাফ অ্যাটাচ → নিচের গোল হেম → কাচ ও বোতাম।',
    trimsNeededBn: 'কলার-কাফ ফিউজিং, ১০–১২ পিস ১৮L/১৪L শার্ট বাটন, কলার পিন/বাটারফ্লাই ও প্যাকিং ক্লিপ।',
  },
  {
    id: 't-pant',
    garmentBn: '৪. ছেলেদের প্যান্ট / ট্রাউজার (ফরমাল ও চিনো)',
    garmentEn: 'Gents Trouser & Formal Pant',
    fabricRequiredBn: 'বড় বহর (৫৮"/৬০" পনা): ১.২০–১.৩০ মিটার | ছোট বহর (৩৬"): ২.২৫ মিটার',
    cuttingFormulasBn: [
      'আসন / লটক (Crotch Rise) = ১/৪ হিপ (অথবা পুরো লম্বার মাপ অনুযায়ী ৯.৫"–১১") — বেল্ট ১.৫" বাদ দিয়ে দাগ দেবেন',
      'ফ্রন্ট জং / ফর্ক = ১/৪ হিপ + ১.৫" (১/৪ হিপ মূল বডি ও ১.৫" ভেতরের ফ্লাই কার্ভ)',
      'ফ্রন্ট প্যানেলের তুলনায় ব্যাক প্যানেল কোমরে +১.৫" উঁচু (Seat Rise) ও হিপে +২" বড় কাটা হয় যাতে বসলে নিচে না নামে!',
      'হাঁটু (Knee) = কোমর থেকে ২০"–২২" নিচে; বটম মুহুরি (Bottom Opening) = ১৪"–১৬" ঘের',
    ],
    allowancesAndInterliningBn: 'ব্যাক সিটের মাঝখানে ১.৫" ভেতরে বাড়তি লেট-আউট (Let-out) মার্জিন রাখুন যাতে ভবিষ্যতে কোমর ঢিলা করা যায়; বেল্টে গ্রিপ রোল-ব্যান্ড বকরম।',
    stitchingOrderBn: 'ফ্রন্ট ডার্ট/প্লিট ও সাইড পকেট → জিপার ফ্লাই ও J-স্টিচ → ব্যাক ডার্ট ও ২ ওয়েল্ট ব্যাক পকেট → বেল্ট (ওয়েস্টব্যান্ড) ও বেল্ট লুপ → ইনসিম ও আউটসিম → সিট জয়েন্ট → নিচের ব্লাইন্ড/ফোল্ড হেম।',
    trimsNeededBn: '৭"/৮" মেটাল বা নাইলন প্যান্ট জিপার (#4.5), ট্রাউজার হুক-অ্যান্ড-বার, ওয়েস্টব্যান্ড রোল-বকরম, পকেটিং কাপড় (৪০ সেমি) ও ৪-হোল বোতাম।',
  },
  {
    id: 't-panjabi',
    garmentBn: '৫. পাঞ্জাবি, ফতুয়া ও কাবলি (কালি ও পকেট)',
    garmentEn: 'Panjabi, Kurta & Kabli',
    fabricRequiredBn: '২.৫০ – ২.৭৫ মিটার (৪৪" পনা) | ৫৮" পনা হলে ২.০০ মিটার',
    cuttingFormulasBn: [
      'লম্বা = তৈরি মাপ (৪০"–৪৩") + ১.৫" সেলাই ও হেম',
      'বুক প্যানেল = ১/৪ বুক + ২.৫" লুজ (বডিতে সাইড কালি দিলে কোমরের নিচে ঘের বাড়ে)',
      'সামনের বুকের ফাড়া (Placket Opening) = ১১"–১৩" লম্বা ও ১.২৫" চওড়া; বেন কলার = গলার মাপ + ১"',
      'সাইড পকেট ওপেনিং = কোমরের ৫" নিচে ৬"–৬.৫" মুখ + পকেট ব্যাগ ১৪" লম্বা',
    ],
    allowancesAndInterliningBn: 'বেন কলার ও বুকের প্লাকেটে শক্ত ওভেন/বকরম ফিউজিং দিন যাতে ধোয়ার পরও খাড়া থাকে।',
    stitchingOrderBn: 'প্লাকেট (তাঁবিজ) ও শো-বোতাম পট্টি → শোল্ডার জয়েন্ট ও বেন কলার → বগলে হাতা ও কালি (যদি থাকে) → সাইড সিমে পকেট বসিয়ে নিচের চাক (Slit) ও হেম।',
    trimsNeededBn: 'কলার-প্লাকেট ফিউজিং, ৫টি পাঞ্জাবি/মেটাল স্ন্যাপ বোতাম ও ম্যাচিং স্পান সুতা।',
  },
  {
    id: 't-petticoat',
    garmentBn: '৬. ৬-কলি ও ৪-কলি পেটিকোট ও মেক্সি (নাইটি)',
    garmentEn: '6-Panel Petticoat & Ladies Maxi/Nightgown',
    fabricRequiredBn: 'পেটিকোট: ২.০০ মিটার (৩৬" পনা) | মেক্সি: ২.৫০–২.৭৫ মিটার',
    cuttingFormulasBn: [
      '৬-কলি পেটিকোট: প্রথমে কাপড়ের মাথা থেকে ২.৫"–৩" লম্বা নাড়ার ফিতা ও ৫" বেল্ট (১/২ কোমর + ১") কেটে আলাদা করুন',
      'প্রতি কলির উপরের চওড়া (কোমর) = কোমর ÷ ৮ + ০.৫" সেলাই (২টি ডাবল সাইড কলি = ২÷৮, ৪টি অর্ধেক কলি = ৪÷৮, মোট ৮ ভাগ!) + নিচে বাকি ঘের',
      'মেক্সি প্লেট/কুঁচি (Yoke Maxi): কাঁধ থেকে ৫"–৬" নিচে ইয়ক কেটে বাকি কাপড়ে কুঁচি দিয়ে জোড়া দেওয়া হয়।',
    ],
    allowancesAndInterliningBn: 'কলি কাটার সময় ১ সোজা পাশে ও ১ বাঁকা (উরেব) পাশের সাথে জোড়া দিন যাতে নিচে ঝুলে না পড়ে।',
    stitchingOrderBn: 'বড় সোজা পাশের সাথে বাঁকা কলি জোড়া → উপরের নাড়ার ফিতা ঘর + ৫" বেল্ট কুঁচি সহ জোড়া → নিচের ঝালর/হেম ফিনিশ।',
    trimsNeededBn: 'পেটিকোটে বকরম (নিচের পাড়ে) ও ১" চওড়া নাড়া ফিতা; মেক্সিতে পাইপিং, লেস ও ৩টি বাটন।',
  },
];

export const ACCESSORIES_CATALOG: AccessoryItem[] = [
  // 1. ELASTICS
  {
    id: 'acc-el-braided',
    category: 'Elastics',
    nameBn: 'ব্রেইডেড / সাধারণ সাদা ইলাস্টিক (Braided Elastic)',
    nameEn: 'Braided Flat Elastic (6 mm – 25 mm)',
    specAndSizes: 'প্রস্থ: ১/৪" (৬mm), ৩/৮" (১০mm), ১/২" (১২mm), ১" (২৫mm)',
    whereUsedBn: 'মাস্ক, স্কার্ট, পায়জামার টানেল বেল্ট, হাতা ও সালোয়ারের পায়ের মুহুরিতে।',
    qualityCheckBn: 'টান দিলে কিছুটা চিকন হয়ে যায় — তাই কাপড়ের টানেলের ভেতর ঢুকিয়ে সেলাই করতে হয়।',
  },
  {
    id: 'acc-el-knitted',
    category: 'Elastics',
    nameBn: 'নিটেড সফট ইলাস্টিক (Knitted Non-Roll Elastic)',
    nameEn: 'Knitted Non-Roll Elastic (12 mm – 40 mm)',
    specAndSizes: 'প্রস্থ: ১২mm, ২০mm, ২৫mm, ৩৮mm, ৪০mm (নরম স্পর্শ)',
    whereUsedBn: 'বাচ্চাদের প্যান্ট, জগার্স, বক্সার এবং সরাসরি চামড়ায় ছোঁয়া থাকে এমন বেল্টে।',
    qualityCheckBn: 'টানলেও চিকন হয় না ও ওয়াশের পর উল্টে পাকিয়ে (Roll) যায় না; পিনহোল হয় না।',
  },
  {
    id: 'acc-el-woven',
    category: 'Elastics',
    nameBn: 'ওভেন হেভি ইলাস্টিক (Heavy Woven Elastic)',
    nameEn: 'Heavy Duty Woven Elastic (25 mm – 50 mm)',
    specAndSizes: 'প্রস্থ: ১" (২৫mm), ১.৫" (৩৮mm), ২" (৫০mm)',
    whereUsedBn: 'ভারী জ্যাকেট, ডেনিম ইলাস্টিক বেল্ট, ট্র্যাকপ্যান্ট ও কার্গো ওয়েস্টব্যান্ডে।',
    qualityCheckBn: 'রাবার পাওয়ার খুব বেশি — স্ন্যাপ রিকভারি (খোলার পর আগের মাপে ফেরা) ৯৫% থাকতে হবে।',
  },
  {
    id: 'acc-el-buttonhole',
    category: 'Elastics',
    nameBn: 'বাটনহোল অ্যাডজাস্টেবল ইলাস্টিক (Buttonhole Elastic)',
    nameEn: 'Adjustable Buttonhole Waist Elastic (15–20 mm)',
    specAndSizes: 'প্রস্থ: ১৫mm – ২০mm (মাঝে সমান দূরত্বে কাচ-ঘর বোনা)',
    whereUsedBn: 'বাচ্চাদের ডেনিম জিন্স, চিনো প্যান্ট ও মেটারনিটি প্যান্টের ভেতরের কোমরে সাইজ ছোট-বড় করার জন্য।',
    qualityCheckBn: 'প্যান্টের ভেতরের বাটনের সাথে মিলিয়ে ইলাস্টিকের ঘর যেন ছিঁড়ে না যায়।',
  },
  {
    id: 'acc-el-jacquard',
    category: 'Elastics',
    nameBn: 'জ্যাকার্ড লোগো ইলাস্টিক (Jacquard Logo Waistband)',
    nameEn: 'Branded Jacquard Woven Waistband (30–45 mm)',
    specAndSizes: 'প্রস্থ: ৩০mm – ৪৫mm (কাস্টম ব্র্যান্ড নাম বোনা)',
    whereUsedBn: 'বক্সার, লেগিংস, স্পোর্টস ব্রা ও অ্যাথলেটিক শর্টসের বাইরে দৃশ্যমান কোমর ব্যান্ডে।',
    qualityCheckBn: 'ফ্ল্যাটলক মেশিনে টান দিয়ে সেলাই করলে যেন লেখার অক্ষর বেঁকে বা ফেটে না যায়।',
  },
  {
    id: 'acc-el-foe',
    category: 'Elastics',
    nameBn: 'ফোল্ড-ওভার ইলাস্টিক / লাইক্রা বাইন্ডিং (FOE)',
    nameEn: 'Fold-Over Elastic (FOE) 15–20 mm',
    specAndSizes: 'প্রস্থ: ১৫mm, ১৮mm, ২০mm (মাঝখানে ভাঁজের দাগ দেওয়া)',
    whereUsedBn: 'পাফার জ্যাকেটের হাতা/হেম এজিং, বেবি ডায়াপার কভার, স্পোর্টস ট্যাংক-টপ আর্মহোলে।',
    qualityCheckBn: 'ফোল্ডার দিয়ে মাঝ বরাবর ভাঁজ করে ২-নিডেল জিগজ্যাগ বা কভারস্টিচে বসাতে হবে।',
  },
  {
    id: 'acc-el-silicone',
    category: 'Elastics',
    nameBn: 'সিলিকন গ্রিপার ও শার্ট-লক ইলাস্টিক (Silicone Grip)',
    nameEn: 'Silicone Coated Anti-Slip Elastic & Shirt Gripper',
    specAndSizes: 'প্রস্থ: ১০mm – ২৫mm (ভেতরে সিলিকন ওয়েভ/ডট প্রিন্ট)',
    whereUsedBn: 'সাইক্লিং শর্টস, স্ট্র্যাপলেস ব্লাউজ/গাউন এবং ফরমাল প্যান্টের ভেতরের বেল্টে শার্ট ঢুকে থাকার জন্য।',
    qualityCheckBn: 'আয়রনের সরাসরি গরম সিলিকনে লাগলে গলে যায় — সিলিকন অংশে স্টিম দেবেন না।',
  },
  {
    id: 'acc-el-pico',
    category: 'Elastics',
    nameBn: 'পিকো / লেস ইলাস্টিক ও রাউন্ড কর্ড ইলাস্টিক',
    nameEn: 'Picot Edge Lingerie Elastic & Round Shock Cord',
    specAndSizes: 'পিকো: ৮–১২mm · রাউন্ড কর্ড: ২mm – ৪mm',
    whereUsedBn: 'লেডিস আন্ডারগার্মেন্ট, ফ্রক স্মোকিং (ববিন ইলাস্টিক), এবং উইন্টার জ্যাকেটের হুড/হেম টগল লকে।',
    qualityCheckBn: 'স্মোকিংয়ে নরমাল সুতার বদলে ইলাস্টিক সুতা ববিনে ভরে হালকা টেনশনে সেলাই করতে হয়।',
  },

  // 2. LABELS
  {
    id: 'acc-lbl-main',
    category: 'Labels',
    nameBn: 'মেইন / ব্র্যান্ড ওভেন লেবেল (Damask / Taffeta / Satin)',
    nameEn: 'Main Woven Label (Center Fold / End Fold / Straight)',
    specAndSizes: 'Damask (হাই-কোয়ালিটি সফট), Satin (চকচকে), Taffeta (সাশ্রয়ী)',
    whereUsedBn: 'কলার বা ঘাড়ের ভেতরের সেন্টার ব্যাকে (End Fold / Loop Fold)।',
    qualityCheckBn: 'কাটিং প্রান্ত যেন গরম সিজারে বা আল্ট্রাসনিক কাট (Ultrasonic Cut) হয় যাতে ঘাড়ে খসখসে না লাগে।',
  },
  {
    id: 'acc-lbl-care',
    category: 'Labels',
    nameBn: 'কেয়ার ও কম্পোজিশন লেবেল (Care & Wash Label)',
    nameEn: 'Printed Satin / Nylon Taffeta Care & Origin Label',
    specAndSizes: '২৫×৫০mm থেকে ৩৫×৮০mm · Made in Bangladesh + Wash Symbols + RN/CA নং',
    whereUsedBn: 'টপ পোশাকের বাম ভেতরের সাইড সিমে বটম হেম থেকে ১০ সেমি ওপরে; প্যান্টের ভেতরের বেল্টে।',
    qualityCheckBn: 'ওয়াশের পর কালি মুছে যাওয়া যাবে না (Wash Test Passed Ink)।',
  },
  {
    id: 'acc-lbl-size',
    category: 'Labels',
    nameBn: 'সাইজ ট্যাব ও ফ্ল্যাগ লেবেল (Size Tab & Side Flag)',
    nameEn: 'Size Tab (S–5XL / Age) & Exterior Seam Flag Label',
    specAndSizes: 'সাইজ ট্যাব: ১০×২০mm · সাইড ফ্ল্যাগ: ১২×২৫mm',
    whereUsedBn: 'মেইন লেবেলের নিচে বা ডানে সাইজ ট্যাব এবং শার্ট/ডেনিমের বাইরের সাইড সিম বা পকেটে ফ্ল্যাগ লেবেল।',
    qualityCheckBn: 'সাইজ ভুল হলে পুরো লট রিজেক্ট হয় (সর্বোচ্চ সতর্কতা: Size Mix-Up Check)।',
  },
  {
    id: 'acc-lbl-transfer',
    category: 'Labels',
    nameBn: 'ট্যাগলেস হিট-ট্রান্সফার প্রিন্ট লেবেল (Heat Transfer Label)',
    nameEn: 'Tagless Neck Heat-Transfer Print (Zero Stitch)',
    specAndSizes: 'প্রেস তাপ: ১৪৫°C–১৫৫°C · সময়: ১০–১২ সেকেন্ড (বেবি ও স্পোর্টস বাধ্যতামূলক)',
    whereUsedBn: 'টি-শার্ট, স্পোর্টস ড্রাই-ফিট এবং নবজাতক বাচ্চাদের রমপারের ভেতরের ঘাড়ে।',
    qualityCheckBn: 'হিট-প্রেস করার পর কাপড়ে টান দিলে যেন ফেটে না যায় বা সামনে প্রিন্টের ছাপ না ওঠে।',
  },
  {
    id: 'acc-lbl-patch',
    category: 'Labels',
    nameBn: 'লেদার / জ্যাক্রন ও রাবার PVC প্যাচ',
    nameEn: 'Genuine/PU Leather, Jacron & Rubber PVC Patch',
    specAndSizes: 'জিন্স ব্যাক বেল্ট প্যাচ: ৫০×৭৫mm · PVC আর্ম প্যাচ: ৩০–৫০mm',
    whereUsedBn: 'ডেনিম জিন্সের পেছনের ডান কোমরে এবং জ্যাকেট/হুডির হাতায় বা বুকে ব্র্যান্ড প্যাচ।',
    qualityCheckBn: '১০০°C/এনজাইম স্টোন ওয়াশে ডাইং রং বা ফাটল ধরে কিনা ল্যাব টেস্ট করে লাগাবেন।',
  },
  {
    id: 'acc-lbl-hangtag',
    category: 'Labels',
    nameBn: 'হ্যাংট্যাগ, জকট্যাগ, প্রাইস টিকিট ও RFID',
    nameEn: 'Paper Hangtag + Barcode/Price Sticker + RFID + Loop Pin',
    specAndSizes: '৩৫০–৬০০ GSM আর্টকার্ড · String Seal / Micro Tag Pin',
    whereUsedBn: 'ফিনিশিং টেবিলে পোশাকের বাম আমহোল, সাইজ লেবেল অথবা পকেটে ট্যাগ-গান বা স্ট্রিং দিয়ে বাঁধা হয়।',
    qualityCheckBn: 'বায়ারের দেশভেদে সঠিক দাম ও EAN/UPC বারকোড মিলিয়ে প্যাকিং করতে হবে।',
  },

  // 3. BUTTONS & SNAPS
  {
    id: 'acc-btn-sewing',
    category: 'Buttons & Snaps',
    nameBn: '২-হোল ও ৪-হোল বাটন (Chalk / Pearl / Horn / Resin)',
    nameEn: 'Sew-Through 2-Hole & 4-Hole Buttons (14L to 40L)',
    specAndSizes: '১৪L (৯mm শার্ট কলার), ১৮L (১১.৫mm শার্ট/পোলো), ২২L–২৪L (প্যান্ট), ৩২L–৪০L (কোট/ব্লেজার)',
    whereUsedBn: 'ফরমাল শার্ট, পোলো, ব্লাউজ, ব্লেজার, সোয়েটার এবং কেয়ার লেবেলে ১টি অতিরিক্ত (Spare) বোতাম।',
    qualityCheckBn: 'MB-1377 বাটন অ্যাটাচ মেশিনে ৪-হোলের সেলাই সমান্তরাল (||) বা ক্রস (X) বায়ারের স্পেক অনুযায়ী হতে হবে।',
  },
  {
    id: 'acc-btn-shank',
    category: 'Buttons & Snaps',
    nameBn: 'ডেনিম শ্যাংক / ট্যাক বাটন ও রিভেট (Shank & Rivets)',
    nameEn: '17mm Zinc Shank Tack Button & Copper Rivet + Burr',
    specAndSizes: 'জিন্স বাটন: ১৭mm (২৭L) · রিভেট: ৯mm – ১১mm (পিনসহ)',
    whereUsedBn: 'ডেনিম জিন্স, ডেনিম জ্যাকেট এবং ওভারঅলের কোমর ও পকেটের স্ট্রেস কোণায়।',
    qualityCheckBn: 'অবশ্যই ৯০N পুল-অফ টেস্ট ও নিকেল-ফ্রি ল্যাব পাস থাকতে হবে।',
  },
  {
    id: 'acc-btn-snap',
    category: 'Buttons & Snaps',
    nameBn: 'টিপ ও প্রং স্ন্যাপ বাটন (Prong Baby Snap & VT-2 Cap)',
    nameEn: 'YKK 9.5mm 5-Prong Baby Snap & 12–15mm Ring/Cap Snap',
    specAndSizes: 'বেবি প্রং স্ন্যাপ: ৯.৫mm · জ্যাকেট/টিউনিক VT-2: ১২.৫mm / ১৫mm',
    whereUsedBn: 'বেবি রমপারের ক্রচ ও শোল্ডার, পাঞ্জাবি, ওয়ার্কওয়্যার জ্যাকেট এবং জ্যাকেট স্টর্ম ফ্ল্যাপ।',
    qualityCheckBn: 'স্ন্যাপ মেশিনের ডাইস সেট মিলিয়ে লাগাতে হবে; কিডস পোশাকে ১৫–১৭ lbs পুল-টেস্ট বাধ্যতামূলক।',
  },
  {
    id: 'acc-btn-hook',
    category: 'Buttons & Snaps',
    nameBn: 'হুক-অ্যান্ড-বার, ব্লাউজ হুক ও আইলেট (Hook, Bar & Eyelet)',
    nameEn: 'Trouser Hook & Bar, Blouse Hook-Eye & Brass Eyelets',
    specAndSizes: 'প্যান্ট হুক-বার · ব্লাউজ হুক নং ১–৩ · হুডি আইলেট ৬mm–১২mm (+Washer)',
    whereUsedBn: 'ফরমাল প্যান্টের ওয়েস্টব্যান্ডে হুক-বার, ব্লাউজ ও ব্রা-তে হুক-আই এবং হুডির ড্রকর্ডে আইলেট।',
    qualityCheckBn: 'হুডিতে আইলেট মারার আগে ভেতরে ফিউজিং প্যাচ না দিলে ধোয়ার পর কাপড় ছিঁড়ে আইলেট খুলে যায়।',
  },
  {
    id: 'acc-btn-stopper',
    category: 'Buttons & Snaps',
    nameBn: 'কর্ড লক / স্টপার ও বেল্ট বাকল (Cord Lock & Buckle)',
    nameEn: 'Spring Cord Stopper / Toggle & D-Ring / Buckle',
    specAndSizes: 'সিঙ্গেল ও ডাবল হোল প্লাস্টিক স্টপার · ২৫mm–৩৮mm নাইলন বাকল',
    whereUsedBn: 'উইন্টার জ্যাকেটের বটম/হুড, ট্র্যাকস্যুট, শর্টস এবং ব্যাগ/বয়েলারস্যুট বেল্টে।',
    qualityCheckBn: 'ভেতরের স্টিল স্প্রিং মরিচা-নিরোধক (Stainless) ও কিডস পোশাকে সম্পূর্ণ নিষিদ্ধ (Choking Hazard)।',
  },

  // 4. ZIPPERS
  {
    id: 'acc-zip-coil',
    category: 'Zippers',
    nameBn: 'নাইলন কয়েল জিপার (Nylon Coil Zipper #3 / #5)',
    nameEn: 'CFC Nylon Coil Zipper (#3 Dress/Pocket, #5 Jacket)',
    specAndSizes: 'নম্বর #3 (৪mm দাঁত) ও #5 (৬mm দাঁত) · ফ্লেক্সিবল ও হালকা',
    whereUsedBn: 'ট্রাউজার পকেট, ব্যাগ, স্কার্ট, পায়জামা পকেট, হালকা স্পোর্টস জ্যাকেট ও কুশন কভারে।',
    qualityCheckBn: 'ফ্ল্যাট ও নরম — বাঁকা কার্ভে সহজে সেলাই করা যায়।',
  },
  {
    id: 'acc-zip-metal',
    category: 'Zippers',
    nameBn: 'মেটাল ও ব্রাস/অ্যান্টিক জিপার (YKK Metal / Brass #4.5–#8)',
    nameEn: 'YKK Brass / Antique Metal Zipper (#4.5, #5, #8)',
    specAndSizes: '#4.5 YGS (প্যান্ট ফ্লাই) · #5 ও #8 (হেভি জ্যাকেট ও ব্যাগ)',
    whereUsedBn: 'ডেনিম জিন্স ফ্লাই, বোম্বার জ্যাকেট, লেদার জ্যাকেট ও কার্গো প্যান্টে।',
    qualityCheckBn: 'জিন্স ওয়াশের পর জিপারের দাঁত ধারালো হলো কিনা এবং Auto-Lock স্লাইডার নিজে নিজে নেমে যায় কিনা দেখুন।',
  },
  {
    id: 'acc-zip-vislon',
    category: 'Zippers',
    nameBn: 'ভিসলন / মোল্ডেড প্লাস্টিক জিপার (Vislon Open-End / 2-Way)',
    nameEn: 'Delrin / Vislon Plastic Tooth Zipper (#5 / #8)',
    specAndSizes: 'Open-End (পুরো আলাদা হয়) এবং Two-Way (ওপর-নিচ দুই দিক থেকেই খোলে)',
    whereUsedBn: 'উইন্টার পাফার জ্যাকেট, ফ্লিস ফুল-জিপ হুডি, রেইনকোট ও লং পার্কা কোটে।',
    qualityCheckBn: 'প্লাস্টিক দাঁত রঙ-মেলানো থাকে (DTM); দুই পাশের প্যানেল জয়েন্ট সমান্তরাল মিলতে হবে।',
  },
  {
    id: 'acc-zip-invisible',
    category: 'Zippers',
    nameBn: 'ইনভিজিবল / কনসিলড জিপার (Invisible Zipper)',
    nameEn: 'Concealed Invisible Skirt & Blouse Zipper (#3)',
    specAndSizes: 'সাইজ: ৮", ১২", ১৬", ১৮", ২২" লম্বা (অদৃশ্য দাঁত)',
    whereUsedBn: 'মেয়েদের ফিট ব্লাউজ, কামিজের ব্যাক/সাইড, গাউন, ওয়েস্টার্ন ড্রেস ও স্কার্টে।',
    qualityCheckBn: 'সেলাইয়ের জন্য অবশ্যই ইনভিজিবল জিপার ফুট (S518N) ব্যবহার করতে হবে যাতে বাইরে দাঁত না দেখা যায়।',
  },

  // 5. INTERLINING & PADDING
  {
    id: 'acc-int-paper',
    category: 'Interlining & Padding',
    nameBn: 'পেপার / নন-ওভেন ফিউজিং (Non-Woven Interlining)',
    nameEn: 'Non-Woven Fusible Interlining (25 – 60 GSM)',
    specAndSizes: 'ওজন: ২৫ GSM (হালকা), ৪০ GSM (মিডিয়াম), ৬০ GSM (শক্ত)',
    whereUsedBn: 'হুডি আইলেট ব্যাকিং, এমব্রয়ডারি ব্যাকিং (Tear-away/Cut-away), এবং ক্যাজুয়াল প্লাকেটে।',
    qualityCheckBn: 'হালকা চাপ ও তাপে বসে তবে খুব শক্ত টানলে ছিঁড়ে যেতে পারে।',
  },
  {
    id: 'acc-int-woven',
    category: 'Interlining & Padding',
    nameBn: 'ওভেন শার্ট ও কলার ফিউজিং (Woven Cotton Fusible)',
    nameEn: '100% Cotton / T/C Woven Fusible (Top Collar & Cuff)',
    specAndSizes: 'হার্ড (Top Collar), মিডিয়াম (Collar Band & Cuff), সফট (Placket)',
    whereUsedBn: 'ফরমাল শার্টের কলার, ব্যান্ড, কাফ, পোলো প্লাকেট ও ব্লেজার ফিউজিংয়ে।',
    qualityCheckBn: 'ফিউজিং মেশিনে ১৪৫°C–১৫৫°C তাপ ও ২.৫–৩ বার চাপে ১২–১৫ সেকেন্ড না দিলে ওয়াশে বাবল/ফোসকা (Bubbling) পড়ে।',
  },
  {
    id: 'acc-int-buckram',
    category: 'Interlining & Padding',
    nameBn: 'সালোয়ার কামিজ ও ব্লাউজ বকরম / পেপার ক্যানভাস (Buckram)',
    nameEn: 'Stiff / Paste Buckram Canvas (Kameez Neck & Bottom)',
    specAndSizes: 'রোল: ১৬", ৩৬" · ফিউজেবল ও নন-ফিউজেবল (পানি-প্রুফ টাইপ)',
    whereUsedBn: 'কামিজের গলার ডিজাইন, সালোয়ারের নিচের পাঞ্চ (Muhuri) ও পেটিকোটের পাড়ে।',
    qualityCheckBn: 'ওয়াশের পর নরম হয়ে গলে যায় না এমন ওয়াশ-রেজিস্ট্যান্ট বকরম নির্বাচন করুন।',
  },
  {
    id: 'acc-int-pad',
    category: 'Interlining & Padding',
    nameBn: 'শোল্ডার প্যাড, চেস্ট ক্যানভাস ও জ্যাকেট প্যাডিং',
    nameEn: 'Molded Shoulder Pad, Sleeve-Head Wadding & Poly Fill',
    specAndSizes: 'শোল্ডার প্যাড (৬mm–১৫mm) · প্যাডিং (৮০–২৪০ GSM মাইক্রো/পলি ফাইবার)',
    whereUsedBn: 'ফরমাল ব্লেজার, কোট, লেডিস টপ ও উইন্টার জ্যাকেটের ইনসুলেশনে।',
    qualityCheckBn: 'ডাউন-জ্যাকেটে ২ লেয়ার ডাউন-প্রুফ লাইনিং ব্যাগ না দিলে প্যাডিং সেলাইয়ের ছিদ্র দিয়ে বেরিয়ে যায়।',
  },

  // 6. THREADS & TAPES
  {
    id: 'acc-th-corespun',
    category: 'Threads & Tapes',
    nameBn: 'কোর-স্পান ও স্পান পলিয়েস্টার সুতা (TKT 30 – 120)',
    nameEn: 'Core-Spun & Spun Poly Thread (Coats / Amann / A&E)',
    specAndSizes: 'TKT 120 / 50/2 (সাধারণ ও নিট), TKT 80 / 40/2 (ভারী/হুডি), TKT 30 / 20/2 (ডেনিম)',
    whereUsedBn: 'সব ধরনের প্লেইন, ওভারলক, চেইনস্টিচ ও ডেনিম টপস্টিচ সেলাইয়ে।',
    qualityCheckBn: 'সুতায় গাঁট বা লোম বেশি থাকলে নিডেল ব্রেকেজ ও সেলাই স্কিপ হয়; পেরি-টেক শেড কার্ড মিলিয়ে DTM ব্যবহার করুন।',
  },
  {
    id: 'acc-th-woolly',
    category: 'Threads & Tapes',
    nameBn: 'টেক্সচার্ড উলি নাইলন সুতা (Woolly Looper Thread)',
    nameEn: 'Texturized Woolly Nylon 150D/1 & 150D/2',
    specAndSizes: 'নরম, প্রসারণশীল, ফ্ল্যাটলক ও ওভারলক লুপারের জন্য আদর্শ',
    whereUsedBn: 'টি-শার্ট, লেগিংস, সাঁতারের পোশাক, বেবিওয়্যার ও স্পোর্টসওয়্যারের ফ্ল্যাটলক-ওভারলক লুপারে।',
    qualityCheckBn: 'লুপার টেনশন আলগা করে দিলে সেলাই টানলে ফাটে না এবং চামড়ায় খসখসে লাগে না।',
  },
  {
    id: 'acc-th-tapes',
    category: 'Threads & Tapes',
    nameBn: 'মবিলন টেপ, টুইল টেপ, গর্সগ্রেইন ও সাটিন রিবন',
    nameEn: 'Clear Mobilon Tape (4–6mm), Herringbone Twill & Ribbon',
    specAndSizes: 'মবিলন (৪–৬mm স্বচ্ছ রাবার), টুইল টেপ (১০–১২mm), সাটিন রিবন (৬–২৫mm)',
    whereUsedBn: 'নিট টি-শার্ট/সোয়েটারের শোল্ডারে মবিলন; ব্যাক-নেকে টুইল টেপ; পাজামা ও হ্যাঙ্গার লুপে সাটিন রিবন।',
    qualityCheckBn: 'মবিলন টেপ খুব বেশি টেনে বসালে কাঁধ ছোট ও ঢেউ খেলানো হয়ে যায় — ১:১ রিল্যাক্সে সেলাই করুন।',
  },
  {
    id: 'acc-th-velcro',
    category: 'Threads & Tapes',
    nameBn: 'ভেলক্রো (Hook & Loop), বায়াস পাইপিং ও ব্রা-অ্যাডজাস্টার',
    nameEn: 'Hook & Loop Velcro (16–50mm), Piping & Straps',
    specAndSizes: 'ভেলক্রো: ১৬, ২০, ২৫, ৩৮, ৫০mm · বায়াস টেপ: ১০–২০mm · রিং/স্লাইডার: ৮–১৮mm',
    whereUsedBn: 'কার্গো প্যান্ট পকেট, ওয়ার্কওয়্যার কাফ, পাজামা পাইপিং ও লেডিস স্ট্র্যাপ অ্যাডজাস্টারে।',
    qualityCheckBn: 'কিডস পোশাকে বাচ্চা হাত কাটতে পারে এমন শক্ত ভেলক্রো কোণার বদলে গোলাকার (Rounded Corner) ভেলক্রো কাটুন।',
  },

  // 7. PACKAGING
  {
    id: 'acc-pkg-poly',
    category: 'Packaging',
    nameBn: 'পলিব্যাগ (LDPE / PP / BOPP) ও শ্বাসরোধ সতর্কতা',
    nameEn: 'Individual & Blister Polybag with Suffocation Warning',
    specAndSizes: 'বেধ: ৩৫–৫০ মাইক্রন · বাতাস বের হওয়ার এয়ার-হোল পাঞ্চ ও বায়ার সতর্কতা প্রিন্ট',
    whereUsedBn: 'প্রতিটি ফিনিশড গার্মেন্টস ভাঁজ করে আয়রন শেষে ডেলিভারি প্যাকিংয়ে।',
    qualityCheckBn: 'আমেরিকা/ইউরোপের শিশুদের পোশাকে পলিবাগে বহুভাষী Suffocation Warning বাধ্যতামূলক।',
  },
  {
    id: 'acc-pkg-silica',
    category: 'Packaging',
    nameBn: 'সিলিকা জেল (Silica Gel) ও ব্যাকবোর্ড/টিস্যু পেপার',
    nameEn: 'Silica Gel Desiccant Pouch (1g–5g), Tissue & Backboard',
    specAndSizes: '১ গ্রাম বা ২ গ্রাম নন-ডিএমএফ (DMF-Free) সিলিকা · Acid-Free টিস্যু পেপার',
    whereUsedBn: 'সমুদ্রপথে রপ্তানির সময় আর্দ্রতা ও ফাঙ্গাস (Mold) আটকাতে জ্যাকেট, ডেনিম ও শার্ট কার্টনে।',
    qualityCheckBn: 'খাদ্য/DMF নিষিদ্ধ কেমিক্যালমুক্ত সিলিকা জেল ব্যবহার করতে হয়।',
  },
  {
    id: 'acc-pkg-clips',
    category: 'Packaging',
    nameBn: 'শার্ট কলার বাটারফ্লাই, কলার-ইনসার্ট ও ফোল্ডিং ক্লিপ',
    nameEn: 'Collar Stand/Butterfly, Cardboard Back & Plastic Clips',
    specAndSizes: 'অ্যালিগেটর প্লাস্টিক ক্লিপ (U-Clip / K-Clip — মেটাল ক্লিপ এখন অনেক বায়ারে নিষিদ্ধ)',
    whereUsedBn: 'ফরমাল শার্ট ও পোলোর কলার সোজা রেখে বক্স/পলি প্যাকিং করার সময়।',
    qualityCheckBn: 'অনেক বায়ার মেটাল ডিটেক্টরের জন্য ব্রাশ/অ্যালুমিনিয়াম ক্লিপ বাদ দিয়ে ১০০% প্লাস্টিক ক্লিপ চায়।',
  },

  // 8. TAILOR TOOLS
  {
    id: 'acc-tl-rulers',
    category: 'Tailor Tools',
    nameBn: 'এল-স্কেয়ার, আমহোল ফ্রেঞ্চ কার্ভ ও লেগ শেপার',
    nameEn: 'Tailor L-Square, French Curve & Hip/Leg Shaper',
    specAndSizes: '২৪" কাঠ/অ্যাক্রিলিক L-Square · ফ্রেঞ্চ কার্ভ স্কেল · ৩৬" কার্ভ লেগ শেপার',
    whereUsedBn: 'মাস্টার কাটিং টেবিলে কাপড় সোজা করতে, গলা-বগল ও প্যান্টের পায়ের কার্ভ ড্রাফট করতে।',
    qualityCheckBn: 'হাতে দাগ টানার চেয়ে শেপার ব্যবহার করলে বগল ও হিপের ফিট অনেক সুন্দর ও পেশাদার হয়।',
  },
  {
    id: 'acc-tl-tape',
    category: 'Tailor Tools',
    nameBn: 'ইঞ্চি ও সেন্টিমিটার ফিতা (60" / 150 cm Tape)',
    nameEn: 'Dual-Scale Non-Stretch Fiberglass Measuring Tape',
    specAndSizes: 'দৈর্ঘ্য: ৬০ ইঞ্চি / ১৫০ সেমি (সামনে Inch, পেছনে cm/mm)',
    whereUsedBn: 'বডি মেজারমেন্ট, ডামি ফিটিং, প্যাটার্ন ড্রাফটিং ও কোয়ালিটি (QC) অডিট টেবিলে।',
    qualityCheckBn: 'প্রতি সপ্তাহে স্টিলের স্কেলের সাথে ফিতা মিলিয়ে ক্যালিব্রেশন চেক করবেন (পুরোনো ফিতা লম্বা হয়ে গেলে মাপ ভুল হয়!)।',
  },
  {
    id: 'acc-tl-chalk',
    category: 'Tailor Tools',
    nameBn: 'টেইলর চক, ট্রেসিং হুইল, থিম্বল ও সুতা কাটার',
    nameEn: 'Wax/Clay Tailor Chalk, Tracing Wheel, Thimble & Clipper',
    specAndSizes: 'ভ্যানিশিং চক (তাপে উড়ে যায়) · ক্লে চক · পিন কুশন ও স্টিল থিম্বল',
    whereUsedBn: 'দাগ দেওয়া, ডার্ট/পকেট ট্রান্সফার করা, হাতে হেম সেলাইয়ে আঙুল বাঁচানো ও সুতা ছাঁটায়।',
    qualityCheckBn: 'সাদা বা হালকা কাপড়ে ওয়্যাক্স (মোম) চক দেবেন না — আয়রন করলে তেলের স্থায়ী দাগ লেগে যায়; ক্লে বা ইরেজেবল পেন ব্যবহার করুন।',
  },
  {
    id: 'acc-tl-iron',
    category: 'Tailor Tools',
    nameBn: 'স্টিম আয়রন, টেফলন শু ও টেইলর হ্যাম (Pressing Ham)',
    nameEn: 'Industrial Gravity Steam Iron, Teflon Shoe & Tailor Ham',
    specAndSizes: 'টেফলন নন-স্টিক শু · বাঁকা স্টিম-হ্যাম ও স্লিভ বোর্ড',
    whereUsedBn: 'কলার-কাফ ভাঙা, ব্লাউজের গোলাকার ডার্ট এবং ব্লেজারের কাঁধ বাঁকা করে আয়রন প্রেস দিতে।',
    qualityCheckBn: 'পলিয়েস্টার/নাইলন/ডার্ক কাপড়ে স্টিম শু ছাড়া সরাসরি গরম আয়রন ধরলে কাপড় চকচকে (Shine Mark) বা পুড়ে যায়।',
  },
];

export const BUTTON_LIGNE_CHART: ButtonLigneRow[] = [
  { ligne: '14L', mm: '9.0 mm', inch: '11/32"', commonUseBn: 'শার্টের কলার পয়েন্ট বাটন ও বেবি শার্ট' },
  { ligne: '16L', mm: '10.0 mm', inch: '13/32"', commonUseBn: 'লেডিস ব্লাউজ ও ফাইন ড্রেস শার্ট প্লাকেট' },
  { ligne: '18L', mm: '11.5 mm', inch: '7/16"', commonUseBn: 'ফরমাল শার্ট ও পোলো শার্টের সবচেয়ে কমন বাটন' },
  { ligne: '20L', mm: '12.5 mm', inch: '1/2"', commonUseBn: 'ক্যাজুয়াল শার্ট, ফতুয়া ও কিডস পোলো' },
  { ligne: '22L / 24L', mm: '14–15 mm', inch: '9/16"–5/8"', commonUseBn: 'প্যান্টের ওয়েস্টব্যান্ড ও কার্ডিগান সোয়েটার' },
  { ligne: '28L', mm: '18.0 mm', inch: '11/16"', commonUseBn: 'ব্লেজারের হাতার বাটন (Sleeve Cuff) ও পাঞ্জাবি' },
  { ligne: '32L / 36L', mm: '20–23 mm', inch: '3/4"–7/8"', commonUseBn: 'ব্লেজার ফ্রন্ট বাটন, স্কার্ট ও ড্রেস' },
  { ligne: '40L / 44L', mm: '25–28 mm', inch: '1"–1 1/8"', commonUseBn: 'উইন্টার ওভারকোট, হুডেড পার্কা ও ডফেল কোট' },
];
