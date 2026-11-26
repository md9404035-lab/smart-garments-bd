import patternAmsImg from '../assets/images/timing_pattern_ams210_1795011973789.jpg';
import overlockLooperImg from '../assets/images/timing_overlock_loopers_1795011385583.jpg';

import presserFeetGuideImg from '../assets/images/presser_feet_guide_1795277202427.jpg';
import feedDogPlateImg from '../assets/images/feed_dog_throat_plate_1795277202325.jpg';
import cuttingFusingImg from '../assets/images/cutting_fusing_machines_1795277202768.jpg';
import finishingDetectorImg from '../assets/images/finishing_needle_detector_1795277202800.jpg';
import autoWeltSeamerImg from '../assets/images/auto_welt_pocket_seamer_1795277202460.jpg';
import footZipperInvisibleImg from '../assets/images/foot_zipper_invisible_1795277219173.jpg';
import footPipingGatheringImg from '../assets/images/foot_piping_gathering_1795277220496.jpg';
import footTeflonRollerImg from '../assets/images/foot_teflon_roller_1795277222747.jpg';
import buttonSnapPressImg from '../assets/images/machine_button_snap_press_1795277221071.jpg';

export interface FactoryMachineEntry {
  id: string;
  section: 'special' | 'cutting_fusing' | 'finish_other';
  sectionLabelBn: string;
  imageUrl: string;
  imageCaptionBn: string;
  nameBn: string;
  nameEn: string;
  models: string;
  stitchAndNeedle: string;
  whatItDoesBn: string;
  garmentsUsedBn: string;
}

export interface PresserFootAndFeedEntry {
  id: string;
  kind: 'foot' | 'feed_dog';
  imageUrl: string;
  imageCaptionBn: string;
  nameBn: string;
  nameEn: string;
  codeName: string;
  machineUsed: string;
  whatItDoesBn: string;
  howToUseTipBn: string;
}

export const ALL_GARMENT_MACHINES: FactoryMachineEntry[] = [
  // ১. স্পেশাল অটো ও স্ন্যাপ মেশিন (সেলাইয়ের ২৫টি মেশিন ও টাইমিং ট্যাব ৬-এ রয়েছে)
  {
    id: 'button_stitch_snap',
    section: 'special',
    sectionLabelBn: 'স্পেশাল ও অটো মেশিন',
    imageUrl: buttonSnapPressImg,
    imageCaptionBn: 'বাটন স্টিচ ও নিউম্যাটিক মেটাল স্ন্যাপ/রিভেট প্রেস মেশিন',
    nameBn: 'বাটন স্টিচ ও স্ন্যাপ-বাটন/রিভেট মেশিন',
    nameEn: 'Button Attach & Snap/Rivet Machine',
    models: 'Juki LK-1903B, YKK / Kane-M Pneumatic Press',
    stitchAndNeedle: 'লক/চেইন বা নিউম্যাটিক প্রেস',
    whatItDoesBn:
      '২-হোল বা ৪-হোল প্লাস্টিক বাটন (X বা = প্যাটার্নে) সেলাই করে লাগায় এবং হাই-প্রেসার প্রেস মেশিনে জিন্সের মেটাল শ্যাংক বাটন, রিভেট ও বেবি স্ন্যাপ বাটন বসায়।',
    garmentsUsedBn: 'মেন্স শার্ট, পোলো, জিন্স ওয়েস্ট বাটন, বেবি ও লেডিস রোমপার/জ্যাকেট।',
  },
  {
    id: 'auto_welt_pocket',
    section: 'special',
    sectionLabelBn: 'স্পেশাল ও অটো মেশিন',
    imageUrl: autoWeltSeamerImg,
    imageCaptionBn: 'অটো ওয়েল্ট পকেট ও পকেট সেটার মেশিন',
    nameBn: 'অটো ওয়েল্ট পকেট ও পকেট সেটার মেশিন',
    nameEn: 'Auto Welt & Pocket Setter Machine',
    models: 'Dürkopp Adler 745, Juki APW-895 / AP-874',
    stitchAndNeedle: '২ নিডেল লকস্টিচ · নিডেল DP×17',
    whatItDoesBn:
      'কম্পিউটার প্রোগ্রামে প্যান্টের পেছনের বোন-পকেট/ওয়েল্ট পকেট এবং জিন্স-শার্টের পকেট অটোমেটিক ভাঁজ করে একদম সমান কোণায় সেলাই করে ও মাঝখান থেকে কেটে দেয়।',
    garmentsUsedBn: 'চিনো ট্রাউজার ব্যাক পকেট, ব্লেজার পকেট ও জিন্স ব্যাক পকেট।',
  },
  {
    id: 'snap_pull_loop',
    section: 'special',
    sectionLabelBn: 'স্পেশাল ও অটো মেশিন',
    imageUrl: patternAmsImg,
    imageCaptionBn: 'অটো প্যাটার্ন ট্যাকার, বেল্ট লুপ ফোল্ডার ও শেল-পিকো মেশিন',
    nameBn: 'বেল্ট লুপ মেকার ও ফ্ল্যাট/ফ্লাওয়ার পিকো মেশিন',
    nameEn: 'Belt Loop Folder & Picot Edging Machine',
    models: 'Kansai B2000, Pegasus L52, Juki AMS-210',
    stitchAndNeedle: '২-নিডেল ফ্ল্যাটলক / শেল-স্টিচ',
    whatItDoesBn:
      'বেল্ট লুপ মেকার লম্বা ফিতা ভাঁজ করে সেলাই ও রোল বানায়; আর শেল-স্টিচ মেয়েদের জামার ধারে সুন্দর ঢেউতোলা নকশা (Shell Edging) তোলে।',
    garmentsUsedBn: 'ডেনিম/চিনো প্যান্ট বেল্ট লুপ ও মেয়েদের ফ্রক-কামিজ-বেবি ড্রেস।',
  },
  // ৩. কাটিং ও ফিউজিং মেশিন
  {
    id: 'cutting_machines',
    section: 'cutting_fusing',
    sectionLabelBn: 'কাটিং ও ফিউজিং',
    imageUrl: cuttingFusingImg,
    imageCaptionBn: 'কাটিং ফ্লোর: স্ট্রেইট নাইফ কাটার ও স্প্রেডিং টেবিল',
    nameBn: 'অটো স্প্রেডার, স্ট্রেইট নাইফ, ব্যান্ড নাইফ ও CNC কাটার',
    nameEn: 'Auto Spreader, Straight/Band Knife & CNC Cutter',
    models: 'Eastman, KM 8"/10", Lectra Vector, Gerber Paragon',
    stitchAndNeedle: 'কাটিং ব্লেড ও স্টিল-মেশ গ্লাভস',
    whatItDoesBn:
      'অটো স্প্রেডার টান ছাড়া স্তর বিছায়; স্ট্রেইট নাইফে মূল প্যানেল কাটা হয়; ব্যান্ড নাইফে শার্টের কলার-কাফের মতো সূক্ষ্ম অংশ ফিনিশ কাটা হয়; আর CNC অটো-কাটার মার্কার ফাইল অনুযায়ী কম্পিউটারাইজড নিখুঁত কাটিং করে।',
    garmentsUsedBn: 'ফ্যাক্টরির শতভাগ সব পোশাকের কাটিং।',
  },
  {
    id: 'fusing_heat',
    section: 'cutting_fusing',
    sectionLabelBn: 'কাটিং ও ফিউজিং',
    imageUrl: cuttingFusingImg,
    imageCaptionBn: 'রোলার ফিউজিং ও হিট প্রেস মেশিন (Hashima)',
    nameBn: 'ফিউজিং মেশিন ও হিট প্রেস',
    nameEn: 'Continuous Fusing & Heat Transfer Press',
    models: 'Hashima HP-900, Oshima OP-900',
    stitchAndNeedle: '১৩০°C–১৭০°C হিট · ১২–১৫ সেকেন্ড · ৩ বার চাপ',
    whatItDoesBn:
      'শার্টের কলার, কাফ ও পোলো প্লাকেটে আঠাযুক্ত ইন্টারলাইনিং/বকরম কাপড়ের সাথে স্থায়ীভাবে জুড়ে দিয়ে শক্ত ও মসৃণ শেপ আনে।',
    garmentsUsedBn: 'শার্ট কলার-কাফ, পোলো প্লাকেট, ব্লেজার ফ্রন্ট ও লেডিস নেক।',
  },
  // ৪. ফিনিশিং, সেফটি ও ইন্সপেকশন মেশিন
  {
    id: 'finishing_safety',
    section: 'finish_other',
    sectionLabelBn: 'ফিনিশিং ও ইন্সপেকশন',
    imageUrl: finishingDetectorImg,
    imageCaptionBn: 'কনভেয়ার নিডেল ডিটেক্টর, ভ্যাকুয়াম আয়রন ও পুল টেস্টার',
    nameBn: 'ভ্যাকুয়াম স্টিম আয়রন, নিডেল ডিটেক্টর ও থ্রেড সাকার',
    nameEn: 'Vacuum Iron Table, Needle Detector & Thread Sucker',
    models: 'Hashima HN-750/870, Naomoto Steam Iron, Veit',
    stitchAndNeedle: '১.০–১.২ মিমি ফেরাস সেন্সর ক্যালিব্রেশন',
    whatItDoesBn:
      'থ্রেড সাকার জামায় লেগে থাকা কাটা সুতা বাতাসে টেনে নেয়; ভ্যাকুয়াম স্টিম আয়রন পোশাকের ভাঁজ-মাপ মসৃণ করে; এবং কনভেয়ার নিডেল ডিটেক্টর পলি করা কার্টনের ভেতর কোনো ভাঙা সুই বা ধাতু থাকলে অ্যালার্ম দিয়ে আটকে দেয়।',
    garmentsUsedBn: 'সব ধরনের রপ্তানি পোশাকের শেষ ফিনিশিং ধাপ।',
  },
  {
    id: 'snap_pull_tester',
    section: 'finish_other',
    sectionLabelBn: 'ফিনিশিং ও ইন্সপেকশন',
    imageUrl: finishingDetectorImg,
    imageCaptionBn: 'স্ন্যাপ বাটন পুল টেস্টার গেজ ও ফিনিশিং কোয়ালিটি টেবিল',
    nameBn: 'স্ন্যাপ বাটন পুল টেস্টার ও ফেব্রিক ৪-পয়েন্ট মেশিন',
    nameEn: 'Snap Button Pull Tester & 4-Point Inspection',
    models: 'Imada / Safeguard Pull Gauge (90 Newton)',
    stitchAndNeedle: '৯০ নিউটন (২১ পাউন্ড) ১০ সেকেন্ড',
    whatItDoesBn:
      'শিশু ও অ্যাডাল্ট পোশাকের স্ন্যাপ ও প্লাস্টিক বাটন জোরে টেনে পরীক্ষা করে যেন তা খুলে না আসে; ৪-পয়েন্ট মেশিনে আলোর ওপর কাপড় চালিয়ে ত্রুটি গোনা হয়।',
    garmentsUsedBn: 'সব বাচ্চাদের পোশাক, জ্যাকেট, জিন্স ও ফেব্রিক স্টোর।',
  },
];

export const PRESSER_FEET_AND_FEEDS: PresserFootAndFeedEntry[] = [
  {
    id: 'plain_hinged_foot',
    kind: 'foot',
    imageUrl: presserFeetGuideImg,
    imageCaptionBn: 'সাধারণ হিঞ্জড প্লেইন ফিট (P351) ও স্পেশাল ফিট সেট',
    nameBn: 'প্লেইন / ফ্ল্যাট হিঞ্জড ফিট (সাধারণ ফিট)',
    nameEn: 'Standard Flat Hinged Presser Foot',
    codeName: 'P351 / MT-18 (Teflon)',
    machineUsed: 'SNLS (প্লেইন মেশিন)',
    whatItDoesBn:
      'দুই পাশ সমান থাকায় সব সাধারণ সোজা সেলাই, কাপড় জয়েন, ডার্ট, প্লাকেট ও প্লিট বসাতে ব্যবহৃত হয়। নিচের ছোট স্প্রিংয়ের কারণে মোটা জয়েন্টের ওপর দিয়েও সহজে পার হতে পারে।',
    howToUseTipBn:
      'প্রেশার ফুটের ওপরের নাট বেশি টাইট রাখলে পাতলা নিট কাপড়ে দাগ ও ঢেউ পড়ে—পাতলা কাপড়ে নাট হালকা রাখুন।',
  },
  {
    id: 'compensating_foot',
    kind: 'foot',
    imageUrl: presserFeetGuideImg,
    imageCaptionBn: 'CR 1/16 ও গাইড স্প্রিং যুক্ত কম্পেনসেটিং টপস্টিচ ফিট',
    nameBn: '১-সুতা / গাইড কম্পেনসেটিং ফিট (রাইট ও লেফট ফিট)',
    nameEn: 'Right / Left Compensating Foot (CR / CL)',
    codeName: 'CR 1/16, CR 1/8, CR 1/4, CL 1/16',
    machineUsed: 'SNLS (প্লেইন মেশিন)',
    whatItDoesBn:
      'এর একপাশ উঁচু ও অন্যপাশে গাইড-পাতা থাকে! কাপড়ের ভাঁজ বা ধার বরাবর গাইডটি লাগিয়ে চালালে হাত না কাঁপিয়ে **একদম নিখুঁত ১/১৬" (এজ-স্টিচ) বা ১/৪" (২ সুতা)** সোজা টপস্টিচ ওঠে।',
    howToUseTipBn:
      'শার্ট কলার, কাফ, পকেট ও পোলো প্লাকেট টপস্টিচে অবশ্যই CR বা CL ফিট ব্যবহার করুন—খালি ফিট দিয়ে চালালে সেলাই আঁকাবাঁকা হয়।',
  },
  {
    id: 'zipper_foot',
    kind: 'foot',
    imageUrl: footZipperInvisibleImg,
    imageCaptionBn: 'ডান ও বাম জিপার ফিট (P36N / P36LN) — দাঁতের গা ঘেঁষে সেলাই',
    nameBn: 'ডান ও বাম জিপার ফিট (সিঙ্গেল প্রেশার ফিট)',
    nameEn: 'Right & Left Narrow Zipper Foot',
    codeName: 'P36N (Right) / P36LN (Left)',
    machineUsed: 'SNLS (প্লেইন মেশিন)',
    whatItDoesBn:
      'ফিটটির একপাশ চিকন করে কাটা থাকায় জিপারের দাঁতের (Teeth) একদম গা ঘেঁষে সেলাই বসানো যায় এবং জিপারের রানার/স্লাইডার আটকে যায় না।',
    howToUseTipBn:
      'প্যান্টের ফ্লাই ও জ্যাকেটের বাম দিকে জিপার বসানোর সময় বাঁ-ফিট এবং ডান দিকে বসানোর সময় ডান-ফিট লাগান।',
  },
  {
    id: 'invisible_zipper_foot',
    kind: 'foot',
    imageUrl: footZipperInvisibleImg,
    imageCaptionBn: 'ইনভিজিবল জিপার ফিট (S518) — দুই খাঁজ দিয়ে অদৃশ্য জিপার সেলাই',
    nameBn: 'ইনভিজিবল জিপার ফিট (অদৃশ্য চেইন ফিট)',
    nameEn: 'Concealed / Invisible Zipper Foot',
    codeName: 'S518 / P363',
    machineUsed: 'SNLS (মেয়েদের পোশাক ও গাউন)',
    whatItDoesBn:
      'এই ফিটের নিচে দুটি খাঁজ (Groove) থাকে যা জিপারের লুকানো দাঁতকে মেলে ধরে তার ঠিক গোড়ায় সেলাই বসিয়ে দেয়—ফলে বাইরে থেকে জিপার একদম দেখাই যায় না!',
    howToUseTipBn:
      'মেয়েদের কামিজ, গাউন, স্কার্ট ও ফরমাল ফ্রকের পেছনের বা সাইডের ইনভিজিবল জিপারে এটি ছাড়া সঠিক ফিনিশ আনা অসম্ভব।',
  },
  {
    id: 'teflon_foot',
    kind: 'foot',
    imageUrl: footTeflonRollerImg,
    imageCaptionBn: 'সাদা নন-স্টিক টেফলন ফিট (PTFE) — চামড়া ও রেক্সিনে দাগহীন সেলাই',
    nameBn: 'টেফলন / প্লাস্টিক নন-স্টিক ফিট',
    nameEn: 'Teflon Non-Stick Presser Foot',
    codeName: 'MT-18 / NT-18',
    machineUsed: 'SNLS / ওভারলক টেফলন',
    whatItDoesBn:
      'সাদা স্লিপারি প্লাস্টিকের তৈরি হওয়ায় লেদার, রেক্সিন, PU ওয়াটারপ্রুফ, ফোম বা রাবার প্রিন্টের সাথে লেগে আটকে যায় না—লোহার ফিট এসব কাপড়ে আটকে সেলাই ছোট করে দেয়।',
    howToUseTipBn:
      'টেফলন ফিট নরম প্লাস্টিকের হওয়ায় শক্ত পিন বা পুরু মেটাল জয়েন্টের ওপর চালাবেন না, এতে নিচে দাগ পড়ে যায়।',
  },
  {
    id: 'roller_foot',
    kind: 'foot',
    imageUrl: footTeflonRollerImg,
    imageCaptionBn: 'চাকাযুক্ত স্টিল রোলার ফিট (R122) — ভেলভেট ও জ্যাকেট প্যাডিংয়ে',
    nameBn: 'রোলার ফিট (চাকাযুক্ত ফিট)',
    nameEn: 'Roller Presser Foot',
    codeName: 'R122 / RP-1',
    machineUsed: 'SNLS (জ্যাকেট ও ভেলভেট)',
    whatItDoesBn:
      'ফিটের তলায় ছোট ছোট কাঁটাযুক্ত চাকা ঘুরতে থাকে। ফলে ভেলভেট, পশমি উল, প্যাডেড জ্যাকেট বা চামড়ায় উপরের কাপড় পিছলে যায় না এবং সিম সমান থাকে।',
    howToUseTipBn:
      'শীতের জ্যাকেটের প্যাডিং বা ভেলভেটের জামায় উপরের স্তর কুঁচকে (Shifting) গেলে লোহার ফিট খুলে রোলার ফিট বসান।',
  },
  {
    id: 'gathering_foot',
    kind: 'foot',
    imageUrl: footPipingGatheringImg,
    imageCaptionBn: 'গ্যাদারিং / কুঁচি ফিট (P50) — অটো কুঁচি সেলাই দৃশ্য',
    nameBn: 'গ্যাদারিং / কুঁচি ফিট (Shirring Foot)',
    nameEn: 'Gathering / Shirring Presser Foot',
    codeName: 'P50 / P50H',
    machineUsed: 'SNLS (মেয়েদের ও বেবি পোশাক)',
    whatItDoesBn:
      'মেয়েদের ফ্রক, ব্লাউজ, টপস ও বাচ্চাদের ড্রেসে সেলাই করার সাথে সাথেই নিচের বা একক কাপড়কে অটোমেটিক সমান সূক্ষ্ম কুঁচিতে (Frill/Gathering) পরিণত করে।',
    howToUseTipBn:
      'স্টিচ লেংথ ডায়াল ৪ থেকে ৫-এ দিয়ে আর উপরের টেনশন একটু টাইট করলে আরও ঘন সুন্দর কুঁচি ওঠে।',
  },
  {
    id: 'rolled_hem_foot',
    kind: 'foot',
    imageUrl: presserFeetGuideImg,
    imageCaptionBn: 'শামুক-প্যাঁচানো রোল্ড হ্যাম / পিকো ফোল্ডার ফিট (2–5mm)',
    nameBn: 'রোল্ড হ্যাম / পিকো ফোল্ডার ফিট',
    nameEn: 'Rolled Hem / Narrow Hemmer Foot',
    codeName: '403 / 2mm, 3mm, 5mm Scroll',
    machineUsed: 'SNLS (শার্ট টেইল ও শিফন স্কার্ট)',
    whatItDoesBn:
      'কাপড়ের খোলা প্রান্তটি ফিটের সামনে থাকা শামুকের মতো প্যাঁচে ঢুকে অটোমেটিক দুইবার মুড়ে যায় এবং চিকন (২–৫ মিমি) মজবুত রোল-হ্যাম সেলাই হয়।',
    howToUseTipBn:
      'লেডিস শিফন ওড়না, স্কার্ট, রুমাল ও মেন্স শার্টের বাঁকা নিচের অংশে (Shirt Tail Hem) দ্রুত সমান হ্যাম করতে লাগে।',
  },
  {
    id: 'piping_cording_foot',
    kind: 'foot',
    imageUrl: footPipingGatheringImg,
    imageCaptionBn: 'খাঁজকাটা পাইপিং ও কর্ডিং ফিট (P69RH / LH)',
    nameBn: 'পাইপিং ও কর্ডিং ফিট',
    nameEn: 'Piping / Cording Presser Foot',
    codeName: 'P69RH / P69LH (3mm / 5mm)',
    machineUsed: 'SNLS',
    whatItDoesBn:
      'ফিটের তলায় গোল সুড়ঙ্গের মতো পথ থাকায় ডোরি/পাইপিং কর্ড তার ভেতরে আটকে থাকে এবং সুই ঠিক ডোরির গা ঘেঁষে শক্তিশালী পাইপিং সেলাই তোলে।',
    howToUseTipBn:
      'লেডিস কুর্তি, পাইপিং কলার, স্পোর্টস ট্র্যাকস্যুট সাইড-স্ট্রাইপ এবং বালিশ-ব্যাগ বানাতে লাগে।',
  },
  {
    id: 't_guide_hinged_foot',
    kind: 'foot',
    imageUrl: footPipingGatheringImg,
    imageCaptionBn: 'অ্যাডজাস্টেবল স্ক্রু টি-গাইড (T-Guide) ও সিম-মার্জিন ফিট',
    nameBn: 'টি-গাইড / স্ক্রল-গাইড ফিট',
    nameEn: 'T-Guide / Seam Guide Foot',
    codeName: 'SP-18 / T-Guide',
    machineUsed: 'SNLS / DNLS',
    whatItDoesBn:
      'ফিটের ডানে বা বামে লাগানো স্ক্রু-গাইডের সাহায্যে ৩/৮", ১/২" বা ১" সমান মার্জিনে লম্বা সেলাই দেওয়া সহজ হয়।',
    howToUseTipBn:
      'নতুন অপারেটররা সোজা মার্জিনে প্যান্ট সাইড-জয়েন করতে এটি ব্যবহার করলে মেজারমেন্ট এদিক-সেদিক হয় না।',
  },
  {
    id: 'feed_dog_standard_fine',
    kind: 'feed_dog',
    imageUrl: feedDogPlateImg,
    imageCaptionBn: 'থ্রোট প্লেট (নিডেল প্লেট), ফিড-ডগ দাঁত ও ববিন কেস অ্যাসেম্বলি',
    nameBn: 'ফিড-ডগ: পাতলা ও স্ট্যান্ডার্ড দাঁতের প্লেট',
    nameEn: 'Fine-Teeth & Standard Feed Dog',
    codeName: 'E18 / B1613 (Fine vs Coarse)',
    machineUsed: 'SNLS / DNLS / ওভারলক',
    whatItDoesBn:
      'নিডেল প্লেটের নিচ থেকে উঠে এসে কাপড়কে এক স্টিচ থেকে পরের স্টিচে সামনে টেনে নেয়! পাতলা নেট/শিফনে ঘন-মিহি দাঁতের (Fine Teeth) এবং ভারি ডেনিমে মোটা বড় দাঁতের (Coarse Teeth) ফিড-ডগ বসানো হয়।',
    howToUseTipBn:
      'দাঁতের মাথা নিডেল প্লেটের চেয়ে **০.৮–১.০ মিমি (পয়সার সমান)** উপরে থাকতে হবে—বেশি উঁচু হলে নিচের কাপড়ে দাঁতের দাগ (Feed Mark) বসে যায়।',
  },
  {
    id: 'differential_feed_dog',
    kind: 'feed_dog',
    imageUrl: overlockLooperImg,
    imageCaptionBn: 'ওভারলক/ফ্ল্যাটলক ডিফারেন্সিয়াল ফিড-ডগ, লুপার ও নাইফ সেট',
    nameBn: 'ডিফারেন্সিয়াল ফিড-ডগ (সামনে-পেছনে দুই জোড়া দাঁত)',
    nameEn: 'Differential Feed Dog Mechanism',
    codeName: 'Front + Rear Independent Feed',
    machineUsed: 'ওভারলক এবং ফ্ল্যাটলক মেশিন',
    whatItDoesBn:
      'নিট ও লাইক্রা কাপড়ে সেলাইয়ের সময় কাপড় যাতে টেনে লম্বা হয়ে **ঢেউ (Wavy Seam)** না ওঠে কিংবা কুঁচকে না যায়—সেজন্য সামনের দাঁত পেছনের চেয়ে দ্রুত বা ধীরে চলে কাপড় নিয়ন্ত্রণ করে!',
    howToUseTipBn:
      'রিব-টি-শার্ট হ্যামে সেলাইয়ের পর কাপড় ঢেউ খেললে ওভারলকের বাম পাশের ডিফারেন্সিয়াল লিভার (+ / Gather দিকে) সামান্য নামিয়ে দিন।',
  },
];
