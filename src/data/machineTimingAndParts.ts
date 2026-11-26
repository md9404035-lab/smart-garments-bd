import snlsHookImg from '../assets/images/timing_snls_hook_1795011384986.jpg';
import normalBrotherJukiImg from '../assets/images/timing_normal_brother_juki_1795012527796.jpg';
import digitalDdlImg from '../assets/images/timing_digital_ddl9000_1795011971613.jpg';
import twinNeedleImg from '../assets/images/timing_twin_needle_lh_1795011972385.jpg';
import overlockLooperImg from '../assets/images/timing_overlock_loopers_1795011385583.jpg';
import pegasusOverlockImg from '../assets/images/timing_pegasus_overlock_1795012527961.jpg';
import flatlockFoaImg from '../assets/images/timing_flatlock_foa_1795011385763.jpg';
import cylinderBedImg from '../assets/images/timing_cylinder_bed_1795012528943.jpg';
import flatbedCoverImg from '../assets/images/timing_flatbed_coverstitch_1795012529056.jpg';
import picotBlindImg from '../assets/images/timing_picot_blindstitch_1795012531209.jpg';
import kansaiWaistImg from '../assets/images/timing_kansai_waistband_1795011973001.jpg';
import zigzagLzImg from '../assets/images/timing_zigzag_lz2280_1795011972310.jpg';
import bartackHoleImg from '../assets/images/timing_bartack_buttonhole_1795011386369.jpg';
import patternAmsImg from '../assets/images/timing_pattern_ams210_1795011973789.jpg';
import sparePartsFlatlayImg from '../assets/images/sewing_spare_parts_1795011387193.jpg';
import ddl87007Img from '../assets/images/timing_2012_ddl8700_7_1795012948354.jpg';
import siruba747kImg from '../assets/images/timing_2012_siruba_747k_1795012948159.jpg';
import sirubaF007jImg from '../assets/images/timing_2012_siruba_f007j_1795012948928.jpg';
import jackF4ZojeImg from '../assets/images/timing_2012_jack_zoje_1795012950242.jpg';
import he800bMb1377Img from '../assets/images/timing_2012_he800b_mb1377_1795012949552.jpg';
import feedDogPlateImg from '../assets/images/feed_dog_throat_plate_1795277202325.jpg';
import servoMotorBinderImg from '../assets/images/servo_motor_binder_parts_1795277202233.jpg';

export type TimingVisualKey =
  | 'snls'
  | 'normal_brother_juki'
  | 'digital_snls'
  | 'twin_needle'
  | 'overlock'
  | 'pegasus_overlock'
  | 'flatlock'
  | 'cylinder_bed'
  | 'flatbed_coverstitch'
  | 'foa'
  | 'kansai'
  | 'zigzag'
  | 'picot_blindstitch'
  | 'bartack'
  | 'buttonhole'
  | 'pattern_ams';

export const SPARE_PARTS_OVERVIEW_IMAGE = sparePartsFlatlayImg;

export interface SparePartsCallout {
  num: string;
  labelBn: string;
  labelEn: string;
  codeHint: string;
}

export const SPARE_PARTS_CALLOUTS: SparePartsCallout[] = [
  { num: '১', labelBn: 'রোটারি হুক (Hirose / Koban)', labelEn: 'Rotary Hook Assembly', codeHint: 'B1830-127-0A0' },
  { num: '২', labelBn: 'ববিন কেস ও অ্যালুমিনিয়াম ববিন (Towa)', labelEn: 'Bobbin Case & Bobbins', codeHint: 'B1837-012-0A0' },
  { num: '৩', labelBn: 'ওভারলক/ফ্ল্যাটলক কার্বাইড নাইফ', labelEn: 'Carbide Upper/Lower Knives', codeHint: '118-45609 / 46003' },
  { num: '৪', labelBn: 'থ্রোট প্লেট (E14) ও ফিড ডগ (দাঁত)', labelEn: 'Throat Plate & Feed Dog', codeHint: 'B1109 / B1613' },
  { num: '৫', labelBn: 'প্রেসার ফুট সেট (P351, CR, Teflon, Zipper)', labelEn: 'Presser Feet (Std/CR/Teflon)', codeHint: 'P351 / CR1/16 / T35' },
  { num: '৬', labelBn: 'A10 বায়াস বাইন্ডার ও হেম ফোল্ডার', labelEn: 'SS Bias Binder Folder', codeHint: 'A10 / Daya Folder' },
  { num: '৭', labelBn: 'জাপানি/জার্মান নিডেল (Organ / Schmetz / Groz)', labelEn: 'Industrial Sewing Needles', codeHint: 'DB×1 / DC×27 / UY128' },
  { num: '৮', labelBn: 'স্টিল চিমটা, স্ক্রু-ড্রাইভার ও মেকানিক টুলস', labelEn: 'Tweezers & Timing Tools', codeHint: '0.05mm Gauge' },
];

export interface GalleryPhotoItem {
  url: string;
  labelBn: string;
  labelEn: string;
  stepRuleBn?: string;
  stepRuleEn?: string;
}

export interface MachineTimingSpec {
  id: string;
  visualKey: TimingVisualKey;
  isNewUpdated?: boolean;
  eraTag?: '2010-15' | 'updated' | 'photo-series';
  imageUrl: string;
  imageCaptionBn: string;
  imageCaptionEn: string;
  galleryPhotos?: GalleryPhotoItem[];
  machineBn: string;
  machineEn: string;
  models: string;
  needleSystem: string;
  needleBarHeight: string;
  hookOrLooperTiming: string;
  clearanceMm: string;
  needleGuardSpec: string;
  feedDogTiming: string;
  tensionAndKnifeSpec: string;
  commonMistakesBn: string;
  commonMistakesEn: string;
  mechanicChecklistBn: string[];
}

export interface SparePartItem {
  id: string;
  machineType:
    | 'SNLS (প্লেইন)'
    | 'Overlock (ওভারলক)'
    | 'Flatlock (ফ্ল্যাটলক)'
    | 'FOA / Chainstitch'
    | '2-Needle & Zigzag'
    | 'Kansai & Pattern'
    | 'Bartack / Button'
    | 'Motor & Folder';
  imageUrl: string;
  imageLabelBn: string;
  partNameBn: string;
  partNameEn: string;
  oemPartNo: string;
  topBrands: string;
  materialOrSpec: string;
  functionBn: string;
  replaceIntervalBn: string;
}

export interface PartsPartyCategory {
  id: string;
  imageUrl: string;
  partyTypeBn: string;
  partyTypeEn: string;
  famousGlobalBrands: string[];
  bdMarketHubsBn: string;
  itemsSuppliedBn: string;
  qualityVerifyTipBn: string;
}

export const MACHINE_TIMING_SPECS: MachineTimingSpec[] = [
  {
    id: 'photo-series-juki-ddl7000a',
    visualKey: 'snls',
    isNewUpdated: true,
    eraTag: 'photo-series',
    imageUrl: '/assets/aistudio/IMG_20261123_181127_960_b998bfd3.jpg',
    imageCaptionBn: 'আপনার ফটোর মেশিন: JUKI DDL-7000A S7NB (ডাইরেক্ট-ড্রাইভ প্লেইন সিরিজ: 7000A-7 / 7000AS-7 / 7000AH-7 / 8700-7 / 9000C)',
    imageCaptionEn: 'Uploaded Machine Series: JUKI DDL-7000A S7NB Direct-Drive Single Needle Lockstitch Series',
    galleryPhotos: [
      {
        url: '/assets/aistudio/IMG_20261123_181127_960_b998bfd3.jpg',
        labelBn: 'ধাপ ১: আসল মডেল ও নিডেল-বার মার্কিং (JUKI DDL-7000A)',
        labelEn: 'Step 1: Model Plate & Needle Bar Height',
        stepRuleBn: 'ফেস প্লেট খুলে নিডেল BDC (সর্বনিম্ন)-তে নিচ থেকে ৩য় দাগ ও ২.০ মিমি রাইজে ২য় দাগ বুশিংয়ে মিলিয়ে লক করুন।',
        stepRuleEn: 'Lock 3rd bar mark at BDC and 2nd mark at 2.0mm rise flush with lower bushing.',
      },
      {
        url: snlsHookImg,
        labelBn: 'ধাপ ২: রোটারি হুক ও ২.০mm রাইজ টাইমিং',
        labelEn: 'Step 2: Rotary Hook & 2.0mm Rise Timing',
        stepRuleBn: 'নিডেল ২.০ মিমি ওঠার সময় হুকের ৩টি অ্যালেন স্ক্রু ঢিলা করে হুক টিপ নিডেল আইয়ের ১.০–১.২ মিমি উপরে ও ০.০৫ মিমি সাইড গ্যাপে টাইট দিন।',
        stepRuleEn: 'At 2.0mm rise, set hook tip 1.0–1.2mm above eye with 0.05–0.08mm scarf gap.',
      },
      {
        url: digitalDdlImg,
        labelBn: 'ধাপ ৩: ডাইরেক্ট-ড্রাইভ প্যানেল ও রিটেইনার গ্যাপ',
        labelEn: 'Step 3: Direct-Drive Head & Retainer Gap',
        stepRuleBn: 'ববিন কেস রিটেইনার ফিঙ্গারের ফাঁক ০.৭ মিমি রাখুন এবং প্যানেলে অয়েল-লাইট / Error-07 ও নিডেল-আপ হোম পজিশন চেক করুন।',
        stepRuleEn: 'Keep bobbin retainer gap at 0.7mm and verify panel home position.',
      },
      {
        url: feedDogPlateImg,
        labelBn: 'ধাপ ৪: ফিড ডগ (০.৮mm) ও UTT অটো কাটার',
        labelEn: 'Step 4: Feed Dog & UTT Trimmer Setup',
        stepRuleBn: 'ফিড ডগ উচ্চতা ০.৮ মিমি (ভারী AH-তে ১.০ মিমি) ও হ্যান্ডহুইল মার্ক ২৯৫°–৩০৫°-এ রেখে UTT মুভিং/ফিক্সড নাইফ মেলান।',
        stepRuleEn: 'Set feed dog 0.8mm high and align UTT cam collar at 295°–305° handwheel mark.',
      },
    ],
    machineBn: 'JUKI DDL-7000A S7NB ও DDL-7000/8700/9000 সিরিজ',
    machineEn: 'JUKI DDL-7000A S7NB & DDL-7000/8700/9000 Series',
    models: 'DDL-7000A-7 (S7NB স্ট্যান্ডার্ড) | DDL-7000AS-7 (হালকা/নিট) | DDL-7000AH-7 (ভারী ডেনিম) | DDL-8700-7 | DDL-8100E | DDL-9000C',
    needleSystem: 'DB×1 (16×231) · #9–#14 (S7NB/AS) | #16–#18 (AH ভারী)',
    needleBarHeight: 'নিডেল সর্বনিম্ন (BDC) থেকে ২.০ মিমি রাইজ (নিডেল বারের নিচ থেকে ৩য় দাগ বুশিংয়ের নিচের কিনারায় সমান রাখুন; AH হেভিতে ২.২ মিমি)',
    hookOrLooperTiming: 'পুলি ঘুরিয়ে নিডেল ২.০ মিমি ওঠালে নিডেল বারের ২য় দাগ বুশিংয়ে মিলবে — ঠিক সেই মুহূর্তে হুকের ৩ স্ক্রু ঢিলা করে হুকের তীক্ষ্ণ পয়েন্ট নিডেলের আইয়ের ১.০–১.২ মিমি উপরে ও স্কার্ফের ঠিক মাঝখানে এনে স্ক্রু টাইট দিন',
    clearanceMm: 'হুক পয়েন্ট ↔ নিডেল স্কার্ফ গ্যাপ: 0.05 – 0.08 mm (একটি পাতলা কাগজ সহজে যাতায়াত করবে, নিডেলে লাগবে না) | রিটেইনার গ্যাপ: 0.7 mm',
    needleGuardSpec: 'হুকের নিডেল-গার্ড পাত নিডেলের পেছনে ০.০৩–০.০৫ মিমি গ্যাপে সাপোর্ট দেবে যেন মোটা সিম পার হওয়ার সময় নিডেল বেঁকে না যায়',
    feedDogTiming: 'মেশিনের তলায় ফিড রকার স্ক্রু ঢিলা করে থ্রোট প্লেটের উপরে ফিড ডগ উচ্চতা ০.৮ মিমি (7000A/AS) বা ১.০–১.২ মিমি (7000AH) সেট করুন; নিডেলের আই প্লেটে ঢোকার সময় ফিড ডগ প্লেটের সমান্তরাল থাকবে',
    tensionAndKnifeSpec: 'DDL-7000A অটো নাইফ (UTT): পেছনের ক্যাম কলার ২৯৫°–৩০৫° (হ্যান্ডহুইলের সাদা মার্কিং বিন্দু) রেখে মুভিং ও ফিক্সড নাইফ মেলান — কাটার পর ৩–৪ মিমি সুতা থাকবে; ববিন টেনশন ২০–২৫ গ্রাম',
    commonMistakesBn: 'DDL-7000A-তে স্কিপ স্টিচ, সুতা কাটা বা Error-01/Error-07 হলে প্রথমে নিডেল বার ২.০ মিমি রাইজ ও হুক পয়েন্টের ভোঁতা ভাব দেখুন; UTT ক্যাম নড়ে গেলে মুভিং নাইফ নিডেলে আঘাত করে।',
    commonMistakesEn: 'U07 motor-lock, mistimed 2.0mm rise or UTT cam slippage on DDL-7000A-7 breaks needles and drops stitches.',
    mechanicChecklistBn: [
      'ধাপ ১ (নিডেল বার ঠিক করা): ফেস প্লেট খুলে ক্র্যাংক কানেক্টিং রডের পাশের স্ক্রু ঢিলা করে নিডেল BDC-তে ৩য় দাগ ও ২.০ মিমি রাইজে ২য় দাগ বুশিংয়ে মিলান',
      'ধাপ ২ (হুক টাইমিং): নিচে হুকের ৩টি অ্যালেন স্ক্রু ঢিলা করে ২.০ মিমি রাইজে হুক টিপ নিডেল আইয়ের ১.২ মিমি উপরে এবং ০.০৫ মিমি সাইড গ্যাপে লক করুন',
      'ধাপ ৩ (ফিড ডগ ও ডেনিম/নিট মিল): নিচের ফিড এক্সেন্ট্রিক স্ক্রু দিয়ে সিনক্রোনাইজ (নিডেল নামার আগে ফিড সমান্তরাল) ও উচ্চতা ০.৮ মিমি ঠিক করুন',
      'ধাপ ৪ (UTT অটো কাটার ও এরর ঠিক): পেছনের সোলেনয়েড ক্যাম ও হ্যান্ডহুইলের মার্কিং ২৯৫°–৩০৫°-এ এনে ফিক্সড নাইফের চাপ টেস্ট করুন',
    ],
  },
  {
    id: 'photo-series-pegasus-m952',
    visualKey: 'pegasus_overlock',
    isNewUpdated: true,
    eraTag: 'photo-series',
    imageUrl: '/assets/aistudio/IMG_20261123_184921_987_897f583c.jpg',
    imageCaptionBn: 'আপনার ফটোর মেশিন: PEGASUS M952-52H (Spec 2X4 · Device D222 — ৪/৫-সুতা M900/M932/M952/M970 সিরিজ)',
    imageCaptionEn: 'Uploaded Machine Series: PEGASUS M952-52H Spec 2X4 Device D222 Overlock Series',
    galleryPhotos: [
      {
        url: '/assets/aistudio/IMG_20261123_184921_987_897f583c.jpg',
        labelBn: 'ধাপ ১: আসল নেমপ্লেট ও নিডেল-বার হাইট (৯.৮mm)',
        labelEn: 'Step 1: Model Plate & 9.8mm Needle Height',
        stepRuleBn: 'থ্রোট প্লেট থেকে সর্বোচ্চ (TDC) অবস্থায় বাম DC×27 নিডেলের টিপ ঠিক ৯.৮ মিমি (৯.৫–১০.০ মিমি) উচ্চতায় লক করুন।',
        stepRuleEn: 'Set left DC×27 needle tip at 9.8mm above throat plate at TDC.',
      },
      {
        url: pegasusOverlockImg,
        labelBn: 'ধাপ ২: পেগাসাস লোয়ার লুপার সুইং (৩.০–৩.২mm)',
        labelEn: 'Step 2: Pegasus Lower Looper (3.0–3.2mm)',
        stepRuleBn: 'পেগাসাসে জুকির মতো ৩.৫ মিমি নয় — লোয়ার লুপার পুরো বামে গেলে বাম নিডেল সেন্টার থেকে ঠিক ৩.০–৩.২ মিমি ও ০.০৫ মিমি স্কার্ফ গ্যাপে সেট করুন।',
        stepRuleEn: 'Lock lower looper dead-left swing-back at 3.0–3.2mm from left needle center.',
      },
      {
        url: overlockLooperImg,
        labelBn: 'ধাপ ৩: আপার লুপার ক্রস ও ফ্রন্ট নিডেল গার্ড',
        labelEn: 'Step 3: Upper Looper & Front Needle Guard',
        stepRuleBn: 'লোয়ার লুপার ডানে ফেরার সময় আপার লুপার টিপ নিচের লুপারের চোখের ১.০ মিমি উপরে ক্রস করবে; ফ্রন্ট গার্ড দুই নিডেলে ০.০৩ মিমি আলতো রাখুন।',
        stepRuleEn: 'Cross upper looper 1.0mm above lower looper eye; kiss front guard to needles lightly.',
      },
      {
        url: feedDogPlateImg,
        labelBn: 'ধাপ ৪: ফিড ডগ (০.৯mm), কার্বাইড নাইফ ও D222 কাটার',
        labelEn: 'Step 4: Feed Dog, Knives & D222 Cutter',
        stepRuleBn: 'লোয়ার নাইফ থ্রোট প্লেটের সমান (০ মিমি) বসিয়ে আপার নাইফ ১.০ মিমি বাইট দিন এবং D222 অটো কাটার এয়ার প্রেশার ০.৪–০.৫ MPa পরীক্ষা করুন।',
        stepRuleEn: 'Flush lower knife to plate, set 1.0mm upper bite and 0.4–0.5 MPa D222 air cutter.',
      },
    ],
    machineBn: 'PEGASUS M952-52H (2X4 · D222) ও M900/M932/M970 সিরিজ',
    machineEn: 'PEGASUS M952-52H (Spec 2X4 · D222) & M900 Series Overlock',
    models: 'Pegasus M952-52H (2X4 হেভি/নিট, D222) | M952-86 (৫-সুতা) | M932-52 (৩-সুতা) | M970 (হেভি ডেনিম) | M700 / M800 / EX5214',
    needleSystem: 'DC×27 (B27) · #9/#11 (সিঙ্গেল জার্সি) | #14 (ফ্লিস/52H) | ৪-সুতা গেজ ২×৪ মিমি',
    needleBarHeight: 'থ্রোট প্লেট থেকে নিচের নিডেল একদম উপরে (TDC) থাকা অবস্থায় বাম নিডেলের টিপ পর্যন্ত ঠিক ৯.৫ – ১০.০ মিমি (M952-52H এর জন্য ৯.৮ মিমি)',
    hookOrLooperTiming: 'লোয়ার লুপার বামে একদম শেষে গিয়ে (Dead Left) বাম নিডেলের সেন্টার থেকে পিন/ভার্নিয়ার মেপে ঠিক ৩.০ – ৩.২ মিমি থাকবে (মনে রাখবেন: পেগাসাসে ৩.০–৩.২ মিমি, জুকিতে ৩.৫ মিমি); আপার লুপার লোয়ার লুপারের চোখের (Eye) ১.০–১.৫ মিমি উপরে ক্রস করবে',
    clearanceMm: 'লোয়ার লুপার টিপ ↔ নিডেল স্কার্ফ: 0.05 – 0.08 mm | আপার লুপার ↔ লোয়ার লুপার: 0.05 – 0.10 mm | আপার লুপার ডান নিডেল: 0.10 mm',
    needleGuardSpec: 'ফ্রন্ট নিডেল গার্ড (সামনের পাত) বাম ও ডান দুই নিডেলেই ০.০–০.০৩ মিমি আলতোভাবে লাগানো থাকবে (ধাক্কা দিয়ে নিডেল বাঁকা করবেন না); রিয়ার গার্ড সাপোর্ট ০.০৫ মিমি',
    feedDogTiming: 'মেইন ও ডিফারেন্সিয়াল ফিড ডগ থ্রোট প্লেটের উপরে ০.৮–১.০ মিমি (52H ভারী কাজে ১.০–১.১ মিমি); ডগ যেন প্লেটের খাঁজে না ঘষে; ডিফারেন্সিয়াল লিভার ১.০–১.২ এ রাখুন',
    tensionAndKnifeSpec: 'Device D222 অটো থ্রেড চেইন কাটার: এয়ার প্রেশার ০.৪–০.৫ MPa রাখুন; কার্বাইড লোয়ার নাইফ থ্রোট প্লেটের সমান (০.০ মিমি) রেখে আপার নাইফ ১.০ মিমি নিচে বাইট দেবেন',
    commonMistakesBn: 'Pegasus M952-এ ভুল করে ৩.৫ মিমি লুপার সুইং দিলে বা ফ্রন্ট গার্ড ঠিক না করলে সাইড সিমের মোটা জায়গায় স্কিপ পড়ে ও সুতা কাটে; D222 কাটার জ্যাম হলে ভ্যাকুয়াম ফিল্টার পরিষ্কার করুন।',
    commonMistakesEn: 'Setting 3.5mm swing instead of Pegasus 3.0-3.2mm drops chains; misadjusted front guard causes needle breakage on thick side seams.',
    mechanicChecklistBn: [
      'ধাপ ১ (নিডেল হাইট ৯.৮mm): টপ কভার খুলে নিডেল-বার ক্ল্যাম্প স্ক্রু দিয়ে প্লেট থেকে বাম নিডেল টিপ ৯.৮ মিমি ও ডান নিডেল একই সমতলে সেট করুন',
      'ধাপ ২ (লোয়ার লুপার ৩.০–৩.২mm): লোয়ার লুপার রকার স্ক্রু ঢিলা করে বাম নিডেল সেন্টার থেকে টিপ ৩.১ মিমি ও পেছনে ০.০৫ মিমি গ্যাপে লক করুন',
      'ধাপ ৩ (আপার লুপার ও গার্ড): লোয়ার লুপার ডানে ফেরার সময় আপার লুপার টিপ নিচের লুপারের আইয়ের উপরে ০.৮–১.০ মিমি উপরে ক্রস করান এবং ফ্রন্ট গার্ড সেট করুন',
      'ধাপ ৪ (নাইফ ও D222 কাটার): লোয়ার নাইফ প্লেটের সমান ফ্ল্যাশ করে আপার নাইফ স্প্রিং টেনশন দিন এবং D222 এয়ার সাকশন চেক করুন',
    ],
  },
  {
    id: 'photo-series-pegasus-w662p',
    visualKey: 'cylinder_bed',
    isNewUpdated: true,
    eraTag: 'photo-series',
    imageUrl: '/assets/aistudio/IMG_20261123_181118_386_a3f0b69a.jpg',
    imageCaptionBn: 'আপনার ফটোর মেশিন: PEGASUS W662PCH-01G (Spec 356BS · Device UT3R/D332 — W500/W600/W1500/W3600 ফ্ল্যাটলক সিরিজ)',
    imageCaptionEn: 'Uploaded Machine Series: PEGASUS W662PCH-01G (Spec 356BS, UT3R/D332) Cylinder-Bed Flatlock Series',
    galleryPhotos: [
      {
        url: '/assets/aistudio/IMG_20261123_181118_386_a3f0b69a.jpg',
        labelBn: 'ধাপ ১: আসল নেমপ্লেট ও ৩-নিডেল হাইট (১০.৮mm)',
        labelEn: 'Step 1: Model Plate & 10.8mm Needles',
        stepRuleBn: '৩টি UY 128 GAS নিডেল প্লেট সারফেস থেকে সর্বোচ্চ অবস্থায় ঠিক ১০.৮ মিমি সমান উচ্চতায় এবং স্কার্ফ পুরো পেছন দিকে মিলিয়ে টাইট দিন।',
        stepRuleEn: 'Level all 3 UY 128 GAS needles at 10.8mm TDC with scarves facing straight back.',
      },
      {
        url: cylinderBedImg,
        labelBn: 'ধাপ ২: সিলিন্ডার-বেড লুপার সুইং (৩.১–৩.৩mm)',
        labelEn: 'Step 2: Cylinder-Bed Looper Swing (3.1–3.3mm)',
        stepRuleBn: 'ডান পাশের ১নং নিডেল সেন্টার থেকে লুপার ব্যাক-সুইং ৩.১–৩.৩ মিমি সেট করে ৩টি নিডেলেরই স্কার্ফের সাথে ০.০৫ মিমি গ্যাপ রাখুন।',
        stepRuleEn: 'Set looper back-swing at 3.1–3.3mm from right needle center and 0.05mm scarf gap.',
      },
      {
        url: flatlockFoaImg,
        labelBn: 'ধাপ ৩: লুপার অ্যাভয়েড (০.৩০mm) ও রিয়ার গার্ড',
        labelEn: 'Step 3: Looper Avoid (0.30mm) & Rear Guard',
        stepRuleBn: 'লুপার পেছনে রিটার্নের সময় নিডেলের সামনের দিক থেকে ০.২৫–০.৩৫ মিমি ফাঁক (Avoid Motion) এবং রিয়ার নিডেল গার্ড ০.০৫ মিমি সাপোর্ট ঠিক করুন।',
        stepRuleEn: 'Set 0.25–0.35mm looper return avoid gap and 0.05mm rear guard contact.',
      },
      {
        url: flatbedCoverImg,
        labelBn: 'ধাপ ৪: UT3R আন্ডার-বেড কাটার, স্প্রেডার ও D332 লিফট',
        labelEn: 'Step 4: UT3R Trimmer, Spreader & D332 Lift',
        stepRuleBn: 'টপ স্প্রেডার উচ্চতা ৫.৫ মিমি, থ্রোট প্লেটের নিচে UT3R মুভিং ব্লেড জিরো মার্কিং এবং D332 অটো ফুট লিফট প্রেশার চেক করুন।',
        stepRuleEn: 'Set top spreader to 5.5mm, align UT3R under-bed blades, and check D332 pneumatic lift.',
      },
    ],
    machineBn: 'PEGASUS W662PCH-01G (356BS · UT3R/D332) ও W500/W600/W1500/W3600 সিরিজ',
    machineEn: 'PEGASUS W662PCH-01G (356BS · UT3R/D332) & W500/W600 Flatlock Series',
    models: 'Pegasus W662PCH-01G (356BS 5.6mm, UT3R/D332) | W664P (6.4mm) | W562P | W1562P | W3662P | WT562',
    needleSystem: 'UY 128 GAS (TV×7) · #9 / #10 / #11 (Spec 356BS = ৩-নিডেল ৫.৬ মিমি বটম/স্লিভ হ্যাম গেজ)',
    needleBarHeight: 'সর্বোচ্চ অবস্থানে (TDC) থ্রোট প্লেটের উপরিভাগ থেকে ৩টি নিডেলের টিপ ঠিক ১০.৫ – ১১.০ মিমি (W662PCH-তে ১০.৮ মিমি স্ট্যান্ডার্ড — বাঁ দিকের নিডেল আগে মিলান)',
    hookOrLooperTiming: 'ডান পাশের ১নং নিডেলের সেন্টার থেকে লুপার ডানে ব্যাক-সুইং ঠিক ৩.১ – ৩.৩ মিমি দূরে থাকবে; লুপার সামনে আসার সময় নিডেল আইয়ের ঠিক ১.০–১.২ মিমি উপরে ৩টি স্কার্ফ পার করবে এবং রিটার্নে নিডেলের পিছনের গ্যাপ ০.৩০ মিমি',
    clearanceMm: 'লুপার টিপ ↔ ৩ নিডেল স্কার্ফ: 0.05 – 0.08 mm | রিটার্ন অ্যাভয়েড (Looper Avoid): 0.25 – 0.35 mm | টপ স্প্রেডার হাইট: ৫.৫ মিমি',
    needleGuardSpec: 'রিয়ার নিডেল গার্ড ৩টি নিডেলের সাথেই ০.০২–০.০৫ মিমি গ্যাপে সমানভাবে থাকবে এবং ফ্রন্ট গার্ড নিডেলে ধাক্কা দেবে না — বটম হ্যামিং ক্রস-সিমে এটি সবচেয়ে জরুরি',
    feedDogTiming: 'মেইন ও ডিফারেন্সিয়াল ফিড উচ্চতা ০.৮–১.০ মিমি; Device D332 (অটো প্রেসার ফুট লিফট) প্যাডেল/নিউম্যাটিক প্রেশার ০.৪–০.৫ MPa ও হ্যামিং গাইড ফোল্ডার সমান্তরাল রাখুন',
    tensionAndKnifeSpec: 'Device UT3R হলো আন্ডার-বেড ও টপ-স্প্রেডার অটো থ্রেড কাটার — থ্রোট প্লেটের নিচে UT3R মুভিং ব্লেড ও স্প্রিং পরিষ্কার রাখুন এবং স্টপ ক্যাম হ্যান্ডহুইলের মার্কিং অনুযায়ী জিরো পজিশনে লক করুন',
    commonMistakesBn: 'W662PCH-তে লুপার অ্যাভয়েড ক্লিয়ারেন্স (Avoid Motion ০.৩০mm) আউট হলে পেছনে ফেরা লুপার নিডেলের সুতা কেটে দেয়; আর UT3R ক্যাম নড়ে গেলে নিডেল ও সুতা কাটার ব্লেড ভেঙে যায়।',
    commonMistakesEn: 'Incorrect looper avoid motion (0.30mm) or UT3R blade timing severs needle threads at thick bottom-hem joints.',
    mechanicChecklistBn: [
      'ধাপ ১ (নিডেল ১০.৮mm): থ্রোট প্লেট খুলে ৩টি UY 128 GAS নিডেল সমান উঁচুতে (১০.৮ মিমি) এবং স্কার্ফ পুরো পেছনে সোজা আছে কিনা মিলান',
      'ধাপ ২ (লুপার সুইং ৩.২mm): ডান নিডেল সেন্টার থেকে ৩.১–৩.৩ মিমি দূরত্বে লুপার লক করে ৩টি নিডেলের স্কার্ফের সাথে ০.০৫ মিমি গ্যাপ নিশ্চিত করুন',
      'ধাপ ৩ (Avoid ও রিয়ার গার্ড): লুপার পেছনে ফেরার সময় নিডেলের সামনের দিক থেকে ০.৩০ মিমি ফাঁক ও রিয়ার গার্ড ০.০৫ মিমি সাপোর্ট ঠিক করুন',
      'ধাপ ৪ (UT3R ট্রিমার ও D332): নিচের UT3R ব্লেড ক্যাম মার্কিং মিলিয়ে ৩.৫ মিমি সুতা টেইল টেস্ট করুন এবং টপ স্প্রেডার ৫.৫ মিমি সেট করুন',
    ],
  },
  {
    id: 'photo-series-brother-he800c',
    visualKey: 'buttonhole',
    isNewUpdated: true,
    eraTag: 'photo-series',
    imageUrl: '/assets/aistudio/IMG_20261123_184908_827_9f923fc5.jpg',
    imageCaptionBn: 'আপনার ফটোর মেশিন: BROTHER HE-800C-3 (বাটনহোল সিরিজ: HE-800C-2 / HE-800C-3 / HE-800B / HE-800A / HE-800E)',
    imageCaptionEn: 'Uploaded Machine Series: BROTHER HE-800C-3 Electronic Lockstitch Buttonhole Series',
    galleryPhotos: [
      {
        url: '/assets/aistudio/IMG_20261123_184908_827_9f923fc5.jpg',
        labelBn: 'ধাপ ১: আসল নেমপ্লেট ও জিগজ্যাগ ২.৪mm রাইজ',
        labelEn: 'Step 1: Model Plate & 2.4mm Zigzag Rise',
        stepRuleBn: 'প্যানেলের টেস্ট মোডে পুলি ঘুরিয়ে রাইট জিগজ্যাগ থ্রো-তে BDC থেকে ২.৪ মিমি রাইজে নিডেল বার উচ্চতা লক করুন।',
        stepRuleEn: 'Enter panel Test Mode and set needle bar rise at 2.4mm on right zigzag throw.',
      },
      {
        url: bartackHoleImg,
        labelBn: 'ধাপ ২: বাম-ডান দুই থ্রোতে শাটল হুক (০.০৫mm)',
        labelEn: 'Step 2: Both L/R Shuttle Hook (0.05mm)',
        stepRuleBn: 'বাম ও ডান উভয় জিগজ্যাগ থ্রো-তে শাটল হুক টিপ নিডেল আইয়ের ১.২ মিমি উপরে ও ০.০৫–০.০৮ মিমি সমান স্কার্ফ গ্যাপে টাইট দিন।',
        stepRuleEn: 'Ensure 1.2mm above-eye tip height and equal 0.05–0.08mm gap on both L/R throws.',
      },
      {
        url: he800bMb1377Img,
        labelBn: 'ধাপ ৩: সেন্টার চিজেল নাইফ ও ক্ল্যাম্প (≥০.৪mm)',
        labelEn: 'Step 3: Center Chisel Knife & Clamp',
        stepRuleBn: 'সাদা কাগজে টেস্ট হোল চালিয়ে দেখুন চিজেল নাইফ দুপাশের বারট্যাক সেলাইয়ের ঠিক মাঝ দিয়ে ≥০.৪ মিমি নিরাপদ ফাঁকে কাটছে কিনা।',
        stepRuleEn: 'Test-punch on paper to confirm ≥0.4mm margin between chisel cut and bar-tack stitches.',
      },
      {
        url: sparePartsFlatlayImg,
        labelBn: 'ধাপ ৪: ববিন কেস স্প্রিং, ওয়াইপার ও X-Y বেল্ট',
        labelEn: 'Step 4: Bobbin Spring, Wiper & X-Y Belt',
        stepRuleBn: 'থ্রেড ওয়াইপার নিডেলের ২.০ মিমি উপরে আছে কিনা, ববিন কেসে সুতা জটলা বাঁধছে কিনা এবং X-Y বেল্টের টান ঠিক আছে কিনা চেক করুন।',
        stepRuleEn: 'Verify wiper 2.0mm clearance, smooth bobbin tension, and snug X-Y stepping belts.',
      },
    ],
    machineBn: 'BROTHER HE-800C-3 ও HE-800C / 800B / 800A / 800E সিরিজ',
    machineEn: 'BROTHER HE-800C-3 & HE-800B/800A Electronic Buttonhole Series',
    models: 'Brother HE-800C-3 (ডাইরেক্ট-ড্রাইভ আপডেটেড) | HE-800C-2 | HE-800B-2 / B-3 | HE-800A | HE-800E',
    needleSystem: 'DP×5 (135×5 / 134) · #11 (শার্ট/পপলিন পাতলা) ও #14 (পোলো প্লাকেট/টুইল/ফ্লিস)',
    needleBarHeight: 'জিগজ্যাগ রাইট-থ্রো অবস্থানে BDC থেকে ঠিক ২.৪ মিমি রাইজ (রড গেজের ২য়/২.৪mm মার্কিং মিলিয়ে নিডেল বার লক করুন)',
    hookOrLooperTiming: 'প্যানেলের "Test Mode"-এ নিয়ে হাত দিয়ে পুলি ঘোরান — ডান ও বাম দুই দিকেই নিডেল ২.৪ মিমি ওঠার সময় রোটারি শাটল হুক টিপ নিডেল আইয়ের ঠিক ১.২ মিমি উপরে ও স্কার্ফের কেন্দ্র বরাবর ক্রস করবে',
    clearanceMm: 'হুক টিপ ↔ নিডেল স্কার্ফ: 0.05 – 0.08 mm (বাম ও ডান উভয় থ্রোতে সমান) | সেন্টার চিজেল নাইফ ↔ জিগজ্যাগ সেলাই ফাঁক: ≥ 0.4 mm',
    needleGuardSpec: 'কাজের সময় ওয়ার্ক ক্ল্যাম্প-ফুট নিডেল প্লেটের স্লটের ঠিক সমান্তরালে সেন্টার থাকবে যেন নিডেল বা চিজেল নাইফ ক্ল্যাম্পের গায়ে না লাগে',
    feedDogTiming: 'ডাইরেক্ট-ড্রাইভ X-Y স্টেপিং মোটর ফিড — প্যানেল থেকে X/Y হোম জিরো ক্যালিব্রেশন, হোল লেংথ, ডেনসিটি (SPI) ও ডাবল-নাইফ কাট সেটিং ঠিক করুন',
    tensionAndKnifeSpec: 'ডিজিটাল ইলেকট্রনিক টেনশন + ওয়াইপার (Wiper) + আপার চিজেল নাইফ; নিচের প্লাস্টিক/ফাইবার কাটিং ব্লক দেবে গেলে নাইফ প্রেশার বাড়িয়ে বা ব্লক বদলে দিন',
    commonMistakesBn: 'Brother HE-800C-তে ডান পাশের জিগজ্যাগ সেলাই স্কিপ হলে হুক-টু-নিডেল ২.৪mm রাইজ ও জিগজ্যাগ সেন্টার চেক করুন; চিজেল নাইফ ≥০.৪mm মাঝে না নামলে সাইড-বারের সুতা কেটে বাটনহোল নষ্ট হয়।',
    commonMistakesEn: 'Right-throw zigzag skip comes from off-2.4mm hook rise; off-center chisel knife (<0.4mm margin) slices bar-tack stitches.',
    mechanicChecklistBn: [
      'ধাপ ১ (জিগজ্যাগ সেন্টার ও ২.৪mm রাইজ): টেস্ট মোডে বাম ও ডান থ্রো চেক করে ২.৪ মিমি রাইজে নিডেল বার উচ্চতা লক করুন',
      'ধাপ ২ (হুক ক্লিয়ারেন্স ০.০৫–০.০৮mm): বাম ও ডান উভয় দিকে হুক পয়েন্ট নিডেল স্কার্ফে ০.০৫–০.০৮ মিমি সমান গ্যাপে টাইট দিন',
      'ধাপ ৩ (নাইফ সেন্টার ≥০.৪mm): কাগজের ওপর হোল চালিয়ে দেখুন চিজেল নাইফ ঠিক দুপাশের সেলাইয়ের মাঝখান দিয়ে ≥০.৪ মিমি ফাঁক রেখে কাটছে কিনা',
      'ধাপ ৪ (ওয়াইপার ও X-Y বেল্ট): উপরের থ্রেড ওয়াইপার নিডেল থেকে ২.০ মিমি উপরে আছে কিনা ও ক্ল্যাম্প বেল্ট টাইট আছে কিনা দেখুন',
    ],
  },
  {
    id: 'photo-series-brother-ke430hs',
    visualKey: 'bartack',
    isNewUpdated: true,
    eraTag: 'photo-series',
    imageUrl: '/assets/aistudio/IMG_20261123_184845_016_1e7816b6.jpg',
    imageCaptionBn: 'আপনার ফটোর মেশিন: BROTHER KE-430HS-03 (ডাইরেক্ট-ড্রাইভ বারট্যাক সিরিজ: KE-430HS / HX / FX / F / D)',
    imageCaptionEn: 'Uploaded Machine Series: BROTHER KE-430HS-03 Electronic Direct-Drive Bartack Series',
    galleryPhotos: [
      {
        url: '/assets/aistudio/IMG_20261123_184845_016_1e7816b6.jpg',
        labelBn: 'ধাপ ১: আসল নেমপ্লেট ও SERV 7 নিডেল ম্যাচিং',
        labelEn: 'Step 1: Model Plate & SERV 7 Needle',
        stepRuleBn: 'ভারী ডেনিম বেল্ট-লুপ বা বারট্যাকে অবশ্যই #16/#18 SERV 7 নিডেল ও BDC থেকে ২.০ মিমি (হেভিতে ২.২ মিমি) রাইজে নিডেল বার সেট করুন।',
        stepRuleEn: 'Use #16/#18 SERV 7 needle for belt loops and set 2.0–2.2mm bar rise from BDC.',
      },
      {
        url: bartackHoleImg,
        labelBn: 'ধাপ ২: শাটল হুক টাইমিং ও ড্রাইভার (০.৪–০.৫mm)',
        labelEn: 'Step 2: Shuttle Hook & Driver Gap',
        stepRuleBn: 'নিডেল ২.০ মিমি ওঠার সময় ডাবল শাটল হুক টিপ নিডেল আইয়ের ১.২ মিমি উপরে ০.০৫–০.০৭ মিমি গ্যাপে ও ড্রাইভার ০.৪–০.৫ মিমি ফাঁকে লক করুন।',
        stepRuleEn: 'Lock shuttle point 1.2mm above eye at 0.05–0.07mm gap; keep driver gap 0.4–0.5mm.',
      },
      {
        url: patternAmsImg,
        labelBn: 'ধাপ ৩: X-Y ওয়ার্ক ক্ল্যাম্প ও হোম জিরো (০.০mm)',
        labelEn: 'Step 3: X-Y Work Clamp & Home Sensor',
        stepRuleBn: 'পাওয়ার অন করে X-Y হোম সেন্সর ০.০ মিমি মিলান এবং হাত দিয়ে হুইল ঘুরিয়ে দেখুন নিডেল প্লেটের হোল ও ক্ল্যাম্পের মাঝ বরাবর পড়ছে কিনা।',
        stepRuleEn: 'Zero X-Y home sensor and hand-turn wheel to check needle-to-clamp centering.',
      },
      {
        url: servoMotorBinderImg,
        labelBn: 'ধাপ ৪: ওয়াইপার, কাটার ও স্পিড কন্ট্রোল (২,৭০০–৩,০০০ SPM)',
        labelEn: 'Step 4: Wiper, Trimmer & Panel Speed',
        stepRuleBn: 'মুভিং নাইফ ২.৫–৩.০ মিমি সুতা রেখে কাটছে কিনা দেখুন এবং মোটা সিমে নিডেল ভাঙা ঠেকাতে প্যানেলের স্পিড ২,৭০০–৩,০০০ SPM রাখুন।',
        stepRuleEn: 'Verify 2.5–3.0mm tail trim and cap speed at 2,700–3,000 SPM for thick seams.',
      },
    ],
    machineBn: 'BROTHER KE-430HS-03 ও KE-430HS / HX / FX / D বারট্যাক সিরিজ',
    machineEn: 'BROTHER KE-430HS-03 & KE-430HS/HX/FX Direct-Drive Bartack Series',
    models: 'Brother KE-430HS-03 (হাই-স্পিড ডেনিম/স্যাম্পল) | KE-430HS-02 | KE-430HX (এক্সট্রা হেভি) | KE-430FX | KE-430F | KE-430D',
    needleSystem: 'DP×5 / DP×17 · #14 (নিট/পকেট) | #16–#18 SERV 7 (ডেনিম বেল্ট-লুপ ও জয়েন্ট)',
    needleBarHeight: 'নিডেল সর্বনিম্ন (BDC) থেকে ঠিক ২.০ মিমি রাইজ (রড গেজ বা মার্কিং লাইন ২.০ মিমি মেলাতে হবে; ডেনিম ভারী কাজে ২.২ মিমি)',
    hookOrLooperTiming: 'নিডেল BDC থেকে ২.০ মিমি উপরে ওঠার মুহূর্তে ডাবল-ক্যাপাসিটি শাটল হুকের তীক্ষ্ণ পয়েন্ট নিডেল আইয়ের ঠিক ১.২ মিমি উপরে ও স্কার্ফের মাঝখান দিয়ে অতিক্রম করবে',
    clearanceMm: 'শাটল হুক পয়েন্ট ↔ নিডেল স্কার্ফ: 0.05 – 0.07 mm | ববিন ড্রাইভার ও হুক স্প্রিং গ্যাপ: 0.4 – 0.5 mm',
    needleGuardSpec: 'কম্পিউটার X-Y ওয়ার্ক ক্ল্যাম্প ঠিক নিডেলের চারপাশে সেন্টার থাকতে হবে যেন প্লেটের কিনারায় বা ফুটে নিডেল না বেঁকে যায়',
    feedDogTiming: 'X-Y স্টেপিং মোটর ফিড: KE-430HS-এ প্রেসার-ফুট লিফট ১৩–১৭ মিমি এবং পাওয়ার অন করে প্যানেলে X-Y হোম সেন্সর ০.০ মিমি ক্যালিব্রেশন রাখুন',
    tensionAndKnifeSpec: 'ইলেকট্রনিক ওয়াইপার + মুভেবল নাইফ স্ট্রোক ববিনের সুতা ২.৫–৩.০ মিমি রেখে কাটবে (প্যানেলের Max Speed P-কোড ডেনিম বেল্ট-লুপে ২,৭০০–৩,২০০ SPM রাখুন)',
    commonMistakesBn: 'KE-430HS-03 মেশিনে বেল্ট-লুপ বা ৪–৬ লেয়ার ডেনিম বারট্যাকে চিকন নিডেল (#11/#14) দিলে নিডেল বেঁকে শাটল হুকের মাথা নষ্ট হয়; এবং X-Y বেল্ট ঢিলা হলে বারট্যাক এক পাশে সরে যায়।',
    commonMistakesEn: 'Thin needles (#11/#14) deflect into the shuttle hook on heavy belt loops; loose X-Y drive belt shifts bartack symmetry.',
    mechanicChecklistBn: [
      'ধাপ ১ (নিডেল ও প্লেট ম্যাচ): বেল্ট-লুপ/ডেনিমে অবশ্যই #16 বা #18 SERV 7 নিডেল ও মানানসই বড় হোল থ্রোট প্লেট লাগান',
      'ধাপ ২ (২.০mm রাইজ ও হুক ০.০৫mm): ববিন রেস খুলে পুলি ঘুরিয়ে BDC থেকে ২.০ মিমি রাইজে শাটল হুক টিপ নিডেল আইয়ের ১.২ মিমি উপরে ০.০৫ মিমি গ্যাপে লক করুন',
      'ধাপ ৩ (ড্রাইভার গ্যাপ ও ওয়াইপার): শাটল ড্রাইভারের ফাঁক ০.৪–০.৫ মিমি রেখে ববিন কেস স্প্রিং ও থ্রেড ওয়াইপার ক্লিয়ারেন্স চেক করুন',
      'ধাপ ৪ (X-Y হোম ও স্পিড): ক্ল্যাম্প রিসেট করে হোম ০.০ মিমি মিলান এবং মোটা সিমে প্যানেল স্পিড ২,৭০০–৩,০০০ SPM সেট করুন',
    ],
  },
  {
    id: 'snls-timing',
    visualKey: 'snls',
    imageUrl: snlsHookImg,
    imageCaptionBn: 'SNLS রোটারি হুকের পয়েন্ট ঠিক নিডেল স্কার্ফের (২.০ মিমি রাইজ) লুপ ধরছে — ০.০৫ মিমি গ্যাপ',
    imageCaptionEn: 'SNLS rotary hook tip catching the needle thread loop at 2.0mm rise above needle eye',
    galleryPhotos: [
      {
        url: normalBrotherJukiImg,
        labelBn: 'ধাপ ১: নিডেল বার ২.০–২.২mm রাইজ ও রিং মার্কিং',
        labelEn: 'Step 1: Needle Bar 2.0–2.2mm Rise',
        stepRuleBn: 'ক্র্যাংক স্ক্রু ঢিলা করে BDC থেকে নিডেল ২.০–২.২ মিমি উঠালে নিডেল বারের ২য় টাইমিং রিং বুশিংয়ের নিচে সমান রাখুন।',
        stepRuleEn: 'Align 2nd needle bar timing ring at 2.0–2.2mm rise from BDC.',
      },
      {
        url: snlsHookImg,
        labelBn: 'ধাপ ২: রোটারি হুক পয়েন্ট (১.২mm উপরে ও ০.০৫mm গ্যাপ)',
        labelEn: 'Step 2: Rotary Hook Tip & 0.05mm Gap',
        stepRuleBn: 'হুকের ৩ স্ক্রু ঢিলা করে পয়েন্ট ঠিক নিডেল আইয়ের ১.০–১.২ মিমি উপরে ও স্কার্ফ থেকে ০.০৫–০.০৮ মিমি ফাঁকে লক করুন।',
        stepRuleEn: 'Set hook point 1.0–1.2mm above needle eye with 0.05–0.08mm gap.',
      },
      {
        url: feedDogPlateImg,
        labelBn: 'ধাপ ৩: ফিড ডগ (০.৮–১.০mm) ও থ্রোট প্লেট',
        labelEn: 'Step 3: Feed Dog (0.8–1.0mm) & Plate',
        stepRuleBn: 'নিডেলের টিপ প্লেটে ঢোকার আগে ফিড ডগ প্লেট সমান্তরাল রাখুন; প্লেটের উপরে দাঁতের উচ্চতা ০.৮ মিমি (ওভেনে ১.০ মিমি) দিন।',
        stepRuleEn: 'Level feed dog at 0.8–1.0mm above throat plate just as needle tip enters.',
      },
      {
        url: sparePartsFlatlayImg,
        labelBn: 'ধাপ ৪: ববিন কেস টেনশন ও ট্রিমার ক্যাম ২৯৫°',
        labelEn: 'Step 4: Bobbin Tension & 295° Trimmer',
        stepRuleBn: 'ববিন টেনশন ২০–২৫ গ্রাম, রিটেইনার গ্যাপ ০.৭ মিমি এবং অটো ট্রিমার ক্যাম ২৯৫°–৩০৫° রেখে ৩–৪ মিমি টেইল টেস্ট করুন।',
        stepRuleEn: 'Verify 20–25g bobbin tension, 0.7mm retainer gap, and 295°–305° UTT trim.',
      },
    ],
    machineBn: 'সিঙ্গেল নিডেল প্লেইন লকস্টিচ মেশিন (SNLS)',
    machineEn: 'Single Needle Lockstitch Machine (SNLS)',
    models: 'Juki DDL-8700 / DDL-9000C / Brother S-7200C / Jack A4F',
    needleSystem: 'DB×1 (16×231) / 134',
    needleBarHeight: 'নিচের ৩য় মার্কিং অথবা Bottom Dead Center (BDC) থেকে ২.০ – ২.২ মিমি রাইজ (Rise)',
    hookOrLooperTiming: 'নিডেল BDC থেকে ২.০ মিমি উপরে উঠলে রোটারি হুকের পয়েন্ট ঠিক নিডেল আইয়ের ১.০ – ১.২ মিমি উপরে ও স্কার্ফের মাঝামাঝি থাকবে',
    clearanceMm: '0.05 – 0.08 mm (হুক পয়েন্ট ও নিডেল স্কার্ফের মাঝখানের ফাঁক)',
    needleGuardSpec: 'হুক গার্ড নিডেলে হালকা সাপোর্ট দেবে (0.0 – 0.05 mm); সুতা যেন ঘষা না খায়',
    feedDogTiming: 'থ্রোট প্লেটের উপরে ফিড ডগ উচ্চতা ০.৮ – ১.০ মিমি (ওভেন) / ০.৭ মিমি (পাতলা)। নিডেল প্লেটে প্রবেশের ঠিক মুহূর্তে ফিড ডগ সমান থাকে',
    tensionAndKnifeSpec: 'ববিন কেস টেনশন ২০–২৫ গ্রাম; অটো ট্রিমার নাইফ টাইমিং ক্যাম ২৯৫°–৩০৫° (কাপড় কাটার পর ৩–৪ মিমি টেইল থাকে)',
    commonMistakesBn: 'হুকের ক্লিয়ারেন্স ০.১৫ মিমি এর বেশি হলে স্কিপ স্টিচ হয়; ০ মিমি হয়ে গেলে নিডেল বারবার ভেঙে যায় ও হুকের মাথা ভোঁতা হয়।',
    commonMistakesEn: 'Hook clearance >0.15mm causes skipped stitches; zero clearance damages hook tip and breaks needles.',
    mechanicChecklistBn: [
      'নিডেল বার ডাবল রিং বা টাইমিং গেজ দিয়ে হাইট লক করুন',
      'হুক পয়েন্টে হাত দিয়ে বুর/ধার আছে কিনা চেক করুন (১০০০ নম্বর এমারি পেপার)',
      'নিডেল প্লেটের ছিদ্রের ঠিক মাঝখান দিয়ে নিডেল নামছে কিনা দেখুন',
      'অয়েল পাম্প সাইট গ্লাসে তেল স্প্ল্যাশ হচ্ছে কিনা নিশ্চিত করুন'
    ]
  },
  {
    id: 'overlock-timing',
    visualKey: 'overlock',
    imageUrl: overlockLooperImg,
    imageCaptionBn: '৪-থ্রেড ওভারলক ওপেন লুপার বে — লোয়ার/আপার লুপার, ডাবল নিডেল (DC×27), ফ্রন্ট গার্ড ও নাইফ পজিশন',
    imageCaptionEn: 'Open 4-thread overlock looper bay showing upper/lower loopers, twin DC×27 needles, guard & knives',
    galleryPhotos: [
      {
        url: pegasusOverlockImg,
        labelBn: 'ধাপ ১: DC×27 নিডেল হাইট (৯.৫–১০.৫mm)',
        labelEn: 'Step 1: DC×27 Needle Height (9.8mm)',
        stepRuleBn: 'বাম ও ডান দুই DC×27 নিডেল সর্বোচ্চ অবস্থায় থ্রোট প্লেট থেকে ৯.৮ মিমি (৯.৫–১০.৫ মিমি) সমান উচ্চতায় বসান।',
        stepRuleEn: 'Set twin DC×27 needles level at 9.8mm (9.5–10.5mm) above throat plate.',
      },
      {
        url: overlockLooperImg,
        labelBn: 'ধাপ ২: লোয়ার ও আপার লুপার ক্রস টাইমিং',
        labelEn: 'Step 2: Lower & Upper Looper Crossing',
        stepRuleBn: 'লোয়ার লুপার বামে ৩.২–৩.৫ মিমি সুইং-ব্যাক (০.০৫ মিমি গ্যাপ) এবং ডানে ফেরার সময় আপার লুপার চোখের ১.০ মিমি উপরে ক্রস করবে।',
        stepRuleEn: 'Set lower looper swing 3.2–3.5mm and upper looper cross 1.0mm above lower eye.',
      },
      {
        url: feedDogPlateImg,
        labelBn: 'ধাপ ৩: ফ্রন্ট-রিয়ার নিডেল গার্ড ও ফিড ডগ',
        labelEn: 'Step 3: Needle Guards & Feed Dog',
        stepRuleBn: 'ফ্রন্ট গার্ড নিডেলে ০.০৩ মিমি আলতো রাখুন; মেইন ও ডিফারেন্সিয়াল ফিড ডগ ০.৮–১.০ মিমি (নিটে ১.০–১.২ লিভার) সেট করুন।',
        stepRuleEn: 'Set front guard lightly (0.03mm) and feed dog height 0.8–1.0mm.',
      },
      {
        url: sparePartsFlatlayImg,
        labelBn: 'ধাপ ৪: কার্বাইড নাইফ বাইট ও সিলিকন অয়েল',
        labelEn: 'Step 4: Carbide Knife & Silicone Oil',
        stepRuleBn: 'লোয়ার নাইফ থ্রোট প্লেটের সমান (০ মিমি) রেখে আপার নাইফ ০.৫–১.০ মিমি ওভারল্যাপ দিন এবং অয়েল সাইট গ্লাস চেক করুন।',
        stepRuleEn: 'Flush lower knife to plate with 0.5–1.0mm upper bite and inspect oil splash.',
      },
    ],
    machineBn: '৪-থ্রেড / ৫-থ্রেড ওভারলক মেশিন (Overlock)',
    machineEn: '4-Thread / 5-Thread Overlock Machine',
    models: 'Juki MO-6814S / MO-6816S / Pegasus M900 / Siruba 747K',
    needleSystem: 'DC×27 (B27)',
    needleBarHeight: 'নিডেল প্লেট থেকে নিচের নিডেল টিপ ৯.৫ – ১০.৫ মিমি (মডেল ভেদে ৯.৮ মিমি স্ট্যান্ডার্ড)',
    hookOrLooperTiming: 'লোয়ার লুপার বাম দিকে রিটার্ন (Swing Back): বাম নিডেলের সেন্টার থেকে ৩.২ – ৩.৫ মিমি। আপার লুপার টিপ নিডেল আইয়ের ১.০ – ১.৫ মিমি উপরে ক্রস করবে',
    clearanceMm: 'লোয়ার লুপার ↔ নিডেল: 0.05 – 0.10 mm | আপার লুপার ↔ নিডেল: 0.1 – 0.2 mm',
    needleGuardSpec: 'ফ্রন্ট গার্ড নিডেলে হালকা স্পর্শ (0.0 – 0.05 mm); রিয়ার গার্ড সাপোর্ট 0.05 mm',
    feedDogTiming: 'থ্রোট প্লেটের উপরে ফিড ডগ ০.৮ – ১.০ মিমি। ডিফারেন্সিয়াল ফিড সাধারণ নিটে ১.০ – ১.২ এবং রিব/ওয়েভ কমাতে ১.৪+',
    tensionAndKnifeSpec: 'লোয়ার নাইফ থ্রোট প্লেটের সাথে ফ্ল্যাশ (০ মিমি সমান); আপার ও লোয়ার নাইফের ওভারল্যাপ (বাইট) ০.৫ – ১.০ মিমি',
    commonMistakesBn: 'লোয়ার লুপার সুইং ৩.২ মিমি থেকে কম বা বেশি হলে চেইন ধরা পড়ে না ও ৫-থ্রেড সেফটি চেইন কেটে যায়; ভোঁতা নাইফে কাপড় চাবায়।',
    commonMistakesEn: 'Improper lower looper swing-back (not 3.2-3.5mm) causes skipped chains and broken safety stitches.',
    mechanicChecklistBn: [
      'লেফট ও রাইট দুই নিডেলই সমান লেভেলে আছে কিনা ও বাঁকা কিনা দেখুন',
      'লোয়ার ও আপার লুপারের মাঝে সুতা পেঁচানোর ট্রায়াঙ্গেল ঠিক রাখুন',
      'ফ্রন্ট নিডেল গার্ড কখনো অতিরিক্ত চাপ দিয়ে নিডেল বাঁকা করবেন না',
      'অয়েল ফিল্টার ও ওভারলক নাইফ স্প্রিং টেনশন চেক করুন'
    ]
  },
  {
    id: 'flatlock-timing',
    visualKey: 'flatlock',
    imageUrl: flatlockFoaImg,
    imageCaptionBn: '৩-নিডেল ফ্ল্যাটলক / ইন্টারলক আন্ডার-বেড লুপার ও স্প্রেডার মেকানিজম (৩.৩–৩.৫ মিমি ব্যাক সুইং)',
    imageCaptionEn: '3-needle flatlock / interlock under-bed looper and top-cover spreader mechanism',
    machineBn: 'ফ্ল্যাটলক / কভারস্টিচ মেশিন (Flatlock / Cylinder Bed)',
    machineEn: 'Interlock / Coverstitch / Flatlock Machine',
    models: 'Juki MF-7923 / Pegasus W500 / W600 / Yamato VC2700',
    needleSystem: 'UY 128 GAS (TV×7)',
    needleBarHeight: 'নিডেল প্লেট সারফেস থেকে প্রথম/সর্বোচ্চ অবস্থান ১০.৮ – ১১.২ মিমি',
    hookOrLooperTiming: 'লুপার ব্যাক-সুইং: ডান পাশের নিডেলের সেন্টার থেকে ৩.৩ – ৩.৫ মিমি দূরে থাকবে যখন লুপার সম্পূর্ণ ডানে ফেরে',
    clearanceMm: 'লুপার টিপ ↔ সব নিডেলের স্কার্ফ: 0.05 – 0.10 mm (৩টি নিডেলেই সমান গ্যাপ)',
    needleGuardSpec: 'রিয়ার নিডেল গার্ড নিডেলকে ০.০৫ মিমি গ্যাপে ধরে রাখবে যাতে লুপার ধাক্কা না দেয়',
    feedDogTiming: 'ফিড ডগ উচ্চতা ০.৮ – ১.০ মিমি; নিডেল আই থেকে লুপার ক্রস করার সময় ফিড ডগ ফ্ল্যাট পজিশনে থাকে',
    tensionAndKnifeSpec: 'টপ কভার থ্রেড স্প্রেডার হাইট ৫.৫ – ৬.০ মিমি; নিডেল ও লুপার সুতার ব্যালেন্স যাতে সিম ফুলে না থাকে',
    commonMistakesBn: 'হ্যাম জয়েন্ট (Cross Seam) পার হওয়ার সময় লুপার গার্ড ঠিক না থাকলে প্রথম বা শেষ নিডেলে স্কিপ স্টিচ পড়ে।',
    commonMistakesEn: 'Uncalibrated rear needle guard triggers skipped stitches on thick cross seams like sleeve/bottom hems.',
    mechanicChecklistBn: [
      'গেজ সেট (5.6mm বা 6.4mm) অনুযায়ী নিডেল প্লেট ও ফুট ম্যাচ আছে কিনা দেখুন',
      '৩টি নিডেলের স্ক্রু পুরো টাইট ও স্কার্ফ পিছন দিকে মুখ করা আছে কিনা চেক করুন',
      'লুপার এগিয়ে ও পিছিয়ে যাওয়ার সময় (Avoid Motion) নিডেলে ঘষা খাচ্ছে কিনা দেখুন',
      'স্প্রেডার সুতা সঠিকভাবে আইলেট দিয়ে নেওয়া হয়েছে কিনা নিশ্চিত করুন'
    ]
  },
  {
    id: 'foa-timing',
    visualKey: 'foa',
    imageUrl: flatlockFoaImg,
    imageCaptionBn: 'ফিড-অফ-দ্য-আর্ম (FOA) ২/৩-নিডেল চেইনস্টিচ লুপার ও ডেনিম ফোল্ডার ফিড অ্যালাইনমেন্ট',
    imageCaptionEn: 'Feed-off-the-arm 2/3-needle chainstitch looper and lap-seam alignment',
    machineBn: 'ফিড-অফ-দ্য-আর্ম চেইনস্টিচ মেশিন (FOA)',
    machineEn: 'Feed-Off-The-Arm (FOA) 2/3-Needle Chainstitch',
    models: 'Juki MS-1261 / MS-1190 / Union Special 35800',
    needleSystem: 'UY 128 GAS / 149×1 (TV×64)',
    needleBarHeight: 'নিডেল সর্বনিম্ন থেকে ২.৫ – ২.৮ মিমি রাইজ (গেজ ভেদে)',
    hookOrLooperTiming: 'ডাবল বা ৩-নিডেল লুপার নিচ থেকে এসে নিডেল স্কার্ফের আইয়ের ১.০ মিমি উপরে ক্রস করবে',
    clearanceMm: 'লুপার টিপ ↔ নিডেল স্কার্ফ: 0.05 – 0.08 mm; রিটার্ন অ্যাভয়েড ক্লিয়ারেন্স 0.3 – 0.5 mm',
    needleGuardSpec: 'নিডেল গার্ড সাপোর্ট 0.05 mm (মোটা ডেনিম ও টুইল ক্রস-সিমে বাধ্যতামূলক)',
    feedDogTiming: 'ডেনিম ইনসিমের জন্য ফিড ডগ ১.০ – ১.২ মিমি; পুলার রোলার ফিডের সাথে সিঙ্কড (+১–২% টান)',
    tensionAndKnifeSpec: 'সুতা রোলার ও ফোল্ডার অ্যালাইনমেন্ট সঠিক রাখুন যাতে ভেতরের ফোল্ড বের হয়ে কাঁচা সুতা (Raw Edge) না দেখা যায়',
    commonMistakesBn: 'ফোল্ডারের সাথে ফিড ও পুলার স্পিড না মিললে কাপড়ে টুইস্ট বা লম্বা পাকারিং (Leg Twist) হয়।',
    commonMistakesEn: 'Mismatch between folder alignment and tractor/puller feed creates leg twist and raw edge slips.',
    mechanicChecklistBn: [
      'ফোল্ডার (Lap Seam Folder) কাপড়ের পুরুত্ব অনুযায়ী সাইজ মিলিয়ে নিন',
      'রিয়ার ও ফ্রন্ট নিডেলের উচ্চতা ও স্টিচ ব্যালেন্স দেখুন',
      'পুলার রোলারের রাবার ক্ষয়ে গেছে কিনা পরীক্ষা করুন'
    ]
  },
  {
    id: 'bartack-timing',
    visualKey: 'bartack',
    imageUrl: bartackHoleImg,
    imageCaptionBn: 'বারট্যাক / শাটল হুক, ওয়াইপার ও X-Y ক্ল্যাম্প প্লেট মেকানিজম (০.০৫ মিমি হুক ক্লিয়ারেন্স)',
    imageCaptionEn: 'Bartack shuttle hook, thread wiper and X-Y clamp plate mechanism',
    machineBn: 'বারট্যাক মেশিন (Bartack / Cycle Machine)',
    machineEn: 'Computerized Bartack Machine',
    models: 'Juki LK-1900BN / Brother KE-430F / Jack T1900',
    needleSystem: 'DP×5 (135×5 / 134)',
    needleBarHeight: 'হুক টাইমিং পয়েন্টের আগে নিডেল BDC থেকে ২.০ মিমি রাইজ',
    hookOrLooperTiming: 'শাটল/রোটারি হুক টিপ নিডেলের স্কার্ফের ঠিক মাঝখানে থাকবে যখন নিডেল ২.০ মিমি উঠে',
    clearanceMm: '0.05 mm (হুক পয়েন্ট ↔ নিডেল); ববিন কেস ল্যাচ ক্লিয়ারেন্স 0.5 mm',
    needleGuardSpec: 'অটো ক্ল্যাম্প মুভমেন্টের কারণে নিডেল যেন ফিড প্লেটে না লাগে (ক্ল্যাম্প সেন্টারিং চেক)',
    feedDogTiming: 'কম্পিউটারাইজড X-Y স্টেপিং মোটর ফিড; হোম পজিশন ক্যালিব্রেশন ০.০ মিমি',
    tensionAndKnifeSpec: 'ক্ল্যাম্প লিফট ১৩–১৭ মিমি; ওয়াইপার ও মুভেবল নাইফ স্ট্রোক ববিনের সুতা ২.৫–৩.০ মিমি রেখে কাটবে',
    commonMistakesBn: 'ভারী বেল্ট লুপে নিডেল চিকন হলে সুই বেঁকে ক্ল্যাম্প বা নিডেল প্লেটে লেগে ভেঙে যায় ও শাটল হুক নষ্ট হয়।',
    commonMistakesEn: 'Using thin needle on thick belt loops causes needle deflection into throat plate and ruins shuttle hook.',
    mechanicChecklistBn: [
      'X-Y ওয়ার্ক ক্ল্যাম্পে মোটা কাপড় বসিয়ে প্লেট গ্যাপ চেক করুন',
      'ডেনিমের জন্য অবশ্যই SERV 7 #16 বা #18 নিডেল ব্যবহার করুন',
      'উইপার (Wiper) সুতা টেনে সরাচ্ছে কিনা দেখে নিন'
    ]
  },
  {
    id: 'buttonhole-timing',
    visualKey: 'buttonhole',
    imageUrl: bartackHoleImg,
    imageCaptionBn: 'বাটনহোল শাটল হুক, ববিন ও সেন্টার চিজেল নাইফ (ডান ও বাম উভয় জিগজ্যাগে সমান টাইমিং)',
    imageCaptionEn: 'Buttonhole shuttle hook, bobbin & chisel knife drop mechanism',
    machineBn: 'বাটনহোল ও বাটন অ্যাটাচ মেশিন (Buttonhole / Attach)',
    machineEn: 'Lockstitch & Eyelet Buttonhole / Button Attach',
    models: 'Juki LBH-1790S / MEB-3200 (Eyelet) / MB-1377',
    needleSystem: 'DP×5 (135×5) / DO×558 (Eyelet)',
    needleBarHeight: 'বাম এবং ডান উভয় জিগজ্যাগ থ্রো (Zigzag Throw) অবস্থায় হুক পয়েন্ট নিডেল আইয়ের ১.২ মিমি উপরে',
    hookOrLooperTiming: 'জিগজ্যাগ মেশিনে ডান পাশের সুইংয়ে টাইমিং মিলানো জরুরি যাতে উভয় পাশে স্কিপ না পড়ে',
    clearanceMm: '0.05 – 0.08 mm (বাম ও ডান দুই পজিশনেই সমান ক্লিয়ারেন্স থাকতে হবে)',
    needleGuardSpec: 'নাইফ ড্রপ সেন্টারিং — কাটার ছুরি বাটনহোলের দুই পাশের বার থেকে কমপক্ষে ০.৪ মিমি ভেতরে পড়বে',
    feedDogTiming: 'অটো ক্ল্যাম্প স্টেপিং ফিড; লেডজ ও চিজেল ব্লক (Chisel Block) লেভেল থাকতে হবে',
    tensionAndKnifeSpec: 'শার্টের বাটনহোল নাইফ ধারালো রাখুন; ভোঁতা চিজেল কাপড় না কেটে সুতা ছিঁড়ে দেয়',
    commonMistakesBn: 'বাঁ পাশের ও ডান পাশের সুইং টাইমিং সমান না থাকলে বাটনহোলের একপাশে ফাঁকা বা স্কিপ স্টিচ পড়ে।',
    commonMistakesEn: 'Uneven left/right zigzag throw timing results in skipped stitches on one leg of the buttonhole.',
    mechanicChecklistBn: [
      'বাটনহোল নাইফ (Chisel Knife) এবং নিচের কপার/ফাইবার ব্লক চেক করুন',
      'ববিন কেস স্প্রিং টেনশন ঠিক রাখুন যাতে নিচে জটলা (Bird Nest) না পাকায়',
      'বাটনের ছিদ্রের সাথে নিডেল থ্রো গ্যাপ টেস্ট সুইং দিয়ে মিলিয়ে নিন'
    ]
  },
  {
    id: 'digital-ddl9000-timing',
    visualKey: 'digital_snls',
    isNewUpdated: true,
    imageUrl: digitalDdlImg,
    imageCaptionBn: 'আপডেটেড ডিজিটাল ইলেকট্রনিক ফিড ও সিলড ড্রাই-হেড প্লেইন মেশিন (Juki DDL-9000CF / Jack A5E / Brother S-7300A)',
    imageCaptionEn: 'Updated digital direct-drive electronic feed SNLS with dry-head rotary hook & touchscreen panel',
    machineBn: 'আপডেটেড ডিজিটাল ইলেকট্রনিক ফিড মেশিন (DDL-9000CF / A5E)',
    machineEn: 'Updated Digital Electronic-Feed Lockstitch (DDL-9000CF)',
    models: 'Juki DDL-9000CF-MS / Brother S-7300A / Jack A5E-A / Hikari H9100',
    needleSystem: 'DB×1 / 134 (Dry Head Non-Oil Needle Bar)',
    needleBarHeight: 'ডিজিটাল রিটার্ন মোডে BDC থেকে ঠিক ২.০ মিমি রাইজ (ইলেকট্রনিক ফিড জিরো পজিশন রেখে)',
    hookOrLooperTiming: 'ডাবল-অ্যাক্টিভ রোটারি হুক: নিডেল ২.০ মিমি উঠার সময় হুক টিপ আইয়ের ১.১ মিমি উপরে থাকবে',
    clearanceMm: '0.05 – 0.08 mm (অতিরিক্ত টাইট ০.০২ mm হলে ড্রাই-হেডে হুক গরম হয়ে যায়)',
    needleGuardSpec: 'হুক গার্ড নিডেলে ০.০৩–০.০৫ মিমি; ডিজিটাল স্টেপ-মোটরে ব্যাক-স্টিচ জিরো পয়েন্ট ম্যাচ থাকতে হবে',
    feedDogTiming: 'X-Y স্টেপিং মোটর কন্ট্রোলড ফিড — প্যানেল থেকেই ফিডের লোকাস (Standard / Soft / Ellipse) ও উচ্চতা ০.৭–১.০ মিমি সেট করা যায়',
    tensionAndKnifeSpec: 'ইলেকট্রনিক থ্রেড টেনশন ও ডাবল-ব্লেড শর্ট-টেইল ট্রিমার (সেলাই শেষে মাত্র ২.৫–৩.০ মিমি সুতা থাকে — বার্ন বা ট্রিমিং খরচ কমে)',
    commonMistakesBn: 'পাওয়ার অফ না করে স্টেপিং ফিড ডগ হাতে ঘোরালে ফিড হোম পজিশন আউট হয়ে রিভার্স স্টিচ ছোট-বড় হয়ে যায়।',
    commonMistakesEn: 'Moving stepper feed mechanism by hand while powered misaligns digital home position and stitch length.',
    mechanicChecklistBn: [
      'মেশিন পাওয়ার অফ করে বা প্যানেলে Maintenance মোডে নিয়ে হুক টাইমিং সেট করুন',
      'ড্রাই-হেড (Dry Head) নিডেল বারে কোনো গ্রিজ বা তেল জমছে কিনা দেখুন (সাদা কাপড়ে তেলের দাগ যেন না লাগে)',
      'প্যানেল থেকে কাপড় ভেদে ফিড লোকাস মোড (পাতলা নিট বনাম মোটা ডেনিম) সিলেক্ট করে টেস্ট স্টিচ দিন',
      'শর্ট-টেইল ট্রিমারের ২-নম্বর ক্লাচ ও পিকার পজিশন চেক করুন'
    ]
  },
  {
    id: 'twin-needle-lh-timing',
    visualKey: 'twin_needle',
    isNewUpdated: true,
    imageUrl: twinNeedleImg,
    imageCaptionBn: '২-নিডেল কর্নার স্প্লিট-বার মেশিন (Juki LH-3528A) — বাম ও ডান দুই নিডেলের নিচে আলাদা ভার্টিক্যাল রোটারি হুক',
    imageCaptionEn: '2-needle split-bar lockstitch showing dual parallel needles and twin vertical rotary hooks',
    machineBn: '২-নিডেল কর্নার স্প্লিট-বার মেশিন (2-Needle Lockstitch)',
    machineEn: '2-Needle Split-Bar Lockstitch Machine',
    models: 'Juki LH-3528A / LH-3568A / Brother LT2-B842 / Siruba T828',
    needleSystem: 'DP×5 (135×5) — গেজ: ১/৮", ৩/১৬", ১/৪", ৫/১৬"',
    needleBarHeight: 'বাম ও ডান উভয় নিডেল বার সমানভাবে BDC থেকে ২.০ – ২.২ মিমি রাইজ (কর্নার ক্লাচ লক অবস্থায়)',
    hookOrLooperTiming: 'বাম ও ডান উভয় ভার্টিক্যাল/হরিজন্টাল হুক একসাথে ঠিক একই সময়ে নিডেল স্কার্ফের মাঝ বরাবর ক্রস করবে',
    clearanceMm: 'বাম হুক: 0.05 – 0.08 mm | ডান হুক: 0.05 – 0.08 mm (দুই পাশে সমান থাকতে হবে)',
    needleGuardSpec: 'উভয় ববিন স্যাডেলে নিডেল গার্ড ০.০৫ মিমি — কর্নার ঘোরার সময় স্প্লিট নিডেল বার যেন ঢিলা না থাকে',
    feedDogTiming: 'বড় গেজ ফিড ডগ (০.৯ – ১.১ মিমি); ডাবল টপস্টিচে কাপড় টেনে নিলে পাকারিং ঠেকাতে প্রেসার কম রাখুন',
    tensionAndKnifeSpec: 'উভয় ববিন কেস টেনশন ২০–২৫ গ্রাম; এক পাশে বেশি ও অন্য পাশে কম হলে ১ লাইন কুঁচকে যাবে',
    commonMistakesBn: 'পকেটের কর্নারে স্প্লিট লিভার ব্যবহারের পর একটি নিডেল বার উপরে আটকে থাকলে বা দুই হুকের টাইমিং ১° আলাদা হলে ডান লাইনে স্কিপ পড়ে।',
    commonMistakesEn: 'If split needle bar fails to fully re-engage or left/right hooks differ slightly, one stitch row skips or tangles.',
    mechanicChecklistBn: [
      'লেফট ও রাইট নিডেল বার স্প্লিট-লক লিভার চাপ দিয়ে চেক করুন দুই নিডেল সমান লেভেলে ফেরে কিনা',
      'গেজ (১/৪" বা ৩/১৬") পরিবর্তন করলে অবশ্যই ফিড ডগ, থ্রোট প্লেট, ফুট ও হুক বেজ একসাথে ম্যাচ করুন',
      'বাম ও ডান স্যাডেল গেয়ার ব্যাশ ও অয়েল সাপ্লাই উইক (Wick) পরীক্ষা করুন'
    ]
  },
  {
    id: 'kansai-waistband-timing',
    visualKey: 'kansai',
    isNewUpdated: true,
    imageUrl: kansaiWaistImg,
    imageCaptionBn: 'কানসাই স্পেশাল ৪ থেকে ১২-নিডেল ওয়েস্টব্যান্ড ও স্মকিং চেইনস্টিচ মেশিন (Kansai DFB-1404P / 1412P)',
    imageCaptionEn: 'Kansai Special multi-needle chainstitch machine with rear puller & synchronized multi-loopers',
    machineBn: 'কানসাই স্পেশাল মাল্টি-নিডেল ওয়েস্টব্যান্ড মেশিন (Kansai)',
    machineEn: 'Kansai Multi-Needle Waistband & Smocking Machine',
    models: 'Kansai Special DFB-1404P / DFB-1412P / Morimoto VC008',
    needleSystem: 'UY 113 GS / UO 113 (4, 6 বা 12 নিডেল)',
    needleBarHeight: 'নিডেল সর্বনিম্ন থেকে ২.৪ – ২.৮ মিমি রাইজ (সবগুলো নিডেল ঠিক একই সরলরেখায় ও লেভেলে থাকবে)',
    hookOrLooperTiming: 'সবগুলো লুপার সামনে-পিছনে (In-Line Motion) একই সাথে সরে নিডেল আইয়ের ১.০–১.৫ মিমি উপরে লুপ ধরবে',
    clearanceMm: 'লুপার টিপ ↔ নিডেল স্কার্ফ: 0.05 – 0.10 mm; সাইড অ্যাভয়েড ক্লিয়ারেন্স 0.15 mm',
    needleGuardSpec: 'মাল্টি-নিডেল রিয়ার/ফ্রন্ট গার্ড সব নিডেলের পেছনে সমান 0.05 mm সাপোর্ট দেবে',
    feedDogTiming: 'ওয়েস্টব্যান্ড ইলাস্টিকের জন্য রিয়ার ড্রাম পুলার (Rear Puller) ও মেইন ফিড ডগ (১.০ – ১.২ মিমি) একসাথে সিঙ্ক থাকবে',
    tensionAndKnifeSpec: 'ইলাস্টিক ফোল্ডার গাইড ও প্রি-টেনশন রোলার সমান রাখুন যাতে বেল্ট বাঁকা (Twist) না হয়',
    commonMistakesBn: '৪ বা ১২টি নিডেলের মধ্যে একটিও সামান্য উপরে-নিচে থাকলে বা কোনো এক লুপার ০.২ মিমি দূরে সরে গেলে পুরো ওয়েস্টব্যান্ডে স্কিপ চেইন ও সুতা ছিঁড়ে যায়।',
    commonMistakesEn: 'Even a 0.2mm height error on a single needle or one misaligned looper causes chain breaks across the whole waistband.',
    mechanicChecklistBn: [
      'নিডেল ক্ল্যাম্প বারে সবগুলো নিডেল স্টপ পিন পর্যন্ত ঠেকিয়ে সমান উচ্চতায় লাগান',
      'রিয়ার পুলার রোলারের দাঁত/গ্রুভ ইলাস্টিকের ওপর সমান চাপ দিচ্ছে কিনা পরীক্ষা করুন',
      'লুপার রকার শ্যাফটের বাম-ডান (Side-to-Side) প্লে জিরো রাখুন'
    ]
  },
  {
    id: 'zigzag-lz2280-timing',
    visualKey: 'zigzag',
    isNewUpdated: true,
    imageUrl: zigzagLzImg,
    imageCaptionBn: 'ইন্ডাস্ট্রিয়াল জিগজ্যাগ লকস্টিচ মেশিন (Juki LZ-2280N) — বাম ও ডান থ্রো ও হুক পজিশন',
    imageCaptionEn: 'Industrial zigzag lockstitch machine (LZ-2280N) showing wide needle plate slot and rotary hook timing',
    machineBn: 'ইন্ডাস্ট্রিয়াল জিগজ্যাগ ও ৩-স্টেপ জিগজ্যাগ মেশিন (Zigzag)',
    machineEn: 'Industrial Standard / 3-Step Zigzag Machine',
    models: 'Juki LZ-2280N / LZ-2290A (Digital) / Brother Z-8550',
    needleSystem: 'DP×5 (135×5) / 134 / 438 (নিডেল সাইজ #9 – #14)',
    needleBarHeight: 'সর্বাধিক চওড়া (8mm বা 10mm) জিগজ্যাগ সেট করে বাম থ্রো থেকে ৩য় মার্কিং / ২.২ মিমি রাইজ',
    hookOrLooperTiming: 'ডানদিকে (Right Throw) নামার সময় হুক টিপ নিডেল আইয়ের ১.০–১.৫ মিমি উপরে ধরবে যাতে বাম পাশে নামার সময়ও লুপ মিস না হয়',
    clearanceMm: 'বাম ও ডান উভয় থ্রোতে হুক ↔ নিডেল গ্যাপ: 0.05 – 0.08 mm (সমান রাখতে হুক শ্যাফট অ্যাঙ্গেল মিলান)',
    needleGuardSpec: 'প্রশস্ত থ্রোট প্লেট ছিদ্রের বাম ও ডান কিনারা থেকে নিডেলের গ্যাপ সমান ০.৪ মিমি হতে হবে',
    feedDogTiming: 'লঞ্জেরি বা স্পোর্টসওয়্যার ইলাস্টিকে ফিড ডগ ০.৭–০.৮ মিমি; কাপড় কুঁচকালে ফিড সামান্য আগে (Advance) দিন',
    tensionAndKnifeSpec: 'জিগজ্যাগে সুতার টান সাধারণ প্লেইন থেকে ১৫–২০% হালকা রাখুন নাহলে সেলাই রোল বা সুড়ঙ্গ (Tunneling) তৈরি হবে',
    commonMistakesBn: 'হুকের টাইমিং শুধু মাঝখানে (Center) মিলিয়ে দিলে ম্যাক্সিমাম জিগজ্যাগ চওড়ায় দিলে এক পাশের সেলাই সম্পূর্ণ স্কিপ করে।',
    commonMistakesEn: 'Setting timing at center stitch instead of maximum zigzag swing causes skipped stitches on one side.',
    mechanicChecklistBn: [
      'টাইমিং করার সময় জিগজ্যাগ ডায়াল অবশ্যই সর্বোচ্চ চওড়ায় (যেমন ৫–৮ মিমি) সেট করে চেক করুন',
      'নিডেলের স্কার্ফ পুরোপুরি পিছনে (Rear) বা সামান্য ডানে ম্যানুয়াল অনুযায়ী মিলিয়ে নিন',
      'হাত দিয়ে হুইল ঘুরিয়ে দেখুন নিডেল বাম-ডান কিনারায় থ্রোট প্লেটে টাচ করছে কিনা'
    ]
  },
  {
    id: 'pattern-ams210-timing',
    visualKey: 'pattern_ams',
    isNewUpdated: true,
    imageUrl: patternAmsImg,
    imageCaptionBn: 'আপডেটেড কম্পিউটারাইজড প্যাটার্ন স্যুইং মেশিন (Juki AMS-210EN / Jack JK-T1310G) — অটো পকেট ও লেবেল সেটার',
    imageCaptionEn: 'Computerized X-Y programmable pattern sewer (AMS-210EN) with acrylic jig clamp & servo rotary hook',
    machineBn: 'কম্পিউটারাইজড প্যাটার্ন স্যুইং ও অটো পকেট সেটার (AMS-210EN)',
    machineEn: 'Computerized X-Y Programmable Pattern Sewing Machine',
    models: 'Juki AMS-210EN / AMS-221EN / Brother BAS-311H / Jack M3 / JK-T1310G',
    needleSystem: 'DP×5 / DP×17 (#14 – #21 হেভি ডেনিম ও লেবেল কাজের জন্য)',
    needleBarHeight: 'মাঝারি/ভারী মডেলের জন্য শাটল/রোটারি হুক টাইমিং পয়েন্টের পূর্বে BDC থেকে ২.০ – ২.৪ মিমি রাইজ',
    hookOrLooperTiming: 'বড় শাটল বা ২x ক্যাপাসিটি রোটারি হুকের পয়েন্ট নিডেল স্কার্ফের ঠিক মাঝখানে ক্রস করবে',
    clearanceMm: '0.05 – 0.08 mm (হুক টিপ ↔ নিডেল স্কার্ফ); ইন্টারমিডিয়েট প্রেসার ফুট স্ট্রোক ১.৫ – ৪.০ মিমি',
    needleGuardSpec: 'ইন্টারমিডিয়েট প্রেসার ফুট (Intermediate Presser Foot) কাপড় ভেদে ০.৫ মিমি উপরে সেট করুন যাতে ফ্ল্যাগিং/লুপ না বাঁধে',
    feedDogTiming: 'X-Y পালস/সার্ভো মোটর ক্যাসেট ফ্রেম (220x100mm বা 300x200mm) — হোম পজিশন সেন্সর (Home Sensor) ০.০ মিমি জিরো ক্যালিব্রেশন',
    tensionAndKnifeSpec: 'ইলেকট্রনিক অ্যাক্টিভ টেনশন ও ডাবল-নাইফ অটো কাটার (১.৫ মিমি শর্ট সুতা কাটে — হাতে সুতা কাটতে হয় না)',
    commonMistakesBn: 'অ্যাক্রিলিক প্যাটার্ন ক্যাসেট ঠিকমতো লক না করলে বা ইন্টারমিডিয়েট প্রেসার ফুট উঁচু থাকলে মোটা ডেনিম পকেটে লুপ বের হয়ে ও নিডেল ভেঙে যায়।',
    commonMistakesEn: 'Improper intermediate presser foot height causes fabric flagging, bird nests, and broken needles on thick denim pockets.',
    mechanicChecklistBn: [
      'প্রতিটি নতুন প্যাটার্ন বা ক্যাসেট জিগ বসানোর পর লো-স্পিড টেস্ট রান (Dry Run) দিয়ে দেখুন নিডেল ক্যাসেটে লাগে কিনা',
      'X-Y ড্রাইভ টাইমিং বেল্টের টান পরীক্ষা করুন — বেল্ট ঢিলা হলে পকেট বাঁকা বা মাপ আউট হবে',
      'বড় ২x ববিনে সুতা ভরা ও অটো ওয়াইপার অ্যালাইনমেন্ট চেক করুন'
    ]
  },
  {
    id: 'normal-brother-juki-timing',
    visualKey: 'normal_brother_juki',
    isNewUpdated: true,
    imageUrl: normalBrotherJukiImg,
    imageCaptionBn: 'নরমাল মেকানিকাল প্লেইন মেশিন — জুকি (DDL-8700/8100e) ও ব্রাদার (DB2-B735/S-7100A) রিং-মার্ক ও রোটারি হুক টাইমিং',
    imageCaptionEn: 'Normal mechanical single-needle lockstitch comparison: Juki DDL vs Brother DB2/S-7100 timing marks',
    galleryPhotos: [
      {
        url: normalBrotherJukiImg,
        labelBn: 'ধাপ ১: জুকি (২.০mm) বনাম ব্রাদার (২.৪mm) রিং মার্ক',
        labelEn: 'Step 1: Juki 2.0mm vs Brother 2.4mm Marks',
        stepRuleBn: 'জুকি DDL-এ BDC থেকে ২.০ মিমি এবং ব্রাদার DB2/S-7100-এ ২.৪ মিমি রাইজে নিডেল বারের আলাদা রিং মার্ক বুশিংয়ের সাথে মেলান।',
        stepRuleEn: 'Set Juki DDL bar at 2.0mm rise vs Brother DB2/S-7100 at 2.4mm rise.',
      },
      {
        url: snlsHookImg,
        labelBn: 'ধাপ ২: রোটারি হুক পয়েন্ট ও ০.০৫mm স্কার্ফ গ্যাপ',
        labelEn: 'Step 2: Rotary Hook & 0.05mm Gap',
        stepRuleBn: 'Juki-তে আইয়ের ১.২ মিমি উপরে ও Brother-এ ১.০ মিমি উপরে হুক টিপ এবং উভয়েই ০.০৫–০.০৮ মিমি গ্যাপে ৩ স্ক্রু টাইট দিন।',
        stepRuleEn: 'Lock hook tip 1.0–1.2mm above eye with 0.05–0.08mm scarf gap.',
      },
      {
        url: feedDogPlateImg,
        labelBn: 'ধাপ ৩: ফিড ডগ (০.৮–১.০mm) ও রিটেইনার ০.৭mm',
        labelEn: 'Step 3: Feed Dog & 0.7mm Retainer',
        stepRuleBn: 'ফিড ডগ থ্রোট প্লেটের উপরে ০.৮–১.০ মিমি সমান্তরাল রাখুন এবং ববিন কেস রিটেইনার ফিঙ্গারের ০.৭ মিমি সুতা ফাঁক ঠিক করুন।',
        stepRuleEn: 'Keep feed dog at 0.8–1.0mm and bobbin case retainer gap at 0.7mm.',
      },
      {
        url: servoMotorBinderImg,
        labelBn: 'ধাপ ৪: মোটর বেল্ট, অয়েল পাম্প ও টেস্ট স্টিচ',
        labelEn: 'Step 4: Belt Tension, Oil & Test Stitch',
        stepRuleBn: 'নরমাল সার্ভো/ক্লাচ বেল্টের টান ও অয়েল সাইট গ্লাসে প্রতি ৫–১০ সেকেন্ডে তেলের স্প্ল্যাশ নিশ্চিত করে টেস্ট সেলাই দিন।',
        stepRuleEn: 'Check motor belt deflection and oil sight-glass splash before sewing test.',
      },
    ],
    machineBn: 'নরমাল প্লেইন মেশিন (ব্রাদার ও জুকি ব্র্যান্ড তুলনা)',
    machineEn: 'Normal Mechanical SNLS (Brother vs Juki Brand Timing)',
    models: 'Juki DDL-8100e / DDL-8700 | Brother DB2-B735 / B755 / S-7100A',
    needleSystem: 'DB×1 (16×231) / DA×1 (#9 – #18)',
    needleBarHeight: 'Juki DDL: নিচের ২য়/৩য় মার্কিং বা BDC থেকে ২.০ মিমি রাইজ | Brother DB2: নিডেল বারে থাকা ২-মার্ক গেজ ও ২.৪ মিমি রাইজ (নিডেল আই হুক পয়েন্টের সাথে মিলে)',
    hookOrLooperTiming: 'Juki-তে রোটারি হুক পয়েন্ট নিডেল আইয়ের ১.০–১.২ মিমি উপরে থাকে; Brother DB2/S-7100-এ নিডেলের ঠিক ১.০ মিমি উপরে ও স্কার্ফের কেন্দ্রে ক্রস করে',
    clearanceMm: 'Juki: 0.05 – 0.08 mm | Brother: 0.05 – 0.10 mm (বেল্ট-ড্রাইভ বা নরমাল সার্ভো দুই ক্ষেত্রেই)',
    needleGuardSpec: 'হুক গার্ড নিডেলে আলতো সাপোর্ট 0.03–0.05 mm; Brother মেশিনে ববিন কেস রিটেইনার (Retainer Finger) গ্যাপ ০.৭ মিমি রাখতে হয়',
    feedDogTiming: 'নরমাল মেশিনে থ্রোট প্লেটের উপরে ফিড ডগ ০.৮ মিমি (হালকা/শার্ট) ও ১.০ মিমি (ভারী/টুইল); জুকি ও ব্রাদার দুই মডেলের ক্যাম টাইমিং মার্কিং পয়েন্ট ম্যাচ থাকে',
    tensionAndKnifeSpec: 'মেকানিকাল স্টিচ ডায়াল (0–5mm) ও ববিন কেস টেনশন ২০–২৫ গ্রাম; অয়েল সাইট গ্লাসে প্রতি ৫–১০ সেকেন্ডে তেলের ফোঁটা লাফাতে হবে',
    commonMistakesBn: 'Juki ও Brother নিডেল বার এক ভেবে টাইমিং রিং মেলালে Brother-এ নিডেল ০.৪ মিমি নিচে নেমে স্কিপ বা নিডেল প্লেট টাচ করে।',
    commonMistakesEn: 'Confusing Juki and Brother needle-bar timing ring marks shifts the needle eye by 0.4mm causing skips or hook collision.',
    mechanicChecklistBn: [
      'Juki DDL হলে ২.০ মিমি এবং Brother DB2/B735 হলে ব্রাদার মার্কিং বা ২.৪ মিমি রাইজে লক করুন',
      'মেকানিকাল হ্যান্ডহুইল ঘুরিয়ে দেখুন নিডেল প্লেটের ছিদ্রের মাঝ বরাবর ঢুকছে কিনা',
      'ববিন কেস ল্যাচ ও হুক রিটেইনার ফিঙ্গারের ০.৭ মিমি সুতা বের হওয়ার গ্যাপ পরীক্ষা করুন'
    ]
  },
  {
    id: 'pegasus-brother-overlock-timing',
    visualKey: 'pegasus_overlock',
    isNewUpdated: true,
    imageUrl: pegasusOverlockImg,
    imageCaptionBn: 'পেগাসাস ও ব্রাদার নরমাল ওভারলক (Pegasus EX5214 / M700 & Brother EF4/B551) — লুপার ও নাইফ টাইমিং',
    imageCaptionEn: 'Pegasus EX5214/M700 & Brother EF4 4-thread overlock open looper bay showing loopers, DC×27 needles & knives',
    machineBn: 'পেগাসাস ও ব্রাদার ওভারলক (Pegasus EX/M700 · Brother)',
    machineEn: 'Pegasus & Brother 4-Thread Overlock Brand Timing',
    models: 'Pegasus EX5214 / EX3216 / M700 | Brother M-952 / EF4-B551',
    needleSystem: 'DC×27 (B27 — PEGASUS/BROTHER #9 – #14)',
    needleBarHeight: 'Pegasus EX/M700: থ্রোট প্লেট থেকে নিডেল টিপ ৯.৫ – ১০.০ মিমি | Brother EF4: নিডেল টিপ ৯.৫ মিমি (গেজ অনুযায়ী)',
    hookOrLooperTiming: 'Pegasus লোয়ার লুপার বাম দিকে ব্যাক-সুইং: ৩.০ – ৩.২ মিমি (Juki-তে ৩.২–৩.৫ মিমি)। আপার লুপার টিপ নিডেলের ডান দিকের ১.০–১.৫ মিমি বাইরে ক্রস করবে',
    clearanceMm: 'Pegasus লোয়ার লুপার ↔ নিডেল: 0.05 – 0.08 mm | আপার লুপার ↔ লোয়ার লুপার ক্রস গ্যাপ: 0.05 – 0.10 mm',
    needleGuardSpec: 'Pegasus-এ ফ্রন্ট নিডেল গার্ড নিডেলে ঠিক ০.০–০.০৫ মিমি স্পর্শ করবে; রিয়ার গার্ড ০.০৫ মিমি দূরে থাকবে',
    feedDogTiming: 'মেইন ও ডিফারেন্সিয়াল ফিড ডগ সমান ০.৮ – ১.০ মিমি; Pegasus EX মডেলে ফিড এক্সেন্ট্রিক লিংক ০ পজিশনে রেখে হুইল ঘোরান',
    tensionAndKnifeSpec: 'লোয়ার নাইফ থ্রোট প্লেটের সাথে সমান (০ মিমি) ও আপার নাইফ ওভারল্যাপ (বাইট) ০.৫ – ০.৮ মিমি; কার্বাইড ব্লেড ধারালো রাখুন',
    commonMistakesBn: 'Pegasus EX ওভারলকে Juki-র মতো ৩.৫ মিমি লুপার সুইং দিলে নিডেল সুতার সাথে আপার-লোয়ার লুপারের ট্রায়াঙ্গেল নষ্ট হয়ে সেফটি চেইন কেটে যায়।',
    commonMistakesEn: 'Using Juki 3.5mm swing-back on Pegasus EX/M700 (which runs tighter 3.0-3.2mm) breaks the looper triangle and skips safety stitches.',
    mechanicChecklistBn: [
      'বাম নিডেল থেকে লোয়ার লুপার ৩.০–৩.২ মিমি সুইংয়ে পিন গেজ দিয়ে মিলিয়ে নিন (Pegasus)',
      'লেফট ও রাইট দুই DC×27 নিডেলই সমান লেভেলে আছে কিনা ও বাঁকা কিনা দেখুন',
      'রিয়ার ও ফ্রন্ট অয়েল সাইট গ্লাস ও লোয়ার নাইফ স্প্রিং টেনশন চেক করুন'
    ]
  },
  {
    id: 'cylinder-bed-flatlock-timing',
    visualKey: 'cylinder_bed',
    isNewUpdated: true,
    imageUrl: cylinderBedImg,
    imageCaptionBn: 'সিলিন্ডার বেড ফ্ল্যাটলক (Pegasus W562 / W664 · Juki MF-7923) — টি-শার্ট স্লিভ ও বটম হেম টিউবুলার বেড',
    imageCaptionEn: 'Cylinder-bed interlock flatlock machine (Pegasus W664/W562 & Juki MF-7923) for tubular sleeve & bottom hems',
    machineBn: 'সিলিন্ডার বেড ফ্ল্যাটলক (Pegasus W562/W664 · Juki · Brother)',
    machineEn: 'Cylinder-Bed Interlock Machine (Sleeve & Bottom Hem)',
    models: 'Pegasus W562 / W664-35AC | Juki MF-7923 | Brother CV3550 / FD4',
    needleSystem: 'UY 128 GAS (TV×7 — ২ বা ৩ নিডেল ৫.৬/৬.৪ মিমি গেজ)',
    needleBarHeight: 'Pegasus W500/W600: নিডেল প্লেট সারফেস থেকে সর্বোচ্চ উচ্চতা ১০.৫ – ১১.০ মিমি (মডেল ভেদে ১০.৮ মিমি) | Juki MF: ১০.৮ – ১১.২ মিমি',
    hookOrLooperTiming: 'সিলিন্ডার বেড লুপার ডানদিকে ব্যাক-সুইং: Pegasus ৩.১ – ৩.৩ মিমি | Juki ৩.৩ – ৩.৫ মিমি (ডান নিডেল সেন্টার থেকে)',
    clearanceMm: 'লুপার টিপ ↔ ৩টি নিডেলের স্কার্ফ: 0.05 – 0.10 mm; লুপার অ্যাভয়েড (রিটার্ন) ক্লিয়ারেন্স 0.25 – 0.40 mm',
    needleGuardSpec: 'সিলিন্ডার বেড নিডেল গার্ড (Rear Guard) ৩টি নিডেলেই ০.০৫ মিমি সাপোর্ট দেবে যেন মোটা সাইড-সিম হ্যামে স্কিপ না পড়ে',
    feedDogTiming: 'সিলিন্ডার বেড ফিড ডগ ০.৮ – ১.০ মিমি; হ্যাম ফোল্ডার গাইডের চাপ টি-শার্ট বটম হ্যাম কাপড়ের ওজন অনুযায়ী সেট করুন',
    tensionAndKnifeSpec: 'টপ কভার থ্রেড স্প্রেডার উচ্চতা ৫.৫ – ৬.০ মিমি; বটম-লুপার ও টপ স্প্রেডারের টেনশন সমান রাখলে ফোলা ভাব থাকে না',
    commonMistakesBn: 'স্লিভ বা বটম হ্যামের গোল সাইড-সিম (Cross Seam) ওঠার সময় রিয়ার নিডেল গার্ড ঢিলা থাকলে শেষ নিডেলে স্কিপ স্টিচ ও সুতা কাটে।',
    commonMistakesEn: 'Loose rear needle guard causes skipped stitches on tubular sleeve/bottom hem cross seams.',
    mechanicChecklistBn: [
      'সিলিন্ডার ফ্রি-আর্মের নিচের অয়েল সীল ও লুপার রকার শ্যাফটের প্লে চেক করুন',
      '৩টি নিডেল সমান লেভেলে টাইট ও স্কার্ফ পুরোপুরি পেছন দিকে আছে কিনা দেখুন',
      'হ্যাম গাইড ও ডিফারেন্সিয়াল ফিড (১.০ – ১.২) দিয়ে টেস্ট সেলাই দিন'
    ]
  },
  {
    id: 'flatbed-coverstitch-timing',
    visualKey: 'flatbed_coverstitch',
    isNewUpdated: true,
    imageUrl: flatbedCoverImg,
    imageCaptionBn: 'ফ্ল্যাটবেড ফ্ল্যাটলক / কভারস্টিচ (Pegasus WT562 / Juki MF-7523 / Brother FD4) — নেক টেপ ও কলার বাইন্ডিং বেড',
    imageCaptionEn: 'Flatbed interlock coverstitch machine (Juki MF-7523 / Pegasus WT562) with neck-tape binding folder',
    machineBn: 'ফ্ল্যাটবেড ফ্ল্যাটলক (নেক বাইন্ডিং ও কলার — Pegasus WT / Juki MF-7523)',
    machineEn: 'Flatbed Interlock Coverstitch (Collar & Neck Binding)',
    models: 'Juki MF-7523 | Pegasus WT562 / WT664 | Siruba F007KD | Brother',
    needleSystem: 'UY 128 GAS (গেজ: ৩.২ / ৪.০ / ৫.৬ মিমি — কলার ও পাইপিং)',
    needleBarHeight: 'নিডেল প্লেট সারফেস থেকে সর্বোচ্চ অবস্থান ১০.৮ – ১১.০ মিমি (পাইপিং/বাইন্ডিং ফোল্ডার অনুযায়ী ফুটের তলা ক্লিয়ার রাখুন)',
    hookOrLooperTiming: 'ফ্ল্যাটবেড লুপার ব্যাক-সুইং ৩.২ – ৩.৫ মিমি (ডান নিডেল সেন্টার থেকে); সামনে আসার সময় ৩টি নিডেলের আইয়ের ১.০–১.২ মিমি উপরে যাবে',
    clearanceMm: 'লুপার ↔ নিডেল স্কার্ফ: 0.05 – 0.08 mm; টপ স্প্রেডার হাইট ৫.৫ মিমি',
    needleGuardSpec: 'ফ্ল্যাটবেডে বাইন্ডিং ফোল্ডারের কাপড় মোটা হওয়ায় রিয়ার নিডেল গার্ড নিডেলে ০.০৩–০.০৫ মিমি সাপোর্ট থাকা আবশ্যক',
    feedDogTiming: 'ফ্ল্যাটবেড মেইন ও ডিফারেন্সিয়াল ফিড ডগ ০.৮–১.০ মিমি; নেক রিপ বা বায়াস টেপে ঢেউ (Wave) ঠেকাতে ডিফারেন্সিয়াল ১.১–১.৩ দিন',
    tensionAndKnifeSpec: 'সুইং কলার বাইন্ডার (২৮×৮ বা ৩২×৯ মিমি ফোল্ডার) ঠিক প্রেসার ফুটের ২–৩ মিমি সামনে থাকবে যাতে এজ পাল্টে না যায়',
    commonMistakesBn: 'ফ্ল্যাটবেড ফোল্ডার নিডেল থেকে খুব দূরে থাকলে নেক বাইন্ডিংয়ের কাঁচা কিনারা বের হয়ে যায় (Open Seam / Raw Edge)।',
    commonMistakesEn: 'Setting the neck-binding folder too far back from the needles causes raw edge slips and uneven topstitch.',
    mechanicChecklistBn: [
      'ফোল্ডার মাউথ ও নিডেল পজিশন লাইন-টু-লাইন অ্যালাইন আছে কিনা চেক করুন',
      'টপ-কাভার থ্রেড স্প্রেডারের থ্রি-আইলেট ও বাম-ডান মুভমেন্ট ফ্ল্যাট পজিশনে রাখুন',
      'থ্রোট প্লেটের লেভেল ও টেবিল সারফেস সমান আছে কিনা দেখে নিন'
    ]
  },
  {
    id: 'picot-blindstitch-timing',
    visualKey: 'picot_blindstitch',
    isNewUpdated: true,
    imageUrl: picotBlindImg,
    imageCaptionBn: 'পিকো (শেল-এজ) ও ব্লাইন্ড-স্টিচ হেমিং মেশিন (Merrow / Pegasus / Brother CM2 / Juki)',
    imageCaptionEn: 'Picot shell-edging & industrial blindstitch machine timing showing curved needle, looper & edge guide',
    machineBn: 'পিকো (শেল-এজ) ও ব্লাইন্ড-স্টিচ মেশিন (Picot & Blindstitch)',
    machineEn: 'Picot Shell-Edge & Blindstitch Hemming Machine',
    models: 'Merrow MG-3U (Picot) | Pegasus BL / Brother CM2-B931 | Juki',
    needleSystem: 'LW×6T (বাঁকা ব্লাইন্ড-স্টিচ নিডেল) / 2SDT-4D (Merrow পিকো নিডেল)',
    needleBarHeight: 'ব্লাইন্ড-স্টিচ প্লাঞ্জার (Plunger) পিকিং পয়েন্টের সাথে নিডেল টিপ থ্রোট স্লটের ঠিক মাঝামাঝি ১.৫ মিমি উপরে/গভীরে',
    hookOrLooperTiming: 'পিকো ক্রোশে হুক/লুপার নিডেলের বাঁকা স্কার্ফের মাঝ দিয়ে ১.০–১.২ মিমি উপরে সুতার লুপ তুলে শেল এজ তৈরি করে',
    clearanceMm: 'লুপার টিপ ↔ বাঁকা নিডেল স্কার্ফ: 0.05 – 0.10 mm (শেল/পিকো থ্রো অনুসারে ক্যাম টাইমিং)',
    needleGuardSpec: 'ব্লাইন্ড-স্টিচ প্রটেক্টর ফিঙ্গার ও রিব গাইড (Rib Guide) কাপড়কে এমনভাবে ভাঁজ করে যাতে ওপরের দিকে সুই ভেদ না করে',
    feedDogTiming: 'ব্লাইন্ড-স্টিচ প্লাঞ্জার ডায়াল (১–৫): পাতলা কাপড়ে ২–৩ (কম গভীর) ও মোটা প্যান্টের হ্যামে ৪–৫ (বেশি গভীর) সেট করুন',
    tensionAndKnifeSpec: 'সুতার টেনশন একদম হালকা রাখুন যাতে প্যান্টের হ্যাম বা মেয়েদের স্কার্ফের কিনারায় টান বা ডিম্পল (Dimple) না পড়ে',
    commonMistakesBn: 'প্লাঞ্জার বেশি উঁচু রাখলে প্যান্টের ওপরের কাপড়ে সুতার দাগ ভেসে ওঠে (Needle Show Through); আর খুব নিচু রাখলে স্কিপ স্টিচ হয়ে হ্যাম খুলে যায়।',
    commonMistakesEn: 'Over-penetrating plunger leaves visible dimples on the shell fabric; too shallow causes skipped blind hems that unravel.',
    mechanicChecklistBn: [
      'বাঁকা LW×6T নিডেলের টিপ কখনো হাত দিয়ে ছুঁয়ে দেখুন ধার আছে কিনা — একটু ভোঁতা হলেই কাপড় টেনে নষ্ট করে',
      'পিকো মেশিনে শেল গ্যাপ (২–৩ স্টিচ পরপর পিকো ক্যাম) অনুযায়ী লুপার ক্যাম মিলান',
      'কাপড়ের স্ক্র্যাপে টেস্ট চালিয়ে ফ্রন্ট সাইড থেকে সেলাই দেখা যাচ্ছে কিনা যাচাই করুন'
    ]
  },
  // ২০১০–২০১৫ সালের অ্যাভেলেবেল ও জনপ্রিয় গার্মেন্টস মেশিনসমূহ
  {
    id: '2010-15-ddl8700-7',
    visualKey: 'snls',
    isNewUpdated: true,
    eraTag: '2010-15',
    imageUrl: ddl87007Img,
    imageCaptionBn: '২০১০–১৫ অ্যাভেলেবেল: Juki DDL-8700-7 (CP-18 / SC-920 বক্স) ও আন্ডারবেড ট্রিমার হুক জোন',
    imageCaptionEn: '2010–2015 Juki DDL-8700-7 with CP-18 / SC-920 control box, reverse lever & underbed trimmer hook area',
    machineBn: 'Juki DDL-8700-7 (CP-18/SC-920) ও Brother S-7200B (২০১০–১৫)',
    machineEn: 'Juki DDL-8700-7 (CP-18 / SC-920 Box) & Brother S-7200B (2010–15)',
    models: 'Juki DDL-8700-7 / DDL-8700B-7 | Brother S-7200B / C-40 (2010–2015)',
    needleSystem: 'DB×1 (#9 / #11 / #14 প্লেইন & #16/#18 ডেনিম)',
    needleBarHeight: 'সর্বনিম্ন অবস্থান থেকে নিডেল বার ২.০ মিমি (সাব-ক্লাস H ভারী কাজে ২.২ মিমি) উপরে উঠলে লোয়ার টাইমিং মার্ক মিলবে',
    hookOrLooperTiming: 'রোটারি হুক টিপ নিডেল সেন্টার লাইনে আইয়ের ঠিক ১.২ মিমি উপরে; UTT ক্যাম বাম থেকে ২৯৫°–৩০৫° (বেল্ট হুইলের সাদা মার্ক)',
    clearanceMm: 'হুক টিপ ↔ নিডেল স্কার্ফ: 0.05 – 0.08 mm; ফিক্সড ও মুভিং নাইফ ওভারল্যাপ ১.৫ মিমি',
    needleGuardSpec: 'হাই-স্পিড ৫,০০০ SPM-এ নিডেল ডিফ্লেকশন ঠেকাতে হুক রিম থেকে ০.০৫ মিমি দূরে অ্যাডজাস্ট রাখুন',
    feedDogTiming: '২ বা ৩ রো ফিড ডগ থ্রোট প্লেটের উপরে ০.৮–১.০ মিমি; SC-920 বক্সে রিভার্স স্টিচ P-43 প্যারামিটার অনুযায়ী ম্যাচ করুন',
    tensionAndKnifeSpec: 'SC-920 / CP-18 বক্সে ইলেকট্রনিক UTT সোলেনয়েড কয়েল, সুতা কাটার পর ৩–৪ মিমি লেজ (Thread Tail) ও ওয়াইপার টাইমিং চেক করুন',
    commonMistakesBn: 'SC-920/CP-18 মডেলে Error-07 (মোটর লক) বা Error-09 আসলে আগে মেইন শ্যাফট জ্যাম ও এনকোডার প্লাগ দেখুন; UTT ক্যাম নড়লে সুতা না কেটেই নিডেল ভেঙে যায়।',
    commonMistakesEn: 'Ignoring UTT cam slippage (295–305 deg) on DDL-8700-7 breaks needles during trim; SC-920 Error-07 usually points to shaft lock or encoder plug.',
    mechanicChecklistBn: [
      'CP-18 / SC-920 বক্সের নিচে ৪-পিন সাদা এনকোডার ও সোলেনয়েড প্লাগ লুজ আছে কিনা চেক করুন',
      'হাত দিয়ে পুলি ঘুরিয়ে মুভিং নাইফ ও ফিক্সড নাইফ ঠিক ৩–৪ মিমি সুতা কাটছে কিনা পরীক্ষা করুন',
      'ববিন কেস স্প্রিং ও টেনশন ওয়াইপার (Wiper) নিডেল উপরে ওঠার সাথে সুতা সরায় কিনা দেখে নিন'
    ]
  },
  {
    id: '2010-15-siruba-747k',
    visualKey: 'overlock',
    isNewUpdated: true,
    eraTag: '2010-15',
    imageUrl: siruba747kImg,
    imageCaptionBn: '২০১০–১৫ অ্যাভেলেবেল: Siruba 747K, Juki MO-6714S ও Yamato AZ8020 ৪-থ্রেড ওভারলক',
    imageCaptionEn: '2010–2015 Siruba 747K & Juki MO-6714S 4-thread industrial overlock with open looper bay & silicon cup',
    machineBn: 'Siruba 747K / Juki MO-6714S / Yamato AZ8020 (২০১০–১৫)',
    machineEn: 'Siruba 747K / Juki MO-6714S / Yamato AZ8020 Overlock (2010–15)',
    models: 'Siruba 747K-514M2-24 | Juki MO-6714S | Yamato AZ8020S (2010–2015)',
    needleSystem: 'DC×27 (B-27) — #9/#11 নিট & #14 ফ্লিস/ওভেন',
    needleBarHeight: 'Siruba 747K: ৯.৮ – ১০.০ মিমি (MO-6714S: ১০.০–১০.৩ মিমি প্লেট সারফেস থেকে সর্বোচ্চ উচ্চতা)',
    hookOrLooperTiming: 'লোয়ার লুপার বাম-প্রান্ত থেকে ডান দিকে ব্যাক-সুইং Siruba-তে ৩.২–৩.৪ মিমি (Juki MO-6714S-এ ৩.২–৩.৫ মিমি) হলে নিডেল আইয়ের ১.০ মিমি উপরে আসবে',
    clearanceMm: 'লোয়ার লুপার ↔ বাম নিডেল: 0.05 – 0.08 mm; আপার লুপার ↔ লোয়ার লুপার: 0.05 mm',
    needleGuardSpec: 'ফ্রন্ট গার্ড ও রিয়ার নিডেল গার্ড দুই নিডেলের স্পর্শ থেকে ০.০৩–০.০৫ মিমি ফাঁকা (Siruba 747K-এর ফ্রন্ট গার্ড একটু ঢিলা হলেই বাম নিডেলে স্কিপ দেয়)',
    feedDogTiming: 'মেইন ও ডিফারেন্সিয়াল ফিড ডগ ০.৯ মিমি উচ্চতা; সাইড সিমে পাঁকানো রোধে ডিফারেন্সিয়াল লিভার ১.১–১.২ রাখুন',
    tensionAndKnifeSpec: 'উপরের সিলিকন কাপে স্বচ্ছ সিলিকন অয়েল রাখুন ও সাইড অয়েল ফিল্টার ৬ মাস পরপর পাল্টে দিন; কার্বাইড লোয়ার নাইফ ঠিক প্লেট লেভেলে বসান',
    commonMistakesBn: '২০১০–১৫ সিরুবা ৭৪৭কে বা ৬৭১৪এস মেশিনে অয়েল ফিল্টার জ্যাম থাকলে হাই-আরপিএম-এ হেড গরম হয়ে আপার লুপার বুশ জ্যাম (Seize) হয়ে যায়।',
    commonMistakesEn: 'Clogged side oil filter on 2010–15 Siruba 747K or Juki MO-6714S starves upper looper shaft bearings at high RPM.',
    mechanicChecklistBn: [
      'মেশিন চালিয়ে ওপরের অয়েল সাইট-গ্লাসে (Oil Sight Glass) তেলের ফোঁটা ঠিকমতো লাফাচ্ছে কিনা দেখুন',
      'Siruba 747K-এর লোয়ার লুপার ৩.২–৩.৪ মিমি ব্যাক-সুইং এবং আপার লুপার আই ক্রসিং যাচাই করুন',
      'ফুট লিফটার চেইন ও পাদানির স্প্রিং ঠিক রেখে নাইফের ধারে কোনো নচ আছে কিনা চেক করুন'
    ]
  },
  {
    id: '2010-15-siruba-f007j',
    visualKey: 'flatlock',
    isNewUpdated: true,
    eraTag: '2010-15',
    imageUrl: sirubaF007jImg,
    imageCaptionBn: '২০১০–১৫ অ্যাভেলেবেল: Siruba F007J / Yamato VC2700 ও Juki MF-7723 ৩-নিডেল ফ্ল্যাটলক',
    imageCaptionEn: '2010–2015 Siruba F007J & Yamato VC2700 3-needle interlock flatlock with top silicone box & open looper bay',
    machineBn: 'Siruba F007J / Yamato VC2700 / Juki MF-7723 (২০১০–১৫)',
    machineEn: 'Siruba F007J / Yamato VC2700 / Juki MF-7723 Flatlock (2010–15)',
    models: 'Siruba F007J-W122-356/FHA | Yamato VC2700-156M | Juki MF-7723',
    needleSystem: 'UY 128 GAS (#9 / #10 / #11 — ৫.৬ / ৬.৪ মিমি গেজ)',
    needleBarHeight: 'নিডেল প্লেট সারফেস থেকে মাঝের নিডেলের টিপ সর্বোচ্চ অবস্থানে ১০.৮ – ১১.২ মিমি (Siruba F007J: ১০.৮ মিমি)',
    hookOrLooperTiming: 'ফ্ল্যাটলক লুপার ব্যাক-সুইং ডান নিডেল সেন্টার থেকে ৩.৩ – ৩.৫ মিমি; সামনে এগোনোর সময় ডান ও মাঝের নিডেল আইয়ের ১.০–১.২ মিমি উপরে',
    clearanceMm: 'লুপার টিপ ↔ নিডেল স্কার্ফ: 0.05 – 0.08 mm; টপ স্প্রেডার হাইট: প্লেট থেকে ৫.৫ মিমি',
    needleGuardSpec: 'রিয়ার নিডেল গার্ড ৩টি নিডেলের পিঠে ০.০২–০.০৫ মিমি সাপোর্ট দেবে (বিশেষত ডানদিকের ৩ নম্বর নিডেলে বেশি গ্যাপ রাখা যাবে না)',
    feedDogTiming: 'মেইন ও ডিফারেন্সিয়াল দাঁত প্লেট থেকে ০.৯ মিমি উঁচু; বটম হ্যামিং ফোল্ডারে কাপড় টান থাকলে ডিফারেন্সিয়াল ১.০–১.১৫ রাখুন',
    tensionAndKnifeSpec: 'উপরের সিলিকন বক্সের স্পঞ্জ ভিজে থাকা নিশ্চিত করুন ও থ্রেড রিটেইনার আইলেট যেন সবগুলো সুতা সমানভাবে ধরে রাখে',
    commonMistakesBn: 'Siruba F007J ও Yamato VC2700-এ টপ স্প্রেডার সামান্য বাঁকা বা উঁচু হয়ে গেলে ওপরের কাভার সুতা (Top Cover Thread) নিডেলের সাথে না মিশে ঢিলা হয়ে থাকে।',
    commonMistakesEn: 'Bent or slightly high top-cover spreader on Siruba F007J or Yamato VC2700 drops the top thread interlock loop cleanly.',
    mechanicChecklistBn: [
      'মাঝের ও ডান নিডেলের স্কার্ফের সাথে লুপার টিপের দূরত্ব ফিলার গেজ দিয়ে ০.০৫ মিমি মাপুন',
      'টপ স্প্রেডার (Top Spreader) বাম নিডেলের ঠিক বাইরে ২–৩ মিমি পর্যন্ত যাচ্ছে কিনা দেখুন',
      'পুলি ঘুরিয়ে চেক করুন ৩ নিডেলের কোনোটিই লুপার-হোল্ডার বা গার্ডে ঘষা খাচ্ছে না'
    ]
  },
  {
    id: '2010-15-jack-f4-zoje',
    visualKey: 'snls',
    isNewUpdated: true,
    eraTag: '2010-15',
    imageUrl: jackF4ZojeImg,
    imageCaptionBn: '২০১২–১৫ অ্যাভেলেবেল: Jack JK-F4 / Zoje ZJ8500 ও Typical বিল্ট-ইন ডাইরেক্ট-ড্রাইভ প্লেইন',
    imageCaptionEn: '2012–2015 Jack JK-F4 & Zoje built-in sky-blue LED direct-drive lockstitch showing needle bar & rotary hook',
    galleryPhotos: [
      {
        url: jackF4ZojeImg,
        labelBn: 'ধাপ ১ · Jack F4 / Zoje প্যানেল ও এনকোডার হোম',
        labelEn: 'Step 1 · Jack F4 / Zoje Panel & Encoder Zero',
        stepRuleBn: 'প্যানেলের (-) ও (+) বাটনে চেপে Needle Up হোম পজিশন রিসেট করে হ্যান্ডহুইলের মার্ক মিলান',
        stepRuleEn: 'Reset Needle-Up encoder position on Jack/Zoje control panel and align handwheel dot',
      },
      {
        url: snlsHookImg,
        labelBn: 'ধাপ ২ · ২.০ মিমি রাইজ ও ০.০৫ মিমি হুক ক্লিয়ারেন্স',
        labelEn: 'Step 2 · 2.0 mm Rise & 0.05 mm Hook Clearance',
        stepRuleBn: 'নিডেল বার ২.০ মিমি উঠলে হুক টিপ নিডেল আইয়ের ১.২–১.৫ মিমি উপরে, ফিলার গেজে ০.০৫–০.০৮ মিমি গ্যাপ রাখুন',
        stepRuleEn: 'Set rotary hook tip 1.2–1.5 mm above needle eye at 2.0 mm needle bar rise; 0.05–0.08 mm scarf gap',
      },
      {
        url: feedDogPlateImg,
        labelBn: 'ধাপ ৩ · ফিড ডগ ০.৮ মিমি উচ্চতা ও নিট-ওভেন দাঁত',
        labelEn: 'Step 3 · Feed Dog 0.8 mm Height & Plate Match',
        stepRuleBn: 'নিডেল নামার মুহূর্তে দাঁত প্লেটের নিচে ডুববে; দাঁতের সর্বোচ্চ উচ্চতা ০.৮ মিমি ও নিডেল-প্লেট সেন্টার চেক করুন',
        stepRuleEn: 'Feed dog drops flush as needle enters plate; maintain 0.8 mm peak height centered in throat slot',
      },
      {
        url: servoMotorBinderImg,
        labelBn: 'ধাপ ৪ · P-প্যারামিটার স্পিড ও ফোল্ডার অ্যালাইনমেন্ট',
        labelEn: 'Step 4 · P-Parameter Speed & Binder Check',
        stepRuleBn: 'পাতলা কাপড়ে ৩,০০০ ও হেভি ডেনিমে ২,২০০ SPM লক করে থ্রেড টেনশন ও ববিন কেস স্প্রিং মিলান',
        stepRuleEn: 'Set max SPM via P-parameters and balance bobbin Towa tension for smooth lockstitch seam',
      },
    ],
    machineBn: 'Jack JK-F4 / Zoje ZJ8500 / Typical ডাইরেক্ট-ড্রাইভ (২০১২–১৫)',
    machineEn: 'Jack JK-F4 / Zoje ZJ8500 / Typical Direct-Drive Lockstitch (2012–15)',
    models: 'Jack JK-F4 / JK-A3 | Zoje ZJ8500E / ZJ9703 | Typical GC6850',
    needleSystem: 'DB×1 (#9 / #11 / #14 সাধারণ & #16 ভারী ওভেন)',
    needleBarHeight: 'নিডেল বার লোয়ার টাইমিং মার্ক থেকে ২.০ মিমি উপরে উঠলে হুক টাইমিং সেট করুন (প্যানেল থেকে Needle Up/Down পজিশন অফ করে মাপুন)',
    hookOrLooperTiming: 'রোটারি হুক টিপ নিডেল আইয়ের ১.২–১.৫ মিমি উপরে সেন্টার লাইন ক্রস করবে; বিল্ট-ইন সার্ভো স্পিড ১,৫০০–৪,৫০০ SPM',
    clearanceMm: 'হুক টিপ ↔ নিডেল স্কার্ফ: 0.05 – 0.08 mm; ফিড ডগ প্লেটের উপরে ০.৮ মিমি',
    needleGuardSpec: 'হুক রিম নিডেল গায়ে না ঘষে ০.০৫ মিমি দূরে অবস্থান করবে; জাপানি Hirose/Koban হুক বসালে জ্যাক/জোজি অনেক স্মুথ চলে',
    feedDogTiming: 'নিডেল নামার ঠিক মুহূর্তে ফিড ডগ প্লেটের নিচে ডুবে যাবে — ফ্যাব্রিক পাকারিং কমাতে ব্যালেন্স হুইল অ্যাঙ্গেল অনুযায়ী ফিড ক্যাম ম্যাচ করুন',
    tensionAndKnifeSpec: 'Jack F4-এর নীল LED প্যানেলের (+) ও (-) বোতাম দিয়ে রিসেট এবং P-প্যারামিটার স্পিড/নিডেল-আপ (Needle Up/Down) পজিশন ঠিক করা হয়',
    commonMistakesBn: 'Jack F4 বা Zoje মেশিনে বিল্ট-ইন প্যানেলের "Needle Up" পজিশন না মিলিয়ে হুক টাইমিং করলে মেশিন থামার সময় নিডেল ভেতরে থেকে যায় বা হ্যান্ডহুইল ভারী লাগে।',
    commonMistakesEn: 'Setting rotary hook timing without resetting built-in encoder home angle on Jack JK-F4 or Zoje leads to mistimed needle stop positions.',
    mechanicChecklistBn: [
      'মেশিনের হেড কাত করার আগে প্যানেলের সেফটি সুইচ (Safety Switch) বা পাওয়ার অফ করুন',
      'হ্যান্ড-হুইলে থাকা সাদা টাইমিং পয়েন্ট ও বডি মার্ক মিলিয়ে নিডেল-আপ হোম পজিশন চেক করুন',
      'নিডেল-বার অয়েল সিলে তেল লিক করছে কিনা এবং স্টিচ-রিসেট ঠিক আছে কিনা দেখে নিন'
    ]
  },
  {
    id: '2010-15-he800b-mb1377',
    visualKey: 'buttonhole',
    isNewUpdated: true,
    eraTag: '2010-15',
    imageUrl: he800bMb1377Img,
    imageCaptionBn: '২০১০–১৫ অ্যাভেলেবেল: Brother HE-800B / LBH-1790A বাটনহোল ও Juki MB-1377 বাটন অ্যাটাচ',
    imageCaptionEn: '2010–2015 Brother HE-800B electronic buttonhole & Juki MB-1377 button attach showing shuttle hook & knife clearance',
    machineBn: 'Brother HE-800B / LBH-1790A ও Juki MB-1377 (২০১০–১৫)',
    machineEn: 'Brother HE-800B / Juki LBH-1790A & MB-1377 Button Attach (2010–15)',
    models: 'Brother HE-800B / HE-800A | Juki LBH-1790A | Juki MB-1377 (Button Attach)',
    needleSystem: 'DP×5 (#11/#14 — HE-800B/LBH-1790A) | TQ×1 / TQx7 (#14 — MB-1377)',
    needleBarHeight: 'HE-800B: জিগজ্যাগ সেন্টারে নিডেল বার ২.৪ মিমি রাইজে শাটল হুক মিলবে | MB-1377: লোয়েস্ট পয়েন্ট থেকে ২.৫–২.৮ মিমি রাইজে লুপার টিপ মিলবে',
    hookOrLooperTiming: 'বাটনহোলে ডান ও বাম উভয় জিগজ্যাগ থ্রো-তে হুক টিপ নিডেল আইয়ের ১.২ মিমি উপরে; MB-1377-এ সিঙ্গেল-থ্রেড লুপার নিডেল পেছন দিক থেকে ১.৫ মিমি উপরে লুপ নেয়',
    clearanceMm: 'হুক/লুপার ↔ নিডেল স্কার্ফ: 0.05 – 0.08 mm; বাটনহোল নাইফ ↔ বারট্যাক স্টিচ গ্যাপ: ≥ 0.4 mm',
    needleGuardSpec: 'MB-1377-এ ৪-হোল ও ২-হোল বাটন ক্ল্যাম্পের সাথে নিডেল যেন একদম সেন্টারে পড়ে সেজন্য X-Y ক্ল্যাম্প স্ক্রু টাইট ও গার্ড ০.০৫ মিমি রাখুন',
    feedDogTiming: 'HE-800B স্টেপিং মোটর X-Y ফিডের বেল্ট টেনশন এবং MB-1377-এ ক্যাম ডিস্কের বাটন হোল পিচ (২.৫–৬.৫ মিমি) সঠিকভাবে মিলান',
    tensionAndKnifeSpec: 'HE-800B-এর সোলেনয়েড নাইফ ড্রপার ভোঁতা হলে সুতা কেটে দেয়; MB-1377-এ নিডেল-ক্ল্যাম্প থ্রেড নাইফ সুতা ছাড়ার ঠিক পরে (৩–৪ স্টিচ লক শেষে) কাটবে',
    commonMistakesBn: 'Brother HE-800B-এ ক্ল্যাম্প-ফুটের ভেতর ডার্ট বা ফ্লেক্স থাকলে বাটনহোল বাঁকা হয়; আর Juki MB-1377-এ সুতা টেনশন স্প্রিং টাইট না থাকলে প্রথম স্টিচেই বাটন খুলে যায়।',
    commonMistakesEn: 'Misaligned button clamp X-Y zero on Brother HE-800B cuts bar-tack threads; loose check spring on Juki MB-1377 drops the first button lock.',
    mechanicChecklistBn: [
      'HE-800B প্যানেলে টেস্ট মোডে গিয়ে X-Y বাটনহোল নাইফ ও বারট্যাকের মাঝখানে ০.৪ মিমি গ্যাপ আছে কিনা দেখুন',
      'Juki MB-1377-এ পুলি ঘুরিয়ে ৪টি ছিদ্রেই নিডেল পরিষ্কার ঢুকছে কিনা (বাটন ভাঙা রোধে) যাচাই করুন',
      'সিঙ্গেল-থ্রেড লক স্প্রিং ও থ্রেড ক্লাম্প পরিষ্কার করে নতুন অয়েল দিন'
    ]
  },
  {
    id: 'bd-5thread-overlock-jack-juki',
    visualKey: 'overlock',
    isNewUpdated: true,
    imageUrl: overlockLooperImg,
    imageCaptionBn: 'বাংলাদেশে বহুল ব্যবহৃত ৫-থ্রেড সেফটি স্টিচ ওভারলক (Juki MO-6816S / Jack E4S-5 / C4 / Zoje B9500)',
    imageCaptionEn: 'Bangladesh widely used 5-thread safety-stitch overlock (Juki MO-6816S / Jack E4S-5) showing safety chain & overedge loopers',
    machineBn: '৫-থ্রেড সেফটি স্টিচ ওভারলক (MO-6816S / Jack E4S / C4)',
    machineEn: '5-Thread Safety Stitch Overlock (Juki / Jack / Zoje)',
    models: 'Juki MO-6816S / MO-6716S | Jack E4S-5 / C4-5 / C5 | Siruba 757K | Zoje B9500',
    needleSystem: 'DC×27 (B-27) — ডাবল নিডেল (বাম চেইন নিডেল + ডান ওভারএজ নিডেল)',
    needleBarHeight: 'থ্রোট প্লেট থেকে বাম চেইন নিডেল টিপ ৯.৮ – ১০.২ মিমি (গেজ ৪.৮ বা ৬.৪ মিমি অনুযায়ী প্লেট ম্যাচ থাকতে হবে)',
    hookOrLooperTiming: 'বাম সেফটি চেইন লুপার ব্যাক-সুইং বাম নিডেল থেকে ৩.০–৩.২ মিমি (৪০১ চেইন স্টিচ); ডান ওভারলক লোয়ার লুপার ডান নিডেল থেকে ৩.২–৩.৫ মিমি',
    clearanceMm: 'চেইন লুপার ↔ বাম নিডেল: 0.05 – 0.08 mm | ওভারলক লুপার ↔ ডান নিডেল: 0.05 – 0.10 mm',
    needleGuardSpec: 'উভয় নিডেলেই আলাদা রিয়ার ও ফ্রন্ট গার্ড ০.০৩–০.০৫ মিমি গ্যাপে সেট রাখুন যেন মোটা ডেনিম বা টুইল সাইড সিমে চেইন না ছোটে',
    feedDogTiming: 'মেইন ও ডিফারেন্সিয়াল ফিড ডগ প্লেট থেকে ০.৯–১.০ মিমি (ওভেন/ডেনিম প্যান্টের জন্য ১.০–১.১ মিমি)',
    tensionAndKnifeSpec: 'বাম সেফটি চেইনের সুতা (Tex 40–60) একটু শক্ত টেনশনে থাকবে যাতে প্যান্টের সাইড সিম ফাঁক না হয় (Grinning বন্ধ থাকে)',
    commonMistakesBn: 'চেইন লুপারের টেনশন ঢিলা বা সুইং-ব্যাক ৩.২ মিমি-র বেশি হলে ওভেন প্যান্ট বা শার্টের সাইড সিম টানলেই সেলাই ফাঁকা হয়ে সুতা খুলে যায়।',
    commonMistakesEn: 'Improper chain-looper swing-back or loose safety thread tension causes seam grinning and stitch unraveling on woven trousers.',
    mechanicChecklistBn: [
      'বাম চেইন লুপার বাম নিডেলের ঠিক ১.০ মিমি উপরে আই ক্রস করছে কিনা আলাদাভাবে চেক করুন',
      'Jack E4S / C4 প্যানেলে সেন্সর-ফ্যাব্রিক কাটার (Auto Foot/Trim) সেন্সর পরিষ্কার রাখুন',
      'ওভেন/শার্ট ও ডেনিম সাইড সিমের জন্য বাম নিডেলে #14/#16 SUK বা R পয়েন্ট দিন'
    ]
  },
  {
    id: 'bd-2needle-chainstitch-mh481',
    visualKey: 'twin_needle',
    isNewUpdated: true,
    imageUrl: twinNeedleImg,
    imageCaptionBn: '২-নিডেল ডাবল চেইনস্টিচ (Juki MH-481 / MH-1410 / Brother B737 / Jack JK-T3810) — প্যান্ট ইনসিম ও শার্ট ব্যাক ইয়ক',
    imageCaptionEn: '2-Needle double chainstitch machine (Juki MH-481 / MH-1410) for trouser side-seams, shirt yokes & polo shoulders',
    machineBn: '২-নিডেল চেইনস্টিচ মেশিন (Juki MH-481 / MH-1410)',
    machineEn: '2-Needle Double Chainstitch (ISO 401) Machine',
    models: 'Juki MH-481 / MH-1410 / MH-380 | Kansai / Brother | Jack JK-T3810',
    needleSystem: 'TV×7 / TV×5 (UY 128 GAS — গেজ: ১/৮", ৩/১৬", ১/৪")',
    needleBarHeight: 'নিডেল BDC থেকে ২.২ – ২.৫ মিমি উপরে উঠলে ডাবল চেইন লুপার টিপ নিডেল আইয়ের ঠিক ১.০ মিমি উপরে ঢুকবে',
    hookOrLooperTiming: 'ডাবল লুপার ব্যাক-সুইং নিডেল সেন্টার থেকে ২.৮ – ৩.০ মিমি; লুপার সামনে যাওয়ার সময় নিডেল ট্রায়াঙ্গেলে ঢুকবে ও রিটার্নে সুতা ছাড়বে',
    clearanceMm: 'লুপার টিপ ↔ নিডেল স্কার্ফ: 0.05 – 0.08 mm; রিটার্ন অ্যাভয়েড ক্লিয়ারেন্স 0.2 – 0.3 mm',
    needleGuardSpec: 'নিডেল গার্ড নিডেলের পিঠে ০.০৫ মিমি সাপোর্ট দেবে (প্যান্ট ও শার্ট ফোল্ডারের মোটা জয়েন্টে বাধ্যতামূলক)',
    feedDogTiming: 'থ্রোট প্লেটের উপরে ফিড ডগ ০.৯–১.১ মিমি; কাপড়ে পাকারিং কমাতে রিয়ার পুলার স্পিড মেইন ফিডের +১% বেশি রাখুন',
    tensionAndKnifeSpec: 'চেইনস্টিচ লুপার সুতা নিডেল সুতা থেকে কিছুটা কম টেনশনে থাকবে (স্লাইড রেশিও ৬০:৪০); ববিন বদলানোর ঝামেলা ছাড়াই হাই-স্পিড ৪,৫০০ SPM চলে',
    commonMistakesBn: 'লুপার অ্যাভয়েড মোশন (Avoid Motion) ঠিক না থাকলে নিডেল নামার সময় লুপারের পিঠে ধাক্কা খেয়ে নিডেল ভেঙে যায় ও স্কিপ চেইন পড়ে।',
    commonMistakesEn: 'Misadjusted looper avoid motion strikes the descending needles and drops ISO 401 chain loops.',
    mechanicChecklistBn: [
      'চেইনস্টিচ লুপার আইলেট ও নিডেল সুতা টেইক-আপ লিভারের টাইমিং ম্যাচ করুন',
      '১/৪" বা ৩/১৬" গেজ অনুযায়ী ফোল্ডার, ফিড ডগ ও ফুট সমান্তরাল আছে কিনা দেখুন',
      'কাপড় শেষ হওয়ার পর লম্বা চেইন পাকারিং হচ্ছে কিনা টেস্ট সেলাইয়ে যাচাই করুন'
    ]
  },
  {
    id: 'bd-flatseamer-fd62',
    visualKey: 'flatlock',
    isNewUpdated: true,
    imageUrl: flatlockFoaImg,
    imageCaptionBn: '৪-নিডেল ৬-থ্রেড ফ্ল্যাট সিমার (Yamato FD-62SD / Pegasus FS700 / Jack JK-8569) — অ্যাক্টিভওয়্যার ও লেগিংস',
    imageCaptionEn: '4-Needle 6-Thread Flat Seamer (Yamato FD-62SD / Pegasus FS700) for activewear, leggings & thermal flat seams',
    machineBn: '৪-নিডেল ৬-থ্রেড ফ্ল্যাট সিমার (Yamato FD-62 / Pegasus FS700)',
    machineEn: '4-Needle 6-Thread Flat Seamer (ISO 607)',
    models: 'Yamato FD-62SD | Pegasus FS700 | Jack JK-8569 | Siruba C007',
    needleSystem: 'FL×118GCS / UY 118 GBS (#9 – #12 SES/SUK লাইক্রা ও পোলার ফ্লিস)',
    needleBarHeight: '৪টি নিডেল প্লেট সারফেস থেকে সর্বোচ্চ অবস্থানে ১১.০ – ১১.৫ মিমি (সবগুলো নিডেল একই সমতলে)',
    hookOrLooperTiming: 'ফ্ল্যাট-সিমার লুপার ডান প্রান্ত থেকে ব্যাক-সুইং ৩.২ – ৩.৪ মিমি (৪ নম্বর নিডেল সেন্টার থেকে); সামনে এসে ১–৪ নং নিডেলের স্কার্ফের মাঝ দিয়ে ক্রস করবে',
    clearanceMm: 'লুপার টিপ ↔ ৪ নিডেল স্কার্ফ: 0.05 – 0.08 mm; টপ স্প্রেডার হাইট প্লেট থেকে ৫.৮ – ৬.২ মিমি',
    needleGuardSpec: 'রিয়ার গার্ড ৪টি নিডেলের পিঠে ০.০৩ মিমি সাপোর্ট দেবে এবং দুই পাশের ট্রিমিং নাইফ ঠিক সেলাইয়ের প্রান্ত ০.৩ মিমি ট্রিম করবে',
    feedDogTiming: 'লাইক্রা ও স্পোর্টসওয়্যারে পাকারিং ঠেকাতে ফ্রন্ট ও রিয়ার ফিড ডগ ০.৮ মিমি এবং ডিফারেন্সিয়াল ১.০ – ১.১৫ রাখুন',
    tensionAndKnifeSpec: 'টপ কভার থ্রেড ও বটম লুপার সুতায় টেক্সচার্ড/উলি নাইলন (Tex 18–24) ব্যবহার করুন; দুই পাশের কার্বাইড কাটিং ব্লেড ধারালো রাখুন',
    commonMistakesBn: '৪-নিডেল ফ্ল্যাট সিমারের দুই পাশের কাপড় কাটার নাইফ ভোঁতা হলে জয়েন্টের মাঝখানে ফুলে থাকে (Ridge Formation) ও কিনারা বের হয়ে যায়।',
    commonMistakesEn: 'Dull dual edge-trimming knives prevent clean flat-butted seams and leave exposed fabric ridges.',
    mechanicChecklistBn: [
      '৪টি নিডেলের স্ক্রু ও স্কার্ফ পিছন দিকে সমান আছে কিনা দেখে নিন',
      'ডান ও বাম ওভার-এজ নাইফ কাপড় পরিষ্কার কাটছে কিনা টেস্ট চালান',
      'টপ স্প্রেডার ও লুপার সুতা একদম নরম টেনশনে ব্যালেন্স করুন যাতে স্ট্রেচে সুতা না ছিঁড়ে'
    ]
  },
  {
    id: 'bd-eyelet-walkingfoot',
    visualKey: 'buttonhole',
    isNewUpdated: true,
    imageUrl: he800bMb1377Img,
    imageCaptionBn: 'আইলেট বাটনহোল (Juki MEB-3200 / Reece S2) ও ডেনিম/জ্যাকেট ওয়াকিং ফুট (Juki DU-1181N)',
    imageCaptionEn: 'Eyelet Keyhole Buttonhole (MEB-3200 / Reece) & Heavy Unison-Feed Walking Foot (DU-1181N) timing specs',
    machineBn: 'আইলেট বাটনহোল (MEB-3200) ও হেভি ওয়াকিং ফুট (DU-1181N)',
    machineEn: 'Eyelet Buttonhole (MEB-3200) & Heavy Walking Foot (DU-1181N)',
    models: 'Juki MEB-3200 / Brother RH-9820 | Juki DU-1181N / DDL-5600 / Jack H2',
    needleSystem: 'DO×558 (#16–#19 Eyelet) | DP×17 / 135×17 (#18–#22 Walking Foot)',
    needleBarHeight: 'MEB-3200: BDC থেকে ২.২–২.৪ মিমি রাইজে লুপার-স্প্রেডার ম্যাচ | DU-1181N: ২.৫ মিমি রাইজে বড় ২x রোটারি হুক টিপ নিডেল আইয়ের ১.৫ মিমি উপরে',
    hookOrLooperTiming: 'MEB-3200 চেইন-লুপার নিচের দিক থেকে গোল আইলেট ঘুরে নিডেল লুপ নেয় | DU-1181N হেভি হুক ডেনিম/প্যাডিংয়ের মোটা স্তরে ২.৫ মিমি রাইজে লুপ ধরে',
    clearanceMm: 'লুপার/হুক ↔ নিডেল স্কার্ফ: 0.05 – 0.10 mm; আইলেট চিজেল ও হ্যামার ব্লক ক্লিয়ারেন্স 0.1 mm',
    needleGuardSpec: 'MEB-3200 কাট-আফটার/কাট-বিফোর চিজেল যেন বার সেলাইয়ে না লাগে (≥0.5mm মার্জিন); DU-1181N-এ ইনার/আউটার অল্টারনেটিং ফুট লিফট ২–৫ মিমি সমান রাখুন',
    feedDogTiming: 'MEB-3200 X-Y স্টেপিং রোটেটিং হেড জিরো সেন্সর; DU-1181N-এ নিডেল ও ফিড ডগ একসাথে (Unison Feed) চলে যাতে জ্যাকেট কুইল্টিং না সরে',
    tensionAndKnifeSpec: 'জিন্সের আইলেট গিম্প কর্ড (Gimp Cord) টেনশন সমান রাখুন; ওয়াকিং ফুটে মোটা সুতা (Tex 60–90) ও বড় ২x ববিন ব্যবহার করুন',
    commonMistakesBn: 'আইলেট মেশিনে চিজেল ডাই (Hammer Block) ক্ষয়ে গেলে জিন্সের ওয়েস্টব্যান্ডে ছিদ্র অসম্পূর্ণ কাটে ও সুতা ছিঁড়ে যায়; ওয়াকিং ফুটে অল্টারনেটিং লিফট অসম হলে পাকারিং হয়।',
    commonMistakesEn: 'Worn anvil hammer blocks leave uncut fabric fibers inside denim keyholes; uneven walking foot lift slips padded jacket layers.',
    mechanicChecklistBn: [
      'আইলেট হোলের কাপড় আগে বা পরে কাটার মোড (Cut-Before vs Cut-After) বায়ার স্পেক অনুযায়ী প্যানেলে সেট করুন',
      'জিপ/প্যাডিং সেলাইয়ে DU-1181N-এর অল্টারনেটিং ফুটের উচ্চতা সমান ২–৪ মিমি মিলান',
      'হ্যামার অ্যানভিল (Hammer Block) ঘুরিয়ে বা পাল্টিয়ে পরিষ্কার হোল কাটা নিশ্চিত করুন'
    ]
  },
  {
    id: 'butterfly-series-timing',
    visualKey: 'normal_brother_juki',
    isNewUpdated: true,
    imageUrl: normalBrotherJukiImg,
    imageCaptionBn: 'বাটারফ্লাই (Butterfly JA/JH/GN) ও জ্যাক-জুকি-ব্রাদার ক্লাসিক সিরিজের ধাপে ধাপে ফটো টাইমিং',
    imageCaptionEn: 'Butterfly (JA/JH/GN) & Classic Lockstitch / Zigzag / Overlock Series Step-by-Step Timing',
    galleryPhotos: [
      {
        url: normalBrotherJukiImg,
        labelBn: 'ধাপ ১: নিডেল বার হাইট ও শাটল/হুক মার্কিং (Butterfly JA/JH)',
        labelEn: 'Step 1: Butterfly Needle Bar Height & Mark',
        stepRuleBn: 'বাটারফ্লাই লকস্টিচে DB×1 / HA×1 নিডেল BDC থেকে ২.২–২.৪ মিমি রাইজে আনলে নিডেল বারের ২য় মার্ক বুশিংয়ে মিলবে — স্ক্রু লক করুন।',
        stepRuleEn: 'At 2.2–2.4mm rise from BDC, align the Butterfly needle bar mark flush with bushing.',
      },
      {
        url: snlsHookImg,
        labelBn: 'ধাপ ২: হাফ-রোটারি শাটল / রোটারি হুক (০.০৫–০.১০mm)',
        labelEn: 'Step 2: Oscillating Shuttle / Hook (0.05–0.10mm)',
        stepRuleBn: 'হুইল ঘুরিয়ে শাটল বা রোটারি হুকের পয়েন্ট নিডেল আইয়ের ঠিক ১.০–১.৫ মিমি উপরে ও স্কার্ফ থেকে ০.০৫–০.১০ মিমি গ্যাপে এনে লক করুন।',
        stepRuleEn: 'Set shuttle/hook point 1.0–1.5mm above needle eye with 0.05–0.10mm scarf gap.',
      },
      {
        url: zigzagLzImg,
        labelBn: 'ধাপ ৩: বাটারফ্লাই জিগজ্যাগ (JH/20U) বাম-ডান থ্রো',
        labelEn: 'Step 3: Butterfly Zigzag Left/Right Throw',
        stepRuleBn: 'বাটারফ্লাই জিগজ্যাগ মডেলে ডায়াল সর্বোচ্চ চওড়ায় (5–6mm) রেখে বাম ও ডান উভয় সুইংয়ে সমান ০.০৮ মিমি গ্যাপ নিশ্চিত করুন।',
        stepRuleEn: 'At max zigzag width, confirm equal ~0.08mm hook clearance on both L/R swings.',
      },
      {
        url: feedDogPlateImg,
        labelBn: 'ধাপ ৪: ফিড ডগ (০.৮mm), বাটারফ্লাই GN ওভারলক ও ববিন',
        labelEn: 'Step 4: Feed Dog (0.8mm), Butterfly GN & Bobbin',
        stepRuleBn: 'ফিড ডগ থ্রোট প্লেটের উপরে ০.৮ মিমি সেট করুন; Butterfly GN1-1D ওভারলক হলে লোয়ার লুপার সুইং ৩.২ মিমি ও ববিন স্প্রিং ২০ গ্রাম রাখুন।',
        stepRuleEn: 'Keep feed dog at 0.8mm; for Butterfly GN overlock set 3.2mm lower looper swing.',
      },
    ],
    machineBn: 'বাটারফ্লাই সিরিজ (Butterfly JA/JH/GN) ও স্যাম্পল-টেইলর লকস্টিচ',
    machineEn: 'Butterfly Series (JA2-2 / JH8530 / GN1-1D) & Classic Tailor Lockstitch',
    models: 'Butterfly JA2-2 / JH8530A (Zigzag) / GN1-1D (Overlock) / LS-8700 | Brother / Jack / Juki স্ট্যান্ডার্ড',
    needleSystem: 'HA×1 (হোম/স্যাম্পল বাটারফ্লাই) / DB×1 (ইন্ডাস্ট্রিয়াল) / DC×1 (GN ওভারলক)',
    needleBarHeight: 'নিডেল সর্বনিম্ন (BDC) থেকে ২.২ – ২.৪ মিমি রাইজ (বাটারফ্লাই শাটল বডি বা ইন্ডাস্ট্রিয়াল হুক অনুযায়ী নিডেল আই শাটল টিপের ১.২ মিমি নিচে থাকবে)',
    hookOrLooperTiming: 'অসিলেটিং শাটল বা রোটারি হুক: নিডেল ২.২ মিমি ওঠার সময় শাটল/হুক টিপ নিডেল আইয়ের ১.০–১.৫ মিমি উপরে এবং জিগজ্যাগ হলে ডান ও বাম দুই পাশেই সমান লুপ ধরবে',
    clearanceMm: 'শাটল/হুক টিপ ↔ নিডেল স্কার্ফ: 0.05 – 0.10 mm | শাটল রেস ও ড্রাইভার স্প্রিং গ্যাপ: 0.3 – 0.4 mm',
    needleGuardSpec: 'থ্রোট প্লেটের ছিদ্রের একদম মাঝ বরাবর নিডেল নামতে হবে; জিগজ্যাগ মোডে দুই কিনারা থেকে কমপক্ষে ০.৪ মিমি ফাঁক রাখুন',
    feedDogTiming: 'থ্রোট প্লেটের উপরে ফিড ডগ ০.৮ – ০.৯ মিমি (হালকা সুতি/স্যাম্পলে ০.৭৫ মিমি); নিচের ক্যাম দিয়ে নিডেল ঢোকার আগে দাঁত সমান্তরাল রাখুন',
    tensionAndKnifeSpec: 'শাটল ববিন কেস স্প্রিংয়ে স্ক্রু ঘুরিয়ে ১৮–২২ গ্রাম টেনশন রাখুন (সুতা ধরে ঝুলালে ধীরে নামবে); আপার টেনশন ডিস্ক ৩–৪ নম্বরে ব্যালেন্স করুন',
    commonMistakesBn: 'বাটারফ্লাই (Butterfly) শাটলে ববিন উল্টো দিকে ঘোরালে বা শাটল রেসের ভেতর সুতার টুকরো জমলে নিচের সেলাইয়ে জটলা (Bird Nest) ও স্কিপ স্টিচ হয়।',
    commonMistakesEn: 'Reversed bobbin rotation or trapped lint in the Butterfly shuttle race creates bird nests and skipped stitches.',
    mechanicChecklistBn: [
      'ধাপ ১ (নিডেল ও ফ্ল্যাট সাইড): বাটারফ্লাই HA×1 নিডেলের চ্যাপ্টা দিক ঠিক পেছনে বা ডানদিকে (মডেল অনুযায়ী) ও DB×1 হলে স্কার্ফ হুক বরাবর বসান',
      'ধাপ ২ (২.২mm রাইজ ও শাটল টিপ): শাটল ড্রাইভার ও টিপ ২.২–২.৪ মিমি রাইজে ০.০৫–০.১০ মিমি গ্যাপে মিলান',
      'ধাপ ৩ (জিগজ্যাগ ও ফিড): জিগজ্যাগ হলে বাম-ডান থ্রো চেক করে ফিড ডগ ০.৮ মিমি উচ্চতা নিশ্চিত করুন',
      'ধাপ ৪ (শাটল রেস ও অয়েল): শাটল রেস ব্রাশ দিয়ে পরিষ্কার করে ১–২ ফোঁটা হোয়াইট মেশিন অয়েল দিয়ে টেস্ট সেলাই দিন'
    ]
  }
];

export const SPARE_PARTS_CATALOG: SparePartItem[] = [
  // SNLS Parts
  {
    id: 'snls-hook',
    machineType: 'SNLS (প্লেইন)',
    imageUrl: snlsHookImg,
    imageLabelBn: 'হুক অ্যাসেম্বলি',
    partNameBn: 'রোটারি হুক (Rotary Hook - স্ট্যান্ডার্ড ও অটো ট্রিমার)',
    partNameEn: 'Rotary Hook Assembly',
    oemPartNo: 'B1830-127-0A0 (Std) / 110-92209 / 400-21775 (UTT)',
    topBrands: 'Hirose Japan / Koban Japan / Juki Genuine / Cerliani Italy',
    materialOrSpec: 'Hardened Tool Steel (High RPM up to 5,000 SPM)',
    functionBn: 'নিডেল লুপ ধরে ববিনের সুতার সাথে লক করে প্লেইন স্টিচ তৈরি করে।',
    replaceIntervalBn: 'হুক টিপ ভোঁতা হলে বা স্ক্র্যাচ পড়লে (সাধারণত ১২–১৮ মাস)'
  },
  {
    id: 'snls-bobbin-case',
    machineType: 'SNLS (প্লেইন)',
    imageUrl: feedDogPlateImg,
    imageLabelBn: 'ববিন ও ববিন কেস',
    partNameBn: 'ববিন কেস ও ববিন (Bobbin Case & Anti-Spin Spring)',
    partNameEn: 'Bobbin Case & Aluminum/Steel Bobbin',
    oemPartNo: 'B1837-012-0A0 (Std) / 110-38756 (With Anti-Spin)',
    topBrands: 'Towa Japan / Juki Genuine / Strong H',
    materialOrSpec: 'Nickel-plated spring steel + Anti-backlash brake spring',
    functionBn: 'ববিন ধরে রাখে এবং নিচের সুতার সঠিক টেনশন নিয়ন্ত্রণ করে।',
    replaceIntervalBn: 'স্প্রিং ঢিলা হলে বা সুতার খাঁজ তৈরি হলে (৬–৯ মাস)'
  },
  {
    id: 'snls-plate-dog',
    machineType: 'SNLS (প্লেইন)',
    imageUrl: feedDogPlateImg,
    imageLabelBn: 'থ্রোট প্লেট ও ফিড ডগ',
    partNameBn: 'নিডেল প্লেট (থ্রোট প্লেট) ও ফিড ডগ (দাঁত)',
    partNameEn: 'Throat Plate & Feed Dog (Fine / Standard / Heavy)',
    oemPartNo: 'Plate: B1109-012-I0B (E10/E14) | Feed: B1613-012-I00',
    topBrands: 'Strong H / Golden Eagle / Juki Genuine / Suisei',
    materialOrSpec: '1.0mm hole (Chiffon), 1.6mm (Standard), 2.4mm (Denim)',
    functionBn: 'কাপড় সামনে এগিয়ে নেয় এবং নিডেল নামার সময় কাপড়কে ফ্ল্যাট সাপোর্ট দেয়।',
    replaceIntervalBn: 'নিডেলের আঘাতে ছিদ্র কাটা বা ফিড দাঁত ক্ষয় হলে'
  },
  {
    id: 'snls-knife',
    machineType: 'SNLS (প্লেইন)',
    imageUrl: snlsHookImg,
    imageLabelBn: 'অটো ট্রিমার নাইফ',
    partNameBn: 'অটো সুতা কাটার নাইফ (Fixed & Moving Knife)',
    partNameEn: 'Underbed Thread Trimmer Knife Set',
    oemPartNo: 'Moving: 110-40059 / D2406-555-D0H | Fixed: 110-40208',
    topBrands: 'Juki Genuine / Strong H / Brother Genuine',
    materialOrSpec: 'Carbide / High-Carbon Tool Steel',
    functionBn: 'সেলাই শেষে পাদানি পিছনে চাপ দিলে নিডেল ও ববিনের সুতা কেটে দেয়।',
    replaceIntervalBn: 'সুতা ঠিকমতো না কাটলে বা আঁশ রেখে কাটলে (৪–৬ মাস)'
  },

  // Overlock Parts
  {
    id: 'ol-loopers',
    machineType: 'Overlock (ওভারলক)',
    imageUrl: overlockLooperImg,
    imageLabelBn: 'ওভারলক লুপার পেয়ার',
    partNameBn: 'আপার লুপার ও লোয়ার লুপার (Upper & Lower Looper)',
    partNameEn: 'Upper & Lower Looper Pair',
    oemPartNo: 'Upper: 119-99304 / 277015 | Lower: 121-72004 / 277010',
    topBrands: 'Juki Genuine / Pegasus Genuine / Strong H / Organ',
    materialOrSpec: 'Precision Ground Forged Steel',
    functionBn: 'নিডেলের নিচে ও উপরে সুতার লুপ গিঁট দিয়ে ৪/৫-থ্রেড ওভারলক চেইন তৈরি করে।',
    replaceIntervalBn: 'লুপারের মাথা ভোঁতা বা বাঁকা হলে সাথে সাথে পরিবর্তন'
  },
  {
    id: 'ol-knives',
    machineType: 'Overlock (ওভারলক)',
    imageUrl: overlockLooperImg,
    imageLabelBn: 'কার্বাইড কাটিং নাইফ',
    partNameBn: 'ওভারলক আপার নাইফ ও লোয়ার নাইফ (Carbide Blade)',
    partNameEn: 'Overlock Upper & Lower Knife Set',
    oemPartNo: 'Upper: 118-45609 (201121A) | Lower: 118-46003 (202295)',
    topBrands: 'Strong H Carbide / Yaming / Juki Genuine / Pegasus',
    materialOrSpec: 'Tungsten Carbide Tipped (TC) Lower Knife + HSS Upper',
    functionBn: 'সেলাইয়ের সময় কাপড়ের বাড়তি অংশ সমানভাবে কেটে এজ ক্লিন করে।',
    replaceIntervalBn: '২–৩ মাস (কাপড় কাঁচায় দাগ বা আঁশ উঠলে দ্রুত)'
  },
  {
    id: 'ol-plate-guard',
    machineType: 'Overlock (ওভারলক)',
    imageUrl: overlockLooperImg,
    imageLabelBn: 'নিডেল প্লেট ও গার্ড',
    partNameBn: 'ওভারলক নিডেল প্লেট, নিডেল ক্ল্যাম্প ও গার্ড সেট',
    partNameEn: 'Needle Plate, Needle Clamp & Front/Rear Guard',
    oemPartNo: 'Plate: R4305-J6D-E00 (E22) | Clamp: 118-88203 | Guard: 118-99002',
    topBrands: 'Juki Genuine / Pegasus / Strong H',
    materialOrSpec: 'Hardened Polished Steel (Stitch Tongue 3mm/4mm/5mm)',
    functionBn: 'সেলাইয়ের চওড়া (Bight Width) ঠিক রাখে এবং নিডেল ডিফ্লেকশন আটকায়।',
    replaceIntervalBn: 'নিডেল প্লেটের জিহ্বা (Stitch Tongue) ভেঙে গেলে'
  },

  // Flatlock Parts
  {
    id: 'fl-looper-spreader',
    machineType: 'Flatlock (ফ্ল্যাটলক)',
    imageUrl: flatlockFoaImg,
    imageLabelBn: 'লুপার ও স্প্রেডার',
    partNameBn: 'ফ্ল্যাটলক লুপার, স্প্রেডার ও নিডেল ক্ল্যাম্প (Gauge Set)',
    partNameEn: 'Flatlock Looper, Top Cover Spreader & Gauge Set',
    oemPartNo: 'Looper: 135-17107 / 257025 | Spreader: 135-23204',
    topBrands: 'Juki MF Genuine / Pegasus W500 / Yamato / Strong H',
    materialOrSpec: '3-Needle Gauge (5.6mm / 6.4mm) High Precision Steel',
    functionBn: 'টি-শার্ট হ্যাম ও নেক কাভারে টপ ও বটম ফ্ল্যাটলক সেলাই তৈরি করে।',
    replaceIntervalBn: 'লুপার খাঁজ পড়লে বা স্প্রেডার বেঁকে গেলে'
  },
  {
    id: 'fl-feed-plate',
    machineType: 'Flatlock (ফ্ল্যাটলক)',
    imageUrl: flatlockFoaImg,
    imageLabelBn: 'ফ্ল্যাটলক ফিড ও প্লেট',
    partNameBn: 'ফ্ল্যাটলক থ্রোট প্লেট, ডিফারেন্সিয়াল ফিড ডগ ও হেমার গাইড',
    partNameEn: 'Coverstitch Needle Plate, Diff Feed Dog & Hem Folder',
    oemPartNo: 'Plate: 135-06159 | Main Feed: 135-09104 | Diff Feed: 135-09302',
    topBrands: 'Suisei / Pegasus Genuine / Golden Eagle',
    materialOrSpec: 'Nickel Hardened Steel + Adjustable Hemming Guide',
    functionBn: 'টান ছাড়াই সমান হ্যাম ও নিখুঁত ফিড নিশ্চিত করে।',
    replaceIntervalBn: 'দাঁত ক্ষয় হলে বা ফোল্ডার গাইড নষ্ট হলে'
  },

  // FOA & Chainstitch
  {
    id: 'foa-parts',
    machineType: 'FOA / Chainstitch',
    imageUrl: flatlockFoaImg,
    imageLabelBn: 'FOA ফোল্ডার ও পুলার',
    partNameBn: 'ল্যাপ সিম ফোল্ডার, ৩-নিডেল লুপার ও ট্র্যাক্টর পুলার রোলার',
    partNameEn: 'FOA Lap Seam Folder, 3-Needle Loopers & Puller Roller',
    oemPartNo: 'Looper: 210-18508 | Folder: MS-1261-1/4" | Roller: 210-43001',
    topBrands: 'Juki Genuine / Union Special / Daya Folder',
    materialOrSpec: 'Polyurethane Traction Roller + Heavy Gauge Looper',
    functionBn: 'জিন্সের ইনসিম ও ইয়োক ফোল্ড করে এক সাথে চেইনস্টিচ দিয়ে টেনে বের করে।',
    replaceIntervalBn: 'পুলার রোলার মসৃণ হয়ে স্লিপ করলে (৬ মাস)'
  },

  // Bartack & Button
  {
    id: 'bt-parts',
    machineType: 'Bartack / Button',
    imageUrl: bartackHoleImg,
    imageLabelBn: 'শাটল ও চিজেল নাইফ',
    partNameBn: 'শাটল হুক, ববিন কেস, ওয়াইপার ও চিজেল নাইফ (Buttonhole)',
    partNameEn: 'Shuttle Hook, Wiper & Buttonhole Chisel Knife',
    oemPartNo: 'Shuttle: B1817-280-0A0 | Chisel Knife: B2702-076-000 (1/2" - 1")',
    topBrands: 'Juki Genuine / Koban / Hirose / Brother',
    materialOrSpec: 'Oscillating Heavy Shuttle & Tempered Steel Chisel',
    functionBn: 'বেল্ট লুপ বারট্যাক, পকেট কর্নার ও বাটনহোলের ছিদ্র নিখুঁতভাবে কাটে ও সেলাই দেয়।',
    replaceIntervalBn: 'চিজেল ব্লক ও ছুরি ২–৪ সপ্তাহ পরপর শার্প/পরিবর্তন'
  },

  // Motor, Belt & Attachments
  {
    id: 'motor-belt-parts',
    machineType: 'Motor & Folder',
    imageUrl: servoMotorBinderImg,
    imageLabelBn: 'সার্ভো মোটর ও বায়াস বাইন্ডার',
    partNameBn: 'ডাইরেক্ট ড্রাইভ সার্ভো মোটর, টাইমিং বেল্ট, ফোল্ডার ও বায়াস বাইন্ডার',
    partNameEn: 'Direct-Drive Servo Motor, Timing Belt, Bias Binder & Thread Stand',
    oemPartNo: 'Timing Belt: B1309-012 / 118-06007 | Binder: A10 / Daya 28x8mm',
    topBrands: 'Ho Hsing / Qixing / Mitsubishi / Daya Binder / Suisei',
    materialOrSpec: '550W Energy Saving Servo + Kevlar Core Timing Belt + SS 304 Folder',
    functionBn: 'মেশিনের গতি (RPM) নিয়ন্ত্রণ, নিডেল পজিশনিং ও গলা/স্লিভ বাইন্ডিং পাইপিং করে।',
    replaceIntervalBn: 'টাইমিং বেল্ট ঢিলা বা দাঁত ক্ষয় হলে (১৮–২৪ মাস)'
  },

  // Digital Electronic SNLS & 2-Needle / Zigzag / Kansai / Pattern Parts
  {
    id: 'digital-stepper-kit',
    machineType: 'SNLS (প্লেইন)',
    imageUrl: digitalDdlImg,
    imageLabelBn: 'ডিজিটাল স্টেপ ফিড',
    partNameBn: 'ইলেকট্রনিক ফিড স্টেপিং মোটর, শর্ট-টেইল নাইফ ও অ্যাক্টিভ টেনশন',
    partNameEn: 'DDL-9000C Step-Motor Feed Cam, Short-Tail Knife & Active Tension',
    oemPartNo: 'Moving Knife: 401-94312 | Stepper Assy: 401-92108 | Tension: 401-95400',
    topBrands: 'Juki Genuine (9000C) / Brother Nexio / Jack A5E Genuine',
    materialOrSpec: 'Brushless Dual Step-Motor + DLC Hard-Coated Dry Rotary Hook',
    functionBn: 'বাটন টিপেই সেলাইয়ের দৈর্ঘ্য, ফিড টাইপ ও টেনশন বদলায় এবং মাত্র ৩ মিমি টেইল কাটে।',
    replaceIntervalBn: 'শর্ট-টেইল নাইফ ৫–৬ মাস পর ও DLC হুক ১৮–২৪ মাস পর'
  },
  {
    id: 'twin-needle-hook-gauge',
    machineType: '2-Needle & Zigzag',
    imageUrl: twinNeedleImg,
    imageLabelBn: '২-নিডেল হুক ও গেজ',
    partNameBn: '২-নিডেল ভার্টিক্যাল হুক, ববিন ও ১/৪" গেজ সেট (LH-3528A)',
    partNameEn: 'Twin-Needle Vertical Rotary Hook Pair & Split-Bar Gauge Set',
    oemPartNo: 'Left Hook: 226-16002 / Right: 226-16101 | 1/4" Gauge Set: B1418-226-1/4',
    topBrands: 'Hirose Japan / Koban Japan / Juki Genuine / Strong H',
    materialOrSpec: 'Matched Left/Right High-Speed Hooks + Interchangeable Gauge Kit',
    functionBn: 'জিন্সের পকেট ফ্ল্যাপ, প্লাকেট ও কার্গো পকেটে সমান ২ লাইনের কর্নার স্টিচ তৈরি করে।',
    replaceIntervalBn: 'দুই হুক সবসময় জোড়ায় (Pair) চেক ও পাল্টানো ভালো'
  },
  {
    id: 'zigzag-hook-plate',
    machineType: '2-Needle & Zigzag',
    imageUrl: zigzagLzImg,
    imageLabelBn: 'জিগজ্যাগ হুক ও প্লেট',
    partNameBn: 'জিগজ্যাগ রোটারি হুক, প্রশস্ত থ্রোট প্লেট (8mm/10mm) ও ববিন কেস',
    partNameEn: 'Zigzag Rotary Hook Assembly & Wide Oval Needle Plate',
    oemPartNo: 'Hook: 225-44505 (LZ-2280) | Throat Plate: 225-06401 (8mm Slot)',
    topBrands: 'Hirose / Towa Japan / Juki Genuine',
    materialOrSpec: 'Wide-Throw Precision Hook Tip + Hard Chrome 8mm/10mm Plate',
    functionBn: 'বাম-ডান প্রশস্ত জিগজ্যাগ, ৩-স্টেপ স্টিচ ও স্পোর্টস/লঞ্জেরি ইলাস্টিক জয়েন্ট করে।',
    replaceIntervalBn: 'থ্রোট প্লেটের ছিদ্রে নিডেলের আঁচড় পড়লে সাথে সাথে পাল্টান'
  },
  {
    id: 'kansai-looper-puller',
    machineType: 'Kansai & Pattern',
    imageUrl: kansaiWaistImg,
    imageLabelBn: 'কানসাই লুপার ও পুলার',
    partNameBn: 'কানসাই মাল্টি-নিডেল লুপার সেট (৪/১২ নিডেল), নিডেল হোল্ডার ও পুলার রোলার',
    partNameEn: 'Kansai DFB 4/12-Needle Looper Set, Needle Holder & Grooved Puller',
    oemPartNo: 'Looper: 12-104 (DFB) | Puller Roller: 14-812 | Plate: 14-205 (1/4"x4)',
    topBrands: 'Kansai Genuine Morimoto / Strong H / Yamato',
    materialOrSpec: 'Serrated Steel / Polyurethane Rear Roller + Precision Chain Loopers',
    functionBn: 'ট্রাউজার/শর্টসের ওয়েস্টব্যান্ড ইলাস্টিক একসাথে ৪ থেকে ১২ লাইনে চেইনস্টিচ ও স্মকিং করে।',
    replaceIntervalBn: 'যে কোনো এক লুপারের মাথা ভোঁতা হলে বা পুলার স্লিপ করলে'
  },
  {
    id: 'pattern-ams-cassette',
    machineType: 'Kansai & Pattern',
    imageUrl: patternAmsImg,
    imageLabelBn: 'প্যাটার্ন ক্যাসেট ও হুক',
    partNameBn: 'অ্যাক্রিলিক X-Y প্যাটার্ন ক্যাসেট জিগ, বড় ২x হুক ও ইন্টারমিডিয়েট ফুট (AMS)',
    partNameEn: 'AMS Pattern Cassette Clamp Jig, 2x Shuttle Hook & Intermediate Foot',
    oemPartNo: 'Shuttle Hook: B1818-210-D00 | Inter. Foot: B1524-210-000 | Belt: 400-35210',
    topBrands: 'Juki AMS Genuine / Hirose / Custom CNC Acrylic Jig Makers',
    materialOrSpec: '8mm Clear CNC Acrylic Clamp Plate + High-Capacity 2x Hook + Kevlar X-Y Belt',
    functionBn: 'অপারেটরের দক্ষতা ছাড়াই ডেনিম ব্যাক-পকেট, ভেলক্রো, লেবেল ও লোগো প্যাটার্ন হুবহু এক মাপে সেলাই করে।',
    replaceIntervalBn: 'ইন্টারমিডিয়েট ফুট ঘষা খেলে ও X-Y বেল্ট ঢিলা হলে'
  },

  // Brother / Pegasus / Cylinder-Bed / Flatbed / Picot Specific OEM Parts
  {
    id: 'brother-normal-hook-parts',
    machineType: 'SNLS (প্লেইন)',
    imageUrl: normalBrotherJukiImg,
    imageLabelBn: 'ব্রাদার হুক ও প্লেট',
    partNameBn: 'ব্রাদার DB2/S-7100 রোটারি হুক, রিটেইনার ও নিডেল প্লেট সেট',
    partNameEn: 'Brother DB2 / S-7100 Rotary Hook, Retainer & Needle Plate',
    oemPartNo: 'Hook: S07625-001 (150998) | Plate: 112708-001 | Retainer: 111857-001',
    topBrands: 'Brother Genuine / Hirose Japan / Towa Bobbin Case',
    materialOrSpec: 'Hardened Precision Japanese Steel (Single/Double Blade)',
    functionBn: 'নরমাল ব্রাদার প্লেইন মেশিনে নিখুঁত লকস্টিচ ও স্ক্র্যাচমুক্ত সুতা পাসিং নিশ্চিত করে।',
    replaceIntervalBn: 'রিটেইনারের মাথা ক্ষয়ে সুতা আটকালে বা হুক ভোঁতা হলে'
  },
  {
    id: 'pegasus-ex-looper-parts',
    machineType: 'Overlock (ওভারলক)',
    imageUrl: pegasusOverlockImg,
    imageLabelBn: 'পেগাসাস EX লুপার ও নাইফ',
    partNameBn: 'পেগাসাস EX/M700 আপার-লোয়ার লুপার, ফ্রন্ট গার্ড ও নাইফ (Pegasus)',
    partNameEn: 'Pegasus EX5214 / M700 Looper Pair, Guard & Blades',
    oemPartNo: 'Upper Looper: 204072 | Lower Looper: 204065 | Upper Blade: 201121A',
    topBrands: 'Pegasus Genuine Japan / Strong H / Organ',
    materialOrSpec: 'Forged Alloy Looper + Carbide Lower Blade (202295)',
    functionBn: 'পেগাসাস ও ব্রাদার ওভারলকের ৩.০–৩.২ মিমি সূক্ষ্ম লুপ ও এজ কাটিং ঠিক রাখে।',
    replaceIntervalBn: 'নাইফ ভোঁতা হলে ২ মাসে ও লুপার স্ক্র্যাচ পড়লে সাথে সাথে'
  },
  {
    id: 'cylinder-flatbed-kit',
    machineType: 'Flatlock (ফ্ল্যাটলক)',
    imageUrl: cylinderBedImg,
    imageLabelBn: 'সিলিন্ডার ও ফ্ল্যাটবেড সেট',
    partNameBn: 'পেগাসাস W562 সিলিন্ডার বেড ও WT562 ফ্ল্যাটবেড লুপার/ফোল্ডার সেট',
    partNameEn: 'Pegasus W562 Cylinder & WT562 Flatbed Looper/Spreader/Folder',
    oemPartNo: 'W500 Looper: 257025 | Spreader: 257407 | WT Plate: 257116 (5.6mm)',
    topBrands: 'Pegasus Genuine / Juki MF / Daya Folder',
    materialOrSpec: 'Interchangeable 5.6mm/6.4mm Cylinder Arm & Flat Neck Folder Kit',
    functionBn: 'সিলিন্ডার বেডে স্লিভ-বটম হ্যাম এবং ফ্ল্যাটবেডে কলার/নেক বাইন্ডিং টেপ সেলাই করে।',
    replaceIntervalBn: 'নিডেল-প্লেট স্টাড ক্ষয়ে গেলে বা লুপার খাঁজ পড়লে'
  },
  {
    id: 'picot-blind-parts',
    machineType: '2-Needle & Zigzag',
    imageUrl: picotBlindImg,
    imageLabelBn: 'পিকো ও ব্লাইন্ড লুপার',
    partNameBn: 'পিকো ক্রোশে লুপার ও ব্লাইন্ড-স্টিচ বাঁকা নিডেল-প্লাঞ্জার (LW×6T)',
    partNameEn: 'Picot Shell Crochet Looper & Blindstitch Curved Needle / Plunger',
    oemPartNo: 'Blind Looper: 150612 (CM2) | Curved Needle: LW×6T #11 | Merrow Shell Cam: MG-3U',
    topBrands: 'Merrow USA / Pegasus Genuine / Organ LW×6T',
    materialOrSpec: 'Curved Spring-Steel Looper + Precision Ridge Plunger Dial',
    functionBn: 'প্যান্ট/স্কার্টের অদৃশ্য হ্যাম ও ডেকোরেটিভ শেল-পিকো এজিং তৈরি করে।',
    replaceIntervalBn: 'বাঁকা নিডেল সামান্য ঘষা খেলে বা প্লাঞ্জার পিন লুজ হলে'
  },
  // ২০১০–২০১৫ সালের মেশিনের জনপ্রিয় স্পেয়ার পার্টস
  {
    id: '2010-15-ddl8700-7-box-kit',
    machineType: 'SNLS (প্লেইন)',
    imageUrl: ddl87007Img,
    imageLabelBn: 'DDL-8700-7 কন্ট্রোল ও UTT কিট',
    partNameBn: 'Juki DDL-8700-7 (SC-920 / CP-18) এনকোডার, সোলেনয়েড ও UTT নাইফ কিট',
    partNameEn: 'Juki DDL-8700-7 SC-920 / CP-18 Encoder, Trimmer Cam & Wiper Kit',
    oemPartNo: 'Rotary Hook: 110-92209 | Moving Knife: 110-40059 | Fixed: 110-40208 | CP-18 Cable: M9005',
    topBrands: 'Juki Genuine / Hirose Hook / Strong H / Mitsubishi / Ho Hsing',
    materialOrSpec: '4-Pin Optical Encoder + High-Carbon Carbide UTT Blade Set',
    functionBn: '২০১০–১৫ সালের সবচেয়ে বেশি ব্যবহৃত DDL-8700-7 মেশিনের অটো কাটিং, ব্যাক-স্টিচ ও মোটর সিনক্রোনাইজেশন সচল রাখে।',
    replaceIntervalBn: 'সুতা কাটা মিস করলে বা CP-18/SC-920 বক্সে এরর দেখালে'
  },
  {
    id: '2010-15-siruba-747k-kit',
    machineType: 'Overlock (ওভারলক)',
    imageUrl: siruba747kImg,
    imageLabelBn: 'Siruba 747K ও MO-6714S সেট',
    partNameBn: 'Siruba 747K / MO-6714S আপার-লোয়ার লুপার, অয়েল ফিল্টার ও সিলিকন কাপ',
    partNameEn: 'Siruba 747K / Juki MO-6714S Looper Set, Oil Filter & Silicon Oil Cup',
    oemPartNo: 'Siruba Lower Looper: LP26 / KL25 | Upper: LP27 | MO-6714S: 119-99306 | Oil Filter: 747K-OF',
    topBrands: 'Siruba Genuine (Kaulin Taiwan) / Juki Genuine / Strong H',
    materialOrSpec: 'Hardened Steel Loopers + High-Flow Mesh Oil Filter & Polycarbonate Silicon Cup',
    functionBn: '২০১০–১৫ সিরুবা ৭৪৭কে ও জুকি ৬৭১৪এস ওভারলকে নিখুঁত চেইন লুপ ও হাই-স্পিড অয়েল সার্কুলেশন নিশ্চিত করে।',
    replaceIntervalBn: 'অয়েল ফিল্টার প্রতি ৬ মাসে এবং লুপার স্ক্র্যাচ পড়লে সাথে সাথে'
  },
  {
    id: '2010-15-siruba-f007j-kit',
    machineType: 'Flatlock (ফ্ল্যাটলক)',
    imageUrl: sirubaF007jImg,
    imageLabelBn: 'Siruba F007J ও VC2700 কিট',
    partNameBn: 'Siruba F007J / Yamato VC2700 লুপার, টপ স্প্রেডার ও নিডেল গার্ড কিট',
    partNameEn: 'Siruba F007J / Yamato VC2700 Flatlock Looper, Top Spreader & Guard',
    oemPartNo: 'Siruba F007J Looper: KF41 | Top Spreader: KF52 | VC2700 Looper: 2109003',
    topBrands: 'Siruba Genuine / Yamato Genuine Japan / Strong H / Organ UY128GAS',
    materialOrSpec: 'Precision Forged Interlock Looper + Chrome Top-Cover Spreader',
    functionBn: 'টি-শার্ট, পোলো ও আন্ডারগার্মেন্টসের ফ্ল্যাটলক বটম হ্যাম ও কাভারস্টিচে স্কিপ-ফ্রি সেলাই দেয়।',
    replaceIntervalBn: 'স্প্রেডার ডগা বেঁকে গেলে বা লুপারের খাঁজ ক্ষয় হলে'
  },
  {
    id: '2010-15-jack-f4-he800b-kit',
    machineType: 'Bartack / Button',
    imageUrl: he800bMb1377Img,
    imageLabelBn: 'Jack F4 বোর্ড ও HE-800B/MB-1377 সেট',
    partNameBn: 'Brother HE-800B হুক-নাইফ, Juki MB-1377 লুপার ও Jack JK-F4 প্যানেল পার্টস',
    partNameEn: 'Brother HE-800B Shuttle/Knife, Juki MB-1377 Button Looper & Jack JK-F4 PCB Parts',
    oemPartNo: 'HE-800B Hook: S52408-001 | Hole Knife: 159942 | MB-1377 Looper: B2108-373-000 | Jack F4 Sensor',
    topBrands: 'Brother Genuine / Juki Genuine / Jack Original Parts / Strong H',
    materialOrSpec: 'Hardened Buttonhole Shuttle + Carbide Knife + High-Speed Servo Optical Sensor',
    functionBn: '২০১০–১৫ গার্মেন্টসের শার্ট বাটনহোল, বাটন অ্যাটাচ ও জ্যাক/জোজি ডাইরেক্ট-ড্রাইভ প্লেইন মেশিন সচল রাখে।',
    replaceIntervalBn: 'বাটনহোল নাইফ ভোঁতা হলে ও বাটন অ্যাটাচ লুপার স্ক্র্যাচ পড়লে'
  }
];

export const PARTS_PARTY_DIRECTORY: PartsPartyCategory[] = [
  {
    id: 'oem-machinery',
    imageUrl: overlockLooperImg,
    partyTypeBn: 'অরিজিনাল মেশিন ও জেনুইন পার্টস ডিলার (OEM Dealer)',
    partyTypeEn: 'Authorized OEM Sewing Machine & Genuine Parts Dealers',
    famousGlobalBrands: ['Juki (Tokyo/Bangladesh)', 'Pegasus Japan', 'Brother Industrial', 'Yamato Sewing', 'Kansai Special', 'Jack / Zoje / Siruba'],
    bdMarketHubsBn: 'গুলশান / বনানী / উত্তরা কর্পোরেট অফিস, নওয়াবপুর রোড (ঢাকা), আগ্রাবাদ (চট্টগ্রাম)',
    itemsSuppliedBn: 'কমপ্লিট সেলাই মেশিন, কন্ট্রোল বক্স, সার্ভো মোটর, অরিজিনাল লুপার, নিডেল বার ও গিয়ার সেট',
    qualityVerifyTipBn: 'প্যাকেটের উপর থাকা হলোগ্রাম স্টিকার ও ১২ ডিজিটের পার্ট কোড (যেমন 118-45609) যাচাই করে নিন।'
  },
  {
    id: 'hook-looper-knife',
    imageUrl: snlsHookImg,
    partyTypeBn: 'হুক, লুপার, নাইফ ও প্রিসিশন পার্টস পার্টি',
    partyTypeEn: 'Precision Hooks, Loopers, Plates & Carbide Knife Suppliers',
    famousGlobalBrands: ['Hirose Hook (Japan)', 'Koban Hook (Japan)', 'Strong H (Taiwan)', 'Golden Eagle', 'Suisei Presser Feet', 'Cerliani (Italy)'],
    bdMarketHubsBn: 'ইংলিশ রোড / নওয়াবপুর মেশিনারি মার্কেট, মিরপুর-১০ ও ১১ (পল্লবী), গাজীপুর চৌরাস্তা',
    itemsSuppliedBn: 'রোটারি হুক, ববিন কেস (Towa), ওভারলক/ফ্ল্যাটলক নাইফ, নিডেল প্লেট, ফিড ডগ, কম্পেন্সেটিং ফুট ও ফোল্ডার',
    qualityVerifyTipBn: 'হুক ও ববিন কেসে খোদাই করা "JAPAN" বা "HIROSE / TOWA" মার্কিং ও ম্যাগনেটিক স্মুথনেস দেখে নিন।'
  },
  {
    id: 'needle-oil-party',
    imageUrl: sparePartsFlatlayImg,
    partyTypeBn: 'ইন্টারন্যাশনাল নিডেল, অয়েল ও কনজ্যুমেবল পার্টস পার্টি',
    partyTypeEn: 'Industrial Needles, Sewing Oil & Consumables Suppliers',
    famousGlobalBrands: ['Groz-Beckert (Germany)', 'Organ Needles (Japan)', 'Schmetz (Germany)', 'Triumph / Dot', 'Juki Defrix Oil #1 / Lily White'],
    bdMarketHubsBn: 'নারায়ণগঞ্জ (চাষাঢ়া / ফতুল্লা নিট জোন), কোনাবাড়ি-কাশিমপুর (গাজীপুর), সাভার-আশুলিয়া',
    itemsSuppliedBn: 'DB×1, DC×27, UY 128 GAS, DP×5, SERV 7 নিডেল বক্স, সিলিকন অয়েল, হোয়াইট মেশিন অয়েল, চিমটা ও সুতা কাটার কাঁচি',
    qualityVerifyTipBn: 'গর্জ-বেকার্ট বা অর্গান নিডেলের বক্সে ব্যাচ কোড ও টিপ কোড (SES / SUK / R / SERV7) মিলিয়ে নিন; নকল নিডেল দ্রুত ভেঙে কাপড় ফাটায়।'
  },
  {
    id: 'folder-motor-elec',
    imageUrl: bartackHoleImg,
    partyTypeBn: 'ফোল্ডার, অ্যাটাচমেন্ট ও ইলেকট্রনিক্স/সার্ভো পার্টি',
    partyTypeEn: 'Folders, Binders, Timers & Electronic PCB / Servo Parties',
    famousGlobalBrands: ['Daya Folder (Taiwan)', 'Suisei Attachment', 'Ho Hsing Electronics', 'Qixing Servo', 'Mitsubishi Limiservo'],
    bdMarketHubsBn: 'মিরপুর-১০ মেশিন পার্টস গলি, ধোলাইখাল / নওয়াবপুর, টঙ্গী-বোর্ডবাজার মেইন রোড',
    itemsSuppliedBn: 'পাইপিং বাইন্ডার, কলার/ওয়েস্টব্যান্ড ফোল্ডার, পুলার রোলার, সার্ভো PCB বোর্ড, এনকোডার, সোলেনয়েড কয়েল ও টাইমিং বেল্ট',
    qualityVerifyTipBn: 'ফোল্ডার অর্ডার দেওয়ার সময় অবশ্যই কাপড়ের সোয়াচ (Swatch) ও তৈরি মাপ (Finished Width) পার্টিকে দিয়ে ট্রায়াল নিয়ে নেবেন।'
  }
];

export interface SavedLocalParty {
  id: string;
  partyName: string;
  contactPerson: string;
  phone: string;
  specialty: string;
  area: string;
}

export const INITIAL_LOCAL_PARTIES: SavedLocalParty[] = [
  {
    id: 'party-1',
    partyName: 'নওয়াবপুর জেনুইন সেলাই মেশিনারি অ্যান্ড পার্টস',
    contactPerson: 'সেলস ও মেকানিক ডেস্ক',
    phone: '',
    specialty: 'Juki/Pegasus হুক, লুপার, ববিন কেস, নিডেল প্লেট ও অটো নাইফ',
    area: 'নওয়াবপুর রোড, ঢাকা'
  },
  {
    id: 'party-2',
    partyName: 'মিরপুর গার্মেন্টস নিডেল ও ফোল্ডার হাউস',
    contactPerson: 'হোলসেল ও ফোল্ডার ডেস্ক',
    phone: '',
    specialty: 'Groz-Beckert/Organ নিডেল, Daya ফোল্ডার, বাইন্ডার ও সার্ভো পার্টস',
    area: 'মিরপুর-১০, ঢাকা'
  },
  {
    id: 'party-3',
    partyName: 'গাজীপুর-আশুলিয়া টেক্সটাইল স্পেয়ার সাপ্লাই',
    contactPerson: 'অর্ডার ও ডেলিভারি ডেস্ক',
    phone: '',
    specialty: 'ওভারলক-ফ্ল্যাটলক টাইমিং বেল্ট, পুলার রোলার, সিলিকন ও Defrix অয়েল',
    area: 'চৌরাস্তা / কোনাবাড়ি, গাজীপুর'
  }
];
