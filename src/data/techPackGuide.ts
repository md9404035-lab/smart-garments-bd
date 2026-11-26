export interface AcronymItem {
  code: string;
  fullName: string;
  bnName: string;
  explanation: string;
  bnExplanation: string;
  category: 'Measurement' | 'Sewing' | 'Fabric' | 'Trims';
}

export interface POMDetail {
  id: string;
  code: string;
  name: string;
  bnName: string;
  garmentCategory: 'Top' | 'Bottom' | 'All';
  howToMeasure: string;
  bnHowToMeasure: string;
  standardTolerance: string;
  tailorAdjustmentAdvice: string;
  bnTailorAdjustmentAdvice: string;
  diagramCoordinate: string; // e.g. "Neck", "Chest", "Shoulder", "Length", "Sleeve", "Hem", "Waist", "Inseam"
}

export interface CareSymbolItem {
  id: string;
  category: 'Wash' | 'Bleach' | 'Dry' | 'Iron' | 'DryClean' | 'Stitch';
  symbol: string;
  label: string;
  bnLabel: string;
  meaning: string;
  bnMeaning: string;
  factoryRule: string;
  bnFactoryRule: string;
}

export const ACRONYMS_DATA: AcronymItem[] = [
  {
    code: 'POM',
    fullName: 'Point of Measurement',
    bnName: 'পয়েন্ট অব মেজারমেন্ট (পরিমাপের নির্দিষ্ট স্থান)',
    explanation: 'The exact reference location on a garment where measurements must be taken.',
    bnExplanation: 'পোশাকের যে সুনির্দিষ্ট স্থান থেকে ফিতা দিয়ে মাপ নিতে হবে (যেমন: চেস্ট, বডি লেন্থ, আমহোল)।',
    category: 'Measurement'
  },
  {
    code: 'HSP / HPS',
    fullName: 'High Shoulder Point / High Point Shoulder',
    bnName: 'হাই শোল্ডার পয়েন্ট (কাঁধের সর্বোচ্চ শীর্ষবিন্দু)',
    explanation: 'The intersection point between the neck seam and the shoulder seam where vertical lengths are measured.',
    bnExplanation: 'কলার বা নেক সিম এবং শোল্ডার সিমের সংযোগস্থল—যেখান থেকে পোশাকের মোট বডি লেন্থ মাপা শুরু হয়।',
    category: 'Measurement'
  },
  {
    code: 'CF / CB',
    fullName: 'Center Front / Center Back',
    bnName: 'সেন্টার ফ্রন্ট / সেন্টার ব্যাক (সামনে বা পেছনের কেন্দ্ররেখা)',
    explanation: 'The vertical center line dividing the front or back of the garment into two equal halves.',
    bnExplanation: 'পোশাকের সামনের বা পেছনের ঠিক মাঝখানের লাইন। প্লাকেট, বোতাম বা ব্যাক নেক ড্রপ মাপার বেস লাইন।',
    category: 'Measurement'
  },
  {
    code: 'SS',
    fullName: 'Side Seam',
    bnName: 'সাইড সিম (পার্শ্ববর্তী সেলাই লাইন)',
    explanation: 'The seam joining the front and back panels from the underarm to the bottom hem.',
    bnExplanation: 'বগলের নিচ থেকে নিচের ঘের পর্যন্ত সামনের ও পেছনের পার্ট জোড়া লাগানোর সেলাই।',
    category: 'Sewing'
  },
  {
    code: 'SPI',
    fullName: 'Stitches Per Inch',
    bnName: 'স্টিচেস পার ইঞ্চি (প্রতি ইঞ্চিতে সেলাইয়ের সংখ্যা)',
    explanation: 'The stitch density count per one inch. Standard knitwear is 10-12 SPI, shirts are 14-16 SPI.',
    bnExplanation: '১ ইঞ্চিতে কতটি সেলাই পড়েছে তার সংখ্যা। নিট কাপড়ে সাধারণত ১০-১২ এসপিআই, ফরমাল শার্টে ১৪-১৬ এসপিআই রাখা হয়।',
    category: 'Sewing'
  },
  {
    code: 'GSM',
    fullName: 'Grams per Square Meter',
    bnName: 'জিএসএম (কাপড়ের প্রতি বর্গমিটারের ওজন)',
    explanation: 'Weight and thickness of fabric. Light tee is 140-160 GSM, heavy hoodie is 300-340 GSM.',
    bnExplanation: 'কাপড়ের ঘনত্ব বা পুরুত্ব। সাধারণ টি-শার্ট ১৫০-১৮০ জিএসএম, শীতের হুডি ৩০০-৩৫০ জিএসএম হয়ে থাকে।',
    category: 'Fabric'
  },
  {
    code: 'DTM',
    fullName: 'Dye To Match',
    bnName: 'ডাই টু ম্যাচ (কাপড়ের রঙের সাথে হুবহু মিলানো)',
    explanation: 'Threads, buttons, zippers or trims must exactly match the base fabric color.',
    bnExplanation: 'সেলাইয়ের সুতা, বোতাম বা জিপার কাপড়ের শেডের সাথে হুবহু এক রঙের হতে হবে।',
    category: 'Trims'
  },
  {
    code: 'BOM',
    fullName: 'Bill of Materials',
    bnName: 'বিল অব ম্যাটেরিয়ালস (সকল উপাদান ও ট্রিমসের তালিকা)',
    explanation: 'Comprehensive list of fabrics, threads, interlinings, buttons, labels, and polybags.',
    bnExplanation: 'পোশাক তৈরিতে প্রয়োজনীয় ফেব্রিক, লেবেল, বাটন, থ্রেড, হ্যাংট্যাগ ইত্যাদির সম্পূর্ণ কাঁচামাল তালিকা।',
    category: 'Trims'
  },
  {
    code: 'AOP',
    fullName: 'All Over Print',
    bnName: 'অল ওভার প্রিন্ট (পুরো কাপড় জুড়ে একটানা প্রিন্ট)',
    explanation: 'A continuous repeating pattern printed across the entire fabric roll before cutting.',
    bnExplanation: 'পুরো কাপড়ের থানে রোল আকারে ছাপা প্রিন্ট, যা কাটিং করার সময় প্যাটার্ন ম্যাচিং করতে হয়।',
    category: 'Fabric'
  },
  {
    code: 'TM',
    fullName: 'Tape Margin / Seam Margin',
    bnName: 'টেপ মার্জিন বা সিম মার্জিন',
    explanation: 'The exact margin width left from edge for stitching or binding.',
    bnExplanation: 'সেলাইয়ের কিনারা থেকে যে নির্দিষ্ট দূরত্বে স্টিচ পড়বে (যেমন ১/১৬ বা ১/৮ ইঞ্চি)।',
    category: 'Sewing'
  },
  {
    code: 'FPT',
    fullName: 'Fabric Performance Test',
    bnName: 'ফেব্রিক পারফরম্যান্স টেস্ট',
    explanation: 'Laboratory testing for shrinkage, color fastness, pilling, and torque spirality.',
    bnExplanation: 'ল্যাবে কাপড়ের রঙ ওঠা, ওয়াশ শ্রিঙ্কেজ, পিলিং বা কাপড়ের মোচড়ানো (টর্ক) টেস্টের অনুমোদন।',
    category: 'Fabric'
  }
];

export const POM_DETAILS: POMDetail[] = [
  {
    id: 'pom-length',
    code: 'POM-01',
    name: 'Total Body Length (HSP to Hem)',
    bnName: 'মোট বডি লেন্থ (হাই শোল্ডার পয়েন্ট থেকে নিচের হেম)',
    garmentCategory: 'Top',
    howToMeasure: 'Lay garment flat without pulling. Place tape measure at the highest shoulder point (intersection of collar seam and shoulder seam) and measure straight down parallel to center front to the lowest edge of bottom hem.',
    bnHowToMeasure: 'পোশাকটি টানটান না করে টেবিলের ওপর সমানভাবে বিছিয়ে নিন। কলার ও শোল্ডারের সংযোগস্থলের সর্বোচ্চ পয়েন্টে (HSP) ফিতার শুরু রেখে সেন্টার ফ্রন্টের সমান্তরালে নিচে বটম হেমের শেষ প্রান্ত পর্যন্ত মাপুন।',
    standardTolerance: '±1.0 cm (±3/8 inch)',
    tailorAdjustmentAdvice: 'If length is short, check bottom hem fold allowance (reduce hem from 1" to 3/4") or increase pattern body length.',
    bnTailorAdjustmentAdvice: 'দৈর্ঘ্য কম হলে বটম হেম ফোল্ড একটু কমিয়ে নিন অথবা প্যাটার্নে বডি লেন্থ বৃদ্ধি করুন।',
    diagramCoordinate: 'Length'
  },
  {
    id: 'pom-chest',
    code: 'POM-02',
    name: '1/2 Chest Width (2.5cm below Armhole)',
    bnName: '১/২ চেস্ট প্রস্থ (বগলের ২.৫ সেমি বা ১ ইঞ্চি নিচে)',
    garmentCategory: 'Top',
    howToMeasure: 'Smooth out garment. Measure 2.5cm (1 inch) straight down from the underarm seam corner on both sides, then measure straight across from side seam to side seam.',
    bnHowToMeasure: 'পোশাকটি মসৃণ করুন। বগলের সাইড সিম জয়েন্ট থেকে ঠিক ২.৫ সেমি নিচে চিহ্নিত করুন। এরপর এক সাইড সিম থেকে অপর সাইড সিম পর্যন্ত সোজা ফিতা ধরে মাপ নিন।',
    standardTolerance: '±0.5 cm to ±0.8 cm (±1/4 inch)',
    tailorAdjustmentAdvice: 'Critical fit point! If chest is too tight, open side seam and reduce overlock seam bite from 3/8" to 1/4" or re-grade pattern side taper.',
    bnTailorAdjustmentAdvice: 'এটি বায়ারের সবচেয়ে ক্রিটিক্যাল পয়েন্ট! টাইট হলে সাইড ওভারলক সিমে ৩/৮ ইঞ্চির জায়গায় ১/৪ ইঞ্চি মার্জিন ধরুন অথবা প্যাটার্নে সাইড সিম বাড়ান।',
    diagramCoordinate: 'Chest'
  },
  {
    id: 'pom-shoulder',
    code: 'POM-03',
    name: 'Across Shoulder (Seam to Seam)',
    bnName: 'শোল্ডার প্রস্থ (কাঁধের সিম থেকে সিম)',
    garmentCategory: 'Top',
    howToMeasure: 'Lay back of garment flat. Measure horizontally straight across from the outer shoulder/sleeve seam intersection on the left to the right side.',
    bnHowToMeasure: 'পোশাকের পেছনের অংশ ফ্ল্যাট করুন। বাম কাঁধের হাতা জোড়ার শেষ প্রান্ত থেকে ডান কাঁধের হাতা জোড়ার শেষ প্রান্ত পর্যন্ত আড়াআড়ি সোজা মাপুন।',
    standardTolerance: '±0.5 cm (±1/4 inch)',
    tailorAdjustmentAdvice: 'If shoulder drops too far down arm, reduce shoulder width on pattern by 0.5cm and check armhole curve balance.',
    bnTailorAdjustmentAdvice: 'শোল্ডার বেশি ঝুলে গেলে প্যাটার্নে কাঁধের মাপ ০.৫ সেমি কমিয়ে আমহোল কার্ভ পুনরায় সেট করুন।',
    diagramCoordinate: 'Shoulder'
  },
  {
    id: 'pom-sleeve',
    code: 'POM-04',
    name: 'Sleeve Length (From Shoulder Seam)',
    bnName: 'হাতার দৈর্ঘ্য (শোল্ডার সিম থেকে কাফ পর্যন্ত)',
    garmentCategory: 'Top',
    howToMeasure: 'Smooth sleeve along top fold. Measure along the outside fold from the top shoulder seam point straight down to the edge of the cuff or sleeve hem.',
    bnHowToMeasure: 'হাতাটি উপরের ভাঁজ বরাবর সমান করুন। শোল্ডার সিমের সংযোগবিন্দু থেকে হাতার উপরের এজ বরাবর হাতার মুখের কাফ বা হেমের শেষ মাথা পর্যন্ত মাপুন।',
    standardTolerance: '±0.5 cm (±1/4 inch)',
    tailorAdjustmentAdvice: 'If sleeve is too long, fold cuff deeper or trim sleeve cap height slightly.',
    bnTailorAdjustmentAdvice: 'হাতার ঝুল বড় হলে কাফ ফোল্ড কিছুটা বড় করুন অথবা স্লিভ ক্যাপের হাইট সামান্য অ্যাডজাস্ট করুন।',
    diagramCoordinate: 'Sleeve'
  },
  {
    id: 'pom-armhole',
    code: 'POM-05',
    name: 'Armhole Curved (Along Seam)',
    bnName: 'আমহোল কার্ভ (বগলের বাঁকানো সেলাই বরাবর)',
    garmentCategory: 'Top',
    howToMeasure: 'Stand measuring tape on edge. Follow the curved seam line from the top shoulder point down to the underarm side seam junction.',
    bnHowToMeasure: 'ফিতাটি সোজা না রেখে খাড়া বা বাঁকিয়ে ধরুন। শোল্ডারের উপর থেকে বগলের নিচের সংযোগস্থল পর্যন্ত পুরো বাঁকা সেলাই লাইনের ওপর দিয়ে মাপুন।',
    standardTolerance: '±0.5 cm',
    tailorAdjustmentAdvice: 'If tight under armpit, scoop the front armhole curve by 0.3cm without changing across shoulder.',
    bnTailorAdjustmentAdvice: 'বগলের নিচে টান লাগলে শোল্ডার না কমিয়ে ফ্রন্ট আর্মহোল কার্ভ সামান্য স্কুপ (গর্ত) করে নিন।',
    diagramCoordinate: 'Armhole'
  },
  {
    id: 'pom-neck',
    code: 'POM-06',
    name: 'Front Neck Drop (From HSP Line)',
    bnName: 'ফ্রন্ট নেক ড্রপ (এইচএসপি রেখা থেকে গলার গভীরতা)',
    garmentCategory: 'Top',
    howToMeasure: 'Create imaginary horizontal line across High Shoulder Points. Measure vertically down perpendicular to the Center Front neck seam edge.',
    bnHowToMeasure: 'দুই শোল্ডার হাই পয়েন্টের মাঝে একটি কাল্পনিক সোজা লাইন টানুন। সেই লাইন থেকে সোজা নিচে সেন্টার ফ্রন্ট নেক ব্যান্ডের উপরের কিনারা পর্যন্ত মাপুন।',
    standardTolerance: '±0.3 cm to ±0.5 cm',
    tailorAdjustmentAdvice: 'If neck gaps or droops, reduce front neck drop or increase neck rib tension by 5%.',
    bnTailorAdjustmentAdvice: 'গলা বড় বা ফাঁকা হয়ে গেলে নেক ড্রপ কিছুটা তুলুন অথবা রিব কাপড়ের স্ট্রেচ টান ৫% বাড়িয়ে সেলাই করুন।',
    diagramCoordinate: 'Neck'
  },
  {
    id: 'pom-waist-pant',
    code: 'POM-07',
    name: 'Waist Width Relaxed (Pants / Bottoms)',
    bnName: 'কোমর রিলাক্সড (প্যান্ট বা ট্রাউজারের স্বাভাবিক মাপ)',
    garmentCategory: 'Bottom',
    howToMeasure: 'Button waistband closed. Pull back and front waistband aligned evenly. Measure straight across top edge from left side to right side.',
    bnHowToMeasure: 'প্যান্টের বাটন বা জিপার বন্ধ করুন। পেছনের ও সামনের কোমর সমানভাবে সমান্তরাল রেখে বাম থেকে ডান প্রান্ত পর্যন্ত মাপুন।',
    standardTolerance: '±0.7 cm (±1/4 inch)',
    tailorAdjustmentAdvice: 'Vanity sizing: US buyers often require 1 to 1.5 inches larger actual measurement than stamped size label.',
    bnTailorAdjustmentAdvice: 'ইউএস বায়ারদের ক্ষেত্রে ট্যাগের সাইজের চেয়ে প্রকৃত কোমর ১ থেকে ১.৫ ইঞ্চি ঢিলা রাখতে হয়।',
    diagramCoordinate: 'Waist'
  },
  {
    id: 'pom-inseam',
    code: 'POM-08',
    name: 'Inseam Length (Crotch to Hem)',
    bnName: 'ইনসিম দৈর্ঘ্য (ক্রোচ বা বগলের সংযোগস্থল থেকে পায়ের শেষ মাথা)',
    garmentCategory: 'Bottom',
    howToMeasure: 'Spread trouser leg flat along inseam seam. Place tape at the exact center crotch cross-seam and measure straight down to bottom leg hem.',
    bnHowToMeasure: 'প্যান্টের পা ভেতরের সেলাই বরাবর বিছিয়ে নিন। দুই পায়ের সংযোগস্থলের সেন্টার ক্রস-সিম থেকে পায়ের নিচের হেম পর্যন্ত সোজা ফিতা ধরে মাপুন।',
    standardTolerance: '±1.0 cm',
    tailorAdjustmentAdvice: 'Wash shrinkage in denim is severe lengthwise (-3%). Always add shrinkage allowance before cutting!',
    bnTailorAdjustmentAdvice: 'ডেনিম ওয়াশের পর ইনসিম লেন্থে ৩% পর্যন্ত ছোট হয়ে যায়। কাটিংয়ের আগে ওয়াশ শ্রিঙ্কেজ যোগ করে কাটতে হবে।',
    diagramCoordinate: 'Inseam'
  }
];

export const CARE_SYMBOLS: CareSymbolItem[] = [
  {
    id: 'sym-wash-30',
    category: 'Wash',
    symbol: '30°C',
    label: 'Machine Wash 30°C (Cold/Delicate)',
    bnLabel: 'মেশিন ওয়াশ ৩০ ডিগ্রি (ঠান্ডা পানি)',
    meaning: 'Wash with maximum water temperature of 30°C. Standard for cotton knits and dyed t-shirts.',
    bnMeaning: 'সর্বোচ্চ ৩০ ডিগ্রি সেলসিয়াস তাপমাত্রায় ধুতে হবে। নিট কাপড় ও ডাইড টি-শার্টের স্বাভাবিক নিয়ম।',
    factoryRule: 'Ensure sample shrinkage testing matches 30°C cycle.',
    bnFactoryRule: 'স্যাম্পলের শ্রিঙ্কেজ টেস্ট ৩০ ডিগ্রিতেই করাতে হবে।'
  },
  {
    id: 'sym-wash-40',
    category: 'Wash',
    symbol: '40°C',
    label: 'Machine Wash 40°C (Warm)',
    bnLabel: 'মেশিন ওয়াশ ৪০ ডিগ্রি (কুসুম গরম পানি)',
    meaning: 'Standard wash for woven shirts, twill chinos, and cotton polos.',
    bnMeaning: 'ফরমাল শার্ট, চিনো প্যান্ট ও পোলোর জন্য স্ট্যান্ডার্ড ওয়াশ সাইকেল।',
    factoryRule: 'Color fastness to wash rating must be Grade 4 or higher.',
    bnFactoryRule: 'কালার ফাস্টনেস রেটিং গ্রেড ৪ বা তার উপরে থাকতে হবে।'
  },
  {
    id: 'sym-no-bleach',
    category: 'Bleach',
    symbol: '▲̸',
    label: 'Do Not Bleach',
    bnLabel: 'ব্লিচ করা সম্পূর্ণ নিষেধ',
    meaning: 'No chlorine or oxygen bleach may be used on this garment.',
    bnMeaning: 'ক্লোরিন বা অক্সিজেন জাতীয় কোনো রাসায়নিক ব্লিচ ব্যবহার করা যাবে না।',
    factoryRule: 'Care label must clearly state "Do Not Bleach" for dark colors.',
    bnFactoryRule: 'ডার্ক বা রঙিন কাপড়ের কেয়ার লেবেলে এই চিহ্ন থাকা বাধ্যতামূলক।'
  },
  {
    id: 'sym-iron-med',
    category: 'Iron',
    symbol: '••',
    label: 'Medium Iron (Max 150°C)',
    bnLabel: 'মিডিয়াম আয়রন (১৫০° সেলসিয়াস)',
    meaning: 'Iron at medium temperature setting. Standard for cotton/poly blends and knitwear.',
    bnMeaning: 'মাঝারি তাপে ইস্ত্রি করতে হবে। কটন ও পলিয়েস্টার মিশ্রিত কাপড়ের স্ট্যান্ডার্ড।',
    factoryRule: 'Do not iron directly over plastic rubber print or heat seal labels.',
    bnFactoryRule: 'রাবার প্রিন্ট বা হিট সিল লেবেলের ওপর সরাসরি গরম আয়রন লাগানো যাবে না।'
  },
  {
    id: 'sym-tumble-low',
    category: 'Dry',
    symbol: '◉',
    label: 'Tumble Dry Low Heat',
    bnLabel: 'লো হিটে ড্রায়ারে শুকানো যাবে',
    meaning: 'Dry in rotary tumble dryer at gentle low temperature setting.',
    bnMeaning: 'মেশিন ড্রায়ারে মৃদু তাপে শুকানো যাবে। অতিরিক্ত তাপে শ্রিঙ্কেজ বাড়বে।',
    factoryRule: 'Use tumble dry allowance in garment pattern (+3% length).',
    bnFactoryRule: 'ড্রায়ারে শুকালে কাপড় বেশি কুঁচকায়, তাই প্যাটার্নে ৩% বাড়তি শ্রিঙ্কেজ দিতে হয়।'
  },
  {
    id: 'sym-stitch-514',
    category: 'Stitch',
    symbol: 'ISO 514',
    label: '4-Thread Overlock (Mock Safety Stitch)',
    bnLabel: '৪-থ্রেড ওভারলক সেলাই (ISO 514)',
    meaning: 'The universal industrial knitwear stitch for side seams, armholes, and shoulders.',
    bnMeaning: 'নিটওয়্যারের সাইড সিম, শোল্ডার ও আমহোল জোড়া দেওয়ার বিশ্বজনীন স্ট্যান্ডার্ড ৪-সুতা ওভারলক।',
    factoryRule: 'Standard seam margin: 3/8" (9.5mm), needle gauge: 2mm.',
    bnFactoryRule: 'স্ট্যান্ডার্ড সিম এলাউন্স: ৩/৮ ইঞ্চি (০.৯৫ সেমি), নিডল গেজ ২ মিমি।'
  },
  {
    id: 'sym-stitch-602',
    category: 'Stitch',
    symbol: 'ISO 602',
    label: 'Flatlock / Coverstitch (Bottom & Sleeve Hem)',
    bnLabel: 'ফ্ল্যাটলক / কভারস্টিচ (বটম ও স্লিভ হেম)',
    meaning: 'Elastic bottom hem finishing with twin needle top and looper thread underneath.',
    bnMeaning: 'টি-শার্ট ও পোলোর নিচের হেম ও হাতার মুখে স্থিতিস্থাপক ২-নিডল কভারস্টিচ ফিনিশ।',
    factoryRule: 'Hem width 1" (2.54cm), SPI 11-12 with high stretch recovery.',
    bnFactoryRule: 'হেম উইডথ ১ ইঞ্চি (২.৫৪ সেমি), প্রতি ইঞ্চিতে ১১-১২টি সেলাই থাকবে।'
  }
];
