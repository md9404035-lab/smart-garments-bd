export interface ButtonLigneItem {
  ligne: number;
  mm: number;
  inches: string;
  bnPlacement: string;
  enPlacement: string;
  buttonType: string;
  standardHoles: 2 | 4;
}

export const BUTTON_LIGNE_DATA: ButtonLigneItem[] = [
  {
    ligne: 14,
    mm: 8.9,
    inches: '0.35"',
    bnPlacement: 'শার্টের কলার ব্যান্ড বাটন ও স্লিভ প্লাকেট বোতাম',
    enPlacement: 'Shirt collar band & sleeve placket buttons',
    buttonType: 'Collar / Sleeve Placket',
    standardHoles: 4,
  },
  {
    ligne: 16,
    mm: 10.2,
    inches: '0.40"',
    bnPlacement: 'ফরমাল শার্টের ফ্রন্ট প্লাকেট ও কাফ বোতাম',
    enPlacement: 'Formal shirt front placket & cuff buttons',
    buttonType: 'Shirt Front / Cuff',
    standardHoles: 4,
  },
  {
    ligne: 18,
    mm: 11.4,
    inches: '0.45"',
    bnPlacement: 'পোলো শার্ট প্লাকেট বোতাম (H&M, Zara, Lacoste সাইজ)',
    enPlacement: 'Polo shirt placket buttons (H&M, Zara, Lacoste standard)',
    buttonType: 'Polo Placket Standard',
    standardHoles: 4,
  },
  {
    ligne: 20,
    mm: 12.7,
    inches: '0.50"',
    bnPlacement: 'শার্টের ফ্ল্যাপ পকেট ও ট্রাউজার ব্যাক পকেট বাটন',
    enPlacement: 'Shirt flap pocket & trouser back pocket',
    buttonType: 'Pocket / Chino Button',
    standardHoles: 4,
  },
  {
    ligne: 22,
    mm: 14.0,
    inches: '0.55"',
    bnPlacement: 'লেডিস ব্লাউজ ও ক্যাজুয়াল শার্ট বোতাম',
    enPlacement: 'Ladies blouse & casual shirt front',
    buttonType: 'Casual Wear / Blouse',
    standardHoles: 4,
  },
  {
    ligne: 24,
    mm: 15.2,
    inches: '0.60"',
    bnPlacement: 'প্যান্টের ওয়েস্টব্যান্ড বাটন ও জ্যাকেটের স্লিভ কাফ বাটন',
    enPlacement: 'Trouser waistband & jacket sleeve cuffs',
    buttonType: 'Waistband / Light Jacket',
    standardHoles: 4,
  },
  {
    ligne: 28,
    mm: 17.8,
    inches: '0.70"',
    bnPlacement: 'ডেনিম জ্যাকেট বোতাম ও সাফারি জ্যাকেট ফ্রন্ট',
    enPlacement: 'Denim jacket & safari jacket front',
    buttonType: 'Light Outerwear / Denim',
    standardHoles: 2,
  },
  {
    ligne: 30,
    mm: 19.0,
    inches: '0.75"',
    bnPlacement: 'ব্লেজারের স্লিভ বাটন ও ক্যাজুয়াল কোট বাটন',
    enPlacement: 'Blazer sleeve & casual coat front',
    buttonType: 'Blazer Sleeve',
    standardHoles: 4,
  },
  {
    ligne: 32,
    mm: 20.3,
    inches: '0.80"',
    bnPlacement: 'স্যুট ও ব্লেজারের ফ্রন্ট মেইন বাটন (আন্তর্জাতিক স্ট্যান্ডার্ড)',
    enPlacement: 'Suit & blazer front main buttons (International standard)',
    buttonType: 'Suit / Blazer Front',
    standardHoles: 4,
  },
  {
    ligne: 36,
    mm: 22.9,
    inches: '0.90"',
    bnPlacement: 'উইন্টার কোট ও ট্রেঞ্চকোটের ফ্রন্ট বাটন',
    enPlacement: 'Winter coat & trench coat front',
    buttonType: 'Overcoat / Trench Coat',
    standardHoles: 4,
  },
  {
    ligne: 40,
    mm: 25.4,
    inches: '1.00"',
    bnPlacement: 'হেভি উইন্টার জ্যাকেট ও পার্কাস ফ্রন্ট বাটন',
    enPlacement: 'Heavy winter parka & wool jacket',
    buttonType: 'Heavy Winter Outerwear',
    standardHoles: 4,
  },
  {
    ligne: 44,
    mm: 28.0,
    inches: '1.10"',
    bnPlacement: 'উলের ওভারকোট ও ফ্যাশন স্টেটমেন্ট বাটন',
    enPlacement: 'Wool overcoat & oversized fashion coat',
    buttonType: 'Oversized Coat',
    standardHoles: 4,
  },
];

export interface SewingThreadRatioItem {
  isoCode: string;
  seamName: string;
  bnSeamName: string;
  ratio: number; // total thread length consumed per 1 cm seam
  needleSharePct: number; // % consumed on top needle(s)
  looperBobbinSharePct: number; // % consumed on bottom bobbin/looper(s)
  machineName: string;
  bnMachineName: string;
  usage: string;
  bnUsage: string;
}

export const SEWING_THREAD_RATIOS: SewingThreadRatioItem[] = [
  {
    isoCode: 'ISO 301',
    seamName: 'Single Needle Lockstitch (SNLS)',
    bnSeamName: 'সিঙ্গেল নিডেল প্লেইন লকস্টিচ (১ সুই)',
    ratio: 2.7,
    needleSharePct: 52,
    looperBobbinSharePct: 48,
    machineName: 'Plain Machine (Lockstitch)',
    bnMachineName: 'প্লেইন মেশিন',
    usage: 'Collar, placket, pocket attach, topstitch, general joining',
    bnUsage: 'কলার, প্লাকেট, পকেট জয়েন্ট, টপ স্টিচ এবং সাধারণ ওভেন সেলাই',
  },
  {
    isoCode: 'ISO 401',
    seamName: 'Single Needle Chainstitch',
    bnSeamName: 'সিঙ্গেল নিডেল চেইনস্টিচ',
    ratio: 4.8,
    needleSharePct: 34,
    looperBobbinSharePct: 66,
    machineName: 'Chainstitch Machine',
    bnMachineName: 'চেইনস্টিচ মেশিন',
    usage: 'Trouser inseam/outseam, waist band chain stitch',
    bnUsage: 'ট্রাউজার ইনসিম, আউটসিম ও ওয়েস্টব্যান্ড সেলাই',
  },
  {
    isoCode: 'ISO 504',
    seamName: '3-Thread Overlock',
    bnSeamName: '৩-সুতা ওভারলক',
    ratio: 13.5,
    needleSharePct: 16,
    looperBobbinSharePct: 84,
    machineName: '3-Thread Overlock Machine',
    bnMachineName: '৩-থ্রেড ওভারলক মেশিন',
    usage: 'Edge serging, single edge finishing to prevent fraying',
    bnUsage: 'ওভেন কাপড়ের সুতা ওঠা বন্ধ করতে এজিং ও ফিনিশিং',
  },
  {
    isoCode: 'ISO 514',
    seamName: '4-Thread Overlock (Knit Standard)',
    bnSeamName: '৪-সুতা ওভারলক (নিট স্যাম্পল স্ট্যান্ডার্ড)',
    ratio: 15.5,
    needleSharePct: 24,
    looperBobbinSharePct: 76,
    machineName: '4-Thread Overlock Machine',
    bnMachineName: '৪-থ্রেড ওভারলক মেশিন',
    usage: 'T-shirt & polo shoulder join, side seam, sleeve attach',
    bnUsage: 'টি-শার্ট ও পোলো শার্টের কাঁধ জোড়া, সাইড সিম ও হাতা লাগানো',
  },
  {
    isoCode: 'ISO 516',
    seamName: '5-Thread Safety Stitch',
    bnSeamName: '৫-সুতা সেফটি ওভারলক',
    ratio: 19.0,
    needleSharePct: 26,
    looperBobbinSharePct: 74,
    machineName: '5-Thread Overlock Machine',
    bnMachineName: '৫-থ্রেড সেফটি স্টিচ মেশিন',
    usage: 'Woven shirt & pants side seams (combines overlock + chainstitch)',
    bnUsage: 'ওভেন শার্ট ও প্যান্টের সাইড সিম (একসাথে ওভারলক ও মজবুত চেইনস্টিচ)',
  },
  {
    isoCode: 'ISO 602',
    seamName: '2-Needle Bottom Coverstitch',
    bnSeamName: '২-নিডেল বটম কভারস্টিচ (ফ্ল্যাটলক)',
    ratio: 18.0,
    needleSharePct: 35,
    looperBobbinSharePct: 65,
    machineName: 'Flatlock / Interlock Machine',
    bnMachineName: 'ফ্ল্যাটলক মেশিন',
    usage: 'T-shirt bottom hem & sleeve hem',
    bnUsage: 'টি-শার্টের নিচের হেম ও হাতার মুখের হেম সেলাই',
  },
  {
    isoCode: 'ISO 607',
    seamName: '4-Needle Flatlock with Top & Bottom Cover',
    bnSeamName: '৪-নিডেল ফুল ফ্ল্যাটলক (টপ ও বটম কভার)',
    ratio: 30.5,
    needleSharePct: 32,
    looperBobbinSharePct: 68,
    machineName: 'Feed-off-the-arm Flatlock Machine',
    bnMachineName: 'ফ্ল্যাটলক ফীড-অফ-দি-আর্ম মেশিন',
    usage: 'Activewear, sportswear, underwear seamless flat joining',
    bnUsage: 'স্পোর্টসওয়্যার, লেগিংস ও অন্তর্বাসের সিমলেস ফ্ল্যাট জোড়া',
  },
];

export interface GarmentThreadBenchmark {
  id: string;
  garmentType: string;
  bnGarmentType: string;
  category: 'knit' | 'woven' | 'denim' | 'heavy';
  averageMetersPerGarment: number;
  needleMetersSharePct: number; // Approx % used by needles (usually Spun/Core)
  looperMetersSharePct: number; // Approx % used by loopers/bobbin (often Textured or DTM)
  wastePercentage: number;
  recommendedThreadType: string;
  bnRecommendedThreadType: string;
  seamBreakdownBn: string;
  seamBreakdownEn: string;
  dozenConeRequirement5000m: number; // Cones per 100 dozen
}

export const GARMENT_THREAD_BENCHMARKS: GarmentThreadBenchmark[] = [
  {
    id: 'basic-tshirt',
    garmentType: 'Basic Crew Neck T-Shirt (Half Sleeve)',
    bnGarmentType: 'বেসিক ক্রু-নেক টি-শার্ট (হাফ হাতা)',
    category: 'knit',
    averageMetersPerGarment: 125,
    needleMetersSharePct: 35,
    looperMetersSharePct: 65,
    wastePercentage: 12,
    recommendedThreadType: '100% Spun Poly 40/2 (Needle) + 150D Textured Poly (Looper)',
    bnRecommendedThreadType: 'নিডেলে ৪০/২ স্পান পলিয়েস্টার + লুপারে ১৫০ডি টেক্সচার্ড উলি সুতা',
    seamBreakdownBn: '৪-থ্রেড ওভারলক (৮৫ মি.) + ২-নিডেল ফ্ল্যাটলক হেম (৩০ মি.) + প্লেইন লেবেল/টেপ (১০ মি.)',
    seamBreakdownEn: '4T Overlock (85m) + 2N Flatlock Hem (30m) + Lockstitch Back-neck/Label (10m)',
    dozenConeRequirement5000m: 3.36,
  },
  {
    id: 'polo-shirt',
    garmentType: 'Pique Polo Shirt (Placket & Collar)',
    bnGarmentType: 'পোলো শার্ট (পিকুয়ে, কলার ও প্লাকেটসহ)',
    category: 'knit',
    averageMetersPerGarment: 185,
    needleMetersSharePct: 40,
    looperMetersSharePct: 60,
    wastePercentage: 15,
    recommendedThreadType: 'Spun Poly 40/2 + Textured Poly 150D + Button Thread',
    bnRecommendedThreadType: '৪০/২ পলিয়েস্টার + লুপারে ১৫০ডি টেক্সচার্ড + ম্যাচিং বাটন সুতা',
    seamBreakdownBn: 'ওভারলক (৯৫ মি.) + কভারস্টিচ (৩৫ মি.) + প্লাকেট/কলার লকস্টিচ (৪৫ মি.) + বাটন/হোল (১০ মি.)',
    seamBreakdownEn: 'Overlock (95m) + Coverstitch (35m) + Placket/Collar SNLS (45m) + Button/Hole (10m)',
    dozenConeRequirement5000m: 5.1,
  },
  {
    id: 'kids-tshirt',
    garmentType: 'Kids Basic T-Shirt / Top (2-8 Yrs)',
    bnGarmentType: 'কিডস / বাচ্চাদের টি-শার্ট (২–৮ বছর)',
    category: 'knit',
    averageMetersPerGarment: 90,
    needleMetersSharePct: 35,
    looperMetersSharePct: 65,
    wastePercentage: 12,
    recommendedThreadType: 'Soft 100% Spun Poly 50/2 + Textured Nylon/Poly (Soft Handfeel)',
    bnRecommendedThreadType: 'নরম ৫০/২ স্পান পলিয়েস্টার + লুপারে নরম টেক্সচার্ড উলি নাইলন',
    seamBreakdownBn: '৪-থ্রেড ওভারলক (৬০ মি.) + ফ্ল্যাটলক (২২ মি.) + নেক টেপ/লেবেল (৮ মি.)',
    seamBreakdownEn: '4T Overlock (60m) + Flatlock (22m) + Neck tape/label (8m)',
    dozenConeRequirement5000m: 2.42,
  },
  {
    id: 'sports-jersey',
    garmentType: 'Activewear / Sports Lycra Jersey (Flatlock)',
    bnGarmentType: 'স্পোর্টস জার্সি / অ্যাক্টিভওয়্যার (ফ্ল্যাটলক)',
    category: 'knit',
    averageMetersPerGarment: 210,
    needleMetersSharePct: 30,
    looperMetersSharePct: 70,
    wastePercentage: 15,
    recommendedThreadType: 'Core-Spun 120 (Needles) + Soft Stretch Textured Poly/Nylon (Loopers)',
    bnRecommendedThreadType: '১২০ নং কোর-স্পান + লুপারে ইলাস্টিক উলি নাইলন (নরম জয়েন্ট)',
    seamBreakdownBn: '৪-নিডেল ৬-থ্রেড ফ্ল্যাটলক (১৪৫ মি.) + ওভারলক (৪০ মি.) + বারট্যাক/হেম (২৫ মি.)',
    seamBreakdownEn: '4N6T Flatlock seams (145m) + Overlock (40m) + Coverstitch hem (25m)',
    dozenConeRequirement5000m: 5.8,
  },
  {
    id: 'formal-shirt',
    garmentType: 'Formal Woven Shirt (Full Sleeve)',
    bnGarmentType: 'ফরমাল ওভেন শার্ট (পপলিন/অক্সফোর্ড ফুল হাতা)',
    category: 'woven',
    averageMetersPerGarment: 165,
    needleMetersSharePct: 50,
    looperBobbinSharePct: 50,
    looperMetersSharePct: 50,
    wastePercentage: 12,
    recommendedThreadType: 'Poly-Wrap Poly-Core (PPC) 120 / Tex 24-27',
    bnRecommendedThreadType: 'পলি-কোর স্পান ১২০ নং / Tex ২৪–২৭ (উচ্চ টান সহ্যক্ষম)',
    seamBreakdownBn: 'সিঙ্গেল নিডেল প্লেইন (৬৫ মি.) + ৫-থ্রেড ওভারলক/FOFA (৮০ মি.) + বাটন/হোল ও কাফ (২০ মি.)',
    seamBreakdownEn: 'Lockstitch (65m) + 5T Overlock/Feed-off-arm (80m) + Button/Buttonhole (20m)',
    dozenConeRequirement5000m: 4.43,
  } as GarmentThreadBenchmark & { looperBobbinSharePct?: number },
  {
    id: 'linen-shirt',
    garmentType: 'Linen / Flannel Casual Shirt',
    bnGarmentType: 'লিনেন / ফ্ল্যানেল ক্যাজুয়াল শার্ট',
    category: 'woven',
    averageMetersPerGarment: 180,
    needleMetersSharePct: 48,
    looperMetersSharePct: 52,
    wastePercentage: 13,
    recommendedThreadType: 'Poly-Core 100 / 120 (Tex 27–30) with Fine Anti-Fray Overlock',
    bnRecommendedThreadType: '১০০/১২০ কোর-স্পান (Tex ২৭–৩০) + ঘন ওভারলক এজিং সুতা',
    seamBreakdownBn: 'সাইড ও আর্মহোল ৫-থ্রেড (৯০ মি.) + ডাবল টপস্টিচ/পকেট/ইয়ক (৭০ মি.) + বাটনহোল (২০ মি.)',
    seamBreakdownEn: '5T Safety (90m) + Double Topstitch/Pocket/Yoke (70m) + Buttonhole (20m)',
    dozenConeRequirement5000m: 4.88,
  },
  {
    id: 'chino-pant',
    garmentType: 'Chino / Formal Trouser Pant',
    bnGarmentType: 'চিনো টুইল / ফরমাল ট্রাউজার প্যান্ট',
    category: 'woven',
    averageMetersPerGarment: 215,
    needleMetersSharePct: 42,
    looperMetersSharePct: 58,
    wastePercentage: 14,
    recommendedThreadType: 'Core-Spun Tex 40 (Main) + Core-Spun Tex 27 (Pocket & Overlock)',
    bnRecommendedThreadType: 'মূল সিমে Tex ৪০ কোর-স্পান + পকেট/ওভারলকে Tex ২৭ সুতা',
    seamBreakdownBn: 'ইনসিম/আউটসিম ৫-থ্রেড বা চেইনস্টিচ (১২০ মি.) + ওয়েস্টব্যান্ড/ফ্লাই/পকেট (৭৫ মি.) + বারট্যাক (২০ মি.)',
    seamBreakdownEn: '5T Safety/Chainstitch legs (120m) + Waistband/Fly/Pocket (75m) + Bartacks (20m)',
    dozenConeRequirement5000m: 5.88,
  },
  {
    id: 'cargo-pant',
    garmentType: 'Multi-Pocket Cargo / Workwear Pant',
    bnGarmentType: 'কার্গো প্যান্ট (৬–৮ পকেট ও টপস্টিচ)',
    category: 'woven',
    averageMetersPerGarment: 275,
    needleMetersSharePct: 46,
    looperMetersSharePct: 54,
    wastePercentage: 15,
    recommendedThreadType: 'Heavy Core-Spun Tex 60 (Topstitch) + Tex 40 (Joining & Loopers)',
    bnRecommendedThreadType: 'টপস্টিচে Tex ৬০ হেভি কোর-স্পান + জয়েনিং ও ওভারলকে Tex ৪০',
    seamBreakdownBn: 'কার্গো বেলো পকেট ও ফ্ল্যাপ টপস্টিচ (৯৫ মি.) + সাইড/ইনসিম (১৩০ মি.) + বারট্যাক ৩২টি (৫০ মি.)',
    seamBreakdownEn: 'Cargo pockets/flaps double stitch (95m) + Legs (130m) + 32x Bartacks (50m)',
    dozenConeRequirement5000m: 7.59,
  },
  {
    id: 'denim-jeans',
    garmentType: '5-Pocket Denim Jeans Pant',
    bnGarmentType: '৫-পকেট ডেনিম জিন্স প্যান্ট',
    category: 'denim',
    averageMetersPerGarment: 255,
    needleMetersSharePct: 52,
    looperMetersSharePct: 48,
    wastePercentage: 15,
    recommendedThreadType: 'Heavy Poly-Core Tex 80/105 (Gold/Copper Topstitch) + Tex 40 (Bobbin/OL)',
    bnRecommendedThreadType: 'কনট্রাস্ট টপস্টিচে Tex ৮০/১০৫ হেভি সুতা + ভেতরে Tex ৪০ কোর-স্পান',
    seamBreakdownBn: 'ল্যাপ-ফেল্ড ইনসিম ও ব্যাক রাইজ চেইনস্টিচ (১১০ মি.) + আউটসিম ওভারলক (৭৫ মি.) + পকেট/ফ্লাই/ওয়েস্টব্যান্ড (৭০ মি.)',
    seamBreakdownEn: 'Feed-off-arm chainstitch (110m) + 3T/5T outseam (75m) + Pocket/Fly/Waistband (70m)',
    dozenConeRequirement5000m: 7.04,
  },
  {
    id: 'fleece-hoodie',
    garmentType: 'Fleece Pullover Hoodie (Kangaroo Pocket)',
    bnGarmentType: 'ফ্লিস হুডি জ্যাকেট (ক্যাঙ্গারু পকেটসহ)',
    category: 'heavy',
    averageMetersPerGarment: 280,
    needleMetersSharePct: 34,
    looperMetersSharePct: 66,
    wastePercentage: 15,
    recommendedThreadType: 'Spun Poly 40/2 or Tex 40 + Heavy Textured Poly (Loopers)',
    bnRecommendedThreadType: '৪০/২ বা Tex ৪০ পলিয়েস্টার + লুপারে মোটা সফট টেক্সচার্ড সুতা',
    seamBreakdownBn: '৪-থ্রেড ওভারলক (১৬০ মি.) + ফ্ল্যাটলক / টুইন টপস্টিচ (৭৫ মি.) + হুড/পকেট/আইলেট (৪৫ মি.)',
    seamBreakdownEn: '4T Overlock body/hood (160m) + Flatlock topstitch (75m) + Pocket & Casing (45m)',
    dozenConeRequirement5000m: 7.73,
  },
  {
    id: 'sweatshirt-jogger',
    garmentType: 'Fleece Sweatshirt / Jogger Pant',
    bnGarmentType: 'সোয়েটশার্ট / ফ্লিস জগার্স প্যান্ট',
    category: 'heavy',
    averageMetersPerGarment: 230,
    needleMetersSharePct: 33,
    looperMetersSharePct: 67,
    wastePercentage: 14,
    recommendedThreadType: 'Spun Poly 40/2 + 4-Needle Waistband Kansai Elastic Thread',
    bnRecommendedThreadType: '৪০/২ পলিয়েস্টার + কানসাই ইলাস্টিক কোমরে ১৫০ডি টেক্সচার্ড সুতা',
    seamBreakdownBn: '৪-থ্রেড ওভারলক (১৩৫ মি.) + ফ্ল্যাটলক/কানসাই কোমর (৭০ মি.) + পকেট/বারট্যাক (২৫ মি.)',
    seamBreakdownEn: '4T Overlock (135m) + Kansai/Flatlock waistband & cuffs (70m) + Pocket/Bartack (25m)',
    dozenConeRequirement5000m: 6.29,
  },
  {
    id: 'puffer-jacket',
    garmentType: 'Nylon Puffer / Quilted Winter Jacket',
    bnGarmentType: 'নাইলন পাফার / কুইল্টেড উইন্টার জ্যাকেট',
    category: 'heavy',
    averageMetersPerGarment: 340,
    needleMetersSharePct: 50,
    looperMetersSharePct: 50,
    wastePercentage: 15,
    recommendedThreadType: 'High-Tenacity Bonded Poly / Core-Spun Tex 35–40 (Water-Repellent)',
    bnRecommendedThreadType: 'হাই-টেনাসিটি Tex ৩৫–৪০ ওয়াটার-রিপেলেন্ট কোর-স্পান সুতা',
    seamBreakdownBn: 'কুইল্টিং সারি সেলাই (১৮০ মি.) + জিপার/লাইন/হুড জয়েনিং (১১০ মি.) + লাইনিং ওভারলক (৫০ মি.)',
    seamBreakdownEn: 'Baffle Quilting lines (180m) + Shell & Zipper joining (110m) + Lining serging (50m)',
    dozenConeRequirement5000m: 9.38,
  },
  {
    id: 'chiffon-dress',
    garmentType: 'Ladies Chiffon / Georgette Party Dress',
    bnGarmentType: 'লেডিস শিফন / জর্জেট পার্টি ড্রেস',
    category: 'woven',
    averageMetersPerGarment: 195,
    needleMetersSharePct: 50,
    looperMetersSharePct: 50,
    wastePercentage: 13,
    recommendedThreadType: 'Micro-Filament Poly Core 150 / 180 (Tex 18–21, Zero Pucker)',
    bnRecommendedThreadType: 'অতি চিকন ১৫০/১৮০ নং মাইক্রো-পলি সুতা (Tex ১৮–২১, কুঁচি রোধে)',
    seamBreakdownBn: 'ফ্রেঞ্চ সিম ডাবল-পাস (১০০ মি.) + বেবি রোলড হেম / পিকো (৫৫ মি.) + লাইনিং ও জিপার (৪০ মি.)',
    seamBreakdownEn: 'French seams double pass (100m) + Baby rolled hem (55m) + Lining & invisible zip (40m)',
    dozenConeRequirement5000m: 5.29,
  },
  {
    id: 'shorts-boxer',
    garmentType: 'Swim Shorts / Chino Shorts / Boxer',
    bnGarmentType: 'সুইম শর্টস / চিনো শর্টস / বক্সার',
    category: 'woven',
    averageMetersPerGarment: 135,
    needleMetersSharePct: 40,
    looperMetersSharePct: 60,
    wastePercentage: 12,
    recommendedThreadType: '100% Poly Core Tex 30–35 (Chlorine & Saltwater Safe)',
    bnRecommendedThreadType: '১০০% পলি-কোর Tex ৩০–৩৫ (মজবুত সাইড ও ওয়েস্টব্যান্ড সেলাই)',
    seamBreakdownBn: 'ওভারলক (৭০ মি.) + টপস্টিচ ও পকেট (৪৫ মি.) + ইলাস্টিক ওয়েস্টব্যান্ড (২০ মি.)',
    seamBreakdownEn: 'Overlock (70m) + Topstitch & pocket (45m) + Elastic waistband (20m)',
    dozenConeRequirement5000m: 3.63,
  },
];

export interface ThreadCountSpec {
  ticketNo: string;
  texSize: string;
  neCount: string;
  needleRange: string;
  usageBn: string;
  usageEn: string;
}

export const THREAD_COUNT_SPECS: ThreadCountSpec[] = [
  {
    ticketNo: 'Tkt 180 / 150',
    texSize: 'Tex 16 – 21',
    neCount: '60/2 – 80/2',
    needleRange: 'Singer #7 – #9 (Nm 55–65)',
    usageBn: 'শিফন, সিল্ক সাটিন, অরগ্যানজা ও অতি পাতলা লেডিস টপস',
    usageEn: 'Chiffon, silk satin, organza, ultra-sheer blouses',
  },
  {
    ticketNo: 'Tkt 120',
    texSize: 'Tex 24 – 27',
    neCount: '40/2 – 50/2',
    needleRange: 'Singer #9 – #12 (Nm 65–80)',
    usageBn: 'টি-শার্ট, পোলো, ফরমাল শার্ট, লিনেন ও চিনো পকেট লাইনিং',
    usageEn: 'T-shirts, polo shirts, formal woven shirts, light chinos',
  },
  {
    ticketNo: 'Tkt 80 / 75',
    texSize: 'Tex 35 – 40',
    neCount: '30/2 – 40/3',
    needleRange: 'Singer #12 – #14 (Nm 80–90)',
    usageBn: 'চিনো প্যান্ট, ফ্লিস হুডি, কর্ডুরয়, পাফার ও হালকা ডেনিম',
    usageEn: 'Chinos, hoodies, corduroy, puffers & light twill jackets',
  },
  {
    ticketNo: 'Tkt 50 / 40',
    texSize: 'Tex 60 – 75',
    neCount: '20/2 – 20/3',
    needleRange: 'Singer #14 – #16 (Nm 90–100)',
    usageBn: 'কার্গো প্যান্ট টপস্টিচ, জ্যাকেট ওয়েস্টব্যান্ড ও মিডিয়াম ডেনিম',
    usageEn: 'Cargo topstitch, jackets & 10-12 oz denim',
  },
  {
    ticketNo: 'Tkt 30 / 25',
    texSize: 'Tex 80 – 105',
    neCount: '20/4 – 12/3',
    needleRange: 'Singer #16 – #18 (Nm 100–110)',
    usageBn: 'হেভি ডেনিম জিন্স (১২–১৫ oz) স্যাডেল ও পকেট কনট্রাস্ট টপস্টিচ',
    usageEn: 'Heavy 12-15 oz denim jeans saddle & contrast topstitching',
  },
  {
    ticketNo: 'Textured Poly 150D/1',
    texSize: 'Tex 17 – 22 (Woolly)',
    neCount: '150 Denier',
    needleRange: 'Loopers Only',
    usageBn: 'ওভারলক ও ফ্ল্যাটলক লুপারে ব্যবহার (নরম ও স্ট্রেচি সেলাই)',
    usageEn: 'Overlock & coverstitch loopers for soft stretch seams',
  },
];

export interface SewingNeedleItem {
  singerSize: number;
  metricNm: number;
  tipType: string;
  bnTipType: string;
  suitableFabric: string;
  bnSuitableFabric: string;
  expertTip: string;
  bnExpertTip: string;
}

export const SEWING_NEEDLE_GUIDE: SewingNeedleItem[] = [
  {
    singerSize: 9,
    metricNm: 65,
    tipType: 'Sharp (R / SPI)',
    bnTipType: 'শার্প পয়েন্ট (সূক্ষ্ম ধারালো)',
    suitableFabric: 'Silk, chiffon, organza, light micro-fiber',
    bnSuitableFabric: 'সিল্ক, শিফন, অর্গানজা, অতি পাতলা ওভেন ফেব্রিক',
    expertTip: 'Prevents needle punch holes on fine delicate weave.',
    bnExpertTip: 'পাতলা কাপড়ে সুতা কেটে গর্ত হওয়া রোধ করে।',
  },
  {
    singerSize: 10,
    metricNm: 70,
    tipType: 'Light Ball Point (SES)',
    bnTipType: 'লাইট বল পয়েন্ট (SES)',
    suitableFabric: 'Single Jersey 140-160 GSM, Modal, Viscose knit',
    bnSuitableFabric: 'সিঙ্গেল জার্সি টি-শার্ট (১৪০-১৬০ GSM), মোডাল ও ভিসকস নিট',
    expertTip: 'Crucial for basic knitwear; ball tip pushes knit yarns aside without cutting fiber.',
    bnExpertTip: 'নিট কাপড়ের জন্য আবশ্যক; বল পয়েন্ট সুতাকে না কেটে ফাঁক দিয়ে প্রবেশ করে।',
  },
  {
    singerSize: 11,
    metricNm: 75,
    tipType: 'Medium Ball Point (SUK)',
    bnTipType: 'মিডিয়াম বল পয়েন্ট (SUK)',
    suitableFabric: 'Pique knit (180-220 GSM Polo), Lycra blend, Rib',
    bnSuitableFabric: 'পিকের নিট পোলো শার্ট, লাইক্রা যুক্ত ফেব্রিক, কলার ও কাফ রিব',
    expertTip: 'Best for cotton-spandex stretch fabrics to eliminate needle cut holes.',
    bnExpertTip: 'স্প্যানডেক্স বা লাইক্রা কাপড়ে সুইয়ের আঘাতে সুতা কাটা বন্ধ করে।',
  },
  {
    singerSize: 12,
    metricNm: 80,
    tipType: 'Universal / Regular (R)',
    bnTipType: 'ইউনিভার্সাল / রেগুলার',
    suitableFabric: 'Formal poplin shirt, light twill, rayon, linen',
    bnSuitableFabric: 'ফরমাল পপলিন শার্ট, লিনেন, রেয়ন ও হালকা টুইল',
    expertTip: 'Standard factory default for woven garment lines.',
    bnExpertTip: 'ওভেন শার্ট সেকশনের জন্য স্ট্যান্ডার্ড সুই সাইজ।',
  },
  {
    singerSize: 14,
    metricNm: 90,
    tipType: 'Universal / Heavy Ball',
    bnTipType: 'ইউনিভার্সাল / হেভি সুই',
    suitableFabric: 'Chino pants, corduroy, French Terry (280 GSM), fleece',
    bnSuitableFabric: 'চিনো প্যান্ট, কর্ডুরয়, ফ্রেঞ্চ টেরি ও সুয়েটশার্ট',
    expertTip: 'Provides needle rigidity to prevent deflection over thick seam crossings.',
    bnExpertTip: 'মোটা সিম পার হওয়ার সময় সুই বাঁকা হওয়া ও স্কিপ স্টিচ বন্ধ করে।',
  },
  {
    singerSize: 16,
    metricNm: 100,
    tipType: 'Jeans / Heavy Point (J)',
    bnTipType: 'জিন্স / হেভি পয়েন্ট',
    suitableFabric: 'Denim 10-12 oz, heavy twill, workwear jackets',
    bnSuitableFabric: '১০-১২ আউন্স ডেনিম জিন্স, গ্যাবার্ডিন জ্যাকেট, কার্গো',
    expertTip: 'Thick shank resists high penetration resistance without breaking.',
    bnExpertTip: 'ভারী ডেনিম কাপড়ে সুই ভাঙা ছাড়া মসৃণভাবে সুতা ভেদ করে।',
  },
  {
    singerSize: 18,
    metricNm: 110,
    tipType: 'Heavy Denim (RG / J)',
    bnTipType: 'হেভি ডেনিম ও উল পয়েন্ট',
    suitableFabric: 'Heavy denim 13-15 oz, wool melton, multi-layer waistband',
    bnSuitableFabric: '১৩-১৫ আউন্স হেভি র ডেনিম, উল মেল্টন ও ডাবল ওয়েস্টব্যান্ড',
    expertTip: 'Use for multi-layer felled seams where thinner needles shatter.',
    bnExpertTip: 'একাধিক ভাঁজের শক্ত ডেনিম ওয়েস্টব্যান্ডে সুই ভাঙা বন্ধ করে।',
  },
];
