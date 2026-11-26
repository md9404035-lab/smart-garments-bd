export type AtoZSectionId =
  | 'all'
  | 'all_garments'
  | 'workflow'
  | 'departments'
  | 'career_paths'
  | 'golden_rules'
  | 'materials'
  | 'production'
  | 'quality'
  | 'ie_commercial'
  | 'glossary';

export interface WorkflowStepA2Z {
  step: number;
  titleBn: string;
  titleEn: string;
  ownerBn: string;
  durationHint: string;
  keyActionBn: string;
  correctWayBn: string;
  mistakeRiskBn: string;
  deliverableBn: string;
}

export interface RoleDutyBreakdown {
  roleTitleBn: string;
  dutyBn: string;
}

export interface DepartmentRoleA2Z {
  id: string;
  nameBn: string;
  nameEn: string;
  hierarchyPathBn: string;
  handoffPathBn: string;
  keyRolesBn: string;
  dailyResponsibilityBn: string;
  roleBreakdowns: RoleDutyBreakdown[];
  howToDoRightBn: string[];
  commonMistakeBn: string;
  kpiMetrics: string;
}

export interface CareerLadderPath {
  id: string;
  trackBn: string;
  trackEn: string;
  stepsBn: string[];
  requiredSkillBn: string;
  nextGrowthTipBn: string;
}

export interface FloorGoldenRule {
  sectionBn: string;
  rightWayBn: string;
  wrongWayBn: string;
}

export interface StitchIsoClass {
  isoClass: string;
  nameBn: string;
  nameEn: string;
  threads: string;
  usageBn: string;
  machineNoteBn: string;
}

export interface YarnFabricTrimsRow {
  categoryBn: string;
  codeOrSpec: string;
  detailsBn: string;
  usageNoteBn: string;
}

export interface ProcessSpecA2Z {
  stageBn: string;
  stageEn: string;
  standardParams: string;
  criticalChecksBn: string;
  rejectRiskBn: string;
}

export interface QualityDefectGroup {
  severityBn: string;
  severityEn: string;
  tone: 'rose' | 'amber' | 'slate';
  aqlStandard: string;
  examplesBn: string;
  actionBn: string;
}

export interface AqlSampleRow {
  lotSize: string;
  sampleCode: string;
  sampleQty: number;
  aql15AccRej: string;
  aql25AccRej: string;
  aql40AccRej: string;
}

export interface FormulaCardA2Z {
  id: string;
  titleBn: string;
  titleEn: string;
  formula: string;
  exampleBn: string;
  category: 'IE & Line' | 'Fabric & Carton' | 'Costing & L/C';
}

export interface GlossaryTermA2Z {
  term: string;
  fullForm: string;
  letter: string;
  meaningBn: string;
  floorTipBn: string;
}

export const ORDER_TO_SHIPMENT_14_STEPS: WorkflowStepA2Z[] = [
  {
    step: 1,
    titleBn: 'বায়ার এনকোয়ারি ও টেক প্যাক গ্রহণ',
    titleEn: 'Buyer Inquiry & Tech Pack Receive',
    ownerBn: 'মার্চেন্ডাইজার ও প্যাটার্ন মাস্টার',
    durationHint: 'Day 1–2',
    keyActionBn: 'বায়ারের টেক প্যাক, স্টাইল স্কেচ, ফেব্রিক কোয়ালিটি (GSM), প্রিন্ট/এমব্রয়ডারি আর্টওয়ার্ক, মেজারমেন্ট ও BOM খুঁটিয়ে পড়া।',
    correctWayBn: 'টেক প্যাকের প্রতিটি পাতা প্যাটার্ন মাস্টার ও IE-র সাথে বসে পড়ে সব লুকানো প্রসেস, বিশেষ ফোল্ডার ও শ্রিঙ্কেজ শর্ত নোট করে নিন।',
    mistakeRiskBn: 'ভালোভাবে টেক প্যাক না পড়লে কস্টিংয়ে প্রিন্ট/ওয়াশ/বিশেষ ট্রিমসের দাম বাদ পড়ে ফ্যাক্টরির লোকসান হয়।',
    deliverableBn: 'BOM ও Consumption Sheet'
  },
  {
    step: 2,
    titleBn: 'প্রাথমিক কস্টিং ও FOB দর পাঠানো',
    titleEn: 'Initial Costing & FOB Quotation',
    ownerBn: 'মার্চেন্ডাইজিং ও IE',
    durationHint: 'Day 2–4',
    keyActionBn: 'কাপড় খরচ + ট্রিমস/অ্যাক্সেসরিজ + CM (Cost of Making) + প্রিন্ট/ওয়াশ + কমার্শিয়াল খরচ যোগ করে প্রতি পিস বা ডজন FOB দাম ঠিক করা।',
    correctWayBn: 'মিনি-মার্কার থেকে আসল কাপড়ের ওজন (Kg/Yds), ৫–৮% ওয়েস্টেজ এবং IE থেকে SMV-ভিত্তিক সঠিক CM নিন।',
    mistakeRiskBn: 'অনুমান করে কনজাম্পশন ধরলে বাল্ক অর্ডারে কাপড় শর্ট পড়ে বা দামে পোষায় না।',
    deliverableBn: 'Approved Cost Sheet'
  },
  {
    step: 3,
    titleBn: 'ডেভেলপমেন্ট, প্রোটো, ফিট ও SMS স্যাম্পল',
    titleEn: 'Proto, Fit & SMS Sampling',
    ownerBn: 'প্যাটার্ন মাস্টার ও স্যাম্পল রুম',
    durationHint: 'Day 5–14',
    keyActionBn: 'প্রথমে Proto (অ্যাভেলেবেল কাপড়ে ডিজাইন বোঝা), তারপর Fit (মডেলের গায়ে বডি ফিট) এবং SMS (Salesman Sample) বানিয়ে বায়ারের কমেন্ট নেওয়া।',
    correctWayBn: 'স্যাম্পল পাঠানোর আগে নিজেরা ১০০% মেজারমেন্ট, স্টিচ SPI ও ফিনিশিং চেক করে স্যাম্পল ট্যাগ লাগান এবং ছবি তুলে রাখুন।',
    mistakeRiskBn: 'ভুল মেজারমেন্টের ফিট স্যাম্পল পাঠালে বায়ারের কাছে ২–৩ বার রি-সাবমিট করতে গিয়ে শিপমেন্টের সময় কমে যায়।',
    deliverableBn: 'Buyer Fit Approval'
  },
  {
    step: 4,
    titleBn: 'অর্ডার কনফার্ম (PO) ও Master L/C খোলা',
    titleEn: 'PO Confirmation & Master L/C Open',
    ownerBn: 'মার্চেন্ডাইজিং ও কমার্শিয়াল',
    durationHint: 'Day 15–18',
    keyActionBn: 'বায়ারের কাছ থেকে পাকা PO, কালার-সাইজ ব্রেকডাউন ও শিপমেন্ট ডেট অনুযায়ী Master L/C সংগ্রহ ও TNA ক্যালেন্ডার তৈরি করা।',
    correctWayBn: 'PO-এর পিস সংখ্যা, প্যাকিং রেশিও, শিপমেন্ট ডেট এবং L/C-এর পোর্ট ও নাম বানান অক্ষরে অক্ষরে মিলিয়ে নিন।',
    mistakeRiskBn: 'L/C বানান বা ডেট ভুল থাকলে রপ্তানির পর ব্যাংক ডলার পেমেন্ট আটকে দেয় (Bank Discrepancy)।',
    deliverableBn: 'Master L/C ও TNA Plan'
  },
  {
    step: 5,
    titleBn: 'ল্যাব ডিপ, স্ট্রাইক-অফ ও B2B L/C বুকিং',
    titleEn: 'Lab Dip, Strike-off & B2B L/C Booking',
    ownerBn: 'মার্চেন্ডাইজিং ও পারচেজ',
    durationHint: 'Day 18–28',
    keyActionBn: 'প্যান্টোন কোড অনুযায়ী ল্যাব ডিপ (A/B/C), প্রিন্ট/এমব্রয়ডারি স্ট্রাইক-অফ অনুমোদন নিয়ে Back-to-Back L/C-তে সুতা, কাপড় ও ট্রিমস বুকিং।',
    correctWayBn: 'বাল্কে ব্যবহারের আগেই সব ট্রিমসের ফিজিক্যাল সোয়াচ দিয়ে ট্রিমস কার্ড বানিয়ে বায়ারের অনুমোদন নিন ও MOQ/অতিরিক্ত ৩% দিয়ে বুকিং দিন।',
    mistakeRiskBn: 'ঠিক সময়ে ল্যাব ডিপ পাস না হলে ডাইং মিল কাপড় দিতে দেরি করে এবং পুরো লাইন বসে থাকে।',
    deliverableBn: 'Approved Swatches ও PI'
  },
  {
    step: 6,
    titleBn: 'কাপড় ইন-হাউজ ও ৪-পয়েন্ট কোয়ালিটি চেক',
    titleEn: 'Fabric In-House & 4-Point Inspection',
    ownerBn: 'ফ্যাব্রিক স্টোর ও IQC',
    durationHint: 'Day 30–40',
    keyActionBn: 'রোল রিসিভ করে ১০%–১০০% ৪-পয়েন্ট মেশিন চেক, GSM চেক, ওয়াশ শ্রিঙ্কেজ টেস্ট ও শেড ব্যান্ডিং (Lot/Roll অনুযায়ী A/B/C আলাদা করা)।',
    correctWayBn: 'প্রতিটি ডাই-লটের ওয়াশ শ্রিঙ্কেজ টেস্ট করে CAD প্যাটার্ন মাস্টারকে দিন এবং D65 আলোতে শেড ব্যান্ড মিলিয়ে র‍্যাকে রাখুন।',
    mistakeRiskBn: 'চেক ছাড়া কাটিংয়ে কাপড় দিলে সেলাইয়ের পর সাইজ ছোট হয়ে যায়, ফুটো বের হয় বা এক বডিতে দুই রঙের শেড পড়ে।',
    deliverableBn: 'Shade Band ও 4-Point Report'
  },
  {
    step: 7,
    titleBn: 'PP স্যাম্পল অনুমোদন ও PP মিটিং',
    titleEn: 'PP Sample Approval & PP Meeting',
    ownerBn: 'মার্চেন্ডাইজার, QC, প্রোডাকশন, কাটিং, মেকানিক',
    durationHint: 'Day 40–44',
    keyActionBn: 'আসল বাল্ক কাপড়, রঙ ও আসল ট্রিমস দিয়ে PP (Pre-Production) স্যাম্পল বায়ার অনুমোদন নিয়ে সব সেকশন প্রধানদের সাথে PP মিটিং করা।',
    correctWayBn: 'PP মিটিংয়ে ঝুঁকিপূর্ণ সেলাই, বিশেষ ফোল্ডার, প্রিন্ট/ওয়াশ টলারেন্স লিখিতভাবে নোট করুন এবং স্যুইং লাইন ও QC টেবিলে Gold Seal PP স্যাম্পল রাখুন।',
    mistakeRiskBn: 'অনুমোদিত PP স্যাম্পল ছাড়া বাল্ক কাটিং-স্যুইং শুরু করলে পুরো অর্ডার বায়ার বাতিল করতে পারে।',
    deliverableBn: 'Signed Gold Seal PP Sample'
  },
  {
    step: 8,
    titleBn: 'ক্যাড মার্কার, কাপড় রিল্যাক্স ও কাটিং',
    titleEn: 'CAD Marker, Relaxation & Cutting',
    ownerBn: 'CAD ও কাটিং মাস্টার',
    durationHint: 'Day 45–50',
    keyActionBn: 'নিট/লাইক্রা কাপড় ২৪–৪৮ ঘণ্টা রিল্যাক্স করে মার্কার এফিশিয়েন্সি অনুযায়ী স্প্রেডিং, কাটিং, প্যানেল চেক, নাম্বারিং স্টিকার ও বান্ডেলিং করা।',
    correctWayBn: 'স্প্রেড করার সময় কোনো টান রাখবেন না; প্রতি প্যানেলে সঠিক বান্ডেল স্টিকার দিন এবং কাটিং পিসগুলো প্যাটার্ন দিয়ে টপ-মিডল-বটম চেক করুন।',
    mistakeRiskBn: 'ভুল নাম্বারিং বা আলাদা লটের কাপড় মিশলে স্যুইং ফ্লোরে এক পোশাকে দুরকম শেড (Shading Defect) হয়।',
    deliverableBn: 'Checked & Numbered Bundles'
  },
  {
    step: 9,
    titleBn: 'প্রিন্টিং, এমব্রয়ডারি ও ফিউজিং প্রসেস',
    titleEn: 'Printing, Embroidery & Fusing',
    ownerBn: 'প্রিন্ট, এমব্রয়ডারি ও ফিউজিং টিম',
    durationHint: 'Day 50–54',
    keyActionBn: 'কাট প্যানেলে প্রিন্ট (১৬০°C কিউরিং) বা এমব্রয়ডারি এবং কলার-কাফ-প্লাকেটে ফিউজিং করে ১০০% প্যানেল QC পাস করানো।',
    correctWayBn: 'প্রিন্টের পর ওয়াশ ও ক্রকিং টেস্ট করুন; ফিউজিং মেশিনে থার্মাল স্ট্রিপ দিয়ে আসল তাপমাত্রা ও বন্ড-স্ট্রেংথ পরীক্ষা করুন।',
    mistakeRiskBn: 'কম কিউরিং করলে প্রথম ধোয়াতেই প্রিন্ট উঠে যায়; কম তাপে ফিউজিং করলে কলারে ফোসকা (Bubble) পড়ে।',
    deliverableBn: 'Passed Printed & Fused Panels'
  },
  {
    step: 10,
    titleBn: 'লাইন লেআউট, ইনপুট ও স্যুইং প্রোডাকশন',
    titleEn: 'Line Balancing & Sewing Production',
    ownerBn: 'PM, সুপারভাইজার, IE, মেকানিক, লাইন QC',
    durationHint: 'Day 55–68',
    keyActionBn: 'OB অনুযায়ী মেশিন ও মেকানিকাল অ্যাটাচমেন্ট বসিয়ে প্রথম পিস আউটপুট চেক করে লাইন চালানো; প্রতি ২ ঘণ্টায় ট্রাফিক লাইট QC ও এন্ড-লাইন চেক।',
    correctWayBn: 'ইনপুট থেকে এন্ড-লাইন পর্যন্ত একটানা বান্ডেল নম্বর বজায় রাখুন, ভাঙা সুই রেজিস্টার মানুন ও বটলনেক পয়েন্টে সাপোর্ট দিন।',
    mistakeRiskBn: 'মেশিন টাইমিং/টেনশন ঠিক না থাকলে স্কিপ স্টিচ, পাকারিং, নিডেল কাট ও হাই DHU% তৈরি হয়।',
    deliverableBn: 'Stitched Goods (DHU < 2.5%)'
  },
  {
    step: 11,
    titleBn: 'গার্মেন্টস ওয়াশিং ও শেড কনসিস্টেন্সি',
    titleEn: 'Garment Washing & Hydro/Dry',
    ownerBn: 'ওয়াশ মাস্টার ও ওয়াশ QC',
    durationHint: 'Day 68–72',
    keyActionBn: 'অনুমোদিত ওয়াশ স্ট্যান্ডার্ড অনুযায়ী এনজাইম, স্টোন, সিলিকন সফটেনার বা ডেনিম লেজার/হুইস্কার ওয়াশ এবং ড্রায়িং।',
    correctWayBn: 'ব্যাচে যাওয়ার আগে ছোট পাইলট টেস্ট করে শ্রিঙ্কেজ ও শেড মিলিয়ে নিন এবং ওয়াশ শেড ব্যান্ড তৈরি করুন।',
    mistakeRiskBn: 'তাপমাত্রা বা কেমিক্যাল বেশি হলে কাপড় ফেটে যায় বা সাদা পপলিন/রিব হলদে হয়ে যায়।',
    deliverableBn: 'Washed & Dried Garments'
  },
  {
    step: 12,
    titleBn: 'ফিনিশিং, আয়রনিং ও নিডেল ডিটেকশন',
    titleEn: 'Finishing, Pressing & Metal Detection',
    ownerBn: 'ফিনিশিং ইনচার্জ ও ফিনিশিং QC',
    durationHint: 'Day 72–76',
    keyActionBn: 'থ্রেড ট্রিমিং/সাকিং, স্পট রিমুভ, স্টিম আয়রন, কেয়ার/সাইজ/হ্যাংট্যাগ লাগানো, ১০০% ফিনিশিং QC, নিডেল ডিটেক্টর পাস ও পলি-প্যাকিং।',
    correctWayBn: '১.০ বা ১.২ মিমি ফেরাস কার্ড দিয়ে প্রতি ঘণ্টায় মেটাল ডিটেক্টর চেক করুন এবং ভাঁজ করার আগে পোশাক সম্পূর্ণ শুকিয়ে ঠান্ডা করুন।',
    mistakeRiskBn: 'ভেজা কাপড় পলি করলে ছাতা (Mold/Fungus) ধরে এবং ভাঙা সুই থেকে গেলে পুরো ক্রেতার লট ক্লেইম হয়।',
    deliverableBn: 'Polypacked & Metal-Free Goods'
  },
  {
    step: 13,
    titleBn: 'কার্টন প্যাকিং ও ফাইনাল AQL অডিট',
    titleEn: 'Carton Packing & Final AQL 2.5 Audit',
    ownerBn: 'প্যাকিং ইনচার্জ ও বায়ার QA',
    durationHint: 'Day 76–78',
    keyActionBn: 'প্যাকিং লিস্ট অনুযায়ী Solid/Ratio কার্টনিং, বারকোড স্টিকারিং, কার্টন ওজন যাচাই ও বায়ার QA দ্বারা AQL ২.৫ ইন্সপেকশন।',
    correctWayBn: 'বায়ার অডিটের আগে নিজেরা প্রি-ফাইনাল অডিট (100% carton check) করে AQL সীমার নিচে ডিফেক্ট নিশ্চিত করুন।',
    mistakeRiskBn: 'কার্টনে পিস কম-বেশি হলে (Shortage) বা মেজর ডিফেক্ট AQL ছাড়ালে অডিট ফেল হয়ে রি-ইন্সপেকশন চার্জ লাগে।',
    deliverableBn: 'Passed Final Inspection Certificate'
  },
  {
    step: 14,
    titleBn: 'পোর্ট ডেলিভারি, শিপমেন্ট ও পেমেন্ট',
    titleEn: 'Ex-Factory Dispatch & Export Payment',
    ownerBn: 'কমার্শিয়াল ও লজিস্টিক্স',
    durationHint: 'Day 79–85',
    keyActionBn: 'কাস্টমস UD/EXP, ইনভয়েস, প্যাকিং লিস্ট প্রস্তুত করে চট্টগ্রাম পোর্ট/এয়ারপোর্টে কার্গো লোডিং ও B/L নিয়ে ব্যাংকে জমা দেওয়া।',
    correctWayBn: 'সব শিপিং ডকুমেন্টস Master L/C-এর শর্ত অনুযায়ী ৩ বার ক্রস-চেক করে নির্ধারিত সময়ের মধ্যে ব্যাংকে সাবমিট করুন।',
    mistakeRiskBn: 'দেরি শিপমেন্ট হলে এয়ার-ফ্রেইট জরিমানা অথবা ডিস্কাউন্ট কাটতে পারে।',
    deliverableBn: 'Export Proceeds Realized'
  }
];

export const GARMENTS_DEPARTMENTS: DepartmentRoleA2Z[] = [
  {
    id: 'merchandising',
    nameBn: '০১. মার্চেন্ডাইজিং সেকশন (Merchandising)',
    nameEn: 'Buyer Coordination, Costing & Material Booking',
    hierarchyPathBn: 'Trainee → Asst. Merchandiser → Merchandiser → Sr. Merchandiser → Manager → DGM / GMM',
    handoffPathBn: 'বায়ার টেক প্যাক → কস্টিং ও স্যাম্পল → B2B L/C বুকিং → স্টোর ও প্রোডাকশন → শিপমেন্ট',
    keyRolesBn: 'GMM, Merchandising Manager, Sr. Merchandiser, Asst. Merchandiser',
    dailyResponsibilityBn: 'বায়ারের কাছ থেকে অর্ডার আনা থেকে শুরু করে স্যাম্পল পাস, কাপড়-ট্রিমস কেনা, TNA ফলোআপ ও সময়মতো শিপমেন্ট নিশ্চিত করা।',
    roleBreakdowns: [
      { roleTitleBn: 'GMM / Manager', dutyBn: 'বায়ারের সাথে মূল দাম (FOB) নেগোসিয়েশন, ফ্যাক্টরি ক্যাপাসিটি বুকিং ও বড় সমস্যা সমাধান।' },
      { roleTitleBn: 'Sr. Merchandiser', dutyBn: 'কস্টিং, BOM, Back-to-Back L/C বুকিং ও ল্যাব ডিপ / PP স্যাম্পল অনুমোদন নেওয়া।' },
      { roleTitleBn: 'Asst. Merchandiser', dutyBn: 'স্যাম্পল রিকোয়েস্ট শিট, ট্রিমস কার্ড তৈরি, ফ্যাক্টরি ফ্লোর ফলোআপ ও কুরিয়ার ট্র্যাকিং।' }
    ],
    howToDoRightBn: [
      'কোনো মৌখিক কথায় ভরসা না করে বায়ারের সব পরিবর্তন ইমেইলে লিখিত অনুমোদন নিন',
      'বুকিং দেওয়ার আগে স্টোরে বিদ্যমান অতিরিক্ত কাপড়-সুতা (Leftover) ও সঠিক ওয়েস্টেজ % যাচাই করুন',
      'PP মিটিংয়ের ৭ দিন আগে থেকেই সব ট্রিমস ও বাল্ক কাপড় স্টোরে আছে কিনা TNA দিয়ে চেক করুন'
    ],
    commonMistakeBn: 'ভুল কনজাম্পশন বা লেট বুকিং দিলে পুরো ফ্যাক্টরি লাইন বন্ধ থাকে এবং এয়ার-শিপমেন্ট লস হয়।',
    kpiMetrics: 'OTD >= 98% · Cost Variance <= 2%'
  },
  {
    id: 'cad-pattern',
    nameBn: '০২. ক্যাড ও প্যাটার্ন সেকশন (CAD & Pattern)',
    nameEn: 'Pattern Drafting, Shrinkage, Grading & Marker',
    hierarchyPathBn: 'Helper/Tracer → Jr. CAD Operator → CAD/Pattern Maker → Pattern Master → Chief Pattern Master',
    handoffPathBn: 'বায়ার Spec ও Shrinkage রিপোর্ট → ডিজিটাল প্যাটার্ন ও গ্রেডিং → মিনি/বাল্ক মার্কার → কাটিং টেবিল',
    keyRolesBn: 'Chief Pattern Master, Pattern Master, CAD Operator, Marker Planner',
    dailyResponsibilityBn: 'পোশাকের সঠিক ফিট ও মাপ বজায় রেখে কাপড়ের শ্রিঙ্কেজ অনুযায়ী প্যাটার্ন, সাইজ গ্রেডিং ও সর্বনিম্ন কাপড় খরচের মার্কার বানানো।',
    roleBreakdowns: [
      { roleTitleBn: 'Chief / Pattern Master', dutyBn: 'প্রোটো ও ফিট স্যাম্পলের ব্লক প্যাটার্ন তৈরি, বায়ার ফিট কমেন্ট অনুযায়ী শেপ/আর্মহোল কারেকশন।' },
      { roleTitleBn: 'CAD Operator', dutyBn: 'কম্পিউটারে (Lectra/Gerber) প্যাটার্ন ডিজিটাইজ, XS–3XL গ্রেডিং ও সঠিক নচ-অ্যালাউন্স বসানো।' },
      { roleTitleBn: 'Marker Planner', dutyBn: 'সব সাইজ সাজিয়ে ৮২%–৯০% এফিশিয়েন্ট কাটিং মার্কার ও প্লটার প্রিন্ট বের করা।' }
    ],
    howToDoRightBn: [
      'বাল্ক মার্কার বানানোর আগে IQC ল্যাব থেকে আসা ওই লটের আসল ওয়াশ শ্রিঙ্কেজ % অবশ্যই প্যাটার্নে যোগ করুন',
      'প্লাকেটের কেন্দ্র, পকেট প্লেসমেন্ট ও শোল্ডার জয়েন্টে পরিষ্কার নচ (Notch) মার্ক রাখুন',
      'কাপড়ের ন্যাপ/একমুখী প্রিন্ট থাকলে মার্কার "One-Way" ডিরেকশনে সেট করুন (নইলে বডির রঙ উল্টো দেখাবে)'
    ],
    commonMistakeBn: 'ভুল শ্রিঙ্কেজ ধরলে বা গ্রেডিং ভুলে গেলে সেলাইয়ের পর পুরো ব্যাচের মাপ টলারেন্সের বাইরে চলে যায়।',
    kpiMetrics: 'Marker Efficiency 82%–90% · Fit Pass 1st Time'
  },
  {
    id: 'sample-room',
    nameBn: '০৩. স্যাম্পল রুম (Sample Section)',
    nameEn: 'Proto, Fit, Size-Set, SMS, PP & TOP Samples',
    hierarchyPathBn: 'Sample Helper → Sampleman → Sr. Sampleman → Sample Master → Sample In-Charge',
    handoffPathBn: 'স্যাম্পল রিকোয়েস্ট + প্যাটার্ন + ট্রিমস কার্ড → কাটিং ও সেলাই → আয়রন ও Sample QC → বায়ার কুরিয়ার',
    keyRolesBn: 'Sample In-Charge, Sample Master, Sampleman, Sample QC, Sample Iron Man',
    dailyResponsibilityBn: 'বাল্ক অর্ডার শুরু হওয়ার আগে সব ধরনের বায়ার স্যাম্পল আসল কন্সট্রাকশন, সঠিক SPI ও নির্ভুল মেজারমেন্টে তৈরি করা।',
    roleBreakdowns: [
      { roleTitleBn: 'Sample In-Charge / Master', dutyBn: 'রিকোয়েস্ট বুঝে স্যাম্পলম্যানদের কাজ ভাগ করে দেওয়া, জরুরি ডেডলাইন মেলানো এবং বায়ার কমেন্ট বোঝানো।' },
      { roleTitleBn: 'Sampleman', dutyBn: 'নিজেই পুরো পোশাক (SNLS, Overlock, Flatlock সব মেশিন চালিয়ে) পরিচ্ছন্নভাবে সেলাই করা।' },
      { roleTitleBn: 'Sample QC', dutyBn: 'মার্চেন্ডাইজারের হাতে দেওয়ার আগে মেজারমেন্ট, সিম অ্যালাউন্স, প্রিন্ট ও লেবেল পজিশন ১০০% চেক করা।' }
    ],
    howToDoRightBn: [
      'PP স্যাম্পল বানানোর সময় বাল্ক ফ্লোরের আসল মেশিন, ফোল্ডার, নিডেল ও সুতার টিকিট ব্যবহার করুন',
      'প্রতিটি স্যাম্পলের গায়ে স্টাইল, তারিখ, সাইজ ও স্যাম্পলম্যানের নামসহ ট্যাগ বেঁধে রাখুন',
      'একটি কাউন্টার-স্যাম্পল সবসময় ফ্লোরে বায়ার অডিট ও রেফারেন্সের জন্য সংরক্ষণ করুন'
    ],
    commonMistakeBn: 'স্যাম্পলে হাতে বা বিশেষ মেশিনে সুন্দর করে বানালেও বাল্কে সেই অ্যাটাচমেন্ট না থাকলে প্রোডাকশনে কোয়ালিটি মেলে না।',
    kpiMetrics: 'Lead Time 3–5 Days · 100% Measurement Accuracy'
  },
  {
    id: 'store-iqc',
    nameBn: '০৪. ফ্যাব্রিক/ট্রিমস স্টোর ও IQC',
    nameEn: 'Inventory Storage, 4-Point Inspection & Shade Band',
    hierarchyPathBn: 'Store Assistant / Loader → Fabric Checker → IQC Inspector → Storekeeper → Store Manager',
    handoffPathBn: 'সাপ্লায়ার ট্রাক চালান → গুনতি/ওজন + IQC ৪-পয়েন্ট ও শ্রিঙ্কেজ → শেড ব্যান্ড র‍্যাক → কাটিং/স্যুইং ইস্যু',
    keyRolesBn: 'Store Manager, Fabric Storekeeper, Trims Storekeeper, IQC Inspector',
    dailyResponsibilityBn: 'সকল কাপড় ও ট্রিমস হিসাব করে গ্রহণ, ৪-পয়েন্ট ও শ্রিঙ্কেজ টেস্ট, লট অনুযায়ী শেড ব্যান্ড তৈরি এবং FIFO নিয়মে ইস্যু করা।',
    roleBreakdowns: [
      { roleTitleBn: 'Store Manager / Storekeeper', dutyBn: 'চালান ও প্যাকিং লিস্ট মিলিয়ে স্টক লেজার (Bin Card / ERP) আপডেট ও চুরি-নষ্ট ঠেকানো।' },
      { roleTitleBn: 'IQC Fabric Inspector', dutyBn: '৪-পয়েন্ট মেশিনে কাপড়ের ফুটো-দাগ-স্ল্যাব চেক, GSM কাটার দিয়ে ওজন মাপা ও ওয়াশ শ্রিঙ্কেজ টেস্ট।' },
      { roleTitleBn: 'Trims Storekeeper', dutyBn: 'সুতা, বাটন, জিপার, লেবেল, পলিব্যাগ ও কার্টন সাইজ/কালার অনুযায়ী আলাদা গুনতি ও ইস্যু।' }
    ],
    howToDoRightBn: [
      'প্রতিটি ডাই-লটের শুরু, মাঝ ও শেষের রোল থেকে সোয়াচ কেটে D65 লাইটবক্সে শেড ব্যান্ড (A/B/C) বানান',
      'লাইক্রা/ফ্লিস কাপড় আর্দ্রতা থেকে বাঁচাতে প্যালেটের ওপর পলিথিন দিয়ে মুড়িয়ে রাখুন',
      'কাটিংয়ে কেবল সেই কাপড়ই ছাড়ুন যার ৪-পয়েন্ট স্কোর <= ৪০/১০০ বর্গ গজ এবং IQC পাস স্টিকার আছে'
    ],
    commonMistakeBn: 'ডাই-লট আলাদা না রাখলে বা শ্রিঙ্কেজ না মাপলে কাটিংয়ের পর পুরো ব্যাচে শেড ভ্যারিয়েশন আসে।',
    kpiMetrics: 'Inventory Accuracy 99.5% · Zero Unchecked Issue'
  },
  {
    id: 'cutting',
    nameBn: '০৫. কাটিং সেকশন (Cutting Floor)',
    nameEn: 'Fabric Relaxation, Spreading, Cutting, Sticker & Bundling',
    hierarchyPathBn: 'Helper / Numbering Man → Spreader → Bundle/Panel Checker → Cutterman → Asst. Cutting Master → Cutting Master → Cutting Manager',
    handoffPathBn: 'স্টোর থেকে পাস রোল → ২৪ ঘণ্টা রিল্যাক্স → স্প্রেড ও মার্কার → কাটিং → প্যানেল চেক ও নাম্বারিং → প্রিন্ট/ফিউজিং → স্যুইং ইনপুট',
    keyRolesBn: 'Cutting Manager, Cutting Master, Spreader, Cutterman, Numbering Helper, Input Man',
    dailyResponsibilityBn: 'নিখুঁতভাবে মার্কার অনুযায়ী কাপড় কাটা, ত্রুটিযুক্ত প্যানেল বদলে দেওয়া এবং প্রতিটি পিসে সঠিক ক্রমিক নম্বর দিয়ে বান্ডেল পাঠানো।',
    roleBreakdowns: [
      { roleTitleBn: 'Cutting Master', dutyBn: 'রিল্যাক্সেশন প্ল্যান, কাট-প্ল্যান তৈরি, রোল-টু-রোল শেড রেশিও মেলানো ও কাটিং অপচয় কমানো।' },
      { roleTitleBn: 'Spreader', dutyBn: 'টেবিলে মার্কার দৈর্ঘ্য অনুযায়ী কোনো টান ছাড়াই সমান এজ (Alignment) মিলিয়ে কাপড় বিছানো।' },
      { roleTitleBn: 'Cutterman', dutyBn: 'স্ট্রেইট নাইফ (8"/10") বা ব্যান্ড নাইফে মার্কারের দাগ বরাবর সোজা ও ±১ মিমি নিখুঁতভাবে কাটা।' },
      { roleTitleBn: 'Sticker & Bundle Checker', dutyBn: 'প্রতিটি কাটা পার্টে লট ও সিরিয়াল স্টিকার লাগানো এবং কলার/পকেট/বডি মিলিয়ে রিক-কাট করা।' }
    ],
    howToDoRightBn: [
      'নিট, রিব ও লাইক্রা কাপড় স্প্রেড করার আগে কমপক্ষে ২৪ ঘণ্টা খুলে রিল্যাক্স করতে দিন',
      'ধারালো ব্লেড ও স্টিল মেস-গ্লাভস পরে কলার, আর্মহোল ও কার্ভ অংশগুলো ধীরে কাটুন; টপ-মিডল-বটম লেয়ার মিলিয়ে দেখুন',
      'বান্ডেলের কোনো প্যানেলে প্রিন্ট/কাপড় নষ্ট থাকলে হুবহু একই শেড ও একই রোলের কাপড় দিয়ে রিপ্লেস করুন'
    ],
    commonMistakeBn: 'কাপড় টেনে বিছালে বডির মাপ ছোট হয়ে যায়; আর নাম্বার স্টিকার ভুল হলে সামনের ও পিছনের রঙ আলাদা হয়ে যায়।',
    kpiMetrics: 'Cut Accuracy +-1mm · Cut-to-Ship >= 98%'
  },
  {
    id: 'print-emb-section',
    nameBn: '০৬. প্রিন্টিং ও এমব্রয়ডারি সেকশন',
    nameEn: 'Screen Print, Digital/DTF & Computerized Embroidery',
    hierarchyPathBn: 'Helper → Ink/Thread Assistant → Table/Machine Operator → Screen/Design Master → Print/Emb In-Charge → Manager',
    handoffPathBn: 'কাটিং বান্ডেল → পজিশন মার্ক ও প্রিন্ট/এমব্রয়ডারি → ওভেন কিউরিং ও চেকিং → কাটিং রিসিভ → স্যুইং ইনপুট',
    keyRolesBn: 'Print/Emb Manager, Screen Master, Digitizer, Machine Operator, Curing Checker',
    dailyResponsibilityBn: 'আর্টওয়ার্ক ও স্ট্রাইক-অফ অনুযায়ী কাট প্যানেলে নিখুঁত পজিশনে প্রিন্ট ও এমব্রয়ডারি করে ওয়াশ-টেস্ট পাস করানো।',
    roleBreakdowns: [
      { roleTitleBn: 'Screen / Design Master', dutyBn: 'সঠিক মেশ কাউন্টের স্ক্রিন বানানো বা এমব্রয়ডারি ডিজিটাল স্টিচ ফাইল (.DST) সেট করা।' },
      { roleTitleBn: 'Operator / Ink Mixer', dutyBn: 'প্যান্টোন অনুযায়ী কালি মেশানো, স্কুইজি প্রেশার সমান রাখা বা ২০-হেড এমব্রয়ডারি মেশিনে ববিন-সুতা সামলানো।' },
      { roleTitleBn: 'Print/Emb Checker', dutyBn: 'সেলাইয়ের আগেই প্রিন্ট ফাটা, রং বের হওয়া বা এমব্রয়ডারি ব্যাকিং/থ্রেড কাটা চেক করে পাস দেওয়া।' }
    ],
    howToDoRightBn: [
      'প্লাস্টিসল/রাবার প্রিন্টে কিউরিং ওভেন ১৬০°C তাপে ১.৫–২ মিনিট রেখে প্রিন্ট স্ট্রেচ ও ৪–৫ ঘরের ওয়াশ টেস্ট পাস করান',
      'প্লাস্টিক বা ফয়েল প্রিন্ট বাদে রপ্তানি কাপড়ে সম্পূর্ণ ফ্যালেট ও এজো-মুক্ত (Phthalate-free) কালি ব্যবহার করুন',
      'এমব্রয়ডারি করার পর পিছনের বাড়তি পেপার-ব্যাকিং পরিষ্কারভাবে কাটুন যাতে পরার সময় গায়ে না লাগে'
    ],
    commonMistakeBn: 'কম কিউরিংয়ে প্রিন্ট ধুলেই উঠে যায়; আর অতিরিক্ত স্টিচ ডেনসিটিতে নিট কাপড়ে ফুটো (Needle Cut) হয়ে যায়।',
    kpiMetrics: 'Wash Test Pass 100% · Rejection < 1%'
  },
  {
    id: 'sewing-production',
    nameBn: '০৭. স্যুইং প্রোডাকশন সেকশন (Sewing Floor)',
    nameEn: 'Assembly Line Setup, Target Output & Process Balancing',
    hierarchyPathBn: 'Helper → Jr. Operator → Operator → Sr./All-Round Operator → Line Supervisor → Line Chief → Floor In-Charge → APM → PM → GM Production',
    handoffPathBn: 'কাটিং ইনপুট বান্ডেল → ফ্রন্ট/ব্যাক/স্লিভ প্রিপারেশন → বডি জয়েন্ট ও টপস্টিচ → এন্ড-লাইন ১০০% QC → ওয়াশ/ফিনিশিং',
    keyRolesBn: 'PM, Floor In-Charge, Line Supervisor, Machine Operator (SNLS/OL/FL), Helper',
    dailyResponsibilityBn: 'OB অনুযায়ী লাইনের প্রতি মেশিনে কাজের প্রবাহ ধরে রাখা, ঘণ্টায় টার্গেট পূরণ এবং প্রথম চেষ্টায় নির্ভুল সেলাই (RFT) দেওয়া।',
    roleBreakdowns: [
      { roleTitleBn: 'PM / Floor In-Charge', dutyBn: 'পুরো ফ্লোরের ১০–২০ লাইনের উৎপাদন, মেশিন-ম্যানপাওয়ার বণ্টন, NPT কমানো ও ডেলিভারি নিশ্চিত করা।' },
      { roleTitleBn: 'Line Supervisor', dutyBn: 'প্রতিটি অপারেটরকে PP স্যাম্পল বুঝিয়ে দেওয়া, প্রতি ঘণ্টার বোর্ড আপডেট এবং জ্যাম (Bottleneck) সামলানো।' },
      { roleTitleBn: 'Machine Operator', dutyBn: 'নির্ধারিত SPI, সিম অ্যালাউন্স (১/৪" বা ৩/৮") ও পucker ছাড়া পরিচ্ছন্ন সেলাই করা।' },
      { roleTitleBn: 'Line Helper', dutyBn: 'মেশিনে কাপড়/সুতা সরবরাহ, হিট-মার্ক/চক দাগ দেওয়া, চেইন কাটা এবং বান্ডেল এগিয়ে দেওয়া।' }
    ],
    howToDoRightBn: [
      'নতুন স্টাইল উঠানোর সময় প্রথম ১ ঘণ্টা সুপারভাইজার, মেকানিক ও QC মিলে প্রথম ১০ পিস মক-আপ চেক করে তবেই ফুল স্পিডে চালাবেন',
      'প্রতি বান্ডেলের কাগজের ট্যাগ ও সিরিয়াল ধরে সেলাই করবেন — কখনো দুই বান্ডেলের বডি মিশিয়ে ফেলবেন না',
      'একজন অপারেটরের টেবিলে ৫–৮ পিসের বেশি WIP জমতে না দিয়ে তাৎক্ষণিক পরের প্রসেসে বা ব্যাকআপ মেশিনে দিন'
    ],
    commonMistakeBn: 'অতিরিক্ত প্রেশারে ভুল টাইমিং বা চওড়া/চিকন সিম অ্যালাউন্সে সেলাই করলে শেষে শত শত পিস অল্টার বের হয়।',
    kpiMetrics: 'Line Eff 60%–75% · RFT >= 92%'
  },
  {
    id: 'maintenance-mechanic',
    nameBn: '০৮. মেইনটেন্যান্স ও মেকানিক সেকশন',
    nameEn: 'Machine Timing, Folders, Preventive Care & Spare Parts',
    hierarchyPathBn: 'Trainee Mechanic → Jr. Mechanic → Line Mechanic → Sr. Mechanic → Folder Maker → Chief Mechanic / Chief Engineer',
    handoffPathBn: 'OB মেশিন লিস্ট → মেশিন সেটআপ ও ফোল্ডার তৈরি → হুক-লুপার টাইমিং (0.05mm) → লাইন ব্রেকডাউন রিকভারি',
    keyRolesBn: 'Chief Mechanic, Sr. Mechanic, Floor Line Mechanic, Folder/Attachment Maker, Electrician',
    dailyResponsibilityBn: 'সব ধরনের স্যুইং মেশিনের নিখুঁত টাইমিং, ক্লিয়ারেন্স, ফোল্ডার অ্যালাইনমেন্ট, অয়েল সিস্টেম ও শূন্য ডাউনটাইম বজায় রাখা।',
    roleBreakdowns: [
      { roleTitleBn: 'Chief / Sr. Mechanic', dutyBn: 'জটিল প্লেইন/ওভারলক/কানসাই/প্যাটার্ন/বারট্যাক টাইমিং, ইলেকট্রনিক বক্স প্রোগ্রাম ও স্পেয়ার পার্টস বাজেট।' },
      { roleTitleBn: 'Line Mechanic', dutyBn: 'লাইন কল পাওয়ার ২–৫ মিনিটের মধ্যে মেশিনের স্কিপ স্টিচ, সুতা কাটা, অয়েল লিক ও টেনশন ঠিক করা।' },
      { roleTitleBn: 'Folder Maker', dutyBn: 'নতুন স্টাইলের নেক বাইন্ডিং, প্লাকেট ও পাইপিং ফোল্ডার (A10/বাইন্ডার) বানিয়ে সেলাই মিলিয়ে দেওয়া।' }
    ],
    howToDoRightBn: [
      'ফিলার গেজ দিয়ে নিডেল-হুক/লুপার গ্যাপ 0.05–0.08 mm রাখুন; চোখের আন্দাজে কখনো খুব গা ঘেঁষে বা ফাঁকা রাখবেন না',
      'কাপড়ের ওজন (GSM) ও প্রকার অনুযায়ী সঠিক নিডেল পয়েন্ট (যেমন নিটে SUK বলপয়েন্ট, ওভেনে R) ও প্লেট ছিদ্র লাগান',
      'স্যুইং মেশিনে অপারেটর সুই ভাঙলে ভাঙা টুকরাগুলোর ১০০% অংশ সংগ্রহ করে রেজিস্টারে না বসিয়ে নতুন সুই ইস্যু করবেন না'
    ],
    commonMistakeBn: 'খারাপ প্লেট বা ভোঁতা লুপার না পাল্টিয়ে শুধু সুতার টেনশন বাড়িয়ে দিলে কাপড় কুঁচকে যায় ও সুতা ছিঁড়ে পড়ে।',
    kpiMetrics: 'Machine Downtime < 1.5% · Zero Oil Stain'
  },
  {
    id: 'ie-planning',
    nameBn: '০৯. আইই ও প্ল্যানিং সেকশন (IE & Planning)',
    nameEn: 'SMV Time Study, Operation Bulletin & Target Planning',
    hierarchyPathBn: 'IE Trainee → Time Study Officer → Industrial Engineer (IE) → Sr. IE → IE Manager → Head of IE & Planning',
    handoffPathBn: 'স্যাম্পল বিশ্লেষণ ও SMV → অপারেশন বুলেটিন (OB) → লাইন লেআউট → আওয়ারলি টার্গেট ও বটলনেক সলভ',
    keyRolesBn: 'Head of IE, IE Manager, Work Study Officer, Production Planner',
    dailyResponsibilityBn: 'প্রতিটি স্টাইলের কাজ করার সঠিক সময় (SMV) বের করা, লাইনের লোকসংখ্যা ও মেশিন ব্যালেন্স করা এবং ফ্যাক্টরি প্ল্যানিং করা।',
    roleBreakdowns: [
      { roleTitleBn: 'Production Planner', dutyBn: 'সব বায়ারের অর্ডার অনুযায়ী কোন লাইনে কবে কোন স্টাইল চলবে ও এক্স-ফ্যাক্টরি ডেট মিলিয়ে মাস্টার প্ল্যান করা।' },
      { roleTitleBn: 'Industrial Engineer (IE)', dutyBn: 'স্টপওয়াচ টাইম স্টাডি করে SMV সেট করা, অপারেশন বুলেটিন (OB) ও ব্যালেন্সিং গ্রাফ বানানো।' },
      { roleTitleBn: 'Work Study Officer', dutyBn: 'ফ্লোরে প্রতি ঘণ্টায় টার্গেট, ক্যাপাসিটি লস, Non-Productive Time (NPT) ও অপারেটর গ্রেডিং রেকর্ড করা।' }
    ],
    howToDoRightBn: [
      'মক-আপ বা স্টাইলের প্রথম দিনে বটলনেক অপারেশন চিহ্নিত করে সুপারভাইজারকে অতিরিক্ত হেল্পার বা মেশিন দিন',
      'পুরাতন স্টাইল শেষ হওয়ার আগে থেকেই নতুন স্টাইলের ফিড-মেশিন ও ফোল্ডার প্রস্তুত রাখুন (Quick Changeover)',
      'অপারেটরের স্কিল ম্যাট্রিক্স আপডেট রেখে কঠিন প্রসেসে দক্ষ অপারেটর দিন'
    ],
    commonMistakeBn: 'ভুল SMV বা অব্যালেন্সড লাইনের কারণে একপাশে মাল জমে থাকে, আরেক পাশে মেশিন খালি বসে থাকে।',
    kpiMetrics: 'Line Balance Ratio >= 85% · NPT < 3%'
  },
  {
    id: 'quality-qa',
    nameBn: '১০. কোয়ালিটি সেকশন (QC / QA / Audit)',
    nameEn: 'In-Line Traffic Light, End-Line, Measurement & AQL',
    hierarchyPathBn: 'Table QC → In-Line / Measurement QC → Finishing QC → QAC / Floor QA → Quality Manager → Head of QA',
    handoffPathBn: 'কাটিং ও IQC চেক → ইন-লাইন ৭-পিস ট্রাফিক লাইট → এন্ড-লাইন ১০০% চেক → ফিনিশিং মেজারমেন্ট → ফাইনাল AQL ২.৫',
    keyRolesBn: 'Head of QA, Quality Manager, QAC, In-Line QC, End-Line QC, Measurement QC, Final Auditor',
    dailyResponsibilityBn: 'শুরু থেকেই ত্রুটিহীন পোশাক তৈরি নিশ্চিত করা, DHU ২.৫%-এর নিচে রাখা এবং বায়ারের ফাইনাল AQL অডিট পাস করানো।',
    roleBreakdowns: [
      { roleTitleBn: 'In-Line (Traffic Light) QC', dutyBn: 'প্রতি ২ ঘণ্টায় প্রতিটি অপারেটরের টেবিল থেকে ৭ পিস চেক করে Green/Amber/Red কার্ড দেওয়া ও ভুল সাথে সাথে থামানো।' },
      { roleTitleBn: 'End-Line Table QC', dutyBn: 'লাইন থেকে বের হওয়া প্রতিটি পোশাক ১০০% উল্টে-পাল্টে চেক করে পাস বা অল্টার স্টিকার লাগানো ও Tally করা।' },
      { roleTitleBn: 'Measurement & Final QA', dutyBn: 'সাইজ স্পেক অনুযায়ী প্যান্ট/বডির পয়েন্ট মাপা এবং ফাইনাল কার্টন থেকে AQL স্যাম্পল অডিট করা।' }
    ],
    howToDoRightBn: [
      'কোনো ডিফেক্ট পেলেই কেবল চিহ্নিত না করে সুপারভাইজার ও মেকানিককে দেখিয়ে উৎস জায়গা থেকেই সমস্যার সমাধান করুন',
      'প্রতি ঘণ্টায় সবচেয়ে বেশি হওয়া ৩টি ডিফেক্ট (Top-3 Defects) এন্ড-লাইন বোর্ডে লিখে সবাইকে সতর্ক রাখুন',
      'মেজারমেন্ট টেপ প্রতিদিন স্ট্যান্ডার্ড স্টিল রুলারের সাথে মিলিয়ে নিন যাতে ফিতা টান হয়ে লম্বা না থাকে'
    ],
    commonMistakeBn: 'শুধু এন্ড-লাইনে অল্টার ধরলে অপারেটর সারাদিন ভুল বানাতে থাকে, ফলে উৎপাদন ও মান দুটোই কমে যায়।',
    kpiMetrics: 'DHU < 2.5% · AQL First-Time Pass 98%+'
  },
  {
    id: 'washing-finishing-packing',
    nameBn: '১১. ওয়াশ, ফিনিশিং ও কার্টন প্যাকিং',
    nameEn: 'Washing, Ironing, Metal Detection & Export Packing',
    hierarchyPathBn: 'Thread/Iron Helper → Thread Sucker / Iron Man → Packer → Needle Operator → Finishing Supervisor → Wash/Finishing Manager',
    handoffPathBn: 'স্যুইং আউটপুট → ওয়াশ প্ল্যান্ট → সুতা কাটা ও স্পট → আয়রন ও ফোল্ডিং → নিডেল ডিটেক্টর → পলিব্যাগ ও কার্টন → AQL',
    keyRolesBn: 'Wash Master, Finishing Manager, Spot Remover, Iron Man, Metal Operator, Packer',
    dailyResponsibilityBn: 'গার্মেন্টস ওয়াশ-সফটেনিং করে বাড়তি সুতা, দাগ ও ভাঁজ দূর করা এবং শূন্য ধাতব ঝুঁকিতে সঠিক কার্টনে প্যাক করা।',
    roleBreakdowns: [
      { roleTitleBn: 'Wash Master', dutyBn: 'এনজাইম/স্টোন/ব্লিচ/সিলিকন ওয়াশ রেসিপি ও তাপমাত্রা নিয়ন্ত্রণ এবং শেড-স্ট্যান্ডার্ড মিলানো।' },
      { roleTitleBn: 'Thread & Spot Team', dutyBn: 'সাকশন মেশিন ও ট্রিমার দিয়ে ০.৫ মিমি বেশি সুতা পরিষ্কার এবং তেলের দাগ রিমুভ গানে তোলা।' },
      { roleTitleBn: 'Iron & Folding Man', dutyBn: 'বাষ্প ও সাকশন টেবিলে শার্ট-প্যান্ট সুন্দর গেটআপে প্রেস করে ফোল্ডিং বোর্ডে মাপমতো ভাঁজ করা।' },
      { roleTitleBn: 'Metal Detector & Packer', dutyBn: 'পলিব্যাগে ভরা পণ্য ১.০–১.২ মিমি নিডেল স্ক্যানারে পাস করে প্যাকিং রেশিও অনুযায়ী কার্টনে ভরা।' }
    ],
    howToDoRightBn: [
      'স্টিম আয়রনের পর পোশাক ১০–১৫ মিনিট ঠান্ডা করে তবেই পলিব্যাগ ও কার্টনে ভরুন (গরম থাকলে ময়েশ্চার জমে ছাতা পড়ে)',
      'মেটাল ডিটেক্টর জোন কাঁচি, মোবাইল, বেল্ট-বাকল ও পিনমুক্ত "Metal Free Zone" রাখুন এবং প্রতি ঘণ্টায় ৯-পয়েন্ট টেস্ট কার্ডে চেক করুন',
      'কার্টনের বাইরে Style, PO, Color, Size Breakdown, Net/Gross Weight ও CBM পরিষ্কার প্রিন্ট বা স্টিকার দিন'
    ],
    commonMistakeBn: 'ভুল বারকোড স্টিকার বা ভুল সাইজ রেশিও কার্টনে দিলে ওয়্যারহাউসে বায়ার পেনাল্টি চার্জ করে।',
    kpiMetrics: 'Zero Needle Contamination · Carton Accuracy 100%'
  },
  {
    id: 'commercial-compliance',
    nameBn: '১২. কমার্শিয়াল, HR ও কমপ্লায়েন্স',
    nameEn: 'Export L/C, Customs Bond & Safety Compliance',
    hierarchyPathBn: 'Executive → Officer → Sr. Officer → Asst. Manager → Manager → DGM / GM Commercial & Compliance',
    handoffPathBn: 'Master L/C → B2B L/C ও বন্ড/UD → শিপমেন্ট ডকুমেন্টস ও ব্যাংক সাবমিট / সেফটি ও অডিট কমপ্লায়েন্স',
    keyRolesBn: 'Commercial GM, Export/Import Officer, HR Manager, Compliance & Fire Safety Officer',
    dailyResponsibilityBn: 'ব্যাংকিং-কাস্টমস ডকুমেন্টেশন নির্ভুলভাবে সম্পন্ন করে বৈদেশিক মুদ্রা আনা এবং আন্তর্জাতিক শ্রম ও কারখানা নিরাপত্তা মান (RSC/BSCI/WRAP) বজায় রাখা।',
    roleBreakdowns: [
      { roleTitleBn: 'Commercial / Export Team', dutyBn: 'L/C চেক, ব্যাক-টু-ব্যাক এলসি, UD/UP ইস্যু, C&F সমন্বয়, B/L ও কমার্শিয়াল ইনভয়েস জমা।' },
      { roleTitleBn: 'Compliance & Welfare', dutyBn: 'সঠিক মজুরি, মাতৃত্বকালীন ছুটি, বয়স যাচাই, কেমিক্যাল MSDS ও অভিযোগ বক্স তদারকি।' },
      { roleTitleBn: 'Fire & Electrical Safety', dutyBn: 'ইমার্জেন্সি এক্সিট খোলা রাখা, ফায়ার হাইড্র্যান্ট, স্প্রিংকলার, ধোঁয়া ডিটেক্টর ও বৈদ্যুতিক লোড চেক।' }
    ],
    howToDoRightBn: [
      'সিঁড়ি ও ফায়ার এক্সিট দরজা সবসময় খোলা ও চলাচলের পথ ১০০% ফাঁকা রাখুন',
      'বয়স যাচাই (NID/জন্মনিবন্ধন) ছাড়া কোনো নিয়োগ দেবেন না — শিশুশ্রম সম্পূর্ণ নিষিদ্ধ',
      'শিপমেন্টের আগে L/C ক্লজ ধরে ধরে ডকুমেন্ট বানান যাতে কোনো ব্যাংক ডিস্ক্রিপেন্সি না হয়'
    ],
    commonMistakeBn: 'তালাবদ্ধ ফায়ার এক্সিট, অরক্ষিত কেমিক্যাল বা L/C ডকুমেন্টে ভুল হলে বড় অডিট ফেল ও আর্থিক ক্ষতি হয়।',
    kpiMetrics: 'Clean Compliance Rating · Zero Bank Discrepancy'
  }
];

export const CAREER_PATHS_AND_FLOWS: CareerLadderPath[] = [
  {
    id: 'production-track',
    trackBn: 'প্রোডাকশন লাইনের পথ (হেল্পার → PM/GM)',
    trackEn: 'Production Floor Career Path',
    stepsBn: ['Helper', 'Jr. Operator', 'Sr. / Multi-Machine Operator', 'Line Supervisor', 'Line Chief / Floor In-Charge', 'APM / PM', 'GM Production'],
    requiredSkillBn: 'একটি প্রসেস থেকে ধীরে ধীরে ৩–৪ ধরনের মেশিন (SNLS, Overlock, Flatlock, Kansai) শেখা, টার্গেট বোঝা ও টিম পরিচালনা।',
    nextGrowthTipBn: 'মাল্টি-স্কিলড অপারেটর হলে দ্রুত সুপারভাইজার পদোন্নতি মেলে; সুপারভাইজারদের IE ও Quality হিসেব জানতে হয়।'
  },
  {
    id: 'sample-pattern-track',
    trackBn: 'প্যাটার্ন ও স্যাম্পল সেকশনের পথ (স্যাম্পলম্যান → চিফ প্যাটার্ন মাস্টার)',
    trackEn: 'Sample & Pattern Engineering Path',
    stepsBn: ['Sample Helper', 'Sampleman', 'Sr. Sampleman', 'Sample Master / In-Charge', 'Asst. Pattern Master', 'Pattern Master / CAD Specialist', 'Chief Pattern Master'],
    requiredSkillBn: 'পুরো গার্মেন্টস নিজে সেলাই করতে পারা, টেক প্যাক ইংরেজি ও POM পড়া, শ্রিঙ্কেজ এবং Lectra/Gerber CAD প্যাটার্ন শেখা।',
    nextGrowthTipBn: 'স্যাম্পলম্যান থেকে প্যাটার্ন ও CAD সফটওয়্যার শিখতে পারলে বেতন ও সম্মান দ্রুত বাড়ে।'
  },
  {
    id: 'quality-track',
    trackBn: 'কোয়ালিটি সেকশনের পথ (টেবিল QC → QA হেড)',
    trackEn: 'Quality Assurance Career Path',
    stepsBn: ['Table / Finishing Checker', 'In-Line / Measurement QC', 'QAC (Quality Assurance Coordinator)', 'Final Auditor', 'Quality Manager', 'Head of QA / Buyer QA'],
    requiredSkillBn: '৪-পয়েন্ট সিস্টেম, AQL ২.৫ টেবিল, মেজারমেন্ট টলারেন্স, DHU% এবং ডিফেক্টের মূল কারণ (Root Cause) ধরা।',
    nextGrowthTipBn: 'ইংরেজি টেক প্যাক পড়া, মেইল রিপোর্ট ও বায়ার স্ট্যান্ডার্ড (H&M/Zara/M&S) আয়ত্ত করলে Buyer QA হওয়া যায়।'
  },
  {
    id: 'mechanic-track',
    trackBn: 'মেকানিক্যাল ও ইঞ্জিনিয়ারিং পথ (হেল্পার → চিফ ইঞ্জিনিয়ার)',
    trackEn: 'Maintenance & Engineering Path',
    stepsBn: ['Mechanic Helper', 'Jr. Mechanic', 'Line Mechanic', 'Sr. Mechanic', 'Folder / Special Machine Tech', 'Chief Mechanic', 'Head of Maintenance'],
    requiredSkillBn: 'হুক-লুপার-নিডেল টাইমিং (mm গ্যাপ), UTT নাইফ, অটো/ডিজিটাল বক্স এরর কোড, ও ফোল্ডার তৈরি করা।',
    nextGrowthTipBn: 'অটো প্যাটার্ন (AMS), বারট্যাক ও বাটনহোল সার্কিট রিডিং জানলে ফ্যাক্টরিতে চাহিদা সবচেয়ে বেশি থাকে।'
  },
  {
    id: 'merchandising-ie-track',
    trackBn: 'মার্চেন্ডাইজিং ও IE পথ (ট্রেইনি → GMM / Head of IE)',
    trackEn: 'Merchandising, IE & Commercial Track',
    stepsBn: ['Trainee / Time Study Officer', 'Asst. Merchandiser / Jr. IE', 'Merchandiser / IE Engineer', 'Sr. Merchandiser / IE Manager', 'DGM / GMM / Head of IE'],
    requiredSkillBn: 'কাপড়/সুতা ক্যালকুলেশন, কস্টিং, SMV, Excel ড্যাশবোর্ড, বায়ার যোগাযোগ এবং L/C কমার্শিয়াল জ্ঞান।',
    nextGrowthTipBn: 'ফ্যাক্টরি ফ্লোরের কাজ বাস্তবে দেখে নেওয়া মার্চেন্ডাইজার ও IE-রা ভুল ছাড়া দ্রুত সিদ্ধান্ত নিতে পারেন।'
  },
  {
    id: 'material-flow-track',
    trackBn: 'ফ্লোরে কাপড় থেকে শিপমেন্ট চলাচলের পথ (Material Flow Path)',
    trackEn: 'Garment Physical Flow Path',
    stepsBn: ['Store (IQC 4-Point)', 'Cutting (Relax & Cut)', 'Print / Embroidery / Fusing', 'Sewing Line (OB Flow)', 'End-Line QC', 'Wash Plant', 'Finishing & Iron', 'Needle Detector', 'Carton & AQL 2.5', 'Port / Buyer Ship'],
    requiredSkillBn: 'প্রতিটি স্টেজ থেকে পরের স্টেজে মাল যাওয়ার সময় অবশ্যই "Gatekeeper Check / Sign" পাস হতে হবে।',
    nextGrowthTipBn: 'এক সেকশন থেকে আরেক সেকশনে বান্ডেল কার্ড ও কাউন্ট রেজিস্টার ছাড়া মাল গেলে হারিয়ে যায় বা শর্ট পড়ে।'
  }
];

export const FLOOR_GOLDEN_RULES: FloorGoldenRule[] = [
  {
    sectionBn: '১. স্যাম্পল ও PP সেকশন',
    rightWayBn: 'আসল বাল্ক কাপড়, আসল ট্রিমস ও বাল্ক মেশিনের ফোল্ডার দিয়েই PP স্যাম্পল বানিয়ে বায়ারের সাইন নিয়ে ফ্লোরে দিন।',
    wrongWayBn: 'অনুমানের কাপড় বা ভিন্ন সুতা দিয়ে PP স্যাম্পল বানানো অথবা মেজারমেন্ট না মেপেই কুরিয়ার করে দেওয়া।'
  },
  {
    sectionBn: '২. স্টোর ও IQC',
    rightWayBn: 'রোল ঢোকামাত্রই ৪-পয়েন্ট চেক, GSM, ওয়াশ শ্রিঙ্কেজ ও D65 আলোতে A/B/C শেড ব্যান্ড আলাদা করে র‍্যাকে রাখা।',
    wrongWayBn: 'টেস্ট ও শেড ব্যান্ড ছাড়াই জরুরি কাজের নামে সরাসরি কাটিং টেবিলে কাপড় ছাড়া।'
  },
  {
    sectionBn: '৩. কাটিং সেকশন',
    rightWayBn: 'নিট/লাইক্রা কাপড় ২৪ ঘণ্টা রিল্যাক্স করে, বিনা টানে স্প্রেড করা, প্রতি পার্টে নম্বর স্টিকার দেওয়া ও টপ-মিডল-বটম চেক করা।',
    wrongWayBn: 'তাড়াহুড়োয় রোল খুলে সাথে সাথেই টেনে কাটা বা এক বান্ডেলে দুই ডাই-লটের কাপড় মিশানো।'
  },
  {
    sectionBn: '৪. স্যুইং লাইন ও মেকানিক',
    rightWayBn: 'ফিলার গেজে 0.05–0.08mm হুক/লুপার গ্যাপ রাখা, সঠিক SUK/R নিডেল ও প্রথম পিস অনুমোদন নিয়েই ফুল লাইন চালানো।',
    wrongWayBn: 'সুতা ছিঁড়লে বা স্কিপ হলে মেকানিক না ডেকে অপারেটরের টেনশন খুব টাইট করে দেওয়া বা ভাঙা সুই রেজিস্টার না করা।'
  },
  {
    sectionBn: '৫. কোয়ালিটি (QC & AQL)',
    rightWayBn: 'প্রতি ২ ঘণ্টায় ৭-পিস ইন-লাইন চেক করে মেশিন মাথাতেই ভুল থামানো এবং প্রি-ফাইনাল অডিট করে বায়ার AQL ডাকা।',
    wrongWayBn: 'সব কাজ শেষ হওয়ার পর শুধু এন্ড-লাইনে বসে অল্টার বাছাই করা।'
  },
  {
    sectionBn: '৬. ওয়াশ, ফিনিশিং ও প্যাকিং',
    rightWayBn: 'স্টিম আয়রনের পর পোশাক পুরো ঠান্ডা-শুকনো করে ১.০ মিমি নিডেল ডিটেক্টরে পাস করে সঠিক কার্টন রেশিওতে প্যাক করা।',
    wrongWayBn: 'গরম-ভেজা অবস্থায় পলিব্যাগ সিল করা বা মেটাল-ডিটেক্টর জোন এর ভেতর কাঁচি-পিন রাখা।'
  }
];

export const ISO_STITCH_CLASSES: StitchIsoClass[] = [
  {
    isoClass: 'Class 100 (101 / 103)',
    nameBn: 'সিঙ্গেল থ্রেড চেইনস্টিচ (বাটন ও ব্লাইন্ড)',
    nameEn: 'Single-Thread Chainstitch',
    threads: '১টি সুতা (শুধু নিডেল, কোনো ববিন নেই)',
    usageBn: 'বাটন অ্যাটাচ (MB-1377), প্যান্ট ব্লাইন্ড-স্টিচ হ্যাম ও বাস্টিং স্টিচ।',
    machineNoteBn: 'এক প্রান্তে টান দিলে পুরো সেলাই খুলে যেতে পারে — তাই শেষ লক/নট জরুরি।'
  },
  {
    isoClass: 'Class 200 (209)',
    nameBn: 'হ্যান্ড স্টিচ / স্যাডল স্টিচ',
    nameEn: 'Hand / Pick Stitch',
    threads: '১টি মোটা সুতা',
    usageBn: 'ব্লেজার/কোটের ল্যাপেলে ডেকোরেটিভ পিক স্টিচ ও হ্যান্ড ট্যাক।',
    machineNoteBn: 'স্পেশাল AMF পিক-স্টিচ মেশিন বা হাতে করা হয়।'
  },
  {
    isoClass: 'Class 300 (301 / 304)',
    nameBn: 'লকস্টিচ (প্লেইন ও জিগজ্যাগ)',
    nameEn: 'Lockstitch (SNLS & Zigzag)',
    threads: '২টি সুতা (১ নিডেল + ১ ববিন)',
    usageBn: '301: শার্ট-প্যান্ট-জ্যাকেট মূল সেলাই, টপস্টিচ ও বারট্যাক। 304: ইলাস্টিক জয়েন্ট ও আন্ডারগার্মেন্টস জিগজ্যাগ।',
    machineNoteBn: 'সবচেয়ে শক্ত ও নিরাপদ সেলাই; উভয় পাশে দেখতে একই রকম।'
  },
  {
    isoClass: 'Class 400 (401 / 406 / 407)',
    nameBn: 'মাল্টি-থ্রেড চেইনস্টিচ ও কানসাই',
    nameEn: 'Multi-Thread Chainstitch',
    threads: '২ থেকে ৫+ সুতা (নিডেল + লুপার, ববিন ছাড়া)',
    usageBn: '401: ডেনিম ইনসিম/ওয়েস্টব্যান্ড ও ফোল্ডার ফিড-অফ-দ্য-আর্ম (FOA)। 406: ২-নিডেল বটম কাভার।',
    machineNoteBn: 'ববিন বদলানোর ঝামেলা নেই; উচ্চ ইলাস্টিসিটি ও স্ট্রেচ সামলাতে সেরা।'
  },
  {
    isoClass: 'Class 500 (503 / 504 / 514 / 516)',
    nameBn: 'ওভারলক / সার্জিং (৩, ৪ ও ৫ থ্রেড)',
    nameEn: 'Overedge / Overlock Stitch',
    threads: '৩, ৪ অথবা ৫ সুতা (নিডেল + আপার/লোয়ার লুপার)',
    usageBn: '504 (৩-থ্রেড): নিট/ওভেন কাঁচা কিনারা মোড়ানো। 514 (৪-থ্রেড): টি-শার্ট/পোলো জয়েন্টিং। 516 (৫-থ্রেড): ওভেন/ডেনিম সেফটি স্টিচ।',
    machineNoteBn: 'কাপড়ের বাড়তি অংশ কার্বাইড নাইফ দিয়ে কেটে সমান করে সেলাই করে।'
  },
  {
    isoClass: 'Class 600 (602 / 605 / 607)',
    nameBn: 'ফ্ল্যাটলক / কাভারস্টিচ (৪-থ্রেড ও ৬-থ্রেড)',
    nameEn: 'Covering Chain / Flatlock Stitch',
    threads: '৪, ৫ বা ৬ সুতা (২/৩ নিডেল + লোয়ার লুপার + টপ স্প্রেডার)',
    usageBn: '602/605: টি-শার্ট হ্যামিং, নেক বাইন্ডিং। 607 (4-Needle 6-Thread): অ্যাক্টিভওয়্যার ও আন্ডারওয়্যার ফ্ল্যাটসিম জয়েন্ট।',
    machineNoteBn: 'কাপড় দুটি একদম সমতল (Flat) থাকে; শরীরে ঘষা লাগে না।'
  }
];

export const YARN_FABRIC_TRIMS_LIST: YarnFabricTrimsRow[] = [
  {
    categoryBn: 'সুতার কাউন্ট (Yarn Count: Ne / Tex / Denier)',
    codeOrSpec: '20s, 24s, 26s, 28s, 30s, 34s, 40s Ne | 150D / 75D',
    detailsBn: 'সুতা যত চিকন (যেমন 40s Ne), সংখ্যা তত বড়। স্পান সুতা (Cotton) হয় Ne-তে, আর ফিলামেন্ট (Polyester/Lycra) হয় Denier (যেমন 40D স্প্যান্ডেক্স)।',
    usageNoteBn: '১৬০ GSM টি-শার্ট সাধারণত 26s/28s কার্ডেড বা কম্বড সুতা; পাতলা ১২০ GSM হয় 34s/40s।'
  },
  {
    categoryBn: 'সেলাই সুতা (Sewing Thread Ticket No)',
    codeOrSpec: 'Tkt 120 (40/2) · Tkt 80 (40/3) · Tkt 50 · Tkt 30 · 150D/1',
    detailsBn: 'Tkt 120: শার্ট/টি-শার্ট মূল সেলাই। Tkt 80/50: ট্রাউজার ও ভারী টপস্টিচ। Tkt 30/20: ডেনিম কন্ট্রাস্ট। 150D টেক্সচার্ড উলি (Woolly): ওভারলক ও ফ্ল্যাটলক লুপারে।',
    usageNoteBn: 'কোণ হিসাব: ১০০% স্পান পলিয়েস্টার সাধারণত ৪,০০০–৫,০০০ মিটার প্রতি কোণ।'
  },
  {
    categoryBn: 'নিট বনাম ওভেন কাপড়ের পার্থক্য',
    codeOrSpec: 'Knit (Single Jersey, Rib, Interlock, Fleece) vs Woven (Poplin, Twill, Denim)',
    detailsBn: 'নিট তৈরি হয় লুপ ইন্টারলক করে (নরম ও স্ট্রেচ হয়, মাপ কেজি-তে কেনা হয়)। ওভেন তৈরি হয় টানা-পড়েন (Warp & Weft) বুননে (মাপ গজ/মিটারে কেনা হয়)।',
    usageNoteBn: 'নিট সেলাইয়ে SUK/SES বলপয়েন্ট নিডেল ও ওভেনে R/SPI শার্প নিডেল ব্যবহার হয়।'
  },
  {
    categoryBn: 'জিএসএম (GSM = Grams per Square Meter)',
    codeOrSpec: '৯০–১৬০ Light · ১৭০–২৩০ Medium · ২৬০–৪২০+ Heavy',
    detailsBn: '১ মিটার × ১ মিটার কাপড়ের ওজন গ্রামে কত। স্ট্যান্ডার্ড টি-শার্ট ১৪০–১৮০ GSM, পোলো শার্ট ২০০–২২০ GSM, হুডি ফ্লিস ২৮০–৩৬০ GSM।',
    usageNoteBn: 'ফ্যাব্রিক কাটার দিয়ে গোল টুকরা (১০০ বর্গ সেমি) কেটে ডিজিটাল স্কেলে × ১০০ করলে GSM পাওয়া যায়।'
  },
  {
    categoryBn: 'ট্রিমস বনাম অ্যাক্সেসরিজ (Trims vs Accessories)',
    codeOrSpec: 'Main Label, Care Label, Size Tab, Zipper, Button, Interlining, Elastic, Polybag, Carton',
    detailsBn: 'Trims হলো যা সরাসরি পোশাকের সাথে সেলাই হয়ে যুক্ত থাকে (সুতা, বাটন, জিপার, লেবেল, ফিউজিং, ইলাস্টিক)। Accessories হলো প্যাকিং ও ডিসপ্লের উপকরণ (হ্যাংট্যাগ, পলিব্যাগ, হ্যাঙ্গার, কার্টন, স্কচটেপ)।',
    usageNoteBn: 'ট্রিমস কার্ডে মার্চেন্ডাইজার ও বায়ারের সই থাকলে তবেই বাল্ক ফ্লোরে কাটিং/স্যুইং শুরু করা যায়।'
  },
  {
    categoryBn: 'জিপার ও বাটনের মাপ (Zipper # ও Button Ligne)',
    codeOrSpec: 'Zipper #3, #5, #8, #10 | Button 14L, 18L, 24L, 32L',
    detailsBn: 'বাটনের মাপ হয় Ligne (L) এককে (1L = 0.635 mm; অর্থাৎ 40L = 1 inch)। শার্টের বাটন সাধারণত 14L–18L (9–11.5 mm), প্যান্ট/কোট 28L–36L। জিপার দাঁত: Nylon Coil, Vislon Plastic, Metal (#3 পকেট, #5/#8 জ্যাকেট)।',
    usageNoteBn: 'বায়ার অনুযায়ী বাটন পুল-টেস্ট (৯০ নিউটন / ১০ সেকেন্ড) ও জিপার নিকেল-ফ্রি টেস্ট বাধ্যতামূলক।'
  },
  {
    categoryBn: 'কার্টন ও পলিব্যাগ স্ট্যান্ডার্ড',
    codeOrSpec: '3-Ply / 5-Ply / 7-Ply Kraft Carton · BOPP / LDPE / PP Polybag',
    detailsBn: 'হালকা টি-শার্টে ৫-প্লাই (180–220 PSI বার্স্ট স্ট্রেংথ), ডেনিম/জ্যাকেটে ৭-প্লাই কার্টন। পলিব্যাগে শ্বাসরোধ সতর্কতা (Suffocation Warning) ও ভেন্টিলেশন হোল (৫ মিমি) থাকতে হয়।',
    usageNoteBn: 'কার্টন ডাবল-ওয়াল টেপিং এবং ভেতরে ডাম্প প্রোটেকশনের জন্য সিলিকা জেল (Silica Gel) দেওয়া হয়।'
  }
];

export const FLOOR_PROCESS_SPECS: ProcessSpecA2Z[] = [
  {
    stageBn: 'কাপড় রিল্যাক্সেশন ও কাটিং (Spreading & Cutting)',
    stageEn: 'Fabric Relaxation & Lay Cutting',
    standardParams: 'লাইক্রা/স্প্যান্ডেক্স ও নিট: ২৪–৪৮ ঘণ্টা রিল্যাক্স · ম্যাক্স প্লে উচ্চতা: ৪–৬ ইঞ্চি · মার্কার এফিশিয়েন্সি ৮২%–৯০%',
    criticalChecksBn: 'বিছানো কাপড়ে কোনো টেনশন থাকবে না; প্রতিটি প্যানেলের সাথে নাম্বার স্টিকার ও শেড ম্যাচিং (একই রোল থেকে ১টি বডি)।',
    rejectRiskBn: 'রিল্যাক্স ছাড়া কাটলে সেলাইয়ের পর সাইজ ছোট হয়ে যায় (Shrinkage Out) ও শেড ভ্যারিয়েশন হয়।'
  },
  {
    stageBn: 'কলার/প্লাকেট ফিউজিং (Fusing Machine)',
    stageEn: 'Interlining Bond Strength',
    standardParams: 'তাপমাত্রা: ১৩০–১৬০°C · প্রেশার: ২.৫–৪.০ kg/cm² · টাইম: ১২–১৮ সেকেন্ড (কম্পিউটারাইজড ফিউজিং বেল্ট)',
    criticalChecksBn: 'থার্মাল স্ট্রিপ টেস্টার দিয়ে আসল তাপমাত্রা চেক ও বন্ড-স্ট্রেংথ পিল টেস্ট (প্লাকেট/কলার ওয়াশে না খোলে)।',
    rejectRiskBn: 'ভুল তাপে ফিউজিং করলে বাবল (Bubbling), গ্লু স্ট্রাইক-থ্রু বা ওয়াশের পর কলার কুঁচকে যায়।'
  },
  {
    stageBn: 'গার্মেন্টস ওয়াশ (Washing Plant)',
    stageEn: 'Denim & Knit Enzyme / Acid / Laser Wash',
    standardParams: 'এনজাইম: ৪৫–৫৫°C · ব্লিচ: ৪০–৫০°C · ড্রায়ার: ৭০–৮৫°C · pH: ৫.৫–৭.০',
    criticalChecksBn: 'ওয়াশের আগে-পরে মেজারমেন্ট শ্রিঙ্কেজ %, শেড-টপ প্যানেল ম্যাচিং ও ক্রকিং/রাবিং কালার ফাস্টনেস (Dry/Wet >= 3.5–4)।',
    rejectRiskBn: 'অতিরিক্ত অ্যাসিড/ব্লিচ ব্যবহারে কাপড়ের টিয়ার স্ট্রেংথ কমে পকেট/ইলাস্টিক ছিঁড়ে যায়।'
  },
  {
    stageBn: 'ফিনিশিং, আয়রন ও নিডেল ডিটেকশন',
    stageEn: 'Finishing, Metal Check & Packing',
    standardParams: 'আয়রন টেবিল সাকশন + স্টিম: ১৪০–১৬০°C · মেটাল ডিটেক্টর: ১.০ বা ১.২ মিমি Fe টেস্ট কার্ড (৯-পয়েন্ট টেস্ট)',
    criticalChecksBn: 'ভাঙা সুই বা স্টেপল পিন থাকলে পুরো লট কোয়ারেন্টাইন; ভাঁজ করা মাপ প্যাকিং স্পেক অনুযায়ী ও হিউমিডিটি ড্রাই।',
    rejectRiskBn: 'একটি ভাঙা সুই বা মরিচা দাগ থাকলে সম্পূর্ণ শিপমেন্ট ক্রেতা বাতিল (Critical Claim) করতে পারে।'
  }
];

export const QUALITY_DEFECT_GROUPS: QualityDefectGroup[] = [
  {
    severityBn: 'ক্রিটিক্যাল ডিফেক্ট (Critical Defect — জিরো টলারেন্স)',
    severityEn: 'Safety & Regulatory — AQL 0 (Even 1 pc fails whole lot)',
    tone: 'rose',
    aqlStandard: 'AQL 0.0',
    examplesBn: 'পোশাকের ভেতর ভাঙা সুই/পিন/ধাতব অংশ, ধারালো বাটন/রিভেট কিনারা, শিশুর কাপড়ে আলগা ড্র-কর্ড বা ভুল সাইজ/কেয়ার লেবেল (Made in Bangladesh / Fiber Content ভুল), রক্ত বা পোকামাকড়ের দাগ।',
    actionBn: 'একটিও পাওয়া গেলে পুরো লট হোল্ড ও ১০০% পুনরায় মেটাল/কিউসি চেক বাধ্যতামূলক।'
  },
  {
    severityBn: 'মেজর ডিফেক্ট (Major Defect — ব্যবহার বা দৃশ্যমান বড় ত্রুটি)',
    severityEn: 'Affects appearance or function — Standard AQL 2.5',
    tone: 'amber',
    aqlStandard: 'AQL 2.5 (Standard Garment)',
    examplesBn: 'মেজারমেন্ট টলারেন্স আউট, স্কিপ স্টিচ, ওপেন সিম/ব্রোকেন স্টিচ, র-এজ (Raw Edge), পাকারিং, তেল/ময়লার দাগ, শেড ভ্যারিয়েশন (এক পাশে হালকা এক পাশে গাঢ়), হোল/কাপড় কাটা, কলার হাই-লো, বাটন/জিপার নষ্ট।',
    actionBn: 'ট্রাফিক লাইট ইন-লাইন QC প্রতি ২ ঘণ্টায় ৭ পিস চেক করে রেড/অ্যাম্বার হলে অপারেটরকে তাৎক্ষণিক সংশোধন করাবে।'
  },
  {
    severityBn: 'মাইনর ডিফেক্ট (Minor Defect — ছোটখাটো ত্রুটি)',
    severityEn: 'Does not affect function — Standard AQL 4.0',
    tone: 'slate',
    aqlStandard: 'AQL 4.0',
    examplesBn: '৩–৫ মিমি আলগা বা আনকাট সুতা (Uncut Thread), ভেতরের চক মার্ক, সামান্য ওভাররাইডিং বা অদৃশ্য পাশে ছোট জয়েন্ট স্টিচ।',
    actionBn: 'ফিনিশিং টেবিলে থ্রেড ট্রিমিং ও স্পট রিমুভার দিয়ে সহজেই সমাধান করা হয়।'
  }
];

export const AQL_INSPECTION_TABLE: AqlSampleRow[] = [
  { lotSize: '91 – 150 pcs', sampleCode: 'F', sampleQty: 20, aql15AccRej: '0 / 1', aql25AccRej: '1 / 2', aql40AccRej: '2 / 3' },
  { lotSize: '151 – 280 pcs', sampleCode: 'G', sampleQty: 32, aql15AccRej: '1 / 2', aql25AccRej: '2 / 3', aql40AccRej: '3 / 4' },
  { lotSize: '281 – 500 pcs', sampleCode: 'H', sampleQty: 50, aql15AccRej: '2 / 3', aql25AccRej: '3 / 4', aql40AccRej: '5 / 6' },
  { lotSize: '501 – 1,200 pcs', sampleCode: 'J', sampleQty: 80, aql15AccRej: '3 / 4', aql25AccRej: '5 / 6', aql40AccRej: '7 / 8' },
  { lotSize: '1,201 – 3,200 pcs', sampleCode: 'K', sampleQty: 125, aql15AccRej: '5 / 6', aql25AccRej: '7 / 8', aql40AccRej: '10 / 11' },
  { lotSize: '3,201 – 10,000 pcs', sampleCode: 'L', sampleQty: 200, aql15AccRej: '7 / 8', aql25AccRej: '10 / 11', aql40AccRej: '14 / 15' },
  { lotSize: '10,001 – 35,000 pcs', sampleCode: 'M', sampleQty: 315, aql15AccRej: '10 / 11', aql25AccRej: '14 / 15', aql40AccRej: '21 / 22' }
];

export const FOUR_POINT_SYSTEM_RULES = [
  { defectLength: '০ – ৩ ইঞ্চি (<= 7.5 cm)', points: '১ পয়েন্ট (1 pt)' },
  { defectLength: '৩ – ৬ ইঞ্চি (7.5 – 15 cm)', points: '২ পয়েন্ট (2 pts)' },
  { defectLength: '৬ – ৯ ইঞ্চি (15 – 23 cm)', points: '৩ পয়েন্ট (3 pts)' },
  { defectLength: '৯ ইঞ্চির বেশি (> 23 cm) বা হোল', points: '৪ পয়েন্ট (4 pts — সর্বাধিক প্রতি গজে ৪)' }
];

export const GARMENTS_FORMULAS_A2Z: FormulaCardA2Z[] = [
  {
    id: 'line-target',
    category: 'IE & Line',
    titleBn: 'লাইন টার্গেট প্রতি ঘণ্টা (Hourly Target)',
    titleEn: 'Hourly Production Target Formula',
    formula: 'Target / Hr = (Operators × 60 × Line Eff%) ÷ Style SMV',
    exampleBn: 'উদাহরণ: ৩০ অপারেটর, ৬৫% এফিশিয়েন্সি, ১২ মিনিট SMV -> (৩০ × ৬০ × ০.৬৫) ÷ ১২ = ৯৭.৫ (~৯৮ পিস/ঘণ্টা)'
  },
  {
    id: 'efficiency',
    category: 'IE & Line',
    titleBn: 'লাইন এফিশিয়েন্সি (%)',
    titleEn: 'Sewing Line Efficiency %',
    formula: 'Efficiency % = [(Output Pcs × SMV) ÷ (Manpower × Working Mins)] × 100',
    exampleBn: 'উদাহরণ: ৯০০ পিস × ১০ SMV ÷ (২৫ জন × ৪৮০ মিনিট) × ১০০ = ৭৫%'
  },
  {
    id: 'dhu',
    category: 'IE & Line',
    titleBn: 'ডিএইচইউ % (Defects Per Hundred Units)',
    titleEn: 'Quality DHU % Formula',
    formula: 'DHU % = (মোট পাওয়া ডিফেক্ট সংখ্যা ÷ মোট চেক করা পিস) × ১০০',
    exampleBn: '১০০ পিসে ৪টি ডিফেক্ট মিললে DHU = ৪% (স্ট্যান্ডার্ড টার্গেট: নিট < ২.৫%, ওভেন < ৩%)'
  },
  {
    id: 'knit-consumption',
    category: 'Fabric & Carton',
    titleBn: 'নিট টি-শার্ট/বডি কাপড় খরচ (Kg/Dozen)',
    titleEn: 'Knit T-Shirt Fabric Consumption',
    formula: 'Kg/Doz = [((BL + Slv + Allow) × (½ Chest + Allow) × 2 × GSM) ÷ 10,000,000] × 12 × (1 + Wastage%)',
    exampleBn: 'মাপ সেন্টিমিটারে (cm) নিয়ে ভাগ ১০,০০০,০০০ করলে ১ পিসের কেজি বের হয়; × ১২ ও ৫–৮% ওয়েস্টেজ যোগ করতে হয়।'
  },
  {
    id: 'woven-consumption',
    category: 'Fabric & Carton',
    titleBn: 'ওভেন শার্ট/প্যান্ট কাপড় খরচ (Yards/Dozen)',
    titleEn: 'Woven Fabric Consumption (Yds/Dz)',
    formula: 'Yds/Doz = [((Length + Allow) × (Width + Allow) × Parts) ÷ (36 × Cuttable Width")] × 12 × (1 + Wastage%)',
    exampleBn: 'মাপ ইঞ্চিতে (inch) নিয়ে কাপড়ের বর্ন/উইডথ (যেমন ৫৭") ও ৩৬ (১ গজ) দিয়ে ভাগ করলে গজ/ডজন বের হয়।'
  },
  {
    id: 'carton-cbm',
    category: 'Fabric & Carton',
    titleBn: 'কার্টন ভলিউম বা CBM হিসাব',
    titleEn: 'Export Carton CBM Formula',
    formula: 'CBM / Carton = (Length cm × Width cm × Height cm) ÷ 1,000,000',
    exampleBn: 'উদাহরণ: ৬০ × ৪০ × ৩০ সেমি কার্টন = ০.০৭২ CBM · ১টি ২০-ফুট কন্টেইনারে ~২৮–৩০ CBM এবং ৪০-ফুট হাই-কিউবে ~৬৪–৬৮ CBM ধরে।'
  },
  {
    id: 'fob-cm',
    category: 'Costing & L/C',
    titleBn: 'পোশাকের FOB ও CM খরচ হিসাব',
    titleEn: 'Garment Costing Breakdown (FOB)',
    formula: 'FOB Price / Pc = Fabric + Trims + Print/Emb/Wash + CM + Commercial/Overhead + Profit',
    exampleBn: 'CM (Cost of Making) = (ফ্যাক্টরি প্রতি মিনিট খরচ CPM × Style SMV) ÷ ফ্যাক্টরি এফিশিয়েন্সি।'
  },
  {
    id: 'lc-terms',
    category: 'Costing & L/C',
    titleBn: 'ইনকোটার্মস: FOB বনাম CIF বনাম EXW',
    titleEn: 'Export Incoterms Essentials',
    formula: 'FOB (Free On Board): চট্টগ্রাম বন্দর/জাহাজে তোলা পর্যন্ত ফ্যাক্টরির দায়িত্ব · CIF: জাহাজ ভাড়া ও ইনস্যুরেন্সসহ গন্তব্য বন্দর',
    exampleBn: 'বাংলাদেশের ৯০%+ গার্মেন্টস অর্ডার FOB (চট্টগ্রাম পোর্ট) বা FCA (ঢাকা এয়ারপোর্ট) শর্তে রপ্তানি হয়।'
  }
];

export const GARMENTS_A2Z_GLOSSARY: GlossaryTermA2Z[] = [
  { term: 'AQL', fullForm: 'Acceptable Quality Level', letter: 'A', meaningBn: 'ফাইনাল ইন্সপেকশনে কত পিস চেক করলে সর্বোচ্চ কয়টি মেজর ডিফেক্ট গ্রহণযোগ্য (সাধারণত AQL ২.৫)।', floorTipBn: 'বায়ার QC টেবিলে লট পাশ/ফেল নির্ধারণ করে।' },
  { term: 'AOP', fullForm: 'All-Over Print', letter: 'A', meaningBn: 'পুরো কাপড় জুড়ে রোলার বা ডিজিটাল প্রিন্ট করা ফেব্রিক (যেমন ফুল/স্ট্রিপ প্রিন্ট)।', floorTipBn: 'কাটিংয়ের আগে প্রিন্ট ডিরেকশন ও রিপিট মিলানো জরুরি।' },
  { term: 'Allowance', fullForm: 'Seam / Shrinkage Allowance', letter: 'A', meaningBn: 'সেলাইয়ের জয়েন্ট ও কাপড় সঙ্কোচনের জন্য প্যাটার্নে রাখা অতিরিক্ত কাপড় (যেমন ৩/৮" বা ১ সেমি)।', floorTipBn: 'স্যুইং অপারেটর অ্যালাউন্স কম/বেশি নিলে মেজারমেন্ট আউট হয়।' },
  { term: 'Assortment', fullForm: 'Color & Size Packing Ratio', letter: 'A', meaningBn: 'এক কার্টনে কোন রঙ ও কোন সাইজের কয় পিস পোশাক থাকবে তার তালিকা (যেমন S:2, M:4, L:4, XL:2)।', floorTipBn: 'ভুল অ্যাসোর্টমেন্ট দিলে প্যাকিং লিস্টে বড় ঝামেলা হয়।' },
  { term: 'B2B L/C', fullForm: 'Back-to-Back Letter of Credit', letter: 'B', meaningBn: 'বায়ারের মূল Master L/C জামানত রেখে সুতা, কাপড় ও ট্রিমস কেনার জন্য ফ্যাক্টরির খোলা ব্যাংক ঋণপত্র।', floorTipBn: 'সাধারণত মূল L/C মূল্যের সর্বোচ্চ ৭০–৭৫% পর্যন্ত খোলা যায়।' },
  { term: 'Bar-Tack', fullForm: 'Reinforcement Tack Stitch', letter: 'B', meaningBn: 'পকেট কর্নার, বেল্ট লুপ বা ফ্লাইয়ে চাপ সহ্য করার জন্য ঘন জিগজ্যাগ সেলাই (Juki LK-1900)।', floorTipBn: 'সঠিক স্টিচ কাউন্ট (৪২ স্টিচ) ও ০.০৫ মিমি হুক গ্যাপ লাগে।' },
  { term: 'BOM', fullForm: 'Bill of Materials', letter: 'B', meaningBn: 'একটি পোশাক বানাতে কোন কাপড়, সুতা, বাটন, লেবেল ও পলিব্যাগ কতটুকু লাগবে তার সম্পূর্ণ তালিকা।', floorTipBn: 'মার্চেন্ডাইজার ও স্টোরের মধ্যে একমাত্র নির্ভুল রেফারেন্স।' },
  { term: 'Bottleneck', fullForm: 'Slowest Operation in Line', letter: 'B', meaningBn: 'স্যুইং লাইনের যে প্রসেসে সবচেয়ে বেশি সময় লাগে এবং তার আগে কাজ জমে গিয়ে পরের অপারেটর বসে থাকে।', floorTipBn: 'IE ও সুপারভাইজার সবসময় বটলনেক পয়েন্ট আগে সমাধান করে।' },
  { term: 'Buyer', fullForm: 'Apparel Brand / Importer', letter: 'B', meaningBn: 'বিদেশি ক্রেতা ব্র্যান্ড (যেমন H&M, Zara, Primark, Gap, Target, Walmart, Uniqlo)।', floorTipBn: 'প্রতিটি বায়ারের আলাদা সাইজ গ্রেডিং ও কোয়ালিটি ম্যানুয়াল থাকে।' },
  { term: 'CAD', fullForm: 'Computer-Aided Design', letter: 'C', meaningBn: 'কম্পিউটারে ডিজিটাল প্যাটার্ন, গ্রেডিং ও মার্কার বানানোর সফটওয়্যার (Lectra, Gerber, Optitex)।', floorTipBn: 'মার্কার এফিশিয়েন্সি ১% বাড়লেও হাজার পিসে অনেক কাপড় বাঁচে।' },
  { term: 'Care Label', fullForm: 'Wash & Fiber Care Label', letter: 'C', meaningBn: 'পোশাকের বাম ভেতরের সাইড সিমে থাকা কাপড়ের % (100% Cotton), ধোয়ার নিয়ম ও Country of Origin।', floorTipBn: 'ভুল ফাইবার বা ভুল ওয়াশ সিম্বল দিলে ক্রিটিক্যাল রিজেক্ট হয়।' },
  { term: 'CBM', fullForm: 'Cubic Meter', letter: 'C', meaningBn: 'কার্টনের দৈর্ঘ্য × প্রস্থ × উচ্চতা অনুযায়ী আয়তন; জাহাজ ভাড়া ও কন্টেইনার লোডের মূল হিসাব।', floorTipBn: '৭০+ সিবিএম = ৪০ ফিট হাই-কিউব কন্টেইনার।' },
  { term: 'CM / CMT', fullForm: 'Cost of Making / Cut, Make & Trim', letter: 'C', meaningBn: 'শুধু পোশাক কাটা, সেলাই ও ফিনিশিং করার কারখানা মজুরি (কাপড়ের দাম ছাড়া)।', floorTipBn: 'ফ্যাক্টরির আসল আয় নির্ভর করে CM ও SMV-র ওপর।' },
  { term: 'CQD', fullForm: 'Cleanliness, Quality & Discipline / Cost-Quality-Delivery', letter: 'C', meaningBn: 'ফ্লোরের পরিচ্ছন্নতা, নির্ভুল মান ও সময়মতো ডেলিভারি নিশ্চিতের নীতি।', floorTipBn: '5S মেথড ফ্লোরে মেনে চলা হয়।' },
  { term: 'Denier / Ne', fullForm: 'Yarn Thickness Units', letter: 'D', meaningBn: 'Denier (যেমন 75D) কৃত্রিম সুতার ওজন (বেশি সংখ্যা = মোটা); Ne (যেমন 30s) তুলার সুতার নম্বর (বেশি সংখ্যা = চিকন)।', floorTipBn: 'সিঙ্গেল জার্সিতে 26s–30s এবং এলাস্টেনে 20D/40D ব্যবহার হয়।' },
  { term: 'DHU', fullForm: 'Defects Per Hundred Units', letter: 'D', meaningBn: 'প্রতি ১০০ পিস চেক করলে কয়টি ত্রুটি ধরা পড়ে তার শতকরা হার।', floorTipBn: 'লাইন ইনচার্জ প্রতিদিন টপ-৩ ডিফেক্ট বোর্ডে লিখে কমায়।' },
  { term: 'Dye Lot', fullForm: 'Fabric Dyeing Batch Number', letter: 'D', meaningBn: 'একবারে ডাইং মেশিনে রং হওয়া কাপড়ের ব্যাচ। লট বদলালে হালকা শেড পরিবর্তন হতে পারে।', floorTipBn: 'একই পোশাকে কখনোই ভিন্ন ডাই-লটের কাপড় একসাথে সেলাই করা যাবে না।' },
  { term: 'Ex-Factory', fullForm: 'Ex-Factory / ETD Date', letter: 'E', meaningBn: 'কারখানা থেকে মালভর্তি গাড়ি বন্দর বা ক্রেতার উদ্দেশ্যে বের হওয়ার নির্ধারিত চূড়ান্ত তারিখ।', floorTipBn: '১ দিন দেরি হলে বায়ার এয়ার-শিপমেন্ট (Air Freight) চার্জ কাটে।' },
  { term: 'FIFO', fullForm: 'First In First Out', letter: 'F', meaningBn: 'স্টোরে যে কাপড় বা ট্রিমস আগে এসেছে সেটি সবার আগে কাটিং বা ফ্লোরে ব্যবহার করা।', floorTipBn: 'পুরানো কাপড় জমে থেকে নষ্ট বা রঙ পরিবর্তন হওয়া ঠেকায়।' },
  { term: 'FOB', fullForm: 'Free On Board', letter: 'F', meaningBn: 'কাপড়-ট্রিমস-মজুরি-পরিবহনসহ চট্টগ্রাম বন্দর/জাহাজ পর্যন্ত পৌঁছানোর প্রতি পিস রপ্তানি মূল্য।', floorTipBn: 'গার্মেন্টস কোটেশনের সবচেয়ে প্রচলিত শর্ত।' },
  { term: 'Fusing', fullForm: 'Interlining / Fusible Bonding', letter: 'F', meaningBn: 'কলার, কাফ ও বাটন প্লাকেট শক্ত রাখতে কাপড়ের ভেতরে আঠালো বকরম/ইন্টারলাইনিং তাপে বসানো।', floorTipBn: 'প্রতি শিফটে পিল-স্ট্রেংথ টেস্ট জরুরি।' },
  { term: 'Gold Seal', fullForm: 'Signed Approved PP Sample', letter: 'G', meaningBn: 'বায়ার ও ফ্যাক্টরির সই-সিলসহ চূড়ান্ত অনুমোদিত PP স্যাম্পল যা দেখে পুরো বাল্ক প্রোডাকশন চলে।', floorTipBn: 'কাটিং, লাইন সুপারভাইজার ও QC টেবিলে সবসময় ঝোলানো থাকে।' },
  { term: 'Grading', fullForm: 'Size Range Increment', letter: 'G', meaningBn: 'বেস সাইজ (যেমন M) থেকে XS, S, L, XL, XXL সাইজের মাপ সমান হারে বাড়ানো বা কমানো।', floorTipBn: 'চেস্ট গ্রেডিং সাধারণত ২ সেমি (বা ১ ইঞ্চি) ও লেন্থ ১.৫ সেমি বাড়ে।' },
  { term: 'GSM', fullForm: 'Grams per Square Meter', letter: 'G', meaningBn: 'প্রতি বর্গমিটার কাপড়ের ওজন; কাপড় কতটুকু পাতলা বা মোটা তা বোঝায়।', floorTipBn: '+-৫% পর্যন্ত GSM টলারেন্স সাধারণত গ্রহণযোগ্য।' },
  { term: 'HSP', fullForm: 'High Point Shoulder', letter: 'H', meaningBn: 'কলার/গলা ও কাঁধের জয়েন্টের সর্বোচ্চ বিন্দু — এখান থেকে শার্ট/টি-শার্টের বডি লেন্থ মাপা হয়।', floorTipBn: 'QC টেপে মাপার সবচেয়ে প্রথম পয়েন্ট।' },
  { term: 'IE', fullForm: 'Industrial Engineering', letter: 'I', meaningBn: 'লাইন ব্যালেন্সিং, টাইম-স্টাডি, SMV তৈরি ও কর্মীদের উৎপাদনশীলতা বাড়ানোর ডিপার্টমেন্ট।', floorTipBn: 'বটলনেক অপারেশন চিহ্নিত করে এফিশিয়েন্সি বাড়ায়।' },
  { term: 'IQC', fullForm: 'Incoming Quality Control', letter: 'I', meaningBn: 'স্টোরে ঢোকা কাপড় ও ট্রিমস কাটিংয়ে দেওয়ার আগে ৪-পয়েন্ট ও শ্রিঙ্কেজ চেক করা।', floorTipBn: 'কাটিংয়ের আগেই খারাপ কাপড় ধরে ফেলে।' },
  { term: 'Kanban / WIP', fullForm: 'Work In Progress Control', letter: 'K', meaningBn: 'লাইনগুলোতে অপারেটরের টেবিলে আটকে থাকা অর্ধ-তৈরি মাল নিয়ন্ত্রণের পদ্ধতি।', floorTipBn: 'WIP কম থাকলে থ্রুপুট ও কোয়ালিটি ভালো থাকে।' },
  { term: 'Lab Dip', fullForm: 'Laboratory Dyeing Swatch', letter: 'L', meaningBn: 'বায়ারের প্যান্টোন কোড অনুযায়ী ল্যাবে ছোট কাপড়ে রঙের নমুনা ডাইং করে অ্যাপ্রুভাল নেওয়া।', floorTipBn: 'লাইটবক্সে (D65 / TL84 / UV) আলোতে শেড মিলানো হয়।' },
  { term: 'L/C', fullForm: 'Letter of Credit', letter: 'L', meaningBn: 'রপ্তানির বিপরীতে ক্রেতার ব্যাংকের পেমেন্ট গ্যারান্টি দলিল (Master L/C)।', floorTipBn: 'L/C শর্ত না মিললে ব্যাংক বিল আটকে দেয় (Discrepancy)।' },
  { term: 'Marker', fullForm: 'Cutting Pattern Layout', letter: 'M', meaningBn: 'বাল্ক কাটিংয়ে সব সাইজের প্যাটার্ন এক কাগজে সাজানো ম্যাপ যাতে কাপড় অপচয় কম হয়।', floorTipBn: 'মিনি মার্কার তৈরি করে ফ্যাব্রিক বুকিং ঠিক করা হয়।' },
  { term: 'MOQ', fullForm: 'Minimum Order Quantity', letter: 'M', meaningBn: 'কোনো মিল বা সাপ্লায়ারের কাছ থেকে কাপড়/জিপার/লেবেল অর্ডার করার সর্বনিম্ন পরিমাণ।', floorTipBn: 'ছোট অর্ডারে MOQ চার্জ (Surcharge) যোগ হতে পারে।' },
  { term: 'MSDS', fullForm: 'Material Safety Data Sheet', letter: 'M', meaningBn: 'স্পট রিমুভার, ডাই, এনজাইম ও প্রিন্ট কালি ব্যবহারের নিরাপদ নিয়ম ও বিপদ নির্দেশিকা।', floorTipBn: 'কমপ্লায়েন্স অডিটে কেমিক্যাল স্টোরে থাকা বাধ্যতামূলক।' },
  { term: 'Needle Detector', fullForm: 'Broken Metal/Needle Scanner', letter: 'N', meaningBn: 'প্যাকিংয়ের আগে প্রতিটি তৈরি পোশাক কনভেয়ার বেল্টে পাস করে ভেতরে ভাঙা সুই খোঁজা।', floorTipBn: '১.০ বা ১.২ মিমি ফেরাস কার্ড দিয়ে প্রতি ঘণ্টায় ক্যালিব্রেশন করতে হয়।' },
  { term: 'NPT', fullForm: 'Non-Productive Time', letter: 'N', meaningBn: 'মেশিন নষ্ট, কাপড় না থাকা বা বিদ্যুৎ বিভ্রাটের কারণে লাইনের অপচয় হওয়া উৎপাদন সময়।', floorTipBn: 'IE ও মেইনটেন্যান্স টিম NPT ৩%-এর নিচে রাখে।' },
  { term: 'OB', fullForm: 'Operation Bulletin', letter: 'O', meaningBn: 'কোন প্রসেসে কোন মেশিন, অ্যাটাচমেন্ট এবং কত জন অপারেটর লাগবে তার সম্পূর্ণ লাইন প্ল্যান।', floorTipBn: 'লাইন শুরু করার আগে সুপারভাইজার ও মেকানিক OB অনুসরণ করে।' },
  { term: 'POM', fullForm: 'Point of Measurement', letter: 'P', meaningBn: 'টেক প্যাকে পোশাকের কোথা থেকে কোথায় ফিতা ধরে মাপতে হবে তার নির্দিষ্ট নাম (যেমন Chest 1" below armhole)।', floorTipBn: 'প্রতিটি POM-এ +- টলারেন্স দেওয়া থাকে।' },
  { term: 'PP Sample', fullForm: 'Pre-Production Sample', letter: 'P', meaningBn: 'আসল বাল্ক কাপড়, আসল রঙ ও আসল ট্রিমস দিয়ে বানানো স্যাম্পল যা পাস হলে বাল্ক শুরু হয়।', floorTipBn: 'গোল্ড সিল (Gold Seal) হিসেবে স্যাম্পল লাইন ও QC টেবিলে রাখা হয়।' },
  { term: 'Proto / Fit', fullForm: 'Prototype & Fit Sample', letter: 'P', meaningBn: 'Proto হলো প্রথম ধারণা স্যাম্পল, আর Fit হলো মডেলের গায়ে পরিমাপ/লুক ঠিক করার স্যাম্পল।', floorTipBn: 'কমপক্ষে ১–২ রাউন্ড ফিট কমেন্ট শেষে সাইজ সেট হয়।' },
  { term: 'QC / QA', fullForm: 'Quality Control vs Quality Assurance', letter: 'Q', meaningBn: 'QC তৈরি পণ্যে ত্রুটি খুঁজে আলাদা করে; আর QA পুরো সিস্টেম ও প্রক্রিয়া ঠিক রেখে ত্রুটি হতে দেয় না।', floorTipBn: 'ফ্লোরে RFT (Right First Time) বাড়ানো QA-র মূল লক্ষ্য।' },
  { term: 'QCO', fullForm: 'Quick Changeover', letter: 'Q', meaningBn: 'একটি স্টাইল শেষ হয়ে নতুন স্টাইল লাইনে ওঠানোর মাঝের সময় ৩০–৪৫ মিনিটে নামিয়ে আনা।', floorTipBn: 'লাইন শেষের আগেই পরের স্টাইলের মেশিন-ফোল্ডার-কাটিং প্যানেল প্রস্তুত রাখতে হয়।' },
  { term: 'RFD / PFD', fullForm: 'Ready / Prepared For Dyeing', letter: 'R', meaningBn: 'গার্মেন্টস ডাইং বা প্রিন্ট করার জন্য স্কাউরিং-ব্লিচিং করা সাদা কাপড়।', floorTipBn: 'সেলাইয়ের সুতাও PFD (Cotton/Mercerized) ব্যবহার না করলে সুতা রঙ ধরবে না।' },
  { term: 'RFT', fullForm: 'Right First Time', letter: 'R', meaningBn: 'কোনো অল্টার/রিপেয়ার ছাড়াই প্রথম চেষ্টায় কত শতাংশ পোশাক এন্ড-লাইনে পাস হলো।', floorTipBn: 'বড় ফ্যাক্টরিতে RFT ৯২%+ থাকে।' },
  { term: 'RSC / Accord', fullForm: 'RMG Sustainability Council', letter: 'R', meaningBn: 'গার্মেন্টস কারখানার অগ্নিনিরাপত্তা, বৈদ্যুতিক ও ভবন কাঠামো তদারকির জাতীয়-আন্তর্জাতিক সংস্থা।', floorTipBn: 'ফায়ার ডোর, এক্সিট, ওয়্যারিং ও বিল্ডিং লোড পরীক্ষা করে।' },
  { term: 'SAM / SMV', fullForm: 'Standard Allowed Minute', letter: 'S', meaningBn: 'একজন দক্ষ অপারেটর স্বাভাবিক গতিতে অ্যালাউন্সসহ একটি প্রসেস/পোশাক বানাতে যে মিনিট সময় নেয়।', floorTipBn: 'যেমন বেসিক টি-শার্ট ৪.৫–৬ SMV, পোলো ১২–১৬ SMV, জিন্স প্যান্ট ১৮–২৫ SMV।' },
  { term: 'Shade Band', fullForm: 'Roll-wise Color Tone Grouping', letter: 'S', meaningBn: 'একই রঙের সব রোল থেকে ছোট সোয়াচ কেটে আলোতে সাজিয়ে A / B / C গ্রুপ করা।', floorTipBn: 'একই কাটিং-লে (Lay) বা এক বডিতে ভিন্ন গ্রুপের কাপড় মেশানো নিষেধ।' },
  { term: 'Shrinkage', fullForm: 'Dimensional Stability Change %', letter: 'S', meaningBn: 'ওয়াশ বা স্টিমের পর কাপড় দৈর্ঘ্যে/প্রস্থে কত শতাংশ ছোট হয় বা বাড়ে (যেমন -৪% / +২%)।', floorTipBn: 'প্রতিটি লটের শ্রিঙ্কেজ অনুযায়ী ভিন্ন প্যাটার্ন ব্যবহার হয়।' },
  { term: 'SMS', fullForm: 'Salesman Sample', letter: 'S', meaningBn: 'বায়ারের শোরুমে ডিসপ্লে করে আসন্ন সিজনের অর্ডার সংগ্রহের জন্য বানানো আসল মানের স্যাম্পল।', floorTipBn: 'ফিট ও ফিনিশিং নিখুঁত হওয়া অত্যন্ত জরুরি।' },
  { term: 'SOP', fullForm: 'Standard Operating Procedure', letter: 'S', meaningBn: 'প্রতিটি কাজের লিখিত ও ধাপে ধাপে নির্ধারিত সঠিক নিয়মাবলি।', floorTipBn: 'নিডেল পলিসি, কাটিং ও মেটাল ডিটেকশনের SOP বোর্ডে টাঙানো থাকে।' },
  { term: 'SPI', fullForm: 'Stitches Per Inch', letter: 'S', meaningBn: '১ ইঞ্চি সেলাইয়ের মধ্যে কয়টি স্টিচ বা ফোঁড় পড়ছে (যেমন নিটে ১০–১২, ডেনিমে ৭–৯, পাতলা শার্ট ১৪–১৬)।', floorTipBn: 'SPI কম হলে সিম খুলে যায় (Grinning), বেশি হলে কাপড় কেটে যায়।' },
  { term: 'Tech Pack', fullForm: 'Technical Package', letter: 'T', meaningBn: 'বায়ারের দেওয়া পোশাকের সম্পূর্ণ ব্লু-প্রিন্ট: স্কেচ, POM মাপ, স্টিচ কনস্ট্রাকশন, প্রিন্ট ও প্যাকিং নির্দেশিকা।', floorTipBn: 'অ্যাপের "টেক প্যাক গাইড" থেকে ইংরেজি শব্দ অনুবাদ করা যায়।' },
  { term: 'TNA', fullForm: 'Time and Action Calendar', letter: 'T', meaningBn: 'অর্ডার কনফার্ম থেকে শিপমেন্ট পর্যন্ত প্রতিটি কাজের (ল্যাব ডিপ, কাপড়, PP, কাটিং, এক্স-ফ্যাক্টরি) ডেডলাইন।', floorTipBn: 'প্রতিদিন TNA ফলোআপ করলে শিপমেন্ট মিস হয় না।' },
  { term: 'TOP Sample', fullForm: 'Top of Production Sample', letter: 'T', meaningBn: 'বাল্ক লাইনে সেলাই ও ফিনিশিং শুরু হওয়ার পর প্রথম দিকের কার্টন থেকে তুলে বায়ারকে পাঠানো স্যাম্পল।', floorTipBn: 'বায়ার বাল্কের মান ও প্যাকিং যাচাই করে শিপমেন্ট অনুমতি দেয়।' },
  { term: 'Traffic Light QC', fullForm: 'Hourly 7-Piece In-Line System', letter: 'T', meaningBn: 'লাইন QC প্রতি ২ ঘণ্টায় অপারেটরের ৭ পিস চেক করে কার্ড ঝোলায় (সবুজ = ০ ভুল, হলুদ = ১ ভুল, লাল = ২+ ভুল)।', floorTipBn: 'লাল কার্ড মানে সুপারভাইজার সাথে সাথে অপারেটরকে ঠিক না করলে পরের কাজ বন্ধ।' },
  { term: 'UD / UP', fullForm: 'Utilization Declaration / Permission', letter: 'U', meaningBn: 'শুল্কমুক্ত বন্ড সুবিধায় আনা কাপড়-ট্রিমস দিয়ে রপ্তানির বিপরীতে BGMEA/BKMEA বা কাস্টমস অনুমোদনপত্র।', floorTipBn: 'কমার্শিয়াল এক্সপোর্টের আগে UD ইস্যু অপরিহার্য।' },
  { term: 'UPC / Barcode', fullForm: 'Universal Product Code Sticker', letter: 'U', meaningBn: 'হ্যাংট্যাগ বা পলিব্যাগের ওপর থাকা কালার-সাইজ-স্টাইল স্ক্যানিং বারকোড স্টিকার।', floorTipBn: 'ভুল সাইজের বারকোড লাগালে স্টোরে স্ক্যান এরর হয় (Major Defect)।' },
  { term: 'Wastage %', fullForm: 'Cutting & Process Loss %', letter: 'W', meaningBn: 'কাটিংয়ের ঝুট, প্রিন্ট/ওয়াশ রিজেক্ট এবং রোল-এন্ড মিলিয়ে অতিরিক্ত কাপড়ের হিসাব (সাধারণত ৫%–১০%)।', floorTipBn: 'চওড়া কাপড়ে (Open Width) ওয়েস্টেজ কম হয়।' }
];
