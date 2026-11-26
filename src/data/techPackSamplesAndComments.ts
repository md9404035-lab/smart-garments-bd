import teePoloImg from '../assets/images/garment_knit_tshirt_polo_1795113610956.jpg';
import hoodieImg from '../assets/images/garment_hoodie_sweatshirt_1795113611619.jpg';
import denimImg from '../assets/images/garment_denim_jeans_chino_1795113613302.jpg';
import shirtImg from '../assets/images/garment_woven_dress_shirt_1795113612685.jpg';
import pufferImg from '../assets/images/garment_puffer_winter_jacket_1795113613727.jpg';
import joggersImg from '../assets/images/garment_knit_joggers_leggings_1795113611880.jpg';
import babyRomperImg from '../assets/images/garment_kids_baby_romper_1795113616863.jpg';
import blazerImg from '../assets/images/garment_blazer_formal_suit_1795113617256.jpg';
import sportsImg from '../assets/images/garment_sports_activewear_1795113616776.jpg';
import sweaterImg from '../assets/images/garment_sweater_knitwear_1795113612988.jpg';
import workwearImg from '../assets/images/garment_workwear_kurta_ethnic_1795113617179.jpg';
import pajamaImg from '../assets/images/garment_pajama_underwear_sleepwear_1795113617016.jpg';

export interface TechPackAllowanceNote {
  locationEn: string;
  locationBn: string;
  allowanceValue: string;
  meaningBn: string;
}

export interface TechPackPomSpec {
  pomEn: string;
  pomBn: string;
  specCm: string;
  tolerance: string;
  cutAllowanceNoteBn: string;
}

export interface TechPackBuyerCommentItem {
  areaEn: string;
  areaBn: string;
  commentEn: string;
  commentBn: string;
  floorActionBn: string;
  status: 'Critical' | 'Adjust' | 'Approved';
}

export interface SampleTechPackFile {
  id: string;
  category: 'Knit' | 'Woven / Denim' | 'Outerwear / Formal' | 'Kids';
  buyer: string;
  styleCode: string;
  sampleStage: string;
  garmentNameBn: string;
  garmentNameEn: string;
  imageUrl: string;
  baseSize: string;
  fabricSpecBn: string;
  fabricSpecEn: string;
  machineAndSpiBn: string;
  shrinkageNoteBn: string;
  allowances: TechPackAllowanceNote[];
  pomSpecs: TechPackPomSpec[];
  buyerComments: TechPackBuyerCommentItem[];
}

export interface UniversalAllowanceRow {
  codeEn: string;
  inch: string;
  cmMm: string;
  bnTitle: string;
  whereUsedBn: string;
}

export interface BuyerCommentPhrase {
  id: string;
  category: 'Fit & Measurement' | 'Seam & Allowance' | 'Collar & Neck' | 'Wash & Defect' | 'Approval';
  phraseEn: string;
  phraseBn: string;
  sampleActionBn: string;
}

export const SAMPLE_TECH_PACK_FILES: SampleTechPackFile[] = [
  {
    id: 'tp-hm-tshirt',
    category: 'Knit',
    buyer: 'H&M / Primark',
    styleCode: 'HM-26-CREW-180',
    sampleStage: '1st Fit Sample → PP',
    garmentNameBn: 'ক্রু-নেক সিঙ্গেল জার্সি টি-শার্ট টেক প্যাক',
    garmentNameEn: 'Crewneck Single Jersey T-Shirt Tech Pack',
    imageUrl: teePoloImg,
    baseSize: 'EU M (Chest 52 cm)',
    fabricSpecBn: '১০০% কটন সিঙ্গেল জার্সি · ১৮০ GSM · গলায় ১×১ রিব (২২০ GSM)',
    fabricSpecEn: '100% Combed Cotton Single Jersey · 180 GSM · 1x1 Rib Neck (220 GSM)',
    machineAndSpiBn: '৪-থ্রেড ওভারলক (ISO 514, ১১–১২ SPI) + বটম/স্লিভ ৩-নিডেল ফ্ল্যাটলক (৫.৬mm গেজ, ১২ SPI)',
    shrinkageNoteBn: 'ওয়াশ শ্রিঙ্কেজ অ্যালাউন্স: লম্বা (Length) +৪.০%, চওড়া (Width) +২.৫% প্যাটার্নে যোগ করে কাটবেন',
    allowances: [
      {
        locationEn: 'Shoulder, Armhole & Side Seam (4-Th O/L)',
        locationBn: 'শোল্ডার, আমহোল ও সাইড সিম (ওভারলক)',
        allowanceValue: '3/8" (1.0 cm)',
        meaningBn: 'টেক প্যাকে 3/8" বা 1.0 cm লেখা থাকলে ৪-থ্রেড ওভারলক মেশিনে ঠিক ১ সেমি সিম মার্জিন রেখে কাটবেন।',
      },
      {
        locationEn: 'Bottom & Sleeve Hem Turn-Up (Flatlock)',
        locationBn: 'নিচের হেম ও হাতার মুখের ফোল্ড (ফ্ল্যাটলক)',
        allowanceValue: '1" (2.5 cm)',
        meaningBn: 'নিচের হেম এবং হাতার মুখে ২.৫ সেমি ভাঁজ অ্যালাউন্স রেখে ৫.৬ মিমি গেজের ফ্ল্যাটলকে সেলাই হবে।',
      },
      {
        locationEn: 'Neck Binding / Back Neck Tape (1/4")',
        locationBn: 'গলার রিব ও ব্যাক-নেক টেপ মার্জিন',
        allowanceValue: '1/4" (0.6 cm)',
        meaningBn: 'গলার রিব জয়েন্টে ও শোল্ডার মোবিউলন/ট্যুইল টেপে ০.৬ সেমি (২ সুতা) সেলাই মার্জিন।',
      },
      {
        locationEn: 'Wash Shrinkage Compensation',
        locationBn: 'কাপড় ধোয়ার পর কুঁচকানো (শ্রিঙ্কেজ) অ্যালাউন্স',
        allowanceValue: '+4% L / +2.5% W',
        meaningBn: 'বাল্কে ওয়াশ করলে ৪% ছোট হবে — তাই কাটিংয়ের সময় লম্বায় প্রায় ৩ সেমি ও চেস্টে ১.৩ সেমি বড় কাটতে হবে।',
      },
    ],
    pomSpecs: [
      { pomEn: 'Body Length (HSP to Hem)', pomBn: 'বডি দৈর্ঘ্য (HSP থেকে হেম)', specCm: '71.0 cm', tolerance: '± 1.0 cm', cutAllowanceNoteBn: 'কাট সাইজ: ৭১ + ২.৫ (হেম) + ৩.০ (শ্রিঙ্কেজ) = ৭৬.৫ সেমি' },
      { pomEn: '1/2 Chest Width (2.5cm below AH)', pomBn: '১/২ চেস্ট (বগলের ২.৫ সেমি নিচে)', specCm: '52.0 cm', tolerance: '± 0.8 cm', cutAllowanceNoteBn: 'কাট সাইজ: ৫২ + ২.০ (২ পাশে SA) + ১.৩ (শ্রিঙ্কেজ) = ৫৫.৩ সেমি' },
      { pomEn: 'Across Shoulder', pomBn: 'শোল্ডার প্রস্থ (কাঁধ থেকে কাঁধ)', specCm: '44.5 cm', tolerance: '± 0.5 cm', cutAllowanceNoteBn: 'দুই পাশে ১.০ + ১.০ = ২.০ সেমি ওভারলক মার্জিন যোগ' },
      { pomEn: 'Sleeve Length (Shoulder to Hem)', pomBn: 'হাতার দৈর্ঘ্য', specCm: '22.0 cm', tolerance: '± 0.5 cm', cutAllowanceNoteBn: 'ক্যাপ ১.০ সেমি + হাতা হেম ফোল্ড ২.৫ সেমি যোগ' },
      { pomEn: 'Neck Width (Seam to Seam)', pomBn: 'গলার চওড়া (সিম থেকে সিম)', specCm: '18.5 cm', tolerance: '± 0.4 cm', cutAllowanceNoteBn: 'ব্যাক শোল্ডারে টুইল টেপ লাগিয়ে গলা ছড়িয়ে যাওয়া বন্ধ রাখুন' },
    ],
    buyerComments: [
      {
        areaEn: 'Chest & Armhole Fit',
        areaBn: 'চেস্ট ও বগলের ফিট কমেন্ট',
        commentEn: '"Reduce 1/2 chest by 1.0 cm and raise armhole by 0.5 cm to eliminate excess fabric under arm."',
        commentBn: 'বাংলা অর্থ: "বগলের নিচে বাড়তি কাপড় ঝুলে আছে — ১/২ চেস্ট ১.০ সেমি কমান এবং আমহোল ০.৫ সেমি উপরে তুলুন।"',
        floorActionBn: 'প্যাটার্নে দুই পাশের সাইড সিম থেকে ০.৫ সেমি করে মোট ১ সেমি কমান এবং বগলের তলার ডিপ ০.৫ সেমি তুলুন।',
        status: 'Critical',
      },
      {
        areaEn: 'Neck Rib Tension',
        areaBn: 'গলার রিব ও ওয়েভ কমেন্ট',
        commentEn: '"Neck rib is slightly wavy (rippling). Please shorten neck rib cut length by 2.0 cm and add 1x1 rib stretch."',
        commentBn: 'বাংলা অর্থ: "গলার রিব ঢেউ খেলছে। রিবের কাটিং লম্বা ২.০ সেমি কমিয়ে সামান্য টেনে সেলাই করুন।"',
        floorActionBn: 'নেক রিব প্যাটার্ন ২ সেমি ছোট করে কাটুন এবং কোয়ার্টার-মার্ক মিলিয়ে সমান টানে জয়েন্ট দিন।',
        status: 'Adjust',
      },
      {
        areaEn: 'Bottom Hem & SPI',
        areaBn: 'বটম হেম ও সেলাই ঘনত্ব',
        commentEn: '"Flatlock hem looks neat at 12 SPI. Approved—keep same DTM thread for PP sample."',
        commentBn: 'বাংলা অর্থ: "১২ SPI ফ্ল্যাটলক হেম সুন্দর হয়েছে — অনুমোদিত। PP স্যাম্পলে এই DTM সুতা রাখবেন।"',
        floorActionBn: 'এই সেলাই ও সুতার টেনশন লক করে PP ফাইল কার্ডে লিখে রাখুন।',
        status: 'Approved',
      },
    ],
  },
  {
    id: 'tp-polo-pique',
    category: 'Knit',
    buyer: 'Lacoste / Tommy / US Polo',
    styleCode: 'PL-26-PK-220',
    sampleStage: '2nd Fit Sample',
    garmentNameBn: 'পিকে পোলো শার্ট (প্লাকেট ও ফ্ল্যাট নিট কলার) টেক প্যাক',
    garmentNameEn: 'Pique Cotton Polo Shirt Tech Pack (Placket & Collar)',
    imageUrl: teePoloImg,
    baseSize: 'US L (Chest 56 cm)',
    fabricSpecBn: '১০০% কটন লাকোস্ট পিকে · ২২০ GSM · সলিড ফ্ল্যাট-নিট কলার ও কাফ',
    fabricSpecEn: '100% Cotton Pique 220 GSM · Solid Flat-Knit Collar & Rib Cuffs',
    machineAndSpiBn: 'প্লাকেট SNLS ১৪ SPI + সাইড স্লিট সিঙ্গেল-নিডেল বক্স টপস্টিচ + বারট্যাক (KE-430HS)',
    shrinkageNoteBn: 'পিকে কাপড় প্রস্থে বেশি শ্রিঙ্ক করে: Length +৩.৫%, Width +৪.০% অ্যালাউন্স রাখুন',
    allowances: [
      {
        locationEn: 'Placket Edge Topstitch (1/16")',
        locationBn: 'প্লাকেট কিনারার টপস্টিচ (১/১৬ ইঞ্চি)',
        allowanceValue: '1/16" (1.5 mm)',
        meaningBn: 'ফ্রন্ট প্লাকেটের ঠিক ধার ঘেঁষে ১.৫ মিমি (১ সুতার কম) দূরত্বে ১৬/১ ফুটে টপস্টিচ হবে।',
      },
      {
        locationEn: 'Side Slit Herringbone Tape Allowance',
        locationBn: 'নিচের সাইড ফাড়া (Slit) টুইল টেপ অ্যালাউন্স',
        allowanceValue: '1/2" (1.27 cm)',
        meaningBn: 'পোলোর নিচে দুই পাশের স্লিট মুড়ে টুইল টেপ বসাতে ১.২৭ সেমি অ্যালাউন্স ও উপরে ১.৫ সেমি বারট্যাক।',
      },
      {
        locationEn: 'Collar Fusing & Turn Seam Margin',
        locationBn: 'কলার জয়েন্ট ও শোল্ডার টেপ সিম অ্যালাউন্স',
        allowanceValue: '3/8" (1.0 cm)',
        meaningBn: 'ফ্ল্যাট নিট কলার বসানোর সময় কাঁধ থেকে সামনের প্লাকেটে ১.০ সেমি মার্জিন ঠিক রাখতে হবে।',
      },
    ],
    pomSpecs: [
      { pomEn: 'Front Placket Length x Width', pomBn: 'সামনের প্লাকেটের লম্বা × চওড়া', specCm: '17.0 × 3.2 cm', tolerance: '± 0.3 cm', cutAllowanceNoteBn: 'বক্স সেলাই শেষে প্লাকেট ৩.২ সেমি সমান থাকতে হবে' },
      { pomEn: '1/2 Chest Width', pomBn: '১/২ চেস্ট প্রস্থ', specCm: '56.0 cm', tolerance: '± 0.8 cm', cutAllowanceNoteBn: 'পিকে চওড়া শ্রিঙ্কেজ +৪% (~২.২ সেমি) কাটে যোগ' },
      { pomEn: 'Side Slit Opening Height', pomBn: 'সাইড স্লিট ফাড়ার উচ্চতা', specCm: '6.5 cm', tolerance: '± 0.3 cm', cutAllowanceNoteBn: 'বটম হেম ফোল্ড ২.৫ সেমি ছাড়া উপরে ৬.৫ সেমি খোলা' },
      { pomEn: 'Collar Height at CB', pomBn: 'পেছনের কলারের উচ্চতা', specCm: '7.5 cm', tolerance: '± 0.3 cm', cutAllowanceNoteBn: 'কলার সিমে ৩/৮" অ্যালাউন্স ও টুইল টেপ কভার' },
    ],
    buyerComments: [
      {
        areaEn: 'Front Placket Alignment',
        areaBn: 'প্লাকেটের হাই-লো ও ফিউজিং',
        commentEn: '"Top placket overhangs bottom placket by 3mm at box stitch. Must align flush & fuse clean."',
        commentBn: 'বাংলা অর্থ: "বক্সের কাছে উপরের প্লাকেট নিচের চেয়ে ৩ মিমি বেশি ঝুলে আছে। সমান রেখে পরিষ্কার ফিউজিং দিন।"',
        floorActionBn: 'আপার ও লোয়ার প্লাকেট একসাথে মার্ক করে পিন করুন ও মিডিয়াম ফিউজিং বসিয়ে বক্স সেলাই দিন।',
        status: 'Critical',
      },
      {
        areaEn: 'Side Slit & Buttonhole',
        areaBn: 'বাটনহোল ও সাইড স্লিট (HE-800C)',
        commentEn: '"Buttonhole density should be denser at 22 stitches/cm; reinforce top of side slit with bartack."',
        commentBn: 'বাংলা অর্থ: "বাটনহোল সেলাই আরও ঘন করুন এবং সাইড স্লিটের মাথায় অবশ্যই বারট্যাক দিন।"',
        floorActionBn: 'HE-800C মেশিনে ডেনসিটি বাড়ান এবং KE-430HS দিয়ে স্লিটের মাথায় ১.০ সেমি বারট্যাক দিন।',
        status: 'Adjust',
      },
    ],
  },
  {
    id: 'tp-hoodie-fleece',
    category: 'Knit',
    buyer: 'Zara / Bershka / Jack & Jones',
    styleCode: 'ZR-HD-320-FLC',
    sampleStage: 'SMS / Salesman Sample',
    garmentNameBn: 'হেভি ফ্লিস হুডি ও ক্যাঙ্গারু পকেট টেক প্যাক',
    garmentNameEn: '320 GSM Heavy Brush Fleece Hoodie Tech Pack',
    imageUrl: hoodieImg,
    baseSize: 'EU M (Relaxed Chest 59 cm)',
    fabricSpecBn: '৮০% কটন ২০% পলি ব্রাশ ফ্লিস · ৩২০ GSM · ২×২ ভারী রিব কাফ ও ওয়েস্টব্যান্ড',
    fabricSpecEn: '80/20 Cotton-Poly Brushed Fleece 320 GSM · 2x2 Rib Cuff & Bottom Band',
    machineAndSpiBn: '৪-থ্রেড ওভারলক (১২ SPI) + ফ্ল্যাটলক স্প্রেডার (বডির জয়েন্টে স্ট্রেডল স্টিচ) + পাঞ্চ আইলেট',
    shrinkageNoteBn: 'ব্রাশ ফ্লিস গার্মেন্টস এনজাইম ওয়াশ হলে Length +৪.৫%, Width +৩.০% কাটিং অ্যালাউন্স আবশ্যক',
    allowances: [
      {
        locationEn: '2-Piece Hood & Armhole Straddle Flatlock',
        locationBn: 'হুড জয়েন্ট ও আমহোলে ফ্ল্যাটলক টপস্টিচ',
        allowanceValue: '3/8" SA + 1/4" Cover',
        meaningBn: 'প্রথমে ৩/৮" ওভারলক করে পরে ফ্ল্যাটলক কভারস্টিচ (স্প্রেডার) দিয়ে সিম চ্যাপ্টা করবেন।',
      },
      {
        locationEn: 'Kangaroo Pocket Fold & Topstitch Allowance',
        locationBn: 'সামনের ক্যাঙ্গারু পকেটের মুখ ও বডি জয়েন্ট অ্যালাউন্স',
        allowanceValue: '1/2" (1.27 cm) Fold',
        meaningBn: 'পকেটের দুই হাত ঢোকানোর মুখে ১/২" (১.৩ সেমি) ভাঁজ দিয়ে ২-নিডেল কভারস্টিচ/ডাবল টপস্টিচ ও মাথায় বারট্যাক।',
      },
      {
        locationEn: 'Bottom Rib Band Attachment Allowance',
        locationBn: 'নিচের ২×২ রিব ব্যান্ড ও হাতার কাফ অ্যালাউন্স',
        allowanceValue: '3/8" (1.0 cm)',
        meaningBn: 'রিব কাটার সময় বডির চেয়ে ১৫–১৮% কম চওড়া কাটবেন ও ১.০ সেমি ওভারলকে জোড়া লাগাবেন।',
      },
    ],
    pomSpecs: [
      { pomEn: 'Body Length (HSP to Bottom of Rib)', pomBn: 'মোট লেন্থ (রিব সহ)', specCm: '72.0 cm', tolerance: '± 1.0 cm', cutAllowanceNoteBn: 'বডিতে ১ সেমি সিম ও বটম রিব উচ্চতা ৬.৫ সেমি আলাদা হিসাব' },
      { pomEn: '1/2 Chest Width', pomBn: '১/২ চেস্ট প্রস্থ', specCm: '59.0 cm', tolerance: '± 1.0 cm', cutAllowanceNoteBn: 'ড্রপ-শোল্ডার প্যাটার্নে বগলের ২.৫ সেমি নিচে মাপ' },
      { pomEn: 'Hood Height x Hood Depth', pomBn: 'হুডের উচ্চতা × গভীরতা', specCm: '36.0 × 26.5 cm', tolerance: '± 0.8 cm', cutAllowanceNoteBn: '২-লেয়ার হুড লাইনিংয়ে ১ সেমি সেলাই মার্জিন বাদ দিয়ে নেট মাপ' },
      { pomEn: 'Kangaroo Pocket Width (Top / Bottom)', pomBn: 'ক্যাঙ্গারু পকেট প্রস্থ (উপর / নিচ)', specCm: '24.0 / 35.0 cm', tolerance: '± 0.5 cm', cutAllowanceNoteBn: 'বডিতে পকেট বসানোর আগে ১.০ সেমি সাইড-ফোল্ড আয়রন জীগে ভেঙে নিন' },
    ],
    buyerComments: [
      {
        areaEn: 'Hood Point & Drawcord Safety',
        areaBn: 'হুডের মাথা ও ড্রকর্ড সেফটি',
        commentEn: '"Hood top seam looks pointy (KKK shape). Smooth out curve and tack drawcord at Center Back of hood."',
        commentBn: 'বাংলা অর্থ: "হুডের মাথা বেশি চোখা (তিনকোণা) দেখাচ্ছে — কার্ভ মসৃণ করুন এবং ড্রকর্ড পেছনের মাঝখানে ট্যাক করে দিন।"',
        floorActionBn: 'প্যাটার্নে হুডের টপ কার্ভ গোল করে দিন ও CB বরাবর বারট্যাক দিয়ে দড়ি আটকে দিন।',
        status: 'Critical',
      },
      {
        areaEn: 'Kangaroo Pocket Corners',
        areaBn: 'ক্যাঙ্গারু পকেট মুখের বারট্যাক',
        commentEn: '"Ensure pocket slant corners sit symmetrically 4cm from front seams with diagonal bartacks."',
        commentBn: 'বাংলা অর্থ: "পকেটের দুই পাশের কোণা সমান দূরত্বে রেখে কোণাকুণি মজবুত বারট্যাক দিন।"',
        floorActionBn: 'পকেট বসানোর টেমপ্লেট (Template) ব্যবহার করে KE-430HS বারট্যাক দিন।',
        status: 'Adjust',
      },
    ],
  },
  {
    id: 'tp-denim-jeans',
    category: 'Woven / Denim',
    buyer: "Levi's / Jack & Jones / Lee",
    styleCode: 'LV-511-DNM-12OZ',
    sampleStage: 'Fit + Wash Trial',
    garmentNameBn: '৫-পকেট ডেনিম জিন্স (এনজাইম ওয়াশ) টেক প্যাক',
    garmentNameEn: '5-Pocket Denim Jeans Tech Pack (Enzyme + Whisker)',
    imageUrl: denimImg,
    baseSize: 'W32 / L32 (Waist 84 cm relaxed)',
    fabricSpecBn: '৯৮% কটন ২% ইলাস্টেন ৩/১ রাইট-হ্যান্ড টুইল ডেনিম · ১২.৫ oz (প্রায় ৪২০ GSM)',
    fabricSpecEn: '98% Cotton 2% Elastane 3/1 RHT Denim · 12.5 oz/yd²',
    machineAndSpiBn: 'FOA ৩-নিডেল ফিড-অফ-দ্য-আর্ম (ইনসিম ৯ SPI) + ২-নিডেল ওয়েস্টব্যান্ড কানসাই + হেভি Juki DDL-7000AH (8-10 SPI)',
    shrinkageNoteBn: 'ডেনিম ওয়াশের পর Warp/Length -৩% থেকে -৪.৫% এবং Stretch -২% পর্যন্ত কমে — ওয়াশ বিফোর-আফটার প্যাটার্ন অবশ্যই আলাদা করুন!',
    allowances: [
      {
        locationEn: 'Inseam Felled Seam (FOA Machine)',
        locationBn: 'প্যান্টের ইনসিম জয়েন্ট (FOA ফোল্ডার)',
        allowanceValue: '5/8" (1.6 cm) Lapped',
        meaningBn: 'ফোল্ডারে মুড়ে ২ বা ৩ লাইন চেইনস্টিচ হবে — ওভারল্যাপ অনুযায়ী ১.৬ সেমি অ্যালাউন্স রেখে কাটতে হয়।',
      },
      {
        locationEn: 'Outseam 5-Thread Overlock + Pressed Open',
        locationBn: 'সাইড/আউটসিম ওভারলক ও জিপার ফ্লাই মার্জিন',
        allowanceValue: '1/2" (1.27 cm)',
        meaningBn: 'প্যান্টের আউটসিমে ১/২ ইঞ্চি (১.২৭ সেমি) ৫-থ্রেড বা বক্স সিম অ্যালাউন্স, হাঁটু পর্যন্ত স্টিচ করে নিচে প্রিন্টেড সেলভেজ লুক।',
      },
      {
        locationEn: 'Bottom Leg Hem Lockstitch Fold',
        locationBn: 'পায়ের নিচের রোপিং হেম ফোল্ড অ্যালাউন্স',
        allowanceValue: '1/2" + 1/2" Double Fold',
        meaningBn: '১.২ + ১.২ = ২.৫ সেমি ডাবল ভাঁজে চেইনস্টিচ হেম — ওয়াশের পর সুন্দর রোপিং (Roping) ইফেক্ট দেবে।',
      },
    ],
    pomSpecs: [
      { pomEn: 'Waistband Top Edge (Relaxed)', pomBn: 'কোমরের মাপ (বাটন লাগানো)', specCm: '42.0 cm (×2 = 84)', tolerance: '± 0.8 cm', cutAllowanceNoteBn: 'ওয়ান পিস কানসাই ফোল্ডার বেল্ট হাইট ৪.০ সেমি' },
      { pomEn: 'Front Rise (Incl. Waistband)', pomBn: 'ফ্রন্ট রাইজ (কোমরসহ ক্রোচ)', specCm: '26.5 cm', tolerance: '± 0.5 cm', cutAllowanceNoteBn: 'ক্রোচ জয়েন্টে ১.০ সেমি + জিপার ফ্লাই স্টপ বারট্যাক' },
      { pomEn: 'Thigh Width (2.5cm below crotch)', pomBn: 'থাই প্রস্থ (ক্রোচের ২.৫ সেমি নিচে)', specCm: '30.5 cm', tolerance: '± 0.6 cm', cutAllowanceNoteBn: 'ইলাস্টেন ডেনিম ওয়াশ শ্রিঙ্কেজ অনুযায়ী ২.৫% বেশি কাটবেন' },
      { pomEn: 'Inseam Length (After Wash)', pomBn: 'ইনসিম লম্বা (ওয়াশের পর)', specCm: '81.0 cm', tolerance: '± 1.0 cm', cutAllowanceNoteBn: 'ওয়াশের আগে ইনসিম ~৮৪ সেমি ও হেম ২.৫ সেমি নিয়ে কাটবেন' },
    ],
    buyerComments: [
      {
        areaEn: 'Leg Twist / Torque',
        areaBn: 'পায়ের সাইড সিম ঘুরে যাওয়া (Leg Twist)',
        commentEn: '"After wash, left leg outseam twists 2cm toward front. Adjust grainline or pre-skew pattern."',
        commentBn: 'বাংলা অর্থ: "ওয়াশের পর বাম পায়ের সাইড সিম সামনের দিকে ২ সেমি ঘুরে যাচ্ছে — গ্রেইনলাইন বা টর্ক অ্যাডজাস্ট করুন।"',
        floorActionBn: 'ফ্যাব্রিক সোয়াচ টর্ক% মেপে (Right-hand twill) প্যাটার্ন গ্রেইনলাইনে ১.৫° স্কিউ/রোটেশন দিন।',
        status: 'Critical',
      },
      {
        areaEn: 'Belt Loop & Rivet Spec',
        areaBn: 'বেল্ট লুপ ও কপার রিভেট',
        commentEn: '"Add extra bartack density on 5 belt loops; use #18 needle with Tex 80 core-spun thread."',
        commentBn: 'বাংলা অর্থ: "৫টি বেল্ট লুপে বারট্যাক শক্ত করুন; #১৮ নিডেল ও মোটা Tex-80 কোর-স্পান সুতা ব্যবহার করুন।"',
        floorActionBn: 'KE-430HS বারট্যাক মেশিনে SERV 7 #18 নিডেল ও Tex-80 গোল্ডেন-অরেঞ্জ সুতা সেট করুন।',
        status: 'Adjust',
      },
    ],
  },
  {
    id: 'tp-formal-shirt',
    category: 'Woven / Denim',
    buyer: 'Marks & Spencer (M&S) / Zara / Next',
    styleCode: 'MS-SHT-POP-120',
    sampleStage: '1st Fit / Collar Construction',
    garmentNameBn: 'ওভেন ফরমাল ড্রেস শার্ট (পপলিন) টেক প্যাক',
    garmentNameEn: 'Woven Formal Dress Shirt Tech Pack (120 GSM Poplin)',
    imageUrl: shirtImg,
    baseSize: 'Neck 15.5" / 39–40 cm',
    fabricSpecBn: '১০০% কটন ২-প্লাই ১০০×১০০ পপলিন · ১২০ GSM · হার্ড ওয়াশেবল কলার ইন্টারলাইনিং',
    fabricSpecEn: '100% Cotton Poplin 120 GSM · Fusible Collar & Cuff Interlining',
    machineAndSpiBn: 'হাই-স্পিড SNLS (Juki DDL-9000CF, ১৬–১৮ SPI) + ২-নিডেল ফিড-অফ-দ্য-আর্ম সাইড সিম',
    shrinkageNoteBn: 'ওভেন পপলিন শ্রিঙ্কেজ কম (Length +১.৫%, Width +১.০%), তবে কলারে ফিউজিং শ্রিঙ্কেজ ১% চেক করা আবশ্যক',
    allowances: [
      {
        locationEn: 'Collar Points & Collar Band Turn Seam',
        locationBn: 'কলার পয়েন্ট ও ব্যান্ড ঘোরানোর সিম মার্জিন',
        allowanceValue: '1/4" (0.6 cm)',
        meaningBn: 'ফরমাল কলারের কোণা চোখা ও সমান রাখতে ঠিক ০.৬ সেমি মার্জিনে সেলাই দিয়ে ডাই কেটে উল্টাতে হবে।',
      },
      {
        locationEn: 'French / Side Fell Seam Allowance',
        locationBn: 'সাইড ও স্লিভ ডাবল-ল্যাপ ফেল্ট সিম মার্জিন',
        allowanceValue: '3/8" (1.0 cm) / 1/4"',
        meaningBn: 'দুই পাশে বা ভেতরে কাঁচা সুতা যাতে দেখা না যায় সেজন্য ফোল্ডারে ভাঁজ দিয়ে ২-নিডেল চেইনস্টিচ/সিঙ্গেল সিম।',
      },
      {
        locationEn: 'Curved Shirt Bottom Hem (Baby Roll)',
        locationBn: 'শার্টের নিচের গোল বেবি-রোল হেম অ্যালাউন্স',
        allowanceValue: '1/4" Double Roll',
        meaningBn: 'রাউন্ড শার্ট হেম মুড়ে সেলাই করতে ০.৬ + ০.৬ = ১.২ সেমি (সব মিলিয়ে ১/২ ইঞ্চি) অ্যালাউন্স কাটতে হয়।',
      },
    ],
    pomSpecs: [
      { pomEn: 'Collar Neck Circumference (Button to Hole)', pomBn: 'কলার ব্যান্ড মাপ (বাটন থেকে হোল)', specCm: '40.0 cm (15.75")', tolerance: '± 0.3 cm', cutAllowanceNoteBn: 'ফিউজিং করার পর কলার ব্যান্ড ঠিক ৪ মিলি টলারেন্সের ভেতরে রাখুন' },
      { pomEn: 'Collar Point Length / Stand Height', pomBn: 'কলারের কোণা × স্ট্যান্ড উচ্চতা', specCm: '6.5 / 3.4 cm', tolerance: '± 0.2 cm', cutAllowanceNoteBn: 'বাম ও ডান কলার পয়েন্ট হুবহু সমান ৬.৫ সেমি হতে হবে' },
      { pomEn: '1/2 Chest & Waist Taper', pomBn: '১/২ চেস্ট ও কোমর শেপ', specCm: '54.0 / 50.0 cm', tolerance: '± 0.6 cm', cutAllowanceNoteBn: 'ব্যাক ডার্ট বা প্রিন্সেস প্যানেল থাকলে সমান ২ পাশে ভাগ করে ধরুন' },
      { pomEn: 'Cuff Height x Cuff Opening', pomBn: 'হাতার কাফ উচ্চতা × ঘের', specCm: '6.5 × 23.0 cm', tolerance: '± 0.3 cm', cutAllowanceNoteBn: 'স্লিভ প্লাকেটে গন/গাউন্টলেট পিস দিয়ে পরিষ্কার বক্স করুন' },
    ],
    buyerComments: [
      {
        areaEn: 'Collar Symmetry & SPI',
        areaBn: 'কলার পয়েন্ট অসমান ও SPI কমেন্ট',
        commentEn: '"Left collar point is 3mm shorter than right. Increase collar topstitch to 18 SPI and trim bulk inside points."',
        commentBn: 'বাংলা অর্থ: "বাম কলারের কোণা ডানের চেয়ে ৩ মিমি ছোট। কলার টপস্টিচে ১৮ SPI সেট করুন ও কোণার বাড়তি কাপড় ছাঁটুন।"',
        floorActionBn: 'কলার টেমপ্লেট বসিয়ে দুই পাশ সমান মার্ক করুন, স্টিচ ডায়াল ১.৪ মিমি (১৮ SPI) দিন ও নচ কেটে উল্টান।',
        status: 'Critical',
      },
      {
        areaEn: 'Front Placket & Armhole Puckering',
        areaBn: 'আর্মহোল ও প্লাকেট কুঁচকে যাওয়া (Puckering)',
        commentEn: '"Slight puckering on front placket; lower thread tension and use fine #10/#11 DB×1 ball/sharp needle."',
        commentBn: 'বাংলা অর্থ: "সামনের প্লাকেটে হালকা কুঁচকেছে; ববিন ও আপার টেনশন কমান এবং চিকন #১০/#১১ নিডেল লাগান।"',
        floorActionBn: 'ববিন টেনশন ১৮ গ্রামে নামিয়ে #10 Organ নিডেল ও পাতলা ফিড ডগ (০.৭ মিমি) সেট করুন।',
        status: 'Adjust',
      },
    ],
  },
  {
    id: 'tp-jogger-track',
    category: 'Knit',
    buyer: 'Nike / Decathlon / Puma',
    styleCode: 'NK-JOG-TERRY-260',
    sampleStage: 'Fit + Stretch Recovery',
    garmentNameBn: 'নিট জগার / ট্র্যাকপ্যান্ট (ইলাস্টিক ও গাসেট) টেক প্যাক',
    garmentNameEn: 'French Terry Knit Joggers Tech Pack',
    imageUrl: joggersImg,
    baseSize: 'M (Waist Relaxed 39 cm)',
    fabricSpecBn: '৭০% কটন ৩০% পলিয়েস্টার ফ্রেঞ্চ টেরি · ২৬০ GSM · রিব কাফ ও ড্রস্ট্রিং',
    fabricSpecEn: '70/30 Cotton-Poly French Terry 260 GSM · Elasticated Multi-Stitch Waist',
    machineAndSpiBn: '৪-নিডেল কানসাই ওয়েস্টব্যান্ড + ৪-থ্রেড ওভারলক + ২-নিডেল পকেট টপস্টিচ',
    shrinkageNoteBn: 'পলি-ব্লেন্ড টেরিতে Length +২.৫%, Width +২.০% অ্যালাউন্স যথেষ্ট',
    allowances: [
      {
        locationEn: '4.0 cm Waistband Encased Elastic Allowance',
        locationBn: 'কোমরের ৪ সেমি ইলাস্টিক ফোল্ড ও কানসাই সেলাই অ্যালাউন্স',
        allowanceValue: '4.5 cm + 1.0 cm Turn',
        meaningBn: '৪ সেমি চওড়া ইলাস্টিক ঢুকিয়ে কানসাই মেশিনে ৩ বা ৪ লাইন চালানোর জন্য কোমরে ৫.৫ সেমি অ্যালাউন্স রেখে কাটতে হয়।',
      },
      {
        locationEn: 'Inseam Gusset & Side Pocket Seam',
        locationBn: 'ক্রোচ গাসেট ও সাইড জিপার পকেট অ্যালাউন্স',
        allowanceValue: '3/8" (1.0 cm)',
        meaningBn: 'পকেট ব্যাগে সিঙ্গেল নিডেল ও ওভারলকে ১.০ সেমি মার্জিন — হাত ঢোকালে সেলাই যাতে ফেটে না যায়।',
      },
    ],
    pomSpecs: [
      { pomEn: 'Waist Relaxed / Waist Extended', pomBn: 'কোমর রিলাক্সড / টানা অবস্থায়', specCm: '39.0 / 51.0 cm', tolerance: '± 0.8 cm', cutAllowanceNoteBn: 'ইলাস্টিক কাটার দৈর্ঘ্য রিলাক্সড মাপ ও স্ট্রেচ রিকভারি চেক করে নিন' },
      { pomEn: '1/2 Hip (20cm below top of waist)', pomBn: '১/২ হিপ মাপ', specCm: '52.5 cm', tolerance: '± 0.8 cm', cutAllowanceNoteBn: 'কানসাই ও সাইড পকেটের সাথে হিপ কার্ভ মিল রাখুন' },
      { pomEn: 'Outseam Length (Incl. Waist & Cuff)', pomBn: 'পুরো আউটসিম লম্বা (কোমর-কাফসহ)', specCm: '101.0 cm', tolerance: '± 1.0 cm', cutAllowanceNoteBn: 'নিচের কাফ রিব ৬.০ সেমি বাদ দিয়ে বডি কাটবেন' },
    ],
    buyerComments: [
      {
        areaEn: 'Elastic Twisting & Recovery',
        areaBn: 'কোমরের ইলাস্টিক উল্টে যাওয়া ও রিকভারি',
        commentEn: '"Waistband elastic rolls inside channel. Stitch through elastic evenly using 4-needle Kansai and bartack drawcord exit."',
        commentBn: 'বাংলা অর্থ: "কোমরের ইলাস্টিক ভেতরে পাক খেয়ে উল্টে যাচ্ছে। কানসাই মেশিন দিয়ে ইলাস্টিকের ওপর সমান ৪ লাইন সেলাই ও আইলেটে বারট্যাক দিন।"',
        floorActionBn: 'কানসাই DFB-1404P-তে রিয়ার পুলার স্পিড মিলিয়ে নিন এবং ফ্রন্ট ড্রস্ট্রিংয়ের পেছনে ফিউজিং সাপোর্ট দিন।',
        status: 'Critical',
      },
    ],
  },
  {
    id: 'tp-kids-romper',
    category: 'Kids',
    buyer: "Carter's / Mothercare / Next Kids",
    styleCode: 'CT-BABY-200-SNAP',
    sampleStage: 'Safety + PP Sample',
    garmentNameBn: 'বেবি রমপার / কিডস বডিস্যুট (স্ন্যাপ বাটন ও সেফটি) টেক প্যাক',
    garmentNameEn: 'Kids Baby Romper Tech Pack (Interlock + Snap Safety)',
    imageUrl: babyRomperImg,
    baseSize: '12–18 Months (Height 80–86 cm)',
    fabricSpecBn: '১০০% অর্গানিক কটন ইন্টারলক · ২০০ GSM · নিকেল-ফ্রি বেবি স্ন্যাপ (YKK)',
    fabricSpecEn: '100% Organic Cotton Interlock 200 GSM · Nickel-Free YKK Prong Snaps',
    machineAndSpiBn: 'ডাবল বায়াস ফোল্ডার ফ্ল্যাটলক (লেগ বাইন্ডিং ১২ SPI) + অটো স্ন্যাপ পাঞ্চ মেশিন (পুল-টেস্ট ৯০N)',
    shrinkageNoteBn: 'কিডস ইন্টারলক শ্রিঙ্কেজ: Length +৩.৫%, Width +২.৫% (হাত-পা মোজা বা স্ন্যাপ জোন কুঁচকানো যাবে না)',
    allowances: [
      {
        locationEn: 'Envelope Lap Shoulder & Leg Opening Binding',
        locationBn: 'ল্যাপ শোল্ডার ও লেগ-হোল বায়াস বাইন্ডিং অ্যালাউন্স',
        allowanceValue: '0.0 cm Cut (Folder Wrap)',
        meaningBn: 'বায়াস বাইন্ডার ফোল্ডারে (A10/৩২×১০) কাপড় ঢোকার সময় সাধারণত আলাদা সেলাই অ্যালাউন্স লাগে না — ফোল্ডার নিজেই কিনারা মুড়ে নেয়!',
      },
      {
        locationEn: 'Crotch Snap Placket Interlining & Turn',
        locationBn: 'নিচের স্ন্যাপ প্লাকেট ও ডাবল লেয়ার অ্যালাউন্স',
        allowanceValue: '1/2" (1.27 cm) × 2',
        meaningBn: 'স্ন্যাপ বাটন বসানোর জায়গায় অবশ্যই ২-লেয়ার ইন্টারলক বা কটন টুইল সাপোর্ট (Reinforcement) থাকতে হবে যাতে বাটন ছিঁড়ে না যায়।',
      },
    ],
    pomSpecs: [
      { pomEn: 'Total Length (HSP to Closed Crotch)', pomBn: 'মোট লেন্থ (HSP থেকে ক্রোচ স্ন্যাপ)', specCm: '46.5 cm', tolerance: '± 0.6 cm', cutAllowanceNoteBn: 'স্ন্যাপ লাগানো অবস্থায় সেন্টার থেকে মাপবেন' },
      { pomEn: '1/2 Chest Width', pomBn: '১/২ চেস্ট', specCm: '26.5 cm', tolerance: '± 0.5 cm', cutAllowanceNoteBn: 'অর্গানিক ইন্টারলকে ৩/৮" ওভারলক মার্জিন' },
      { pomEn: 'Envelope Shoulder Overlap', pomBn: 'ল্যাপ শোল্ডার ওভারল্যাপ', specCm: '3.0 cm', tolerance: '± 0.3 cm', cutAllowanceNoteBn: 'বাচ্চার মাথা সহজে ঢোকানোর জন্য ঠিক ৩.০ সেমি ওভারল্যাপ ও মাথায় ট্যাক' },
    ],
    buyerComments: [
      {
        areaEn: 'Child Safety Pull-Test (90 Newton)',
        areaBn: 'স্ন্যাপ বাটন সেফটি পুল-টেস্ট (অত্যন্ত জরুরি)',
        commentEn: '"Crotch snap failed 90N pull test on single fabric layer. Add fusible knit interfacing inside binding before punching YKK snaps."',
        commentBn: 'বাংলা অর্থ: "এক লেয়ার কাপড়ে স্ন্যাপ ৯০ নিউটন টান পরীক্ষায় ছিঁড়ে গেছে। বাটন পাঞ্চ করার আগে ভেতরে পাতলা নিট ফিউজিং/সাপোর্ট দিন।"',
        floorActionBn: 'প্লাকেট বাইন্ডিংয়ের ভেতরে সাপোর্ট ফিউজিং বসিয়ে পুনরায় স্ন্যাপ মেশিনের প্রেশার ডাই চেক করুন এবং পুল টেস্ট লগে পাস করান।',
        status: 'Critical',
      },
      {
        areaEn: 'Backside Rough Threads',
        areaBn: 'ভেতরের খসখসে সেলাই ও সুতা',
        commentEn: '"Use soft woolly nylon looper thread on leg binding so seam does not irritate baby skin."',
        commentBn: 'বাংলা অর্থ: "বাচ্চার চামড়ায় যেন না লাগে সেজন্য পায়ের বাইন্ডিং লুপারে নরম উলি-নাইলন সুতা ব্যবহার করুন।"',
        floorActionBn: 'ফ্ল্যাটলকের বটম লুপারে 150D/1 সফট উলি নাইলন সুতা লাগান।',
        status: 'Adjust',
      },
    ],
  },
  {
    id: 'tp-puffer-jacket',
    category: 'Outerwear / Formal',
    buyer: 'Uniqlo / The North Face / Zara Outerwear',
    styleCode: 'OUT-PUF-26-WIN',
    sampleStage: 'Proto / Insulation & Downproof Fit',
    garmentNameBn: 'উইন্টার পাফার জ্যাকেট ও কুইল্টিং টেক প্যাক',
    garmentNameEn: 'Winter Puffer Jacket & Quilting Tech Pack',
    imageUrl: pufferImg,
    baseSize: 'EU L (Outer Chest 61 cm)',
    fabricSpecBn: 'শেল: ১০০% নাইলন ডাউন-প্রুফ ৩৮০T তাফেতা · প্যাডিং: ২০০ GSM ফক্স-ডাউন পলিফিল · লাইনিং: ২১০T পলি',
    fabricSpecEn: 'Shell: 380T Ripstop Nylon · Padding: 200 GSM Polyfill · Lining: 210T Tafetta',
    machineAndSpiBn: 'ওয়াকিং ফুট (Juki DU-1181N) + টেফলন (T35) বা রোলার ফুট SNLS (১০–১২ SPI)',
    shrinkageNoteBn: 'নাইলনে ওয়াশ শ্রিঙ্কেজ ~০.৫% হলেও কুইল্টিংয়ের কারণে "Quilting Take-Up Allowance" (+৬% থেকে +১০%) প্যাটার্নে বাড়তি কাটতে হয়!',
    allowances: [
      {
        locationEn: 'Quilting Take-Up Allowance (Puffy Baffles)',
        locationBn: 'কুইল্টিং বা ফোলা বাফেলের কারণে বাড়তি কাটিং অ্যালাউন্স',
        allowanceValue: '+1.5 cm per Panel',
        meaningBn: 'প্যাডিং ভরে আড়াআড়ি কুইল্টিং সেলাই দিলে কাপড় সংকুচিত হয়ে ছোট হয়ে যায় — তাই ব্লক কাটার আগে অবশ্যই +৭% বাড়তি রেখে পরে নেট ব্লক ট্রিম করবেন!',
      },
      {
        locationEn: 'Center Front Zipper & Storm Flap SA',
        locationBn: 'সামনের জিপার ও উইন্ড ফ্ল্যাপ সিম অ্যালাউন্স',
        allowanceValue: '1/2" (1.27 cm)',
        meaningBn: 'নাইলনের ভেতর জিপার টিথ যেন ফ্লাড না খায় সেজন্য ১.২৭ সেমি অ্যালাউন্স ও জিপার গার্ড দিয়ে সেলাই।',
      },
    ],
    pomSpecs: [
      { pomEn: 'Body Length (HSP to Hem)', pomBn: 'জ্যাকেট লেন্থ', specCm: '73.0 cm', tolerance: '± 1.0 cm', cutAllowanceNoteBn: 'প্যাডিং ফুললে দৈর্ঘ্য ২ সেমি কমে — কুইল্ট ব্লক করে তবেই ফাইনাল প্যাটার্ন কাটুন' },
      { pomEn: '1/2 Chest Width (Outside Loft)', pomBn: '১/২ চেস্ট (বাইরের ফোলা অবস্থায়)', specCm: '61.0 cm', tolerance: '± 1.0 cm', cutAllowanceNoteBn: 'লাইনিংয়ে ভেতরের চেস্ট বাইরের শেলের চেয়ে ১.৫ সেমি ছোট কাটবেন যাতে ঝুলে না পড়ে' },
      { pomEn: 'Baffle Channel Height (Quilt Pitch)', pomBn: 'কুইল্টিং বাফেল চ্যানেলের চওড়া', specCm: '12.0 cm', tolerance: '± 0.3 cm', cutAllowanceNoteBn: 'ফ্রন্ট, ব্যাক ও হাতার কুইল্টিং লাইন সাইড সিমে হুবহু ম্যাচ করতে হবে!' },
    ],
    buyerComments: [
      {
        areaEn: 'Horizontal Quilt Matching',
        areaBn: 'সাইড সিমে কুইল্টিং লাইন ম্যাচিং',
        commentEn: '"Horizontal quilt lines mismatch by 1.2cm at right side seam. Pin-match baffle lines across front, back & sleeves."',
        commentBn: 'বাংলা অর্থ: "ডান সাইড সিমে আড়াআড়ি কুইল্টিং লাইন ১.২ সেমি উঁচু-নিচু হয়েছে। সামনের, পেছনের ও হাতার লাইন হুবহু মিলান।"',
        floorActionBn: 'ওয়াকিং ফুট মেশিনে নচ মার্ক মিলিয়ে এবং টেফলন ফুটে প্যানেল জয়েন্ট দিন।',
        status: 'Critical',
      },
      {
        areaEn: 'Fiber Leakage & Needle Choice',
        areaBn: 'নাইলন ছিদ্র ও ফাইবার বের হওয়া',
        commentEn: '"Padding fibers leaking through quilt needle holes; switch to #11/#14 Round Ball Point (SES/RG) needle and lower SPI to 10."',
        commentBn: 'বাংলা অর্থ: "সেলাইয়ের ছিদ্র দিয়ে তুলো/ফাইবার বের হচ্ছে; #১১/#১৪ রাউন্ড-পয়েন্ট নিডেল ব্যবহার করুন ও SPI ১০ রাখুন।"',
        floorActionBn: 'নাইলন শেল না কাটার জন্য DB×1 #11 SES বা #12 Organ চিকন বল-পয়েন্ট নিডেল ও পাতলা কোর সুতা লাগান।',
        status: 'Adjust',
      },
    ],
  },
  {
    id: 'tp-blazer-suit',
    category: 'Outerwear / Formal',
    buyer: 'Massimo Dutti / Mango / Hugo Boss',
    styleCode: 'BLZ-26-LINED-40',
    sampleStage: 'Tailoring Fit Sample',
    garmentNameBn: 'ফরমাল ব্লেজার / টেইলর্ড কোট (লাইনিং ও শোল্ডার প্যাড) টেক প্যাক',
    garmentNameEn: 'Tailored Formal Blazer Tech Pack (Full Lining & Lapel)',
    imageUrl: blazerImg,
    baseSize: 'EU 50 / US 40R',
    fabricSpecBn: 'শেল: ৬৫% পলি ৩৩% ভিসকস ২% ইলাস্টেন সুটিং · ২৯০ GSM · পূর্ণ অ্যাসিটেট লাইনিং ও শোল্ডার প্যাড',
    fabricSpecEn: 'Suiting Twill 290 GSM · Full Acetate Lining + Fused Front Canvas + Shoulder Pads',
    machineAndSpiBn: 'SNLS (Juki DDL-9000CF ১২–১৪ SPI) + ফ্যান্সি AMF পিক-স্টিচ + ব্লাইন্ড-স্টিচ হেম + আইলেট বাটনহোল',
    shrinkageNoteBn: 'সুটিং কাপড়ে অবশ্যই স্টিম রিল্যাক্স/ফিউজিং টেস্ট করতে হবে (Fusing Shrinkage -১.৫%)',
    allowances: [
      {
        locationEn: 'Center Back & Side Seam Let-Out Allowance',
        locationBn: 'পেছনের সেন্টার ব্যাক ও সাইড সিমে বাড়তি লেট-আউট মার্জিন',
        allowanceValue: '5/8" – 3/4" (1.5–2.0 cm)',
        meaningBn: 'স্যুট/ব্লেজারের ভেতরে বায়ার প্রয়োজনে ঢিলা করার সুযোগ রাখতে ১.৫ থেকে ২.০ সেমি ওপেন সিম অ্যালাউন্স রেখে আন্ডারপ্রেস করতে হয়।',
      },
      {
        locationEn: 'Lining Ease Pleat at CB & Bottom Hem',
        locationBn: 'ভেতরের লাইনিংয়ের ফ্রি মুভমেন্ট ইজ (Ease Allowance)',
        allowanceValue: '+1.5 cm Vertical / +1.0 cm Width',
        meaningBn: 'ব্লেজার পরলে পেছনের লাইনিং যাতে টান না খায় সেজন্য CB বরাবর ১.৫ সেমি প্লীট/ইজ রাখতে হয়।',
      },
    ],
    pomSpecs: [
      { pomEn: 'Back Length (CB Neck Seam to Hem)', pomBn: 'ব্যাক লেন্থ (সেন্টার ব্যাক থেকে)', specCm: '74.0 cm', tolerance: '± 0.6 cm', cutAllowanceNoteBn: 'বটম হেম ফোল্ড ৪.০ সেমি ও ব্লাইন্ড-স্টিচ ফিনিশ' },
      { pomEn: 'Across Back / Sleeve Crown Ease', pomBn: 'পেছনের প্রস্থ ও হাতার ক্যাপ ইজ', specCm: '43.5 cm', tolerance: '± 0.4 cm', cutAllowanceNoteBn: 'হাতার ক্যাপে শোল্ডার প্যাডসহ সমান ইজ-ইন (Ease-in) রাখুন' },
      { pomEn: 'Lapel Width at Notch / Break Point', pomBn: 'ল্যাপেল প্রস্থ (নচ পয়েন্টে)', specCm: '7.5 cm', tolerance: '± 0.2 cm', cutAllowanceNoteBn: 'বাম ও ডান ল্যাপেল এবং পকেট ফ্ল্যাপ ১০০% সমান্তরাল রাখুন' },
    ],
    buyerComments: [
      {
        areaEn: 'Sleeve Pitch & Shoulder Dimple',
        areaBn: 'হাতার ক্রিজ ও কাঁধে গর্ত (Sleeve Pitch)',
        commentEn: '"Diagonal wrinkles visible at upper back sleeve head. Rotate sleeve pitch backward by 1.0 cm and add sleeve-head wadding."',
        commentBn: 'বাংলা অর্থ: "হাতার পেছনের উপরিভাগে কোনাকুনি ভাঁজ পড়ছে। হাতার পিচ নচ ১.০ সেমি পেছনে ঘোরান এবং স্লিভ-হেড ওয়াডিং বসান।"',
        floorActionBn: 'বাম-ডান হাতার আর্মে নচ মার্ক ১ সেমি শিফট করে ফের বসালে ডায়াগোনাল রিঙ্কেল সাথে সাথে চলে যাবে।',
        status: 'Critical',
      },
    ],
  },
  {
    id: 'tp-uniqlo-sports',
    category: 'Knit',
    buyer: 'Uniqlo / Asics (Japan)',
    styleCode: 'JPN-ACT-DRY-155',
    sampleStage: 'Gold Seal PP Sample',
    garmentNameBn: 'জাপানি ড্রাই-ফিট স্পোর্টস টি-শার্ট (৪-নিডেল ফ্ল্যাটলক) টেক প্যাক',
    garmentNameEn: 'Japanese Dry-Fit Sports Activewear Tech Pack',
    imageUrl: sportsImg,
    baseSize: 'JP M (Chest 50 cm)',
    fabricSpecBn: '১০০% মাইক্রো-পলিয়েস্টার ড্রাই-এক্স মেশ · ১৫৫ GSM + বগলে পিন-হোল মেশ ১২৫ GSM',
    fabricSpecEn: '100% Moisture-Wicking Polyester Micro-Mesh 155 GSM · Side Vent Panels 125 GSM',
    machineAndSpiBn: '৪-নিডেল ৬-থ্রেড ফ্ল্যাটসিমার (ISO 607, ১৪ SPI) + চিকন উলি লুপার সুতা (#9 SES নিডেল)',
    shrinkageNoteBn: 'পলিয়েস্টারে শ্রিঙ্কেজ খুব কম (+০.৫% থেকে +১%), তবে হিট-প্রেস লোগো স্ট্রেচ-রিবাউন্ড পরীক্ষা বাধ্যতামূলক',
    allowances: [
      {
        locationEn: '4-Needle Flat-Seam Overlap (ISO 607)',
        locationBn: 'র‍্যাগলান হাতায় ৪-নিডেল ফ্ল্যাট-সিম অ্যালাউন্স',
        allowanceValue: '1/4" (0.6 cm exact)',
        meaningBn: 'ফ্ল্যাট-সিমারে কাপড়ের বাড়তি অংশ সামনে নাইফে কেটে ৬ মিমি ফ্ল্যাট জয়েন্ট বসে — তাই ওভারলকের মতো বাড়তি ১ সেমি মার্জিন লাগে না।',
      },
      {
        locationEn: 'Thread End Clean-up Rule (Japan QC)',
        locationBn: 'জাপানি QC সুতা কাটার সর্বোচ্চ লেজ',
        allowanceValue: '≤ 3.0 mm max',
        meaningBn: 'জাপানের ইউনিক্লো বা অ্যাসিকস বায়ারে সেলাইয়ের কোনো প্রান্তে ৩ মিমির বেশি সুতা ঝুলে থাকলে সাথে সাথে স্যাম্পল রিজেক্ট করে।',
      },
    ],
    pomSpecs: [
      { pomEn: 'Body Length (CB to Bottom Hem)', pomBn: 'ব্যাক বডি দৈর্ঘ্য', specCm: '69.0 cm', tolerance: '± 0.4 cm', cutAllowanceNoteBn: 'হিট সেট পলিয়েস্টার হওয়ায় ০.৫ সেমি শ্রিঙ্কেজ + ২.০ সেমি হেম রাখুন' },
      { pomEn: '1/2 Chest Width (Strict JP Tolerance)', pomBn: '১/২ চেস্ট (সূক্ষ্ম জাপানি টলারেন্স)', specCm: '50.0 cm', tolerance: '± 0.3 cm', cutAllowanceNoteBn: 'ফ্ল্যাটসিমার মেশিনে ০.৬ সেমি প্রতি জয়েন্টে সমান কাট রাখুন' },
      { pomEn: 'Raglan Sleeve Length (CB Neck)', pomBn: 'র‍্যাগলান হাতার দৈর্ঘ্য', specCm: '43.5 cm', tolerance: '± 0.4 cm', cutAllowanceNoteBn: 'নেক ও হাতার ফ্ল্যাটলক জয়েন্টে কোনো গাঁট থাকা চলবে না' },
    ],
    buyerComments: [
      {
        areaEn: 'Underarm Seam Chafing / Loose Loop',
        areaBn: 'বগলের নিচে উলি সুতার মসৃণতা',
        commentEn: '"Flatlock underside must use soft texturized woolly nylon so skin never gets chafed during running."',
        commentBn: 'বাংলা অর্থ: "ফ্ল্যাটলকের ভেতরের দিক অবশ্যই নরম উলি সুতা দিয়ে করতে হবে যাতে দৌড়ানোর সময় চামড়ায় না ঘষে।"',
        floorActionBn: '৪-নিডেল মেশিনের নিচের লুপার ও কভার সুতায় নাইলন উলি থ্রেড লাগিয়ে টেনশন ০.৮-এ রিল্যাক্স রাখুন।',
        status: 'Adjust',
      },
    ],
  },
  {
    id: 'tp-ms-sweater',
    category: 'Knit',
    buyer: 'Marks & Spencer / Next (UK)',
    styleCode: 'UK-KNT-12GG-MERINO',
    sampleStage: 'Weight & Linking Fit',
    garmentNameBn: '১২-গেজ ফাইন সোয়েটার / পুলওভার (লিংকিং ও ব্লকিং) টেক প্যাক',
    garmentNameEn: '12GG Fine-Gauge Knitwear Sweater Tech Pack',
    imageUrl: sweaterImg,
    baseSize: 'UK M (340g Piece Weight)',
    fabricSpecBn: '২/৩০s কটন-মেরিনো উল ব্লেন্ড · ১২ গেজ ফ্ল্যাট নিট · প্রতি পিস ওজন ৩৪০ গ্রাম (±৫%)',
    fabricSpecEn: '2/30s 80/20 Cotton-Merino Wool 12GG Flat Knit · Piece Weight 340g ± 5%',
    machineAndSpiBn: 'জ্যাকার্ড/ফ্ল্যাট-বেড নিটিং (12GG) + ১২-পয়েন্ট ডায়াল লিংকিং + ওয়্যার-ফ্রেম স্টিম টেবিল ব্লকিং',
    shrinkageNoteBn: 'নিটিং প্যানেল ওয়াশের পর স্টিম ফ্রেমে ২.৫% স্ট্যাবিলাইজড ব্লকিং না করলে বডি ছোট বা বড় হয়ে যায়',
    allowances: [
      {
        locationEn: 'Full-Fashion Linking Margin (Courses)',
        locationBn: 'লিংকিং জয়েন্ট মার্জিন (সেলাই নয়, ফোঁড়)',
        allowanceValue: '2–3 Courses (3 mm)',
        meaningBn: 'সোয়েটারে ওভেনের মতো ১ সেমি সিম থাকে না — প্রতিটি ফোঁড় (Loop) ধরে ১২-পয়েন্ট লিংকিংয়ে জয়েন্ট হয় বলে ভেতরে মাত্র ৩ মিমি লুপ থাকে।',
      },
      {
        locationEn: 'Piece Weight & Yarn Tension',
        locationBn: 'প্রতি পিস ওজনের অনুমোদিত ছাড়',
        allowanceValue: '340 g (± 5%)',
        meaningBn: 'ওজন ৩২৩ গ্রামের নিচে নামলে কাপড় পাতলা দেখাবে এবং ৩৫৭ গ্রামের বেশি হলে সুতা নষ্ট হয়ে কস্টিং লস হবে।',
      },
    ],
    pomSpecs: [
      { pomEn: 'Body Length (HSP to Bottom Rib)', pomBn: 'বডি দৈর্ঘ্য (হাই শোল্ডার থেকে রিব)', specCm: '68.0 cm', tolerance: '± 0.8 cm', cutAllowanceNoteBn: 'স্টিম ব্লকিং বোর্ডে +১.৫ সেমি টেনে সেট করলে রিল্যাক্সে ৬৮ সেমি থাকবে' },
      { pomEn: '1/2 Chest Relaxed Width', pomBn: '১/২ চেস্ট প্রস্থ', specCm: '53.0 cm', tolerance: '± 0.8 cm', cutAllowanceNoteBn: 'আমহোল লিংকিংয়ের পর চেস্ট স্টিম প্রেস দিয়ে মাপুন' },
      { pomEn: 'Neck Rib 1x1 Recovery Stretch', pomBn: 'গলার রিব ও ন্যূনতম স্ট্রেচ', specCm: '19.5 cm (Min 29 cm)', tolerance: '± 0.5 cm', cutAllowanceNoteBn: 'রিবের শীর্ষে ৩ সারি লাইক্রা দিয়ে মাথা ঢোকার স্ট্রেচ চেক করুন' },
    ],
    buyerComments: [
      {
        areaEn: 'Armhole Drop Stitch & Rib Twist',
        areaBn: 'বগলে ফোঁড় ছোটা ও রিব বেঁকে যাওয়া',
        commentEn: '"Found 1 dropped stitch at left armhole linking point. Also add 1 end fine Lycra inside neck rib to stop gaping."',
        commentBn: 'বাংলা অর্থ: "বাম বগলের লিংকিং জয়েন্টে ১টি ফোঁড় ছুটে গেছে। আর গলা ছড়িয়ে যাওয়া আটকাতে রিবের মধ্যে ১ টান লাইক্রা দিন।"',
        floorActionBn: 'মেন্ডিং হুক দিয়ে ফোঁড় তুলে লক করুন এবং নেক রিব বুননের ফিডারে ১ টান চিকন লাইক্রা যোগ করুন।',
        status: 'Critical',
      },
    ],
  },
  {
    id: 'tp-de-workwear',
    category: 'Woven / Denim',
    buyer: 'C&A / Lidl / Engelbert (Germany)',
    styleCode: 'DE-WRK-TC-240',
    sampleStage: 'Utility Heavy-Duty PP',
    garmentNameBn: 'জার্মান ওয়ার্কওয়্যার টিউনিক/জ্যাকেট (৩-নিডেল ও লুকানো স্ন্যাপ) টেক প্যাক',
    garmentNameEn: 'German Workwear Utility Jacket / Tunic Tech Pack',
    imageUrl: workwearImg,
    baseSize: 'EU 52 / Large',
    fabricSpecBn: '৬৫% পলিয়েস্টার ৩৫% কটন ৩/১ ওয়ার্কওয়্যার টুইল · ২৪০ GSM · ৬০°C ইন্ডাস্ট্রিয়াল ওয়াশ প্রুফ',
    fabricSpecEn: '65/35 Poly-Cotton Heavy Twill 240 GSM · 60°C Industrial Laundry Fastness',
    machineAndSpiBn: '৩-নিডেল ফোল্ডেড চেইনস্টিচ (FOA ১০ SPI) + ৪২-স্টিচ ভারী বারট্যাক (KE-430HS) + SNLS TKT 40 সুতা',
    shrinkageNoteBn: '৬০°C গরম পানির ওয়াশ থাকায় প্যাটার্নে Length +২.০%, Width +১.৫% ইজ ধরবেন',
    allowances: [
      {
        locationEn: '3-Needle Folded Felled Seam',
        locationBn: 'শোল্ডার ও হাতায় ৩-নিডেল ফোল্ডেড মার্জিন',
        allowanceValue: '5/8" (1.6 cm)',
        meaningBn: 'মজবুত ওয়ার্কওয়্যারে কাপড় দুবার ভাঁজ হয়ে ৩ লাইনে সেলাই হয় — তাই প্লেইন সিমের চেয়ে বেশি ১.৬ সেমি অ্যালাউন্স রেখে কাটতে হয়।',
      },
      {
        locationEn: 'Anti-Scratch Hidden Placket Overlap',
        locationBn: 'লুকানো স্ন্যাপের ভেতরের ফ্ল্যাপ মার্জিন',
        allowanceValue: '1.5" (3.8 cm)',
        meaningBn: 'জার্মান ওয়ার্কওয়্যারে মেটাল স্ন্যাপ বাইরে দেখা গেলে কারখানা/মেশিনে দাগ লাগে — তাই ৩.৮ সেমি চওড়া ফ্ল্যাপ দিয়ে স্ন্যাপ ঢেকে রাখতে হয়।',
      },
    ],
    pomSpecs: [
      { pomEn: 'CB Length (Collar Seam to Hem)', pomBn: 'ব্যাক বডি দৈর্ঘ্য', specCm: '76.0 cm', tolerance: '± 0.8 cm', cutAllowanceNoteBn: 'নিচে ডাবল-হোল্ড ৩.০ সেমি হেম ও ৬০°C শ্রিঙ্কেজ +১.৫ সেমি' },
      { pomEn: '1/2 Chest Width (2.5cm below AH)', pomBn: '১/২ চেস্ট প্রস্থ', specCm: '60.0 cm', tolerance: '± 0.8 cm', cutAllowanceNoteBn: '৩-নিডেল ফোল্ডেড সিমের জন্য প্রতি পাশে ১.৬ সেমি রাখুন' },
      { pomEn: 'Chest Utility Pocket (W x H)', pomBn: 'বুক পকেট ও কলমের স্লট', specCm: '14.5 × 16.0 cm', tolerance: '± 0.3 cm', cutAllowanceNoteBn: 'পকেট ফোল্ড ১.৫ সেমি ও দুই প্রান্তে ৪২-স্টিচ বারট্যাক' },
    ],
    buyerComments: [
      {
        areaEn: 'Pocket Corner Tear Resistance',
        areaBn: 'পকেটের কোণায় ভারী টান সহনশীলতা',
        commentEn: '"Increase bartack stitch count from 28 to 42 stitches on chest tool pockets using TKT 40 core-spun thread."',
        commentBn: 'বাংলা অর্থ: "বুকের টুল পকেটের কোণায় TKT ৪০ মোটা সুতা দিয়ে বারট্যাকের সেলাই ২৮ থেকে বাড়িয়ে ৪২-স্টিচ করুন।"',
        floorActionBn: 'Brother KE-430HS বারট্যাকের প্যাটার্ন প্রোগ্রাম ২৮ স্টিচ থেকে বদলে ৪২-স্টিচ ও টেনশন টাইট করে সেট করুন।',
        status: 'Adjust',
      },
    ],
  },
  {
    id: 'tp-us-sleepwear',
    category: 'Woven / Denim',
    buyer: 'Target / Gap / Victoria (USA)',
    styleCode: 'US-PAJ-POP-135',
    sampleStage: '1st Fit to PP',
    garmentNameBn: 'আমেরিকান কটন পাজামা সেট (সাটিন পাইপিং ও ইলাস্টিক ওয়েস্ট) টেক প্যাক',
    garmentNameEn: 'USA Cotton Pajama & Piping Lounge Set Tech Pack',
    imageUrl: pajamaImg,
    baseSize: 'US S (Inch & cm Spec)',
    fabricSpecBn: '১০০% ব্রাশড কটন পপলিন/ফ্ল্যানেল · ১৩৫ GSM + কনট্রাস্ট সাটিন কর্ড পাইপিং',
    fabricSpecEn: '100% Soft Brushed Cotton Poplin/Flannel 135 GSM · 2.5mm Contrast Satin Piping',
    machineAndSpiBn: 'পাইপিং ফুটে SNLS (১২ SPI) + ৪-থ্রেড ওভারলক + কোমরে কানসাই/ফোল্ডার স্টিচ',
    shrinkageNoteBn: 'কটন ফ্ল্যানেল/পপলিনে লম্বায় +৩.৫% ও চওড়ায় +২.০% শ্রিঙ্কেজ অ্যালাউন্স রেখে কাটবেন',
    allowances: [
      {
        locationEn: 'Collar, Placket & Cuff Cord Piping',
        locationBn: 'নচ কলার ও কাফে পাইপিং কর্ড অ্যালাউন্স',
        allowanceValue: '1/4" (0.6 cm)',
        meaningBn: 'পাইপিং বসানোর সময় পাইপিংয়ের কর্ড অংশ ঠিক রেখে ভেতরের সেলাইয়ের জন্য ৬ মিমি (২ সুতা) সমান মার্জিন রাখতে হয়।',
      },
      {
        locationEn: 'Elastic Tunnel Waistband Allowance',
        locationBn: 'পায়জামার ইলাস্টিক বেল্ট ফোল্ড অ্যালাউন্স',
        allowanceValue: '2.75" (7.0 cm)',
        meaningBn: '৩.০ সেমি ইলাস্টিক ভেতরে ঢোকাতে বেল্টের ডাবল ভাঁজ ও সেলাই মার্জিনসহ ৭.০ সেমি বাড়তি কাপড় রেখে প্যান্ট কাটতে হয়।',
      },
    ],
    pomSpecs: [
      { pomEn: 'Top Length (HSP to Hem)', pomBn: 'শার্ট/টপ দৈর্ঘ্য', specCm: '66.0 cm (26")', tolerance: '± 1.0 cm (3/8")', cutAllowanceNoteBn: 'আমেরিকান ইঞ্চি টেপে ২৬" + হেম ফোল্ড ১" + শ্রিঙ্কেজ ১" = ২৮"' },
      { pomEn: 'Pant Relaxed Waist', pomBn: 'পায়জামার কোমর (রিল্যাক্সড)', specCm: '36.5 cm (14 3/8")', tolerance: '± 1.0 cm', cutAllowanceNoteBn: '৩ সেমি ইলাস্টিক টানলে কমপক্ষে ৫০ সেমি (১৯.৫") স্ট্রেচ হতে হবে' },
      { pomEn: 'Pant Outseam (Top of WB to Hem)', pomBn: 'পায়জামার ফুল লম্বা (আউটসিম)', specCm: '101.5 cm (40")', tolerance: '± 1.2 cm (1/2")', cutAllowanceNoteBn: 'পাইপিং কাফ থাকলে কাফ বডি থেকে আলাদা কেটে জোড়া দিন' },
    ],
    buyerComments: [
      {
        areaEn: 'Elastic Twisting After Wash',
        areaBn: 'ধোয়ার পর কোমরের ইলাস্টিক উল্টে যাওয়া',
        commentEn: '"Waist elastic rolled inside tunnel after 1 wash test. Must add vertical stitch-in-the-ditch tack at both side seams and CB."',
        commentBn: 'বাংলা অর্থ: "১ বার ওয়াশের পর ইলাস্টিক ভেতরে পাকিয়ে যাচ্ছে। দুই সাইড সিম ও পেছনে সোজা লকস্টিচ টাক দিয়ে আটকে দিন।"',
        floorActionBn: 'সাইড সিম এবং সেন্টার ব্যাকে ইলাস্টিকের ওপর থেকে নিচ পর্যন্ত সোজা লকস্টিচ (Stitch-in-ditch) দিয়ে ইলাস্টিক লক করুন।',
        status: 'Critical',
      },
    ],
  },
];

export const TECH_PACK_ALLOWANCE_CHART: UniversalAllowanceRow[] = [
  {
    codeEn: 'Edge Stitch (1/16")',
    inch: '1/16"',
    cmMm: '1.5 mm (0.15 cm)',
    bnTitle: 'কিনারার একদম ধার ঘেঁষে সিঙ্গেল টপস্টিচ',
    whereUsedBn: 'পোলো প্লাকেট, শার্ট কলার এজ, পকেট ফ্ল্যাপ ও জিপার এজ টপস্টিচ।',
  },
  {
    codeEn: 'Single Needle / Narrow (1/8")',
    inch: '1/8"',
    cmMm: '3.0 mm (0.3 cm)',
    bnTitle: 'চিকন বা ডাবল টপস্টিচ গ্যাপ',
    whereUsedBn: 'ফ্যাশন স্টিচ, ইয়ক/পকেট ডাবল নিডেলের দ্বিতীয় লাইন ও লেবেল লাগানো।',
  },
  {
    codeEn: 'Standard SNLS / Binding (1/4")',
    inch: '1/4"',
    cmMm: '6.0 mm (0.64 cm)',
    bnTitle: 'স্ট্যান্ডার্ড প্লেইন সিম ও কলার টার্ন অ্যালাউন্স',
    whereUsedBn: 'শার্ট কলার/কাফ ঘোরানো, ফ্ল্যাট পকেট ভাঁজ, নেক বাইন্ডিং ও ফ্রেঞ্চ সিম।',
  },
  {
    codeEn: '4-Thread Overlock Knit (3/8")',
    inch: '3/8"',
    cmMm: '9.5 mm – 1.0 cm',
    bnTitle: 'নিট ওভারলক স্ট্যান্ডার্ড সিম অ্যালাউন্স (সবচেয়ে বেশি)',
    whereUsedBn: 'টি-শার্ট, পোলো ও হুডির শোল্ডার, আমহোল, সাইড সিম এবং স্লিভ জয়েন্ট।',
  },
  {
    codeEn: 'Woven / Chino Outseam (1/2")',
    inch: '1/2"',
    cmMm: '12.7 mm (1.27 cm)',
    bnTitle: 'ওভেন/ডেনিম সাইড সিম ও জিপার ফ্লাই অ্যালাউন্স',
    whereUsedBn: 'প্যান্টের আউটসিম (৫-থ্রেড), জিপার ফ্লাই, ওয়েস্টব্যান্ড ও পকেট ওপেনিং।',
  },
  {
    codeEn: 'Tailoring / FOA Overlap (5/8")',
    inch: '5/8"',
    cmMm: '15.8 mm (1.6 cm)',
    bnTitle: 'ইনসিম ফোল্ডার (FOA) ও বাটন এক্সটেনশন মার্জিন',
    whereUsedBn: 'জিন্স ইনসিম, শার্ট বাটন প্লাকেট ভাঁজ ও জ্যাকেট/ব্লেজার সাইড সিম।',
  },
  {
    codeEn: 'Bottom / Sleeve Hem Fold (1")',
    inch: '1"',
    cmMm: '25.4 mm (2.5 cm)',
    bnTitle: 'নিচের হেম ও হাতার ফোল্ড (ফ্ল্যাটলক অ্যালাউন্স)',
    whereUsedBn: 'টি-শার্ট, পোলো শার্ট ও ড্রেসের নিচের বটম হেম ও হাতার মুখের হেম।',
  },
  {
    codeEn: 'Heavy Tailored Coat Hem (1.5")',
    inch: '1.5"',
    cmMm: '38.0 mm (3.8–4.0 cm)',
    bnTitle: 'ব্লেজার, স্কার্ট ও ফরমাল কোটের ব্লাইন্ড হেম অ্যালাউন্স',
    whereUsedBn: 'স্যুট, ব্লেজার, স্কার্ট এবং উইন্টার কোটের নিচের লুকানো ব্লাইন্ড-স্টিচ হেম।',
  },
  {
    codeEn: 'Shrinkage Allowance (+% Cut)',
    inch: '+2% to +5%',
    cmMm: '+1.5 to +4.0 cm',
    bnTitle: 'ওয়াশ শ্রিঙ্কেজ কাটিং অ্যালাউন্স',
    whereUsedBn: 'কাপড় ধোয়া বা আয়রনের পর যতটুকু ছোট হবে তা কাটিং প্যাটার্নে আগে থেকেই বাড়িয়ে কাটা।',
  },
  {
    codeEn: 'Quilting / Padding Take-up',
    inch: '+5% to +10%',
    cmMm: '+1.5 to +3.0 cm/panel',
    bnTitle: 'কুইল্টিং বাফেল (পাফার জ্যাকেট) ইজ অ্যালাউন্স',
    whereUsedBn: 'প্যাডিং ভরে কুইল্টিং সেলাইয়ের পর শেল ছোট হয়ে যায় — তাই বাড়তি কাপড় রেখে পরে নেট কাটতে হয়।',
  },
];

export const BUYER_COMMENT_PHRASEBOOK: BuyerCommentPhrase[] = [
  {
    id: 'bc-1',
    category: 'Fit & Measurement',
    phraseEn: 'Reduce 1/2 chest / waist / bottom by 1.0 cm (Too baggy / loose).',
    phraseBn: '১/২ চেস্ট / কোমর / নিচের ঘের ১.০ সেমি কমান (বেশি ঢিলা দেখাচ্ছে)।',
    sampleActionBn: 'প্যাটার্নে দুই পাশের সাইড সিম থেকে ০.৫ সেমি করে মোট ১ সেমি কেটে চাপিয়ে দিন।',
  },
  {
    id: 'bc-2',
    category: 'Fit & Measurement',
    phraseEn: 'Increase body length / sleeve length by 1.5 cm (Too short on model).',
    phraseBn: 'বডি দৈর্ঘ্য / হাতার দৈর্ঘ্য ১.৫ সেমি বাড়ান (ডামি/মডেলের গায়ে ছোট হচ্ছে)।',
    sampleActionBn: 'নিচের হেম অ্যালাউন্স কমিয়ে হবে না — প্যাটার্নে লম্বা ১.৫ সেমি বাড়িয়ে পুনরায় কাটুন।',
  },
  {
    id: 'bc-3',
    category: 'Fit & Measurement',
    phraseEn: 'Armhole is pinching / tight under armpit — scoop front armhole 0.5 cm.',
    phraseBn: 'বগলের নিচে টান লাগছে বা চাপা মনে হচ্ছে — সামনের বগল ০.৫ সেমি স্কুপ (গর্ত) করুন।',
    sampleActionBn: 'শোল্ডার না কমিয়ে প্যাটার্নের বগলের তলার কার্ভ ০.৫ সেমি নিচে নামান এবং হাতার ক্যাপ মিলাতে ভুলবেন না।',
  },
  {
    id: 'bc-4',
    category: 'Fit & Measurement',
    phraseEn: 'Shoulder drops off bone — decrease across shoulder by 1.0 cm.',
    phraseBn: 'কাঁধের সেলাই হাড় থেকে নিচে ঝুলে যাচ্ছে — শোল্ডার প্রস্থ ১.০ সেমি কমান।',
    sampleActionBn: 'বাম ও ডান কাঁধের মাথা থেকে ০.৫ সেমি করে কমিয়ে আমহোল ও হাতা রি-শেপ করুন।',
  },
  {
    id: 'bc-5',
    category: 'Fit & Measurement',
    phraseEn: 'Diagonal drag lines at back — shorten back neck or drop back waist.',
    phraseBn: 'পেছনে কোনাকুনি ভাঁজ পড়ছে — ব্যাক নেক বা পিঠের ব্যালেন্স ঠিক করুন।',
    sampleActionBn: 'ডামিতে পিন দিয়ে বাড়তি কাপড় তুলে মাপুন এবং প্যাটার্নে শোল্ডার স্লোপ (Slope) এডজাস্ট করুন।',
  },
  {
    id: 'bc-6',
    category: 'Collar & Neck',
    phraseEn: 'Neck opening feels tight when putting over head — check minimum stretch.',
    phraseBn: 'মাথা ঢোকাতে গলা টাইট লাগছে — ন্যূনতম স্ট্রেচ মাপ পরীক্ষা করুন।',
    sampleActionBn: 'নেক রিব টেনে বসানোর রেশিও কমান অথবা ফ্ল্যাট-ড্রপ ০.৫ সেমি বাড়িয়ে চেইনস্টিচ/ডাবল ওভারলকের বদলে ফ্লেক্সিবল সুতা দিন।',
  },
  {
    id: 'bc-7',
    category: 'Collar & Neck',
    phraseEn: 'Neckline gaping / waving (Neck ripple) — increase rib stretch tension.',
    phraseBn: 'গলা ছড়িয়ে যাচ্ছে বা রিব ঢেউ খেলছে — রিবের টান বাড়ান।',
    sampleActionBn: 'নেক রিব প্যাটার্নে ১.৫–২.০ সেমি ছোট কাটুন ও ৪-পয়েন্ট কোয়ার্টার মার্ক মিলিয়ে সেলাই করুন।',
  },
  {
    id: 'bc-8',
    category: 'Collar & Neck',
    phraseEn: 'Collar points curling up after wash — improve collar interlining fusing.',
    phraseBn: 'ওয়াশের পর কলারের কোণা উপরের দিকে বেঁকে যাচ্ছে — ফিউজিং আরও মজবুত করুন।',
    sampleActionBn: 'ফিউজিং মেশিনের তাপমাত্রা (১৪৫°C–১৫৫°C) ও প্রেশার চেক করুন এবং কলার পয়েন্ট সেলাইয়ে ০.২ মিমি ইজ রাখুন।',
  },
  {
    id: 'bc-9',
    category: 'Seam & Allowance',
    phraseEn: 'Reduce seam allowance from 1/2" to 3/8" on armholes & side seams.',
    phraseBn: 'আমহোল ও সাইড সিমে সেলাই মার্জিন (অ্যালাউন্স) ১/২ ইঞ্চি থেকে কমিয়ে ৩/৮ ইঞ্চি (১ সেমি) করুন।',
    sampleActionBn: 'ওভারলকের কাটিং নাইফ গেজ ১.০ সেমি সেট করুন ও প্যাটার্নের সিম অ্যালাউন্স আপডেট দিন।',
  },
  {
    id: 'bc-10',
    category: 'Seam & Allowance',
    phraseEn: 'Increase bottom hem fold allowance from 2.0 cm to 2.5 cm (1 inch).',
    phraseBn: 'নিচের হেমের ভাঁজ ২.০ সেমি থেকে বাড়িয়ে ২.৫ সেমি (১ ইঞ্চি) করুন।',
    sampleActionBn: 'ফ্ল্যাটলক হেম ফোল্ডার গাইড ২.৫ সেমি-তে সেট করুন ও প্যাটার্নের বটম লেন্থে +০.৫ সেমি যোগ করুন।',
  },
  {
    id: 'bc-11',
    category: 'Seam & Allowance',
    phraseEn: 'Seam grinning when stretched — increase SPI or tighten looper/needle tension.',
    phraseBn: 'কাপড় টানলে সেলাই ফাঁকা হয়ে সুতা দেখা যায় (Seam Grinning) — SPI বা টেনশন বাড়ান।',
    sampleActionBn: 'ওভারলক বা চেইনে নিডেল সুতার টেনশন কিছুটা বাড়ান ও ১২–১৪ SPI নিশ্চিত করুন।',
  },
  {
    id: 'bc-12',
    category: 'Seam & Allowance',
    phraseEn: 'Roping / puckering on bottom hem — adjust differential feed & folder pressure.',
    phraseBn: 'নিচের হেমে দড়ি পাকানোর মতো ঢেউ (Roping) পড়েছে — ডিফারেন্সিয়াল ফিড ঠিক করুন।',
    sampleActionBn: 'ফ্ল্যাটলক মেশিনে ডিফারেন্সিয়াল ফিড ১.০–১.১ করে ও প্রেসার ফুট স্ক্রু হালকা করে টেস্ট চালান।',
  },
  {
    id: 'bc-13',
    category: 'Wash & Defect',
    phraseEn: 'Garment twisted (Spirality > 3%) after wash — inspect fabric torque before bulk.',
    phraseBn: 'ওয়াশের পর পোশাক ৩%-এর বেশি বেঁকে/ঘুরে গেছে — কাপড়ের টর্ক টেস্ট ছাড়া বাল্ক কাটবেন না।',
    sampleActionBn: 'কমপ্যাকটিং মেশিনে কাপড় রিট্রিট বা স্ট্যান্টারিং করিয়ে ল্যাব রিপোর্ট পাস না করা পর্যন্ত কাটিং হোল্ড রাখুন।',
  },
  {
    id: 'bc-14',
    category: 'Wash & Defect',
    phraseEn: 'High-Low shade variation between sleeve & front panel — enforce shade banding.',
    phraseBn: 'হাতা ও সামনের বডির রঙের শেড আলাদা হয়েছে — শেড ব্যান্ড মিলিয়ে কাটুন।',
    sampleActionBn: 'রোল-টু-রোল ও পার্ট-টু-পার্ট নাম্বারিং (Sticker Numbering) ছাড়া কোনো স্যাম্পল বা বাল্ক সেলাই করা যাবে না।',
  },
  {
    id: 'bc-15',
    category: 'Wash & Defect',
    phraseEn: 'Needle cut / tiny holes near overlock seam — switch to #9/#10 SES ball-point needle.',
    phraseBn: 'সেলাইয়ের পাশে সুয়ের ছোট ফুটো (Needle Cut) হচ্ছে — #৯ বা #১০ SES বল-পয়েন্ট নিডেল ব্যবহার করুন।',
    sampleActionBn: 'পাতলা নিটে অবশ্যই Organ/Schmetz SES/SUK বল-পয়েন্ট নিডেল ও কাপড়ে সিলিকন অয়েল ট্রিটমেন্ট দিন।',
  },
  {
    id: 'bc-16',
    category: 'Approval',
    phraseEn: 'Approved as noted / Approved with comments — proceed directly to PP Sample.',
    phraseBn: 'কমেন্টের ছোট সংশোধনসহ অনুমোদিত — সংশোধন করে সরাসরি PP (প্রি-প্রোডাকশন) স্যাম্পল পাঠান।',
    sampleActionBn: 'এখনই ২য় ফিট পাঠানোর দরকার নেই; বলা সামান্য পরিবর্তন করে আসল বাল্ক কাপড়-ট্রিমে PP স্যাম্পল তৈরি করুন।',
  },
  {
    id: 'bc-17',
    category: 'Approval',
    phraseEn: 'Rejected — Fit unaccepted. Revise pattern and resubmit 2nd Fit Sample.',
    phraseBn: 'বাতিল (রিজেক্ট) — ফিটিং পাস হয়নি। প্যাটার্ন ঠিক করে পুনরায় ২য় ফিট স্যাম্পল পাঠান।',
    sampleActionBn: 'সব POM মেজারমেন্ট এবং ফিট কমেন্টস নতুন প্যাটার্নে এপ্লাই করে ডামিতে চেক করে ২য় ফিট জমা দিন।',
  },
  {
    id: 'bc-18',
    category: 'Approval',
    phraseEn: 'Gold Seal PP Approved — Hold for production reference & PP Meeting.',
    phraseBn: 'গোল্ড সিল PP অনুমোদিত — বাল্ক প্রোডাকশনের প্রমাণ হিসেবে সযত্নে রেখে PP মিটিং করুন।',
    sampleActionBn: 'বায়ার সিল মারা এই স্যাম্পলটি লাইনে দিয়ে ঠিক হুবহু একইভাবে বাল্ক উৎপাদন শুরু করুন।',
  },
];
