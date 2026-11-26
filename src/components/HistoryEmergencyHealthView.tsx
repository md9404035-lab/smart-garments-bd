import React, { useState } from 'react';
import { Language } from '../utils/translations';
import {
  Landmark,
  PhoneCall,
  Flame,
  HeartPulse,
  BookMarked,
  Copy,
  Check,
  ShieldAlert,
  FolderOpen,
  Award,
  CheckCircle2,
  Stethoscope,
  Apple,
  Users,
  Calendar,
} from 'lucide-react';

type ArchiveTab = 'history' | 'emergency' | 'files-fire' | 'health' | 'sample-glossary';

const HISTORY_TIMELINE = [
  {
    year: '১৯৬০',
    titleBn: 'রিয়াজ গার্মেন্টসের জন্ম (Reaz Store / Reaz Garments)',
    titleEn: 'Birth of Reaz Garments (Old Dhaka)',
    descBn:
      'ঢাকার উর্দু রোডে মোহাম্মদ রিয়াজউদ্দিন একটি ছোট টেইলারিং দোকান হিসেবে “রিয়াজ স্টোর” চালু করেন—যা পরবর্তীতে ১৯৭৩ সালে “রিয়াজ গার্মেন্টস লিমিটেড” নামে রূপান্তরিত হয় এবং বাংলাদেশের পোশাক রপ্তানির পথপ্রদর্শক হয়ে ওঠে।',
    descEn:
      'Mohammad Reazuddin started Reaz Store on Urdu Road, Dhaka (renamed Reaz Garments Ltd. in 1973), laying the historical foundation for Bangladesh apparel exports.',
    people: 'প্রাথমিক ছোট টেইলারিং ইউনিট (~২৫–৩০ জন কারিগর দিয়ে শুরু)',
  },
  {
    year: '১৯৭৭ – ১৯৭৮',
    titleBn: 'বাংলাদেশের প্রথম গার্মেন্টস রপ্তানি (রিয়াজ গার্মেন্টস)',
    titleEn: 'First Garment Export from Bangladesh (1978)',
    descBn:
      '১৯৭৮ সালে রিয়াজ গার্মেন্টস লিমিটেড প্যারিসের (ফ্রান্স) বায়ার “হল্যান্ডার ফ্রান্স”-এর কাছে ১০,০০০ পিস পুরুষদের শার্ট রপ্তানি করে। এটিই স্বাধীন বাংলাদেশের ইতিহাসে প্রথম তৈরি পোশাক রপ্তানির চালান (মূল্য প্রায় ১৩ মিলিয়ন ফ্রেঞ্চ ফ্রাঙ্ক / ৪.২৭ লাখ টাকা)। একই সময়ে ১৯৭৭ সালের ২৭ ডিসেম্বর নূরুল কাদের খান প্রতিষ্ঠা করেন আধুনিক রপ্তানিমুখী কারখানা “দেশ গার্মেন্টস লিঃ”।',
    descEn:
      'In 1978, Reaz Garments exported the first-ever consignment of 10,000 men’s shirts to France. Meanwhile, Desh Garments Ltd. was founded on Dec 27, 1977 by M. Noorul Quader.',
    people: 'পোশাক শিল্পের প্রাতিষ্ঠানিক সূচনা',
  },
  {
    year: '১৯৭৯ – ১৯৮০',
    titleBn: 'দেশ গার্মেন্টস ও দক্ষিণ কোরিয়ার Daewoo-তে ১৩০ জনের প্রশিক্ষণ',
    titleEn: 'Desh Garments & 130 Trainees in Daewoo, South Korea',
    descBn:
      '১৯৭৯ সালে দেশ গার্মেন্টস দক্ষিণ কোরিয়ার বিখ্যাত কোম্পানি Daewoo Corporation-এর সাথে কারিগরি চুক্তি করে এবং ১৩০ জন বাংলাদেশি তরুণ-তরুণী কর্মী ও সুপারভাইজারকে (১৪ জন নারীসহ) ৬ মাসের জন্য কোরিয়ার বুসানে প্রশিক্ষণের জন্য পাঠায়। এই ১৩০ জন ফিরে এসে ১৯৮০ সালে চট্টগ্রামের কালুরঘাটে ৪৫০টি মেশিন ও প্রায় ৫০০–৬০০ জন লোক নিয়ে প্রথম আধুনিক রপ্তানিমুখী গার্মেন্টস চালু করেন—পরে এদের হাত ধরেই বাংলাদেশে হাজারো গার্মেন্টস গড়ে ওঠে।',
    descEn:
      'Desh Garments sent 130 Bangladeshi trainees (including 14 women) to Daewoo in Busan, South Korea in 1979. Returning in 1980, they launched modern RMG production in Kalurghat, Chattogram with ~450 machines.',
    people: '১৩০ জন কোরীয়-প্রশিক্ষিত অগ্রদূত ও ~৫০০ কর্মী',
  },
  {
    year: '১৯৮৩ – ১৯৮৫',
    titleBn: 'BGMEA গঠন, ব্যাক-টু-ব্যাক L/C ও বন্ডেড ওয়্যারহাউস বিপ্লব',
    titleEn: 'BGMEA & Back-to-Back L/C Revolution',
    descBn:
      '১৯৮৩ সালে পোশাক মালিকদের সংগঠন BGMEA গঠিত হয়। শুল্কমুক্ত কাঁচামাল আমদানির জন্য “ব্যাক-টু-ব্যাক এলসি” (Back-to-Back L/C) ও বন্ডেড ওয়্যারহাউস সুবিধা চালু হলে সারাদেশে হাজার হাজার ওভেন ও নিট কারখানা দ্রুত গড়ে ওঠে।',
    descEn:
      'BGMEA was formed in 1983, and Back-to-Back L/C + Bonded Warehouse facilities triggered explosive national RMG factory growth.',
    people: 'শিল্প বিপ্লব · লক্ষ লক্ষ নারীর কর্মসংস্থান',
  },
  {
    year: '১৯৯০ – ২০০৫',
    titleBn: 'নিটওয়্যার ও সোয়েটার উত্থান (BKMEA) এবং কোটা-মুক্ত বিশ্ববাজার',
    titleEn: 'Rise of Knitwear (BKMEA) & Post-MFA Global Surge',
    descBn:
      'নারায়ণগঞ্জ ও গাজীপুরে স্পিনিং, নিটিং ও ডাইং-ফিনিশিং কারখানা গড়ে ওঠে এবং ১৯৯৬ সালে BKMEA প্রতিষ্ঠিত হয়। ২০০৫ সালে MFA কোটা ব্যবস্থা শেষ হলেও কম খরচ ও দক্ষতার কারণে বাংলাদেশ চীনের পর বিশ্বের ২য় বৃহত্তম পোশাক রপ্তানিকারক দেশে পরিণত হয়।',
    descEn:
      'Backward-linkage spinning/knitting/dyeing surged (BKMEA formed 1996). After MFA quota ended in 2005, Bangladesh rose to #2 global exporter.',
    people: '২০+ লাখ থেকে ৪০+ লাখ শ্রমিক',
  },
  {
    year: '২০১৩ – বর্তমান',
    titleBn: 'নিরাপত্তা সংস্কার (RSC), গ্রিন ফ্যাক্টরি বিশ্বে ১ম ও $৪০B+ রপ্তানি',
    titleEn: 'Safety Reform (RSC), #1 in Green Factories & $40B+ Exports',
    descBn:
      'তাজরীন (২০১২) ও রানা প্লাজা (২০১৩) ট্র্যাজেডির পর কারখানার ভবন, আগুন ও বৈদ্যুতিক নিরাপত্তায় বৈপ্লবিক পরিবর্তন আসে (Accord/Alliance থেকে বর্তমানে RSC)। আজ বাংলাদেশ বিশ্বের সবচেয়ে বেশি LEED Certified গ্রিন (সবুজ) গার্মেন্টস কারখানার দেশ (২২০+ গ্রিন ফ্যাক্টরি) এবং বছরে প্রায় ৪০–৪৭ বিলিয়ন ডলারের পোশাক বিশ্বজুড়ে রপ্তানি করে।',
    descEn:
      'Post-2013 safety reforms (Accord/Alliance -> RSC) made Bangladesh world #1 in LEED Green factories (220+) exporting $40B+ globally.',
    people: 'প্রায় ৪০+ লাখ গার্মেন্টস কর্মী · মোট রপ্তানির ~৮৪%',
  },
];

const EMERGENCY_NUMBERS = [
  {
    number: '999',
    titleBn: 'জাতীয় জরুরি সেবা (পুলিশ, ফায়ার ও অ্যাম্বুলেন্স)',
    titleEn: 'National Emergency Service (Police, Fire & Ambulance)',
    descBn: 'যেকোনো আগুন, বড় দুর্ঘটনা, অপরাধ বা জরুরি অ্যাম্বুলেন্সের জন্য ২৪ ঘণ্টা ফ্রি কল',
    badge: '24/7 ফ্রি',
    color: 'rose',
  },
  {
    number: '16163',
    titleBn: 'ফায়ার সার্ভিস ও সিভিল ডিফেন্স (হটলাইন: 16163 / 102)',
    titleEn: 'Fire Service & Civil Defence Emergency',
    descBn: 'কারখানায় আগুন লাগলে, ধোঁয়া দেখলে বা বয়লার/বৈদ্যুতিক শর্ট সার্কিটে তাৎক্ষণিক কল করুন',
    badge: 'আগুন/উদ্ধার',
    color: 'amber',
  },
  {
    number: '16357',
    titleBn: 'শ্রম ও কলকারখানা হেল্পলাইন (DIFE শ্রমিক অভিযোগ)',
    titleEn: 'DIFE Labor & Factory Worker Helpline',
    descBn: 'বকেয়া বেতন, OT না দেওয়া, অন্যায় ছাঁটাই, মাতৃত্ব ছুটি না দেওয়া বা কর্মক্ষেত্রের ঝুঁকি জানাতে সরকারি হেল্পলাইন (শনিবার-বৃহস্পতিবার ও জরুরি সহায়তা)',
    badge: 'শ্রমিক অধিকার',
    color: 'emerald',
  },
  {
    number: '08000225577',
    titleBn: 'RSC সেফটি হেল্পলাইন (08000-225577 টোল-ফ্রি)',
    titleEn: 'RSC Factory Building, Fire & Electrical Safety Helpline',
    descBn: 'ফ্যাক্টরি ভবনে ফাটল, ফায়ার এক্সিট বন্ধ থাকা, ফায়ার অ্যালার্ম নষ্ট বা বৈদ্যুতিক বিপদ থাকলে ফ্রি ও গোপন অভিযোগ জানান',
    badge: 'RSC টোল-ফ্রি',
    color: 'indigo',
  },
  {
    number: '109',
    titleBn: 'নারী ও শিশু নির্যাতন প্রতিরোধ হেল্পলাইন',
    titleEn: 'Women & Child Safety Helpline',
    descBn: 'কর্মক্ষেত্র বা পথে কোনো নারী কর্মী হয়রানি বা সহিংসতার শিকার হলে ২৪ ঘণ্টা ফ্রি সাহায্য',
    badge: 'নারী সুরক্ষা',
    color: 'purple',
  },
  {
    number: '16430',
    titleBn: 'সরকারি লিগ্যাল এইড (বিনামূল্যে আইনি সহায়তা)',
    titleEn: 'National Legal Aid (Free Labor Court Lawyer)',
    descBn: 'শ্রম আদালতে মামলা, পাওনা টাকা আদায় বা সার্ভিস বেনিফিটের জন্য বিনামূল্যে সরকারি উকিল সহায়তা',
    badge: 'ফ্রি উকিল',
    color: 'blue',
  },
  {
    number: '16263',
    titleBn: 'স্বাস্থ্য বাতায়ন (২৪ ঘণ্টা সরকারি ডাক্তার পরামর্শ)',
    titleEn: 'Shastho Batayon 24/7 Medical Helpline',
    descBn: 'কর্মীদের হঠাৎ অসুস্থতা, গ্যাস্ট্রিক, জ্বর, প্রসূতি পরামর্শ বা যেকোনো স্বাস্থ্য সমস্যায় ডাক্তারের সরাসরি পরামর্শ',
    badge: 'ডাক্তার ২৪/৭',
    color: 'cyan',
  },
  {
    number: '333',
    titleBn: 'জাতীয় তথ্য ও নাগরিক সেবা (৩৩৩)',
    titleEn: 'National Information & Citizen Service',
    descBn: 'যেকোনো সরকারি তথ্য, শ্রমিক কার্ড বা সামাজিক সুরক্ষা তথ্য জানতে কল করুন',
    badge: 'তথ্য সেবা',
    color: 'slate',
  },
  {
    number: '106',
    titleBn: 'দুদক হটলাইন (অনিয়ম ও ঘুষ-দুর্নীতি অভিযোগ)',
    titleEn: 'ACC Anti-Corruption Hotline',
    descBn: 'যেকোনো সরকারি বা প্রতিষ্ঠানের অনিয়ম ও দুর্নীতির অভিযোগ জানাতে টোল-ফ্রি নম্বর',
    badge: 'টোল-ফ্রি',
    color: 'slate',
  },
];

const INDUSTRIAL_POLICE_ZONES = [
  { zone: 'গাজীপুর ও কোনাবাড়ী জোন (Industrial Police-2)', phone: '01320-169598', note: 'গাজীপুর, টঙ্গী, কোনাবাড়ী, কাশিমপুর এলাকা' },
  { zone: 'আশুলিয়া ও সাভার জোন (Industrial Police-1)', phone: '01320-169098', note: 'আশুলিয়া, DEPZ, জিরাবো, বাইপাইল, সাভার' },
  { zone: 'চট্টগ্রাম জোন (Industrial Police-3)', phone: '01320-170098', note: 'CEPZ, KEPZ, কালুরঘাট, বায়েজিদ এলাকা' },
  { zone: 'নারায়ণগঞ্জ জোন (Industrial Police-4)', phone: '01320-170598', note: 'ফতুল্লা, আদমজী EPZ, চাষাঢ়া, রূপগঞ্জ' },
  { zone: 'ময়মনসিংহ / ভালুকা জোন (Industrial Police-5)', phone: '01320-171098', note: 'ভালুকা, মাস্টারবাড়ী, ত্রিশাল ইন্ডাস্ট্রিয়াল এলাকা' },
  { zone: 'খুলনা / কুমিল্লা / ঢাকা মেট্রো জরুরি', phone: '999 / 16357', note: 'তাৎক্ষণিক নিরাপত্তা ও শ্রম সহায়তার জন্য জাতীয় হটলাইন' },
];

const FACTORY_FILES = [
  {
    no: '০১',
    category: 'ফায়ার ও নিরাপত্তা ফাইল',
    title: 'ফায়ার সেফটি ও ইভাকুয়েশন ড্রিল ফাইল (Fire File)',
    items: [
      'ফায়ার এক্সটিংগুইশার (ABC Dry Powder ও CO₂) মাসিক চাপ ও মেয়াদ চেক লগশিট',
      'PASS নিয়ম: Pull pin → Aim at base → Squeeze handle → Sweep side to side',
      'ফায়ার ড্রিল রেজিস্টার (প্রতি ৩ মাসে ১ বার পুরো ফ্যাক্টরি ২–৩ মিনিটে খালি করার রেকর্ড)',
      'Emergency Exit Gate-এ তালা না থাকা, আইল (Aisle) লাইন ক্লিয়ার ও অ্যাসেম্বলি পয়েন্ট ম্যাপ',
      'ফায়ার ফাইটার টিম তালিকা (পুরুষ ও নারী ফ্লোর লিডার, রেসকিউ ও ফার্স্ট-এইড টিম)',
    ],
  },
  {
    no: '০২',
    category: 'স্যাম্পল ও প্যাটার্ন ফাইল',
    title: 'স্যাম্পল ডেভেলপমেন্ট ও টেক প্যাক মাস্টার ফাইল (Tech Pack File)',
    items: [
      'Buyer Tech Pack: ফ্রন্ট/ব্যাক স্কেচ, স্টিচ ডায়াগ্রাম, লেবেল প্লেসমেন্ট ও ফোল্ডিং মাপ',
      'BOM (Bill of Materials): কাপড়, রিব, বাটন, জিপার, সুতা, ইন্টারলাইনিং, হ্যাংট্যাগ তালিকা',
      'POM Measurement Sheet ও Size Wise Spec (+ / - টলারেন্স সীমা)',
      'স্যাম্পল ট্যাগ ও কমেন্ট শীট: Proto → Fit → SMS → Size Set → PP → TOP → Gold Seal',
    ],
  },
  {
    no: '০৩',
    category: 'বায়ার ও মার্চেন্ডাইজিং ফাইল',
    title: 'বায়ার অ্যাপ্রুভড ট্রিম কার্ড ও কালার শেড ফাইল (Trim & Shade File)',
    items: [
      'Main Fabric, Rib, Piping ও Contrast Swatch (বায়ার সিল ও তারিখ স্বাক্ষরিত)',
      'Sewing Thread Shade Card, Button Ligne Card, Zipper Tape/Puller ও Drawcord Sample',
      'Care Label, Main Label, Size Sticker, Price Tag ও Polybag Warning Print নমুনা',
      'Roll-to-Roll ও Blanket Shade Band File (কাটিং শুরুর আগে ৪–৫ টি শেড আলাদা করা)',
    ],
  },
  {
    no: '০৪',
    category: 'কোয়ালিটি ও মেটাল ফাইল',
    title: 'নিডেল ব্রেকেজ লগ ও মেটাল ডিটেকশন ক্যালিব্রেশন ফাইল',
    items: [
      'Broken Needle Control File: ভাঙা সুইয়ের ১০০% টুকরা টেপ দিয়ে লাগিয়ে নতুন নিডেল ইস্যু রেজিস্টার',
      'Metal Detector 9-Point Calibration Card (Ferrous 1.0mm / 1.2mm প্রতি ২ ঘণ্টায় চেক লগ)',
      'Wash & Shrinkage Test File (Before Wash ও After Wash +/- ৫% বা ৩% শ্রিঙ্কেজ লগ)',
      'Inline, Endline Traffic Light Card (৭ পিস চেক) ও Final AQL 2.5 Inspection File',
    ],
  },
  {
    no: '০৫',
    category: 'কাটিং, প্রোডাকশন ও কেমিক্যাল ফাইল',
    title: 'কাটিং মার্কার, কেমিক্যাল MSDS ও বয়লার সেফটি ফাইল',
    items: [
      'Cutting Lay Sheet, Marker Efficiency % ও Bundle Sticker Numbering Sheet',
      'MSDS (Material Safety Data Sheet): স্পট রিমুভার, ডাই, এনজাইম ও প্রিন্ট পেস্টের নিরাপত্তা তথ্য',
      'First-Aid Box Checklist ও মেশিন নিডেল গার্ড / পুলি গার্ড / আই গার্ড লগ',
    ],
  },
];

const SPI_STANDARDS = [
  {
    fabric: 'ওভেন ফরমাল শার্ট / পপলিন (১০০–১৩০ GSM)',
    spi: '১৪ – ১৬ SPI',
    stitchMm: '১.৬ – ১.৮ mm',
    needle: 'Needle #9 – #11 (Nm 65–75) Sharp Point',
    usage: 'প্লেইন সিঙ্গেল নিডেল ও কলার-কাফ টপস্টিচ',
  },
  {
    fabric: 'বেসিক টি-শার্ট সিঙ্গেল জার্সি (১৪০–১৮০ GSM)',
    spi: '১২ – ১৪ SPI',
    stitchMm: '১.৮ – ২.১ mm',
    needle: 'Needle #11 (Nm 75) SES / Ball Point',
    usage: '৪-সুতা ওভারলক, ফ্ল্যাটলক ও নেক টপস্টিচ',
  },
  {
    fabric: 'পোলো শার্ট পিকুয়ে ও ইন্টারলক (২০০–২৪০ GSM)',
    spi: '১১ – ১৩ SPI',
    stitchMm: '২.০ – ২.৩ mm',
    needle: 'Needle #11 – #14 (Nm 75–90) Ball Point',
    usage: 'কলার জয়েন, প্লাকেট ও সাইড স্লিট',
  },
  {
    fabric: 'হুডি ফ্লিস ও হেভি টেরি (২৮০–৩৫০ GSM)',
    spi: '১০ – ১২ SPI',
    stitchMm: '২.১ – ২.৫ mm',
    needle: 'Needle #14 – #16 (Nm 90–100) SES',
    usage: 'হুড, ক্যাঙ্গারু পকেট, কাফ-রিব জয়েন',
  },
  {
    fabric: 'ডেনিম জিন্স ও হেভি চিনো (১০–১৪ Oz)',
    spi: '৭ – ৯ SPI (Top: ৬–৮)',
    stitchMm: '২.৮ – ৩.৬ mm',
    needle: 'Needle #18 – #21 (Nm 110–130) Heavy Point',
    usage: 'ইনসিম ফিড-অফ-দ্য-আর্ম, ব্যাক পকেট ও ওয়েস্টব্যান্ড',
  },
  {
    fabric: 'জ্যাকেট / সফটশেল / নাইলন (Puffer)',
    spi: '৯ – ১১ SPI',
    stitchMm: '২.৩ – ২.৮ mm',
    needle: 'Needle #11 – #14 Microtex / Slim Point',
    usage: 'কুইল্টিং, জিপার এটাচ ও সিম টেপিং',
  },
];

const FLOOR_GLOSSARY = [
  { term: 'SPI (Stitches Per Inch)', bn: 'প্রতি ১ ইঞ্চি সেলাইয়ে কতটি ফোঁড় পড়ল (যেমন ১২ SPI)।' },
  { term: 'POM (Point of Measurement)', bn: 'পোশাকের কোন জায়গা থেকে কোন জায়গা মাপতে হবে তার নির্দিষ্ট পয়েন্ট।' },
  { term: 'Tolerance (+/-)', bn: 'মূল মাপের চেয়ে কতটুকু কম-বেশি হলে বায়ার মেনে নেয় (যেমন ±১/৪" বা ±০.৫ cm)।' },
  { term: 'Skip Stitch (স্কিপ স্টিচ)', bn: 'মেশিনের সেলাই মাঝে মাঝে ফোঁড় বাদ পড়ে যাওয়া (সবচেয়ে বড় মেজর ডিফেক্ট)।' },
  { term: 'Broken Stitch', bn: 'সেলাইয়ের সুতা ছিঁড়ে যাওয়া বা জয়েন্টে খোলা থাকা।' },
  { term: 'Puckering (পাকারিং)', bn: 'সেলাইয়ের জায়গায় কাপড় কুঁচকে যাওয়া (টেনশন বেশি বা ফিড ডগ ভুল থাকলে হয়)।' },
  { term: 'Open Seam', bn: 'সেলাই সঠিকভাবে না ধরায় কাপড়ের জোড়া খুলে বা ফাঁকা হয়ে থাকা।' },
  { term: 'Raw Edge', bn: 'ওভারলক বা ফোল্ডের বাইরে কাঁচা কাপড়ের কিনারা বা সুতা বের হয়ে থাকা।' },
  { term: 'Shading / Shade Variation', bn: 'একই পোশাকের বডি ও হাতার বা ফ্ল্যাপের রঙের হালকা পার্থক্য।' },
  { term: 'Shrinkage & Spirality', bn: 'ওয়াশের পর কাপড় ছোট হয়ে যাওয়া (Shrinkage) বা সাইড সিম বেঁকে যাওয়া (Torque)।' },
  { term: 'Hi-Low / Uneven', bn: 'পকেট, কলার, কাফ বা প্লাকেটের দুই পাশ উঁচু-নিচু হওয়া।' },
  { term: 'GSM (Grams Per Sq. Meter)', bn: 'প্রতি এক বর্গমিটার কাপড়ের ওজন—কাপড় কতটা মোটা বা পাতলা তা বোঝায়।' },
  { term: 'SMV (Standard Minute Value)', bn: 'একটি পোশাক সেলাই করতে মোট কত স্ট্যান্ডার্ড মিনিট সময় লাগে।' },
  { term: 'AQL (Acceptable Quality Limit)', bn: 'কার্টন ইন্সপেকশনে লট পাস হওয়ার সর্বোচ্চ অনুমোদিত ডিফেক্ট সীমা।' },
  { term: 'Tech Pack & BOM', bn: 'বায়ারের পাঠানো সম্পূর্ণ ডিজাইন, মাপ এবং কোন মালামাল কতটুকু লাগবে তার তালিকা।' },
  { term: 'Proto / Fit / PP / TOP Sample', bn: 'অর্ডার চূড়ান্ত থেকে বাল্ক শুরু পর্যন্ত বায়ারের ধাপে ধাপে অনুমোদিত স্যাম্পল।' },
];

export const HistoryEmergencyHealthView: React.FC<{ lang: Language }> = ({ lang }) => {
  const [tab, setTab] = useState<ArchiveTab>('history');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = async (key: string, text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('no clipboard');
      }
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(null), 1800);
      } catch {
        // ignore
      }
    }
  };

  const tabs: { id: ArchiveTab; bn: string; en: string; icon: React.ReactNode }[] = [
    { id: 'history', bn: '১. গার্মেন্টস ইতিহাস', en: '1. RMG History', icon: <Landmark className="w-3.5 h-3.5" /> },
    { id: 'emergency', bn: '২. জরুরি ফোন নম্বর', en: '2. Emergency Helplines', icon: <PhoneCall className="w-3.5 h-3.5" /> },
    { id: 'files-fire', bn: '৩. ফায়ার ও স্যাম্পল ফাইল', en: '3. Fire & Sample Files', icon: <Flame className="w-3.5 h-3.5" /> },
    { id: 'health', bn: '৪. স্বাস্থ্য ও পুষ্টি', en: '4. Health & Nutrition', icon: <HeartPulse className="w-3.5 h-3.5" /> },
    { id: 'sample-glossary', bn: '৫. SPI, ক্যারিয়ার ও ইংরেজি', en: '5. SPI, Career & Terms', icon: <BookMarked className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Tabs */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-5 rounded-2xl border border-indigo-800/60 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-400/20 border border-amber-300/30 text-amber-300 flex items-center justify-center shrink-0">
              <Landmark className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-black text-white">
                {lang === 'bn'
                  ? 'বাংলাদেশ গার্মেন্টস ইতিহাস, জরুরি নম্বর, ফায়ার-স্যাম্পল ফাইল ও স্বাস্থ্য-পুষ্টি'
                  : 'BD RMG History, Emergency Numbers, Fire/Sample Files & Worker Health'}
              </h2>
              <p className="text-xs text-indigo-200">
                {lang === 'bn'
                  ? '১৯৬০–২০২৬ ইতিহাস, ১৩০ অগ্রদূতের গল্প, সব জরুরি হেল্পলাইন, ফায়ার/স্যাম্পল ফাইল, Standard of SPI ও শ্রমিক স্বাস্থ্য গাইড'
                  : '1960–2026 history, Desh 130 pioneers, all worker helplines, Fire & Sample room files, SPI standards & health'}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5">
          {tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  t.id === 'sample-glossary' ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  active
                    ? 'bg-emerald-500 text-white shadow-xs'
                    : 'bg-white/10 hover:bg-white/20 text-slate-100'
                }`}
              >
                {t.icon}
                <span className="truncate">{lang === 'bn' ? t.bn : t.en}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= TAB 1: HISTORY ================= */}
      {tab === 'history' && (
        <div className="space-y-4">
          <div className="bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 rounded-2xl p-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-amber-200/80 dark:border-slate-800">
              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 block">প্রথম পোশাক রপ্তানি (১৯৭৮)</span>
              <strong className="text-base font-black text-slate-900 dark:text-white block mt-0.5">রিয়াজ গার্মেন্টস লিঃ</strong>
              <p className="text-slate-600 dark:text-slate-300 mt-1">
                ১৯৬০ সালে উর্দু রোডে জন্ম; ১৯৭৮ সালে প্যারিসে ১০,০০০ পিস শার্ট রপ্তানি করে ইতিহাসের সূচনা।
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-amber-200/80 dark:border-slate-800">
              <span className="text-[11px] font-bold text-indigo-700 dark:text-indigo-400 block">প্রথম আধুনিক রপ্তানি কারখানা (১৯৭৯–৮০)</span>
              <strong className="text-base font-black text-slate-900 dark:text-white block mt-0.5">দেশ গার্মেন্টস (নূরুল কাদের খান)</strong>
              <p className="text-slate-600 dark:text-slate-300 mt-1">
                কোরিয়ার Daewoo থেকে <strong>১৩০ জন</strong> কর্মীকে প্রশিক্ষণ দিয়ে চট্টগ্রামে ~৪৫০ মেশিনে আধুনিক উৎপাদন শুরু।
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-amber-200/80 dark:border-slate-800">
              <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 block">বর্তমান বিশ্ব অবস্থান</span>
              <strong className="text-base font-black text-slate-900 dark:text-white block mt-0.5">বিশ্বে ২য় · গ্রিন ফ্যাক্টরিতে ১ম</strong>
              <p className="text-slate-600 dark:text-slate-300 mt-1">
                ২২০+ LEED গ্রিন ফ্যাক্টরি, ~৪০+ লাখ শ্রমিক এবং জাতীয় রপ্তানির ~৮৪% আসে এই খাত থেকে।
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {HISTORY_TIMELINE.map((ev) => (
              <div
                key={ev.year}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row gap-4"
              >
                <div className="sm:w-36 shrink-0">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-mono text-xs font-black border border-indigo-200 dark:border-indigo-800">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{ev.year}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    <Users className="w-3.5 h-3.5 shrink-0" />
                    <span>{ev.people}</span>
                  </div>
                </div>
                <div className="flex-1 space-y-1">
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                    {lang === 'bn' ? ev.titleBn : ev.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lang === 'bn' ? ev.descBn : ev.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 2: EMERGENCY NUMBERS ================= */}
      {tab === 'emergency' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {EMERGENCY_NUMBERS.map((item) => (
              <div
                key={item.number}
                className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-lg font-mono font-black text-rose-600 dark:text-rose-400">
                      {item.number}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                      {item.badge}
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                    {lang === 'bn' ? item.titleBn : item.titleEn}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.descBn}
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <a
                    href={`tel:${item.number}`}
                    className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>{lang === 'bn' ? `কল করুন (${item.number})` : `Call ${item.number}`}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(item.number, item.number)}
                    className="py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === item.number ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>
                      {copiedKey === item.number
                        ? lang === 'bn'
                          ? 'কপি হয়েছে'
                          : 'Copied'
                        : lang === 'bn'
                        ? 'কপি'
                        : 'Copy'}
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2.5">
              <ShieldAlert className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                শিল্প পুলিশ (Industrial Police) কন্ট্রোল রুম ও জোন হেল্পলাইন
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              {INDUSTRIAL_POLICE_ZONES.map((z) => (
                <div
                  key={z.zone}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1"
                >
                  <strong className="font-bold text-slate-900 dark:text-white block">{z.zone}</strong>
                  <span className="font-mono font-black text-indigo-700 dark:text-indigo-300 block">{z.phone}</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 block">{z.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 3: FIRE FILE & SAMPLE FILES ================= */}
      {tab === 'files-fire' && (
        <div className="space-y-4">
          <div className="bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 p-4 rounded-2xl text-xs text-rose-950 dark:text-rose-200 space-y-1">
            <strong className="font-extrabold flex items-center gap-1.5 text-sm">
              <Flame className="w-4 h-4 text-rose-600" />
              ফায়ার ড্রিল, বায়ার কমপ্লায়েন্স ও স্যাম্পল সেকশন মাস্টার ফাইলসমূহ
            </strong>
            <p>
              যেকোনো আন্তর্জাতিক অডিট (RSC, BSCI, Sedex) ও স্যাম্পল সেকশন পরিচালনায় নিচের ফাইলগুলো সবসময় আপডেট রাখা বাধ্যতামূলক:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {FACTORY_FILES.map((file) => (
              <div
                key={file.no}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-2.5">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      ফাইল {file.no} · {file.category}
                    </span>
                    <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                      {file.title}
                    </h4>
                  </div>
                  <FolderOpen className="w-5 h-5 text-amber-500 shrink-0" />
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                  {file.items.map((it) => (
                    <li key={it} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 4: WORKER HEALTH & NUTRITION ================= */}
      {tab === 'health' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-extrabold text-base border-b border-slate-100 dark:border-slate-800 pb-2">
              <Apple className="w-5 h-5" />
              <span>কম খরচে গার্মেন্টস কর্মীর প্রতিদিনের পুষ্টি তালিকা</span>
            </div>
            <ul className="space-y-2 text-slate-700 dark:text-slate-300 text-xs leading-relaxed">
              <li><strong>১. সকালের নাশতা কখনো বাদ দেবেন না:</strong> লাল আটার রুটি বা ভাত, ১টি ডিম, ডাল বা সবজি—খালি পেটে মেশিনে বসলে মাথা ঘোরা ও গ্যাস্ট্রিক হয়।</li>
              <li><strong>২. আয়রন ও রক্তস্বল্পতা প্রতিরোধ (বিশেষত নারী কর্মী):</strong> কচু শাক, লাল শাক, কলিজা, ডাল, কাঁচা কলা ও সাথে একটু লেবু (ভিটামিন-সি) খেলে শরীরে দ্রুত রক্ত ও শক্তি বাড়ে।</li>
              <li><strong>৩. কাজের ফাঁকে স্বাস্থ্যকর টিফিন:</strong> ভেজানো ছোলা-বাদাম, ১টি পাকা কলা বা খেজুর, চিড়া-দই/গুড় দীর্ঘক্ষণ দাঁড়িয়ে বা বসে কাজের শক্তি জোগায়।</li>
              <li><strong>৪. পানি ও স্যালাইন:</strong> দিনে অন্তত ২.৫–৩ লিটার বিশুদ্ধ পানি পান করুন। আয়রন/ওয়াশ/বয়লার ফ্লোরে অতিরিক্ত ঘাম হলে প্রতিদিন ১টি ওরস্যালাইন খান।</li>
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400 font-extrabold text-base border-b border-slate-100 dark:border-slate-800 pb-2">
              <Stethoscope className="w-5 h-5" />
              <span>মেশিন ও ফ্লোরে পেশাগত রোগ প্রতিরোধ (Ergonomics)</span>
            </div>
            <ul className="space-y-2 text-slate-700 dark:text-slate-300 text-xs leading-relaxed">
              <li><strong>১. কোমর ও ঘাড়ের ব্যথা (Back/Neck Pain):</strong> চেয়ারে পিঠ সোজা রেখে বসুন; পা ঝুলিয়ে না রেখে পেডাল বা ফুটরেস্টে রাখুন। প্রতি ২ ঘণ্টায় ১ বার উঠে দাঁড়িয়ে ঘাড় ও কোমর ২০ সেকেন্ড ঘুরিয়ে স্ট্রেচ করুন।</li>
              <li><strong>২. ধুলা ও ফ্যাব্রিক ফ্লাই সুরক্ষা:</strong> ওভারলক, কাটিং ও সুইপিংয়ে অবশ্যই কাপড়ের/সার্জিক্যাল মাস্ক ব্যবহার করুন যেন তুলার আঁশ ফুসফুসে না জমে।</li>
              <li><strong>৩. চোখ ও কানের যত্ন:</strong> পর্যাপ্ত LED লাইট (৭৫০–১০০০ লাক্স) ছাড়া সূক্ষ্ম কাজ করবেন না এবং বুনন/জেনারেটর রুমে ইয়ার প্লাগ ব্যবহার করুন।</li>
              <li><strong>৪. কারখানার মেডিকেল সেন্টার অধিকার:</strong> অসুস্থতা বা ছোটখাটো কেটে গেলে তাৎক্ষণিক ফ্যাক্টরির নিজস্ব ডাক্তার/নার্স (মেডিকেল রুম) থেকে বিনামূল্যে চিকিৎসা ও ওষুধ নিন এবং গর্ভবতী মায়েরা ১৬ সপ্তাহের সবেতন মাতৃত্ব ছুটি নিশ্চিত করুন।</li>
            </ul>
          </div>
        </div>
      )}

      {/* ================= TAB 5: STANDARD OF SPI, CAREER & FLOOR GLOSSARY ================= */}
      {tab === 'sample-glossary' && (
        <div className="space-y-6">
          {/* Standard of SPI & Needle Chart */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              স্ট্যান্ডার্ড অব SPI ও নিডেল গাইড (Standard of SPI & Fabric Needle Size)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold">
                  <tr>
                    <th className="p-2.5">কাপড়ের ধরন</th>
                    <th className="p-2.5">আদর্শ SPI</th>
                    <th className="p-2.5">স্টিচ ডায়াল (mm)</th>
                    <th className="p-2.5">সঠিক নিডেল</th>
                    <th className="p-2.5">প্রয়োগ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  {SPI_STANDARDS.map((s) => (
                    <tr key={s.fabric}>
                      <td className="p-2.5 font-bold text-slate-900 dark:text-white">{s.fabric}</td>
                      <td className="p-2.5 font-mono font-bold text-emerald-700 dark:text-emerald-400">{s.spi}</td>
                      <td className="p-2.5 font-mono">{s.stitchMm}</td>
                      <td className="p-2.5 font-mono text-indigo-700 dark:text-indigo-300">{s.needle}</td>
                      <td className="p-2.5">{s.usage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Sample Man Career Promotion Roadmap */}
          <div className="bg-indigo-950 text-white p-5 rounded-2xl space-y-3">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-300" />
              <h3 className="text-sm sm:text-base font-extrabold">
                স্যাম্পল ম্যান (Sampleman Grade-2) থেকে স্যাম্পল মাস্টার ও ম্যানেজার হওয়ার ধাপ
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="bg-white/10 rounded-xl p-3 border border-white/15">
                <strong className="text-amber-300 block">ধাপ ১: অপারেটর / জুনিয়র স্যাম্পল</strong>
                <p className="text-indigo-100 mt-1">প্লেইন, ওভারলক, ফ্ল্যাটলক, বারট্যাক, আইলেট ও বাটনহোল—সব মেশিন নিখুঁত চালাতে পারা।</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3 border border-white/15">
                <strong className="text-amber-300 block">ধাপ ২: স্যাম্পল ম্যান গ্রেড-২ ও ১</strong>
                <p className="text-indigo-100 mt-1">সম্পূর্ণ গার্মেন্টস একা সেলাই, ফিতার মাপ, SPI ঠিক রাখা, টেক প্যাক ও Trim Card বোঝা।</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3 border border-white/15">
                <strong className="text-amber-300 block">ধাপ ৩: সিনিয়র স্যাম্পল / সুপারভাইজার</strong>
                <p className="text-indigo-100 mt-1">প্যাটার্ন ও শ্রিঙ্কেজ মাপ সংশোধন, বায়ার কমেন্ট সমাধান এবং কস্টিং কনজাম্পশন বের করা।</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3 border border-white/15">
                <strong className="text-emerald-300 block">ধাপ ৪: স্যাম্পল ইনচার্জ / টেকনিশিয়ান</strong>
                <p className="text-indigo-100 mt-1">মাস্টার CAD, SMV/IE, বায়ার মিটিং, প্রি-প্রোডাকশন (PP) মিটিং লিড দেওয়া ও পুরো রুম পরিচালনা।</p>
              </div>
            </div>
          </div>

          {/* 16 Essential Buyer / QC / Floor Terms */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              বায়ার, টেক প্যাক ও কোয়ালিটি ফ্লোরের অপরিহার্য ইংরেজি শব্দার্থ (১৬+ টার্মস)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
              {FLOOR_GLOSSARY.map((g) => (
                <div
                  key={g.term}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700"
                >
                  <strong className="text-indigo-700 dark:text-indigo-300 font-bold block">{g.term}</strong>
                  <p className="text-slate-600 dark:text-slate-300 mt-0.5 leading-snug">{g.bn}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
