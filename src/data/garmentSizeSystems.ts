export interface GarmentSizeRow {
  sizeCode: string;
  altEquivalent: string;
  ageOrFitNoteBn: string;
  ageOrFitNoteEn: string;
  chestOrBustCm: string;
  waistCm: string;
  bodyLengthOrInseamCm: string;
  gradeNoteBn?: string;
}

export interface GarmentSizeSystem {
  id: string;
  orderNo: string;
  titleBn: string;
  titleEn: string;
  rangeBadge: string;
  categoryTagBn: string;
  categoryTagEn: string;
  buyersExample: string;
  gradingRuleBn: string;
  gradingRuleEn: string;
  usageTipBn: string;
  usageTipEn: string;
  iconKey:
    | 'alpha'
    | 'kids-cm'
    | 'teens-numeric'
    | 'baby-months'
    | 'ladies-numeric'
    | 'mens-eu'
    | 'denim-waist'
    | 'shirt-collar'
    | 'plus-freesize';
  rows: GarmentSizeRow[];
}

export const GARMENT_SIZE_SYSTEMS: GarmentSizeSystem[] = [
  {
    id: 'alpha-sml',
    orderNo: '০১',
    titleBn: 'অ্যালফা লেটার সাইজ (Mens / Ladies / Girls Alpha)',
    titleEn: 'Alpha Letter Sizes (XXS – 5XL)',
    rangeBadge: 'XXS – S – M – L – XL – 5XL',
    categoryTagBn: 'পুরুষ, মহিলা ও গার্লস টপ/বটম',
    categoryTagEn: 'Mens, Ladies & Girls All Categories',
    buyersExample: 'H&M · Zara · Uniqlo · Walmart · Target · Gap',
    gradingRuleBn: 'চেস্ট প্রতি সাইজে +৪ সেমি (ইউরোপ) বা +৫ সেমি (USA); বডি লেন্থ +২ সেমি ও শোল্ডার +১.৫ সেমি।',
    gradingRuleEn: 'Chest +4cm/size (EU) or +5cm/size (USA); Body Length +2cm; Shoulder +1.5cm.',
    usageTipBn: 'স্যাম্পল রুমে মেয়েদের/গার্লস S-M-L ছেলেদের S-M-L থেকে চেস্ট ও শোল্ডারে ১ সাইজ ছোট হয়। এশিয়ান ফিট ইউরোপের চেয়ে ১ সাইজ ছোট।',
    usageTipEn: 'Ladies/Girls S–XL is ~1 size trimmer than Mens S–XL; Asian Uniqlo fit runs ~1 size smaller than US fit.',
    iconKey: 'alpha',
    rows: [
      { sizeCode: 'XXS', altEquivalent: 'EU 40-42 / UK 4-6', ageOrFitNoteBn: 'অতি চিকন / জুনিয়র', ageOrFitNoteEn: 'Extra Extra Small', chestOrBustCm: '82 - 86', waistCm: '66 - 70', bodyLengthOrInseamCm: '64 - 66', gradeNoteBn: 'বেস থেকে -১' },
      { sizeCode: 'XS', altEquivalent: 'EU 44 / Ladies 34', ageOrFitNoteBn: 'এক্সট্রা স্মল', ageOrFitNoteEn: 'Extra Small', chestOrBustCm: '86 - 90', waistCm: '71 - 75', bodyLengthOrInseamCm: '66 - 69', gradeNoteBn: 'জুনিয়র ফিট' },
      { sizeCode: 'S (স্মল)', altEquivalent: 'EU 46 / Ladies 36-38', ageOrFitNoteBn: 'স্ট্যান্ডার্ড প্রোটো বেস সাইজ', ageOrFitNoteEn: 'Small (Standard Sample Base)', chestOrBustCm: '92 - 96', waistCm: '76 - 81', bodyLengthOrInseamCm: '68 - 72', gradeNoteBn: 'বেশিরভাগ বায়ার বেস' },
      { sizeCode: 'M (মিডিয়াম)', altEquivalent: 'EU 48-50 / Ladies 38-40', ageOrFitNoteBn: 'মিডিয়াম (ইউরোপ/US বেস)', ageOrFitNoteEn: 'Medium (Mens Fit Sample)', chestOrBustCm: '98 - 102', waistCm: '82 - 87', bodyLengthOrInseamCm: '70 - 74', gradeNoteBn: 'সেলসম্যান বেস' },
      { sizeCode: 'L (লার্জ)', altEquivalent: 'EU 52 / Ladies 42', ageOrFitNoteBn: 'লার্জ', ageOrFitNoteEn: 'Large', chestOrBustCm: '104 - 110', waistCm: '88 - 94', bodyLengthOrInseamCm: '72 - 77', gradeNoteBn: '+৪–৫ সেমি চেস্ট' },
      { sizeCode: 'XL', altEquivalent: 'EU 54-56 / Ladies 44', ageOrFitNoteBn: 'এক্সট্রা লার্জ', ageOrFitNoteEn: 'Extra Large', chestOrBustCm: '112 - 118', waistCm: '96 - 102', bodyLengthOrInseamCm: '74 - 79', gradeNoteBn: '+৪–৫ সেমি চেস্ট' },
      { sizeCode: 'XXL (2XL)', altEquivalent: 'EU 58 / Ladies 46-48', ageOrFitNoteBn: 'ডাবল এক্সেল', ageOrFitNoteEn: 'Double XL', chestOrBustCm: '120 - 126', waistCm: '104 - 110', bodyLengthOrInseamCm: '76 - 82', gradeNoteBn: 'প্লাস শুরু' },
      { sizeCode: '3XL - 5XL', altEquivalent: 'EU 60 - 66', ageOrFitNoteBn: 'বিগ অ্যান্ড টল / সুপার প্লাস', ageOrFitNoteEn: 'Big & Tall (3XL to 5XL)', chestOrBustCm: '128 - 148', waistCm: '112 - 134', bodyLengthOrInseamCm: '80 - 88', gradeNoteBn: 'জাম্প +৬ সেমি' },
    ],
  },
  {
    id: 'kids-eu-cm',
    orderNo: '০২',
    titleBn: 'ইউরোপিয়ান কিডস ও গার্লস/বয়েজ হাইট CM সাইজ (৯৮ – ১৭৬)',
    titleEn: 'European Kids Height CM Sizes (98, 104, 110, 116, 122, 128 – 176 cm)',
    rangeBadge: '98 · 104 · 110 · 116 · 122 · 128 – 176',
    categoryTagBn: 'কিডস, গার্লস ও বয়েজ ইউরোপ স্ট্যান্ডার্ড',
    categoryTagEn: 'EU Kids Height Sizing (H&M / Zara / C&A / Lidl)',
    buyersExample: 'H&M Kids · Zara Kids · C&A · Primark · Aldi · Lidl · KiK',
    gradingRuleBn: 'শিশুর উচ্চতা অনুযায়ী প্রতি সাইজে +৬ সেমি হাইট বাড়ে (98 → 104 → 110 → 116 → 122 → 128 → 134 → 140 → 146 → 152 → 158 → 164 → 170 → 176)।',
    gradingRuleEn: '+6 cm child height per size step from 98cm up to 176cm; Chest grades +2 to +3 cm per step.',
    usageTipBn: 'ইউরোপের বায়ার (বিশেষ করে H&M, C&A, Lidl) বয়সের চেয়ে শিশুর উচ্চতা (cm) সাইজ ট্যাগে ব্যবহার করে—যেমন 98 মানে ২-৩ বছর, 110 মানে ৪-৫ বছর, 128 মানে ৭-৮ বছর।',
    usageTipEn: 'European buyers grade kids by child body height in CM (e.g., 98 = 2-3Y, 110 = 4-5Y, 128 = 7-8Y, 152 = 11-12Y).',
    iconKey: 'kids-cm',
    rows: [
      { sizeCode: '98 cm', altEquivalent: '2–3 Years (2-3Y)', ageOrFitNoteBn: '২ থেকে ৩ বছর (হাইট ৯৩-৯৮ সেমি)', ageOrFitNoteEn: '2–3 Years', chestOrBustCm: '54 - 55', waistCm: '51 - 52', bodyLengthOrInseamCm: '40 - 42', gradeNoteBn: 'ছোট কিডস বেস' },
      { sizeCode: '104 cm', altEquivalent: '3–4 Years (3-4Y)', ageOrFitNoteBn: '৩ থেকে ৪ বছর (হাইট ৯৯-১০৪ সেমি)', ageOrFitNoteEn: '3–4 Years', chestOrBustCm: '56 - 57', waistCm: '52 - 53', bodyLengthOrInseamCm: '42 - 44', gradeNoteBn: '+৬ সেমি হাইট' },
      { sizeCode: '110 cm', altEquivalent: '4–5 Years (4-5Y)', ageOrFitNoteBn: '৪ থেকে ৫ বছর (হাইট ১০৫-১১০ সেমি)', ageOrFitNoteEn: '4–5 Years (Common Sample)', chestOrBustCm: '58 - 59', waistCm: '54 - 55', bodyLengthOrInseamCm: '45 - 47', gradeNoteBn: 'প্রোটো বেস ১১০' },
      { sizeCode: '116 cm', altEquivalent: '5–6 Years (5-6Y)', ageOrFitNoteBn: '৫ থেকে ৬ বছর (হাইট ১১১-১১৬ সেমি)', ageOrFitNoteEn: '5–6 Years', chestOrBustCm: '60 - 61', waistCm: '55 - 56', bodyLengthOrInseamCm: '47 - 49', gradeNoteBn: '+৬ সেমি হাইট' },
      { sizeCode: '122 cm', altEquivalent: '6–7 Years (6-7Y)', ageOrFitNoteBn: '৬ থেকে ৭ বছর (হাইট ১১৭-১২২ সেমি)', ageOrFitNoteEn: '6–7 Years', chestOrBustCm: '62 - 63', waistCm: '56 - 57', bodyLengthOrInseamCm: '50 - 52', gradeNoteBn: 'স্ট্যান্ডার্ড প্রোটো' },
      { sizeCode: '128 cm', altEquivalent: '7–8 Years (7-8Y)', ageOrFitNoteBn: '৭ থেকে ৮ বছর (হাইট ১২৩-১২৮ সেমি)', ageOrFitNoteEn: '7–8 Years', chestOrBustCm: '64 - 66', waistCm: '58 - 59', bodyLengthOrInseamCm: '52 - 54', gradeNoteBn: 'সর্বাধিক ব্যবহৃত' },
      { sizeCode: '134 cm', altEquivalent: '8–9 Years (8-9Y)', ageOrFitNoteBn: '৮ থেকে ৯ বছর (জুনিয়র শুরু)', ageOrFitNoteEn: '8–9 Years', chestOrBustCm: '67 - 69', waistCm: '59 - 61', bodyLengthOrInseamCm: '55 - 57', gradeNoteBn: 'জুনিয়র শুরু' },
      { sizeCode: '140 cm', altEquivalent: '9–10 Years (9-10Y)', ageOrFitNoteBn: '৯ থেকে ১০ বছর', ageOrFitNoteEn: '9–10 Years', chestOrBustCm: '70 - 72', waistCm: '61 - 63', bodyLengthOrInseamCm: '57 - 59', gradeNoteBn: 'বেস সাইজ ১৪০' },
      { sizeCode: '146 cm', altEquivalent: '10–11 Years', ageOrFitNoteBn: '১০ থেকে ১১ বছর', ageOrFitNoteEn: '10–11 Years', chestOrBustCm: '73 - 75', waistCm: '63 - 65', bodyLengthOrInseamCm: '60 - 62', gradeNoteBn: '+৬ সেমি হাইট' },
      { sizeCode: '152 cm', altEquivalent: '11–12 Years', ageOrFitNoteBn: '১১ থেকে ১২ বছর', ageOrFitNoteEn: '11–12 Years', chestOrBustCm: '76 - 78', waistCm: '65 - 67', bodyLengthOrInseamCm: '62 - 64', gradeNoteBn: 'টিন ফিট' },
      { sizeCode: '158 - 164 cm', altEquivalent: '12–14 Years', ageOrFitNoteBn: '১২ থেকে ১৪ বছর (প্রায় XS এর সমান)', ageOrFitNoteEn: '12–14 Years (Near XS)', chestOrBustCm: '79 - 84', waistCm: '67 - 70', bodyLengthOrInseamCm: '65 - 68', gradeNoteBn: 'টিনেজার' },
      { sizeCode: '170 - 176 cm', altEquivalent: '14–16+ Years', ageOrFitNoteBn: '১৪-১৬ বছর (প্রায় অ্যাডাল্ট S এর সমান)', ageOrFitNoteEn: '14–16Y (Near Adult S)', chestOrBustCm: '85 - 90', waistCm: '71 - 74', bodyLengthOrInseamCm: '68 - 71', gradeNoteBn: 'ইয়ুথ ম্যাক্স' },
    ],
  },
  {
    id: 'kids-teens-10-18',
    orderNo: '০৩',
    titleBn: 'গার্লস, বয়েজ ও টিনেজার ১০–১৮ / ১০–২০ এবং ডুয়েল সাইজ',
    titleEn: 'Kids / Girls / Teens Numeric 10–18 (6–20) & Dual-Range Sizes',
    rangeBadge: '4–8 · 10–18 · 10–20 · 98/104–170/176',
    categoryTagBn: 'US/UK বিগ কিডস, গার্লস ও ডুয়েল-রেঞ্জ',
    categoryTagEn: 'US/UK Big Kids 10–18 / 10–20 & EU Dual CM',
    buyersExample: 'Walmart · Target · Old Navy · Carters · Next · Lidl Dual',
    gradingRuleBn: 'US Big Kids-এ সাইজ ১০, ১২, ১৪, ১৬, ১৮, ২০ হিসেবে চলে (২-সাইজ পরপর)। ইউরোপ ডুয়েল সাইজে ৯৮/১০৪, ১১০/১১৬, ১২২/১২৮, ১৩৪/১৪০, ১৪৬/১৫২, ১৫৮/১৬৪ থাকে।',
    gradingRuleEn: 'US Teens jumps 8 → 10 → 12 → 14 → 16 → 18 → 20; EU dual sizing groups 2 heights (e.g., 98/104, 110/116, 122/128).',
    usageTipBn: '১০-১৮ (10–18 বা 10–20) মানে হলো ৮-১৮ বছর বয়সী ছেলে-মেয়ে (Big Boys / Girls) অথবা UK মেয়েদের ১০-১৮ সাইজ—বায়ার শিট দেখে Age নাকি UK Ladies তা মিলিয়ে নিন।',
    usageTipEn: 'Always check whether 10–18 refers to US Big Kids/Girls (Ages 9–18Y) or UK Ladies Dress Sizing (UK 10–18).',
    iconKey: 'teens-numeric',
    rows: [
      { sizeCode: '6 / 6X - 7', altEquivalent: '122 cm / S (Kids)', ageOrFitNoteBn: '৬ থেকে ৭ বছর (ছোট কিডস)', ageOrFitNoteEn: '6–7Y Big Kids Start', chestOrBustCm: '63 - 65', waistCm: '57 - 58', bodyLengthOrInseamCm: '50 - 52', gradeNoteBn: 'US 6X/7' },
      { sizeCode: '8 (M Kids)', altEquivalent: '128-134 cm', ageOrFitNoteBn: '৮ বছর (বয়েজ/গার্লস)', ageOrFitNoteEn: '8 Years', chestOrBustCm: '67 - 69', waistCm: '59 - 61', bodyLengthOrInseamCm: '54 - 56', gradeNoteBn: '১০ এর আগে' },
      { sizeCode: '10 (১০ সাইজ)', altEquivalent: '140 cm / L (Kids)', ageOrFitNoteBn: '৯–১০ বছর (টিনেজার ১০–১৮ শুরু)', ageOrFitNoteEn: 'Size 10 (Big Kids / UK 10)', chestOrBustCm: '71 - 73', waistCm: '62 - 64', bodyLengthOrInseamCm: '57 - 59', gradeNoteBn: '১০-১৮ বেস' },
      { sizeCode: '12 (১২ সাইজ)', altEquivalent: '146-152 cm', ageOrFitNoteBn: '১১–১২ বছর', ageOrFitNoteEn: 'Size 12 (11–12Y / UK 12)', chestOrBustCm: '75 - 78', waistCm: '65 - 67', bodyLengthOrInseamCm: '60 - 62', gradeNoteBn: '+৪ সেমি চেস্ট' },
      { sizeCode: '14 (১৪ সাইজ)', altEquivalent: '158 cm / XL (Kids)', ageOrFitNoteBn: '১২–১৩ বছর', ageOrFitNoteEn: 'Size 14 (12–13Y / UK 14)', chestOrBustCm: '79 - 82', waistCm: '68 - 70', bodyLengthOrInseamCm: '63 - 65', gradeNoteBn: 'মিড টিন' },
      { sizeCode: '16 (১৬ সাইজ)', altEquivalent: '164 cm / XS Adult', ageOrFitNoteBn: '১৩–১৪ বছর', ageOrFitNoteEn: 'Size 16 (13–14Y / UK 16)', chestOrBustCm: '83 - 86', waistCm: '71 - 73', bodyLengthOrInseamCm: '66 - 68', gradeNoteBn: 'XXL কিডস' },
      { sizeCode: '18 (১৮ সাইজ)', altEquivalent: '170 cm / S Adult', ageOrFitNoteBn: '১৪–১৬ বছর (১৮-২০ পর্যন্ত চলে)', ageOrFitNoteEn: 'Size 18 (14–16Y / UK 18)', chestOrBustCm: '88 - 91', waistCm: '74 - 77', bodyLengthOrInseamCm: '68 - 71', gradeNoteBn: 'টপ অব ১০-১৮' },
      { sizeCode: '20 (২০ সাইজ)', altEquivalent: '176 cm / M Junior', ageOrFitNoteBn: '১৬–১৮ বছর (ম্যাক্স বয়েজ/টিন)', ageOrFitNoteEn: 'Size 20 (Husky / Youth Max)', chestOrBustCm: '92 - 96', waistCm: '78 - 81', bodyLengthOrInseamCm: '71 - 73', gradeNoteBn: '১৮-২০ রেঞ্জ' },
      { sizeCode: 'Dual 98/104 · 110/116 · 122/128', altEquivalent: '2-4Y · 4-6Y · 6-8Y', ageOrFitNoteBn: 'ইউরোপ ডুয়েল-রেঞ্জ কম্বো সাইজ', ageOrFitNoteEn: 'EU Dual Height Combo Sizing', chestOrBustCm: '55 · 59 · 63', waistCm: '52 · 55 · 57', bodyLengthOrInseamCm: '42 · 47 · 51', gradeNoteBn: '২টি সাইজ একত্রে' },
    ],
  },
  {
    id: 'baby-months',
    orderNo: '০৪',
    titleBn: 'নিউবর্ন ও বেবি মাস-ভিত্তিক সাইজ (NB থেকে 5T)',
    titleEn: 'Newborn, Infant & Toddler Sizes (NB, 0–24M & 2T–5T)',
    rangeBadge: 'NB · 0-3M · 6M · 12M · 18M · 24M · 2T–5T',
    categoryTagBn: 'বেবি ও টডলার (০ মাস – ৫ বছর)',
    categoryTagEn: 'Newborn, Infant & Toddler Wear',
    buyersExample: 'Carters · Gerber · Mothercare · H&M Baby · Primark',
    gradingRuleBn: 'বয়স-মাস ও শরীরের উচ্চতা (50cm থেকে 92cm) অনুযায়ী +২ সেমি করে বডি লেন্থ ও চেস্ট বাড়ে। বাটন-স্ন্যাপ পুল টেস্ট (15 lbs / 70N) বাধ্যতামূলক।',
    gradingRuleEn: 'Grades by baby months and CM length (50–92cm); all snaps/buttons require strict 70N child safety pull tests.',
    usageTipBn: 'বেবি গার্মেন্টসে চিকন বা ছোট লুজ বোতাম ব্যবহার করা যায় না; ঘাড় ও হাতে অবশ্যই রিব-ল্যাপ বা নিরাপদ স্ন্যাপ বাটন হতে হবে।',
    usageTipEn: 'Zero choking-hazard loose buttons allowed on NB–36M; use nickel-free safety snap fasteners.',
    iconKey: 'baby-months',
    rows: [
      { sizeCode: 'NB / Preemie', altEquivalent: '44 - 50 cm', ageOrFitNoteBn: 'নবজাতক (৩-৪ কেজি ওজন)', ageOrFitNoteEn: 'Newborn (Up to 1 Month)', chestOrBustCm: '41 - 43', waistCm: '40 - 42', bodyLengthOrInseamCm: '31 - 33', gradeNoteBn: 'নবজাতক' },
      { sizeCode: '0 - 3M', altEquivalent: '56 - 62 cm', ageOrFitNoteBn: '০ থেকে ৩ মাস', ageOrFitNoteEn: '0 to 3 Months', chestOrBustCm: '44 - 46', waistCm: '43 - 45', bodyLengthOrInseamCm: '34 - 36', gradeNoteBn: 'বেস বেবি' },
      { sizeCode: '3 - 6M', altEquivalent: '62 - 68 cm', ageOrFitNoteBn: '৩ থেকে ৬ মাস', ageOrFitNoteEn: '3 to 6 Months', chestOrBustCm: '47 - 48', waistCm: '45 - 47', bodyLengthOrInseamCm: '36 - 38', gradeNoteBn: '+২ সেমি লেন্থ' },
      { sizeCode: '6 - 9M', altEquivalent: '68 - 74 cm', ageOrFitNoteBn: '৬ থেকে ৯ মাস', ageOrFitNoteEn: '6 to 9 Months', chestOrBustCm: '49 - 50', waistCm: '47 - 48', bodyLengthOrInseamCm: '38 - 40', gradeNoteBn: 'ক্রলিং ফিট' },
      { sizeCode: '9 - 12M', altEquivalent: '74 - 80 cm', ageOrFitNoteBn: '৯ থেকে ১২ মাস', ageOrFitNoteEn: '9 to 12 Months', chestOrBustCm: '50 - 52', waistCm: '48 - 50', bodyLengthOrInseamCm: '40 - 42', gradeNoteBn: '১ বছর' },
      { sizeCode: '12 - 18M', altEquivalent: '80 - 86 cm', ageOrFitNoteBn: '১২ থেকে ১৮ মাস', ageOrFitNoteEn: '12 to 18 Months', chestOrBustCm: '52 - 53', waistCm: '50 - 51', bodyLengthOrInseamCm: '42 - 44', gradeNoteBn: 'টডলার শুরু' },
      { sizeCode: '18 - 24M', altEquivalent: '86 - 92 cm / 2T', ageOrFitNoteBn: '১৮ থেকে ২৪ মাস', ageOrFitNoteEn: '18 to 24 Months', chestOrBustCm: '53 - 55', waistCm: '51 - 52', bodyLengthOrInseamCm: '44 - 46', gradeNoteBn: 'ডায়াপার এলাউন্স' },
      { sizeCode: '3T / 4T / 5T', altEquivalent: '98 / 104 / 110 cm', ageOrFitNoteBn: 'US টডলার ৩ থেকে ৫ বছর', ageOrFitNoteEn: 'USA Toddler 3T–5T', chestOrBustCm: '56 - 60', waistCm: '53 - 56', bodyLengthOrInseamCm: '46 - 50', gradeNoteBn: 'অ্যাডভান্স টডলার' },
    ],
  },
  {
    id: 'ladies-numeric',
    orderNo: '০৫',
    titleBn: 'লেডিস ও গার্লস নিউমেরিক সাইজ (EU 32–48 · UK 6–20 · US 0–16)',
    titleEn: 'Ladies & Young Women Numeric Sizing (EU / UK / US Conversion)',
    rangeBadge: 'EU 32–48 · UK 6–20 · US 0–16',
    categoryTagBn: 'ওমেন্স/লেডিস ব্লাউজ, ড্রেস ও ট্রাউজার',
    categoryTagEn: 'Ladies Woven Blouses, Dresses & Trousers',
    buyersExample: 'Zara · Mango · Marks & Spencer · Next · ASOS · Vero Moda',
    gradingRuleBn: 'বাস্ট ও হিপে EU 34 থেকে 42 পর্যন্ত +৪ সেমি করে এবং 42 থেকে 48 পর্যন্ত +৫–৬ সেমি করে বাড়ে; কোমরে +৪ সেমি।',
    gradingRuleEn: 'Bust & Hip grade +4cm from EU 34–42, then +5 to +6cm for EU 44+; UK/US follow even numbers.',
    usageTipBn: 'Zara ও ইউরোপের লেডিস প্রোটো সাধারণত EU 36 (S) বা EU 38 (M) এ হয়; আর UK বায়ার (Next/M&S) UK 10 বা UK 12 এ স্যাম্পল চায়।',
    usageTipEn: 'Zara/Mango sample on EU 36 (S) or EU 38 (M); UK buyers like Next/M&S typically sample on UK 10 or UK 12.',
    iconKey: 'ladies-numeric',
    rows: [
      { sizeCode: 'EU 34', altEquivalent: 'UK 6 / US 2 / XS', ageOrFitNoteBn: 'লেডিস এক্সট্রা স্মল', ageOrFitNoteEn: 'Ladies XS', chestOrBustCm: '80 - 82', waistCm: '62 - 64', bodyLengthOrInseamCm: 'Hip 88 - 90', gradeNoteBn: 'স্লিম বেস' },
      { sizeCode: 'EU 36', altEquivalent: 'UK 8 / US 4 / S', ageOrFitNoteBn: 'লেডিস স্মল (Zara স্যাম্পল)', ageOrFitNoteEn: 'Ladies Small (EU Sample)', chestOrBustCm: '84 - 86', waistCm: '66 - 68', bodyLengthOrInseamCm: 'Hip 92 - 94', gradeNoteBn: 'Zara প্রোটো ৩৬' },
      { sizeCode: 'EU 38', altEquivalent: 'UK 10 / US 6 / S-M', ageOrFitNoteBn: 'স্ট্যান্ডার্ড লেডিস বেস (UK 10)', ageOrFitNoteEn: 'Ladies Standard (UK 10)', chestOrBustCm: '88 - 90', waistCm: '70 - 72', bodyLengthOrInseamCm: 'Hip 96 - 98', gradeNoteBn: 'সবচেয়ে কমন বেস' },
      { sizeCode: 'EU 40', altEquivalent: 'UK 12 / US 8 / M', ageOrFitNoteBn: 'লেডিস মিডিয়াম (UK 12)', ageOrFitNoteEn: 'Ladies Medium (UK 12)', chestOrBustCm: '92 - 95', waistCm: '74 - 77', bodyLengthOrInseamCm: 'Hip 100 - 103', gradeNoteBn: '+৪ সেমি গ্রেড' },
      { sizeCode: 'EU 42', altEquivalent: 'UK 14 / US 10 / L', ageOrFitNoteBn: 'লেডিস লার্জ (UK 14)', ageOrFitNoteEn: 'Ladies Large (UK 14)', chestOrBustCm: '96 - 100', waistCm: '78 - 82', bodyLengthOrInseamCm: 'Hip 104 - 108', gradeNoteBn: '+৪ সেমি গ্রেড' },
      { sizeCode: 'EU 44', altEquivalent: 'UK 16 / US 12 / XL', ageOrFitNoteBn: 'লেডিস এক্সএল (UK 16)', ageOrFitNoteEn: 'Ladies XL (UK 16)', chestOrBustCm: '102 - 106', waistCm: '84 - 88', bodyLengthOrInseamCm: 'Hip 110 - 114', gradeNoteBn: '+৬ সেমি জাম্প' },
      { sizeCode: 'EU 46', altEquivalent: 'UK 18 / US 14 / XXL', ageOrFitNoteBn: 'প্লাস শুরু (UK 18)', ageOrFitNoteEn: 'Ladies XXL (UK 18)', chestOrBustCm: '108 - 112', waistCm: '90 - 94', bodyLengthOrInseamCm: 'Hip 116 - 120', gradeNoteBn: 'কার্ভি রেঞ্জ' },
      { sizeCode: 'EU 48', altEquivalent: 'UK 20 / US 16 / 3XL', ageOrFitNoteBn: 'UK 20 / US 16', ageOrFitNoteEn: 'Ladies 3XL (UK 20)', chestOrBustCm: '114 - 118', waistCm: '96 - 102', bodyLengthOrInseamCm: 'Hip 122 - 126', gradeNoteBn: 'সুপার প্লাস' },
    ],
  },
  {
    id: 'mens-eu-numeric',
    orderNo: '০৬',
    titleBn: 'মেনস ইউরোপীয় নিউমেরিক সাইজ (EU 44 – 60 · জ্যাকেট/ব্লেজার/স্যুট)',
    titleEn: 'Mens European Numeric Sizes (EU 44–60 / UK Chest 34–48)',
    rangeBadge: 'EU 44 · 46 · 48 · 50 · 52 · 54 · 56 · 58 · 60',
    categoryTagBn: 'পুরুষদের ব্লেজার, জ্যাকেট, কোট ও ফরমাল প্যান্ট',
    categoryTagEn: 'Mens Outerwear, Blazers & Formal Suits',
    buyersExample: 'Hugo Boss · Massimo Dutti · Tommy Hilfiger · Zara Men · C&A',
    gradingRuleBn: 'ইউরোপের পুরুষদের হাফ-চেস্ট নাম্বারের সমান (যেমন EU 50 মানে হাফ-চেস্ট ৫০ সেমি / ফুল চেস্ট ১০০ সেমি)। প্রতি সাইজে +২ নাম্বার (+৪ সেমি ফুল চেস্ট) বাড়ে।',
    gradingRuleEn: 'EU Mens number = Half Chest body in cm (e.g., EU 50 ≈ 100cm full chest); steps +2 per size.',
    usageTipBn: 'স্যুট ও ব্লেজার ফ্যাক্টরিতে EU 50 (M/L এর মাঝামাঝি, UK 40) সাধারণত প্রোটো বেস সাইজ হিসেবে ধরা হয়।',
    usageTipEn: 'Tailored menswear houses commonly build the base fit block on EU 50 (UK 40" chest).',
    iconKey: 'mens-eu',
    rows: [
      { sizeCode: 'EU 44', altEquivalent: 'UK/US 34" / XS', ageOrFitNoteBn: 'মেনস এক্সট্রা স্মল', ageOrFitNoteEn: 'Mens XS', chestOrBustCm: '86 - 89', waistCm: '74 - 77', bodyLengthOrInseamCm: '70 - 71', gradeNoteBn: 'স্লিম' },
      { sizeCode: 'EU 46', altEquivalent: 'UK/US 36" / S', ageOrFitNoteBn: 'মেনস স্মল', ageOrFitNoteEn: 'Mens S', chestOrBustCm: '90 - 93', waistCm: '78 - 81', bodyLengthOrInseamCm: '72 - 73', gradeNoteBn: 'স্মল' },
      { sizeCode: 'EU 48', altEquivalent: 'UK/US 38" / M', ageOrFitNoteBn: 'মেনস মিডিয়াম-স্লিম', ageOrFitNoteEn: 'Mens M', chestOrBustCm: '94 - 97', waistCm: '82 - 85', bodyLengthOrInseamCm: '73 - 74', gradeNoteBn: 'Zara বেস ৪৮' },
      { sizeCode: 'EU 50', altEquivalent: 'UK/US 40" / M-L', ageOrFitNoteBn: 'মেনস স্ট্যান্ডার্ড বেস (৫০)', ageOrFitNoteEn: 'Mens Standard Base (50)', chestOrBustCm: '98 - 101', waistCm: '86 - 89', bodyLengthOrInseamCm: '74 - 75', gradeNoteBn: 'মাস্টার বেস ৫০' },
      { sizeCode: 'EU 52', altEquivalent: 'UK/US 42" / L', ageOrFitNoteBn: 'মেনস লার্জ', ageOrFitNoteEn: 'Mens L', chestOrBustCm: '102 - 105', waistCm: '90 - 94', bodyLengthOrInseamCm: '75 - 76', gradeNoteBn: '+৪ সেমি চেস্ট' },
      { sizeCode: 'EU 54', altEquivalent: 'UK/US 44" / XL', ageOrFitNoteBn: 'মেনস এক্সএল', ageOrFitNoteEn: 'Mens XL', chestOrBustCm: '106 - 109', waistCm: '95 - 99', bodyLengthOrInseamCm: '76 - 78', gradeNoteBn: '+৪ সেমি চেস্ট' },
      { sizeCode: 'EU 56 - 60', altEquivalent: 'UK/US 46"-50" / XXL-3XL', ageOrFitNoteBn: 'বড় ওভারসাইজ/স্যুট', ageOrFitNoteEn: 'Mens XXL to 3XL', chestOrBustCm: '110 - 122', waistCm: '100 - 114', bodyLengthOrInseamCm: '78 - 81', gradeNoteBn: 'বড় রেঞ্জ' },
    ],
  },
  {
    id: 'denim-waist-inseam',
    orderNo: '০৭',
    titleBn: 'ডেনিম, চিনো ও বটম ওয়েস্ট–ইনসিম সাইজ (W28–W42 × L30–L36)',
    titleEn: 'Denim Jeans & Chino Pants Waist / Inseam Sizes',
    rangeBadge: 'W28 – W42 · L30 / L32 / L34 / L36',
    categoryTagBn: 'ডেনিম জিন্স, চিনো ও কার্গো প্যান্ট',
    categoryTagEn: 'Denim, Twill Chino & Cargo Bottoms',
    buyersExample: 'Levi\'s · Wrangler · Lee · Jack & Jones · Zara Denim',
    gradingRuleBn: 'ওয়েস্ট প্রতি সাইজে +১ ইঞ্চি (+২.৫৪ সেমি) বা +২ ইঞ্চি (+৫.০৮ সেমি) বাড়ে; আর ইনসিম (লম্বা) হয় L30 (Short), L32 (Regular), L34 (Long), L36 (Extra Long)।',
    gradingRuleEn: 'Waist grades +1" (2.54cm) per number (28..34) or +2" (36..42); Length L30/32/34/36.',
    usageTipBn: 'ডেনিম প্যান্টে W32 × L32 (অথবা W30 × L32) সাধারণত ফিট স্যাম্পল সাইজ হিসেবে বানানো হয়। এনজাইম/স্টোন ওয়াশের পর কোমরে +১.৫% থেকে -২% শ্রিঙ্কেজ হিসাব রাখতে হয়।',
    usageTipEn: 'Denim samples are mostly developed on W30xL32 or W32xL32; always include wash shrinkage allowance in waistbands.',
    iconKey: 'denim-waist',
    rows: [
      { sizeCode: 'W28 / W29', altEquivalent: 'XS / EU 42-44', ageOrFitNoteBn: 'কোমর ২৮-২৯ ইঞ্চি (স্লিম)', ageOrFitNoteEn: 'Waist 28–29"', chestOrBustCm: 'Hip 88 - 91', waistCm: '71 - 74', bodyLengthOrInseamCm: 'Inseam 76 / 81 / 86', gradeNoteBn: 'স্লিম' },
      { sizeCode: 'W30', altEquivalent: 'S / EU 46', ageOrFitNoteBn: 'কোমর ৩০ ইঞ্চি (প্রোটো বেস)', ageOrFitNoteEn: 'Waist 30" (Base Small)', chestOrBustCm: 'Hip 93 - 96', waistCm: '76 - 78', bodyLengthOrInseamCm: 'L30=76, L32=81, L34=86', gradeNoteBn: 'স্মল প্যান্ট বেস' },
      { sizeCode: 'W32', altEquivalent: 'M / EU 48', ageOrFitNoteBn: 'কোমর ৩২ ইঞ্চি (স্ট্যান্ডার্ড ফিট)', ageOrFitNoteEn: 'Waist 32" (Standard Sample)', chestOrBustCm: 'Hip 98 - 101', waistCm: '81 - 83', bodyLengthOrInseamCm: 'L30=76, L32=81, L34=86', gradeNoteBn: 'সবচেয়ে প্রচলিত' },
      { sizeCode: 'W34', altEquivalent: 'L / EU 50', ageOrFitNoteBn: 'কোমর ৩৪ ইঞ্চি', ageOrFitNoteEn: 'Waist 34" (Large)', chestOrBustCm: 'Hip 103 - 106', waistCm: '86 - 88', bodyLengthOrInseamCm: 'L30=76, L32=81, L34=86', gradeNoteBn: '+২ ইঞ্চি' },
      { sizeCode: 'W36', altEquivalent: 'XL / EU 52', ageOrFitNoteBn: 'কোমর ৩৬ ইঞ্চি', ageOrFitNoteEn: 'Waist 36" (XL)', chestOrBustCm: 'Hip 108 - 111', waistCm: '91 - 94', bodyLengthOrInseamCm: 'L30=76, L32=81, L34=86', gradeNoteBn: '+২ ইঞ্চি' },
      { sizeCode: 'W38 - W42', altEquivalent: 'XXL - 3XL / EU 54-58', ageOrFitNoteBn: 'কোমর ৩৮ থেকে ৪২ ইঞ্চি', ageOrFitNoteEn: 'Waist 38" to 42" (Big)', chestOrBustCm: 'Hip 114 - 126', waistCm: '97 - 108', bodyLengthOrInseamCm: 'L32=81, L34=86, L36=91', gradeNoteBn: 'প্লাস বটম' },
    ],
  },
  {
    id: 'shirt-collar-cm',
    orderNo: '০৮',
    titleBn: 'ওভেন ফরমাল শার্ট কলার ও স্লিভ সাইজ (37–46 cm / 14.5"–18")',
    titleEn: 'Formal Woven Shirt Collar & Sleeve Sizes (cm & inch)',
    rangeBadge: '14.5" (37) – 18" (46 cm)',
    categoryTagBn: 'ফরমাল ড্রেস শার্ট ও পপলিন শার্ট',
    categoryTagEn: 'Mens Dress & Business Shirts',
    buyersExample: 'Marks & Spencer · Charles Tyrwhitt · Hugo Boss · Olymp',
    gradingRuleBn: 'কলার সাইজ প্রতি ১ সেমি বা ০.৫ ইঞ্চি করে বাড়ে (37/38 = S, 39/40 = M, 41/42 = L, 43/44 = XL)। কলার টলারেন্স ±০.৪ সেমি।',
    gradingRuleEn: 'Collar circumference grades +1cm or +0.5" per size step; strict tolerance of ±0.4cm at collar stand.',
    usageTipBn: 'ফরমাল শার্টে কলার ব্যান্ড ফিউজ করে মেশিনে প্রেস করার পর ফিতা সোজা রেখে বাটন-সেন্টার থেকে বাটনহোল সেন্টার পর্যন্ত মাপতে হয়।',
    usageTipEn: 'Measure collar flat from center of button to center of buttonhole; standard sample is 39/40 (15.5").',
    iconKey: 'shirt-collar',
    rows: [
      { sizeCode: '37 - 38 cm (14.5"-15")', altEquivalent: 'S (স্মল)', ageOrFitNoteBn: 'স্লিম/স্মল ড্রেস শার্ট', ageOrFitNoteEn: 'Small Dress Shirt', chestOrBustCm: '96 - 100', waistCm: '86 - 90', bodyLengthOrInseamCm: 'Len 74 / Sleeve 63', gradeNoteBn: 'স্মল কলার' },
      { sizeCode: '39 - 40 cm (15.5"-15.75")', altEquivalent: 'M (মিডিয়াম)', ageOrFitNoteBn: 'স্ট্যান্ডার্ড প্রোটো (15.5")', ageOrFitNoteEn: 'Medium (Standard Sample)', chestOrBustCm: '104 - 108', waistCm: '94 - 98', bodyLengthOrInseamCm: 'Len 76 / Sleeve 64.5', gradeNoteBn: 'বেস কলার ৩৯/৪০' },
      { sizeCode: '41 - 42 cm (16"-16.5")', altEquivalent: 'L (লার্জ)', ageOrFitNoteBn: 'লার্জ ফরমাল শার্ট', ageOrFitNoteEn: 'Large Dress Shirt', chestOrBustCm: '112 - 116', waistCm: '102 - 108', bodyLengthOrInseamCm: 'Len 78 / Sleeve 66', gradeNoteBn: '+২ সেমি কলার' },
      { sizeCode: '43 - 44 cm (17"-17.5")', altEquivalent: 'XL', ageOrFitNoteBn: 'এক্সট্রা লার্জ শার্ট', ageOrFitNoteEn: 'XL Dress Shirt', chestOrBustCm: '120 - 124', waistCm: '112 - 118', bodyLengthOrInseamCm: 'Len 80 / Sleeve 67', gradeNoteBn: '+২ সেমি কলার' },
      { sizeCode: '45 - 46 cm (18")', altEquivalent: 'XXL', ageOrFitNoteBn: 'বড় কলার (XXL)', ageOrFitNoteEn: 'XXL Dress Shirt', chestOrBustCm: '128 - 134', waistCm: '122 - 128', bodyLengthOrInseamCm: 'Len 82 / Sleeve 68', gradeNoteBn: 'ম্যাক্স কলার' },
    ],
  },
  {
    id: 'plus-Combo-os',
    orderNo: '০৯',
    titleBn: 'প্লাস সাইজ (1X–5X), কম্বো (S/M, L/XL) ও ফ্রি সাইজ (OS)',
    titleEn: 'Plus Sizes (1X–5X), Combo Split Sizes & One Size (OS / Free Size)',
    rangeBadge: '0X–5X · S/M · L/XL · OS',
    categoryTagBn: 'প্লাস উইমেন্স, স্লিপওয়্যার, আউটারওয়্যার ও এক-সাইজ',
    categoryTagEn: 'Plus Curve, Combo Packs & Accessories',
    buyersExample: 'Torrid · Lane Bryant · Walmart Plus · ASOS Curve · Primark',
    gradingRuleBn: 'প্লাস সাইজ (1X–5X) এ প্রতি ধাপে চেস্ট/বাস্ট +৭ থেকে +৮ সেমি জাম্প করে। কম্বো সাইজ যেমন S/M বা L/XL দুটো সাইজের মাঝামাঝি মাপে কাটা হয়।',
    gradingRuleEn: 'Plus sizing grades larger (+7 to +8cm per step); dual combos (XS/S, S/M, M/L, L/XL) cover two ranges.',
    usageTipBn: '1X সাধারণত XL থেকে আলাদা—1X-এ আর্মহোল, হিপ ও বডি কার্ভ বেশি বড় ও আরামদায়ক হয় (মেয়েদের কার্ভ লাইন)।',
    usageTipEn: 'Ladies 1X is NOT identical to XXL; 1X has deeper armholes and wider hip ease engineered for curvy fits.',
    iconKey: 'plus-freesize',
    rows: [
      { sizeCode: 'XS/S · S/M · M/L · L/XL', altEquivalent: 'Dual Adult Combo', ageOrFitNoteBn: 'কম্বো / ওভারসাইজড কার্ডিগান-হুডি', ageOrFitNoteEn: 'Dual Combo Adult Fit', chestOrBustCm: '90 / 100 / 110 / 120', waistCm: '74 / 84 / 94 / 104', bodyLengthOrInseamCm: '66 - 76', gradeNoteBn: '৪-সাইজ প্যাক' },
      { sizeCode: 'OS / One Size / Free', altEquivalent: 'Unisex Free Fit', ageOrFitNoteBn: 'শাল, পনচো, ক্যাপ, মোজা ও ব্যাগি টি', ageOrFitNoteEn: 'Free Size / Boxy One-Size', chestOrBustCm: '112 - 124 (Relaxed)', waistCm: 'Elastic / Free', bodyLengthOrInseamCm: '70 - 75', gradeNoteBn: 'গ্রেডিং লাগে না' },
      { sizeCode: '1X (One X)', altEquivalent: 'US 14W-16W / UK 18-20', ageOrFitNoteBn: 'প্লাস সাইজ শুরু', ageOrFitNoteEn: 'Plus 1X Base', chestOrBustCm: '112 - 117', waistCm: '94 - 99', bodyLengthOrInseamCm: 'Hip 118 - 123', gradeNoteBn: 'প্লাস প্রোটো বেস' },
      { sizeCode: '2X (Two X)', altEquivalent: 'US 18W-20W / UK 22-24', ageOrFitNoteBn: 'প্লাস মিডিয়াম', ageOrFitNoteEn: 'Plus 2X', chestOrBustCm: '120 - 127', waistCm: '102 - 109', bodyLengthOrInseamCm: 'Hip 126 - 133', gradeNoteBn: '+৮ সেমি জাম্প' },
      { sizeCode: '3X - 5X', altEquivalent: 'US 22W-32W / UK 26-36', ageOrFitNoteBn: 'সুপার প্লাস / বিগ সাইজ', ageOrFitNoteEn: 'Extended Plus 3X–5X', chestOrBustCm: '130 - 154', waistCm: '112 - 138', bodyLengthOrInseamCm: 'Hip 136 - 160', gradeNoteBn: 'এক্সটেন্ডেড' },
    ],
  },
];
