export type BuyerCountryRegion = 'Europe / UK' | 'USA / America' | 'Japan / Asia';

export interface CountryBuyerStandard {
  id: string;
  region: BuyerCountryRegion;
  flagAndTitleBn: string;
  flagAndTitleEn: string;
  majorBuyers: string;
  unitSystemBn: string;
  toleranceRuleBn: string;
  stitchCodeSystemBn: string;
  safetyAndComplianceBn: string;
  sampleManKeyRuleBn: string;
}

export interface TechPackConstructionCallout {
  stepNum: string;
  calloutEn: string;
  meaningBn: string;
}

export interface TechPackBomRow {
  itemEn: string;
  itemBn: string;
  specEn: string;
  placementBn: string;
}

export interface BuyerTechPackDocumentSheet {
  countryGroup: BuyerCountryRegion;
  countryLabelBn: string;
  countryLabelEn: string;
  rawTechPackHeaderEn: string;
  constructionSteps: TechPackConstructionCallout[];
  bomSpecs: TechPackBomRow[];
}

export const COUNTRY_BUYER_TECHPACK_STANDARDS: CountryBuyerStandard[] = [
  {
    id: 'eu-uk',
    region: 'Europe / UK',
    flagAndTitleBn: 'ইউরোপ ও যুক্তরাজ্য (H&M, Zara, M&S, Primark, C&A)',
    flagAndTitleEn: 'Europe & UK Buyers (H&M, Zara, M&S, Primark, C&A)',
    majorBuyers: 'H&M · Zara (Inditex) · Marks & Spencer · Primark · C&A · Next · Decathlon',
    unitSystemBn: 'মেট্রিক সিস্টেম: সব মাপ সেন্টিমিটার (cm) ও মিলিমিটারে (mm) লেখা থাকে।',
    toleranceRuleBn: 'কড়া টলারেন্স: চেস্ট/কোমর সাধারণত ±0.5 cm থেকে ±0.8 cm এবং কলার ±0.2–0.3 cm।',
    stitchCodeSystemBn: 'ISO 4915 স্টিচ কোড লেখে: 301 (প্লেইন), 401 (চেইন), 514 (৪-থ্রেড ওভারলক), 602/605 (ফ্ল্যাটলক)।',
    safetyAndComplianceBn: 'REACH কেমিক্যাল ফ্রি, Nickel-free বাটন/রিভেট, Oeko-Tex Standard 100 এবং বহুভাষী Care Symbol বাধ্যতামূলক।',
    sampleManKeyRuleBn: 'স্যাম্পল রুমে অবশ্যই সেমি-তে ফিতা ধরতে হবে এবং টেক প্যাকে দেওয়া "DTM" ( কাপড়ের হুবহু রঙ) সুতা-ট্রিম মেলাতে হবে।',
  },
  {
    id: 'usa',
    region: 'USA / America',
    flagAndTitleBn: 'আমেরিকা ও কানাডা (Levi’s, Nike, Gap, Carter’s, Walmart, Target)',
    flagAndTitleEn: 'USA & North America (Levi’s, Nike, Gap, Carter’s, Walmart)',
    majorBuyers: 'Levi’s · Nike · Gap / Old Navy · Carter’s · Walmart · Target · PVH (Tommy/CK)',
    unitSystemBn: 'ইম্পেরিয়াল সিস্টেম: বেশিরভাগ মাপ ইঞ্চি (Inch) ও ভগ্নাংশে যেমন 1/8", 1/4", 3/8", 1/2", 5/8", 1" লেখা থাকে।',
    toleranceRuleBn: 'টলারেন্স ইঞ্চিতে থাকে: যেমন ±1/4" (০.৬৪ সেমি) বা ±1/2" (১.২৭ সেমি)।',
    stitchCodeSystemBn: 'ASTM D6193 কোড + সাধারণ ইংরেজি নোট যেমন "SNLS 14 SPI", "3/8 in O/L SA", "5-Th Safety Stitch"।',
    safetyAndComplianceBn: 'CPSIA ও ASTM আইন: বাচ্চাদের পোশাকে Drawstring নিষিদ্ধ, স্ন্যাপ পুল-টেস্ট (১৫-১৭ lbs) এবং সিসা/থ্যালেট ফ্রি প্রিন্ট।',
    sampleManKeyRuleBn: 'আমেরিকান বায়ারের ইঞ্চি টেক প্যাক পড়ার সময় ১" = ২.৫৪ সেমি এবং ৩/৮" = ০.৯৫ সেমি ধরে কাটিং ফিক্স করবেন।',
  },
  {
    id: 'japan',
    region: 'Japan / Asia',
    flagAndTitleBn: 'জাপান (Uniqlo / Fast Retailing, Muji, Asics, Mizuno)',
    flagAndTitleEn: 'Japan Buyers (Uniqlo, Muji, Asics, Mizuno)',
    majorBuyers: 'Uniqlo (Fast Retailing) · GU · Muji · Asics · Mizuno',
    unitSystemBn: 'সূক্ষ্ম মেট্রিক (mm & cm): প্রতিটি ভাঁজ, সিম এবং কাটিং গ্যাপ মিলিমিটারে (mm) হিসাব করা হয়।',
    toleranceRuleBn: 'বিশ্বের সবচেয়ে কড়া টলারেন্স: চেস্ট/লেন্থে ±0.3 cm থেকে ±0.5 cm এবং সুতা কাটার বাড়তি লেজ ≤ 3 mm।',
    stitchCodeSystemBn: 'নিখুঁত SPI উল্লেখ থাকে: যেমন পাতলা জার্সিতে 15–16 SPI ও ফ্ল্যাটলকে 14 SPI (কোনো স্কিপ বা লুজ স্টিচ চলবে না)।',
    safetyAndComplianceBn: '১০০% ডাবল-পাস নিডেল ডিটেক্টর, ব্রোকেন নিডেল লগ বুক (Broken Needle Envelope) এবং জিরো টর্ক/স্পাইরালিটি (≤ ২%)।',
    sampleManKeyRuleBn: 'জাপানি টেক প্যাকে জয়েন্টের জায়গায় সুতার জট বা ৩ মিমির বেশি সুতা ঝুলে থাকলে সাথে সাথে স্যাম্পল রিজেক্ট হয়।',
  },
  {
    id: 'bags-tech',
    region: 'Europe / UK',
    flagAndTitleBn: 'আউটডোর ও ব্যাকপ্যাক/ট্রাভেল ব্যাগ (Decathlon, North Face, Herschel)',
    flagAndTitleEn: 'Outdoor, Techwear & Backpack Specs (Decathlon, North Face, Herschel)',
    majorBuyers: 'The North Face · Decathlon (Quechua) · Columbia · Herschel · Jansport',
    unitSystemBn: 'cm / mm + ভার-বহন ও ওয়াটারপ্রুফ টেস্ট: Denier (600D/1680D), কলাম (mm H2O) ও পুল ফোর্স (Newton)।',
    toleranceRuleBn: 'বাফেল/কুইল্টিংয়ে ±0.5 cm; ব্যাগ স্ট্র্যাপ বা স্লিং বেল্টে Box-X ও ৪২-স্টিচ বারট্যাক обязаক।',
    stitchCodeSystemBn: 'হেভি ওয়াকিং-ফুট / কম্পিউটার প্যাটার্ন ট্যাকার (AMS-210), 10 mm বায়াস বাইন্ডিং (A10), #10 YKK জিপার ও সিম-সিলিং টেপ।',
    safetyAndComplianceBn: 'পুল-অফ টেস্ট (স্ট্র্যাপে ≥ ২০০N টান), ওয়াটার রিপেলেন্ট (PFC-Free DWR) ও থার্মো-বাফেল ডাউন প্রুফ টেস্ট।',
    sampleManKeyRuleBn: 'জ্যাকেট কুইল্টিং বা ব্যাগের ভেতর মোটা ফোম দিলে কাপড় ৫–১০% ছোট হয় — প্যাটার্নে অবশ্যই ইজ অ্যালাউন্স বাড়িয়ে কাটবেন।',
  },
];

export const TECH_PACK_DOCUMENT_SHEETS: Record<string, BuyerTechPackDocumentSheet> = {
  'tp-hm-tshirt': {
    countryGroup: 'Europe / UK',
    countryLabelBn: '🇸🇪 সুইডেন / ইউরোপ · মেট্রিক (cm / mm)',
    countryLabelEn: 'Sweden / Europe · Metric (cm / mm)',
    rawTechPackHeaderEn: `BUYER: H&M / PRIMARK (EUROPE)   | UNIT: CM (METRIC)   | STAGE: 1ST FIT → PP
STYLE: HM-26-CREW-180           | FABRIC: 100% CO SJ 180 GSM | RIB: 220 GSM 1x1
STITCH STD: ISO 514 (4-TH O/L) 11-12 SPI · ISO 602 (FLATLOCK) 5.6mm GAUGE
COMPLIANCE: OEKO-TEX 100 · REACH CHEMICAL FREE · COLOR THREAD: DTM`,
    constructionSteps: [
      {
        stepNum: '①',
        calloutEn: 'Neckline: 1x1 Rib collar (1.8 cm finish height), 4-th O/L join + 1 cm herringbone back neck twill tape + 1/16" edge lockstitch.',
        meaningBn: 'গলায় ১×১ রিবের তৈরি উচ্চতা ১.৮ সেমি; ৪-থ্রেড ওভারলকে বসিয়ে পেছনে ১ সেমি টুইল টেপ দিয়ে ১/১৬ ইঞ্চি ধার ঘেঁষে প্লেইন টপস্টিচ হবে।',
      },
      {
        stepNum: '②',
        calloutEn: 'Shoulder Seam: 4-th O/L (3/8" / 1.0 cm SA) with clear Mobilon tape inside back shoulder to prevent stretching.',
        meaningBn: 'শোল্ডার জয়েন্টে ১ সেমি মার্জিনে ওভারলকের ভেতর স্বচ্ছ মবিলন টেপ দিতে হবে যাতে পরার পর কাঁধ ঝুলে না পড়ে।',
      },
      {
        stepNum: '③',
        calloutEn: 'Armhole & Side Seam: Continuous 4-th O/L (1.0 cm SA); underarm cross-seams must align within ±2 mm.',
        meaningBn: 'বগল ও সাইড সিম ১ সেমি ওভারলক; বগলের তলার জয়েন্ট (Cross-point) ±২ মিমির মধ্যে সোজা মিলতে হবে।',
      },
      {
        stepNum: '④',
        calloutEn: 'Sleeve & Bottom Hem: 2.5 cm (1") turn-up hem via 3-needle Flatlock (5.6 mm gauge, 12 SPI, no roping).',
        meaningBn: 'হাতা ও নিচের হেমে ২.৫ সেমি ভাঁজ দিয়ে ৫.৬ মিমি ফ্ল্যাটলকে ১২ SPI ঘনত্বে সেলাই (কোনো ঢেউ বা Roping ছাড়া)।',
      },
    ],
    bomSpecs: [
      { itemEn: 'Main Shell Fabric', itemBn: 'মূল কাপড়', specEn: '100% Combed Cotton Single Jersey 180 GSM', placementBn: 'সামনে, পেছনে ও হাতা' },
      { itemEn: 'Neck Rib Trim', itemBn: 'গলার রিব', specEn: '1x1 Cotton/Elastane 95/5 Rib 220 GSM', placementBn: 'নেক ওপেনিং রিব (ডাবল ফোল্ড)' },
      { itemEn: 'Sewing Thread', itemBn: 'সেলাই সুতা', specEn: '100% Spun Poly TKT 120 (O/L Looper Texturized 150D)', placementBn: 'সব সেলাই (DTM কাপড়ের হুবহু রঙ)' },
      { itemEn: 'Labels Placement', itemBn: 'লেবেল প্লেসমেন্ট', specEn: 'Woven Main Label + Multi-language Care Label', placementBn: 'মেইন লেবেল ব্যাক-নেক সেন্টার; কেয়ার লেবেল বাম ভেতরে ১০ সেমি উপরে' },
    ],
  },
  'tp-polo-pique': {
    countryGroup: 'USA / America',
    countryLabelBn: '🇺🇸 আমেরিকা / গ্লোবাল · ইঞ্চি ও সেমি (Inch & cm)',
    countryLabelEn: 'USA / Global · Dual Inch & cm',
    rawTechPackHeaderEn: `BUYER: LACOSTE / US POLO (USA)  | UNIT: INCH & CM      | STAGE: 2ND FIT SAMPLE
STYLE: PL-26-PK-220             | FABRIC: 100% CO PIQUE 220 GSM (LACOSTE KNIT)
PLACKET: 2-BUTTON BOX PLACKET 14x3.2 CM | STITCH: SNLS 14 SPI + BARTACK 42-ST
BUTTONS: 18L (11.5mm) 4-HOLE PEARL RESIN BUTTONS (CROSS-STITCH ATTACH)`,
    constructionSteps: [
      {
        stepNum: '①',
        calloutEn: 'Flat-Knit Collar: Attach with 1/4" SNLS or binding tape cover; collar points must be symmetrical (±1 mm).',
        meaningBn: 'ফ্ল্যাট-নিট কলার ০.৬ সেমি মার্জিনে বসিয়ে কলার টেপ কভার দিন; বাম-ডান কলারের কোণা ±১ মিমির মধ্যে সমান রাখুন।',
      },
      {
        stepNum: '②',
        calloutEn: 'Front Box Placket: Clean 1/16" (1.5 mm) edge topstitch on both sides + crisp 3.2x3.2 cm box tack at bottom.',
        meaningBn: 'সামনের প্লাকেটের দুই ধারে ১.৫ মিমি এজ টপস্টিচ ও নিচে ৩.২×৩.২ সেমি নিখুঁত বক্স-স্টিচ বা ক্রস সেলাই।',
      },
      {
        stepNum: '③',
        calloutEn: 'Armhole Topstitch & Rib Cuff: Set-in sleeve 4-th O/L; rib cuff attached at 1.0 cm SA + flat edge stitch if specified.',
        meaningBn: 'আমহোল ১ সেমি ওভারলক; হাতার মুখে ফ্ল্যাট-নিট কাফ বসানোর জয়েন্ট যেন কুঁচকে না থাকে।',
      },
      {
        stepNum: '④',
        calloutEn: 'Side Vent / Slit: 5.0 cm side slit finished with Herringbone woven tape inside & bartack at top of slit.',
        meaningBn: 'সাইড সিমে নিচে ৫ সেমি কাটা অংশে (Slit) হেরিংবোন টেপ ও ঠিক ওপরে বারট্যাক সিকিউরিটি।',
      },
    ],
    bomSpecs: [
      { itemEn: 'Body Pique Fabric', itemBn: 'বডি পিকে কাপড়', specEn: '100% Combed Ring-Spun Lacoste Pique 220 GSM', placementBn: 'সামনে, পেছনে, হাতা ও প্লাকেট' },
      { itemEn: 'Collar & Cuff', itemBn: 'ফ্ল্যাট-নিট কলার ও কাফ', specEn: 'Yarn-dyed 1x1 Flat Knit 12GG (Zero Curl)', placementBn: 'নেক ও স্লিভ হেম' },
      { itemEn: 'Placket Interlining', itemBn: 'প্লাকেট ফিউজিং', specEn: 'Light Woven Fusible Interlining (45 GSM)', placementBn: 'প্লাকেটের ভেতর + বক্স অংশ' },
      { itemEn: 'Buttons & Care', itemBn: 'বোতাম ও কেয়ার লেবেল', specEn: '2 pcs 18L 4-Hole Pearl Button + 1 Spare on Care', placementBn: 'প্লাকেটে ২টা; অতিরিক্ত ১টা কেয়ার লেবেলের সাথে সেলাই' },
    ],
  },
  'tp-hoodie-fleece': {
    countryGroup: 'Europe / UK',
    countryLabelBn: '🇪🇸 স্পেন / ইউরোপ · মেট্রিক (cm / mm)',
    countryLabelEn: 'Spain / Europe · Metric (cm / mm)',
    rawTechPackHeaderEn: `BUYER: ZARA INDITEX (SPAIN)     | UNIT: CM (METRIC)    | STAGE: PP SAMPLE
STYLE: ZR-HD-320-FLC            | FABRIC: 80/20 CO-POLY BRUSHED FLEECE 320 GSM
SEAM WORK: 5.0mm STRADDLE FLATLOCK (4-NEEDLE 6-TH) + KANGAROO POCKET BARTACK
SAFETY NOTE: EU EN 14682 DRAWCORD LENGTH CHECK · DTM EYELET RING ATTACH`,
    constructionSteps: [
      {
        stepNum: '①',
        calloutEn: 'Double-Layer Hood: Self-fabric 2 layers, 2.5 cm front hood channel stitch + metal eyelet + flat drawcord.',
        meaningBn: 'হুড ডাবল পার্ট কাপড় দিয়ে তৈরি; সামনের দিকে ২.৫ সেমি ড্রকর্ড চ্যানেল সেলাই, আইলেট রিং ও ফ্ল্যাট ফিতা।',
      },
      {
        stepNum: '②',
        calloutEn: 'Shoulder & Armhole: 4-th O/L (1.0 cm SA) + 2-needle Flatlock (602/605) or Straddle Flatlock topstitch.',
        meaningBn: 'কাঁধ ও বগল ১ সেমি ওভারলকের ওপরে ৫–৬ মিমি ডাবল ফ্ল্যাটলক চাপ সেলাই (ওভারলকের সিম চেপে ধরবে)।',
      },
      {
        stepNum: '③',
        calloutEn: 'Kangaroo Pocket: Fold pocket mouth 2.0 cm, SNLS 1/16" & 1/4" parallel topstitch + heavy bartack at all 4 stress corners.',
        meaningBn: 'ক্যাঙ্গারু পকেটের মুখ ২ সেমি ফোল্ড, ১/১৬" + ১/৪" ডাবল টপস্টিচ এবং ৪ কোণায় শক্ত বারট্যাক।',
      },
      {
        stepNum: '④',
        calloutEn: '2x2 Rib Cuffs & Waistband: Join rib ring first, stretch evenly to match body & hem with 4-th O/L + 1/4" straddle.',
        meaningBn: '২×২ ভারী রিব আগে গোল করে জোড়া দিয়ে বডি/হাতার সাথে সমান টানে ওভারলক + ফ্ল্যাটলক চাপ।',
      },
    ],
    bomSpecs: [
      { itemEn: 'Main Heavy Fleece', itemBn: 'মূল ৩-থ্রেড ফ্লিস', specEn: '80% Cotton 20% Recycled Poly Brushed Fleece 320 GSM', placementBn: 'বডি, ডাবল হুড ও ক্যাঙ্গারু পকেট' },
      { itemEn: 'Heavy 2x2 Ribbing', itemBn: 'বটম ও হাতার রিব', specEn: '95/5 Cotton-Elastane 2x2 Rib 400 GSM', placementBn: 'কোমরের বটম ব্যান্ড (৬.৫ সেমি) ও হাতার কাফ' },
      { itemEn: 'Drawcord & Eyelets', itemBn: 'ফিতা ও আইলেট', specEn: '10 mm Cotton Flat Cord + 8 mm Nickel-free Eyelet', placementBn: 'হুডের সামনে (ফিউজিং প্যাচ ভেতরে দিয়ে)' },
      { itemEn: 'Thread & Needle', itemBn: 'সুতা ও নিডেল', specEn: 'Coats Astra TKT 80 / 120 + #14 Ball-point Needle', placementBn: 'টপস্টিচে মোটা ৮০ নং সুতা' },
    ],
  },
  'tp-denim-jeans': {
    countryGroup: 'USA / America',
    countryLabelBn: '🇺🇸 আমেরিকা · ইঞ্চি/ভগ্নাংশ ও সেমি (Inch & cm)',
    countryLabelEn: 'USA · Inch/Fraction & cm',
    rawTechPackHeaderEn: `BUYER: LEVI'S / WRANGLER (USA)  | UNIT: INCH & FRACTION | STAGE: WASHED FIT
STYLE: LV-511-DNM-12OZ          | FABRIC: 98/2 CO/ELASTANE 12.5 OZ TWILL DENIM
CONSTRUCTION: FOA 3-NEEDLE INSEAM · 5-TH SAFETY OUTSEAM · YKK #5 BRASS ZIPPER
WASH TREATMENT: ENZYME STONE WASH + WHISKER + LASER SCRAPE (+3.5% SHRINKAGE)`,
    constructionSteps: [
      {
        stepNum: '①',
        calloutEn: 'Inseam (FOA): 3-needle Feed-Off-Arm double-lap felled seam (1/4" gauge, 5/8" pattern allowance, 9–10 SPI).',
        meaningBn: 'ভেতরের পা (Inseam) ফোল্ডার সহ ৩-নিডেল FOA ফোল্ডেড সিম (সিম অ্যালাউন্স ৫/৮ ইঞ্চি = ১.৬ সেমি, ৯–১০ SPI)।',
      },
      {
        stepNum: '②',
        calloutEn: 'Outseam & Back Rise: Outseam 5-th safety stitch (1/2" SA) pressed open; Back Rise 2-needle chain/FOA + yoke match.',
        meaningBn: 'বাইরের পাশ ৫-থ্রেড সেফটি স্টিচে (১/২ ইঞ্চি = ১.২৭ সেমি) ও ব্যাক রাইজ/ইয়কে ডাবল চেইনস্টিচ।',
      },
      {
        stepNum: '③',
        calloutEn: 'Zipper Fly & J-Stitch: YKK #5 Brass zipper + 1/4" J-stitch on front fly + bartack lock at base of J-curve.',
        meaningBn: 'সামনের ফ্লাইয়ে YKK #5 পিতলের চেইন, ১/৪ ইঞ্চি কার্ভ জে-স্টিচ (J-Stitch) ও নিচে শক্ত বারট্যাক লক।',
      },
      {
        stepNum: '④',
        calloutEn: '5 Belt Loops & Waistband: Kansai 2-needle chain waistband (3.8 cm height), belt loops folded & bartacked top/bottom.',
        meaningBn: 'কানসাই মেশিনে ৩.৮ সেমি ওয়েস্টব্যান্ড, ৫টি বেল্ট লুপ ও পকেটে তামার রিভেট + নিচে ডাবল-হোল্ড বটম হেম (৯ SPI)।',
      },
    ],
    bomSpecs: [
      { itemEn: 'Denim Shell Fabric', itemBn: 'ডেনিম কাপড়', specEn: '98% Cotton 2% Elastane Indigo 3x1 RHT Denim 12.5 oz', placementBn: 'মূল প্যান্ট বডি (শেড ব্যান্ডিং বাধ্যতামূলক)' },
      { itemEn: 'Pocket Lining', itemBn: 'পকেট কাপড়', specEn: '65/35 T/C Printed Twill Pocketing 135 GSM', placementBn: 'সামনের ফ্রন্ট পকেট ব্যাগ' },
      { itemEn: 'Heavy Thread & Zipper', itemBn: 'ডেনিম সুতা ও জিপার', specEn: 'Core-Spun Poly TKT 30 (Tobacco Gold) + YKK #5 Brass', placementBn: 'সব টপস্টিচে ৩০/৫০ নং গোল্ডেন সুতা' },
      { itemEn: 'Shank Button & Rivets', itemBn: 'শ্যাংক বাটন ও রিভেট', specEn: '17 mm Zinc Alloy Tack Button + 6 Copper Burrs/Rivets', placementBn: 'ওয়েস্টব্যান্ড + ফ্রন্ট ও কয়েন পকেটের কোণায়' },
    ],
  },
  'tp-formal-shirt': {
    countryGroup: 'Europe / UK',
    countryLabelBn: '🇬🇧 যুক্তরাজ্য / ইউরোপ · মেট্রিক (cm / mm)',
    countryLabelEn: 'UK / Europe · Metric (cm / mm)',
    rawTechPackHeaderEn: `BUYER: MARKS & SPENCER (UK)     | UNIT: CM (METRIC)     | STAGE: SEALED PP
STYLE: MS-SHT-POP-120           | FABRIC: 100% 2-PLY COTTON POPLIN 120 GSM
SEWING RULE: 18-20 SPI DRESS SHIRT QUALITY · 1/16" COLLAR/CUFF EDGE STITCH
INTERLINING: WENSLIN FUSIBLE 150°C PRESS · SIDE SEAM: 6mm FOA DOUBLE NEEDLE`,
    constructionSteps: [
      {
        stepNum: '①',
        calloutEn: 'Collar & Stand: Double-fused collar + stand; trim points clean to 2 mm, flip sharp, topstitch 1/16" (1.5 mm) at 18 SPI.',
        meaningBn: 'কলার ও ব্যান্ডে ডাবল ফিউজিং করে কোণা কেটে উল্টে ১৬-১৮ SPI ঘনত্বে ১/১৬ ইঞ্চি (১.৫ মিমি) ধার ঘেঁষে টপস্টিচ।',
      },
      {
        stepNum: '②',
        calloutEn: 'Double Back Yoke (Burrito): Enclosed double yoke with zero raw seams inside; 1/16" + 1/4" topstitch across back yoke.',
        meaningBn: 'ব্যাক ইয়ক ডাবল পার্ট বুরিটো পদ্ধতিতে লুকানো সেলাই, ওপরে ১.৫ মিমি এজ টপস্টিচ।',
      },
      {
        stepNum: '③',
        calloutEn: 'Sleeve Placket & Cuffs: Clean mitered gauntlet sleeve placket + 6.5 cm cuff with adjustable 2-button overlap.',
        meaningBn: 'হাতার স্লিভ প্লাকেট (তৈজ/মোরগ মুখ) নিখুঁত কোণাসহ ও ৬.৫ সেমি কাফে ২টি বাটনের কাফ ওভারল্যাপ।',
      },
      {
        stepNum: '④',
        calloutEn: 'Side Seam & Curved Shirt Tail: 6 mm (1/4") 2-needle Feed-Off-Arm felled seam + narrow 6 mm double-rolled bottom hem.',
        meaningBn: 'বগল থেকে নিচ পর্যন্ত ৬ মিমি ফোল্ডার সিম (কাঁচা সুতা থাকবে না) ও নিচে ৬ মিমি চিকন রোল্ড কার্ভ বটম হেম।',
      },
    ],
    bomSpecs: [
      { itemEn: 'Fine Woven Poplin', itemBn: 'ফাইন পপলিন কাপড়', specEn: '100% Two-Ply Giza/Combed Cotton Poplin 120 GSM', placementBn: 'সম্পূর্ণ শার্ট ও ডাবল ইয়ক' },
      { itemEn: 'Collar & Cuff Fusing', itemBn: 'ফিউজিং ইন্টারলাইনিং', specEn: '100% Cotton Woven Resin Fusible (Hard/Medium)', placementBn: 'টপ কলার, কলার স্ট্যান্ড, কাফ ও ফ্রন্ট প্লাকেট' },
      { itemEn: 'Fine Sewing Thread', itemBn: 'চিকন ড্রেস শার্ট সুতা', specEn: 'Coats Epic / TKT 120 Core-Spun (Zero Pucker)', placementBn: '১৮-২০ SPI ঘন সেলাই (#৯/#১১ নিডেল)' },
      { itemEn: 'Buttons & Gusset', itemBn: 'বোতাম ও গাসেট', specEn: '14L/18L Mother-of-Pearl Effect + Side Hem Triangle Gusset', placementBn: 'ফ্রন্ট ৭-বাটন + ২ সাইড হেম গাসেট' },
    ],
  },
  'tp-jogger-track': {
    countryGroup: 'USA / America',
    countryLabelBn: '🇺🇸 আমেরিকা / স্পোর্টস · ইঞ্চি ও সেমি',
    countryLabelEn: 'USA / Sportswear · Inch & cm',
    rawTechPackHeaderEn: `BUYER: NIKE / ADIDAS (GLOBAL)   | UNIT: CM & INCH       | STAGE: WEAR TEST PP
STYLE: NK-JOG-TERRY-260         | FABRIC: 100% FRENCH TERRY 260 GSM
WAISTBAND: 4-NEEDLE KANSAI CHAINSTITCH OVER 4.0 CM ELASTIC (45% STRETCH)
POCKETS: ZIPLESS/ZIP SIDE POCKET LOCKED TO WAIST + REFLECTIVE HEAT PRINT`,
    constructionSteps: [
      {
        stepNum: '①',
        calloutEn: 'Waistband Kansai: Enclose 4.0 cm braided elastic in 9.5 cm folded band; run 4-row Kansai elastic smocking at 12 SPI.',
        meaningBn: '৪ সেমি ইলাস্টিক বেল্টের ভেতরে রেখে কানসাই মেশিনে ৪ সারির চেইনস্টিচ দিয়ে কোমরের রিং সেলাই (৪৫% স্ট্রেচ)।',
      },
      {
        stepNum: '②',
        calloutEn: 'Inseam & Crotch Rise: 4-th O/L (1.0 cm SA) + 5 mm single-face Flatlock straddle stitch along front/back rise for strength.',
        meaningBn: 'ইনসিম ও ক্রচ রাইজে ১ সেমি ওভারলকের ওপর ফ্ল্যাটলক চাপ সেলাই যাতে বসলে বা দৌড়ালে সেলাই না ফেটে যায়।',
      },
      {
        stepNum: '③',
        calloutEn: 'Side Pocket Anchored: Bag front edge sewn to waistband seam so pocket never hangs down inside leg.',
        meaningBn: 'পকেটের ওপরের মুখ কোমরের বেল্টের জয়েন্টের ভেতরে গেঁথে দিতে হবে যাতে পকেটে মোবাইল রাখলে নিচে না ঝোলে।',
      },
      {
        stepNum: '④',
        calloutEn: 'Ankle Rib Cuffs: 2x2 rib cuffs (5.5 cm) joined cleanly via cylinder-bed / 4-th O/L without seam twisting.',
        meaningBn: 'পায়ের গোড়ালিতে ৫.৫ সেমি ২×২ রিব কাফ সমান টানে জয়েন্ট দিন।',
      },
    ],
    bomSpecs: [
      { itemEn: 'French Terry Body', itemBn: 'ফ্রেঞ্চ টেরি কাপড়', specEn: '100% Loopback Cotton French Terry 260 GSM', placementBn: 'ফ্রন্ট, ব্যাক, বেল্ট ও পকেট' },
      { itemEn: 'Waist Elastic', itemBn: 'কোমরের ইলাস্টিক', specEn: '40 mm Non-Roll Knitted Braided Elastic', placementBn: 'ওয়েস্টব্যান্ডের ভেতরে পূর্ণ রিং' },
      { itemEn: 'Rib & Drawcord', itemBn: 'কাফ রিব ও ফিতা', specEn: '2x2 Rib 380 GSM + Cotton Tipped Drawcord', placementBn: 'হ্যাম কাফ + সামনের কোমরের ড্রকর্ড' },
      { itemEn: 'Care & Size Tag', itemBn: 'হিট-ট্রান্সফার/কেয়ার', specEn: 'Tagless Reflective Heat Transfer at Inside Back Waist', placementBn: 'ভেতরের ব্যাক ওয়েস্টের মাঝখানে' },
    ],
  },
  'tp-kids-romper': {
    countryGroup: 'USA / America',
    countryLabelBn: '🇺🇸 আমেরিকা কিডস (CPSIA) · ইঞ্চি ও সেমি',
    countryLabelEn: 'USA Kidswear · CPSIA Strict Rules',
    rawTechPackHeaderEn: `BUYER: CARTER'S / MOTHERCARE    | UNIT: INCH & CM       | STAGE: KIDS SAFETY PP
STYLE: CT-BABY-200-SNAP         | FABRIC: 100% ORGANIC INTERLOCK 200 GSM
SAFETY STANDARD: ASTM F963 / CPSIA SNAP PULL TEST ≥ 15 LBS (67 NEWTON) FOR 10 SEC
NEEDLE RULE: 100% BROKEN NEEDLE LOG + DOUBLE-PASS CONVEYOR NEEDLE DETECTOR`,
    constructionSteps: [
      {
        stepNum: '①',
        calloutEn: 'Envelope Overlap Shoulder: Front shoulder overlaps back shoulder by 2.0 cm, bound with 1.2 cm self-binding (3/8" SA).',
        meaningBn: 'বাচ্চাদের মাথা সহজে ঢোকানোর জন্য এনভেলাপ শোল্ডারে ২ সেমি ওভারল্যাপ ও বাইন্ডিং ফোল্ডার দিয়ে পরিষ্কার ফিনিশ।',
      },
      {
        stepNum: '②',
        calloutEn: 'Crotch Placket Reinforce: Line crotch snap placket with extra non-stretch cotton twill backing fabric before snapping.',
        meaningBn: 'নিচের ক্রচ অংশে টিপ বাটন (Snap) লাগানোর আগে ভেতরে বাড়তি অ-প্রসারণশীল টুইল টেপ দিয়ে মজবুত করে নিন।',
      },
      {
        stepNum: '③',
        calloutEn: '3 Prong-Ring Snaps: YKK 9.5 mm baby metal snaps (Nickel-free), tested for sharp edges & 15 lbs pull strength.',
        meaningBn: 'নিকেল-ফ্রি YKK ৯.৫ মিমি ৩টি বেবি স্ন্যাপ লাগিয়ে অবশ্যই ধারালো প্রান্ত ও পুল-টেস্ট (১৫ পাউন্ড) পাস করতে হবে।',
      },
      {
        stepNum: '④',
        calloutEn: 'Tagless Neck Label: Heat-transfer tag ONLY at inside CB neck (woven neck tag prohibited on newborn 0-24M).',
        meaningBn: 'বাচ্চাদের গায়ে যাতে না ফুটে সেজন্য গলায় কোনো কাপড়ের লেবেল নয়—শুধুমাত্র সফট হিট-ট্রান্সফার প্রিন্ট লেবেল দিতে হবে।',
      },
    ],
    bomSpecs: [
      { itemEn: 'Organic Interlock', itemBn: 'অরগানিক ইন্টারলক', specEn: '100% GOTS Organic Cotton Interlock 200 GSM (Zero Formaldehyde)', placementBn: 'সম্পূর্ণ রমপার বডি ও বাইন্ডিং' },
      { itemEn: 'Snap Fasteners', itemBn: 'নিকেল-ফ্রি স্ন্যাপ', specEn: 'YKK 9.5 mm 5-Prong Baby Metal Snaps (Lead/Nickel Free)', placementBn: 'ক্রচে সমান দূরত্বে ৩ সেট' },
      { itemEn: 'Interlining Backing', itemBn: 'স্ন্যাপ ব্যাকিং টেপ', specEn: 'Cotton Non-Stretch Woven Twill Tape 1.8 cm', placementBn: 'বাটন পাঞ্চ করার ঠিক ভেতরে' },
      { itemEn: 'Soft Sewing Thread', itemBn: 'নরম সেলাই সুতা', specEn: '100% Spun Poly Soft Woolly Nylon in O/L Loopers', placementBn: 'সব চামড়ার ছোঁয়া সিম অংশে উলি সুতা' },
    ],
  },
  'tp-puffer-jacket': {
    countryGroup: 'Europe / UK',
    countryLabelBn: '🏔️ আউটডোর / ইউরোপ-USA · cm ও mm',
    countryLabelEn: 'Outdoor Technical · Metric & Padding Specs',
    rawTechPackHeaderEn: `BUYER: THE NORTH FACE / UNIQLO  | UNIT: CM (METRIC)     | STAGE: PRE-PRODUCTION
STYLE: OUT-PUF-26-WIN           | SHELL: 20D NYLON RIPSTOP DWR (38 GSM)
PADDING: 180 GSM RECYCLED FIBERFILL / DOWN-PROOF | QUILT TAKE-UP: +8% PATTERN EASE
TRIMS: YKK #5 VISLON WATER-RESISTANT ZIPPER + 4-TH LYCRA CUFF BINDING`,
    constructionSteps: [
      {
        stepNum: '①',
        calloutEn: 'Baffle Quilting FIRST: Sandwich outer + fiberfill + down-proof bag, quilt horizontal baffles at 10 cm spacing, THEN trim net pattern.',
        meaningBn: 'আগে বড় কাপড় + ১৮০ GSM প্যাডিং একসাথে ১০ সেমি চওড়া কুইল্টিং সেলাই করে নিয়ে, তারপর নেট প্যাটার্ন রেখে চূড়ান্ত কাটুন।',
      },
      {
        stepNum: '②',
        calloutEn: 'Center Front Zipper & Storm Flap: YKK #5 Vislon zipper + 3.0 cm inside wind-flap + chin guard flap at top neck.',
        meaningBn: 'সামনে YKK #5 ভিসলন জিপার, ভেতরে ৩ সেমি হাওয়া-নিরোধক ফ্ল্যাপ ও গলার একদম ওপরে চিন-গার্ড কভার।',
      },
      {
        stepNum: '③',
        calloutEn: 'Lining & Interior Clean Seam: Join shell & lining via inside-out bagging, seal armhole/side edges with 10 mm binding or bagging.',
        meaningBn: 'শেল এবং ভেতরের লাইনিং বগিং (Bagging) সিস্টেমে উল্টে বের করুন এবং ভেতরের খোলা সিম ১০ মিমি বাইন্ডিং টেপে মুড়ুন।',
      },
      {
        stepNum: '④',
        calloutEn: 'Elasticated Lycra Binding: Cuff & bottom hem edge bound with 18 mm fold-over Lycra elastic binding (mild tension).',
        meaningBn: 'হাতা ও নিচের বটম এজে ১৮ মিমি ফোল্ড-ওভার লাইক্রা ইলাস্টিক বাইন্ডিং দিয়ে বাতাস ঢোকা বন্ধ রাখুন।',
      },
    ],
    bomSpecs: [
      { itemEn: 'Ripstop Outer Shell', itemBn: 'ওয়াটার-রিপেলেন্ট শেল', specEn: '100% 20D Nylon Ripstop PFC-Free DWR Coating (38 GSM)', placementBn: 'বাহিরের শেল ও স্টর্ম ফ্ল্যাপ' },
      { itemEn: 'Insulation Padding', itemBn: 'ভেতরের প্যাডিং', specEn: 'Recycled Micro-Cluster Poly Padding 180 GSM Body / 140 GSM Sleeve', placementBn: 'বডিতে ১৮০, হাতায় ও কলারে ১৪০ GSM' },
      { itemEn: 'CF & Pocket Zippers', itemBn: 'জিপার ও পুলার', specEn: 'YKK #5 Vislon Molded Tooth CF + #3 Concealed Pocket Zip', placementBn: 'সামনে ও ২টি সাইড ওয়েল্ট পকেটে' },
      { itemEn: 'Lycra Binding & Cord', itemBn: 'বাইন্ডিং ও স্টপার', specEn: '18 mm Elastic Lycra Binding + 2 Plastic Cord Locks', placementBn: 'হাতা/বটম এজ ও হুড/হ্যাম ড্রকর্ড' },
    ],
  },
  'tp-blazer-suit': {
    countryGroup: 'Europe / UK',
    countryLabelBn: '🇪🇸 ইউরোপ টেইলারিং (Zara/Mango/Hugo) · cm/mm',
    countryLabelEn: 'Europe Tailoring · Metric Precision',
    rawTechPackHeaderEn: `BUYER: MASSIMO DUTTI / BOSS     | UNIT: CM (METRIC)     | STAGE: TAILORED FIT
STYLE: BLZ-26-LINED-40          | FABRIC: 65/33/2 CO-POLY-ELASTANE SUITING 290 GSM
CONSTRUCTION: HALF-CANVAS FUSING + AMF PICK-STITCH LAPEL + SLEEVE HEAD WADDING
LET-OUT RULE: 1.5–2.0 CM OPEN CB & SIDE SEAMS + 4.0 CM BLIND-STITCH HEM`,
    constructionSteps: [
      {
        stepNum: '①',
        calloutEn: 'Front Panel & Lapel Fusing: Fuse full front + chest horsehair canvas + bridle tape along lapel roll line so lapel drapes softly.',
        meaningBn: 'সামনের বডিতে ফিউজিং, চেস্টে ক্যানভাস ও ল্যাপেলের ভাঁজে ব্রাইডল টেপ দিন যাতে ল্যাপেল সুন্দর হয়ে ঘাড়ে বসে থাকে।',
      },
      {
        stepNum: '②',
        calloutEn: 'Double-Welt Flap Pocket: Cut exact 14.5 cm pocket mouth on auto-welter, attach fused pocket flap aligned 100% with check/stripe.',
        meaningBn: 'অটো-ওয়েল্ট মেশিনে ১৪.৫ সেমি ডাবল-ওয়েল্ট পকেট এবং ফ্ল্যাপ এমনভাবে বসান যেন ফ্যাব্রিকের দাগ একদম মিলে যায়।',
      },
      {
        stepNum: '③',
        calloutEn: '2-Piece Sleeve + Shoulder Pad: Ease-in sleeve crown uniformly (zero puckers), insert 1.2 cm shoulder pad & sleeve-head wadding.',
        meaningBn: 'দুই-পার্ট হাতা বসানোর সময় উপরের ক্যাপ অংশে ভাঁজ না ফেলে ইজ-ইন করে ১.২ সেমি শোল্ডার প্যাড ও স্লিভ-হেড ওয়াডিং দিন।',
      },
      {
        stepNum: '④',
        calloutEn: 'Full Bemberg Lining + Blind Hem: Leave +1.5 cm vertical ease pleat in CB lining; blind-stitch jacket bottom 4.0 cm fold.',
        meaningBn: 'ভেতরের লাইনিংয়ে CB বরাবর ১.৫ সেমি প্লীট রেখে নিচে ৪ সেমি ভাঁজ ব্লাইন্ড-স্টিচ মেশিনে লুকিয়ে সেলাই করুন।',
      },
    ],
    bomSpecs: [
      { itemEn: 'Suiting Twill Shell', itemBn: 'মূল সুটিং কাপড়', specEn: '65% Poly 33% Viscose 2% Elastane Twill 290 GSM', placementBn: 'পুরো ব্লেজার আউটার' },
      { itemEn: 'Acetate / Bemberg Lining', itemBn: 'ভেতরের লাইনিং', specEn: '100% Twill Acetate 65 GSM + Contrast Sleeve Stripe', placementBn: 'পুরো ভেতর + হাতায় আলাদা স্ট্রাইপ লাইনিং' },
      { itemEn: 'Shoulder Pad & Wadding', itemBn: 'প্যাড ও ক্যানভাস', specEn: '12 mm Molded Foam Shoulder Pad + Chest Horsehair Canvas', placementBn: 'শোল্ডার জয়েন্ট ও ফ্রন্ট চেস্ট ভেতরে' },
      { itemEn: 'Horn Buttons & Interlining', itemBn: 'বোতাম ও ফিউজিং', specEn: '32L Front 2-Button + 22L Kissing Sleeve 4-Button per Cuff', placementBn: 'সামনে ২টা ও প্রতি হাতার কাফে ৪টা' },
    ],
  },
  'tp-uniqlo-sports': {
    countryGroup: 'Japan / Asia',
    countryLabelBn: '🇯🇵 জাপান (Uniqlo / Asics) · সূক্ষ্ম mm সিস্টেম',
    countryLabelEn: 'Japan (Uniqlo / Asics) · Strict mm Precision',
    rawTechPackHeaderEn: `BUYER: UNIQLO / ASICS (JAPAN)   | UNIT: CM & MM (±0.3CM)| STAGE: GOLD PP SAMPLE
STYLE: JPN-ACT-DRY-155          | FABRIC: 100% MICRO-POLY DRY-EX MESH 155 GSM
STITCH: 4-NEEDLE 6-THREAD FLATLOCK SEAMER (ISO 607) 14 SPI + TAGLESS NECK PRINT
JAPAN QC LAW: ZERO LOOSE THREAD ≤ 3MM · DOUBLE X-RAY NEEDLE SCANNER MANDATORY`,
    constructionSteps: [
      {
        stepNum: '①',
        calloutEn: 'Raglan Sleeve 4-Needle Flatlock: Flat-seamed edge-to-edge (6.0 mm ISO 607) with soft woolly nylon in bottom loopers—zero bulk inside.',
        meaningBn: 'র‍্যাগলান হাতায় ওভারলক ছাড়াই ৬ মিমি চওড়া ৪-নিডেল ৬-থ্রেড ফ্ল্যাট-সিম (ISO 607) ও নিচে সফট উলি সুতা যাতে গায়ে না ঘষে।',
      },
      {
        stepNum: '②',
        calloutEn: 'Back Neck Anti-Chafe Tape: Soft brushed elastic neck tape covering back collar seam cleanly at 1/16" edge lockstitch.',
        meaningBn: 'পেছনের গলার সেলাই ঢেকে সফট ব্রাশড নেক টেপ ১/১৬" ধার ঘেঁষে প্লেইন টপস্টিচ।',
      },
      {
        stepNum: '③',
        calloutEn: 'Reflective Heat Transfer: Press reflective safety logo at 150°C × 10 sec on left chest; peel cold & test stretch recovery.',
        meaningBn: 'বাম বুকে রিফ্লেক্টিভ লোগো ১৫০°C তাপে ১০ সেকেন্ড হিট-প্রেস করে ঠান্ডা হলে খোলা ও স্ট্রেচ টেস্ট করা।',
      },
      {
        stepNum: '④',
        calloutEn: 'Zero Thread Tail Clean-up: Trim every thread end ≤ 3 mm; check zero needle-cut holes under magnifying glass.',
        meaningBn: 'প্রতিটি সুতার মাথা ৩ মিমির চেয়ে ছোট করে ছাঁটতে হবে এবং পাতলা মেশ কাপড়ে ১টাও সুয়ের ফুটো থাকা যাবে না।',
      },
    ],
    bomSpecs: [
      { itemEn: 'Dry-Fit Micro Mesh', itemBn: 'ড্রাই-এক্স অ্যাক্টিভ কাপড়', specEn: '100% Moisture-Wicking Polyester Interlock/Mesh 155 GSM', placementBn: 'সামনে/পিছনে বডি ও র‍্যাগলান হাতা' },
      { itemEn: 'Underarm Vent Mesh', itemBn: 'বগলের মেশ প্যানেল', specEn: 'Breathable Pin-Hole Mesh 125 GSM', placementBn: 'বগলের নিচে সাইড প্যানেল' },
      { itemEn: 'Soft Flatlock Thread', itemBn: 'উলি ও কোরের সুতা', specEn: 'Texturized Nylon Looper (ISO 607) + TKT 120 Needle Thread', placementBn: 'সব জয়েন্ট ফ্ল্যাট-সিমে চামড়া-বান্ধব উলি' },
      { itemEn: 'Tagless Neck Transfer', itemBn: 'ট্যাগলেস সাইজ প্রিন্ট', specEn: 'Stretch Matte Plastisol Transfer + Side Care Label', placementBn: 'ভেতরের CB নেক (কাগজ/কাপড়ের লেবেল নয়)' },
    ],
  },
  'tp-ms-sweater': {
    countryGroup: 'Europe / UK',
    countryLabelBn: '🇬🇧 যুক্তরাজ্য / ইউরোপ নিটওয়্যার (১২ গেজ) · cm',
    countryLabelEn: 'UK / Europe Fine Gauge Sweater · Metric',
    rawTechPackHeaderEn: `BUYER: MARKS & SPENCER / NEXT   | UNIT: CM (RELAXED)    | STAGE: WEIGHT/LINK PP
STYLE: UK-KNT-12GG-MERINO       | FABRIC: 12GG FINE FLAT-KNIT (340G/PC WEIGHT)
LINKING SPEC: 12-POINT CUP/DIAL LINKING AT COLLAR & ARMHOLE · STEAM BLOCKING
PILLING TEST: MARTINDALE ≥ 3-4 GRADE + HAND-WASH LOW SHRINKAGE ±2.5%`,
    constructionSteps: [
      {
        stepNum: '①',
        calloutEn: 'Full-Fashioned Decreasing Marks: Knit clear 2x2 fashion marks along front & back raglan/armhole slopes (no cut-and-sew edge).',
        meaningBn: 'কাটিং নয়, জ্যাকার্ড/ফ্ল্যাট মেশিনে বুননের সময়ই বগল ও কাঁধে ফ্যাশন-মার্ক (ফোঁড় কমানো) দিয়ে প্যানেল বানাতে হবে।',
      },
      {
        stepNum: '②',
        calloutEn: '12GG Linking Join: Link neck rib, armholes & cuffs on 12-gauge dial linking machine stitch-for-stitch with zero drop-stitches.',
        meaningBn: '১২ গেজের লিংকিং মেশিনে প্রতিটি লুপ ধরে কলার, হাতা ও বডি জোড়া দিতে হবে যেন একটিও ফোঁড় ছুটে (Drop Stitch) না যায়।',
      },
      {
        stepNum: '③',
        calloutEn: 'Anti-Stretch Neck Elastane: Knit 1-end fine Lycra inside top 3 courses of 1x1 crew rib so neck snaps back cleanly.',
        meaningBn: 'গলার ১×১ রিবের উপরের ৩ সারি বুননে চিকন লাইক্রা সুতা দিন যাতে পরার পর গলা ছড়িয়ে ঢিলা না হয়ে যায়।',
      },
      {
        stepNum: '④',
        calloutEn: 'Wash & Steam Shape Blocking: Light silicone enzyme wash + wire-frame steam table blocking strictly matching M-size template.',
        meaningBn: 'ওয়াশের পর কাঠ বা তারের ফ্রেমে (Steam Table Template) বসিয়ে স্টিম ব্লক করে স্পেক মাপ ঠিক করতে হবে।',
      },
    ],
    bomSpecs: [
      { itemEn: 'Fine Combed Cotton/Wool', itemBn: 'সুতা (ইয়ার্ন)', specEn: '2/30s Nm 80% Combed Cotton 20% Merino Wool Blend (12GG)', placementBn: 'সম্পূর্ণ পুলওভার বডি ও হাতা' },
      { itemEn: 'Piece Weight Spec', itemBn: 'পিস ওয়েট (ওজন)', specEn: '340 Grams ± 5% per Size M Piece (Checked Before Wash)', placementBn: 'ওজন কম হলে বুননের টেনশন/গেজ ঠিক করুন' },
      { itemEn: 'Tubular Neck Trim', itemBn: 'টিউবুলার নেক রিব', specEn: '1x1 Tubular Knit Collar + 1x1 Elasticated Cuff & Hem', placementBn: 'গলা, হাতা ও বটম রিব' },
      { itemEn: 'Mending & Hand-Overlock', itemBn: 'মেন্ডিং ও কেয়ার লেবেল', specEn: 'Same-yarn Linking Yarn + 100% Silk-Feel Satin Care Label', placementBn: 'ভেতরের বাম সাইড সিম (হালকা সুতায় আটকা)' },
    ],
  },
  'tp-de-workwear': {
    countryGroup: 'Europe / UK',
    countryLabelBn: '🇩🇪 জার্মানি / ইউরোপ ওয়ার্কওয়্যার · cm/mm',
    countryLabelEn: 'Germany / Europe Workwear · Metric Heavy Duty',
    rawTechPackHeaderEn: `BUYER: C&A / LIDL / ENGELBERT   | UNIT: CM (METRIC)     | STAGE: UTILITY PP
STYLE: DE-WRK-TC-240            | FABRIC: 65/35 T/C WORKWEAR TWILL 240 GSM
STRENGTH RULE: 3-NEEDLE CHAINSTITCH SIDE/SLEEVE + 42-STITCH BARTACK ON POCKETS
TRIMS: HIDDEN ANTI-SCRATCH SNAP BUTTONS (ZERO EXPOSED METAL OUTSIDE)`,
    constructionSteps: [
      {
        stepNum: '①',
        calloutEn: 'Triple-Needle Chainstitch: Outseam, armhole & back yoke stitched with 3-needle lap-felled chainstitch (ISO 401 × 3, 10 SPI).',
        meaningBn: 'কাজের পোশাক যাতে ছিঁড়ে না যায় সেজন্য কাঁধ, বগল ও সাইডে ৩-নিডেল ফোল্ডেড চেইনস্টিচ (১০ SPI) দিতে হবে।',
      },
      {
        stepNum: '②',
        calloutEn: 'Anti-Scratch Covered Placket: Front snaps completely hidden beneath fly flap so metal never scratches machinery/cars.',
        meaningBn: 'সামনের মেটাল স্ন্যাপ বা বোতাম ভেতরের ফ্ল্যাপ দিয়ে পুরো ঢাকা থাকবে যাতে কাজের সময় বাইরে কোনো ধাতু ঘষা না খায়।',
      },
      {
        stepNum: '③',
        calloutEn: 'Utility Tool Pockets: Reinforced double-layer bottom inside tool/chest pockets + two-pen slot stitch + heavy bartacks.',
        meaningBn: 'টুল বা বুক পকেটের নিচে ডাবল কাপড়ের প্যাচ, কলম রাখার আলাদা ভাগ ও প্রতিটি চাপ-কোণায় ৪২-স্টিচের বারট্যাক।',
      },
      {
        stepNum: '④',
        calloutEn: 'Industrial 60°C Wash Fastness: All interlinings & trims rated for 60°C industrial laundering without shrinkage > 2%.',
        meaningBn: '৬০°C গরম পানিতে ধোয়ার পরও ফিউজিং বা জিপার যেন ২%-এর বেশি না কোঁচকায় তা আগে টেস্ট করতে হবে।',
      },
    ],
    bomSpecs: [
      { itemEn: 'Heavy T/C Twill', itemBn: '৬৫/৩৫ টুইল ক্যানভাস', specEn: '65% Polyester 35% Cotton 3/1 Workwear Twill 240 GSM', placementBn: 'মূল শার্ট/টিউনিক ও পকেট ফ্ল্যাপ' },
      { itemEn: 'High-Tenacity Thread', itemBn: 'মজবুত সুতা', specEn: '100% Core-Spun Poly TKT 40 / 50 Heavy Seam Thread', placementBn: '৩-নিডেল চেইন ও সব বারট্যাকে' },
      { itemEn: 'Concealed Metal Snaps', itemBn: 'লুকানো স্ন্যাপ বাটন', specEn: '15 mm Brass Ring Snaps (Hidden Under Front Fly Flap)', placementBn: 'সামনের প্লাকেট ও পকেট ফ্ল্যাপে' },
      { itemEn: 'Reinforcement Canvas', itemBn: 'বাড়তি শক্ত কাপড়', specEn: 'Cordura / Double Self-Fabric Knee/Pocket Lining', placementBn: 'পকেটের নিচের ভেতরের অংশে' },
    ],
  },
  'tp-us-sleepwear': {
    countryGroup: 'USA / America',
    countryLabelBn: '🇺🇸 আমেরিকা লাউঞ্জ / পাজামা · ইঞ্চি (Inch & cm)',
    countryLabelEn: 'USA Lounge & Sleepwear · Inch & cm',
    rawTechPackHeaderEn: `BUYER: TARGET / GAP / VICTORIA  | UNIT: INCH & CM       | STAGE: FIT TO PP
STYLE: US-PAJ-POP-135           | FABRIC: 100% BRUSHED COTTON FLANNEL/POPLIN 135 GSM
SEAM SPEC: OVERCAST PIPING ON COLLAR/PLACKET/CUFF + ENCLOSED ELASTIC WAIST
COMFORT RULE: ALL INSIDE SEAMS SERGED SMOOTH · 12 SPI SOFT SPUN POLY THREAD`,
    constructionSteps: [
      {
        stepNum: '①',
        calloutEn: 'Notched Lapel & Satin Piping: Sandwich 2.5 mm contrast satin cord piping neatly inside collar, front placket & cuff edges.',
        meaningBn: 'কলার, সামনের প্লাকেট ও হাতার কাফের মাঝখানে ২.৫ মিমি চওড়া সিল্কি পাইপিং কর্ড ঢুকিয়ে পরিষ্কারভাবে সেলাই করতে হবে।',
      },
      {
        stepNum: '②',
        calloutEn: 'Pant Elasticated Tunnel Waist: 3.0 cm woven elastic enclosed inside self-waist tunnel + 2 vertical lockstitch tacks to stop twisting.',
        meaningBn: 'পায়জামার কোমরে ৩ সেমি চওড়া ইলাস্টিক বসিয়ে ওভারলক করে, দুই পাশে ও পেছনে সোজা লকস্টিচ টাক দিন যেন ইলাস্টিক না উল্টায়।',
      },
      {
        stepNum: '③',
        calloutEn: 'Smooth Inside Finish (No Scratch): Inside seams 4-th O/L pressed flat toward back; Tagless neck print or satin fold label.',
        meaningBn: 'ঘুমের পোশাকে চামড়ায় যাতে খসখসে না লাগে সেজন্য ভেতরের সব সেলাই ওভারলক করে পেছনের দিকে আয়রন প্রেস দিন।',
      },
      {
        stepNum: '④',
        calloutEn: 'Side Seam Pocket Match: In-seam pockets stitched directly into front/back side panel and anchored to waistband seam.',
        meaningBn: 'প্যান্টের সাইড সিমে পকেট বসিয়ে ওপরের মুখ কোমরের বেল্টে আটকে দিন ও মুখের ২ প্রান্তে ছোট বারট্যাক দিন।',
      },
    ],
    bomSpecs: [
      { itemEn: 'Brushed Cotton Body', itemBn: 'সফট কটন / ফ্ল্যানেল', specEn: '100% Combed Brushed Cotton Poplin/Flannel 135 GSM', placementBn: 'টপ শার্ট ও ফুল প্যান্ট' },
      { itemEn: 'Contrast Piping Cord', itemBn: 'সিল্কি পাইপিং কর্ড', specEn: '8 mm Bias Satin Tape wrapped over 2.5 mm Cotton Piping Cord', placementBn: 'নচ কলার, সামনের পট্টি, পকেট ও কাফ' },
      { itemEn: 'Waist Elastic & Ribbon', itemBn: 'ইলাস্টিক ও ফিতা', specEn: '30 mm Soft Knit Waist Elastic + 12 mm Grosgrain Drawcord', placementBn: 'প্যান্টের কোমরে' },
      { itemEn: '4-Hole Pearl Buttons', itemBn: '৪টি পার্ল বোতাম', specEn: '18L Dyed-to-Match Gloss Resin Buttons (Vertical Holes)', placementBn: 'শার্টের সামনের প্লাকেটে ৪–৫টি' },
    ],
  },
};
