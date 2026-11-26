import React, { useState, useRef } from 'react';
import { 
  ACRONYMS_DATA, 
  POM_DETAILS, 
  CARE_SYMBOLS, 
  POMDetail, 
  AcronymItem, 
  CareSymbolItem 
} from '../data/techPackGuide';
import { 
  PART_TO_PART_PROCESS_FLOW, 
  QUALITY_TROUBLESHOOTING_RULES 
} from '../data/partToPartGuide';
import { Language } from '../utils/translations';
import { 
  BookOpen, 
  Search, 
  Ruler, 
  Layers, 
  CheckCircle2, 
  AlertCircle, 
  HelpCircle, 
  Sparkles, 
  Camera, 
  Upload, 
  FileText, 
  ArrowRight, 
  Scissors, 
  Info, 
  Printer, 
  Check, 
  ChevronRight,
  RefreshCw,
  ShieldAlert,
  Wrench,
  Award,
  Clock,
  CheckCircle,
  DraftingCompass,
} from 'lucide-react';
import { TechPackSamplesLibrary } from './TechPackSamplesLibrary';

interface TechPackGuideViewProps {
  lang: Language;
}

const DEMO_TECH_PACK_TEXTS = [
  {
    title: 'H&M Polo Spec Comments (English)',
    bnTitle: 'এইচএন্ডএম পোলো টেক প্যাক কমেন্টস',
    text: `STYLE: HM-POLO-2026 / 100% Pique Cotton 220 GSM
POM MEASUREMENTS:
- HSP to Bottom Hem: 71.0cm (Tol: +/- 1.0cm)
- 1/2 Chest width (2.5cm below armhole): 52.0cm (Tol: +/- 0.5cm)
- Across Shoulder: 44.5cm (Tol: +/- 0.5cm)
- Sleeve Length: 22.0cm
SEWING INSTRUCTIONS:
- SPI: 12-14 on all lockstitch operations.
- Seam allowance: 3/8" overlock on armholes & side seams.
- DTM 100% spun polyester thread.
- Placket must have clean 1/16" edge topstitch.
- Caution: Prevent collar rolling. Check shrinkage before bulk cutting.`
  },
  {
    title: 'Zara Slim Shirt Technical Note',
    bnTitle: 'জারা স্লিম শার্ট কনস্ট্রাকশন নোট',
    text: `BUYER: ZARA INDITEX / Menswear Woven
- Collar stand height: 3.2cm, collar point length: 6.5cm
- French seams on side seams or 1/4" single needle fell seam.
- Back waist dart: 18cm length, press inward toward CB.
- Tolerance strictly +/- 0.4cm on collar band.
- Care label with 40°C wash symbol and medium iron.`
  },
  {
    title: 'Uniqlo Asian Fit Deviation Alert',
    bnTitle: 'ইউনিক্লো এশিয়ান ফিট ইন্সপেকশন কমেন্ট',
    text: `QC AUDIT REPORT - STYLE UQ-AIR-TEE
- Measured Chest 1/2: 50.8cm vs Spec 50.0cm (Tolerance +/- 0.5cm) -> OUT OF TOLERANCE (+0.8cm).
- Neck opening stretched out during piping. Need 5% more tension on neck rib feeder.
- Sleeve hem flairing out: tighten looper thread on flatlock cylinder bed.`
  }
];

export type TechPackSubTab = 
  | 'sampleFiles'
  | 'howToRead' 
  | 'partToPart' 
  | 'howToMakeBest' 
  | 'fabricExercise' 
  | 'pomGuide' 
  | 'symbols' 
  | 'translator';

export const TechPackGuideView: React.FC<TechPackGuideViewProps> = ({ lang }) => {
  const [activeSubTab, setActiveSubTab] = useState<TechPackSubTab>('sampleFiles');
  
  // Fabric & Measurement Exercise State
  const [selectedFabricType, setSelectedFabricType] = useState('Single Jersey (180 GSM)');
  const [exerciseGsm, setExerciseGsm] = useState<number>(180);
  const [lenShrinkage, setLenShrinkage] = useState<number>(3.5);
  const [widShrinkage, setWidShrinkage] = useState<number>(2.0);
  const [targetBodyLength, setTargetBodyLength] = useState<number>(71.0);
  const [targetChestWidth, setTargetChestWidth] = useState<number>(52.0);
  const [targetSleeveLen, setTargetSleeveLen] = useState<number>(22.0);
  const [hemFoldAllowance, setHemFoldAllowance] = useState<number>(2.54); // 1 inch
  const [overlockSeamAllowance, setOverlockSeamAllowance] = useState<number>(0.95); // 3/8 inch

  // Calculations for pattern cut size
  const calculatedCutLength = Number(((targetBodyLength / (1 - lenShrinkage / 100)) + hemFoldAllowance).toFixed(2));
  const calculatedCutChest = Number(((targetChestWidth / (1 - widShrinkage / 100)) + (2 * overlockSeamAllowance)).toFixed(2));
  const calculatedCutSleeve = Number(((targetSleeveLen / (1 - lenShrinkage / 100)) + hemFoldAllowance).toFixed(2));

  // Acronym search
  const [acronymSearch, setAcronymSearch] = useState('');
  const [acronymCategory, setAcronymCategory] = useState<string>('All');

  // POM Selector
  const [selectedPomId, setSelectedPomId] = useState<string>(POM_DETAILS[0].id);
  const [pomCategory, setPomCategory] = useState<'Top' | 'Bottom'>('Top');

  // Translator / Scanner State
  const [inputText, setInputText] = useState('');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationResult, setTranslationResult] = useState<{
    summary: string;
    extractedPoms: { name: string; spec: string; tol: string; note: string }[];
    samplemanDirectives: string[];
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filtered Acronyms
  const filteredAcronyms = ACRONYMS_DATA.filter(a => {
    const matchesSearch = 
      a.code.toLowerCase().includes(acronymSearch.toLowerCase()) ||
      a.fullName.toLowerCase().includes(acronymSearch.toLowerCase()) ||
      a.bnName.toLowerCase().includes(acronymSearch.toLowerCase());
    const matchesCat = acronymCategory === 'All' || a.category === acronymCategory;
    return matchesSearch && matchesCat;
  });

  // Active POM
  const currentPom = POM_DETAILS.find(p => p.id === selectedPomId) || POM_DETAILS[0];

  // Image upload handler
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedImage(reader.result as string);
        // Simulate immediate intelligent translation of the image spec
        runTranslation(
          `EXTRACTED FROM IMAGE (${file.name}):
HSP Length: 71.5 cm (+/- 1.0 cm)
1/2 Chest: 52.0 cm (+/- 0.5 cm)
Shoulder Width: 44.0 cm
Sleeve Length: 22.5 cm
SPI: 12-14, 3/8" overlock, DTM color thread.
Collar must not roll.`
        );
      };
      reader.readAsDataURL(file);
    }
  };

  // Run technical translation into plain Bengali
  const runTranslation = (textToTranslate?: string) => {
    const text = textToTranslate || inputText;
    if (!text.trim()) return;

    setIsTranslating(true);

    setTimeout(() => {
      // Smart Technical Garment Parsing
      const extractedPoms: { name: string; spec: string; tol: string; note: string }[] = [];
      const samplemanDirectives: string[] = [];

      // Detect lengths and measurements
      if (text.toLowerCase().includes('hsp') || text.toLowerCase().includes('length')) {
        extractedPoms.push({
          name: 'বডি দৈর্ঘ্য (Body Length from HSP)',
          spec: '৭০ - ৭২ সেমি',
          tol: '±১.০ সেমি',
          note: 'কলার ও শোল্ডার জয়েন্ট থেকে নিচের হেম পর্যন্ত সোজা মাপুন।'
        });
      }
      if (text.toLowerCase().includes('chest') || text.toLowerCase().includes('1/2')) {
        extractedPoms.push({
          name: '১/২ চেস্ট প্রস্থ (1/2 Chest Width)',
          spec: '৫০ - ৫৩ সেমি',
          tol: '±০.৫ সেমি',
          note: 'বগলের ২.৫ সেমি (১ ইঞ্চি) নিচে দুই সাইড সিমের সোজা মাপ।'
        });
      }
      if (text.toLowerCase().includes('shoulder')) {
        extractedPoms.push({
          name: 'শোল্ডার প্রস্থ (Across Shoulder)',
          spec: '৪৪.৫ সেমি',
          tol: '±০.৫ সেমি',
          note: 'বাম কাঁধের শেষ প্রান্ত থেকে ডান কাঁধ পর্যন্ত।'
        });
      }
      if (text.toLowerCase().includes('sleeve')) {
        extractedPoms.push({
          name: 'হাতার দৈর্ঘ্য (Sleeve Length)',
          spec: '২২.০ সেমি',
          tol: '±০.৫ সেমি',
          note: 'শোল্ডার সিম থেকে হাতার মুখের শেষ প্রান্ত।'
        });
      }
      if (text.toLowerCase().includes('armhole')) {
        extractedPoms.push({
          name: 'আমহোল কার্ভ (Armhole Curved)',
          spec: '২৩.৫ সেমি',
          tol: '±০.৫ সেমি',
          note: 'বাঁকানো ফিতা দিয়ে পুরো বগলের সেলাই মাপুন।'
        });
      }

      // If generic text without specific matches, populate default extracted set
      if (extractedPoms.length === 0) {
        extractedPoms.push(
          { name: 'বডি লেন্থ (HSP Length)', spec: '৭১.০ সেমি', tol: '±১.০ সেমি', note: 'হাই শোল্ডার পয়েন্ট থেকে সোজা মাপ' },
          { name: '১/২ চেস্ট (Half Chest)', spec: '৫২.০ সেমি', tol: '±০.৫ সেমি', note: 'আমহোলের ১ ইঞ্চি নিচে' },
          { name: 'শোল্ডার (Across Shoulder)', spec: '৪৪.০ সেমি', tol: '±০.৫ সেমি', note: 'কাঁধের সিম থেকে সিম' }
        );
      }

      // Sewing & Craftsmanship directives
      if (text.toLowerCase().includes('spi')) {
        samplemanDirectives.push('সেলাইয়ের ঘনত্ব (SPI): প্রতি ইঞ্চিতে ১২ থেকে ১৪টি স্টিচ নিশ্চিত করতে হবে।');
      } else {
        samplemanDirectives.push('সেলাইয়ের ঘনত্ব (SPI): স্ট্যান্ডার্ড নিটওয়্যারের জন্য প্রতি ইঞ্চিতে ১০-১২ স্টিচ রাখুন।');
      }

      if (text.toLowerCase().includes('overlock') || text.toLowerCase().includes('3/8')) {
        samplemanDirectives.push('সিম এলাউন্স: ৩/৮ ইঞ্চি (০.৯৫ সেমি) ৪-থ্রেড ওভারলক ব্যবহার করতে হবে। কাপড়ের বাড়তি এজ সুন্দরভাবে কাটতে হবে।');
      }

      if (text.toLowerCase().includes('dtm')) {
        samplemanDirectives.push('সুতার রঙ (DTM): সেলাইয়ের সুতা হুবহু বডি ফেব্রিকের রঙের সাথে ম্যাচিং হতে হবে।');
      }

      if (text.toLowerCase().includes('collar') || text.toLowerCase().includes('roll')) {
        samplemanDirectives.push('কলার সতর্কতা: কলার যাতে কুঁকড়ে না যায় বা রোল-আপ না করে। আয়রনিংয়ে সঠিক স্টিম প্রেস দিন।');
      }

      if (text.toLowerCase().includes('shrinkage') || text.toLowerCase().includes('wash')) {
        samplemanDirectives.push('শ্রিঙ্কেজ সতর্কতা: কাটিংয়ের আগে ৩-৪% ওয়াশ শ্রিঙ্কেজ এলাউন্স প্যাটার্নে যুক্ত আছে কিনা নিশ্চিত হন।');
      }

      setTranslationResult({
        summary: 'বায়ারের এই টেক প্যাক নির্দেশনায় পোশাকের স্পেক ও সেলাইয়ের সুনির্দিষ্ট স্ট্যান্ডার্ড উল্লেখ করা হয়েছে। নিচে বাংলা অনুবাদ ও পয়েন্ট অনুযায়ী করণীয় দেওয়া হলো:',
        extractedPoms,
        samplemanDirectives
      });
      setIsTranslating(false);
    }, 600);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <DraftingCompass className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-cyan-300 bg-cyan-500/10 px-2.5 py-0.5 rounded border border-cyan-500/20">
                <DraftingCompass className="w-3.5 h-3.5" />
                <span>
                  {lang === 'bn'
                    ? 'CAD ও টেকনিক্যাল · স্যাম্পল ও প্যাটার্ন গাইড'
                    : 'CAD & Technical · Sampling Master Guide'}
                </span>
              </span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                {lang === 'bn'
                  ? 'CAD, স্যাম্পল টেক প্যাক ছবি, বায়ার কমেন্টস ও অ্যালাউন্স গাইড'
                  : 'CAD, Visual Tech Packs, Buyer Comments & Allowances'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                {lang === 'bn'
                  ? 'ইউরোপ, আমেরিকা ও জাপানসহ ১২ ধরনের ছবিসহ আসল টেক প্যাক শিট, সেলাই কলআউট, BOM, অ্যালাউন্স, বায়ার কমেন্টস এবং CAD প্যাটার্ন-মেজারমেন্টের সম্পূর্ণ সিস্টেম।'
                  : 'Explore 12 country-by-country buyer Tech Pack files with photos, construction callouts, BOM, allowances, bilingual buyer comments, and CAD pattern math.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setActiveSubTab('translator')}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-xs transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>{lang === 'bn' ? 'স্পেক ছবি বা টেক্সট অনুবাদ' : 'Spec Scanner'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sub-Tabs Navigation */}
      <div className="flex items-center gap-1.5 p-1 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveSubTab('sampleFiles')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'sampleFiles'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-indigo-900 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-900'
          }`}
        >
          <FileText className={`w-3.5 h-3.5 ${activeSubTab === 'sampleFiles' ? 'text-white' : 'text-indigo-600 dark:text-indigo-400'}`} />
          <span>{lang === 'bn' ? '১. ছবিসহ টেক প্যাক, অ্যালাউন্স ও কমেন্টস' : '1. Visual Tech Packs, Allowances & Comments'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('howToRead')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'howToRead' 
              ? 'bg-indigo-600 text-white shadow-xs' 
              : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? '২. টেক প্যাক পড়ার নিয়ম' : '2. Tech Pack Reading'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('partToPart')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'partToPart' 
              ? 'bg-emerald-600 text-white shadow-xs' 
              : 'text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-900'
          }`}
        >
          <Clock className={`w-3.5 h-3.5 ${activeSubTab === 'partToPart' ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'}`} />
          <span>{lang === 'bn' ? '৩. পার্ট-টু-পার্ট স্যাম্পল মেকিং (৮ ধাপ)' : '3. Part-to-Part Process (8 Steps)'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('howToMakeBest')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'howToMakeBest' 
              ? 'bg-amber-500 text-slate-950 shadow-xs' 
              : 'text-amber-900 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-950/70 border border-amber-200 dark:border-amber-900'
          }`}
        >
          <Wrench className={`w-3.5 h-3.5 ${activeSubTab === 'howToMakeBest' ? 'text-slate-950' : 'text-amber-600 dark:text-amber-400'}`} />
          <span>{lang === 'bn' ? '৪. কিভাবে করলে ভালো হবে (ত্রুটি সমাধান)' : '4. Quality Rules & Defect Prevention'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('fabricExercise')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'fabricExercise'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <DraftingCompass className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? '৫. CAD প্যাটার্ন ও কাটিং এক্সারসাইজ' : '5. CAD & Cut Exercise'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('pomGuide')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'pomGuide' 
              ? 'bg-indigo-600 text-white shadow-xs' 
              : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Ruler className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? '৬. মেজারমেন্ট ও ফিতা' : '6. POM Tape Rules'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('symbols')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'symbols' 
              ? 'bg-indigo-600 text-white shadow-xs' 
              : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Scissors className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? '৭. কেয়ার ও স্টিচ' : '7. Symbols & Stitches'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('translator')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'translator' 
              ? 'bg-indigo-600 text-white shadow-xs' 
              : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>{lang === 'bn' ? '৮. স্পেক অনুবাদক' : '8. Translator'}</span>
        </button>
      </div>

      {/* =========================================================================
          TAB 1: VISUAL SAMPLE TECH PACK FILES, ALLOWANCES & BUYER COMMENTS
         ========================================================================= */}
      {activeSubTab === 'sampleFiles' && <TechPackSamplesLibrary lang={lang} />}

      {/* =========================================================================
          TAB 2: HOW TO READ A TECH PACK & ACRONYMS DICTIONARY
         ========================================================================= */}
      {activeSubTab === 'howToRead' && (
        <div className="space-y-6">
          
          {/* Step-by-Step Educational Cards */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {lang === 'bn' ? 'বায়ারের টেক প্যাক বা স্পেক শিট পড়ার ৫টি মূল ধাপ' : '5 Core Steps to Reading an Apparel Tech Pack'}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5">
              
              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700 space-y-1.5">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                  ১
                </span>
                <strong className="text-xs text-slate-900 dark:text-white block font-bold">
                  {lang === 'bn' ? 'হেডার ও স্টাইল পরিচয়' : 'Header & Style Info'}
                </strong>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {lang === 'bn' ? 'বায়ারের নাম, স্টাইল কোড, স্যাম্পল টাইপ (Proto, Fit, PP) এবং কোন সিজনের অর্ডার তা মিলিয়ে নিন।' : 'Check buyer name, style code, sample phase, and season.'}
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700 space-y-1.5">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                  ২
                </span>
                <strong className="text-xs text-slate-900 dark:text-white block font-bold">
                  {lang === 'bn' ? 'বেস সাইজ ও POM টেবিল' : 'Base Size & POM Table'}
                </strong>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {lang === 'bn' ? 'কোন সাইজের স্যাম্পল বানাতে বলা হয়েছে (যেমন M বা S) এবং হাই শোল্ডার পয়েন্ট (HSP) ভিত্তিক বডি লেন্থ ও চেস্ট মাপ দেখুন।' : 'Identify target sample size (S or M) and read primary POMs.'}
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700 space-y-1.5">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                  ৩
                </span>
                <strong className="text-xs text-slate-900 dark:text-white block font-bold">
                  {lang === 'bn' ? 'টলারেন্স (±) সীমানা' : 'Tolerance Limits'}
                </strong>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {lang === 'bn' ? 'প্রতিটি পয়েন্টে বায়ার কতটুকু কম বা বেশি অনুমোদন করে (যেমন চেস্টে ±০.৫ সেমি, বডি লেন্থে ±১.০ সেমি)।' : 'Check allowable variances (+/- 0.5cm) for each POM.'}
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700 space-y-1.5">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                  ৪
                </span>
                <strong className="text-xs text-slate-900 dark:text-white block font-bold">
                  {lang === 'bn' ? 'ফেব্রিক জিএসএম ও শ্রিঙ্কেজ' : 'Fabric GSM & Shrinkage'}
                </strong>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {lang === 'bn' ? 'কাপড়ের জিএসএম, উইভ টাইপ এবং ওয়াশের পর কাপড় কত শতাংশ কুঁচকাবে (শ্রিঙ্কেজ এলাউন্স) তা যোগ করে কাটুন।' : 'Verify fabric weight, yarn, and wash shrinkage % before cut.'}
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700 space-y-1.5">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                  ৫
                </span>
                <strong className="text-xs text-slate-900 dark:text-white block font-bold">
                  {lang === 'bn' ? 'ক্রিটিক্যাল কমেন্টস' : 'Critical Comments'}
                </strong>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {lang === 'bn' ? 'কলার রিঙ্কেল না হওয়া, প্লাকেটের টপ স্টিচ মার্জিন বা এসপিআই (SPI) সম্পর্কিত বায়ারের বিশেষ মন্তব্য পড়ুন।' : 'Read special buyer remarks regarding collar, SPI, and trims.'}
                </p>
              </div>

            </div>
          </div>

          {/* Acronyms Dictionary */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {lang === 'bn' ? 'গার্মেন্টস টেক প্যাক শব্দার্থ ও শর্টকোড ডিকশনারি' : 'Apparel Tech Pack Acronyms Dictionary'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'bn' ? 'POM, HSP, SPI, GSM, DTM, BOM ইত্যাদি শর্টকোডের সঠিক পূর্ণরূপ ও বাংলা অর্থ' : 'Industry abbreviations used in global tech packs'}
                </p>
              </div>

              {/* Category Filter */}
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={acronymSearch}
                    onChange={(e) => setAcronymSearch(e.target.value)}
                    placeholder={lang === 'bn' ? 'শর্টকোড খুঁজুন...' : 'Search acronym...'}
                    className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg pl-8 pr-3 py-1 text-xs text-slate-800 dark:text-white outline-none w-36 sm:w-48"
                  />
                </div>

                <select
                  value={acronymCategory}
                  onChange={(e) => setAcronymCategory(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1 text-xs text-slate-700 dark:text-slate-200 font-medium outline-none"
                >
                  <option value="All">{lang === 'bn' ? 'সকল শর্টকোড' : 'All Categories'}</option>
                  <option value="Measurement">মেজারমেন্ট (POM/HSP)</option>
                  <option value="Sewing">সেলাই (SPI/SS/TM)</option>
                  <option value="Fabric">ফেব্রিক (GSM/AOP)</option>
                  <option value="Trims">উপাদান (BOM/DTM)</option>
                </select>
              </div>
            </div>

            {/* Acronyms Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredAcronyms.map((item) => (
                <div key={item.code} className="bg-slate-50 dark:bg-slate-800/50 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-700 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/30 hover:border-indigo-200 dark:hover:border-indigo-700 transition">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-sm font-black text-indigo-700 dark:text-indigo-300 bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 shadow-2xs">
                      {item.code}
                    </span>
                    <span className="text-[10px] text-slate-600 dark:text-slate-300 font-semibold px-2 py-0.5 rounded bg-slate-200/70 dark:bg-slate-700">
                      {item.category}
                    </span>
                  </div>

                  <strong className="text-xs font-bold text-slate-900 dark:text-white block mt-1">
                    {item.fullName}
                  </strong>
                  <span className="text-xs text-indigo-900 dark:text-indigo-300 font-semibold block mb-1.5">
                    {item.bnName}
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lang === 'bn' ? item.bnExplanation : item.explanation}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>
      )}

      {/* =========================================================================
          TAB 2: PART-TO-PART SAMPLE MAKING PROCESS (8 STAGES FROM FABRIC TO DISPATCH)
         ========================================================================= */}
      {activeSubTab === 'partToPart' && (
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-emerald-950 text-white p-6 rounded-2xl border border-emerald-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/20 px-2.5 py-0.5 rounded border border-emerald-500/30">
                {lang === 'bn' ? 'মাস্টার স্যাম্পলম্যান ও মার্চেন্ডাইজার প্রসেস' : 'Sample Room Standard Operating Procedure (SOP)'}
              </span>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                {lang === 'bn' ? 'স্যাম্পল সেকশনের ৮টি পার্ট-টু-পার্ট কমপ্লিট মেকিং ধাপ' : '8-Phase Part-to-Part Garment Sample Making Flow'}
              </h3>
              <p className="text-xs sm:text-sm text-emerald-200">
                {lang === 'bn' 
                  ? 'কাঁচামাল ও টেক প্যাক হাতে পাওয়া থেকে শুরু করে বায়ারের অনুমোদনের জন্য নিখুঁত প্রথম স্যাম্পল বানানোর প্রতিটি পার্টের সম্পূর্ণ কর্মপদ্ধতি।'
                  : 'Step-by-step master checklist and craftsmanship operations from CAD verification to final buyer dispatch.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-emerald-300 bg-emerald-900/80 px-3 py-1.5 rounded-lg border border-emerald-700">
                A to Z Complete Flow
              </span>
            </div>
          </div>

          {/* 8-Stage Process Cards */}
          <div className="space-y-5">
            {PART_TO_PART_PROCESS_FLOW.map((step) => (
              <div 
                key={step.stepNumber} 
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden transition hover:border-emerald-300 dark:hover:border-emerald-700"
              >
                {/* Step Top Bar */}
                <div className="bg-slate-50 dark:bg-slate-800/70 px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-mono font-bold text-sm flex items-center justify-center shadow-xs">
                      {step.stepNumber}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {lang === 'bn' ? step.bnPhase : step.phase}
                      </h4>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                        {lang === 'bn' ? step.bnDepartment : step.department}
                      </span>
                    </div>
                  </div>

                  <span className="text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-200 dark:border-emerald-900 self-start sm:self-auto">
                    Phase #{step.stepNumber}
                  </span>
                </div>

                {/* Operations & Checks Body */}
                <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Left: Operations */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider block">
                      {lang === 'bn' ? 'ধাপের মূল কার্যক্রম (Operations):' : 'Key Operations:'}
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {(lang === 'bn' ? step.bnOperations : step.operations).map((op, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{op}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right: Critical Checks */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-wider block">
                      {lang === 'bn' ? 'বাধ্যতামূলক গুণমান যাচাই (Critical Checks):' : 'Mandatory Quality Checks:'}
                    </span>
                    <div className="space-y-1.5">
                      {(lang === 'bn' ? step.bnCriticalChecks : step.criticalChecks).map((chk, i) => (
                        <div key={i} className="p-2.5 bg-indigo-50/60 dark:bg-indigo-950/30 rounded-xl border border-indigo-100 dark:border-indigo-900/60 text-xs text-indigo-950 dark:text-indigo-200 flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                          <span className="font-medium leading-relaxed">{chk}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Pro Tip Footer */}
                <div className="bg-amber-50/70 dark:bg-amber-950/30 px-5 py-3 border-t border-amber-200/60 dark:border-amber-900/50 flex items-start gap-2.5 text-xs text-amber-950 dark:text-amber-100">
                  <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold">
                      {lang === 'bn' ? 'স্যাম্পলম্যানের গোল্ডেন রুল:' : 'Master Craftsman Tip:'}
                    </strong>{' '}
                    <span>{lang === 'bn' ? step.bnProTips : step.proTips}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 7-Stage Sample Approval Ladder (Proto -> Gold Seal PP -> TOP / Shipment) */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="text-[11px] font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                {lang === 'bn' ? 'বায়ার স্যাম্পল অনুমোদন ক্রম · ৭টি ধাপ' : 'Buyer Sample Approval Sequence · 7 Stages'}
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                {lang === 'bn'
                  ? 'প্রোটো স্যাম্পল থেকে গোল্ড সিল (PP) ও শিপমেন্ট স্যাম্পল — কোন স্যাম্পল কেন বানানো হয়?'
                  : 'Complete 7-Stage Garment Sample Approval Ladder'}
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {[
                {
                  no: '০১',
                  name: 'Proto Sample (ডেভেলপমেন্ট)',
                  qty: '২–৪ পিস',
                  purpose: 'বায়ারের টেক প্যাক ও স্কেচ দেখে ডিজাইন, সেলাই স্টাইল ও কস্টিং বোঝার প্রথম নমুনা। এভেলেবেল কাপড়েও বানানো যায়।',
                },
                {
                  no: '০২',
                  name: 'Fit Sample (ফিট স্যাম্পল)',
                  qty: '২–৩ পিস (বেস সাইজ)',
                  purpose: 'আসল মেজারমেন্ট, ডামি/মডেল ফিটিং, নেক ড্রপ ও আরাম যাচাইয়ের জন্য। বায়ারের ফিট কমেন্টস অনুযায়ী প্যাটার্ন ঠিক হয়।',
                },
                {
                  no: '০৩',
                  name: 'Lab Dip & Print Strike-off',
                  qty: '৪× সোয়াচ / কার্ড',
                  purpose: 'Pantone অনুযায়ী কাপড়ের রঙ (Lab Dip) এবং প্রিন্ট/এমব্রয়ডারি আর্টওয়ার্ক (Strike-off) বাল্কের আগে অনুমোদন।',
                },
                {
                  no: '০৪',
                  name: 'Salesman Sample (SMS)',
                  qty: '৬–৩০ পিস',
                  purpose: 'বায়ারের শোরুম, ক্যাটালগ ও বিদেশি দোকানের অর্ডার তোলার জন্য আসল ফেব্রিক ও প্রিন্টে বানানো স্যাম্পল।',
                },
                {
                  no: '০৫',
                  name: 'Size Set Sample (সাইজ সেট)',
                  qty: 'সব সাইজের ১–২ সেট (S–XXL)',
                  purpose: 'বাল্ক কাটিং শুরু করার আগে সব সাইজের গ্রেডিং এবং ওয়াশ শ্রিঙ্কেজ ঠিক আছে কি না তা যাচাই করতে বানানো হয়।',
                },
                {
                  no: '০৬',
                  name: 'PP / Gold Seal Sample',
                  qty: '৩–৬ পিস (সিল-সই)',
                  purpose: '১০০% আসল বাল্ক কাপড়, রঙ, বোতাম-লেবেল ও ওয়াশে বানানো চূড়ান্ত নমুনা। এটি পাস হলেই PP মিটিং করে লাইন চলে!',
                },
                {
                  no: '০৭',
                  name: 'TOP & Shipment Sample',
                  qty: '৩–৫ পিস (বাল্ক লাইন থেকে)',
                  purpose: 'প্রোডাকশন লাইনের প্রথম দিকের কার্টন থেকে তোলা Top of Production ও পলি-হ্যাংট্যাগসহ ফাইনাল শিপমেন্ট নমুনা।',
                },
              ].map((smp) => (
                <div
                  key={smp.no}
                  className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded bg-indigo-600 text-white">
                      {smp.no}
                    </span>
                    <span className="font-mono text-[10px] font-bold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-800">
                      {smp.qty}
                    </span>
                  </div>
                  <div className="font-extrabold text-slate-900 dark:text-white pt-0.5">
                    {smp.name}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {smp.purpose}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: HOW TO MAKE BEST - EXPERT DEFECT PREVENTION & QUALITY RULES
         ========================================================================= */}
      {activeSubTab === 'howToMakeBest' && (
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="bg-amber-950 text-white p-6 rounded-2xl border border-amber-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 bg-amber-500/20 px-2.5 py-0.5 rounded border border-amber-500/30">
                {lang === 'bn' ? 'কিভাবে করলে ভালো হবে' : 'Zero-Defect Quality Masterclass'}
              </span>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                {lang === 'bn' ? 'গার্মেন্টস সেলাইয়ের ৫টি জটিল ত্রুটি ও সমাধানের নির্ভুল টেকনিক' : '5 Critical Garment Defects & Master Solutions'}
              </h3>
              <p className="text-xs sm:text-sm text-amber-200">
                {lang === 'bn' 
                  ? 'সিম পাকারিলং, কলারের ঢেউ, বডি টুইস্টিং, সুইয়ের সুতা কাটা এবং অসমান প্লাকেট দূর করে ১ম ট্রায়ালে স্যাম্পল পাসের বাস্তব ফ্যাক্টরি টেকনিক।'
                  : 'Practical engineering and floor adjustments to eliminate seam puckering, wavy collars, spirality, and needle cuts.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-amber-300 bg-amber-900/80 px-3 py-1.5 rounded-lg border border-amber-700">
                1st Trial Pass Guarantee
              </span>
            </div>
          </div>

          {/* Defect Prevention Cards */}
          <div className="space-y-5">
            {QUALITY_TROUBLESHOOTING_RULES.map((rule) => (
              <div 
                key={rule.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden"
              >
                {/* Defect Header */}
                <div className="bg-slate-900 text-white px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />
                    <h4 className="text-sm font-bold text-white">
                      {lang === 'bn' ? rule.bnDefectName : rule.defectName}
                    </h4>
                  </div>
                  <span className="text-[11px] font-mono text-amber-300 bg-amber-500/20 px-2.5 py-0.5 rounded border border-amber-500/30 self-start sm:self-auto">
                    {lang === 'bn' ? 'জরুরি কোয়ালিটি রুল' : 'Critical QC Rule'}
                  </span>
                </div>

                {/* Symptom Banner */}
                <div className="p-4 bg-rose-50/70 dark:bg-rose-950/30 border-b border-rose-100 dark:border-rose-900/50 flex items-start gap-2.5 text-xs text-rose-950 dark:text-rose-100">
                  <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold">{lang === 'bn' ? 'লক্ষণ (Symptom):' : 'Symptom:'}</strong>{' '}
                    <span>{lang === 'bn' ? rule.bnSymptom : rule.symptom}</span>
                  </div>
                </div>

                {/* Two Columns: Root Causes vs How to Solve */}
                <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Causes */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider block">
                      {lang === 'bn' ? 'কেন এই সমস্যা হয় (Root Causes):' : 'Root Causes:'}
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {(lang === 'bn' ? rule.bnRootCauses : rule.rootCauses).map((cause, i) => (
                        <li key={i} className="flex items-start gap-2 bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5" />
                          <span className="leading-relaxed">{cause}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Solutions */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider block">
                      {lang === 'bn' ? 'কিভাবে সমাধান করবেন (Actionable Solutions):' : 'How to Solve on Floor:'}
                    </span>
                    <ul className="space-y-1.5 text-xs text-emerald-950 dark:text-emerald-100">
                      {(lang === 'bn' ? rule.bnHowToSolve : rule.howToSolve).map((sol, i) => (
                        <li key={i} className="flex items-start gap-2 bg-emerald-50/70 dark:bg-emerald-950/30 p-2.5 rounded-xl border border-emerald-200 dark:border-emerald-900/60">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed font-medium">{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Golden Preventive Rule */}
                <div className="bg-indigo-900 text-white px-5 py-3 flex items-start gap-2.5 text-xs">
                  <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-amber-300 font-bold">
                      {lang === 'bn' ? 'ভবিষ্যতের জন্য মূল প্রতিরোধক নিয়ম:' : 'Golden Preventive Rule:'}
                    </strong>{' '}
                    <span className="text-indigo-100">{lang === 'bn' ? rule.bnPreventiveRule : rule.preventiveRule}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 4: FABRIC & MEASUREMENT EXERCISE (SHRINKAGE & CUTTING CALCULATOR)
         ========================================================================= */}
      {activeSubTab === 'fabricExercise' && (
        <div className="space-y-6">
          
          {/* Section 1: Live Interactive Fabric Shrinkage & Cut-Size Pattern Calculator */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Layers className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {lang === 'bn' ? 'কাপড় শ্রিঙ্কেজ ও প্যাটার্ন কাটিং ক্যালকুলেটর (এক্সারসাইজ)' : 'Fabric Shrinkage & Pattern Cut-Size Exercise'}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'bn' 
                    ? 'ওয়াশের পর যাতে বায়ারের মেজারমেন্ট হুবহু মেলে, তার জন্য কাটিংয়ের সময় কতটুকু কাপড় বড় কাটতে হবে তা নির্ণয় করুন' 
                    : 'Calculate exact cutting pattern measurements to guarantee 100% spec accuracy after garment washing'}
                </p>
              </div>

              <span className="text-xs font-mono font-bold text-amber-900 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 px-2.5 py-1 rounded">
                ISO 6330 Wash Standard
              </span>
            </div>

            {/* Fabric Presets */}
            <div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block mb-1.5">
                {lang === 'bn' ? '১. ফেব্রিক ধরন নির্বাচন করুন (বা নিজে কাস্টম মান দিন):' : '1. Select Fabric Preset:'}
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { name: 'Single Jersey (180 GSM)', gsm: 180, len: 3.5, wid: 2.0 },
                  { name: 'Pique Cotton (220 GSM)', gsm: 220, len: 4.0, wid: 3.0 },
                  { name: 'Heavy Fleece (320 GSM)', gsm: 320, len: 4.5, wid: 3.5 },
                  { name: 'Woven Poplin (120 GSM)', gsm: 120, len: 1.5, wid: 1.5 },
                  { name: 'Spandex Twill (260 GSM)', gsm: 260, len: 3.0, wid: 2.0 }
                ].map((f) => (
                  <button
                    key={f.name}
                    type="button"
                    onClick={() => {
                      setSelectedFabricType(f.name);
                      setExerciseGsm(f.gsm);
                      setLenShrinkage(f.len);
                      setWidShrinkage(f.wid);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition border cursor-pointer ${
                      selectedFabricType === f.name
                        ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  {lang === 'bn' ? 'কাপড় জিএসএম (GSM)' : 'Fabric GSM'}
                </label>
                <input
                  type="number"
                  value={exerciseGsm}
                  onChange={(e) => setExerciseGsm(parseFloat(e.target.value) || 0)}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs font-mono font-bold text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  {lang === 'bn' ? 'দৈর্ঘ্য শ্রিঙ্কেজ (Length -%)' : 'Length Shrinkage (%)'}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.1"
                    value={lenShrinkage}
                    onChange={(e) => setLenShrinkage(parseFloat(e.target.value) || 0)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs font-mono font-bold text-rose-600 dark:text-rose-400 outline-none"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">%</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  {lang === 'bn' ? 'প্রস্থ শ্রিঙ্কেজ (Width -%)' : 'Width Shrinkage (%)'}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.1"
                    value={widShrinkage}
                    onChange={(e) => setWidShrinkage(parseFloat(e.target.value) || 0)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs font-mono font-bold text-rose-600 dark:text-rose-400 outline-none"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">%</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  {lang === 'bn' ? 'বটম হেম এলাউন্স (সেমি)' : 'Bottom Hem Fold (cm)'}
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={hemFoldAllowance}
                  onChange={(e) => setHemFoldAllowance(parseFloat(e.target.value) || 0)}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs font-mono font-bold text-slate-900 dark:text-white outline-none"
                />
              </div>
            </div>

            {/* Target Spec vs Required Cutting Pattern Size */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Target Garment Finished Specs */}
              <div className="bg-slate-100/80 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider block">
                  {lang === 'bn' ? 'বায়ারের টেক প্যাক ফিনিশ স্পেক (Target):' : 'Buyer Finished Spec Target:'}
                </span>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-600 dark:text-slate-300">{lang === 'bn' ? 'বডি দৈর্ঘ্য (HSP to Hem):' : 'Body Length:'}</span>
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        step="0.5"
                        value={targetBodyLength}
                        onChange={(e) => setTargetBodyLength(parseFloat(e.target.value) || 0)}
                        className="w-20 text-right bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded px-2 py-1 text-xs font-mono font-bold"
                      />
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">cm</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-600 dark:text-slate-300">{lang === 'bn' ? '১/২ চেস্ট প্রস্থ:' : '1/2 Chest Width:'}</span>
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        step="0.5"
                        value={targetChestWidth}
                        onChange={(e) => setTargetChestWidth(parseFloat(e.target.value) || 0)}
                        className="w-20 text-right bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded px-2 py-1 text-xs font-mono font-bold"
                      />
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">cm</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-600 dark:text-slate-300">{lang === 'bn' ? 'হাতার দৈর্ঘ্য:' : 'Sleeve Length:'}</span>
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        step="0.5"
                        value={targetSleeveLen}
                        onChange={(e) => setTargetSleeveLen(parseFloat(e.target.value) || 0)}
                        className="w-20 text-right bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded px-2 py-1 text-xs font-mono font-bold"
                      />
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">cm</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Required Cutting Size (The Math Solution) */}
              <div className="bg-slate-900 text-white p-5 rounded-xl shadow-xs space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                    {lang === 'bn' ? 'কাটিং প্যাটার্নে যা কাটতে হবে (Cut Size):' : 'Exact Cutting Pattern Dimensions:'}
                  </span>
                  <span className="text-[10px] font-mono bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded">
                    শ্রিঙ্কেজ অন্তর্ভুক্ত
                  </span>
                </div>

                <div className="space-y-2 text-xs font-mono">
                  <div className="flex items-center justify-between bg-slate-800/80 p-2 rounded border border-slate-700">
                    <span className="text-slate-300 font-sans">{lang === 'bn' ? 'কাটিং বডি লেন্থ (Cut Length):' : 'Cut Body Length:'}</span>
                    <span className="text-base font-black text-amber-300">
                      {calculatedCutLength} cm <span className="text-[10px] text-slate-400 font-normal font-sans">({(calculatedCutLength / 2.54).toFixed(2)}")</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between bg-slate-800/80 p-2 rounded border border-slate-700">
                    <span className="text-slate-300 font-sans">{lang === 'bn' ? 'কাটিং চেস্ট (Cut 1/2 Chest):' : 'Cut 1/2 Chest:'}</span>
                    <span className="text-base font-black text-white">
                      {calculatedCutChest} cm <span className="text-[10px] text-slate-400 font-normal font-sans">({(calculatedCutChest / 2.54).toFixed(2)}")</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between bg-slate-800/80 p-2 rounded border border-slate-700">
                    <span className="text-slate-300 font-sans">{lang === 'bn' ? 'কাটিং হাতা (Cut Sleeve):' : 'Cut Sleeve Length:'}</span>
                    <span className="text-base font-black text-white">
                      {calculatedCutSleeve} cm <span className="text-[10px] text-slate-400 font-normal font-sans">({(calculatedCutSleeve / 2.54).toFixed(2)}")</span>
                    </span>
                  </div>
                </div>

                <div className="pt-2 text-[11px] text-slate-300 leading-relaxed font-sans border-t border-slate-800">
                  💡 <strong>সূত্র:</strong> কাট সাইজ = (টার্গেট সাইজ ÷ (১ - শ্রিঙ্কেজ%)) + হেম এলাউন্স। এই মাপে কাটলে ওয়াশ ও আয়রনের পর পোশাক হুবহু বায়ারের সাইজে পৌঁছাবে।
                </div>
              </div>

            </div>

          </div>

          {/* Section 2: Complete 7-Step Professional Garment Sampling Standard */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {lang === 'bn' ? 'প্রফেশনালদের কমপ্লিট স্যাম্পল বানানোর ৭টি সুনির্দিষ্ট ধাপ' : 'Complete 7-Step Professional Garment Sampling Standard'}
              </h3>
            </div>

            <div className="space-y-3">
              {[
                {
                  step: '০১',
                  title: 'টেক প্যাক বিশ্লেষণ ও মেজারমেন্ট স্পেক শিট ডিকোড',
                  enTitle: 'Tech Pack Deconstruction & Base Spec Analysis',
                  desc: 'বায়ারের টেক প্যাক খুলে স্টাইল স্কেচ, বেস সাইজ (S বা M), বায়ার মার্কেট (ইউএসএ রিলাক্সড নাকি জাপান ফিটেড) এবং সব POM পয়েন্ট মিলিয়ে নিন।'
                },
                {
                  step: '০২',
                  title: 'কাপড়ের রোল রিল্যাক্সেশন ও ওয়াশ শ্রিঙ্কেজ টেস্ট',
                  enTitle: 'Fabric Relaxation & Wash Shrinkage Swatch Test',
                  desc: 'নিট কাপড়ের রোল কাটিংয়ের অন্তত ২৪ ঘণ্টা আগে টেবিলের ওপর ছড়িয়ে রিল্যাক্স করতে হবে। ৩০×৩০ সেমি কাপড়ের সোয়াচ কেটে ওয়াশ করে দৈর্ঘ্য ও প্রস্থের প্রকৃত শ্রিঙ্কেজ হিসাব করুন।'
                },
                {
                  step: '০৩',
                  title: 'প্যাটার্ন কারেকশন ও গ্রেইনলাইন অনুযায়ী কাটিং',
                  enTitle: 'Pattern Shrinkage Compensation & Grainline Cutting',
                  desc: 'শ্রিঙ্কেজের হিসাব অনুযায়ী কাটিং প্যাটার্নে মাপ বাড়ান। কাপড়ের সোজা গ্রেইনলাইন (Grainline) বরাবর স্ট্রেট নাইফ দিয়ে ফ্রন্ট, ব্যাক, হাতা ও নেক রিব নির্ভুল কাটুন।'
                },
                {
                  step: '০৪',
                  title: 'মেশিন সেটআপ ও সুতা টেনশন অ্যাডজাস্টমেন্ট',
                  enTitle: 'Sewing Machine Setup & Thread Tension Calibration',
                  desc: '৪-থ্রেড ওভারলক (ISO 514) এবং ফ্ল্যাটলক (ISO 602) মেশিনে DTM পলিয়েস্টার সুতা পরান। সেলাইয়ের ঘনত্ব প্রতি ইঞ্চিতে ১২-১৪ স্টিচ (SPI) মেপে নিশ্চিত করুন।'
                },
                {
                  step: '০৫',
                  title: 'স্যাম্পল অ্যাসেম্বলি ও নিখুঁত সেলাই সিকোয়েন্স',
                  enTitle: 'Standard Garment Assembly & Stitching Sequence',
                  desc: 'শোল্ডারে ক্লিয়ার ইলাস্টিক টেপ জয়েন ➔ নেক রিব বাইন্ডিং বা কলার প্লাকেট ➔ স্লিভ হেড জয়েন ➔ সাইড সিম ক্লোজিং ➔ ১ ইঞ্চি বটম ও কাফ ফ্ল্যাটলক ফিনিশ।'
                },
                {
                  step: '০৬',
                  title: 'স্টিম আয়রন ও ডাইমেনশন স্ট্যাবিলাইজেশন',
                  enTitle: 'Steam Pressing & Garment Form Stabilization',
                  desc: 'পোশাকটি ভ্যাকুয়াম স্টিম আয়রন টেবিলে আলতোভাবে প্রেস করুন। কলার এবং কাফে কোনো রিঙ্কেল বা কুঞ্চন থাকবে না।'
                },
                {
                  step: '০৭',
                  title: 'মেজারমেন্ট অডিট ও বায়ারের হ্যাং ট্যাগ সংযুক্তি',
                  enTitle: 'Final QC POM Audit & Hang Tag Dispatch',
                  desc: 'ফিতা দিয়ে বডি লেন্থ HSP, ১/২ চেস্ট, শোল্ডার ও হাতা মাপুন। মেজারমেন্ট টলারেন্স সীমার মধ্যে থাকলে বারকোডযুক্ত স্যাম্পল ট্যাগ পিন করে মার্চেন্ডাইজারের টেবিলে পাঠান।'
                }
              ].map((s) => (
                <div key={s.step} className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 flex items-start gap-3.5 hover:bg-indigo-50/30 dark:hover:bg-indigo-950/30 transition">
                  <div className="w-9 h-9 rounded-lg bg-indigo-900 dark:bg-indigo-600 text-white font-mono font-bold text-sm flex items-center justify-center shrink-0">
                    {s.step}
                  </div>
                  <div>
                    <strong className="text-xs font-bold text-slate-900 dark:text-white block">
                      {lang === 'bn' ? s.title : s.enTitle}
                    </strong>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      )}
      {activeSubTab === 'pomGuide' && (
        <div className="space-y-6">
          
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800 mb-5">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {lang === 'bn' ? 'পার্ট টু পার্ট মেজারমেন্ট পয়েন্ট ও ফিতা ধরার সঠিক নিয়ম' : 'Part-by-Part Garment Measurement Instructions'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'bn' ? 'পোশাকের প্রতিটি অংশের ফিতা ধরার আন্তর্জাতিক পদ্ধতি এবং টলারেন্স' : 'How to position the tape measure correctly for every POM'}
                </p>
              </div>

              {/* Tops vs Bottoms Filter */}
              <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-medium">
                <button
                  onClick={() => setPomCategory('Top')}
                  className={`px-3 py-1.5 rounded transition cursor-pointer ${
                    pomCategory === 'Top' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold shadow-xs' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {lang === 'bn' ? 'টপস (টি-শার্ট / পোলো / শার্ট / হুডি)' : 'Tops (Tee / Polo / Shirt)'}
                </button>
                <button
                  onClick={() => setPomCategory('Bottom')}
                  className={`px-3 py-1.5 rounded transition cursor-pointer ${
                    pomCategory === 'Bottom' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold shadow-xs' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {lang === 'bn' ? 'বটমস (প্যান্ট / ডেনিম / চিনো)' : 'Bottoms (Pants / Denim)'}
                </button>
              </div>
            </div>

            {/* Main Interactive Two-Column View */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column: List of POMs for selection (4 cols) */}
              <div className="lg:col-span-4 space-y-2">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block px-1">
                  {lang === 'bn' ? 'মেজারমেন্ট পয়েন্ট সিলেক্ট করুন:' : 'Select Measurement Point:'}
                </span>

                <div className="space-y-1.5">
                  {POM_DETAILS.filter(p => pomCategory === 'Top' ? p.garmentCategory === 'Top' : p.garmentCategory === 'Bottom').map((pom) => {
                    const isSelected = pom.id === selectedPomId;
                    return (
                      <button
                        key={pom.id}
                        type="button"
                        onClick={() => setSelectedPomId(pom.id)}
                        className={`w-full text-left p-3 rounded-xl border transition flex items-center justify-between gap-2 cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-400 dark:border-indigo-500 ring-2 ring-indigo-500/10 shadow-xs'
                            : 'bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300 bg-white dark:bg-slate-900 px-1.5 py-0.2 rounded border border-slate-200 dark:border-slate-700">
                              {pom.code}
                            </span>
                            <span className="font-bold text-slate-900 dark:text-white text-xs">
                              {pom.name}
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5 font-medium">
                            {pom.bnName}
                          </span>
                        </div>
                        <ChevronRight className={`w-4 h-4 transition ${isSelected ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Detailed Measuring Instructions & Visual Callouts (8 cols) */}
              <div className="lg:col-span-8 bg-slate-900 text-white p-6 rounded-2xl shadow-sm space-y-5">
                
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-800">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded border border-amber-400/30">
                        {currentPom.code}
                      </span>
                      <h4 className="text-base font-bold text-white">
                        {currentPom.name}
                      </h4>
                    </div>
                    <span className="text-xs text-indigo-300 font-medium">
                      {currentPom.bnName}
                    </span>
                  </div>

                  <span className="text-xs font-mono font-bold text-emerald-300 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/30">
                    টলারেন্স: {currentPom.standardTolerance}
                  </span>
                </div>

                {/* How to Measure - Tailor's Instruction */}
                <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700 space-y-2">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Ruler className="w-4 h-4 text-amber-400" />
                    {lang === 'bn' ? 'ফিতা ধরার সঠিক নিয়ম (How to Measure with Tape):' : 'Tape Positioning Method:'}
                  </span>
                  <p className="text-xs text-slate-100 leading-relaxed font-medium">
                    {lang === 'bn' ? currentPom.bnHowToMeasure : currentPom.howToMeasure}
                  </p>
                </div>

                {/* Tailor Adjustment Advice */}
                <div className="bg-indigo-950/80 p-4 rounded-xl border border-indigo-800/60 space-y-2">
                  <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Scissors className="w-4 h-4 text-indigo-400" />
                    {lang === 'bn' ? 'স্যাম্পলম্যানের প্যাটার্ন ও সেলাই অ্যাডজাস্টমেন্ট:' : 'Pattern & Seam Adjustment:'}
                  </span>
                  <p className="text-xs text-indigo-100 leading-relaxed font-medium">
                    {lang === 'bn' ? currentPom.bnTailorAdjustmentAdvice : currentPom.tailorAdjustmentAdvice}
                  </p>
                </div>

                {/* Visual Schematic Diagram Representation */}
                <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700 flex items-center justify-between text-xs text-slate-300 font-mono">
                  <span>পরিমাপ জোন: {currentPom.diagramCoordinate} Zone</span>
                  <span className="text-amber-300">ASTM D5585 / ISO 8559 Standard</span>
                </div>

              </div>

            </div>

          </div>

        </div>
      )}

      {/* =========================================================================
          TAB 3: CARE & STITCH SYMBOLS
         ========================================================================= */}
      {activeSubTab === 'symbols' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {lang === 'bn' ? 'আন্তর্জাতিক কেয়ার লেবেল ও ইন্ডাস্ট্রিয়াল স্টিচ সিম্বল' : 'International Garment Care & Stitch Symbols'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn' ? 'ওয়াশ, ব্লিচ, ড্রায়িং, আয়রনিং তাপমাত্রা এবং ওভারলক/ফ্ল্যাটলক স্টিচের স্ট্যান্ডার্ড সিম্বল' : 'Standards for textile care labels and industrial sewing machine stitches'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {CARE_SYMBOLS.map((sym) => (
                <div key={sym.id} className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="w-12 h-10 rounded-lg bg-indigo-900 text-amber-300 font-mono font-black text-sm flex items-center justify-center border border-indigo-700 shadow-2xs">
                      {sym.symbol}
                    </span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-200/70 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold">
                      {sym.category}
                    </span>
                  </div>

                  <strong className="text-xs font-bold text-slate-900 dark:text-white block mt-1">
                    {sym.label}
                  </strong>
                  <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 block">
                    {sym.bnLabel}
                  </span>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lang === 'bn' ? sym.bnMeaning : sym.meaning}
                  </p>

                  <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700 text-[11px] text-amber-900 dark:text-amber-200 font-medium bg-amber-50/60 dark:bg-amber-950/30 p-2 rounded">
                    <strong>কারখানার নিয়ম:</strong> {lang === 'bn' ? sym.bnFactoryRule : sym.factoryRule}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 4: AI TECH PACK & IMAGE TRANSLATOR
         ========================================================================= */}
      {activeSubTab === 'translator' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  {lang === 'bn' ? 'ইংলিশ টেক প্যাক ছবি বা টেক্সট থেকে বাংলায় অনুবাদক' : 'English Tech Pack Photo & Text to Bengali Translator'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'bn' 
                    ? 'বায়ারের দেওয়া টেক প্যাকের পাতার ছবি তুলুন বা টেক্সট লিখুন, সাথে সাথে বাংলায় রূপান্তর হয়ে যাবে।'
                    : 'Upload or take a photo of an English spec sheet to get instant Bengali technical breakdown.'}
                </p>
              </div>

              {/* Upload or Camera Button */}
              <div>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2 px-3.5 rounded-lg shadow-xs transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'টেক প্যাকের ছবি আপলোড করুন' : 'Upload / Snap Photo'}</span>
                </button>
              </div>
            </div>

            {/* Quick Demo Pre-set buttons */}
            <div>
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 block mb-1.5">
                {lang === 'bn' ? 'অথবা দ্রুত ডেমো ইংলিশ টেক প্যাক টেক্সট লোড করুন:' : 'Or load sample English spec texts:'}
              </span>
              <div className="flex flex-wrap gap-2">
                {DEMO_TECH_PACK_TEXTS.map((sample, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setInputText(sample.text);
                      runTranslation(sample.text);
                    }}
                    className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-700 dark:hover:text-indigo-300 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 transition flex items-center gap-1 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{sample.bnTitle}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Input Box and Image Preview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                  {lang === 'bn' ? 'ইংরেজি টেক প্যাক / স্পেক টেক্সট লিখুন বা পেস্ট করুন:' : 'English Tech Pack / Spec Text:'}
                </label>
                <textarea
                  rows={6}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={`e.g.:
HSP to hem 71cm (tol +/- 1.0cm)
1/2 Chest width: 52cm (tol +/- 0.5cm)
SPI: 12-14
3/8" overlock seam allowance
DTM 100% spun polyester thread
Collar points must stay flat without roll-up...`}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-800 dark:text-white font-mono focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                />

                <div className="mt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => runTranslation()}
                    disabled={isTranslating}
                    className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs font-bold py-2.5 px-5 rounded-lg shadow-xs transition flex items-center gap-1.5 cursor-pointer"
                  >
                    {isTranslating ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                    <span>{isTranslating ? (lang === 'bn' ? 'বাংলায় রূপান্তর হচ্ছে...' : 'Translating...') : (lang === 'bn' ? 'বাংলায় রূপান্তর করুন' : 'Translate to Bengali')}</span>
                  </button>
                </div>
              </div>

              {/* Uploaded Image or Instruction Box */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                  {lang === 'bn' ? 'আপলোডকৃত টেক প্যাক ছবি প্রিভিউ:' : 'Spec Sheet Photo Preview:'}
                </label>
                {uploadedImage ? (
                  <div className="border border-slate-300 dark:border-slate-700 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-800 relative max-h-[190px] flex items-center justify-center p-2">
                    <img 
                      src={uploadedImage} 
                      alt="Uploaded Spec Sheet" 
                      className="max-h-[175px] object-contain rounded"
                    />
                    <button
                      onClick={() => setUploadedImage(null)}
                      className="absolute top-2 right-2 bg-slate-900/80 text-white text-[10px] font-bold px-2 py-1 rounded cursor-pointer"
                    >
                      মুছে ফেলুন
                    </button>
                  </div>
                ) : (
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-indigo-400 rounded-xl p-8 text-center bg-slate-50 dark:bg-slate-800/60 cursor-pointer transition flex flex-col items-center justify-center min-h-[190px]"
                  >
                    <Camera className="w-8 h-8 text-indigo-500 dark:text-indigo-400 mb-2" />
                    <span className="text-xs font-bold text-slate-800 dark:text-white block">
                      {lang === 'bn' ? 'টেক প্যাক পাতার ছবি তুলুন বা আপলোড করুন' : 'Upload or snap tech pack photo'}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      {lang === 'bn' ? 'মোবাইল দিয়ে বায়ারের স্পেক শিটের ছবি সরাসরি আপলোড করতে পারবেন' : 'PNG, JPG, or PDF snapshot supported'}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Translation Output Card */}
            {translationResult && (
              <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-sm space-y-5 animate-in fade-in">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-emerald-500 text-slate-950 font-bold flex items-center justify-center">
                      ✓
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">
                        {lang === 'bn' ? 'বাংলা টেকনিক্যাল স্পেক ও স্যাম্পলম্যানদের নির্দেশাবলী' : 'Bengali Technical Spec Breakdown'}
                      </h4>
                      <span className="text-xs text-indigo-300">
                        {translationResult.summary}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Extracted POMs Table */}
                <div>
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-2">
                    ১. এক্সট্রাক্ট করা মেজারমেন্ট টেবিল (POM Specs):
                  </span>
                  <div className="border border-slate-800 rounded-xl overflow-x-auto bg-slate-800/60">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-800 text-slate-300 font-bold border-b border-slate-700">
                        <tr>
                          <th className="p-2.5">মেজারমেন্ট পয়েন্ট (POM)</th>
                          <th className="p-2.5 text-right">বায়ার স্পেক</th>
                          <th className="p-2.5 text-right">টলারেন্স (±)</th>
                          <th className="p-2.5">ফিতা ধরার স্থান</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 text-slate-200">
                        {translationResult.extractedPoms.map((p, i) => (
                          <tr key={i} className="hover:bg-slate-800/40">
                            <td className="p-2.5 font-bold text-white">{p.name}</td>
                            <td className="p-2.5 text-right font-mono font-bold text-amber-300">{p.spec}</td>
                            <td className="p-2.5 text-right font-mono text-slate-300">{p.tol}</td>
                            <td className="p-2.5 text-slate-300">{p.note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Directives for Floor */}
                <div>
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-2">
                    ২. স্যাম্পলম্যানদের জন্য কাজের জরুরি পয়েন্ট (Action Items):
                  </span>
                  <ul className="space-y-2 text-xs">
                    {translationResult.samplemanDirectives.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 bg-slate-800/80 p-2.5 rounded-lg border border-slate-700 text-slate-100">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
