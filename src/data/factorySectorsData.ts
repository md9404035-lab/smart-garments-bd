export type SectorGroupId =
  | 'all'
  | 'textile_yarn'
  | 'garment_prod'
  | 'utility_export'
  | 'safety_welfare';

export interface FactorySectorItem {
  id: string;
  stepNo: string;
  stepNum: number;
  group: Exclude<SectorGroupId, 'all'>;
  iconKey:
    | 'merchandising'
    | 'spinning'
    | 'yarn'
    | 'yarn_dyeing'
    | 'knitting'
    | 'dyeing'
    | 'fabric_lab'
    | 'trims_store'
    | 'cad_sample'
    | 'ie_planning'
    | 'cutting'
    | 'print_emb'
    | 'sewing'
    | 'washing'
    | 'finishing'
    | 'qc_audit'
    | 'maintenance'
    | 'it_system'
    | 'commercial_ship'
    | 'hr_admin'
    | 'medical'
    | 'child_care'
    | 'fire_fighter'
    | 'security'
    | 'canteen_water';
  accentClass: string;
  iconBgClass: string;
  badgeTextClass: string;
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  subtitleEn: string;
  startFromBn: string;
  outputToBn: string;
  whatHappensBn: string;
  whatHappensEn: string;
  howItWorksStepsBn: string[];
  howToDoRightBn: string[];
  machinesAndToolsBn: string[];
  keyRolesBn: string[];
  medicalAndSafetyBn: string;
  mistakesAndFixBn: string;
}

export const FACTORY_SECTOR_GROUPS: {
  id: SectorGroupId;
  bn: string;
  en: string;
}[] = [
  { id: 'all', bn: 'সব সেক্টর (২৫)', en: 'All Sectors (25)' },
  {
    id: 'textile_yarn',
    bn: '১. অর্ডার, স্পিনিং ও ডাইং (০১–০৭)',
    en: '1. Order, Spinning & Dyeing (01–07)',
  },
  {
    id: 'garment_prod',
    bn: '২. ট্রিমস, কাটিং, স্যুইং ও QC (০৮–১৬)',
    en: '2. Trims, Cut, Sew & QC (08–16)',
  },
  {
    id: 'utility_export',
    bn: '৩. মেইনটেন্যান্স, IT ও শিপমেন্ট (১৭–১৯)',
    en: '3. Maintenance, IT & Export (17–19)',
  },
  {
    id: 'safety_welfare',
    bn: '৪. HR, চিকিৎসা, চাইল্ড কেয়ার, ফায়ার ও সিকিউরিটি (২০–২৫)',
    en: '4. HR, Medical, Childcare, Fire & Security (20–25)',
  },
];

export const FACTORY_SECTORS_DATA: FactorySectorItem[] = [
  {
    id: 'merchandising',
    stepNo: '০১',
    stepNum: 1,
    group: 'textile_yarn',
    iconKey: 'merchandising',
    accentClass: 'from-indigo-600 to-blue-700',
    iconBgClass: 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300',
    badgeTextClass: 'text-indigo-700 dark:text-indigo-400',
    titleBn: 'মার্চেন্ডাইজিং, বায়ার অর্ডার ও কস্টিং',
    titleEn: 'Merchandising, Buyer Order & Costing',
    subtitleBn: 'বায়ার টেক প্যাক, ফেব্রিক বুকিং, কস্টিং, BOM ও T&A প্ল্যান',
    subtitleEn: 'Buyer Tech Pack, FOB Costing, BOM, L/C & T&A Calendar',
    startFromBn: 'বায়ার ইনকোয়ারি + টেক প্যাক (Tech Pack / Size Spec)',
    outputToBn: 'কনফার্ম অর্ডার (PO) + কাপড়/সুতা-ট্রিমস বুকিং + T&A শিডিউল',
    whatHappensBn:
      'একটি গার্মেন্টস তৈরির প্রথম ব্যবসায়িক ধাপ শুরু হয় মার্চেন্ডাইজিং বিভাগ থেকে। বিদেশি বায়ার (H&M, Zara, Walmart, C&A, Uniqlo) পোশাকের ডিজাইন ও টেক প্যাক পাঠালে মার্চেন্ডাইজার প্রতি পিসে কত গ্রাম/গজ কাপড় লাগবে, ট্রিমস, প্রিন্ট/ওয়াশ ও সেলাই মজুরি (CM) মিলিয়ে FOB দাম হিসাব করে অর্ডার চূড়ান্ত করেন। এরপর ব্যাক-টু-ব্যাক L/C খুলে সুতা-কাপড় ও ট্রিমস বুকিং দেওয়া হয়।',
    whatHappensEn:
      'Garment orders start here: reviewing Tech Packs, calculating consumption & FOB costing, negotiating with buyers, booking yarn/fabric/trims via L/C, and tracking the T&A schedule.',
    howItWorksStepsBn: [
      '১. টেক প্যাক ও স্যাম্পল স্টাডি: বায়ারের পোশাকের ডিজাইন, GSM, ইয়ার্ন কাউন্ট, প্যান্টোন রঙ ও মেজারমেন্ট চার্ট ভালোভাবে বোঝা।',
      '২. কস্টিং (FOB Costing Sheet): কাপড়ের দাম + ট্রিমস + ওয়াশ/প্রিন্ট + সেলাই CM + কমার্শিয়াল খরচ যোগ করে সঠিক মূল্য নির্ধারণ।',
      '৩. BOM ও বুকিং: অর্ডার কনফার্ম হলে Back-to-Back L/C খুলে স্পিনিং, ডাইং ও এক্সেসরিজ সাপ্লায়ারকে বুকিং দেওয়া।',
      '৪. T&A ফলোআপ: ল্যাব-ডিপ, প্রোটো, ফিট, সাইজ-সেট, PP মিটিং ও শিপমেন্ট তারিখ সময়মতো রক্ষা করা।',
      '৫. প্রোডাকশন হ্যান্ডওভার: গোল্ড-সিল PP স্যাম্পল ও বায়ার কমেন্টস ফাইল আকারে কাটিং-স্যুইং-QC ফ্লোরে বুঝিয়ে দেওয়া।',
    ],
    howToDoRightBn: [
      'কাপড় ও ট্রিমস বুকিংয়ের সময় সবসময় ৩–৫% ওয়েস্টেজ অ্যালাউন্স রাখুন—না হলে শিপমেন্টের সময় শর্ট পড়বে।',
      'বায়ারের মেইল পরিবর্তন সাথে সাথে লিখিত আকারে PP ফাইলে আপডেট করে ফ্লোর ও স্যাম্পল রুমকে জানান।',
    ],
    machinesAndToolsBn: [
      'ERP / Garments Merchandising Software & Excel Costing Template',
      'Pantone Color Book (TPX / TCX) ও Light Box',
      'GSM Cutter, Digital Scale & Sample File Archive',
    ],
    keyRolesBn: [
      'GM / DMM (ডিভিশনাল মার্চেন্ডাইজিং ম্যানেজার)',
      'সিনিয়র ও জুনিয়র মার্চেন্ডাইজার (ডেভেলপমেন্ট ও প্রোডাকশন)',
      'কমার্শিয়াল ও সাপ্লাই-চেইন কো-অর্ডিনেটর',
    ],
    medicalAndSafetyBn:
      'অফিস সেক্টরে দীর্ঘ স্ক্রিনের কাজের জন্য অ্যান্টি-গ্লেয়ার লাইট ও সঠিক বসার চেয়ার; পাশাপাশি প্রতিটি অর্ডারের বায়ার অডিটে ফ্যাক্টরির মেডিকেল, ফায়ার ও HR কমপ্লায়েন্স নথি সমন্বয় করা হয়।',
    mistakesAndFixBn:
      'কস্টিংয়ে কাপড়ের ডায়া বা শ্রিঙ্কেজ কম ধরলে কিংবা ট্রিমস দেরিতে বুকিং দিলে অর্ডারে বড় লোকসান বা এয়ার-শিপমেন্টের ক্ষতি হয়।',
  },
  {
    id: 'spinning',
    stepNo: '০২',
    stepNum: 2,
    group: 'textile_yarn',
    iconKey: 'spinning',
    accentClass: 'from-amber-500 to-orange-600',
    iconBgClass: 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300',
    badgeTextClass: 'text-amber-700 dark:text-amber-400',
    titleBn: 'স্পিনিং মিল (কাঁচা তুলা থেকে সুতা)',
    titleEn: 'Spinning Mill (Fiber to Yarn)',
    subtitleBn: 'তুলা পরিষ্কার, ব্লো-রুম, কার্ডিং, কম্বিং, সিমপ্লেক্স ও রিং সুতা কাটা',
    subtitleEn: 'Blow room, carding, combing, drawing, simplex & ring/rotor spinning',
    startFromBn: 'কাঁচা তুলার বেল (Cotton Bale) / ভিসকস / পলিয়েস্টার ফাইবার',
    outputToBn: 'রিং কপ / রোটর ববিন ➔ ইয়ার্ন ওয়াইন্ডিং ও ল্যাব',
    whatHappensBn:
      'পোশাক তৈরির আসল কাঁচামাল অর্থাৎ সুতা তৈরি হয় স্পিনিং মিলে। আমেরিকা, ভারত বা আফ্রিকা থেকে আসা তুলার গাঁইট (Bale) খুলে ব্লো-রুম ও কার্ডিং মেশিনে বীজ-ধুলো পরিষ্কার করা হয়, আঁশ সোজা করে "স্লাইভার" বানানো হয়, Combed সুতার জন্য খাটো আঁশ বাদ দিয়ে সিমপ্লেক্স ও রিং ফ্রেমে উচ্চ গতিতে পাক (Twist) দিয়ে ২০s, ২৪s, ২৬s, ৩০s, ৪০s কাউন্টের সুতা কাটা হয়।',
    whatHappensEn:
      'Raw cotton bales are opened, cleaned in the blow room, carded into sliver, combed for smoothness, drafted on simplex, and spun into yarn.',
    howItWorksStepsBn: [
      '১. বেল মিক্সিং (Laydown): ভিন্ন দেশের ৩০–৫০টি তুলার বেল মিশিয়ে সমান দৈর্ঘ্য ও রঙের মিক্সিং বেড তৈরি করা।',
      '২. ব্লো রুম (Blow Room): বাতাসের চাপে তুলার বীজ, পাতা ও ময়লা আলাদা করা।',
      '৩. কার্ডিং ও ড্রইং: তুলার আঁশ চিরুনি দিয়ে সোজা করে মোটা দড়ির মতো কার্ডেড স্লাইভার বানানো।',
      '৪. কম্বিং ও সিমপ্লেক্স: Combed সুতার জন্য খাটো আঁশ (Noil ১৫–১৮%) ফেলে দিয়ে রোভিং ববিনে তোলা।',
      '৫. রিং / ওপেন-এন্ড স্পিনিং: ২০,০০০ RPM গতিতে পাক (TPI) দিয়ে নির্দিষ্ট কাউন্টের শক্ত সুতা তৈরি।',
    ],
    howToDoRightBn: [
      'ফ্লোরের আর্দ্রতা (RH ৫৫–৬০%) বজায় রাখুন যেন সুতা শুকিয়ে ভঙ্গুর না হয় বা বেশি উড়ন্ত আঁশ না ছড়ায়।',
      'কার্ডিং ওয়্যার ও কম্বার নিয়মিত পরিষ্কার করলে সুতার স্লাব ও অসম পুরুত্ব কমে।',
    ],
    machinesAndToolsBn: [
      'Blow Room Line & Auto Bale Plucker (Trützschler / Rieter)',
      'Carding Machine, Draw Frame & Comber',
      'Simplex (Speed Frame), Ring Frame & Open-End Rotor Machine',
    ],
    keyRolesBn: [
      'স্পিনিং GM ও টেক্সটাইল ইঞ্জিনিয়ার',
      'ব্লো-রুম, কার্ডিং ও সিমপ্লেক্স শিফট ইনচার্জ',
      'রিং ফ্রেম অপারেটর, ডফার ও সুইপার',
    ],
    medicalAndSafetyBn:
      'তুলার সূক্ষ্ম আঁশ (Cotton Dust) থেকে শ্বাসকষ্ট ও বাইসিনোসিস রোগ হতে পারে—তাই N95/ডাস্ট মাস্ক, ইয়ার প্লাগ ও ওভারহেড সাকশন বাধ্যতামূলক; ফ্লোর মেডিকেল রুমে নেবুলাইজার, অক্সিজেন ও আই-ওয়াশ স্টেশন থাকে।',
    mistakesAndFixBn:
      'তুলার মিক্সিং লট হঠাৎ বদলে গেলে ডাইংয়ের পর কাপড়ে আড়াআড়ি দাগ (Barre Defect) পড়ে যায়।',
  },
  {
    id: 'yarn_mill',
    stepNo: '০৩',
    stepNum: 3,
    group: 'textile_yarn',
    iconKey: 'yarn',
    accentClass: 'from-orange-500 to-rose-500',
    iconBgClass: 'bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300',
    badgeTextClass: 'text-orange-700 dark:text-orange-400',
    titleBn: 'ইয়ার্ন মিল, ওয়াইন্ডিং, TFO ও ইয়ার্ন ল্যাব',
    titleEn: 'Yarn Mill, Auto-Winding, TFO & Lab',
    subtitleBn: 'ছোট ববিন থেকে বড় কোন, মোম দেওয়া, সেলাই সুতা ও শক্তি পরীক্ষা',
    subtitleEn: 'Auto-coning, air splicing, waxing, TFO sewing thread & Uster QC',
    startFromBn: 'স্পিনিং রিং ফ্রেমের ছোট কপ/ববিন',
    outputToBn: 'প্যাকড ইয়ার্ন কোন (১.৫–২ কেজি) ➔ ইয়ার্ন ডাইং / নিটিং / স্যুইং থ্রেড',
    whatHappensBn:
      'স্পিনিং থেকে আসা ছোট কপ-এর সুতা অটো-কোনার মেশিনে বড় কাগজের কোনে জড়ানো হয়, সেন্সরে চিকন/মোটা দোষ কেটে বাতাসে জোড়া (Air Splicing) দেওয়া হয় ও নিটিংয়ে সহজে চলার জন্য প্যারাফিন মোম (Wax) লাগানো হয়। পাশাপাশি TFO মেশিনে সেলাইয়ের থ্রেড তৈরি ও ল্যাবে কাউন্ট-শক্তি টেস্ট করা হয়।',
    whatHappensEn:
      'Cops are wound onto large cones with electronic yarn clearers, air splicing, waxing, TFO twisting, and Uster/CSP QC testing.',
    howItWorksStepsBn: [
      '১. অপটিক্যাল ক্লিয়ারিং: Uster সেন্সর দিয়ে নেপস, চিকন ও মোটা অংশ কেটে ফেলা।',
      '২. এয়ার স্প্লাইসিং: গিঁট ছাড়াই বাতাসে নিখুঁত জোড়া দেওয়া যাতে নিটিংয়ে নিডেল না ভাঙে।',
      '৩. ওয়াক্সিং ও কন্ডিশনিং: কোনে মোম লাগানো এবং স্টিম চেম্বারে সুতার আর্দ্রতা স্থির করা।',
      '৪. TFO ও ল্যাব টেস্ট: Wrap Reel দিয়ে কাউন্ট (Ne), Uster Evenness ও CSP শক্তি পাস সার্টিফিকেট দেওয়া।',
    ],
    howToDoRightBn: [
      'এক লটের কোন অন্য লটের সাথে কখনোই মিশাবেন না—লট অনুযায়ী রঙিন কোন-টিপ আলাদা রাখুন।',
      'CSP ২,২০০+ থাকলে নিটিংয়ে সুতা কম ছিঁড়ে ও প্রোডাকশন বাড়ে।',
    ],
    machinesAndToolsBn: [
      'Auto-Coner Winding (Savio / Murata) + Uster Clearer',
      'TFO Twister & Xorella Steam Conditioner',
      'Wrap Reel, Uster Tester & Lea Strength Tester',
    ],
    keyRolesBn: [
      'ইয়ার্ন ওয়াইন্ডিং ইনচার্জ ও ল্যাব চিফ',
      'অটো-কোনার ও TFO মেশিন অপারেটর',
      'ইয়ার্ন প্যাকার ও স্টোর কিপার',
    ],
    medicalAndSafetyBn:
      'উচ্চগতির ড্রামে আঙুল বাঁচাতে সেফটি কভার, কন্ডিশনিং স্টিমে হিট-প্রুফ গ্লাভস, কানে ইয়ার-প্লাগ ও ফ্লোরে ফার্স্ট-এইড বক্স থাকে।',
    mistakesAndFixBn:
      'মোম কম বা বেশি লাগলে নিটিংয়ে লুপ ছোট-বড় হয় বা ডাইংয়ে তেলের দাগ পড়ে।',
  },
  {
    id: 'yarn_dyeing',
    stepNo: '০৪',
    stepNum: 4,
    group: 'textile_yarn',
    iconKey: 'yarn_dyeing',
    accentClass: 'from-fuchsia-600 to-purple-700',
    iconBgClass: 'bg-fuchsia-100 dark:bg-fuchsia-950 text-fuchsia-700 dark:text-fuchsia-300',
    badgeTextClass: 'text-fuchsia-700 dark:text-fuchsia-400',
    titleBn: 'ইয়ার্ন ডাইং (রঙিন সুতা ও সেলাই থ্রেড)',
    titleEn: 'Yarn Dyeing (Stripes, Checks & Sewing Thread)',
    subtitleBn: 'সফট ওয়াইন্ডিং, প্যাকেজ ডাইং, স্ট্রাইপ টি-শার্ট ও ম্যাচিং থ্রেড',
    subtitleEn: 'Package dyeing, hydro, RF dryer & lubricated sewing thread',
    startFromBn: 'সাদা কাঁচা ইয়ার্ন কোন + বায়ার স্ট্রাইপ/চেক শেড',
    outputToBn: 'শুকনো রঙিন ইয়ার্ন কোন ➔ স্ট্রাইপ নিটিং / চেক লুম / স্যুইং',
    whatHappensBn:
      'স্ট্রাইপ টি-শার্ট, পোলো বা চেক শার্টের কাপড় বুননের আগেই সুতাকে রঙ করতে হয়। এখানে সুতাকে নরম ছিদ্রযুক্ত টিউবে জড়িয়ে হাই-প্রেসার প্যাকেজ ভ্যাসেলে ডাইং, হাইড্রো ও RF ড্রায়ারে শুকিয়ে ম্যাচিং নিটিং সুতা ও সিলিকনযুক্ত সেলাই থ্রেড বানানো হয়।',
    whatHappensEn:
      'Raw yarn is wound onto perforated cones, pressure-dyed, RF dried, lubricated, and rewound for yarn-dyed stripes or color-matched sewing threads.',
    howItWorksStepsBn: [
      '১. সফট ওয়াইন্ডিং: ছিদ্রযুক্ত প্লাস্টিক কোনে ঢিলেঢালাভাবে সুতা তোলা।',
      '২. HTHP ডাইং ও সোপিং: প্রেসার ট্যাঙ্কে রিঅ্যাক্টিভ/ডিসপার্স/ভ্যাট রঙে সুতার ভেতর-বাইরে সমান রঙ করা।',
      '৩. হাইড্রো ও RF ড্রায়ার: সেন্ট্রিফিউজে পানি ঝরিয়ে Radio Frequency ড্রায়ারে শুকানো।',
      '৪. হার্ড রিউইন্ডিং: ওয়াক্সিং বা সিলিকন লুব্রিকেন্ট দিয়ে শক্ত কোনে প্যাকিং।',
    ],
    howToDoRightBn: [
      'সব সফট প্যাকেজের ওজন ও ঘনত্ব সমান রাখুন, তা না হলে একই ব্যাচে ভেতর-বাইরে শেডের পার্থক্য হবে।',
      'সাদা ও গাঢ় রঙের স্ট্রাইপে গাঢ় সুতার ওয়াশ-ফাস্টনেস ৪.৫+ নিশ্চিত করুন যেন সাদায় রঙ না লাগে।',
    ],
    machinesAndToolsBn: [
      'Soft Winding Machine & Package Press',
      'HTHP Yarn Dyeing Vessel (Fong’s / Thies)',
      'Hydro Extractor, RF Dryer & Thread Lubricating Winder',
    ],
    keyRolesBn: [
      'ইয়ার্ন ডাইং মাস্টার ও কালারিস্ট',
      'ওয়াইন্ডিং ও ডাইং ভ্যাসেল অপারেটর',
      'কালারফাস্টনেস QC',
    ],
    medicalAndSafetyBn:
      'উচ্চচাপের গরম ভ্যাসেল ও কেমিক্যালের জন্য অটো-প্রেসার ইন্টারলক, এসিড-রেজিস্ট্যান্ট অ্যাপ্রোন, গগলস এবং দরজায় জরুরি Eye-Wash ও বার্ন ফার্স্ট-এইড স্টেশন থাকে।',
    mistakesAndFixBn:
      'ডার্ক রঙের সুতা ঠিকমতো সোপিং-ফিক্স না করলে স্ট্রাইপ টি-শার্ট প্রথম ওয়াশেই সাদা অংশে রঙ ছেড়ে দেয়।',
  },
  {
    id: 'knitting',
    stepNo: '০৫',
    stepNum: 5,
    group: 'textile_yarn',
    iconKey: 'knitting',
    accentClass: 'from-cyan-500 to-blue-600',
    iconBgClass: 'bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300',
    badgeTextClass: 'text-cyan-700 dark:text-cyan-400',
    titleBn: 'নিটিং, নেট/মেশ ও উইভিং ফ্লোর (সুতা থেকে কাপড়)',
    titleEn: 'Knitting, Net/Mesh & Weaving Floor',
    subtitleBn: 'সার্কুলার নিট, নেট/জালি মেশ, কলার-কাফ ও ওভেন/ডেনিম কাপড় বোনা',
    subtitleEn: 'Circular Jersey/Rib/Fleece, Net/Mesh Warp Knit, Flat Collar & Weaving Looms',
    startFromBn: 'সাদা বা রঙিন ইয়ার্ন কোন (Cotton / Poly / Nylon / Lycra)',
    outputToBn: 'গ্রে ফেব্রিক রোল ও কলার-কাফ ➔ ডাইং সেকশন',
    whatHappensBn:
      'এখানেই সুতা থেকে আসল কাপড় বোনা হয়। সার্কুলার নিটিং মেশিনে Single Jersey, Rib, Polo Pique, Interlock ও Fleece বোনা হয়; স্পোর্টসওয়্যার বা জ্যাকেটের জন্য **নেট / মেশ (Net / Mesh / Tricot)** কাপড় বোনা হয়; ফ্ল্যাট বেড মেশিনে কলার-কাফ ও সোয়েটার এবং পাওয়ার লুমে ওভেন/ডেনিম কাপড় বোনা হয়।',
    whatHappensEn:
      'Yarn cones are knitted into Jersey, Rib, Pique, Fleece, or Net/Mesh fabrics, flat-knitted into collars/cuffs, or woven on looms for denim and shirting.',
    howItWorksStepsBn: [
      '১. ক্রিলিং: মেশিন স্ট্যান্ডে একই লটের সুতার কোন সাজিয়ে ফিডারে দেওয়া।',
      '২. গেজ ও স্টিচ লেন্থ সেট: Jersey, Fleece নাকি Net/Mesh কাপড় হবে তা অনুযায়ী ক্যাম ও ২.৬৫–৩.২০ মিমি লুপ লেন্থ সেট।',
      '৩. নেট/মেশ ও লাইক্রা ফিডিং: প্রতি ফিডারে সমান টেনশনে পলি/নাইলন ও ২০D/৪০D লাইক্রা দেওয়া।',
      '৪. রোল ডাউন ও গ্রে চেক: ২০–২৫ কেজির রোল নামিয়ে লাইট টেবিলে ফুটো, নিডেল লাইন বা তেলের দাগ দেখা।',
    ],
    howToDoRightBn: [
      'প্রতি ২ ঘণ্টায় ১০০ সেমি² GSM কাটার দিয়ে রোলের ওজন মিলিয়ে দেখুন।',
      'নিডেল বা সিঙ্কার ভাঙলে সাথে সাথে বদলান—নাহলে পুরো রোলে লম্বা দাগ পড়ে যাবে।',
    ],
    machinesAndToolsBn: [
      'Circular Knit, Net/Mesh Warp Knit & Flat Collar Machine',
      'Air-Jet / Rapier Weaving Loom',
      'GSM Round Cutter, Digital Scale & Light Inspection Table',
    ],
    keyRolesBn: [
      'নিটিং/উইভিং ম্যানেজার ও সিনিয়র মেকানিক',
      'সার্কুলার, নেট ও লুম অপারেটর',
      'গ্রে ফেব্রিক কোয়ালিটি চেকার',
    ],
    medicalAndSafetyBn:
      'হাই-স্পিড মেশিনের ৯০+ ডেসিবেল শব্দ ও উড়ন্ত আঁশ থেকে বাঁচতে ইয়ার-প্লাগ ও ডাস্ট মাস্ক; ভারী রোল তোলার জন্য রোল ট্রলি এবং আঙুল কাটায় ফার্স্ট-এইড বক্স থাকে।',
    mistakesAndFixBn:
      'সুতার টেনশন অসম হলে কাপড়ে ঘূর্ণি দাগ (Spirality) আসে ও নেট/মেশে হোল তৈরি হয়।',
  },
  {
    id: 'dyeing',
    stepNo: '০৬',
    stepNum: 6,
    group: 'textile_yarn',
    iconKey: 'dyeing',
    accentClass: 'from-blue-600 to-indigo-700',
    iconBgClass: 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300',
    badgeTextClass: 'text-indigo-700 dark:text-indigo-400',
    titleBn: 'ডাইং, স্টেনটার, কম্প্যাক্টর ও ETP প্ল্যান্ট',
    titleEn: 'Dyeing, Heat-Set, Compactor & ETP',
    subtitleBn: 'প্যান্টোন রঙ অনুযায়ী কাপড় ডাইং, শ্রিঙ্কেজ কন্ট্রোল ও বর্জ্য পানি শোধন',
    subtitleEn: 'Scouring, Jet Dyeing, Heat-Set Stenter, Compactor & Effluent ETP',
    startFromBn: 'গ্রে ফেব্রিক রোল + বায়ার অ্যাপ্রুভড ল্যাব ডিপ',
    outputToBn: 'ফিনিশড রঙিন কাপড় রোল ➔ ফেব্রিক স্টোর ও ল্যাব',
    whatHappensBn:
      'গ্রে কাপড়কে ধুয়ে-পরিষ্কার (Scouring/Bleaching) করে জেট ডাইং মেশিনে প্যান্টোন রঙ অনুযায়ী ডাইং করা হয়। এনজাইম ও সফটনার দিয়ে নরম করার পর স্টেনটার মেশিনে ডায়া-GSM (এবং পলি/নেট-লাইক্রায় Heat-Set) ও কম্প্যাক্টরে শ্রিঙ্কেজ কন্ট্রোল করা হয়। সব কেমিক্যাল পানি ETP-তে পরিশোধন করা হয়।',
    whatHappensEn:
      'Grey fabrics are scoured, bleached, jet-dyed to D65 shade, enzyme-softened, heat-set on Stenter, compacted for shrinkage, and wastewater is treated in ETP.',
    howItWorksStepsBn: [
      '১. ব্যাচিং ও স্কাউরিং-ব্লিচিং: একই লটের গ্রে রোল সেলাই করে ৮০–৯৮°C-এ প্রাকৃতিক মোম ও তেল পরিষ্কার।',
      '২. ডাইং ও সোপিং: কটনে Reactive (৬০–৮০°C) বা পলি/নেটে Disperse (১৩০°C) রঙে ডাইং।',
      '৩. এনজাইম ও সফটনার: বায়ো-পলিশিং করে কাপড়ের হাতের স্পর্শ নরম করা।',
      '৪. স্টেনটার, কম্প্যাক্টর ও ETP: ওভারফিড দিয়ে ডায়া/GSM ও শ্রিঙ্কেজ সেট এবং ETP-তে পানি শোধন।',
    ],
    howToDoRightBn: [
      'বাল্ক ব্যাচের আগে স্যাম্পল পটে ডাইং করে D65, TL84 ও CWF আলোতে রঙ মিলিয়ে নিন।',
      'লাইক্রা ও নেট কাপড় ডাইংয়ের আগে অবশ্যই প্রি-হিটসেট (১৮৫–১৯৫°C) করুন।',
    ],
    machinesAndToolsBn: [
      'HTHP Jet Dyeing Machine (Fong’s / Then)',
      'Squeezer, Slitting, Stenter Frame & Compactor',
      'Datacolor Spectrophotometer, Light Box & ETP Plant',
    ],
    keyRolesBn: [
      'ডাইং ম্যানেজার ও কালারিস্ট (ল্যাব ডিপ)',
      'ডাইং, স্টেনটার ও কম্প্যাক্টর অপারেটর',
      'ETP কেমিস্ট ও শেড-চেকার QC',
    ],
    medicalAndSafetyBn:
      'কস্টিক সোডা, অ্যাসিড ও গরম বাষ্প থাকায় এসিড-প্রুফ বুট, রাবার অ্যাপ্রোন, রেসপিরেটর, কেমিক্যাল গগলস এবং প্রতিটি প্রবেশপথে **Emergency Eye-Wash ও Body Shower** বাধ্যতামূলক।',
    mistakesAndFixBn:
      'পানির হার্ডনেস বেশি হলে অসম ছোপ পড়ে ও কম্প্যাক্টরে ওভারফিড কম দিলে গার্মেন্টস বেশি ছোট হয়ে যায়।',
  },
  {
    id: 'fabric_lab',
    stepNo: '০৭',
    stepNum: 7,
    group: 'textile_yarn',
    iconKey: 'fabric_lab',
    accentClass: 'from-teal-500 to-emerald-600',
    iconBgClass: 'bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300',
    badgeTextClass: 'text-teal-700 dark:text-teal-400',
    titleBn: 'ফেব্রিক স্টোর, ৪-পয়েন্ট ইন্সপেকশন ও ল্যাব',
    titleEn: 'Fabric Store, 4-Point Inspection & Lab',
    subtitleBn: 'রোল রিসিভ, ৪-পয়েন্ট দোষ হিসাব, শ্রিঙ্কেজ, GSM ও শেড ব্যান্ডিং',
    subtitleEn: 'Roll barcode, 4-Point defect scoring, shrinkage lab & shade bands',
    startFromBn: 'ডাইং মিল থেকে আসা ফিনিশড ফেব্রিক রোল',
    outputToBn: 'শ্রিঙ্কেজ-টেস্টেড ও শেড-ব্যান্ডেড রোল ➔ কাটিং',
    whatHappensBn:
      'ফিনিশড কাপড় রিসিভ করে ৪-পয়েন্ট ইন্সপেকশন মেশিনে আলোর সামনে দোষের স্কোর (প্রতি ১০০ বর্গ গজে ২৪-এর নিচে পাস) মাপা হয়, ল্যাবে ওয়াশ শ্রিঙ্কেজ ও কালারফাস্টনেস টেস্ট হয় এবং D65 আলোতে A/B/C শেড ব্যান্ডিং করা হয়।',
    whatHappensEn:
      'Incoming fabric rolls pass 4-Point defect inspection, physical/chemical lab shrinkage & fastness testing, and D65 shade banding.',
    howItWorksStepsBn: [
      '১. রোল রিসিভ ও র‍্যাকিং: ওজন, ডায়া ও লট বারকোড দিয়ে স্টোরে সাজানো।',
      '২. ৪-পয়েন্ট ইন্সপেকশন: মেশিনে হোল, দাগ ও সুতা মিসিংয়ের পয়েন্ট গণনা।',
      '৩. শ্রিঙ্কেজ ও টুইস্টিং টেস্ট: ৫০x৫০ সেমি কাপড় ধুয়ে-শুকিয়ে লম্বায়-চওড়ায় সংকোচন % নির্ণয়।',
      '৪. শেড ব্যান্ডিং: প্রতিটি রোলের মাথার সোয়াচ মিলিয়ে A, B, C গ্রুপ আলাদা করা।',
    ],
    howToDoRightBn: [
      'শ্রিঙ্কেজ রিপোর্ট ও শেড ব্যান্ডিং ছাড়া কোনো রোল কাটিং টেবিলে দেবেন না।',
    ],
    machinesAndToolsBn: [
      '4-Point Inspection Machine & GSM Cutter',
      'Standard Washer, Dryer, Crockmeter & Pilling Tester',
      'D65/TL84 Light Box & Moisture Meter',
    ],
    keyRolesBn: [
      'ফেব্রিক স্টোর ম্যানেজার ও ল্যাব ইনচার্জ',
      '৪-পয়েন্ট চেকার ও শেড ব্যান্ডার',
      'ল্যাব টেকনিশিয়ান',
    ],
    medicalAndSafetyBn:
      'উঁচু র‍্যাক থেকে ভারী রোল নামাতে সেফটি হেলমেট, জুতা ও হাইড্রোলিক লিফটার; ল্যাবে গ্লাভস, ল্যাব কোট ও আই-ওয়াশ স্টেশন থাকে।',
    mistakesAndFixBn:
      'ভিন্ন শেডের কাপড় মিশে গেলে এক জামার হাতা ও বডি দুই রঙের (Shading) হয়ে যায়।',
  },
  {
    id: 'trims_store',
    stepNo: '০৮',
    stepNum: 8,
    group: 'garment_prod',
    iconKey: 'trims_store',
    accentClass: 'from-amber-600 to-yellow-600',
    iconBgClass: 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300',
    badgeTextClass: 'text-amber-700 dark:text-amber-400',
    titleBn: 'ট্রিমস ও এক্সেসরিজ স্টোর (বাটন, লেবেল, কার্টন)',
    titleEn: 'Trims, Accessories & Chemical Store',
    subtitleBn: 'সেলাই সুতা, জিপার, বাটন, কেয়ার লেবেল, পলি, কার্টন ও MSDS স্টোর',
    subtitleEn: 'Threads, Zippers, Buttons, Labels, Polybags, Cartons & MSDS IQC',
    startFromBn: 'সাপ্লায়ার থেকে আসা বাটন, জিপার, লেবেল, পলি, কার্টন ও স্পট কেমিক্যাল',
    outputToBn: 'চেকড ট্রিম কার্ড ও সঠিক মাপের এক্সেসরিজ ➔ স্যুইং ও প্যাকিং',
    whatHappensBn:
      'কাপড় ছাড়া পোশাকে ব্যবহৃত সুতা, মেইন-কেয়ার লেবেল, বাটন, জিপার, ইলাস্টিক, হ্যাংট্যাগ, পলি, কার্টন ও কেমিক্যাল (আলাদা MSDS রুমে) এখানে রিসিভ, IQC চেক, গণনা এবং স্যুইং-প্যাকিংয়ে ইস্যু করা হয়।',
    whatHappensEn:
      'Sewing threads, labels, zippers, buttons, cartons, and chemicals (stored with MSDS) are counted, tested for nickel/ferrous safety, and issued against approved trim cards.',
    howItWorksStepsBn: [
      '১. রিসিভ ও গণনা: চালান অনুযায়ী প্রতিটি সাইজ ও রঙের লেবেল-বাটন-পলি গুনে নেওয়া।',
      '২. ট্রিমস IQC: জিপার স্মুথ কি না, লেবেলের বারকোড ঠিক কি না ও মেটাল বাটন নিকেল/ফেরাস-ফ্রি কি না চেক।',
      '৩. ট্রিম-কার্ড মিলিয়ে ইস্যু: অনুমোদিত ট্রিম-কার্ড সাথে দিয়ে লাইন অনুযায়ী বিতরণ।',
    ],
    howToDoRightBn: [
      'বাচ্চাদের কাপড়ের মেটাল বাটন/রিভেট অবশ্যই ফেরাস-ফ্রি টেস্ট করে স্টোরে নিন।',
      'কেমিক্যাল বোতল আলাদা সেকেন্ডারি-ট্রে এবং বাংলা/ইংরেজি MSDS শিটসহ তালাবদ্ধ রুমে রাখুন।',
    ],
    machinesAndToolsBn: [
      'Trim Card Board, Hand-Held Metal Detector & Barcode Scanner',
      'Counting Scale, Carton Moisture Meter & Secondary Chemical Containment Trays',
    ],
    keyRolesBn: [
      'ট্রিমস ও কেমিক্যাল স্টোর ম্যানেজার',
      'ট্রিমস IQC ইন্সপেক্টর ও বিন-কার্ড কিপার',
      'লোডার, আনলোডার ও ট্রলি ম্যান',
    ],
    medicalAndSafetyBn:
      'পলি ও কার্টনের গুদামে স্মোক ডিটেক্টর ও ফায়ার এক্সটিংগুইশার এবং কেমিক্যাল স্টোরে স্পিল-কিট, মাস্ক, গ্লাভস ও আই-ওয়াশ রাখা হয়।',
    mistakesAndFixBn:
      'ভুল কেয়ার লেবেল বা ভুল রঙের বাটন লাইনে গেলে পুরো কার্টন খুলে রি-ওয়ার্ক করতে হয়।',
  },
  {
    id: 'cad_sample',
    stepNo: '০৯',
    stepNum: 9,
    group: 'garment_prod',
    iconKey: 'cad_sample',
    accentClass: 'from-sky-500 to-cyan-600',
    iconBgClass: 'bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300',
    badgeTextClass: 'text-sky-700 dark:text-sky-400',
    titleBn: 'CAD প্যাটার্ন, গ্রেডিং ও স্যাম্পল সেকশন',
    titleEn: 'CAD Pattern, Grading & Sample Section',
    subtitleBn: 'মাস্টার প্যাটার্ন, শ্রিঙ্কেজ অ্যালাউন্স, প্রোটো/ফিট/PP স্যাম্পল ও মার্কার',
    subtitleEn: 'CAD patterns, size grading, Proto/Fit/PP samples & consumption markers',
    startFromBn: 'বায়ার টেক প্যাক + মেজারমেন্ট চার্ট + ফেব্রিক শ্রিঙ্কেজ রিপোর্ট',
    outputToBn: 'অ্যাপ্রুভড গোল্ড-সিল PP স্যাম্পল + বাল্ক কাটিং মার্কার',
    whatHappensBn:
      'প্যাটার্ন মাস্টার ল্যাব শ্রিঙ্কেজ % যোগ করে CAD সফটওয়্যারে মাস্টার প্যাটার্ন ও S–5XL গ্রেডিং করেন; স্যাম্পলম্যান আসল মেশিনে প্রোটো, ফিট, SMS, সাইজ-সেট ও গোল্ড-সিল PP স্যাম্পল তৈরি করে বায়ার অনুমোদন নিয়ে ৮৫%+ সাশ্রয়ী মার্কার প্রিন্ট করেন।',
    whatHappensEn:
      'Pattern masters draft & grade patterns with shrinkage allowances in CAD, samplemen sew Proto/Fit/PP samples, and plotters print bulk cutting markers.',
    howItWorksStepsBn: [
      '১. প্যাটার্ন ড্রাফটিং ও শ্রিঙ্কেজ: সিম অ্যালাউন্স ও ওয়াশ শ্রিঙ্কেজ যোগ করে ডিজিটাল প্যাটার্ন তৈরি।',
      '২. স্যাম্পল মেকিং (Proto ➔ Fit ➔ PP): স্যাম্পল সেলাই ও মেজারমেন্ট চেক করে বায়ারে পাঠানো।',
      '৩. সাইজ-সেট ও মার্কার প্লটিং: সব সাইজ যাচাই করে কাপড়ের ডায়া অনুযায়ী প্লটারে মার্কার প্রিন্ট।',
    ],
    howToDoRightBn: [
      'প্রতিটি স্যাম্পল পাঠানোর আগে ১০০% মেজারমেন্ট শিট ও ফটো কারখানায় সংরক্ষণ করুন।',
    ],
    machinesAndToolsBn: [
      'Lectra / Gerber / Optitex CAD & Wide Plotter',
      'Sample Sewing Machines, Snap Press & Vacuum Iron',
    ],
    keyRolesBn: [
      'হেড অফ টেকনিক্যাল / প্যাটার্ন মাস্টার',
      'CAD অপারেটর ও মার্কার প্ল্যানার',
      'স্যাম্পল মাস্টার ও স্যাম্পলম্যান',
    ],
    medicalAndSafetyBn:
      'কম্পিউটার কাজে অ্যান্টি-গ্লেয়ার লাইট এবং স্যাম্পল মেশিনে ফিঙ্গার গার্ড, আই-গার্ড ও ফার্স্ট-এইড বক্স থাকে।',
    mistakesAndFixBn:
      'শ্রিঙ্কেজ বা নচ (Notch) মার্কিং বাদ পড়লে পুরো বাল্ক কাটিংয়ে সাইজ ও ফিটিং নষ্ট হয়।',
  },
  {
    id: 'ie_planning',
    stepNo: '১০',
    stepNum: 10,
    group: 'garment_prod',
    iconKey: 'ie_planning',
    accentClass: 'from-violet-500 to-indigo-600',
    iconBgClass: 'bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300',
    badgeTextClass: 'text-violet-700 dark:text-violet-400',
    titleBn: 'IE (ইন্ডাস্ট্রিয়াল ইঞ্জিনিয়ারিং) ও PPC প্ল্যানিং',
    titleEn: 'IE (Industrial Engineering) & PPC Planning',
    subtitleBn: 'SMV সময় মাপা, অপারেশন বুলেটিন, লাইন ব্যালেন্সিং ও ডেইলি টার্গেট বোর্ড',
    subtitleEn: 'SMV time study, Operation Bulletin (OB), line balancing & PPC schedule',
    startFromBn: 'বায়ার অর্ডার PO + গোল্ড-সিল PP স্যাম্পল',
    outputToBn: 'অপারেশন বুলেটিন (OB), মেশিন লেআউট ও ঘণ্টাপ্রতি প্রোডাকশন টার্গেট',
    whatHappensBn:
      'একটি পোশাকের প্রতিটি সেলাই প্রসেস করতে কত সেকেন্ড/মিনিট (SMV) লাগে, কতজন অপারেটর, কোন মেশিন ও কোন হেল্পার লাইনে বসবে—তা অঙ্ক করে সাজায় IE ও PPC (Production Planning & Control)। এতে কাজ কোথাও জ্যাম হয় না এবং শিপমেন্টের তারিখ অনুযায়ী প্রতিদিন কত পিস কাটিং ও সেলাই হবে তার লোডিং চার্ট তৈরি হয়।',
    whatHappensEn:
      'IE & PPC calculate garment SMV, build Operation Bulletins (OB), plan floor machine layouts, balance bottlenecks, and schedule daily line loading to meet shipment dates.',
    howItWorksStepsBn: [
      '১. স্যাম্পল ব্রেকডাউন ও SMV হিসাব: টাইম-স্টাডি দিয়ে প্রতিটি প্রসেসের (যেমন কলার জয়েন, সাইড সিম) স্ট্যান্ডার্ড মিনিট বের করা।',
      '২. অপারেশন বুলেটিন (OB) ও লেআউট: ক্যাপাসিটি অনুযায়ী লাইনে ৩৫–৬০টি মেশিন ও অপারেটর বসানো।',
      '৩. আওয়ারলি বটলনেক রিমুভ: কোন প্রসেসে কাজ জমে গেলে দক্ষ অপারেটর বা ফোল্ডার দিয়ে লাইন ব্যালেন্স করা।',
      '৪. মাস্টার PPC বোর্ড: অর্ডার শিপমেন্ট ডেট অনুযায়ী প্রতি লাইনের কাটিং-স্যুইং-ফিনিশিং ডেডলাইন সেট করা।',
    ],
    howToDoRightBn: [
      'নতুন স্টাইলের ১ম ও ২য় দিনেই লার্নিং-কার্ভ মেনে বটলনেক পয়েন্টে বাড়তি সাপোর্ট দিন যাতে ৭০%+ এফিশিয়েন্সি দ্রুত আসে।',
    ],
    machinesAndToolsBn: [
      'IE Digital Stop Watch, GSD / Time-Study Software',
      'PPC Capacity Excel Board & Hourly Line Target System',
    ],
    keyRolesBn: [
      'IE ও প্ল্যানিং ম্যানেজার (Head of IE & PPC)',
      'সিনিয়র IE এক্সিকিউটিভ ও ওয়ার্ক-স্টাডি অফিসার',
      'লাইন প্ল্যানার ও প্রোডাকশন ডাটা এন্ট্রি অপারেটর',
    ],
    medicalAndSafetyBn:
      'এরগনোমিক স্টেশন ডিজাইন—অপারেটরদের বসার টুল, টেবিলের উচ্চতা ও ফুট-প্যাডেল যেন কোমর ও ঘাড়ে ব্যথা না করে তা IE বিভাগ নিশ্চিত করে।',
    mistakesAndFixBn:
      'ভুল SMV বা অপরিকল্পিত লাইন লেআউট দিলে অপারেটর বসে থাকে, লাইনে হিউজ WIP জমে ও ওভারটাইম বেড়ে যায়।',
  },
  {
    id: 'cutting',
    stepNo: '১১',
    stepNum: 11,
    group: 'garment_prod',
    iconKey: 'cutting',
    accentClass: 'from-blue-500 to-teal-500',
    iconBgClass: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    badgeTextClass: 'text-blue-700 dark:text-blue-400',
    titleBn: 'কাটিং ও ফিউজিং সেকশন',
    titleEn: 'Cutting, Numbering & Fusing Section',
    subtitleBn: '২৪–৪৮ ঘণ্টা রিল্যাক্স, স্প্রেডিং, অটো-কাটিং, নাম্বারিং ও ফিউজিং',
    subtitleEn: 'Fabric relaxation, spreading, auto/knife cutting, numbering & fusing',
    startFromBn: 'CAD মার্কার + শেড-ব্যান্ডেড কাপড়ের রোল + ইন্টারলাইনিং',
    outputToBn: 'নাম্বারিং ও ১০০% চেক করা বান্ডেল প্যানেল ➔ প্রিন্ট / স্যুইং',
    whatHappensBn:
      'নিট ও লাইক্রা কাপড় ২৪–৪৮ ঘণ্টা রিল্যাক্স করে কাটিং টেবিলে টেনশন ছাড়া স্তর বিছিয়ে Straight Knife বা CNC অটো-কাটারে কাটা হয়। প্রতি পার্টে সিরিয়াল স্টিকার লাগিয়ে ১০০% প্যানেল চেক করে কলার-প্লাকেটে ইন্টারলাইনিং ফিউজিং করা হয়।',
    whatHappensEn:
      'Fabric rolls relax 24–48h, are spread tension-free, cut precisely, numbered ply-by-ply, inspected, bundled, and fused.',
    howItWorksStepsBn: [
      '১. রিল্যাক্সেশন ও স্প্রেডিং: বাতাসে কাপড়ের টান দূর করে লট-শেড আলাদা রেখে স্তর বিছানো।',
      '২. কাটিং ও নচিং: মার্কার বরাবর অটো/নাইফ কাটিং ও পজিশন নচ দেওয়া।',
      '৩. নাম্বারিং ও প্যানেল চেক: প্রতি প্লাইয়ে সিরিয়াল নম্বর লাগিয়ে ত্রুটিহীন বান্ডেল বাঁধা।',
      '৪. ফিউজিং: ১২৫–১৪৫°C হিটে কলার-প্লাকেটে বখরাম বসানো।',
    ],
    howToDoRightBn: [
      'প্রতি বান্ডেলের ওপর, মাঝখান ও নিচের পার্ট হার্ড-প্যাটার্নের সাথে মিলিয়ে মাপ যাচাই করুন।',
    ],
    machinesAndToolsBn: [
      'Auto Spreader, CNC Auto Cutter, Straight Knife & Band Knife',
      'Continuous Fusing Machine & Sticker Numbering Gun',
    ],
    keyRolesBn: [
      'কাটিং ম্যানেজার ও কাটিং মাস্টার',
      'স্প্রেডার ম্যান, কাটার অপারেটর ও ফিউজিং ম্যান',
      'নাম্বারিং ম্যান ও প্যানেল চেকার',
    ],
    medicalAndSafetyBn:
      'কাটার ম্যানদের **স্টিল-মেশ মেটাল গ্লাভস (Steel Mesh Glove)** পরা শতভাগ বাধ্যতামূলক! হঠাৎ হাত কাটলে তাৎক্ষণিক ড্রেসিংয়ের জন্য টেবিলের পাশেই ফার্স্ট-এইড বক্স ও মেডিকেল টিম থাকে।',
    mistakesAndFixBn:
      'টেনশন দিয়ে কাপড় বিছালে কাটার পর পার্ট সংকুচিত হয়ে ছোট হয়ে যায়।',
  },
  {
    id: 'print_emb',
    stepNo: '১২',
    stepNum: 12,
    group: 'garment_prod',
    iconKey: 'print_emb',
    accentClass: 'from-purple-500 to-fuchsia-600',
    iconBgClass: 'bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300',
    badgeTextClass: 'text-purple-700 dark:text-purple-400',
    titleBn: 'প্রিন্টিং ও এমব্রয়ডারি সেকশন',
    titleEn: 'Printing & Embroidery Section',
    subtitleBn: 'প্লাস্টিসল/রাবার/পাফ/DTF প্রিন্ট, কিউরিং ও মাল্টি-হেড এমব্রয়ডারি',
    subtitleEn: 'Plastisol, Rubber, Puff print, curing & computer embroidery',
    startFromBn: 'কাট প্যানেল + বায়ার আর্টওয়ার্ক / লোগো',
    outputToBn: 'কিউরড ও ব্যাকিং-ক্লিনড প্রিন্ট/এমব্রয়ডারি প্যানেল ➔ স্যুইং',
    whatHappensBn:
      'কাট-পিস প্যানেলে অক্টোপাস মেশিন বা টেবিলে স্ক্রিন প্রিন্ট (Plastisol, Rubber, Puff, HD, Foil) করে ১৬০–১৭০°C হিট টানেলে কিউরিং করা হয় এবং Tajima/Barudan কম্পিউটার মেশিনে সুতা বা সিকুইন দিয়ে এমব্রয়ডারি লোগো তোলা হয়।',
    whatHappensEn:
      'Cut panels receive screen prints cured in heat tunnels or multi-head computerized embroidery with soft backing.',
    howItWorksStepsBn: [
      '১. স্ক্রিন ও ডিজিটাল ডিজাইন (.DST): মেস স্ক্রিন এক্সপোজ বা এমব্রয়ডারি ফাইল সেট।',
      '২. প্রিন্ট / এমব্রয়ডারি রান: সঠিক পজিশনে কালার প্রিন্ট বা ব্যাকিংসহ সুতার কাজ।',
      '৩. হিট কিউরিং ও ব্যাকিং ক্লিন: ওভেনে ১৬৫°C বেক এবং বাড়তি পেপার পরিষ্কার।',
    ],
    howToDoRightBn: [
      'হিট-টানেল তাপমাত্রা দিনে ২ বার থার্মো-স্ট্রিপে চেক করুন—কম তাপ হলে ওয়াশে প্রিন্ট উঠে যায়।',
    ],
    machinesAndToolsBn: [
      'M&R Octopus Print Machine, Table Screen & Conveyor Dryer',
      'Tajima / Barudan Multi-Head Embroidery Machine',
    ],
    keyRolesBn: [
      'প্রিন্ট মাস্টার ও কালার মিক্সার',
      'এমব্রয়ডারি ডিজিটাইজার ও অপারেটর',
      'প্যানেল QC',
    ],
    medicalAndSafetyBn:
      'সোলভেন্ট/থিনারের গন্ধ ঠেকাতে একজস্ট ফ্যান ও কার্বন-মাস্ক, কিউরিংয়ে হিট গ্লাভস এবং নিডেল-কাটার আঘাতের জন্য ফার্স্ট-এইড বক্স থাকে।',
    mistakesAndFixBn:
      'ফ্রেম ঢিলা বা টেনশন টাইট হলে ডিজাইনের চারপাশে কাপড় কুঁচকে (Puckering) যায়।',
  },
  {
    id: 'sewing',
    stepNo: '১৩',
    stepNum: 13,
    group: 'garment_prod',
    iconKey: 'sewing',
    accentClass: 'from-amber-500 to-red-500',
    iconBgClass: 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300',
    badgeTextClass: 'text-amber-700 dark:text-amber-400',
    titleBn: 'স্যুইং (সেলাই) ফ্লোর ও লাইন অপারেশন',
    titleEn: 'Sewing Floor & Line Assembly',
    subtitleBn: 'লক-স্টিচ, ওভারলক, ফ্ল্যাটলক সেলাই, ট্রাফিক লাইট QC ও ভাঙা সুই নিয়ন্ত্রণ',
    subtitleEn: 'SNLS/DNLS, Overlock, Flatlock sewing, inline QC & needle policy',
    startFromBn: 'কাটিং বান্ডেল + প্রিন্ট প্যানেল + ট্রিমস + PP স্যাম্পল',
    outputToBn: 'সম্পূর্ণ সেলাই ও ১০০% চেক করা গার্মেন্টস ➔ ওয়াশ / ফিনিশিং',
    whatHappensBn:
      'ফ্যাক্টরির মূল প্রোডাকশন চলে স্যুইং লাইনে। গোল্ড-সিল PP স্যাম্পল ও OB মেনে ৩৫–৬০টি মেশিনে অপারেটররা ধাপে ধাপে ছোট পার্টস, শোল্ডার, স্লিভ, সাইড-সিম, হেম ও বাটন-বারট্যাক সেলাই করেন এবং ইনলাইন ও এন্ডলাইন QC পাস করেন।',
    whatHappensEn:
      'Sewing lines assemble bundles step-by-step across lockstitch, overlock, flatlock, kansai, and bartack machines under strict inline QC and broken-needle logging.',
    howItWorksStepsBn: [
      '১. পাইলট রান ও ছোট পার্টস: কলার, কাফ, পকেট তৈরি করে প্রথম ৫ পিস অনুমোদন।',
      '২. অ্যাসেম্বলি সেলাই: শোল্ডার জয়েন ➔ নেক টেপ ➔ স্লিভ ➔ সাইড-সিম ➔ বটম হেম ও বারট্যাক।',
      '৩. ট্রাফিক লাইট ইনলাইন QC: প্রতি ২ ঘণ্টায় ৭ পিস চেক করে সবুজ/হলুদ/লাল কার্ড দেওয়া।',
      '৪. ভাঙা সুই নীতি ও এন্ড-লাইন: ভাঙা সুইয়ের টুকরো মিলিয়ে লগ এন্ট্রি ও শেষে ১০০% টেবিল চেক।',
    ],
    howToDoRightBn: [
      'নিট কাপড়ে অবশ্যই গোল মাথা (Ballpoint) নিডেল দিন যাতে কাপড়ে ফুটো (Needle Hole) না হয়।',
    ],
    machinesAndToolsBn: [
      'Single/Double Needle Lockstitch, 4T/5T Overlock, Flatlock',
      'Kansai, Feed-of-the-Arm, Bartack, Button Hole/Stitch',
    ],
    keyRolesBn: [
      'প্রোডাকশন ম্যানেজার (PM), ফ্লোর ইনচার্জ ও লাইন চিফ',
      'মেশিন অপারেটর, হেল্পার, ইনপুট ম্যান ও লাইন QC',
    ],
    medicalAndSafetyBn:
      'প্রতিটি মেশিনে **Eye-Guard ও Finger Guard** থাকে যাতে সুই ভেঙে চোখে বা আঙুলে না ঢোকে; প্রতিটি ফ্লোরেই লাল-ব্যাচধারী ফার্স্ট-এইডার ও ফার্স্ট-এইড বক্স থাকে এবং বড় আঘাতে মেডিকেল রুমে নেওয়া হয়।',
    mistakesAndFixBn:
      'ভাঙা সুইয়ের মাথা না পেলে পুরো বান্ডেল মেটাল ডিটেক্টরে চালিয়ে নিশ্চিত না হওয়া পর্যন্ত ছাড়া যাবে না।',
  },
  {
    id: 'washing',
    stepNo: '১৪',
    stepNum: 14,
    group: 'garment_prod',
    iconKey: 'washing',
    accentClass: 'from-cyan-600 to-sky-700',
    iconBgClass: 'bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300',
    badgeTextClass: 'text-sky-700 dark:text-sky-400',
    titleBn: 'গার্মেন্টস ওয়াশিং প্ল্যান্ট (ড্রাই ও ওয়েট)',
    titleEn: 'Garment Washing Plant (Dry & Wet)',
    subtitleBn: 'লেজার, হুইস্কারিং, পিপি স্প্রে, এনজাইম, স্টোন, অ্যাসিড ওয়াশ ও ড্রায়িং',
    subtitleEn: 'Laser/Whisker/PP Dry Process + Enzyme/Stone/Bleach Wet Wash & Drying',
    startFromBn: 'স্যুইং থেকে আসা রেডি সেলাই গার্মেন্টস',
    outputToBn: 'ওয়াশড ও শেড-চেকড পোশাক ➔ ফিনিশিং ফ্লোর',
    whatHappensBn:
      'ড্রাই প্রসেসে স্ক্র্যাপিং, হুইস্কার, লেজার ও পিপি স্প্রে করে ভিন্টেজ ডিজাইন তোলা হয় এবং ওয়েট সেকশনে বেলি-ওয়াশার মেশিনে এনজাইম, পাথর, ব্লিচ বা এসিড ওয়াশ, নিউট্রাল ও সফটনার দিয়ে হাইড্রো ও টাম্বল ড্রায়ারে শুকানো হয়।',
    whatHappensEn:
      'Garments receive dry finishes (laser, whiskers, PP spray) and wet baths (enzyme, stone, bleach, softener) followed by neutralization, hydro, and drying.',
    howItWorksStepsBn: [
      '১. ড্রাই প্রসেস: হ্যান্ড-স্ক্র্যাপিং, হুইস্কার, পিপি স্প্রে বা লেজার।',
      '২. ওয়েট ওয়াশ: তাপমাত্রা ও সময় মেনে এনজাইম, পিউমিস স্টোন বা ব্লিচ ওয়াশ।',
      '৩. নিউট্রালাইজ, সফটনিং ও ড্রায়িং: কেমিক্যাল নিউট্রাল করে সফটেনার শেষে ৭০–৮০°C ড্রায়ারে শুকানো।',
    ],
    howToDoRightBn: [
      'স্টোন ওয়াশের পর সব পকেট ও হাতা উল্টে পাথরের গুঁড়ো পুরোপুরি পরিষ্কার করুন।',
    ],
    machinesAndToolsBn: [
      'Belly Type Front-Load Washer, Hydro Extractor & Steam Tumble Dryer',
      'Laser Engraving Machine & PP Spray Water-Curtain Booth',
    ],
    keyRolesBn: [
      'ওয়াশিং ম্যানেজার ও শিফট মাস্টার',
      'ওয়াশিং কেমিস্ট, লেজার/পিপি অপারেটর, ETP অপারেটর ও ওয়াশ QC',
    ],
    medicalAndSafetyBn:
      'PP স্প্রে ও ব্লিচ থেকে বাঁচতে ওয়াটার-কার্টেন বুথ, রেসপিরেটর, গগলস, ফুল রাবার স্যুট এবং জরুরি Eye-Wash শাওয়ার ও অক্সিজেন ব্যবস্থা থাকে।',
    mistakesAndFixBn:
      'ব্লিচ/PP ঠিকমতো নিউট্রাল না করলে প্যান্ট কয়েক সপ্তাহ পর পচে ছিঁড়ে যায়।',
  },
  {
    id: 'finishing',
    stepNo: '১৫',
    stepNum: 15,
    group: 'garment_prod',
    iconKey: 'finishing',
    accentClass: 'from-indigo-500 to-purple-600',
    iconBgClass: 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300',
    badgeTextClass: 'text-indigo-700 dark:text-indigo-400',
    titleBn: 'ফিনিশিং, আয়রন, নিডেল ডিটেক্টর ও প্যাকিং',
    titleEn: 'Finishing, Steam Iron, Needle Check & Packing',
    subtitleBn: 'থ্রেড কাটিং, স্পট ক্লিন, স্টিম আয়রন, নিডেল ডিটেক্টর ও কার্টন প্যাকিং',
    subtitleEn: 'Trimming, spotting, steam press, folding, metal detection & cartoning',
    startFromBn: 'ওয়াশড বা স্যুইং থেকে আসা পোশাক + হ্যাংট্যাগ/পলি/কার্টন',
    outputToBn: 'নিডেল-ফ্রি, আয়রন করা, পলি ও সিল করা মাস্টার কার্টন ➔ AQL অডিট',
    whatHappensBn:
      'আলগা সুতা কেটে ও সাকশন করে, স্পট-গান দিয়ে দাগ তুলে, ভ্যাকুয়াম টেবিলে স্টিম আয়রন করে হ্যাংট্যাগ-স্টিকার লাগিয়ে ভাঁজ-পলি করা হয়। এরপর প্রতিটি পলি করা পিস কনভেয়ার **নিডেল ডিটেক্টর** পার করে কার্টনে প্যাক করা হয়।',
    whatHappensEn:
      'Garments get thread trimming, stain spotting, vacuum ironing, tagging, folding, poly-packing, mandatory conveyor metal detection, and cartoning.',
    howItWorksStepsBn: [
      '১. থ্রেড কাটিং ও স্পট ক্লিন: সব বাড়তি সুতা কেটে ওয়াশিং সাকশন ও স্পট-গানে দাগ তোলা।',
      '২. স্টিম আয়রন ও ট্যাগিং: ভ্যাকুয়াম আয়রন করে হ্যাংট্যাগ-বারকোড লাগিয়ে বোর্ড ধরে ভাঁজ।',
      '৩. নিডেল ডিটেক্টর ও কার্টনিং: ৯-পয়েন্ট টেস্ট পাস করিয়ে পলি পিসগুলো রেশিও/সলিড কার্টনে সিল।',
    ],
    howToDoRightBn: [
      'প্রতি ১ ঘণ্টায় ১ বার নিডেল ডিটেক্টর ১.০–১.২ মিমি টেস্ট কার্ড দিয়ে ক্যালিব্রেট চেক করুন।',
      'আয়রনের পর ঠান্ডা করে তবেই পলিতে ভরুন, না হলে ছত্রাক (Mold) পড়বে।',
    ],
    machinesAndToolsBn: [
      'Thread Suction, Spot Gun, Vacuum Steam Iron & Teflon Shoe',
      'Conveyor Needle Detector (Hashima), Strapping & Scale',
    ],
    keyRolesBn: [
      'ফিনিশিং ম্যানেজার ও সুপারভাইজার',
      'আয়রন ম্যান, স্পট রিমুভার, থ্রেড সাকার/কাটার, ফোল্ডিং ও কার্টন লোডার',
    ],
    medicalAndSafetyBn:
      'স্টিম আয়রনে হাত পোড়ার জন্য বার্ন-জেল ও ফার্স্ট-এইড, স্পট-গানে কার্বন মাস্ক ও চশমা এবং দাঁড়িয়ে কাজের জন্য অ্যান্টি-ফ্যাটিগ ম্যাট ও স্যালাইন পানি থাকে।',
    mistakesAndFixBn:
      'নিডেল ডিটেক্টর ছাড়া বা গরম অবস্থায় পলি করলে বায়ার শিপমেন্ট রিজেক্ট করে।',
  },
  {
    id: 'qc_audit',
    stepNo: '১৬',
    stepNum: 16,
    group: 'garment_prod',
    iconKey: 'qc_audit',
    accentClass: 'from-emerald-600 to-teal-700',
    iconBgClass: 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300',
    badgeTextClass: 'text-emerald-700 dark:text-emerald-400',
    titleBn: 'কোয়ালিটি (QC/QA) ও ফাইনাল বায়ার AQL অডিট',
    titleEn: 'Quality Control (QA) & Final AQL Audit',
    subtitleBn: 'ইনলাইন থেকে ফাইনাল AQL ২.৫/৪.০ ইন্সপেকশন ও বায়ার থার্ড-পার্টি অডিট',
    subtitleEn: 'Inline, Endline, Pre-Final & Buyer AQL 2.5/4.0 Inspection',
    startFromBn: 'কার্টনে প্যাক হওয়া ৮০%–১০০% অর্ডার',
    outputToBn: 'অ্যাপ্রুভড ফাইনাল ইন্সপেকশন সার্টিফিকেট ➔ শিপমেন্ট',
    whatHappensBn:
      'ইন্টারনাল QA ও বায়ারের থার্ড-পার্টি অডিটর (SGS/Intertek/BV) ISO 2859-1 **AQL ২.৫/৪.০** নিয়মে এলোমেলো কার্টন খুলে ক্রিটিক্যাল/মেজর/মাইনর ত্রুটি, মেজারমেন্ট, বারকোড, ড্রপ-টেস্ট ও ময়েশ্চার পরীক্ষা করে শিপমেন্ট পাস সার্টিফিকেট দেন।',
    whatHappensEn:
      'Internal QA and 3rd-party auditors sample sealed cartons under ISO 2859-1 AQL 2.5/4.0 for workmanship, measurements, barcodes, and moisture before export.',
    howItWorksStepsBn: [
      '১. AQL স্যাম্পলিং: মোট পরিমাণ অনুযায়ী কার্টন ও চেকিং পিস (যেমন ২০০/৩১৫ পিস) নির্বাচন।',
      '২. ওয়ার্কম্যানশিপ ও মেজারমেন্ট: ক্রিটিক্যাল (=০), মেজর ও মাইনর ত্রুটি ও সাইজ টলারেন্স মাপা।',
      '৩. কার্টন ড্রপ, বারকোড ও ময়েশ্চার (<১২%): সব পাস হলে ফাইনাল অডিট রিপোর্ট সই।',
    ],
    howToDoRightBn: [
      'বায়ার অডিটের আগে ইন্টারনাল প্রি-ফাইনাল QA দিয়ে রিয়েল AQL টেস্ট করে নিশ্চিত হয়ে নিন।',
    ],
    machinesAndToolsBn: [
      'AQL Table, D65 Light Box, Measuring Tape & Barcode Scanner',
      'Aqua-Boy Moisture Meter & Button Pull Tester',
    ],
    keyRolesBn: [
      'হেড অফ কোয়ালিটি (GM QA) ও কোয়ালিটি ম্যানেজার',
      'GPQ / থার্ড-পার্টি অডিটর ও ফ্লোর QC',
    ],
    medicalAndSafetyBn:
      'চোখের চাপ কমাতে অডিট টেবিলে ১০০০+ লাক্স সমান ফ্লিকার-ফ্রি আলোর ব্যবস্থা থাকে।',
    mistakesAndFixBn:
      '১টি ক্রিটিক্যাল ডিফেক্ট (পিন, সুই, রক্ত বা মোল্ড) পেলে পুরো অর্ডার অডিটে FAIL হয়ে যায়।',
  },
  {
    id: 'maintenance',
    stepNo: '১৭',
    stepNum: 17,
    group: 'utility_export',
    iconKey: 'maintenance',
    accentClass: 'from-slate-600 to-zinc-800',
    iconBgClass: 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200',
    badgeTextClass: 'text-slate-700 dark:text-slate-300',
    titleBn: 'মেইনটেন্যান্স, মেকানিক, ইলেকট্রিক্যাল ও বয়লার',
    titleEn: 'Machine Maintenance, Electrical & Boiler Utility',
    subtitleBn: 'সুইং-নিটিং মেশিন রিপেয়ার, টাইমিং, স্টিম বয়লার, জেনারেটর ও কমপ্রেসর',
    subtitleEn: 'Machine repair, timing, steam boilers, generators, chiller & air compressors',
    startFromBn: 'ব্রেকডাউন রিপোর্ট / প্রিভেন্টিভ শিডিউল ও ফ্যাক্টরি পাওয়ার-স্টিম চাহিদা',
    outputToBn: '২৪ ঘণ্টা সচল মেশিন, নিরবচ্ছিন্ন বিদ্যুৎ, বাতাস ও স্টিম সরবরাহ',
    whatHappensBn:
      'একটি ফ্যাক্টরির সব যন্ত্র সচল রাখার কারিগরি মেরুদণ্ড হলো মেইনটেন্যান্স ও ইউটিলিটি বিভাগ। ফ্লোর মেকানিকরা সুইং, অটো-কাটার, নিটিং ও আয়রনের লুপার-হুক-টাইমিং ও বেল্ট-মোটর মেরামত করেন। আর ইলেকট্রিক্যাল ও বয়লার ইঞ্জিনিয়াররা সাবস্টেশন, গ্যাস/ডিজেল জেনারেটর, স্টিম বয়লার (ডাইং-ওয়াশ-আয়রনের জন্য), এয়ার কমপ্রেসর ও ওয়েল্ডিং ওয়ার্কশপ পরিচালনা করেন।',
    whatHappensEn:
      'Mechanics repair and time sewing/knitting/cutting machines while Electrical and Boiler engineers run generators, compressors, chillers, and steam boilers 24/7.',
    howItWorksStepsBn: [
      '১. প্রিভেন্টিভ ও ব্রেকডাউন মেইনটেন্যান্স: সপ্তাহান্তে অয়েল-গ্রিজ চেঞ্জ এবং চালু লাইনে মেশিন নষ্ট হলে ১০ মিনিটের ভেতর মেরামত বা স্ট্যান্ডবাই মেশিন দেওয়া।',
      '২. স্টিম বয়লার ও কমপ্রেসর চালনা: ডাইং, ওয়াশিং ও আয়রনের জন্য নির্দিষ্ট PSI-এ নিরাপদ স্টিম ও শুকনো বাতাস সরবরাহ।',
      '৩. জেনারেটর ও সাবস্টেশন কন্ট্রোল: বিদ্যুৎ চলে গেলে অটো-চেঞ্জওভার (ATS)-এ সেকেন্ডের মধ্যে ফ্যাক্টরি চালানো।',
      '৪. বয়লার-আর্থিং টেস্ট: মাসে ১ বার আর্থিং রেজিস্ট্যান্স, বয়লার সেফটি ভাল্ভ ও থার্মাল স্ক্যানিং পরীক্ষা।',
    ],
    howToDoRightBn: [
      'ব্রেকডাউনের অপেক্ষা না করে প্রতিটি মেশিনে প্রতি মাসে প্রিভেন্টিভ লগবুক মেনে অয়েল, ফিল্টার ও কার্বন-ব্রাশ বদলান।',
      'যেকোনো ইলেকট্রিক্যাল কাজ করার আগে অবশ্যই মেইন সুইচে **Lock-Out / Tag-Out (LOTO)** তালা লাগান।',
    ],
    machinesAndToolsBn: [
      'Steam Boiler, Diesel/Gas Generator, Screw Air Compressor & Chiller',
      'Timing Gauge, Digital Multimeter, Thermal Camera & Lathe/Welding Workshop',
    ],
    keyRolesBn: [
      'চিফ ইঞ্জিনিয়ার ও মেইনটেন্যান্স ম্যানেজার',
      'ফ্লোর মেকানিক (সুইং/নিটিং/ডাইং)',
      'সার্টিফায়েড বয়লার অপারেটর, ইলেকট্রিশিয়ান ও ওয়েল্ডার',
    ],
    medicalAndSafetyBn:
      'উচ্চভোল্টেজ প্যানেলে ইনসুলেটেড সেফটি বুট, রাবার ম্যাট, হেলমেট, ওয়েল্ডিং মাস্ক ও CO2 ফায়ার এক্সটিংগুইশার বাধ্যতামূলক; ইলেকট্রিক শক বা বয়লার স্টিম দুর্ঘটনায় জরুরি রেসকিউ ও অ্যাম্বুলেন্স প্রটোকল সক্রিয় থাকে।',
    mistakesAndFixBn:
      'সস্তা/অশুদ্ধ অয়েল দিলে বা আর্থিং দুর্বল থাকলে দামি সার্ভো মোটর ও কম্পিউটার বোর্ড পুড়ে পুরো লাইন বন্ধ হয়ে যায়।',
  },
  {
    id: 'it_system',
    stepNo: '১৮',
    stepNum: 18,
    group: 'utility_export',
    iconKey: 'it_system',
    accentClass: 'from-blue-700 to-indigo-800',
    iconBgClass: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    badgeTextClass: 'text-blue-700 dark:text-blue-400',
    titleBn: 'আইটি (IT), সিসিটিভি, বায়োমেট্রিক ও ERP সফটওয়্যার',
    titleEn: 'IT, CCTV, Biometric Attendance & ERP Network',
    subtitleBn: 'ফ্যাক্টরি ইন্টারনেট-সার্ভার, ফিঙ্গারপ্রিন্ট হাজিরা, বারকোড ট্র্যাকিং ও CCTV',
    subtitleEn: 'ERP servers, biometric attendance, RFID/barcode production tracking & CCTV',
    startFromBn: 'ফ্যাক্টরির ডিজিটাল প্রোডাকশন, সিকিউরিটি ক্যামেরা ও হাজিরা ডাটা',
    outputToBn: 'নিরবচ্ছিন্ন নেটওয়ার্ক, রিয়েল-টাইম প্রোডাকশন রিপোর্ট ও ৬০+ দিনের CCTV ব্যাকআপ',
    whatHappensBn:
      'আধুনিক ফ্যাক্টরির সব ডিপার্টমেন্টকে সফটওয়্যার ও নেটওয়ার্কে যুক্ত রাখে IT বিভাগ। গেটের বায়োমেট্রিক ফিঙ্গারপ্রিন্ট/ফেস পাঞ্চ হাজিরা, প্যাকিংয়ের বারকোড/RFID স্ক্যানার, CAD ও মার্চেন্ডাইজিংয়ের ইন্টারনেট-সার্ভার, পিন্টার্-প্লটার এবং কমপ্লায়েন্স ও C-TPAT অনুযায়ী গেট-স্টোর-লোডিং এলাকার HD সিসিটিভি ক্যামেরার রেকর্ডিং IT টিম সামলায়।',
    whatHappensEn:
      'IT maintains ERP production software, biometric attendance terminals, barcode/RFID packing printers, high-speed networking, and C-TPAT CCTV surveillance archives.',
    howItWorksStepsBn: [
      '১. ERP ও প্রোডাকশন ডাটা: প্রতিটি সেকশনের প্রোডাকশন, কাটিং-বান্ডেল ও স্টোর ইনভেন্টরি সফটওয়্যার চালু রাখা।',
      '২. বায়োমেট্রিক হাজিরা সিস্টেম: প্রতিদিনের শিফট পাঞ্চ ডাটা নির্ভুলভাবে HR-পেরোল সফটওয়্যারে সিঙ্ক করা।',
      '৩. CCTV ও অ্যাক্সেস কন্ট্রোল: সিকিউরিটির সাথে সমন্বয় করে ৩০–৯০ দিনের HD ভিডিও ব্যাকআপ রাখা।',
    ],
    howToDoRightBn: [
      'প্রতিদিন রাতে অফ-সাইট বা ক্লাউডে ERP ও পে-রোল ডাটাবেস অটো-ব্যাকআপ রাখুন।',
    ],
    machinesAndToolsBn: [
      'Rack Server, UPS Backup, Core Router & Fiber Optic Switch',
      'Biometric Fingerprint/Face Terminal, NVR CCTV & Thermal Barcode Printer',
    ],
    keyRolesBn: [
      'IT ম্যানেজার ও সিস্টেম অ্যাডমিনিস্ট্রেটর',
      'নেটওয়ার্ক ও CCTV টেকনিশিয়ান',
      'ERP সাপোর্ট এক্সিকিউটিভ',
    ],
    medicalAndSafetyBn:
      'সার্ভার রুমে অটো-কুলিং এসি, ধোঁয়া শনাক্তকারী ও গ্যাস/CO2 ফায়ার সাপ্রেশন এবং তারের ট্রাঙ্কিংয়ে শক-ফ্রি ইনসুলেশন থাকে।',
    mistakesAndFixBn:
      'C-TPAT বায়ার অডিটে লোডিং-বে বা স্টোরের CCTV ফুটেজ ১ দিনের জন্য বন্ধ থাকলেও সিকিউরিটি কমপ্লায়েন্স ফেইল আসে।',
  },
  {
    id: 'commercial_ship',
    stepNo: '১৯',
    stepNum: 19,
    group: 'utility_export',
    iconKey: 'commercial_ship',
    accentClass: 'from-emerald-700 to-cyan-800',
    iconBgClass: 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300',
    badgeTextClass: 'text-emerald-700 dark:text-emerald-400',
    titleBn: 'কমার্শিয়াল, ব্যাংক L/C, অ্যাকাউন্টস ও এক্সপোর্ট শিপমেন্ট',
    titleEn: 'Commercial, Accounts, Banking & Export Shipment',
    subtitleBn: 'L/C, ইনভয়েস, বন্ড কাস্টমস, কনটেইনার লোডিং, বন্দর শিপমেন্ট ও ব্যাংক বিল',
    subtitleEn: 'Export L/C, Customs UD/Bond, Container loading, Sea/Air dispatch & realization',
    startFromBn: 'ফাইনাল AQL পাস কার্টন + বায়ার Master L/C / TT কন্ট্রাক্ট',
    outputToBn: 'কনটেইনার সিল ➔ চট্টগ্রাম বন্দর/এয়ারপোর্ট ➔ রপ্তানি ডলার ব্যাংকে জমা',
    whatHappensBn:
      'পোশাক তৈরি ও অডিট পাস হওয়ার পর বিদেশি বায়ারের দেশে নিরাপদে পৌঁছানো ও টাকা আনার কাজ করে কমার্শিয়াল ও অ্যাকাউন্টস বিভাগ। এরা বন্ড/UD অনুমোদন, EXP, Commercial Invoice, Packing List, GSP/Origin Certificate তৈরি করে কাভার্ড ভ্যান বা কনটেইনারে কার্টন লোড করে চট্টগ্রাম সমুদ্রবন্দর বা ঢাকা এয়ারপোর্টে C&F-এর মাধ্যমে শিপমেন্ট করে এবং ব্যাংক থেকে ডলার সংগ্রহ করে।',
    whatHappensEn:
      'Commercial & Accounts prepare L/C documents, Customs UD/EXP, supervise sealed container loading, clear goods via ports, and collect export proceeds from banks.',
    howItWorksStepsBn: [
      '১. শিপমেন্ট ডকুমেন্টস: L/C শর্ত মিলিয়ে ইনভয়েস, প্যাকিং লিস্ট, EXP, UD ও Origin Certificate তৈরি।',
      '২. কনটেইনার লোডিং ও সিল: C-TPAT সিকিউরিটি চেক (৭-পয়েন্ট টেস্ট) করে কার্টন গুনতে গুনতে লোড ও বুলেট সিল লাগানো।',
      '৩. C&F বন্দর ক্লিয়ারেন্স ও ব্যাংক বিল: জাহাজ/বিমানে মাল ওঠার পর BL/AWB ব্যাংকে জমা দিয়ে ডলার আদায় ও সাপ্লায়ার-বেতন পরিশোধ।',
    ],
    howToDoRightBn: [
      'কনটেইনারে কার্টন তোলার আগে ভেতরের ছাদ ও ফ্লোরে ছিদ্র আছে কি না অন্ধকার করে Light Test করে নিন।',
    ],
    machinesAndToolsBn: [
      'ASYCUDA World Customs System & Export Bank Portal',
      'Covered Van / 40ft Container, High-Security Bolt Seal & Weighbridge',
    ],
    keyRolesBn: [
      'কমার্শিয়াল ও এক্সপোর্ট ম্যানেজার, অ্যাকাউন্টস/ফাইন্যান্স ডিরেক্টর',
      'C&F প্রতিনিধি, ফিনিশড গুডস লোডার ও কাভার্ড ভ্যান ড্রাইভার',
    ],
    medicalAndSafetyBn:
      'লোডিং-বে-তে হেভি কার্টন ট্রান্সপোর্টে সেফটি জুতা, রিফ্লেক্টিভ ভেস্ট, সিকিউরিটি ব্যারিয়ার এবং ড্রাইভারদের ডক-লক সেফটি নিয়ম মানা হয়।',
    mistakesAndFixBn:
      'L/C ডকুমেন্টে সামান্য বানান বা কার্টন সংখ্যায় ভুল হলে পোর্টে জরিমানা (Demurrage) কাটে ও ব্যাংক পেমেন্ট আটকে দেয়।',
  },
  {
    id: 'hr_admin',
    stepNo: '২০',
    stepNum: 20,
    group: 'safety_welfare',
    iconKey: 'hr_admin',
    accentClass: 'from-violet-600 to-purple-700',
    iconBgClass: 'bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300',
    badgeTextClass: 'text-violet-700 dark:text-violet-400',
    titleBn: 'HR (এইচআর), অ্যাডমিন, ওয়েলফেয়ার ও বেতন সেকশন',
    titleEn: 'HR, Admin, Welfare & Payroll Management',
    subtitleBn: 'কর্মী নিয়োগ, আইডি কার্ড, হাজিরা-ছুটি, ওভারটাইম, বেতন-বোনাস ও ওয়েলফেয়ার',
    subtitleEn: 'Recruitment, NID age check, attendance, leave, overtime, payroll & worker welfare',
    startFromBn: 'নতুন কর্মী নিয়োগ, প্রতিদিনের হাজিরা ও বাংলাদেশ শ্রম আইন (BLA)',
    outputToBn: 'দক্ষ জনবল, সঠিক বেতন-ওভারটাইম শিট ও শান্তিপূর্ণ কর্মপরিবেশ',
    whatHappensBn:
      'ফ্যাক্টরির হাজার হাজার কর্মী ও স্টাফদের নিয়োগ থেকে শুরু করে প্রাপ্য অধিকার নিশ্চিত করে HR, অ্যাডমিন ও ওয়েলফেয়ার বিভাগ। জন্মনিবন্ধন/NID যাচাই (শিশুশ্রমমুক্ত ১৮+ নিশ্চিত করা), নিয়োগপত্র ও আইডি কার্ড দেওয়া, অর্জিত-নৈমিত্তিক-চিকিৎসা ছুটি হিসাব, প্রতি মাসের ৭ কর্মদিবসের মধ্যে ন্যায্য বেতন-ওভারটাইম ও ঈদ বোনাস পরিশোধ এবং কর্মীদের অভিযোগ বাক্স (Grievance Box) ও WPC কমিটির মাধ্যমে সমস্যার সমাধান এখানেই হয়।',
    whatHappensEn:
      'HR & Admin handle legal recruitment (strict age verification), appointment letters, leave tracking, compliant payroll within 7 working days, overtime, grievance resolution, and Worker Participation Committees.',
    howItWorksStepsBn: [
      '১. রিক্রুটমেন্ট ও বয়স যাচাই: দক্ষতা টেস্ট এবং NID/জন্মনিবন্ধন অনলাইন যাচাই করে নিয়োগপত্র ও ফটো আইডি কার্ড দেওয়া।',
      '২. ইনডাকশন ট্রেনিং: নতুন কর্মীকে ফায়ার সেফটি, ছুটি, বেতন কাঠামো, চিকিৎসা ও কমপ্লায়েন্স নিয়ম শেখানো।',
      '৩. হাজিরা ও পেরোল: বায়োমেট্রিক পাঞ্চ অনুযায়ী বেসিক+হাউস রেন্ট+মেডিকেল+খাদ্য ভাতা এবং ২x হারে ওভারটাইম হিসাব।',
      '৪. ওয়েলফেয়ার ও বোনাস: নারী/পুরুষ ওয়েলফেয়ার অফিসার দিয়ে সমস্যার সমাধান, সার্ভিস বেনিফিট ও প্রাপ্য ছুটি দেওয়া।',
    ],
    howToDoRightBn: [
      'প্রতি মাসের ৭ কর্মদিবসের ভেতরে অবশ্যই বেতন (ব্যাংক/মোবাইল ব্যাংকিং/পে-স্লিপসহ) পরিশোধ করুন এবং বেতনের স্পষ্ট পে-স্লিপ কর্মীকে দিন।',
    ],
    machinesAndToolsBn: [
      'HRIS & Payroll Software, NID Verification Portal & ID Card Printer',
      'Confidential Suggestion/Grievance Boxes & Notice Boards',
    ],
    keyRolesBn: [
      'হেড অফ HR, অ্যাডমিন ও কমপ্লায়েন্স (DGM / Manager)',
      'ওয়েলফেয়ার অফিসার, পেরোল এক্সিকিউটিভ ও অফিস পিওন/রিসেপশনিস্ট',
      'অ্যাডমিন, ট্রান্সপোর্ট কো-অর্ডিনেটর, ক্লিনার ও সুইপার টিম',
    ],
    medicalAndSafetyBn:
      'নতুন কর্মী যোগদানের সময় ডাক্তার দিয়ে ফিটনেস পরীক্ষা, গর্ভবতী কর্মীদের ৪ মাসের বেতনসহ মাতৃত্বকালীন ছুটি, কর্মক্ষেত্রের হয়রানি-বিরোধী কমিটি ও জরুরি পারিবারিক সহায়তা HR-ওয়েলফেয়ার বিভাগ নিশ্চিত করে।',
    mistakesAndFixBn:
      'অপ্রাপ্তবয়স্ক (১৮-এর নিচে) নিয়োগ, ভুয়া ওভারটাইম কার্ড বা বেতন-বোনাসে দেরি হলে ফ্যাক্টরি বায়ার অডিটে "Zero Tolerance" ফেল করে অর্ডার হারায়।',
  },
  {
    id: 'medical',
    stepNo: '২১',
    stepNum: 21,
    group: 'safety_welfare',
    iconKey: 'medical',
    accentClass: 'from-rose-500 to-red-600',
    iconBgClass: 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300',
    badgeTextClass: 'text-rose-700 dark:text-rose-400',
    titleBn: 'মেডিকেল সেন্টার (চিকিৎসা) ও ফ্লোর ফার্স্ট-এইড',
    titleEn: 'Factory Medical Center & Floor First Aid',
    subtitleBn: 'MBBS ডাক্তার রুম, ফ্রি ওষুধ, বেড, প্রতি ফ্লোরে ফার্স্ট-এইড বক্স ও অ্যাম্বুলেন্স',
    subtitleEn: 'MBBS Doctor, Nursing beds, free medicines, floor first-aid kits & ambulance',
    startFromBn: 'বাংলাদেশ শ্রম আইন + কর্মীদের অসুস্থতা বা জরুরি দুর্ঘটনা',
    outputToBn: 'বিনামূল্যে প্রাথমিক চিকিৎসা, জরুরি সেবা, ওষুধ ও হাসপাতাল রেফারেল',
    whatHappensBn:
      'প্রতিটি অনুমোদিত ফ্যাক্টরিতেই আলাদা নিজস্ব **মেডিকেল সেন্টার (MBBS ডাক্তার, নার্স ও নারী/পুরুষ আলাদা বিশ্রাম বেড)** এবং **প্রতিটি ফ্লোরের দেয়ালেই ফার্স্ট-এইড বক্স ও লাল-ব্যাচধারী ফার্স্ট-এইডার** থাকেন। এখানে কর্মীদের ফ্রি ডাক্তারি পরামর্শ ও ওষুধ, স্যুইংয়ে সুই ঢোকা বা কাটিংয়ে হাত কাটার চিকিৎসা, চোখে কেমিক্যাল ছিঁটলে আই-ওয়াশ, প্রেশার-ডায়াবেটিস টেস্ট এবং গুরুতর হলে অ্যাম্বুলেন্সে হাসপাতালে পাঠানো হয়।',
    whatHappensEn:
      'Every factory runs an on-site Medical Center with MBBS doctors, nurses, recovery beds, free medicine, and floor-level First-Aid boxes with ambulance referral.',
    howItWorksStepsBn: [
      '১. ফ্যাক্টরি মেডিকেল সেন্টার: ডাক্তার, ডিপ্লোমা নার্স, প্রেশার/ডায়াবেটিস চেক ও নারী-পুরুষ আলাদা বেড।',
      '২. তাৎক্ষণিক দুর্ঘটনা চিকিৎসা: আঙুলে সুই ঢোকা, হাত কাটা, আয়রন পোড়া বা কেমিক্যালের জন্য জরুরি চিকিৎসা।',
      '৩. প্রতি ফ্লোরে আনলকড ফার্স্ট-এইড বক্স: ব্যান্ডেজ, গজ, অ্যান্টিসেপ্টিক, স্যালাইন ও বার্ন জেল।',
      '৪. অ্যাম্বুলেন্স ও হাসপাতাল চুক্তি: বড় দুর্ঘটনায় কোম্পানির খরচে কাছের হাসপাতালে চিকিৎসা।',
    ],
    howToDoRightBn: [
      'ফ্লোরের ফার্স্ট-এইড বক্সে কখনো তালা ঝোলাবেন না এবং প্রতিদিন মেয়াদোত্তীর্ণ ওষুধ বাদ দিন।',
    ],
    machinesAndToolsBn: [
      'BP Machine, Glucometer, Nebulizer, Oxygen Cylinder & Stretcher',
      'Emergency Eye-Wash Fountain & Chemical Safety Shower',
      'Section First-Aid Kits & 24/7 Standby Factory Ambulance',
    ],
    keyRolesBn: [
      'মেডিকেল অফিসার (MBBS ডাক্তার) ও স্টাফ নার্স / প্যারামেডিক',
      'প্রতি ফ্লোরের লাল-কার্ডধারী প্রশিক্ষিত ফার্স্ট-এইডার টিম',
    ],
    medicalAndSafetyBn:
      'সব সেক্টরের জরুরি চিকিৎসা — স্পিনিংয়ে শ্বাসকষ্টে নেবুলাইজার; ডাইং-ওয়াশে আই-ওয়াশ শাওয়ার; কাটিংয়ে ডিপ-কাট ব্যান্ডেজ; স্যুইংয়ে অ্যান্টিসেপ্টিক-টিটেনাস ড্রেসিং; ফিনিশিংয়ে বার্ন জেল ও ORS।',
    mistakesAndFixBn:
      'ফার্স্ট-এইড বক্স খালি থাকা বা তালা দেওয়া থাকলে জরুরি সময়ে চিকিৎসা দেরি হয়ে বড় ক্ষতি হয়।',
  },
  {
    id: 'child_care',
    stepNo: '২২',
    stepNum: 22,
    group: 'safety_welfare',
    iconKey: 'child_care',
    accentClass: 'from-pink-500 to-rose-500',
    iconBgClass: 'bg-pink-100 dark:bg-pink-950 text-pink-700 dark:text-pink-300',
    badgeTextClass: 'text-pink-700 dark:text-pink-400',
    titleBn: 'চাইল্ড কেয়ার (ডে-কেয়ার) ও মাতৃত্বকালীন যত্ন',
    titleEn: 'Child Care (Day-Care Center) & Maternity Room',
    subtitleBn: 'কর্মজীবী মায়েদের ৬ বছরের নিচের শিশুদের নিরাপদ যত্ন, খাবার ও ব্রেস্টফিডিং রুম',
    subtitleEn: 'Supervised Day-Care for children under 6, cribs, toys, milk/food & lactation room',
    startFromBn: 'কারখানায় কর্মরত মায়েদের ৬ বছরের নিচের শিশুসন্তান',
    outputToBn: 'নিরাপদ পরিবেশে শিশুর যত্ন, খেলাধুলা-পড়াশোনা ও মায়েদের নিশ্চিন্ত কর্মপরিবেশ',
    whatHappensBn:
      'বাংলাদেশ শ্রম আইন (ধারা ৯৪) অনুযায়ী ৪০ বা ততোধিক নারী কর্মী থাকলে প্রতিটি গার্মেন্টস ফ্যাক্টরিতে বাধ্যতামূলক **চাইল্ড কেয়ার / ডে-কেয়ার সেন্টার (Child Care Room)** থাকে। মায়েরা সকালবেলা কাজে আসার সময় নিজের ৬ বছরের নিচের বাচ্চাকে পরিচ্ছন্ন, এসি/ফ্যানযুক্ত দোলনা-খেলনা-বেড সমৃদ্ধ ডে-কেয়ার রুমে দিয়ে নিশ্চিন্তে কাজ করেন। এখানে দক্ষ আয়া (Caregiver) ও নার্স বাচ্চাদের দেখাশোনা, দুধ-খাবার খাওয়ানো, প্রাথমিক অক্ষরজ্ঞান ও মায়েদের কাজের ফাঁকে **ব্রেস্টফিডিং (বুকের দুধ খাওয়ানো)** করার আলাদা প্রাইভেট রুমের ব্যবস্থা থাকে।',
    whatHappensEn:
      'Under Bangladesh Labor Law Sec. 94, factories provide clean, child-safe Day-Care rooms with cribs, toys, trained caregivers, milk/snacks, and private breastfeeding corners for working mothers.',
    howItWorksStepsBn: [
      '১. সকালের রিসিভ ও হেলথ চেক: কর্মজীবী মায়ের কাছ থেকে শিশুর নাম-বয়স রেজিস্টারে লিখে ও হাত ধুয়ে ভেতরে নেওয়া।',
      '২. দোলনা, ঘুম ও খেলাধুলা: নবজাতকের জন্য নরম বেড/দোলনা ও বড় বাচ্চাদের জন্য নিরাপদ নরম খেলনা ও রঙিন ছবি।',
      '৩. সময়মতো খাবার ও ব্রেস্টফিডিং: বাচ্চাদের খিচুড়ি/দুধ/নাস্তা খাওয়ানো এবং নির্দিষ্ট বিরতিতে মায়েরা এসে বুকের দুধ খাওয়ানো।',
      '৪. চিকিৎসক চেকআপ ও ছুটি: ফ্যাক্টরির ডাক্তার-নার্স সপ্তাহে শিশুদের স্বাস্থ্য পরীক্ষা করেন এবং কাজ শেষে মায়ের হাতে তুলে দেওয়া।',
    ],
    howToDoRightBn: [
      'চাইল্ড কেয়ার রুমটি সবসময় নিচতলায় (ফায়ার এক্সিটের কাছে, ধুলো ও মেশিনের শব্দমুক্ত শান্ত জায়গায়) রাখুন।',
      'প্লাস্টিকের ধারালো বা ছোট গিলে ফেলার মতো খেলনা রাখবেন না—সবসময় শিশু-বান্ধব নরম ম্যাট ও ধোয়া যায় এমন খেলনা দিন।',
    ],
    machinesAndToolsBn: [
      'Baby Cribs / Cots, Soft EVA Floor Mats & Safe Educational Toys',
      'Baby Bottle Sterilizer, Refrigerator (দুধ/খাবার সংরক্ষণে) ও Hot Water Dispenser',
      'Private Breastfeeding Lounge & Pediatric Medical Checkup Chart',
    ],
    keyRolesBn: [
      'চাইল্ড কেয়ার ইনচার্জ ও প্রশিক্ষিত ডে-কেয়ার আয়া (Caregivers)',
      'মেডিকেল নার্স / ওয়েলফেয়ার অফিসার',
    ],
    medicalAndSafetyBn:
      'শিশুদের আলাদা ফার্স্ট-এইড ও থার্মোমিটার, স্যাঁতসেঁতে ও ধোঁয়ামুক্ত পরিষ্কার মেঝে, বৈদ্যুতিক সকেটে চাইল্ড-সেফটি কভার, মশা-মুক্ত নেট এবং আলাদা ইমার্জেন্সি ইভাকুয়েশন স্ট্রলার (একসাথে একাধিক শিশু বের করার ট্রলি) রাখা হয়।',
    mistakesAndFixBn:
      'ডে-কেয়ার রুম দোতলা-তিনতলায় রাখলে আগুন বা জরুরি সময়ে ছোট বাচ্চাদের দ্রুত নামানো কঠিন হয়; তাই নিচতলা ও আলাদা নিরাপত্তা ব্যবস্থা বাধ্যতামূলক।',
  },
  {
    id: 'fire_fighter',
    stepNo: '২৩',
    stepNum: 23,
    group: 'safety_welfare',
    iconKey: 'fire_fighter',
    accentClass: 'from-red-600 to-orange-600',
    iconBgClass: 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300',
    badgeTextClass: 'text-red-700 dark:text-red-400',
    titleBn: 'ফায়ার ফাইটার, রেসকিউ ও ইমার্জেন্সি সেফটি টিম',
    titleEn: 'Fire Fighter, Rescue & Emergency Evacuation Team',
    subtitleBn: 'অগ্নিনির্বাপণ, ফায়ার হাইড্র্যান্ট-পাম্প, ধোঁয়া অ্যালার্ম, ফায়ার ড্রিল ও রেসকিউ',
    subtitleEn: 'Fire Brigade, Hydrant/Sprinkler pump, PASS extinguisher, evacuation & drills',
    startFromBn: 'ফ্লোরের স্মোক ডিটেক্টর / ফায়ার অ্যালার্ম বা আকস্মিক শর্ট-সার্কিট',
    outputToBn: 'তাৎক্ষণিক আগুন নেভানো, নিরাপদ পথ দিয়ে সবাইকে বের করা ও উদ্ধার',
    whatHappensBn:
      'গার্মেন্টস ফ্যাক্টরিতে প্রচুর তুলা, কাপড় ও রাসায়নিক থাকায় **ফায়ার সেফটি ও ফায়ার ফাইটার টিম** সবচেয়ে গুরুত্বপূর্ণ জীবনরক্ষাকারী সেকশন। ফ্লোরের প্রতি ১৮%–২০% কর্মী ফায়ার সার্ভিসের প্রশিক্ষণপ্রাপ্ত থাকে—যারা লাল ভেস্ট/হেলমেটধারী **ফায়ার ফাইটার**, হলুদ ভেস্ট **ইভাকুয়েশন (পথ প্রদর্শক)** এবং সবুজ ভেস্ট **রেসকিউ ও ফার্স্ট-এইড** টিম হিসেবে কাজ করে। প্রতি মাসে পুরো ফ্যাক্টরিতে অ্যালার্ম বাজিয়ে **ফায়ার ড্রিল** করা হয়।',
    whatHappensEn:
      'Trained internal Fire Fighters, Evacuation Wardens, and Rescue squads protect the factory with hydrant/sprinkler pumps, PASS extinguishers, smoke detectors, fire doors, and monthly live evacuation drills.',
    howItWorksStepsBn: [
      '১. প্রতিদিনের ফায়ার অডিট: সকালে ফায়ার-পাম্প প্রেসার, হাইড্র্যান্ট, স্প্রিংকলার এবং সব ইমার্জেন্সি এক্সিট দরজা ও সিঁড়ি ফাঁকা আছে কি না চেক করা।',
      '২. অগ্নিনির্বাপণ (PASS পদ্ধতি): আগুন দেখামাত্রই ফায়ার অ্যালার্ম বাজিয়ে শুকনো/ইলেকট্রিক হলে CO2, কাপড় হলে ABC পাউডার বা হোজ-পাইপ পানিতে নেভানো।',
      '৩. নিরাপদ ইভাকুয়েশন: ফ্লোরের হলুদ-ভেস্ট ওয়ার্ডেনরা কর্মীদের চিহ্নিত সবুজ লেন ধরে ৩–৪ মিনিটের মধ্যে নির্ধারিত **Assembly Point**-এ নামিয়ে আনা।',
      '৪. রেসকিউ ও হেল্প-চেক: ফায়ার ফাইটার ও রেসকিউ টিম বাথরুম, স্টোর ও কর্নারে কেউ আটকা পড়েছে কি না খুঁজে স্ট্রেচারে উদ্ধার করে আনা ও হেড-কাউন্ট মিলানো।',
    ],
    howToDoRightBn: [
      'কাজের সময় ফ্লোরের কোনো ফায়ার এক্সিট দরজায় তালা লাগানো রাখা আইনত দণ্ডনীয় অপরাধ—সবসময় Push-Bar ফায়ার ডোর খোলা ও অবাধ রাখুন।',
      'হলুদ আইল (Aisle) লাইন ও ফায়ার এক্সটিংগুইশারের সামনে কখনোই কার্টন বা কাপড়ের বস্তা জমা করবেন না।',
    ],
    machinesAndToolsBn: [
      'UL/FM Fire Hydrant Pump House, Overhead Sprinkler & Fire Hose Reel',
      'ABC Dry Chemical, CO2 & Foam Fire Extinguishers',
      'Addressable Smoke/Heat Detectors, PA Sound System & Emergency Exit Lights',
    ],
    keyRolesBn: [
      'ফায়ার সেফটি অফিসার / EHS ম্যানেজার (সাবেক ফায়ার সার্ভিস অফিসার)',
      'ফায়ার ফাইটার টিম (লাল ভেস্ট) ও পাম্প অপারেটর',
      'ফ্লোর ইভাকুয়েশন লিডার (হলুদ ভেস্ট) ও রেসকিউ টিম (সবুজ ভেস্ট)',
    ],
    medicalAndSafetyBn:
      'ধোঁয়ার ভেতরে ঢুকে উদ্ধার করার জন্য ফায়ার ফাইটারদের কাছে তাপ-প্রতিরোধী ফায়ার স্যুট, BA Set (অক্সিজেন মাস্ক), হেলমেট, গ্লাভস ও কুড়াল-লাইফলাইন থাকে; অ্যাসেম্বলি পয়েন্টে মেডিকেল টিম অক্সিজেন ও স্ট্রেচারসহ প্রস্তুত থাকে।',
    mistakesAndFixBn:
      'বৈদ্যুতিক আগুনে কখনোই পানি বা ফোম দেবেন না (বিদ্যুৎস্পৃষ্ট হতে পারেন)—সেখানে শুধুমাত্র **CO2 অথবা ABC** ব্যবহার করুন; এবং লিফট ব্যবহার না করে শুধু সিঁড়ি দিয়ে নামুন।',
  },
  {
    id: 'security',
    stepNo: '২৪',
    stepNum: 24,
    group: 'safety_welfare',
    iconKey: 'security',
    accentClass: 'from-slate-700 to-slate-900',
    iconBgClass: 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-100',
    badgeTextClass: 'text-slate-700 dark:text-slate-300',
    titleBn: 'সিকিউরিটি টিম, গেট কন্ট্রোল ও C-TPAT নিরাপত্তা',
    titleEn: 'Security Team, Gate Control & C-TPAT Safety',
    subtitleBn: 'মেইন গেট তল্লাশি, ভিজিটর পাস, স্টক চুরি রোধ ও কনটেইনার ৭-পয়েন্ট সিকিউরিটি',
    subtitleEn: 'Gate access control, visitor badges, anti-theft frisking & C-TPAT 7-point check',
    startFromBn: 'কর্মী-ভিজিটর প্রবেশ, কাঁচামাল গাড়ি ও রপ্তানি কনটেইনার লোডিং',
    outputToBn: 'সুরক্ষিত ফ্যাক্টরি ক্যাম্পাস, চুরি-নাশকতামুক্ত পরিবেশ ও C-TPAT পাস',
    whatHappensBn:
      'পুরো ফ্যাক্টরির সীমানা, সম্পদ, কর্মী ও রপ্তানি পণ্যের নিরাপত্তা নিশ্চিত করে **সিকিউরিটি টিম**। মেইন গেটে আইডি কার্ড ও হ্যান্ড মেটাল ডিটেক্টরে তল্লাশি (কর্মীদের সাথে পিন, ব্লেড, ম্যাচ বা মাদক না ঢোকে), বাইরের অতিথিদের রেজিস্টার-ভিজিটর পাস দেওয়া, চালান মিলিয়ে মালামাল ঢোকা-বের হওয়া চেক করা, রাতের টহল (Patrolling) এবং আমেরিকান বায়ারদের **C-TPAT** নিয়মে কনটেইনারের ৭-পয়েন্ট ইন্সপেকশন ও সিল নম্বর যাচাই সিকিউরিটির কাজ।',
    whatHappensEn:
      'Security guards verify staff IDs, conduct metal scans at gates to block sharp tools/contraband, manage visitor logs, monitor CCTV, patrol nights, and conduct 7-point C-TPAT container security checks.',
    howItWorksStepsBn: [
      '১. গেট এক্সেস ও মেটাল চেক: আইডি কার্ড স্ক্যান ও নারী গার্ড দিয়ে নারী কর্মীদের এবং পুরুষ গার্ড দিয়ে পুরুষদের শালীন নিরাপত্তা তল্লাশি।',
      '২. ভিজিটর ও ভেহিকেল গেট-পাস: অনুমোদন ছাড়া বাইরের কেউ যেন প্রোডাকশন ফ্লোরে না ঢোকে তা নিশ্চিত করে আলাদা ভিজিটর ব্যাজ দেওয়া।',
      '৩. চালান ও গেট-পাস ম্যাচিং: ট্রাক থেকে কত রোল কাপড় ঢুকল ও কত কার্টন বের হলো তার গেট-রেজিস্টার এন্ট্রি।',
      '৪. C-TPAT ৭-পয়েন্ট কনটেইনার চেক: শিপমেন্টের কনটেইনারে কোনো লুকানো বস্তু/মাদক/ছিদ্র আছে কি না ৭টি পয়েন্ট পরীক্ষা করে ছবি ও সিল লক করা।',
    ],
    howToDoRightBn: [
      'তল্লাশির সময় সবসময় নারী কর্মীদের জন্য আলাদা বন্ধ স্ক্রিন রুমে শুধুমাত্র নারী সিকিউরিটি গার্ড দিয়ে সম্মানজনকভাবে চেক করুন।',
      'কনটেইনার লোডিং এলাকায় সবসময় ব্যারিয়ার ও তালা-চাবি সিকিউরিটি ইনচার্জের নিয়ন্ত্রণে রাখুন।',
    ],
    machinesAndToolsBn: [
      'Hand-Held Metal Detector, Walk-Through Archway Gate & Convex Inspection Mirror',
      'CCTV Monitor Control Room, Walkie-Talkie & Guard Tour Watch',
      'Visitor Gate Pass & C-TPAT Bolt Seal Logbook',
    ],
    keyRolesBn: [
      'চিফ সিকিউরিটি অফিসার (সাবেক সামরিক/পুলিশ কর্মকর্তা) ও সুপারভাইজার',
      'পুরুষ ও নারী সিকিউরিটি গার্ড এবং CCTV কন্ট্রোল রুম অপারেটর',
    ],
    medicalAndSafetyBn:
      'গেটের সামনে অ্যাম্বুলেন্স ও ফায়ার সার্ভিসের গাড়ি ঢোকার রাস্তা সবসময় ফাঁকা রাখা, গার্ডদের নাইট-ডিউটির জন্য রিফ্লেক্টিভ জ্যাকেট-টর্চ-ছাতা এবং গেট পোস্টে প্রাথমিক ফার্স্ট-এইড রাখা হয়।',
    mistakesAndFixBn:
      'ভুয়া গেট-পাস বা অনুমতিহীন ভিজিটর ভেতরে ঢুকলে বায়ার অডিট (C-TPAT / Disney / Walmart) সাথে সাথে বাতিল হয় ও বড় নিরাপত্তা ঝুঁকি তৈরি হয়।',
  },
  {
    id: 'canteen_water',
    stepNo: '২৫',
    stepNum: 25,
    group: 'safety_welfare',
    iconKey: 'canteen_water',
    accentClass: 'from-lime-600 to-emerald-700',
    iconBgClass: 'bg-lime-100 dark:bg-lime-950 text-lime-700 dark:text-lime-300',
    badgeTextClass: 'text-lime-700 dark:text-lime-400',
    titleBn: 'ক্যান্টিন, ডাইনিং হল ও বিশুদ্ধ খাবার পানি',
    titleEn: 'Canteen, Dining Hall & Safe Drinking Water',
    subtitleBn: 'স্বাস্থ্যকর রান্না-ডাইনিং, RO/UV বিশুদ্ধ পানি প্ল্যান্ট ও স্যানিটেশন হাইজিন',
    subtitleEn: 'Hygienic Dining Hall, Canteen kitchen, RO/UV drinking water plant & sanitation',
    startFromBn: 'শ্রমিক-কর্মচারীদের টিফিন, দুপুরের খাবার ও নিরাপদ পানির চাহিদা',
    outputToBn: 'জীবাণুমুক্ত ডাইনিং, গরম-স্বাস্থ্যকর খাবার ও ল্যাব-টেস্টেড RO/UV পানি',
    whatHappensBn:
      'ফ্যাক্টরিতে হাজার হাজার কর্মীর স্বাস্থ্য ভালো রাখতে **ক্যান্টিন, ডাইনিং হল এবং RO/UV বিশুদ্ধ খাবার পানি প্ল্যান্ট** থাকে (শ্রম আইন ধারা ৯২ অনুযায়ী ১০০+ কর্মী থাকলে ডাইনিং ও ২৫০+ হলে ক্যান্টিন বাধ্যতামূলক)। এখানে পরিষ্কার টেবিল-বেঞ্চে খাবার ব্যবস্থা, খাবার গরম করার স্টিম হিটার/ওভেন, ক্যান্টিনে কম দামে পুষ্টিকর নাস্তা-দুপুরের খাবার এবং প্রতি ফ্লোরে জীবাণুমুক্ত ঠান্ডা-স্বাভাবিক RO+UV বিশুদ্ধ খাবার পানি ও হ্যান্ড-ওয়াশ বেসিন নিশ্চিত করা হয়।',
    whatHappensEn:
      'Factories operate clean Dining Halls, subsidized Canteens, and RO/UV purified drinking water stations per Labor Law, keeping food hygienic and drinking water regularly lab-tested.',
    howItWorksStepsBn: [
      '১. RO/UV ওয়াটার প্ল্যান্ট: কারখানার প্রতিটি ফ্লোরের খাবার পানির ট্যাপে রিভার্স অসমোসিস ও UV দিয়ে জীবাণুমুক্ত পানি সরবরাহ ও মাসে ১ বার মাইক্রোবায়োলজিক্যাল টেস্ট।',
      '২. ক্যান্টিন রান্নাঘর ও হাইজিন: ক্যান্টিন বাবুর্চি-পরিবেশনকারীদের হেড-ক্যাপ, মাস্ক, গ্লাভস পরে খাবার রান্না ও কাঁচা-রান্না করা খাবার আলাদা রাখা।',
      '৩. ডাইনিং ব্যবস্থাপনা: কর্মীদের বাড়ি থেকে আনা টিফিন রাখার হুক/শেলফ, হাত ধোয়ার সাবান-বেসিন ও পর্যাপ্ত ফ্যান-বসার ব্যবস্থা।',
      '৪. পরিচ্ছন্নতা ও ওয়াশরুম স্যানিটেশন: নারী-পুরুষ আলাদা পরিচ্ছন্ন টয়লেট, স্যানিটারি ন্যাপকিন ডিসপেন্সার ও প্রতিদিন ক্লিনিং শিডিউল।',
    ],
    howToDoRightBn: [
      'ক্যান্টিন বা ডাইনিংয়ের খাবার কখনোই খোলা রাখবেন না—ফুড-গ্রেড নেট/কাঁচের শোকেসে ঢেকে রাখুন।',
      'প্রতি ৩ মাসে একবার ক্যান্টিন কর্মীদের মেডিকেল ও স্কিন হেলথ চেকআপ করান যেন খাদ্যে সংক্রমণ না ছড়ায়।',
    ],
    machinesAndToolsBn: [
      'Industrial RO + UV Water Purifier Plant & Stainless Steel Water Coolers',
      'Steam Food Warmer, Fly-Catcher UV Trap & Commercial Kitchen Exhaust',
      'Digital TDS / Water Purity Tester & Washroom Hygiene Log',
    ],
    keyRolesBn: [
      'ক্যান্টিন ও হাইজিন কমিটি (শ্রমিক ও HR প্রতিনিধি)',
      'ক্যান্টিন ম্যানেজার, শেফ ও পরিবেশনকারী',
      'পানি প্ল্যান্ট অপারেটর, ক্লিনার, সুইপার ও হাইজিন সুপারভাইজার',
    ],
    medicalAndSafetyBn:
      'ফুড-পয়জনিং বা ডায়রিয়া ঠেকাতে ফ্যাক্টরির ডাক্তার প্রতি সপ্তাহে খাবার ও পানির মান পরীক্ষা করেন; ক্যান্টিন রান্নাঘরে গ্যাস সিলিন্ডারের বাইরে সেফটি ভাল্ভ, ফায়ার ব্ল্যাঙ্কেট ও বার্ন ফার্স্ট-এইড বক্স থাকে।',
    mistakesAndFixBn:
      'ড্রিংকিং ওয়াটার ট্যাঙ্ক পরিষ্কার না করলে বা পানিতে জীবাণু/আয়রন থাকলে কর্মীরা অসুস্থ হয়ে গণ-অনুপস্থিতি ঘটে ও বায়ার কমপ্লায়েন্স অডিটে নন-কমপ্লায়েন্স (NC) আসে।',
  },
];
