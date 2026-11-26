import React, { useState, useMemo, useEffect } from 'react';
import { 
  Cpu, 
  Search, 
  Filter, 
  Printer, 
  HelpCircle, 
  AlertTriangle, 
  CheckCircle2, 
  Sliders, 
  Info, 
  ArrowRight, 
  Layers, 
  Ruler, 
  Zap, 
  Gauge, 
  FileSpreadsheet,
  RotateCcw,
  Sparkles,
  Wrench,
  Footprints
} from 'lucide-react';
import { Language } from '../utils/translations';
import { MachineTimingPartsTab } from './MachineTimingPartsTab';
import { MachinesFeetAndProcessesView } from './MachinesFeetAndProcessesView';

export interface MachineNeedleReferenceProps {
  lang: Language;
  initialTimingId?: string | null;
}

// Fabric Categories
export type FabricCategory = 'all' | 'knit' | 'woven' | 'denim' | 'delicate' | 'stretch' | 'heavy';

// Comprehensive Fabric Master Item
export interface FabricSewingSpec {
  id: string;
  category: FabricCategory;
  nameEn: string;
  nameBn: string;
  weightGsm: string;
  weightOz?: string;
  descriptionEn: string;
  descriptionBn: string;
  machineTypeEn: string;
  machineTypeBn: string;
  machineModelClass: string;
  needleMetric: number; // e.g. 75
  needleSinger: number; // e.g. 11
  needlePoint: 'SES' | 'SUK' | 'SKF' | 'R' | 'SPI' | 'J' | 'SERV7';
  needlePointDescEn: string;
  needlePointDescBn: string;
  needleSystem: string; // DBx1, DCx27, etc.
  stitchTypeEn: string;
  stitchTypeBn: string;
  isoStitchCode: string; // ISO 301, 514, etc.
  spiMin: number;
  spiMax: number;
  threadNeedleTex: string;
  threadNeedleTicket: string;
  threadLooperTex: string;
  cautionEn: string;
  cautionBn: string;
  commonUsesEn: string;
  commonUsesBn: string;
}

// Master Data List with 25+ real garment industry items
export const FABRIC_SEWING_DATABASE: FabricSewingSpec[] = [
  // KNIT FABRICS
  {
    id: 'single-jersey-light',
    category: 'knit',
    nameEn: 'Single Jersey (Lightweight)',
    nameBn: 'সিঙ্গেল জার্সি (হালকা টি-শার্ট নিট)',
    weightGsm: '120 - 150 GSM',
    descriptionEn: 'Basic T-shirts, tank tops, innerwear, lightweight knits',
    descriptionBn: 'বেসিক টি-শার্ট, ট্যাংক টপ, ইনারওয়্যার, হালকা নিট পোশাক',
    machineTypeEn: '4-Thread Overlock / Single Needle Lockstitch / Flatlock',
    machineTypeBn: '৪-থ্রেড ওভারলক / প্লেইন লকস্টিচ / ফ্ল্যাটলক',
    machineModelClass: 'Juki MO-6814S / MF-7923 / DDL-9000C',
    needleMetric: 70,
    needleSinger: 10,
    needlePoint: 'SES',
    needlePointDescEn: 'Small Ball Point (prevents yarn severance & holes)',
    needlePointDescBn: 'স্মল বল পয়েন্ট (সুতা না কেটে ফাঁক দিয়ে যায়, কাপড়ে ছিদ্র হয় না)',
    needleSystem: 'DC×27 (Overlock) / UY 128 GAS (Flatlock) / DB×1 (SNLS)',
    stitchTypeEn: '4-Thread Overlock (Main) & 2/3 Needle Bottom Hem',
    stitchTypeBn: '৪-থ্রেড ওভারলক (জয়েন্ট) এবং বটম/স্লিভ ফ্ল্যাটলক হ্যাম',
    isoStitchCode: 'ISO 514 (Join) / ISO 602 (Hem)',
    spiMin: 12,
    spiMax: 14,
    threadNeedleTex: 'Tex 24 / Tex 27',
    threadNeedleTicket: 'Ticket 120 / 100',
    threadLooperTex: 'Tex 18 - 24 Textured / Wooly Poly',
    cautionEn: 'Never use sharp R point; sharp needles cut yarn loops causing holes after washing.',
    cautionBn: 'কখনোই ধারালো R পয়েন্ট নিডেল ব্যবহার করবেন না; এতে সুতা কেটে ওয়াশের পর ছিদ্র দেখা দেবে।',
    commonUsesEn: 'T-shirt side seam, shoulder seam, bottom & sleeve hem',
    commonUsesBn: 'টি-শার্ট সাইড সিম, শোল্ডার জয়েন্ট, বটম ও স্লিভ হ্যাম'
  },
  {
    id: 'single-jersey-medium',
    category: 'knit',
    nameEn: 'Single Jersey (Medium Weight)',
    nameBn: 'সিঙ্গেল জার্সি (মাঝারি ওজনের নিট)',
    weightGsm: '160 - 190 GSM',
    descriptionEn: 'Standard premium T-shirts, polo shirts, children knits',
    descriptionBn: 'স্ট্যান্ডার্ড এক্সপোর্ট টি-শার্ট, পলো শার্ট, বেবি নিট আইটেম',
    machineTypeEn: '4-Thread Overlock / Flatlock Cylinder Bed',
    machineTypeBn: '৪-থ্রেড ওভারলক / সিলিন্ডার বেড ফ্ল্যাটলক',
    machineModelClass: 'Pegasus M900 / Juki MO-6714 / Pegasus W500',
    needleMetric: 75,
    needleSinger: 11,
    needlePoint: 'SES',
    needlePointDescEn: 'Small Ball Point',
    needlePointDescBn: 'স্মল বল পয়েন্ট (SES)',
    needleSystem: 'DC×27 / UY 128 GAS / DB×1',
    stitchTypeEn: '4-Thread Mock Safety Stitch & Coverstitch',
    stitchTypeBn: '৪-থ্রেড মক সেফটি স্টিচ ও কভারস্টিচ',
    isoStitchCode: 'ISO 514 / ISO 602',
    spiMin: 12,
    spiMax: 14,
    threadNeedleTex: 'Tex 24',
    threadNeedleTicket: 'Ticket 120',
    threadLooperTex: 'Tex 24 Textured Polyester',
    cautionEn: 'Ensure differential feed is adjusted properly to prevent wavy edges (stretched seams).',
    cautionBn: 'ডিফারেন্সিয়াল ফিড সঠিক রাখুন যাতে সেলাইয়ের প্রান্তে ঢেউ বা ওয়েভি ভাব না আসে।',
    commonUsesEn: 'Side seams, neck rib attachment, sleeve hem',
    commonUsesBn: 'টি-শার্টের সাইড সিম, নেক রিব জয়েন্ট, বটম হ্যাম'
  },
  {
    id: 'pique-polo',
    category: 'knit',
    nameEn: 'Pique / Honeycomb Knit',
    nameBn: 'পিকুয়ে / হানিকম্ব নিট (পলো শার্ট)',
    weightGsm: '200 - 240 GSM',
    descriptionEn: 'Classic polo shirts, sporty collared shirts, casual tops',
    descriptionBn: 'ক্লাসিক পলো শার্ট, কলার দেওয়া টি-শার্ট, স্পোর্টস টপস',
    machineTypeEn: 'SNLS (Placket) + 4-Thread Overlock + Buttonhole/Attach',
    machineTypeBn: 'প্লেইন লকস্টিচ (প্লাকেট) + ৪-থ্রেড ওভারলক + বাটনহোল',
    machineModelClass: 'Juki DDL-9000C / MO-6814S / LBH-1790S',
    needleMetric: 75,
    needleSinger: 11,
    needlePoint: 'SES',
    needlePointDescEn: 'Small Ball Point (SES)',
    needlePointDescBn: 'স্মল বল পয়েন্ট (SES)',
    needleSystem: 'DB×1 (Lockstitch) / DC×27 (Overlock) / DP×5',
    stitchTypeEn: 'ISO 301 (Placket Box) / ISO 514 (Assembly)',
    stitchTypeBn: 'লকস্টিচ ৩০১ (প্লাকেট বক্স) / ওভারলক ৫১৪ (বডি জয়েন্ট)',
    isoStitchCode: 'ISO 301 / ISO 514',
    spiMin: 11,
    spiMax: 13,
    threadNeedleTex: 'Tex 27 / Tex 24',
    threadNeedleTicket: 'Ticket 100 / 120',
    threadLooperTex: 'Tex 24 Spun Polyester',
    cautionEn: 'Pique fabric has raised texture; placket box corners must use light foot pressure to avoid puckering.',
    cautionBn: 'পিকুয়ে কাপড়ে টেক্সচার থাকায় প্লাকেট কোণায় হালকা প্রেশার ফুট চাপ রাখুন যাতে কুঁচকে না যায়।',
    commonUsesEn: 'Polo collar attach, placket box stitch, side slit reinforcing',
    commonUsesBn: 'পলো কলার জয়েন্ট, প্লাকেট বক্স স্টিচ, সাইড স্লিট রিইনফোর্সিং'
  },
  {
    id: 'rib-knit',
    category: 'knit',
    nameEn: '1x1 & 2x2 Rib Knit',
    nameBn: '১×১ ও ২×২ রিব নিট (নেক ও কাফ)',
    weightGsm: '200 - 280 GSM',
    descriptionEn: 'Neckbands, cuffs, waistbands, body-con rib sweaters',
    descriptionBn: 'টি-শার্ট ও সোয়েটারের নেক রিব, কাফ, ওয়েস্টব্যান্ড',
    machineTypeEn: '4-Thread Overlock with Elastic / Rib Attaching Guide',
    machineTypeBn: '৪-থ্রেড ওভারলক (রিব রোলার / ফিডার সহ)',
    machineModelClass: 'Pegasus EXT5200 / Juki MO-6814S',
    needleMetric: 75,
    needleSinger: 11,
    needlePoint: 'SUK',
    needlePointDescEn: 'Medium Ball Point (moves heavy loops aside smoothly)',
    needlePointDescBn: 'মাঝারি বল পয়েন্ট (ভারী লুপ সহজে অতিক্রম করে)',
    needleSystem: 'DC×27 / B27',
    stitchTypeEn: '4-Thread Overlock (High Stretch)',
    stitchTypeBn: '৪-থ্রেড ওভারলক (উচ্চ স্থিতিস্থাপকতা)',
    isoStitchCode: 'ISO 514',
    spiMin: 12,
    spiMax: 14,
    threadNeedleTex: 'Tex 24',
    threadNeedleTicket: 'Ticket 120',
    threadLooperTex: 'Tex 18 - 24 Textured Microfiber Poly',
    cautionEn: 'High elasticity requires looper thread to be soft textured poly; maintain negative differential feed if needed.',
    cautionBn: 'অধিক ইলাস্টিসিটির কারণে লুপারে টেক্সচার্ড সুতা ব্যবহার করুন; নেক ব্যান্ড যেন কুঁচকে না বড় হয়ে যায়।',
    commonUsesEn: 'Neckband joint, sleeve cuff joint, bottom band rib',
    commonUsesBn: 'নেক রিব সেলাই, স্লিভ কাফ এবং নিচের রিব জয়েন্ট'
  },
  {
    id: 'french-terry-fleece',
    category: 'knit',
    nameEn: 'French Terry & Sweatshirt Fleece',
    nameBn: 'ফ্রেঞ্চ টেরি ও সোয়েটশার্ট ফ্লিস নিট',
    weightGsm: '280 - 360 GSM',
    descriptionEn: 'Hoodies, sweatshirts, sweatpants, winter jogging suits',
    descriptionBn: 'হুডি, সোয়েটশার্ট, ট্রাউজার, শীতকালীন জগিং সুট',
    machineTypeEn: '4-Thread Heavy Overlock & 3-Needle Top & Bottom Flatlock',
    machineTypeBn: '৪-থ্রেড হেভি ওভারলক ও ৩-নিডেল কভারস্টিচ / ফ্ল্যাটলক',
    machineModelClass: 'Juki MO-6914R / MF-7923 / Yamato FD-62',
    needleMetric: 80,
    needleSinger: 12,
    needlePoint: 'SUK',
    needlePointDescEn: 'Medium Ball Point (SUK)',
    needlePointDescBn: 'মিডিয়াম বল পয়েন্ট (SUK)',
    needleSystem: 'DC×27 / UY 128 GAS / DP×5',
    stitchTypeEn: '4-Thread Overlock & 5-Thread Flatlock Topstitch',
    stitchTypeBn: '৪-থ্রেড ওভারলক ও ৫-থ্রেড ফ্ল্যাটলক টপস্টিচ',
    isoStitchCode: 'ISO 514 / ISO 605',
    spiMin: 10,
    spiMax: 12,
    threadNeedleTex: 'Tex 30 / Tex 40',
    threadNeedleTicket: 'Ticket 80 / 100',
    threadLooperTex: 'Tex 27 - 35 Spun / Textured Poly',
    cautionEn: 'Thick cross-seams (kangaroo pocket corners, hood crossover) may cause skipped stitches; use needle with reinforced blade.',
    cautionBn: 'হুডির ক্যাঙ্গারু পকেট বা ক্রস-সিমে নিডেল বাঁকা হয়ে স্টিচ স্কিপ হতে পারে; সার্ভ ৭ বা শক্ত ব্লেডের নিডেল ব্যবহার করুন।',
    commonUsesEn: 'Hoodie side seam, kangaroo pocket topstitch, raglan seam',
    commonUsesBn: 'হুডি সাইড সিম, ক্যাঙ্গারু পকেট জয়েন্ট, র‍্যাগলান শোল্ডার'
  },
  {
    id: 'polar-fleece',
    category: 'knit',
    nameEn: 'Polar Fleece / Brushed Microfleece',
    nameBn: 'পোলার ফ্লিস / ব্রাশড মাইক্রোফ্লিস',
    weightGsm: '300 - 400 GSM',
    descriptionEn: 'Winter thermal jackets, fleece vests, blankets, outdoor gear',
    descriptionBn: 'উইন্টার জ্যাকেট, ফ্লিস ভেস্ট, কম্বল, কোল্ড ওয়েদার পোশাক',
    machineTypeEn: 'Flat Seamer (4-Needle 6-Thread) or 4-Thread Overlock',
    machineTypeBn: 'ফ্ল্যাট সিমার (৪-নিডেল ৬-থ্রেড) অথবা ৪-থ্রেড ওভারলক',
    machineModelClass: 'Yamato FD-62SD / Juki MO-6914',
    needleMetric: 85,
    needleSinger: 13,
    needlePoint: 'SUK',
    needlePointDescEn: 'Medium Ball Point (SUK)',
    needlePointDescBn: 'মিডিয়াম বল পয়েন্ট (SUK)',
    needleSystem: 'FL×118GCS (Flat seamer) / DC×27 (Overlock)',
    stitchTypeEn: 'Flatlock 4-Needle 6-Thread / ISO 607',
    stitchTypeBn: 'ফ্ল্যাটলক ৪-নিডেল ৬-থ্রেড / ISO ৬০৭',
    isoStitchCode: 'ISO 607 / ISO 514',
    spiMin: 9,
    spiMax: 11,
    threadNeedleTex: 'Tex 30',
    threadNeedleTicket: 'Ticket 80',
    threadLooperTex: 'Tex 24 - 30 Textured Poly',
    cautionEn: 'High pile thickness requires light presser foot pressure to prevent fabric flattening and burn marks.',
    cautionBn: 'কাপড়ের পাইল বেশি হওয়ায় প্রেশার ফুট চাপ হালকা রাখুন যাতে পাইল চ্যাপ্টা বা দাগ না পড়ে।',
    commonUsesEn: 'Full zip jacket assembly, raglan armholes, pocket inserts',
    commonUsesBn: 'জ্যাকেট অ্যাসেম্বলি, র‍্যাগলান স্লিভ, পকেট ইনসার্ট'
  },

  // STRETCH / LYCRA FABRICS
  {
    id: 'lycra-activewear',
    category: 'stretch',
    nameEn: 'Lycra / Spandex Activewear (4-Way Stretch)',
    nameBn: 'লাইক্রা / স্প্যান্ডেক্স অ্যাক্টিভওয়্যার (৪-ওয়ে স্ট্রেচ)',
    weightGsm: '180 - 260 GSM',
    descriptionEn: 'Leggings, yoga pants, bicycle shorts, athletic swimwear',
    descriptionBn: 'লেগিংস, ইয়োগা প্যান্ট, সাইক্লিং শর্টস, সুইমস্যুট',
    machineTypeEn: '4-Needle 6-Thread Flat Seamer / Flatlock',
    machineTypeBn: '৪-নিডেল ৬-থ্রেড ফ্ল্যাট সিমার / ফ্ল্যাটলক',
    machineModelClass: 'Yamato FD-62 / Juki MF-7923 / Union Special 36200',
    needleMetric: 70,
    needleSinger: 10,
    needlePoint: 'SES',
    needlePointDescEn: 'Small Ball Point or SKF (Super Stretch)',
    needlePointDescBn: 'স্মল বল পয়েন্ট বা সুপার স্ট্রেচ (SKF/SES)',
    needleSystem: 'FL×118GCS / UY 128 GAS / DC×27',
    stitchTypeEn: 'Flatlock 4-Needle 6-Thread Flat Seam',
    stitchTypeBn: 'ফ্ল্যাটলক ৪-নিডেল ৬-থ্রেড চেপটানো চ্যাপ্টা সিম',
    isoStitchCode: 'ISO 607 / ISO 605',
    spiMin: 12,
    spiMax: 15,
    threadNeedleTex: 'Tex 24 Polyester Core Spun',
    threadNeedleTicket: 'Ticket 120',
    threadLooperTex: 'Wooly Nylon / Textured Microfiber Tex 18-24',
    cautionEn: 'Standard needles will break elastane filaments causing laddering/runs. Use coated ball-point needles.',
    cautionBn: 'সাধারণ নিডেল দিয়ে সেলাই করলে ভেতরের ইলাস্টেন সুতা কেটে রান/মই হয়ে কাপড় নষ্ট হবে। বলপয়েন্ট মাস্ট।',
    commonUsesEn: 'Inseam flat joining, gusset attachment, elasticated waistband',
    commonUsesBn: 'লেগিংস ইনসিম জোড়া, গ্যাসেট এটাচমেন্ট, ইলাস্টিক কোমর'
  },

  // WOVEN FABRICS
  {
    id: 'poplin-shirting',
    category: 'woven',
    nameEn: 'Cotton Poplin & Voile (Lightweight Woven)',
    nameBn: 'কটন পপলিন ও ভয়েল (হালকা ওভেন শার্ট)',
    weightGsm: '100 - 130 GSM',
    descriptionEn: 'Formal dress shirts, lightweight blouses, sleepwear, boxers',
    descriptionBn: 'ফর্মাল শার্ট, ব্লাউজ, স্লিপওয়্যার, লাইটওয়েট ওভেন ড্রেস',
    machineTypeEn: 'Single Needle Lockstitch (SNLS) with Drop Feed',
    machineTypeBn: 'প্লেইন সিঙ্গেল নিডেল লকস্টিচ (ড্রপ ফিড)',
    machineModelClass: 'Juki DDL-9000C / Brother S-7200C',
    needleMetric: 75,
    needleSinger: 11,
    needlePoint: 'R',
    needlePointDescEn: 'Regular Round Point (Set)',
    needlePointDescBn: 'রেগুলার রাউন্ড পয়েন্ট (R/Set - ওভেনের আদর্শ পয়েন্ট)',
    needleSystem: 'DB×1 (16×231) / 134',
    stitchTypeEn: 'Single Needle Lockstitch',
    stitchTypeBn: 'প্লেইন লকস্টিচ (ISO ৩০১)',
    isoStitchCode: 'ISO 301',
    spiMin: 14,
    spiMax: 16,
    threadNeedleTex: 'Tex 24 / Tex 21',
    threadNeedleTicket: 'Ticket 120 / 140',
    threadLooperTex: 'Tex 21 - 24 Poly/Poly Core',
    cautionEn: 'Tightly woven poplin is prone to tension puckering; use light tension and small needle hole throat plate.',
    cautionBn: 'টাইট ওভেন পপলিনে টেনশন পাকারিং বেশি হয়; নিডেল প্লেটের ছিদ্র ছোট রাখুন এবং টেনশন হালকা রাখুন।',
    commonUsesEn: 'Collar stitching, cuff assembly, front placket topstitch',
    commonUsesBn: 'শার্টের কলার স্টিচ, কাফ জয়েন্ট, ফ্রন্ট প্লাকেট টপস্টিচ'
  },
  {
    id: 'oxford-twill-medium',
    category: 'woven',
    nameEn: 'Oxford & Medium Twill Shirting',
    nameBn: 'অক্সফোর্ড ও মিডিয়াম টুইল শার্ট ফেব্রিক',
    weightGsm: '140 - 180 GSM',
    descriptionEn: 'Casual Oxford shirts, school uniforms, hospital scrubs',
    descriptionBn: 'ক্যাজুয়াল অক্সফোর্ড শার্ট, ইউনিফর্ম, হাসপাতাল স্ক্রাব',
    machineTypeEn: 'SNLS / 5-Thread Safety Stitch (Inseam)',
    machineTypeBn: 'প্লেইন লকস্টিচ / ৫-থ্রেড সেফটি স্টিচ',
    machineModelClass: 'Juki DDL-8700 / Juki MO-6816S',
    needleMetric: 80,
    needleSinger: 12,
    needlePoint: 'R',
    needlePointDescEn: 'Regular Round Point (R)',
    needlePointDescBn: 'রেগুলার রাউন্ড পয়েন্ট (R)',
    needleSystem: 'DB×1 / 134',
    stitchTypeEn: 'Lockstitch ISO 301 / Safety Stitch ISO 516',
    stitchTypeBn: 'লকস্টিচ ৩০১ / সেফটি স্টিচ ৫১৬',
    isoStitchCode: 'ISO 301 / ISO 516',
    spiMin: 12,
    spiMax: 14,
    threadNeedleTex: 'Tex 27',
    threadNeedleTicket: 'Ticket 100',
    threadLooperTex: 'Tex 24 - 27 Core Spun Poly',
    cautionEn: 'Match needle size to yarn thickness; needle larger than #12 causes noticeable needle hole marks.',
    cautionBn: '১২ নাম্বারের বড় নিডেল ব্যবহার করলে কাপড়ে স্পষ্ট সুইয়ের ছিদ্রের দাগ থেকে যাবে।',
    commonUsesEn: 'Shirt yoke, side seam, pocket attach, armhole join',
    commonUsesBn: 'শার্টের ইয়োক, সাইড সিম, পকেট বসানো, আর্মহোল জয়েন্ট'
  },
  {
    id: 'twill-chino-trouser',
    category: 'woven',
    nameEn: 'Cotton Twill & Chino Bottoms',
    nameBn: 'কটন টুইল ও চিনো ট্রাউজার (প্যান্ট)',
    weightGsm: '220 - 280 GSM',
    descriptionEn: 'Chino pants, cargo shorts, safari jackets, workwear',
    descriptionBn: 'চিনো প্যান্ট, কার্গো শর্টস, কটন ট্রাউজার, ওয়ার্কওয়্যার',
    machineTypeEn: 'SNLS + DNLS + 5-Thread Overlock + Chainstitch FOA',
    machineTypeBn: 'লকস্টিচ + ডাবল নিডেল + ৫-থ্রেড সেফটি + চেইনস্টিচ',
    machineModelClass: 'Juki LH-3568 / MO-6816S / MS-1261',
    needleMetric: 90,
    needleSinger: 14,
    needlePoint: 'R',
    needlePointDescEn: 'Regular Round Point or SERV 7',
    needlePointDescBn: 'রেগুলার রাউন্ড পয়েন্ট অথবা সার্ভ ৭ (SERV 7)',
    needleSystem: 'DP×5 (134) / DB×1',
    stitchTypeEn: 'ISO 301 / ISO 401 (Chainstitch) / ISO 516',
    stitchTypeBn: 'লকস্টিচ ৩০১ / চেইনস্টিচ ৪০১ / ৫-থ্রেড ৫১৬',
    isoStitchCode: 'ISO 301 / ISO 401 / ISO 516',
    spiMin: 10,
    spiMax: 12,
    threadNeedleTex: 'Tex 40 / Tex 50',
    threadNeedleTicket: 'Ticket 75 / 60',
    threadLooperTex: 'Tex 30 - 40 Polyester Spun',
    cautionEn: 'Thick belt loop bartacking requires #14 or #16 needle to avoid deflection and breakage.',
    cautionBn: 'বেল্ট লুপ বারট্যাকে নিডেল ভেঙে যাওয়া রোধ করতে ১৪ বা ১৬ নাম্বার নিডেল নিশ্চিত করুন।',
    commonUsesEn: 'Inseam lap seam, fly front zipper, waistband attach, welt pocket',
    commonUsesBn: 'প্যান্টের ইনসিম, ফ্লাই জিপার, কোমর বেল্ট জয়েন্ট, ব্যাক পকেট'
  },
  {
    id: 'canvas-duck-heavy',
    category: 'woven',
    nameEn: 'Heavy Canvas & Duck Cloth',
    nameBn: 'হেভি ক্যানভাস ও ডাক ফেব্রিক (মোটা ওভেন)',
    weightGsm: '320 - 420 GSM',
    descriptionEn: 'Field jackets, heavy work overalls, canvas tote bags, apron',
    descriptionBn: 'ফিল্ড জ্যাকেট, হেভি ওভারঅল, ক্যানভাস ব্যাগ, অ্যাপ্রন',
    machineTypeEn: 'Heavy Duty Lockstitch with Walking Foot (Compound Feed)',
    machineTypeBn: 'হেভি ডিউটি ওয়াকিং ফুট লকস্টিচ (কম্পাউন্ড ফিড)',
    machineModelClass: 'Juki DNU-1541 / Seiko STH-8BLD',
    needleMetric: 100,
    needleSinger: 16,
    needlePoint: 'R',
    needlePointDescEn: 'Heavy Round Point / SERV 7',
    needlePointDescBn: 'হেভি রাউন্ড পয়েন্ট অথবা সার্ভ ৭',
    needleSystem: '135×17 (DP×17)',
    stitchTypeEn: 'Lockstitch ISO 301 (Heavy Duty)',
    stitchTypeBn: 'লকস্টিচ ৩০১ (হেভি ডিউটি)',
    isoStitchCode: 'ISO 301',
    spiMin: 8,
    spiMax: 10,
    threadNeedleTex: 'Tex 60 / Tex 80',
    threadNeedleTicket: 'Ticket 50 / 40',
    threadLooperTex: 'Tex 50 - 60 Poly Core',
    cautionEn: 'Requires walking foot machine to feed heavy plies without slippage or unequal feed.',
    cautionBn: 'সাধারণ ড্রপ ফিডে কাপড় আটকে যেতে পারে; ওয়াকিং ফুট বা কম্পাউন্ড ফিড মেশিন আবশ্যক।',
    commonUsesEn: 'Stress seams, topstitch, heavy straps, pocket attachments',
    commonUsesBn: 'মেইন লোড-বেয়ারিং সিম, ব্যাগ স্ট্র্যাপ, প্যাচ পকেট'
  },
  {
    id: 'corduroy-fabric',
    category: 'woven',
    nameEn: 'Corduroy (Pinwale & Thick Wale)',
    nameBn: 'কর্ডুরয় ফেব্রিক (পিনওয়েল ও চওড়া কর্ড)',
    weightGsm: '240 - 320 GSM',
    descriptionEn: 'Corduroy trousers, overshirts, vintage jackets, skirts',
    descriptionBn: 'কর্ডুরয় প্যান্ট, জ্যাকেট, ওভারশার্ট, স্কার্ট',
    machineTypeEn: 'SNLS with Walking Foot / 5-Thread Overlock',
    machineTypeBn: 'ওয়াকিং ফুট লকস্টিচ / ৫-থ্রেড ওভারলক',
    machineModelClass: 'Juki DU-1181N / MO-6816S',
    needleMetric: 90,
    needleSinger: 14,
    needlePoint: 'R',
    needlePointDescEn: 'Regular Round Point',
    needlePointDescBn: 'রেগুলার রাউন্ড পয়েন্ট (R)',
    needleSystem: 'DB×1 / DP×5',
    stitchTypeEn: 'ISO 301 / ISO 516',
    stitchTypeBn: 'লকস্টিচ ৩০১ / সেফটি স্টিচ ৫১৬',
    isoStitchCode: 'ISO 301 / ISO 516',
    spiMin: 10,
    spiMax: 12,
    threadNeedleTex: 'Tex 40',
    threadNeedleTicket: 'Ticket 75',
    threadLooperTex: 'Tex 30 Spun Poly',
    cautionEn: 'Pile crushes easily under high foot pressure; use velvet or teflon presser foot.',
    cautionBn: 'বেশি চাপে কর্ডুরয়ের খাঁজগুলো নষ্ট হয়ে দাগ পড়ে; টেফলন ফুট ব্যবহার করুন।',
    commonUsesEn: 'Side seams, pocket flaps, collar assembly, cuffs',
    commonUsesBn: 'সাইড সিম, পকেট ফ্ল্যাপ, কলার ও কাফ জয়েন্ট'
  },

  // DENIM JEANS FABRICS
  {
    id: 'denim-light-stretch',
    category: 'denim',
    nameEn: 'Lightweight & Stretch Denim (8 - 10 oz)',
    nameBn: 'লাইটওয়েট ও স্ট্রেচ ডেনিম (৮ - ১০ আউন্স)',
    weightGsm: '270 - 340 GSM',
    weightOz: '8 - 10 oz',
    descriptionEn: 'Ladies jeggings, denim shirts, summer skirts, denim dresses',
    descriptionBn: 'লেডিস জেগিংস, পাতলা ডেনিম শার্ট, সামার স্কার্ট, ফ্রক',
    machineTypeEn: 'SNLS + Feed-Off-Arm (FOA) Chainstitch',
    machineTypeBn: 'লকস্টিচ + ফিড-অফ-আর্ম চেইনস্টিচ',
    machineModelClass: 'Juki DDL-9000C / Juki MS-1261',
    needleMetric: 90,
    needleSinger: 14,
    needlePoint: 'J',
    needlePointDescEn: 'Jeans Point (reinforced slender blade)',
    needlePointDescBn: 'জিন্স পয়েন্ট (মজবুত স্লেন্ডার ব্লেড - কাপড় ভেদ করে সহজে)',
    needleSystem: 'DB×1 / 134-35 (DP×5)',
    stitchTypeEn: 'ISO 301 / ISO 401 (Chainstitch)',
    stitchTypeBn: 'লকস্টিচ ৩০১ / চেইনস্টিচ ৪০১',
    isoStitchCode: 'ISO 301 / ISO 401',
    spiMin: 9,
    spiMax: 11,
    threadNeedleTex: 'Tex 50 / Tex 60',
    threadNeedleTicket: 'Ticket 60 / 50',
    threadLooperTex: 'Tex 40 Core Spun Polyester',
    cautionEn: 'Contains elastane; avoid excessively high temperature needle friction to protect Lycra core.',
    cautionBn: 'ভেতরে লাইক্রা সুতা থাকায় সুই অতিরিক্ত গরম হলে ইলাস্টিক পুড়ে যেতে পারে; নিডেল কুলার রাখুন।',
    commonUsesEn: 'Shirt yoke, front button placket, jeans side seam',
    commonUsesBn: 'শার্টের ফ্রন্ট ও ব্যাক ইয়োক, জিন্স সাইড সিম, হ্যাম'
  },
  {
    id: 'denim-medium-classic',
    category: 'denim',
    nameEn: 'Medium Classic Denim (11 - 13 oz)',
    nameBn: 'মিডিয়াম ক্লাসিক ডেনিম (১১ - ১৩ আউন্স জিন্স)',
    weightGsm: '370 - 440 GSM',
    weightOz: '11 - 13 oz',
    descriptionEn: 'Standard 5-pocket denim jeans, denim trucker jackets',
    descriptionBn: 'স্ট্যান্ডার্ড ৫-পকেট জিন্স প্যান্ট, ডেনিম ট্র্যাকার জ্যাকেট',
    machineTypeEn: 'FOA 3-Needle Lap Seam + Automatic Pocket Setter + Bartack',
    machineTypeBn: 'ফিড-অফ-আর্ম ৩-নিডেল ল্যাপ সিম + অটো পকেট সেটার + বারট্যাক',
    machineModelClass: 'Juki MS-1261 / Brother BAS-311HN / Juki LK-1900BN',
    needleMetric: 100,
    needleSinger: 16,
    needlePoint: 'J',
    needlePointDescEn: 'Jeans Point or SERV 7 (heavy deflection resistant)',
    needlePointDescBn: 'জিন্স পয়েন্ট (J) অথবা সার্ভ ৭ (ভারী সিম পার হতে নিডেল বাঁকা হয় না)',
    needleSystem: '134-35 (DP×5) / 149×1 (FOA)',
    stitchTypeEn: 'ISO 401 (Chainstitch Lap Seam) & ISO 301 (Topstitch)',
    stitchTypeBn: 'চেইনস্টিচ ৪০১ (ইনসিম/ব্যাক ইয়োক) ও লকস্টিচ ৩০১ (টপস্টিচ)',
    isoStitchCode: 'ISO 401 / ISO 301',
    spiMin: 8,
    spiMax: 10,
    threadNeedleTex: 'Tex 60 / Tex 80',
    threadNeedleTicket: 'Ticket 50 / 40 (Topstitch: Tex 105)',
    threadLooperTex: 'Tex 40 - 50 Poly Core Spun',
    cautionEn: 'Thick crossover intersections (yoke over back rise) cause needle deflection; SERV 7 needle is recommended.',
    cautionBn: 'ইয়োক ও ব্যাক রাইজের ৪-৬ স্তরের ক্রস সিমে নিডেল বাঁকা হয়; সার্ভ ৭ নিডেল নিশ্চিত করুন।',
    commonUsesEn: 'Inseam lap seam, back yoke, coin pocket, belt loops',
    commonUsesBn: 'ইনসিম ল্যাপ সিম, ব্যাক ইয়োক, ফ্রন্ট পকেট কার্ভ, কয়েন পকেট'
  },
  {
    id: 'denim-heavy-raw',
    category: 'denim',
    nameEn: 'Heavyweight & Raw Selvedge Denim (14 - 16 oz)',
    nameBn: 'হেভিওয়েট ও র-সেলভেজ ডেনিম (১৪ - ১৬ আউন্স)',
    weightGsm: '475 - 540 GSM',
    weightOz: '14 - 16 oz',
    descriptionEn: 'Heavy raw selvedge jeans, heavy motorcycle denim, heritage jackets',
    descriptionBn: 'হেভি সেলভেজ জিন্স প্যান্ট, বাইকার ডেনিম, প্রিমিয়াম র-ডেনিম জ্যাকেট',
    machineTypeEn: 'Heavy Duty FOA Chainstitch + Heavy Bar Tack + Eyelet Buttonhole',
    machineTypeBn: 'হেভি ডিউটি ফিড-অফ-আর্ম + হেভি বারট্যাক + আইলেট বাটনহোল',
    machineModelClass: 'Juki MS-1261H / LK-1900BN-H / MEB-3200',
    needleMetric: 110,
    needleSinger: 18,
    needlePoint: 'SERV7',
    needlePointDescEn: 'SERV 7 Jeans with reinforced hump blade',
    needlePointDescBn: 'সার্ভ ৭ জিন্স (ব্লেডের পেছনে হাম্প থাকে যা নিডেল ভেঙে যাওয়া রোধ করে)',
    needleSystem: '134-35 CL / 149×1',
    stitchTypeEn: 'ISO 401 / Heavy ISO 301',
    stitchTypeBn: 'চেইনস্টিচ ৪০১ ও হেভি লকস্টিচ ৩০১',
    isoStitchCode: 'ISO 401 / ISO 301',
    spiMin: 7,
    spiMax: 9,
    threadNeedleTex: 'Tex 80 / Tex 105',
    threadNeedleTicket: 'Ticket 40 / 30',
    threadLooperTex: 'Tex 50 - 60 Poly/Poly Core',
    cautionEn: 'Extreme thickness at waistband corners will break needles if machine speed exceeds 2,500 RPM. Lower speed.',
    cautionBn: 'ওয়েস্টব্যান্ড কর্নার ও বেল্ট লুপের মতো জায়গায় মেশিনের গতি ২৫০০ RPM-এর নিচে রাখুন।',
    commonUsesEn: 'Waistband stitch, belt loop bartack, bottom hem chainstitch',
    commonUsesBn: 'কোমর ব্যান্ড, বেল্ট লুপের বারট্যাক, বটম হ্যাম চেইনস্টিচ'
  },

  // DELICATE & SHEER FABRICS
  {
    id: 'chiffon-georgette',
    category: 'delicate',
    nameEn: 'Chiffon & Georgette',
    nameBn: 'শিফন ও জর্জেট (অতি সূক্ষ্ম ফেব্রিক)',
    weightGsm: '40 - 70 GSM',
    descriptionEn: 'Evening gowns, sheer scarves, ruffled blouses, luxury overlays',
    descriptionBn: 'পার্টি ড্রেস, স্কার্ফ, জর্জেট কামিজ, শিফন ব্লাউজ',
    machineTypeEn: 'SNLS with Small Needle Hole + 3-Thread Rolled Hemmer',
    machineTypeBn: 'ছোট হোলের প্লেইন লকস্টিচ + ৩-থ্রেড রোল্ড হ্যামার',
    machineModelClass: 'Juki DDL-9000C (Micro-feed) / Pegasus M900 Rolled Hem',
    needleMetric: 65,
    needleSinger: 9,
    needlePoint: 'SPI',
    needlePointDescEn: 'Slim Acute Point / Microtex (extremely sharp, punctures sheer yarn)',
    needlePointDescBn: 'স্লিম একিউট পয়েন্ট / মাইক্রোটেক্স (অতি ধারালো, নিখুঁত ফাইবার ভেদ করে)',
    needleSystem: 'DB×1 (Nm 65)',
    stitchTypeEn: 'ISO 301 Lockstitch / ISO 504 Rolled Edge Baby Hem',
    stitchTypeBn: 'লকস্টিচ ৩০১ / ৩-থ্রেড রোল্ড বেবি হ্যাম (৫০৪)',
    isoStitchCode: 'ISO 301 / ISO 504',
    spiMin: 15,
    spiMax: 18,
    threadNeedleTex: 'Tex 16 / Tex 18',
    threadNeedleTicket: 'Ticket 180 / 150',
    threadLooperTex: 'Tex 14 - 18 Microfiber Poly',
    cautionEn: 'Standard large needle hole throat plate will swallow sheer fabric into hook! Must use 1.0mm micro-hole needle plate.',
    cautionBn: 'বড় ছিদ্রের নিডেল প্লেট ব্যবহার করলে কাপড় সুইয়ের সাথে ভেতরে ঢুকে আটকে যাবে; ১.০মিমি ছোট ছিদ্রের প্লেট ব্যবহার করুন।',
    commonUsesEn: 'Side seams, baby hem, gathered ruffles, shoulder drape',
    commonUsesBn: 'সাইড সিম, বেবি রোল্ড হ্যাম, গ্যাদারিং রাফল, শোল্ডার ড্র্যাপ'
  },
  {
    id: 'silk-satin',
    category: 'delicate',
    nameEn: 'Pure Silk & Satin / Charmeuse',
    nameBn: 'খাঁটি সিল্ক ও সাটিন / চারমিউজ',
    weightGsm: '80 - 120 GSM',
    descriptionEn: 'Luxury lingerie, silk nightwear, wedding gowns, bridal wear',
    descriptionBn: 'লাক্সারি সিল্ক গাউন, অন্তর্বাস, নাইটি, ব্রাইডাল ওয়্যার',
    machineTypeEn: 'SNLS with Teflon Foot & Fine Drop Feed',
    machineTypeBn: 'টেফলন ফুট ও ফাইন ফিড বিশিষ্ট প্লেইন লকস্টিচ',
    machineModelClass: 'Brother S-7300A / Juki DDL-9000C',
    needleMetric: 70,
    needleSinger: 10,
    needlePoint: 'SPI',
    needlePointDescEn: 'Microtex Sharp (SPI)',
    needlePointDescBn: 'মাইক্রোটেক্স শার্প (SPI - ফাইবার না কেটে সহজে প্রবেশ করে)',
    needleSystem: 'DB×1 / 134',
    stitchTypeEn: 'Single Needle Lockstitch (Fine Seam)',
    stitchTypeBn: 'সিঙ্গেল নিডেল প্লেইন লকস্টিচ',
    isoStitchCode: 'ISO 301',
    spiMin: 14,
    spiMax: 16,
    threadNeedleTex: 'Tex 18 / Tex 21',
    threadNeedleTicket: 'Ticket 150 / 140',
    threadLooperTex: 'Tex 18 Silk-finish Filament Poly',
    cautionEn: 'Pins or blunt needles leave permanent puncture marks on satin; change needle every 4 hours of continuous production.',
    cautionBn: 'সাটিন কাপড়ে সুইয়ের ব্লান্ট দাগ স্থায়ী হয়ে যায়; প্রোডাকশনে প্রতি ৪ ঘণ্টা পর নিডেল চেক/পরিবর্তন করুন।',
    commonUsesEn: 'French seams, bias binding, spaghetti straps, hem finish',
    commonUsesBn: 'ফ্রেঞ্চ সিম, বায়াশ বাইন্ডিং, ফিতা তৈরি, বটম ফিনিশ'
  },

  // TECHNICAL & OUTERWEAR
  {
    id: 'nylon-ripstop-puffer',
    category: 'heavy',
    nameEn: 'Nylon Taffeta & Ripstop (Puffer Jacket)',
    nameBn: 'নাইলন টাফেটা ও রিপস্টপ (পাফার জ্যাকেট)',
    weightGsm: '50 - 80 GSM Shell (+ Polyfill)',
    descriptionEn: 'Down jackets, quilted puffer coats, lightweight windbreakers',
    descriptionBn: 'ডাউন জ্যাকেট, কুইল্টেড পাফার কোট, উইন্ডব্রেকার',
    machineTypeEn: 'Quilting Lockstitch with Walking Foot / Sync Feed',
    machineTypeBn: 'কুইল্টিং লকস্টিচ / সিঙ্ক ফিড প্লেইন মেশিন',
    machineModelClass: 'Juki DLN-9010 / Brother S-7250A',
    needleMetric: 75,
    needleSinger: 11,
    needlePoint: 'SES',
    needlePointDescEn: 'Small Ball Point or Microtex (prevents feather leakage)',
    needlePointDescBn: 'স্মল বল পয়েন্ট বা মাইক্রোটেক্স (ডাউন/পালক বের হওয়া রোধ করে)',
    needleSystem: 'DB×1',
    stitchTypeEn: 'Lockstitch ISO 301',
    stitchTypeBn: 'লকস্টিচ ৩০১ (কুইল্টিং ও জয়েন্ট)',
    isoStitchCode: 'ISO 301',
    spiMin: 11,
    spiMax: 13,
    threadNeedleTex: 'Tex 24 Continuous Filament Poly',
    threadNeedleTicket: 'Ticket 120',
    threadLooperTex: 'Tex 24 Filament Poly',
    cautionEn: 'Needle friction can melt synthetic nylon shell; use silicone needle lubricant or titanium coated needle.',
    cautionBn: 'সুই গরম হয়ে নাইলন গলে যেতে পারে; নিডেলে সিলিকন লুব্রিকেন্ট বা টাইটেনিয়াম নিডেল ব্যবহার করুন।',
    commonUsesEn: 'Quilting chambers, zipper attachment, hood seam',
    commonUsesBn: 'কুইল্টিং চেম্বার, জিপার জয়েন্ট, হুড অ্যাসেম্বলি'
  },
  {
    id: 'wool-melton-coat',
    category: 'heavy',
    nameEn: 'Wool Melton & Heavy Overcoat Fabric',
    nameBn: 'উল মেল্টন ও ওভারকোট ফেব্রিক (ভারী শীতবস্ত্র)',
    weightGsm: '450 - 650 GSM',
    descriptionEn: 'Winter trench coats, tailored wool suits, pea coats',
    descriptionBn: 'উইন্টার ট্রাঞ্চ কোট, ভারী উলের স্যুট, উইন্টার ওভারকোট',
    machineTypeEn: 'Walking Foot Heavy Lockstitch / Edge Basting Machine',
    machineTypeBn: 'ওয়াকিং ফুট হেভি লকস্টিচ / এজ বাস্টিং মেশিন',
    machineModelClass: 'Juki DNU-1541 / DDL-8700H',
    needleMetric: 110,
    needleSinger: 18,
    needlePoint: 'R',
    needlePointDescEn: 'Heavy Round Point (R)',
    needlePointDescBn: 'হেভি রাউন্ড পয়েন্ট (R)',
    needleSystem: '135×17 / DP×17',
    stitchTypeEn: 'Lockstitch ISO 301',
    stitchTypeBn: 'লকস্টিচ ৩০১',
    isoStitchCode: 'ISO 301',
    spiMin: 7,
    spiMax: 9,
    threadNeedleTex: 'Tex 60 / Tex 80',
    threadNeedleTicket: 'Ticket 50 / 40',
    threadLooperTex: 'Tex 50 Poly Core',
    cautionEn: 'Heavy wool requires differential presser foot lift to glide smoothly over bulky lapels.',
    cautionBn: 'ভারী ল্যাপেল ও ফোল্ডের উপর দিয়ে সহজে চলার জন্য ওয়াকিং ফুটের অল্টারনেটিং লিফট প্রয়োজন।',
    commonUsesEn: 'Lapel assembly, shoulder pads insertion, pocket flap',
    commonUsesBn: 'ল্যাপেল সেলাই, শোল্ডার প্যাড বসানো, সাইড পকেট'
  }
];

// ISO Stitch Classification Encyclopedia
export const ISO_STITCH_CLASSES = [
  {
    code: 'ISO 301',
    nameEn: 'Single Needle Lockstitch (SNLS)',
    nameBn: 'সিঙ্গেল নিডেল প্লেইন লকস্টিচ',
    threads: '2 Threads (1 Needle + 1 Bobbin)',
    stretch: 'Low (0 - 5%)',
    security: 'Very High (Does not unravel if trimmed)',
    ratio: '2.5 - 2.8x Seam Length',
    descEn: 'The most universal sewing stitch in garments. Strong, identical look on face and reverse, used on wovens, pockets, plackets and collars.',
    descBn: 'পোশাক শিল্পের সবচেয়ে জনপ্রিয় ও মৌলিক স্টিচ। সামনে এবং পেছনে একই রকম দেখায়। শার্ট, প্যান্ট, পকেট, কলার ও ব্লাউজে ব্যবহৃত হয়।'
  },
  {
    code: 'ISO 401',
    nameEn: 'Single Needle Chainstitch',
    nameBn: 'সিঙ্গেল নিডেল চেইনস্টিচ',
    threads: '2 Threads (1 Needle + 1 Looper)',
    stretch: 'Moderate (10 - 15%)',
    security: 'High (Fast high-speed production)',
    ratio: '4.5 - 5.0x Seam Length',
    descEn: 'Chain formation on underside allows lengthwise elasticity. Key stitch for jeans inseams, side seams, waistbands, and heavy workwear.',
    descBn: 'নিচে শিকলের মতো চেইন তৈরি হয় যা সিমকে লম্বা দিকে টান সহ্য করতে সাহায্য করে। ডেনিম জিন্স ইনসিম, শার্টের সাইড সিম ও ওয়েস্টব্যান্ডে ব্যবহৃত হয়।'
  },
  {
    code: 'ISO 504',
    nameEn: '3-Thread Overedge / Overlock',
    nameBn: '৩-থ্রেড ওভারলক (এজ ক্লিনিং)',
    threads: '3 Threads (1 Needle + 2 Loopers)',
    stretch: 'High (20 - 30%)',
    security: 'Moderate (Trim & neat edge)',
    ratio: '12 - 14x Seam Length',
    descEn: 'Trims raw fabric edge while wrapping thread around it. Used to finish edges of woven garments or join lightweight knit pieces.',
    descBn: 'কাপড়ের বাড়তি সুতা কেটে ফেলে চারপাশ ঘিরে সেলাই দেয়। ওভেনের প্রান্ত লক করতে এবং পাতলা নিট ও শাড়ির ফলসে ব্যবহৃত হয়।'
  },
  {
    code: 'ISO 514',
    nameEn: '4-Thread Overlock (Mock Safety)',
    nameBn: '৪-থ্রেড ওভারলক (নিটের প্রধান স্টিচ)',
    threads: '4 Threads (2 Needles + 2 Loopers)',
    stretch: 'High (25 - 35%)',
    security: 'Very High (Two needles ensure safety)',
    ratio: '14 - 17x Seam Length',
    descEn: 'The golden standard stitch for T-shirts, polo shirts, and knitwear. Provides strong join plus overedge trimming in a single pass.',
    descBn: 'টি-শার্ট, পলো শার্ট ও নিট পোশাকের মূল ভিত্তি। এক পাশ দিয়ে কাপড় কেটে ফেলে এবং দুটি নিডেল দিয়ে অতিরিক্ত মজবুত জয়েন্ট নিশ্চিত করে।'
  },
  {
    code: 'ISO 516',
    nameEn: '5-Thread True Safety Stitch',
    nameBn: '৫-থ্রেড ট্রু সেফটি স্টিচ',
    threads: '5 Threads (2 Needles + 3 Loopers)',
    stretch: 'Moderate (Chain + Overlock combo)',
    ratio: '16 - 19x Seam Length',
    descEn: 'Combines a 401 chainstitch seam line with a 504 overedge overlock. Essential for woven trousers, uniforms, and dress shirts.',
    descBn: 'একই সাথে ৩-থ্রেড ওভারলক এবং সমান্তরালে একটি শক্তিশালী চেইনস্টিচ দেয়। ওভেন প্যান্টের সাইড সিম, শার্ট ও ইউনিফর্ম তৈরিতে ব্যবহৃত হয়।'
  },
  {
    code: 'ISO 602',
    nameEn: '2-Needle 4-Thread Coverstitch / Flatlock',
    nameBn: '২-নিডেল ৪-থ্রেড কভারস্টিচ (বটম হ্যাম)',
    threads: '4 Threads (2 Needles + 1 Looper + 1 Spreader)',
    stretch: 'Very High (30 - 45%)',
    security: 'High (Flat elastic finish)',
    ratio: '15 - 18x Seam Length',
    descEn: 'Two parallel needle rows on top with looper web beneath. Standard stitch for T-shirt bottom hem and sleeve hem.',
    descBn: 'উপরে দুটি সমান্তরাল নিডেল লাইন এবং নিচে চ্যাপ্টা জালের মতো লুপ। টি-শার্টের নিচের হ্যাম ও হাতার হ্যামে অপরিহার্য।'
  },
  {
    code: 'ISO 605',
    nameEn: '3-Needle 5-Thread Flatlock Coverstitch',
    nameBn: '৩-নিডেল ৫-থ্রেড টপ অ্যান্ড বটম কভারস্টিচ',
    threads: '5 Threads (3 Needles + 1 Looper + 1 Top Spreader)',
    stretch: 'Extreme (40 - 50%)',
    security: 'Ultra High (Heavy duty athletic)',
    ratio: '18 - 22x Seam Length',
    descEn: 'Features top and bottom decorative thread cover. Ideal for activewear, sportswear, underwear flat joints, and decorative fleece seams.',
    descBn: 'উপরে এবং নিচে উভয় দিকেই আলংকারিক সুতার কভার থাকে। স্পোর্টসওয়্যার, অ্যাক্টিভওয়্যার, লেগিংস এবং ফ্লিস হুডির সিমে ব্যবহৃত হয়।'
  }
];

// Sewing Defect Solutions
export const SEWING_DEFECT_SOLUTIONS = [
  {
    defectEn: 'Needle Cut / Fabric Holes (কাপড়ে ছিদ্র হওয়া)',
    defectBn: 'নিডেল কাট / সেলাইয়ের পর কাপড়ে ছোট ছোট ছিদ্র বা সুতা ছিঁড়ে যাওয়া',
    symptom: 'Small perforations or runs appear along the seam line, especially visible after washing.',
    causes: [
      'Using a sharp (R) point needle on knit fabrics instead of a ball point (SES/SUK).',
      'Needle size too thick for fabric weight (e.g. using #14 on 130 GSM jersey).',
      'Burred or damaged needle tip piercing through yarns instead of parting them.',
      'Dry fabric with zero moisture or missing silicone softener during finishing.'
    ],
    solutions: [
      'Switch immediately to SES (Small Ball Point) or SUK needle.',
      'Downsize needle: use Metric 70 (#10) for light jersey, Metric 75 (#11) for medium.',
      'Inspect needle tip under magnifying glass and replace damaged needles immediately.',
      'Check fabric finishing and apply needle lubricant if necessary.'
    ]
  },
  {
    defectEn: 'Skipped Stitches (স্টিচ স্কিপ হওয়া / সেলাই বাদ পড়া)',
    defectBn: 'সেলাই বাদ পড়া বা স্টিচ স্কিপ হওয়া (সুতা না ধরা)',
    symptom: 'Gaps along the seam where needle penetrated but no loop was formed or caught by hook/looper.',
    causes: [
      'Needle deflected (bent) when traversing thick cross-seams or pocket corners.',
      'Clearance between needle and hook point/looper too large (should be 0.05 - 0.1 mm).',
      'Needle inserted backwards or at wrong height/timing.',
      'High needle temperature causing synthetic thread melting.'
    ],
    solutions: [
      'Use SERV 7 needle with reinforced blade hump to prevent needle deflection.',
      'Readjust needle-to-rotary hook / looper clearance to factory spec (0.05mm).',
      'Ensure needle long groove faces the thread feeding direction and eye height is aligned.',
      'Reduce machine speed when crossing thick bulk seams.'
    ]
  },
  {
    defectEn: 'Seam Puckering (সিম কুঁচকে যাওয়া / পাকারিং)',
    defectBn: 'সিম কুঁচকে যাওয়া বা সেলাইয়ের পাশে ঢেউ খেলানো (পাকারিং)',
    symptom: 'Wrinkles, waves, or gathered ripples forming along the seam line.',
    causes: [
      'Thread tension too tight (Tension puckering).',
      'Needle too thick causing structural jamming of warp/weft yarns.',
      'Differential feed set improperly (Feed puckering on stretch fabrics).',
      'Unequal ply feeding by operator pulling or holding back fabric.'
    ],
    solutions: [
      'Loosen top tension and bobbin tension to lowest workable balance.',
      'Downsize needle to finest size possible (e.g. #9 or #10 on poplin/chiffon).',
      'Adjust differential feed lever on overlock/flatlock to match knit stretch.',
      'Check presser foot pressure; reduce pressure to prevent fabric dragging.'
    ]
  },
  {
    defectEn: 'Needle Breakage (নিডেল ঘন ঘন ভেঙে যাওয়া)',
    defectBn: 'সুই বা নিডেল ভেঙে যাওয়া',
    symptom: 'Needle snaps during high speed operation or upon encountering bulk intersections.',
    causes: [
      'Needle too thin for fabric thickness (e.g. using #11 on 14 oz raw denim).',
      'Operator pulling fabric forcefully while sewing, causing needle to strike needle plate.',
      'Needle plate hole too small or damaged with burrs.',
      'Timing out of sync between needle bar and rotary hook.'
    ],
    solutions: [
      'Match needle size to fabric: use #16 - #18 on denim and heavy canvas.',
      'Train operator to let feed dogs drive the fabric without manual pulling.',
      'Replace chipped needle plates and ensure needle enters center of hole.',
      'Check hook timing and guard clearance.'
    ]
  },
  {
    defectEn: 'Thread Breakage (সুতা কেটে যাওয়া / ছিঁড়ে যাওয়া)',
    defectBn: 'সেলাই চলার সময় সুইয়ের সুতা ঘন ঘন কেটে যাওয়া',
    symptom: 'Machine stops frequently due to severed top thread or looper thread.',
    causes: [
      'Thread too thick for needle eye (Thread must fill maximum 40% of needle eye).',
      'Rough burrs on thread guides, tensions discs, or hook point.',
      'Extreme needle heat melting polyester thread at speeds >4000 RPM.',
      'Thread wound unevenly or tangled on thread stand cones.'
    ],
    solutions: [
      'Verify Needle Eye to Thread Tex pairing: e.g. Tex 24 requires Metric 70-75 needle.',
      'Polish hook point and replace grooved thread guides with ceramic eyelets.',
      'Install needle cooler air-jet or apply silicone needle thread lubricant.',
      'Check thread stand path and use thread nets for smooth feeding.'
    ]
  }
];

export const MachineNeedleReference: React.FC<MachineNeedleReferenceProps> = ({
  lang,
  initialTimingId,
}) => {
  // Navigation sub-tabs within this view
  const [subTab, setSubTab] = useState<
    | 'recommender'
    | 'database'
    | 'iso-stitches'
    | 'troubleshoot'
    | 'thread-calc'
    | 'timing-parts'
    | 'machines-feet'
  >(initialTimingId ? 'timing-parts' : 'recommender');

  useEffect(() => {
    if (initialTimingId) {
      setSubTab('timing-parts');
    }
  }, [initialTimingId]);

  // Interactive Recommender selections
  const [selectedCategory, setSelectedCategory] = useState<FabricCategory>('knit');
  const [selectedFabricId, setSelectedFabricId] = useState<string>('single-jersey-light');
  const [selectedOperation, setSelectedOperation] = useState<string>('all');
  const [customGsm, setCustomGsm] = useState<number>(150);

  // Search & Filter for Master Database
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dbCategoryFilter, setDbCategoryFilter] = useState<FabricCategory>('all');

  // Thread Calculator state
  const [seamLengthInches, setSeamLengthInches] = useState<number>(30);
  const [calcSpi, setCalcSpi] = useState<number>(12);
  const [calcStitchCode, setCalcStitchCode] = useState<string>('ISO 514');
  const [garmentQuantity, setGarmentQuantity] = useState<number>(100);

  // Filter fabrics for recommender dropdown
  const filteredCategoryFabrics = useMemo(() => {
    return FABRIC_SEWING_DATABASE.filter(f => f.category === selectedCategory);
  }, [selectedCategory]);

  // Selected Active Spec for Recommender
  const activeSpec = useMemo(() => {
    const found = FABRIC_SEWING_DATABASE.find(f => f.id === selectedFabricId);
    return found || FABRIC_SEWING_DATABASE[0];
  }, [selectedFabricId]);

  // Handle category switch
  const handleCategoryChange = (cat: FabricCategory) => {
    setSelectedCategory(cat);
    const firstInCat = FABRIC_SEWING_DATABASE.find(f => f.category === cat);
    if (firstInCat) {
      setSelectedFabricId(firstInCat.id);
    }
  };

  // Filtered master database for search
  const filteredDatabase = useMemo(() => {
    return FABRIC_SEWING_DATABASE.filter(f => {
      const matchCat = dbCategoryFilter === 'all' || f.category === dbCategoryFilter;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchCat;
      const matchText = 
        f.nameEn.toLowerCase().includes(q) ||
        f.nameBn.toLowerCase().includes(q) ||
        f.machineTypeEn.toLowerCase().includes(q) ||
        f.needleSystem.toLowerCase().includes(q) ||
        f.isoStitchCode.toLowerCase().includes(q) ||
        f.needlePoint.toLowerCase().includes(q);
      return matchCat && matchText;
    });
  }, [searchQuery, dbCategoryFilter]);

  // Thread consumption calculation
  const threadEstimate = useMemo(() => {
    // Thread ratios per stitch ISO
    let ratio = 2.8; // default ISO 301
    let needleRatio = 1.4;
    let looperRatio = 1.4;

    if (calcStitchCode === 'ISO 301') {
      ratio = 2.8;
      needleRatio = 1.4;
      looperRatio = 1.4; // Bobbin
    } else if (calcStitchCode === 'ISO 401') {
      ratio = 4.8;
      needleRatio = 1.5;
      looperRatio = 3.3;
    } else if (calcStitchCode === 'ISO 504') {
      ratio = 13.5;
      needleRatio = 2.5;
      looperRatio = 11.0;
    } else if (calcStitchCode === 'ISO 514') {
      ratio = 16.0;
      needleRatio = 4.5;
      looperRatio = 11.5;
    } else if (calcStitchCode === 'ISO 516') {
      ratio = 18.0;
      needleRatio = 5.0;
      looperRatio = 13.0;
    } else if (calcStitchCode === 'ISO 602') {
      ratio = 16.5;
      needleRatio = 4.5;
      looperRatio = 12.0;
    } else if (calcStitchCode === 'ISO 605') {
      ratio = 20.0;
      needleRatio = 6.0;
      looperRatio = 14.0;
    }

    const totalNeedlePenetrations = Math.round(seamLengthInches * calcSpi);
    // 1 inch = 0.0254 meters
    const seamMeters = seamLengthInches * 0.0254;
    const threadPerSeamMeters = seamMeters * ratio;
    // With 15% safety allowance
    const threadPerSeamWithWasteMeters = threadPerSeamMeters * 1.15;
    const totalBatchMeters = threadPerSeamWithWasteMeters * garmentQuantity;
    const totalBatchYards = totalBatchMeters * 1.09361;
    // Cones of 5000m
    const conesNeeded = Math.ceil(totalBatchMeters / 4572); // 5000 yds = 4572 meters

    return {
      ratio,
      needleRatio,
      looperRatio,
      totalNeedlePenetrations,
      seamMeters: seamMeters.toFixed(2),
      threadPerSeamMeters: threadPerSeamWithWasteMeters.toFixed(2),
      totalBatchMeters: Math.round(totalBatchMeters),
      totalBatchYards: Math.round(totalBatchYards),
      conesNeeded
    };
  }, [seamLengthInches, calcSpi, calcStitchCode, garmentQuantity]);

  // Print reference handler
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner / Hero */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 sm:p-7 border border-indigo-900/60 shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-indigo-300 text-xs font-medium">
              <span>{lang === 'bn' ? 'ফ্যাক্টরি স্ট্যান্ডার্ড গাইড' : 'Apparel Engineering Standard'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">ISO 4915 / DIN 5325</span>
            </div>
            
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              {lang === 'bn' 
                ? 'মেশিন, নিডেল ও স্টিচ এনসাইক্লোপিডিয়া' 
                : 'Machine, Needle & Stitch Reference'}
            </h1>
            
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {lang === 'bn'
                ? 'কোন কাপড়ে কত নাম্বার নিডেল, কোন বলপয়েন্ট/শার্প পয়েন্ট, কোন মেশিন, কোন সুতা ও কত SPI স্টিচ দিতে হবে তার নির্ভুল গাইড।'
                : 'Interactive technical recommendations for sewing machine types, needle sizing (Metric/Singer), needle points, thread counts, and target SPI per fabric.'}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={handlePrint}
              className="bg-slate-800/80 hover:bg-slate-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl border border-slate-700/80 shadow-sm transition flex items-center gap-2 no-print"
            >
              <Printer className="w-4 h-4 text-indigo-400" />
              <span>{lang === 'bn' ? 'প্রিন্ট রেফারেন্স শিট' : 'Print Spec Sheet'}</span>
            </button>
          </div>
        </div>

        {/* Ordered 7-Tab Grid (All Always Visible, Zero Hidden Horizontal Scroll) */}
        <div className="relative z-10 mt-6 pt-5 border-t border-indigo-900/40 grid grid-cols-2 sm:grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => setSubTab('recommender')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer text-left ${
              subTab === 'recommender'
                ? 'bg-indigo-600 text-white shadow-sm ring-1 ring-indigo-400'
                : 'bg-slate-800/70 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700/60'
            }`}
          >
            <Sliders className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
            <span className="truncate">{lang === 'bn' ? '১. স্মার্ট নিডেল গাইড' : '1. Needle Guide'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('database')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer text-left ${
              subTab === 'database'
                ? 'bg-indigo-600 text-white shadow-sm ring-1 ring-indigo-400'
                : 'bg-slate-800/70 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700/60'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
            <span className="truncate">{lang === 'bn' ? '২. ফেব্রিক মাস্টার চার্ট' : '2. Fabric Matrix'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('iso-stitches')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer text-left ${
              subTab === 'iso-stitches'
                ? 'bg-indigo-600 text-white shadow-sm ring-1 ring-indigo-400'
                : 'bg-slate-800/70 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700/60'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
            <span className="truncate">{lang === 'bn' ? '৩. ISO স্টিচ ক্লাস' : '3. ISO Stitches'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('troubleshoot')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer text-left ${
              subTab === 'troubleshoot'
                ? 'bg-amber-600 text-white shadow-sm ring-1 ring-amber-400'
                : 'bg-slate-800/70 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700/60'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="truncate">{lang === 'bn' ? '৪. সেলাই ত্রুটি সমাধান' : '4. Defect Fixes'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('thread-calc')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer text-left ${
              subTab === 'thread-calc'
                ? 'bg-emerald-600 text-white shadow-sm ring-1 ring-emerald-400'
                : 'bg-slate-800/70 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700/60'
            }`}
          >
            <Ruler className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            <span className="truncate">{lang === 'bn' ? '৫. সুতা ও SPI হিসাব' : '5. Thread & SPI'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('timing-parts')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer text-left ${
              subTab === 'timing-parts'
                ? 'bg-rose-600 text-white shadow-sm ring-1 ring-rose-400'
                : 'bg-slate-800/70 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700/60'
            }`}
          >
            <Wrench className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span className="truncate">{lang === 'bn' ? '৬. মেশিন টাইমিং ও পার্টস' : '6. Timing & Parts'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('machines-feet')}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer text-left col-span-2 ${
              subTab === 'machines-feet'
                ? 'bg-teal-600 text-white shadow-sm ring-1 ring-teal-400'
                : 'bg-slate-800/70 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700/60'
            }`}
          >
            <Footprints className="w-3.5 h-3.5 text-teal-300 shrink-0" />
            <span className="truncate">{lang === 'bn' ? '৭. সুইং ফিট ও ফ্লোর মেশিন (ছবি)' : '7. Feet & Floor Machines'}</span>
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: SMART RECOMMENDER */}
      {subTab === 'recommender' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Interactive Inputs (4 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs">
                    1
                  </div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {lang === 'bn' ? 'কাপড় নির্বাচন করুন' : 'Select Fabric Specifications'}
                  </h2>
                </div>
                <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded-full font-bold">
                  {lang === 'bn' ? 'রিয়েলটাইম রেজাল্ট' : 'Live Match'}
                </span>
              </div>

              {/* 1. Fabric Category Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  {lang === 'bn' ? 'ফেব্রিক ক্যাটাগরি:' : 'Fabric Category:'}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { key: 'knit', labelEn: 'Knit / Jersey', labelBn: 'নিট / জার্সি' },
                    { key: 'woven', labelEn: 'Woven / Twill', labelBn: 'ওভেন / টুইল' },
                    { key: 'denim', labelEn: 'Denim / Jeans', labelBn: 'ডেনিম / জিন্স' },
                    { key: 'delicate', labelEn: 'Silk / Chiffon', labelBn: 'সিল্ক / শিফন' },
                    { key: 'stretch', labelEn: 'Lycra / Stretch', labelBn: 'লাইক্রা / স্ট্রেচ' },
                    { key: 'heavy', labelEn: 'Fleece / Wool', labelBn: 'ফ্লিস / উল' },
                  ].map(cat => (
                    <button
                      key={cat.key}
                      onClick={() => handleCategoryChange(cat.key as FabricCategory)}
                      className={`p-2.5 rounded-xl text-xs font-bold border transition text-center flex flex-col items-center justify-center gap-1 cursor-pointer ${
                        selectedCategory === cat.key
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                          : 'bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <span>{lang === 'bn' ? cat.labelBn : cat.labelEn}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Specific Fabric Variety */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  {lang === 'bn' ? 'নির্দিষ্ট কাপড়ের ধরণ (Fabric Variety):' : 'Specific Fabric Variety:'}
                </label>
                <select
                  value={selectedFabricId}
                  onChange={(e) => setSelectedFabricId(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                >
                  {filteredCategoryFabrics.map((f) => (
                    <option key={f.id} value={f.id}>
                      {lang === 'bn' ? f.nameBn : f.nameEn} ({f.weightGsm})
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">
                  {lang === 'bn' ? activeSpec.descriptionBn : activeSpec.descriptionEn}
                </p>
              </div>

              {/* 3. Operation Filter */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  {lang === 'bn' ? 'গার্মেন্টস অপারেশন / সেলাইয়ের অংশ:' : 'Garment Operation / Seam:'}
                </label>
                <select
                  value={selectedOperation}
                  onChange={(e) => setSelectedOperation(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                >
                  <option value="all">{lang === 'bn' ? 'সব অপারেশন (General Assembly)' : 'All Operations (General Assembly)'}</option>
                  <option value="plain">{lang === 'bn' ? 'সাইড সিম / বডি জয়েন্ট (Main Seam)' : 'Side Seam / Main Body Joint'}</option>
                  <option value="hem">{lang === 'bn' ? 'বটম ও স্লিভ হ্যাম (Bottom & Sleeve Hem)' : 'Bottom & Sleeve Hemming'}</option>
                  <option value="collar">{lang === 'bn' ? 'নেক রিব / কলার জয়েন্ট (Collar Attachment)' : 'Neck Rib / Collar Attachment'}</option>
                  <option value="topstitch">{lang === 'bn' ? 'টপস্টিচ / আলংকারিক সেলাই (Topstitching)' : 'Topstitching / Edge Stitching'}</option>
                  <option value="pocket">{lang === 'bn' ? 'পকেট জয়েন্ট ও বারট্যাক (Pocket & Bartack)' : 'Pocket Setting & Bartacking'}</option>
                </select>
              </div>

              {/* Quick Summary Box */}
              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 text-xs space-y-1.5 text-slate-600 dark:text-slate-300">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-500 dark:text-slate-400">{lang === 'bn' ? 'ওজন / GSM:' : 'Target Weight:'}</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-slate-100">{activeSpec.weightGsm}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-500 dark:text-slate-400">{lang === 'bn' ? 'নিডেল সিস্টেম:' : 'Needle System:'}</span>
                  <span className="font-mono font-bold text-indigo-700 dark:text-indigo-400">{activeSpec.needleSystem}</span>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <span className="font-semibold text-slate-500 dark:text-slate-400 shrink-0">{lang === 'bn' ? 'প্রধান ব্যবহার:' : 'Common End Use:'}</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200 text-right">{lang === 'bn' ? activeSpec.commonUsesBn : activeSpec.commonUsesEn}</span>
                </div>
              </div>
            </div>

            {/* Needle Anatomy Quick Card */}
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-950/60 dark:to-slate-900 p-4 rounded-2xl border border-indigo-100 dark:border-indigo-900/60 text-xs text-indigo-950 dark:text-indigo-100 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-indigo-900 dark:text-indigo-300">
                <Info className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>{lang === 'bn' ? 'নিডেল পয়েন্ট কেন এত গুরুত্বপূর্ণ?' : 'Why Needle Point Matters?'}</span>
              </div>
              <p className="text-[11px] text-indigo-800 dark:text-indigo-200 leading-relaxed">
                {lang === 'bn'
                  ? 'নিট কাপড়ে ধারালো R নিডেল বসালে লুপের সুতা কেটে যায় এবং ওয়াশের পর শত শত ছিদ্র দেখা দেয় (Needle Cut)। এজন্য নিটে অবশ্যই SES বা SUK বলপয়েন্ট ব্যবহার করতে হবে।'
                  : 'Sharp (R) needles puncture knit yarn loops, causing fabric runs and holes after garment wash. Always use ballpoint (SES/SUK) for knits.'}
              </p>
            </div>
          </div>

          {/* Right Column: Technical Output Card & Recommendations (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
              
              {/* Output Header */}
              <div className="bg-slate-900 text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-400 font-bold block">
                    {lang === 'bn' ? 'প্রকৌশল সুপারিশ ও টেকনিক্যাল স্পেক' : 'Engineering Recommendation & Technical Specs'}
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-white mt-0.5">
                    {lang === 'bn' ? activeSpec.nameBn : activeSpec.nameEn}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-mono font-bold tracking-tight">
                    {activeSpec.isoStitchCode}
                  </span>
                </div>
              </div>

              {/* Recommendation Grid */}
              <div className="p-6 space-y-6">
                
                {/* 1. Primary Needle Size & Point Box */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Needle Size */}
                  <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-50/70 to-white dark:from-indigo-950/60 dark:to-slate-900 border-2 border-indigo-200 dark:border-indigo-800">
                    <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block mb-1">
                      {lang === 'bn' ? 'সুপারিশকৃত নিডেল সাইজ' : 'Recommended Needle Size'}
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-black text-indigo-950 dark:text-white font-mono">
                        #{activeSpec.needleSinger}
                      </span>
                      <span className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
                        (Metric Nm {activeSpec.needleMetric})
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 block">
                      {lang === 'bn' ? 'সিঙ্গার সাইজ ' + activeSpec.needleSinger + ' = মেট্রিক ' + activeSpec.needleMetric : `Singer Size ${activeSpec.needleSinger} / Metric ${activeSpec.needleMetric}`}
                    </span>
                  </div>

                  {/* Needle Point Type */}
                  <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-50/70 to-white dark:from-emerald-950/50 dark:to-slate-900 border-2 border-emerald-200 dark:border-emerald-800">
                    <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider block mb-1">
                      {lang === 'bn' ? 'নিডেল পয়েন্ট টাইপ' : 'Needle Point Profile'}
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-black text-emerald-950 dark:text-white font-mono">
                        {activeSpec.needlePoint}
                      </span>
                      <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                        {activeSpec.needlePoint === 'SES' && (lang === 'bn' ? 'স্মল বল পয়েন্ট' : 'Small Ball')}
                        {activeSpec.needlePoint === 'SUK' && (lang === 'bn' ? 'মিডিয়াম বল পয়েন্ট' : 'Medium Ball')}
                        {activeSpec.needlePoint === 'R' && (lang === 'bn' ? 'রেগুলার রাউন্ড' : 'Round Point')}
                        {activeSpec.needlePoint === 'SPI' && (lang === 'bn' ? 'স্লিম একিউট শার্প' : 'Microtex Sharp')}
                        {activeSpec.needlePoint === 'J' && (lang === 'bn' ? 'জিন্স পয়েন্ট' : 'Jeans Point')}
                        {activeSpec.needlePoint === 'SERV7' && (lang === 'bn' ? 'সার্ভ ৭ রিইনফোর্সড' : 'SERV 7 Hump')}
                      </span>
                    </div>
                    <span className="text-[11px] text-emerald-700 dark:text-emerald-300 mt-1 block leading-tight font-medium">
                      {lang === 'bn' ? activeSpec.needlePointDescBn : activeSpec.needlePointDescEn}
                    </span>
                  </div>

                </div>

                {/* 2. Target SPI & Visual Stitch Density Ruler */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">
                        {lang === 'bn' ? 'প্রস্তাবিত স্টিচ ডেনসিটি (SPI - Stitches Per Inch):' : 'Recommended Stitch Density (SPI):'}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {lang === 'bn' 
                          ? `${activeSpec.spiMin} থেকে ${activeSpec.spiMax} স্টিচ প্রতি ইঞ্চিতে (প্রতি সেন্টিমিটারে ${(activeSpec.spiMin/2.54).toFixed(1)} - ${(activeSpec.spiMax/2.54).toFixed(1)} স্টিচ)`
                          : `${activeSpec.spiMin} - ${activeSpec.spiMax} stitches per inch (${(activeSpec.spiMin/2.54).toFixed(1)} - ${(activeSpec.spiMax/2.54).toFixed(1)} stitches per cm)`}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-xl font-mono font-black text-indigo-600 dark:text-indigo-300 bg-white dark:bg-slate-900 px-3 py-1 rounded-lg border border-indigo-200 dark:border-indigo-800 shadow-2xs">
                        {activeSpec.spiMin} - {activeSpec.spiMax} SPI
                      </span>
                    </div>
                  </div>

                  {/* Simulated Visual Stitch Ruler (1 Inch Bar) */}
                  <div className="space-y-1 pt-1">
                    <div className="flex justify-between text-[10px] font-mono text-slate-400">
                      <span>0 inch (Start)</span>
                      <span>1.0 inch Target Window</span>
                    </div>
                    <div className="h-6 w-full bg-white dark:bg-slate-900 rounded-lg border border-slate-300 dark:border-slate-700 relative flex items-center px-2 overflow-hidden shadow-inner">
                      {/* Render simulated stitches according to min/max average */}
                      {Array.from({ length: Math.round((activeSpec.spiMin + activeSpec.spiMax) / 2) }).map((_, i) => (
                        <div 
                          key={i} 
                          className="flex-1 flex flex-col items-center justify-center border-r border-indigo-400/40 h-3"
                          title={`Stitch ${i+1}`}
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400"></div>
                        </div>
                      ))}
                    </div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 italic">
                      {lang === 'bn' 
                        ? 'সতর্কতা: খুব বেশি SPI দিলে কাপড় ছিঁড়ে যেতে পারে (কাট ইফেক্ট), খুব কম দিলে সিম ফাঁক হয়ে যাবে।'
                        : 'Rule: Excessively high SPI causes yarn severance; excessively low SPI creates loose gaping seams.'}
                    </p>
                  </div>
                </div>

                {/* 3. Recommended Sewing Machine & Model Class */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      {lang === 'bn' ? 'উপযুক্ত মেশিন টাইপ ও ফ্যাক্টরি মডেল:' : 'Recommended Machine & Model Standard:'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">
                        {lang === 'bn' ? 'মেশিনের ধরন (Machine Class)' : 'Machine Classification'}
                      </span>
                      <span className="font-bold text-slate-900 dark:text-slate-100 block leading-tight">
                        {lang === 'bn' ? activeSpec.machineTypeBn : activeSpec.machineTypeEn}
                      </span>
                    </div>

                    <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">
                        {lang === 'bn' ? 'জনপ্রিয় ফ্যাক্টরি মডেল (Juki / Pegasus)' : 'Standard Model Series'}
                      </span>
                      <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300 block leading-tight">
                        {activeSpec.machineModelClass}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 4. Thread Specifications (Needle & Looper) */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-500" />
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      {lang === 'bn' ? 'উপযুক্ত সুতার মাপ ও কাউন্ট (Thread Specification):' : 'Thread Count & Type Pairing:'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">
                        {lang === 'bn' ? 'সুইয়ের সুতা (Needle Thread)' : 'Needle Thread'}
                      </span>
                      <span className="font-mono font-bold text-slate-900 dark:text-slate-100 block">
                        {activeSpec.threadNeedleTex}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        ({activeSpec.threadNeedleTicket})
                      </span>
                    </div>

                    <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">
                        {lang === 'bn' ? 'লুপার / ববিন সুতা (Looper / Bobbin Thread)' : 'Looper / Bobbin Thread'}
                      </span>
                      <span className="font-mono font-bold text-slate-900 dark:text-slate-100 block">
                        {activeSpec.threadLooperTex}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {lang === 'bn' ? 'ইলাস্টিসিটির জন্য টেক্সচার্ড সুতা' : 'Textured for stretch'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 5. Production Critical Caution / Warning */}
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="font-bold text-amber-950 dark:text-amber-200 block mb-0.5">
                      {lang === 'bn' ? 'ফ্লোর ইনস্পেকশন ও সতর্কবার্তা (Quality Caution):' : 'Quality Audit Warning:'}
                    </strong>
                    <p className="text-amber-800 dark:text-amber-300 leading-relaxed font-medium">
                      {lang === 'bn' ? activeSpec.cautionBn : activeSpec.cautionEn}
                    </p>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      )}

      {/* SUB-TAB 2: FULL FABRIC-TO-NEEDLE-TO-STITCH MASTER MATRIX */}
      {subTab === 'database' && (
        <div className="space-y-4">
          
          {/* Search & Filter Bar */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={lang === 'bn' ? 'কাপড়, নিডেল বা মেশিনের নাম দিয়ে খুঁজুন (যেমন Single Jersey, Denim, 75, DBx1)...' : 'Search by fabric, needle size, machine, or system (e.g. Single Jersey, Denim, 75)...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
              {[
                { key: 'all', labelEn: 'All Fabrics', labelBn: 'সব ফেব্রিক' },
                { key: 'knit', labelEn: 'Knit', labelBn: 'নিট' },
                { key: 'woven', labelEn: 'Woven', labelBn: 'ওভেন' },
                { key: 'denim', labelEn: 'Denim', labelBn: 'ডেনিম' },
                { key: 'delicate', labelEn: 'Delicate', labelBn: 'শিফন/সিল্ক' },
                { key: 'stretch', labelEn: 'Stretch', labelBn: 'লাইক্রা' },
                { key: 'heavy', labelEn: 'Heavy/Outerwear', labelBn: 'ভারী পোশাক' },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setDbCategoryFilter(tab.key as FabricCategory)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                    dbCategoryFilter === tab.key
                      ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {lang === 'bn' ? tab.labelBn : tab.labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Master Table */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="py-3 px-4">{lang === 'bn' ? 'ফেব্রিক ও ওজন' : 'Fabric & Weight'}</th>
                    <th className="py-3 px-3">{lang === 'bn' ? 'নিডেল সাইজ' : 'Needle Size'}</th>
                    <th className="py-3 px-3">{lang === 'bn' ? 'পয়েন্ট' : 'Point Type'}</th>
                    <th className="py-3 px-3">{lang === 'bn' ? 'নিডেল সিস্টেম' : 'System'}</th>
                    <th className="py-3 px-3">{lang === 'bn' ? 'মেশিন ও মডেল' : 'Machine Class'}</th>
                    <th className="py-3 px-3">{lang === 'bn' ? 'স্টিচ ও ISO' : 'Stitch ISO'}</th>
                    <th className="py-3 px-3">{lang === 'bn' ? 'SPI' : 'Target SPI'}</th>
                    <th className="py-3 px-3">{lang === 'bn' ? 'সুতার মাপ' : 'Thread Tex'}</th>
                    <th className="py-3 px-4">{lang === 'bn' ? 'বিশেষ সতর্কতা' : 'Production Caution'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredDatabase.map((item) => (
                    <tr key={item.id} className="hover:bg-indigo-50/40 dark:hover:bg-slate-800/60 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900 dark:text-slate-100">
                          {lang === 'bn' ? item.nameBn : item.nameEn}
                        </div>
                        <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-1.5 py-0.2 rounded font-semibold inline-block mt-0.5">
                          {item.weightGsm}
                        </span>
                      </td>

                      <td className="py-3 px-3 whitespace-nowrap">
                        <div className="font-mono font-bold text-slate-900 dark:text-slate-100">
                          #{item.needleSinger}
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                          Nm {item.needleMetric}
                        </div>
                      </td>

                      <td className="py-3 px-3 whitespace-nowrap">
                        <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold font-mono ${
                          item.needlePoint === 'SES' || item.needlePoint === 'SUK'
                            ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300'
                            : item.needlePoint === 'SPI'
                            ? 'bg-purple-100 dark:bg-purple-950/70 text-purple-800 dark:text-purple-300'
                            : item.needlePoint === 'J' || item.needlePoint === 'SERV7'
                            ? 'bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300'
                            : 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300'
                        }`}>
                          {item.needlePoint}
                        </span>
                      </td>

                      <td className="py-3 px-3 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                        {item.needleSystem}
                      </td>

                      <td className="py-3 px-3">
                        <div className="font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                          {lang === 'bn' ? item.machineTypeBn : item.machineTypeEn}
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {item.machineModelClass}
                        </span>
                      </td>

                      <td className="py-3 px-3 whitespace-nowrap font-mono font-bold text-indigo-700 dark:text-indigo-300">
                        {item.isoStitchCode}
                      </td>

                      <td className="py-3 px-3 whitespace-nowrap font-mono font-bold text-slate-900 dark:text-slate-100">
                        {item.spiMin} - {item.spiMax}
                      </td>

                      <td className="py-3 px-3 text-[11px] whitespace-nowrap">
                        <div className="font-mono text-slate-800 dark:text-slate-200">{item.threadNeedleTex}</div>
                        <div className="text-slate-400 text-[10px]">{item.threadNeedleTicket}</div>
                      </td>

                      <td className="py-3 px-4 text-[11px] text-slate-600 dark:text-slate-300 max-w-xs leading-tight">
                        {lang === 'bn' ? item.cautionBn : item.cautionEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredDatabase.length === 0 && (
              <div className="py-12 text-center text-slate-400">
                <Search className="w-8 h-8 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
                <p className="text-sm font-semibold">{lang === 'bn' ? 'কোন তথ্য পাওয়া যায়নি।' : 'No matching fabrics found.'}</p>
                <p className="text-xs">{lang === 'bn' ? 'অনুগ্রহ করে অন্য শব্দ দিয়ে খুঁজুন।' : 'Try another search term.'}</p>
              </div>
            )}
          </div>

        </div>
      )}

      {/* SUB-TAB 3: ISO STITCH CLASSIFICATION DIRECTORY */}
      {subTab === 'iso-stitches' && (
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1">
              {lang === 'bn' ? 'আন্তর্জাতিক সেলাই স্টিচ ক্লাসিফিকেশন (ISO 4915)' : 'International Stitch Classification Standard (ISO 4915)'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'bn' 
                ? 'পোশাক শিল্পে প্রতিটি স্টিচের জন্য নির্দিষ্ট ISO স্ট্যান্ডার্ড ও থ্রেড কনজাম্পশন অনুপাত রয়েছে।' 
                : 'Complete definitions, thread consumption multipliers, stretch characteristics, and common factory usages.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ISO_STITCH_CLASSES.map((stitch) => (
              <div key={stitch.code} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-700 transition-all space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-indigo-600 text-white font-mono font-black text-xs">
                      {stitch.code}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {lang === 'bn' ? stitch.nameBn : stitch.nameEn}
                    </h4>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {lang === 'bn' ? stitch.descBn : stitch.descEn}
                </p>

                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                  <div className="bg-slate-50 dark:bg-slate-800 p-2 rounded-lg border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-400 block font-semibold">
                      {lang === 'bn' ? 'সুতার গঠন:' : 'Thread Count:'}
                    </span>
                    <span className="font-bold text-slate-800 dark:text-slate-100">{stitch.threads}</span>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800 p-2 rounded-lg border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-400 block font-semibold">
                      {lang === 'bn' ? 'সুতার অনুপাত:' : 'Thread Ratio:'}
                    </span>
                    <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">{stitch.ratio}</span>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800 p-2 rounded-lg border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-400 block font-semibold">
                      {lang === 'bn' ? 'ইলাস্টিসিটি / টান:' : 'Seam Stretch:'}
                    </span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400">{stitch.stretch}</span>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800 p-2 rounded-lg border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-400 block font-semibold">
                      {lang === 'bn' ? 'সিকিউরিটি:' : 'Seam Security:'}
                    </span>
                    <span className="font-bold text-slate-800 dark:text-slate-100">{stitch.security}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: GARMENT SEWING DEFECTS & FLOOR TROUBLESHOOTING */}
      {subTab === 'troubleshoot' && (
        <div className="space-y-4">
          <div className="bg-amber-500/10 border border-amber-500/30 p-5 rounded-2xl flex items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-amber-950 dark:text-amber-200 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>{lang === 'bn' ? 'ফ্লোর সেলাই সমস্যা ও দ্রুত সমাধান নির্দেশিকা' : 'Floor Sewing Defects & Immediate Solutions'}</span>
              </h3>
              <p className="text-xs text-amber-800 dark:text-amber-300 mt-0.5">
                {lang === 'bn' 
                  ? 'নিডেল কাট, স্কিপ স্টিচ, সুতা কাটা ও পাকারিং সমস্যার কারণ এবং মেকানিকাল সমাধান।' 
                  : 'Root cause analysis and mechanic actions for needle cut, skipped stitches, puckering, and thread breakage.'}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {SEWING_DEFECT_SOLUTIONS.map((item, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs p-5 space-y-4">
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 flex items-center justify-center text-xs font-bold font-mono">
                        {idx + 1}
                      </span>
                      <span>{lang === 'bn' ? item.defectBn : item.defectEn}</span>
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 italic pl-7">
                      {item.symptom}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-0 sm:pl-7">
                  {/* Causes */}
                  <div className="bg-rose-50/60 dark:bg-rose-950/30 p-4 rounded-xl border border-rose-100 dark:border-rose-900/60 space-y-2">
                    <span className="text-xs font-bold text-rose-900 dark:text-rose-300 flex items-center gap-1.5 uppercase tracking-wider text-[10px]">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                      <span>{lang === 'bn' ? 'মূল কারণসমূহ (Root Causes):' : 'Root Causes:'}</span>
                    </span>
                    <ul className="space-y-1.5 text-xs text-rose-950 dark:text-rose-200 list-disc list-inside">
                      {item.causes.map((c, i) => (
                        <li key={i} className="leading-relaxed">{c}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Solutions */}
                  <div className="bg-emerald-50/60 dark:bg-emerald-950/30 p-4 rounded-xl border border-emerald-100 dark:border-emerald-900/60 space-y-2">
                    <span className="text-xs font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5 uppercase tracking-wider text-[10px]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{lang === 'bn' ? 'প্রতিকার ও মেকানিকাল একশন (Remedies):' : 'Mechanic Action / Fix:'}</span>
                    </span>
                    <ul className="space-y-1.5 text-xs text-emerald-950 dark:text-emerald-200 list-disc list-inside">
                      {item.solutions.map((s, i) => (
                        <li key={i} className="leading-relaxed">{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 5: THREAD CONSUMPTION & SPI ESTIMATOR */}
      {subTab === 'thread-calc' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Inputs (5 cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {lang === 'bn' ? 'সুতার কনজাম্পশন ক্যালকুলেটর' : 'Thread Consumption & Stitch Calculator'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn' ? 'নির্দিষ্ট সিমের দৈর্ঘ্য ও স্টিচ টাইপ অনুযায়ী সুতার প্রকৃত খরচ নির্ণয় করুন।' : 'Calculate exact meters/yards of sewing thread required per seam and batch.'}
              </p>
            </div>

            {/* Seam Length */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {lang === 'bn' ? 'সিমের দৈর্ঘ্য (Seam Length - Inches):' : 'Seam Length (Inches):'}
                </label>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 text-xs">{seamLengthInches} inch ({(seamLengthInches * 2.54).toFixed(1)} cm)</span>
              </div>
              <input
                type="range"
                min="5"
                max="100"
                step="1"
                value={seamLengthInches}
                onChange={(e) => setSeamLengthInches(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            {/* SPI Slider */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {lang === 'bn' ? 'স্টিচ পার ইঞ্চি (SPI):' : 'Stitches Per Inch (SPI):'}
                </label>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 text-xs">{calcSpi} SPI</span>
              </div>
              <input
                type="range"
                min="6"
                max="18"
                step="1"
                value={calcSpi}
                onChange={(e) => setCalcSpi(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            {/* Stitch Type */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {lang === 'bn' ? 'স্টিচ টাইপ (ISO Stitch Type):' : 'ISO Stitch Type:'}
              </label>
              <select
                value={calcStitchCode}
                onChange={(e) => setCalcStitchCode(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              >
                <option value="ISO 301">ISO 301 (Single Needle Lockstitch - Ratio 2.8x)</option>
                <option value="ISO 401">ISO 401 (Chainstitch - Ratio 4.8x)</option>
                <option value="ISO 504">ISO 504 (3-Thread Overlock - Ratio 13.5x)</option>
                <option value="ISO 514">ISO 514 (4-Thread Overlock - Ratio 16.0x)</option>
                <option value="ISO 516">ISO 516 (5-Thread Safety Stitch - Ratio 18.0x)</option>
                <option value="ISO 602">ISO 602 (4-Thread Coverstitch - Ratio 16.5x)</option>
                <option value="ISO 605">ISO 605 (5-Thread Flatlock - Ratio 20.0x)</option>
              </select>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'অর্ডার কোয়ান্টিটি (Pieces):' : 'Order Quantity (Pcs):'}
              </label>
              <input
                type="number"
                min="1"
                max="100000"
                value={garmentQuantity}
                onChange={(e) => setGarmentQuantity(Math.max(1, Number(e.target.value)))}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-mono font-bold text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <p className="text-[11px] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
              {lang === 'bn' 
                ? '* হিসাবের মধ্যে ১৫% সুতা ওয়েস্টেজ (Wastage) ও টেনশন এলাউন্স যোগ করা হয়েছে।' 
                : '* Includes 15% thread allowance for start/end chains and tension slack.'}
            </p>
          </div>

          {/* Results (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider">
                {lang === 'bn' ? 'হিসাবকৃত ফলাফল ও সুতার রিকোয়ারমেন্ট' : 'Thread Consumption Output'}
              </span>
              <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full">
                Ratio: {threadEstimate.ratio}x
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] text-slate-400 font-bold block mb-1">
                  {lang === 'bn' ? 'মোট স্টিচ সংখ্যা:' : 'Total Stitches:'}
                </span>
                <span className="text-xl font-mono font-black text-slate-900 dark:text-white">
                  {threadEstimate.totalNeedlePenetrations}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block mt-0.5">{lang === 'bn' ? 'প্রতি সিম' : 'per seam'}</span>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] text-slate-400 font-bold block mb-1">
                  {lang === 'bn' ? '১টি পিসে সুতার দৈর্ঘ্য:' : 'Thread per Pc:'}
                </span>
                <span className="text-xl font-mono font-black text-indigo-600 dark:text-indigo-400">
                  {threadEstimate.threadPerSeamMeters} m
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block mt-0.5">({(Number(threadEstimate.threadPerSeamMeters) * 1.09361).toFixed(1)} yds)</span>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 col-span-2 sm:col-span-1">
                <span className="text-[10px] text-slate-400 font-bold block mb-1">
                  {lang === 'bn' ? 'প্রয়োজনীয় কোন (Cones):' : 'Thread Cones:'}
                </span>
                <span className="text-xl font-mono font-black text-emerald-600 dark:text-emerald-400">
                  {threadEstimate.conesNeeded} {lang === 'bn' ? 'কোন' : 'Cones'}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block mt-0.5">(5000 yds cone)</span>
              </div>
            </div>

            {/* Total Batch Thread Box */}
            <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white p-5 rounded-2xl space-y-2">
              <span className="text-xs text-indigo-300 font-bold uppercase tracking-wider block">
                {lang === 'bn' ? `${garmentQuantity} পিস পোশাকের জন্য সর্বমোট সুতা:` : `Total Thread for ${garmentQuantity} Garments:`}
              </span>
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-3">
                <span className="text-3xl font-black font-mono text-white">
                  {threadEstimate.totalBatchMeters.toLocaleString()} <span className="text-lg font-normal text-indigo-300">Meters</span>
                </span>
                <span className="text-base text-slate-300 font-mono">
                  ({threadEstimate.totalBatchYards.toLocaleString()} Yards)
                </span>
              </div>
              <p className="text-xs text-slate-300 pt-1 border-t border-slate-800">
                {lang === 'bn' 
                  ? `সুইয়ের সুতা আনুমানিক ${Math.round(threadEstimate.totalBatchMeters * (threadEstimate.needleRatio / threadEstimate.ratio)).toLocaleString()} মিটার এবং লুপার/ববিন সুতা ${Math.round(threadEstimate.totalBatchMeters * (threadEstimate.looperRatio / threadEstimate.ratio)).toLocaleString()} মিটার লাগবে।`
                  : `Needle thread requirement ~${Math.round(threadEstimate.totalBatchMeters * (threadEstimate.needleRatio / threadEstimate.ratio)).toLocaleString()}m; Looper/Bobbin ~${Math.round(threadEstimate.totalBatchMeters * (threadEstimate.looperRatio / threadEstimate.ratio)).toLocaleString()}m.`}
              </p>
            </div>
          </div>

        </div>
      )}

      {/* SUB-TAB 6: SEWING MACHINE TIMING, SPARE PARTS & PARTS PARTY DIRECTORY */}
      {subTab === 'timing-parts' && (
        <MachineTimingPartsTab lang={lang} initialTimingId={initialTimingId} />
      )}

      {/* SUB-TAB 7: PRESSER FEET, FEED DOGS & FLOOR MACHINES WITH PHOTOS */}
      {subTab === 'machines-feet' && (
        <MachinesFeetAndProcessesView
          lang={lang}
          onJumpToTimingTab={() => setSubTab('timing-parts')}
        />
      )}

    </div>
  );
};
