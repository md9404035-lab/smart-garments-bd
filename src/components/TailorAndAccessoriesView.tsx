import React, { useState, useMemo } from 'react';
import {
  DUMMY_FITTING_STEPS,
  DUMMY_DEFECT_FIXES,
  BODY_MEASUREMENT_GUIDE,
  TAILOR_WORKFLOW_STEPS,
  TAILOR_GARMENT_RECIPES,
  ACCESSORIES_CATALOG,
  BUTTON_LIGNE_CHART,
  AccessoryCategory,
} from '../data/tailoringDummyAndAccessories';
import { Language } from '../utils/translations';
import {
  Scissors,
  Ruler,
  Shirt,
  Tag,
  CheckCircle2,
  AlertTriangle,
  Wrench,
  Search,
  Calculator,
  Sparkles,
  Package,
  Layers,
} from 'lucide-react';

interface TailorAndAccessoriesViewProps {
  lang: Language;
  initialSubTab?: 'dummy-measure' | 'tailor-cutting' | 'accessories';
}

type TailorSubTab = 'dummy-measure' | 'tailor-cutting' | 'accessories';

export const TailorAndAccessoriesView: React.FC<TailorAndAccessoriesViewProps> = ({
  lang,
  initialSubTab = 'dummy-measure',
}) => {
  const [activeSubTab, setActiveSubTab] = useState<TailorSubTab>(initialSubTab);

  // Interactive Tailor Master Cutting Calculator state (inches)
  const [calcGarment, setCalcGarment] = useState<'blouse' | 'kameez' | 'shirt' | 'pant'>('blouse');
  const [chestIn, setChestIn] = useState<number>(36);
  const [waistIn, setWaistIn] = useState<number>(30);
  const [hipIn, setHipIn] = useState<number>(38);
  const [lengthIn, setLengthIn] = useState<number>(14.5);
  const [clothWidthIn, setClothWidthIn] = useState<36 | 44 | 58>(36);

  // Accessories Filter & Search state
  const [accCategory, setAccCategory] = useState<'All' | AccessoryCategory>('All');
  const [accQuery, setAccQuery] = useState('');

  const filteredAccessories = useMemo(() => {
    const q = accQuery.trim().toLowerCase();
    return ACCESSORIES_CATALOG.filter((item) => {
      const catOk = accCategory === 'All' || item.category === accCategory;
      if (!q) return catOk;
      return (
        catOk &&
        (item.nameBn.toLowerCase().includes(q) ||
          item.nameEn.toLowerCase().includes(q) ||
          item.specAndSizes.toLowerCase().includes(q) ||
          item.whereUsedBn.toLowerCase().includes(q))
      );
    });
  }, [accCategory, accQuery]);

  // Tailor Draft Calculations (inches)
  const tailorMath = useMemo(() => {
    const c = Math.max(20, chestIn || 36);
    const w = Math.max(18, waistIn || 30);
    const h = Math.max(22, hipIn || 38);
    const l = Math.max(10, lengthIn || 14.5);

    if (calcGarment === 'blouse') {
      const quarterChest = Number((c / 4 + 1.5).toFixed(2));
      const quarterWaist = Number((w / 4 + 1.0 + 1.5).toFixed(2));
      const armholeDepth = Number((c / 6 + 0.5).toFixed(2));
      const apexPoint = Number((c / 4 + 1.0).toFixed(2));
      const shoulderHalf = Number(Math.max(4.8, c / 6 - 0.7).toFixed(2));
      const clothCm = c >= 40 ? 100 : c >= 36 ? 90 : 80;
      return {
        titleBn: 'মেয়েদের ব্লাউজ (৪-ডার্ট / প্রিন্সেস কাটিং মাপ)',
        rows: [
          { labelBn: 'কাট লম্বা (Cut Length + ১" সিম)', val: `${(l + 1.0).toFixed(1)}"` },
          { labelBn: 'বুকের ১ ভাগ (১/৪ বুক + ১.৫" মার্জিন)', val: `${quarterChest}"` },
          { labelBn: 'কোমরের ১ ভাগ (১/৪ কোমর + ১" ডার্ট + ১.৫" মার্জিন)', val: `${quarterWaist}"` },
          { labelBn: 'বগল ডিপ (Armhole = বুক÷৬ + ০.৫")', val: `${armholeDepth}"` },
          { labelBn: 'হাফ কাঁধ (ডিপ নেক অনুযায়ী)', val: `${shoulderHalf}"` },
          { labelBn: 'বাস্ট ডার্ট পয়েন্ট (Apex = বুক÷৪ + ১")', val: `${apexPoint}"` },
          { labelBn: `কাপড় লাগবে (${clothWidthIn}" বহর/পনা)`, val: `${clothCm} সেমি (${(clothCm / 100).toFixed(2)} মি.)` },
        ],
      };
    }

    if (calcGarment === 'kameez') {
      const qChest = Number((c / 4 + 0.5 + 1.5).toFixed(2));
      const qWaist = Number((w / 4 + 0.75 + 1.5).toFixed(2));
      const qHip = Number((h / 4 + 0.5 + 1.0).toFixed(2));
      const armhole = Number((c / 6 + 0.75).toFixed(2));
      const clothMeters = clothWidthIn >= 54 ? (l > 42 ? 2.0 : 1.75) : l > 42 ? 2.5 : 2.25;
      return {
        titleBn: 'সালোয়ার কামিজ / কুর্তি (কাটিং ড্রাফট)',
        rows: [
          { labelBn: 'কাট লম্বা (লম্বা + ২" হেম ও শোল্ডার)', val: `${(l + 2.0).toFixed(1)}"` },
          { labelBn: 'বুক (১/৪ + ০.৫" ইজ + ১.৫" মার্জিন)', val: `${qChest}"` },
          { labelBn: 'কোমর (১৪" নিচে · ১/৪ + ০.৭৫" + ১.৫")', val: `${qWaist}"` },
          { labelBn: 'হিপ / চাক পয়েন্ট (২১" নিচে · ১/৪ + ১.৫")', val: `${qHip}"` },
          { labelBn: 'বগল ডিপ (Armhole)', val: `${armhole}"` },
          { labelBn: `কামিজের কাপড় (${clothWidthIn}" বহরে)`, val: `${clothMeters.toFixed(2)} মিটার` },
        ],
      };
    }

    if (calcGarment === 'shirt') {
      const frontPanel = Number((c / 4 + 2.0 + 1.5 + 0.5).toFixed(2));
      const backPanel = Number((c / 4 + 1.5).toFixed(2));
      const armhole = Number((c / 4 - 0.5).toFixed(2));
      const clothMeters = clothWidthIn >= 56 ? 1.65 : clothWidthIn >= 44 ? 2.0 : 2.35;
      return {
        titleBn: 'ছেলেদের ফরমাল / ক্যাজুয়াল শার্ট (কাটিং মাপ)',
        rows: [
          { labelBn: 'শার্ট কাট লম্বা (লম্বা + ১.৫")', val: `${(l + 1.5).toFixed(1)}"` },
          { labelBn: 'সামনের পার্ট (১/৪ বুক + ২" ইজ + ১.৫" প্লাকেট + ০.৫")', val: `${frontPanel}"` },
          { labelBn: 'পেছনের পার্ট (১/৪ বুক + ১.৫" ইজ)', val: `${backPanel}"` },
          { labelBn: 'বগল ও হাতা মোহরা', val: `${armhole}"` },
          { labelBn: `শার্টের কাপড় (${clothWidthIn}" বহরে)`, val: `${clothMeters.toFixed(2)} মিটার` },
        ],
      };
    }

    // Pant
    const crotchRise = Number((h / 4).toFixed(2));
    const frontFork = Number((h / 4 + 1.5).toFixed(2));
    const backSeat = Number((h / 4 + 2.5).toFixed(2));
    const qWaist = Number((w / 4 + 1.0).toFixed(2));
    const clothMeters = clothWidthIn >= 56 ? (l > 40 ? 1.35 : 1.25) : 2.25;
    return {
      titleBn: 'ছেলেদের ট্রাউজার / ফরমাল প্যান্ট (কাটিং মাপ)',
      rows: [
        { labelBn: 'প্যান্ট কাট লম্বা (১.৫" বেল্ট বাদ + ২.৫" হেম)', val: `${(l - 1.5 + 2.5).toFixed(1)}"` },
        { labelBn: 'আসন / লটক (Crotch = হিপ ÷ ৪)', val: `${crotchRise}"` },
        { labelBn: 'ফ্রন্ট ফর্ক চওড়া (১/৪ হিপ + ১.৫")', val: `${frontFork}"` },
        { labelBn: 'ব্যাক সিট চওড়া (১/৪ হিপ + ২.৫")', val: `${backSeat}"` },
        { labelBn: 'কোমরের ১ ভাগ (+১" ডার্ট ও সিম)', val: `${qWaist}"` },
        { labelBn: `প্যান্টের কাপড় (${clothWidthIn}" বহরে)`, val: `${clothMeters.toFixed(2)} মিটার` },
      ],
    };
  }, [calcGarment, chestIn, waistIn, hipIn, lengthIn, clothWidthIn]);

  const categoryLabelsBn: Record<'All' | AccessoryCategory, string> = {
    All: `সব এক্সেসরিজ (${ACCESSORIES_CATALOG.length})`,
    Elastics: 'ইলাস্টিক (৮ ধরন)',
    Labels: 'সব লেবেল ও হ্যাংট্যাগ',
    'Buttons & Snaps': 'বাটন, স্ন্যাপ ও হুক',
    Zippers: 'সব জিপার ও স্লাইডার',
    'Interlining & Padding': 'ফিউজিং, বকরম ও প্যাডিং',
    'Threads & Tapes': 'সুতা, মবিলন ও টেপ',
    Packaging: 'প্যাকেজিং ও ক্লিপ',
    'Tailor Tools': 'টেইলারিং টুলস ও স্কেল',
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 text-white p-5 sm:p-6 rounded-2xl border border-rose-900/50 shadow-xs space-y-2">
        <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-300">
          {lang === 'bn'
            ? 'ডামি ফিটিং · বডি মেজারমেন্ট · টেইলার্স মাস্টার কাটিং · ৩৮+ সম্পূর্ণ এক্সেসরিজ'
            : 'Dummy Fitting · Exact Tape Measurement · Master Tailoring · Full Trims & Accessories'}
        </div>
        <h2 className="text-lg sm:text-2xl font-black tracking-tight text-white">
          {lang === 'bn'
            ? 'টেইলার্স মাস্টার গাইড, ডামি ফিটিং, মেজারমেন্ট ও সব এক্সেসরিজ বই'
            : 'Master Tailor Guide, Dummy Fitting, Measurements & Accessories Hub'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {lang === 'bn'
            ? 'ডামিতে ফিটিং চেক, ফিতা ধরে নিখুঁত শরীরের মাপ নেওয়া, দর্জি/টেইলার্স কীভাবে জামা-ব্লাউজ-কামিজ-শার্ট-প্যান্ট-পাঞ্জাবি বানায় তার কাটিং সূত্র এবং ইলাস্টিক, লেবেল, বাটন, জিপার, বকরম ও প্যাকেজিংয়ের সব এক্সেসরিজ এক জায়গায় শিখুন।'
            : 'Master mannequin dummy fitting, exact body tape measuring, tailor shop formulas for blouse/shirt/pant/kameez/panjabi, and every garment trim & accessory.'}
        </p>
      </div>

      {/* Sub-Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <button
          type="button"
          onClick={() => setActiveSubTab('dummy-measure')}
          className={`px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'dummy-measure'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Shirt className="w-4 h-4" />
          <span>{lang === 'bn' ? '১. ডামি ফিটিং ও শরীরের মেজারমেন্ট' : '1. Dummy Fitting & Measurements'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('tailor-cutting')}
          className={`px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'tailor-cutting'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Scissors className="w-4 h-4" />
          <span>{lang === 'bn' ? '২. টেইলার্স ও সব পোশাক কাটিং (হিসাবসহ)' : '2. Tailor Shop & Master Cutting'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('accessories')}
          className={`px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'accessories'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>
            {lang === 'bn'
              ? `৩. সব এক্সেসরিজ ও ট্রিমস (${ACCESSORIES_CATALOG.length}টি)`
              : `3. All Accessories & Trims (${ACCESSORIES_CATALOG.length})`}
          </span>
        </button>
      </div>

      {/* TAB 1: DUMMY FITTING & BODY MEASUREMENTS */}
      {activeSubTab === 'dummy-measure' && (
        <div className="space-y-6">
          {/* 1A. Dummy Fitting 6 Golden Steps */}
          <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="text-[11px] font-mono font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
                {lang === 'bn' ? 'স্যাম্পল রুম ও বুটিক ডামি চেক' : 'Mannequin / Dress Form Fitting'}
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
                <Shirt className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                <span>
                  {lang === 'bn'
                    ? 'ডামিতে পোশাক পরিয়ে ফিটিং দেখার ৬টি গোল্ডেন নিয়ম'
                    : '6 Golden Rules of Garment Dummy / Dress Form Fitting'}
                </span>
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
              {DUMMY_FITTING_STEPS.map((st) => (
                <div
                  key={st.step}
                  className="p-4 rounded-xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-rose-600 text-white font-mono font-black text-xs flex items-center justify-center shrink-0">
                      {st.step}
                    </span>
                    <div>
                      <div className="font-extrabold text-slate-900 dark:text-white">{st.areaBn}</div>
                      <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">{st.areaEn}</div>
                    </div>
                  </div>
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                    <strong>{lang === 'bn' ? 'কী দেখবেন:' : 'Inspect:'}</strong> {st.checkRuleBn}
                  </p>
                  <div className="p-2 rounded-lg bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 text-[11px] text-rose-900 dark:text-rose-200">
                    <strong>{lang === 'bn' ? 'ভুল হলে ত্রুটি:' : 'Symptom:'}</strong> {st.defectIfWrongBn}
                  </div>
                  <div className="p-2 rounded-lg bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-[11px] text-emerald-900 dark:text-emerald-200">
                    <strong>{lang === 'bn' ? 'সমাধান:' : 'Fix:'}</strong> {st.fixActionBn}
                  </div>
                </div>
              ))}
            </div>

            {/* Common Dummy Defect Fixes */}
            <div className="pt-2 space-y-2.5">
              <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span>
                  {lang === 'bn'
                    ? 'ডামিতে সচরাচর দেখা ৪টি ফিট সমস্যা ও প্যাটার্নে সমাধান'
                    : '4 Common Dummy Fit Defects & Quick Pattern Corrections'}
                </span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {DUMMY_DEFECT_FIXES.map((df, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/60 space-y-1.5"
                  >
                    <div className="font-bold text-slate-900 dark:text-white">{df.symptomBn}</div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-300">
                      <strong>{lang === 'bn' ? 'কারণ:' : 'Cause:'}</strong> {df.causeBn}
                    </div>
                    <div className="text-[11px] text-indigo-800 dark:text-indigo-300 font-semibold">
                      <strong>{lang === 'bn' ? 'সমাধান:' : 'Pattern Fix:'}</strong> {df.patternFixBn}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 1B. Exact Tape Body Measurement Guide */}
          <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="text-[11px] font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                {lang === 'bn' ? 'ফিতা ধরে মাপ নেওয়ার নিয়ম' : 'Body & Garment Tape Measurement Rules'}
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
                <Ruler className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>
                  {lang === 'bn'
                    ? 'মানুষের শরীর ও স্যাম্পল থেকে নিখুঁত মেজারমেন্ট নেওয়ার ১০টি নিয়ম'
                    : '10 Essential Rules for Accurate Body & Garment Measurement'}
                </span>
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {BODY_MEASUREMENT_GUIDE.map((bm) => (
                <div
                  key={bm.num}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono font-black text-indigo-600 dark:text-indigo-400 text-xs mt-0.5">
                      {bm.num}
                    </span>
                    <div className="min-w-0">
                      <div className="font-extrabold text-slate-900 dark:text-white">{bm.nameBn}</div>
                      <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">{bm.nameEn}</div>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-700 dark:text-slate-200 leading-relaxed pl-6">
                    <strong>{lang === 'bn' ? 'ফিতা কোথায় ধরবেন:' : 'Placement:'}</strong> {bm.whereToHoldTapeBn}
                  </p>
                  <p className="text-[11px] text-emerald-800 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/30 p-2 rounded-lg ml-6 border border-emerald-200/70 dark:border-emerald-900/60">
                    <strong>{lang === 'bn' ? 'ঢিলা (Ease) ও কাটিং:' : 'Ease Rule:'}</strong> {bm.easeRuleBn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TAILOR SHOP WORKFLOW, CALCULATOR & MASTER CUTTING RECIPES */}
      {activeSubTab === 'tailor-cutting' && (
        <div className="space-y-6">
          {/* 2A. Interactive Tailor Cutting & Cloth Yardage Calculator */}
          <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-4 sm:p-5 rounded-2xl border border-indigo-800/70 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <div className="text-[11px] font-mono font-bold text-amber-300 uppercase tracking-wider">
                  {lang === 'bn' ? 'লাইভ টেইলার্স মাস্টার ক্যালকুলেটর' : 'Live Tailor Master Draft Calculator'}
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2 mt-0.5">
                  <Calculator className="w-4 h-4 text-emerald-400" />
                  <span>
                    {lang === 'bn'
                      ? 'ব্লাউজ, কামিজ, শার্ট ও প্যান্টের কাটিং ভাগ ও কাপড়ের হিসাব (ইঞ্চিতে)'
                      : 'Blouse, Kameez, Shirt & Pant Draft Formula + Cloth Calculator'}
                  </span>
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'blouse', label: 'ব্লাউজ' },
                    { id: 'kameez', label: 'কামিজ/কুর্তি' },
                    { id: 'shirt', label: 'শার্ট' },
                    { id: 'pant', label: 'প্যান্ট' },
                  ] as const
                ).map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      setCalcGarment(g.id);
                      if (g.id === 'blouse') setLengthIn(14.5);
                      if (g.id === 'kameez') setLengthIn(42);
                      if (g.id === 'shirt') setLengthIn(28.5);
                      if (g.id === 'pant') setLengthIn(40);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      calcGarment === g.id
                        ? 'bg-amber-400 text-slate-950 shadow-xs'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
              <label className="space-y-1">
                <span className="text-[11px] text-slate-300 font-semibold block">বুক / চেস্ট (ইঞ্চি)</span>
                <input
                  type="number"
                  value={chestIn}
                  onChange={(e) => setChestIn(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono font-bold tabular-nums outline-none focus:border-amber-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[11px] text-slate-300 font-semibold block">কোমর (ইঞ্চি)</span>
                <input
                  type="number"
                  value={waistIn}
                  onChange={(e) => setWaistIn(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono font-bold tabular-nums outline-none focus:border-amber-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[11px] text-slate-300 font-semibold block">হিপ (ইঞ্চি)</span>
                <input
                  type="number"
                  value={hipIn}
                  onChange={(e) => setHipIn(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono font-bold tabular-nums outline-none focus:border-amber-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[11px] text-slate-300 font-semibold block">তৈরি লম্বা (ইঞ্চি)</span>
                <input
                  type="number"
                  step="0.5"
                  value={lengthIn}
                  onChange={(e) => setLengthIn(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono font-bold tabular-nums outline-none focus:border-amber-400"
                />
              </label>
              <label className="space-y-1 col-span-2 sm:col-span-1">
                <span className="text-[11px] text-slate-300 font-semibold block">কাপড়ের বহর (পনা)</span>
                <select
                  value={clothWidthIn}
                  onChange={(e) => setClothWidthIn(Number(e.target.value) as 36 | 44 | 58)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono font-bold outline-none focus:border-amber-400"
                >
                  <option value={36}>৩৬" (সাধারণ সুতি)</option>
                  <option value={44}>৪৪" (মিডিয়াম বহর)</option>
                  <option value={58}>৫৮" (বড় পনা)</option>
                </select>
              </label>
            </div>

            <div className="bg-slate-950/70 border border-indigo-800/60 rounded-xl p-3.5 space-y-2.5">
              <div className="text-xs font-extrabold text-cyan-300">{tailorMath.titleBn}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {tailorMath.rows.map((r) => (
                  <div
                    key={r.labelBn}
                    className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between gap-2 text-[11px]"
                  >
                    <span className="text-slate-300">{r.labelBn}</span>
                    <span className="font-mono font-black text-amber-300 shrink-0 tabular-nums">{r.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2B. How a Tailor Shop Works (8 Steps) */}
          <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Wrench className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>
                {lang === 'bn'
                  ? 'একটি টেইলার্স বা দর্জি দোকান ধাপে ধাপে কীভাবে কাজ করে (৮টি ধাপ)'
                  : 'How a Master Tailor Shop Works Step-by-Step (8 Stages)'}
              </span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {TAILOR_WORKFLOW_STEPS.map((w) => (
                <div
                  key={w.step}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-[11px] flex items-center justify-center shrink-0">
                      {w.step}
                    </span>
                    <strong className="text-slate-900 dark:text-white leading-tight">{w.titleBn}</strong>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">{w.descBn}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 2C. Complete Garment Cutting & Sewing Manuals (Blouse, Kameez, Shirt, Pant, Panjabi, Petticoat) */}
          <div className="space-y-4">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Scissors className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              <span>
                {lang === 'bn'
                  ? 'সকল পোশাক বানানোর ফুল ডিটেলস (ব্লাউজ · কামিজ · শার্ট · প্যান্ট · পাঞ্জাবি · পেটিকোট/মেক্সি)'
                  : 'Complete Tailor Garment Recipes & Cutting Formulas'}
              </span>
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
              {TAILOR_GARMENT_RECIPES.map((rec) => (
                <div
                  key={rec.id}
                  className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3"
                >
                  <div className="border-b border-slate-100 dark:border-slate-800 pb-2.5">
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">{rec.garmentBn}</h4>
                    <div className="font-mono text-[10.5px] text-indigo-600 dark:text-indigo-400 font-bold">
                      {rec.garmentEn}
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-[11px] text-amber-950 dark:text-amber-200">
                    <strong>{lang === 'bn' ? 'কতটুকু কাপড় লাগে:' : 'Cloth Required:'}</strong> {rec.fabricRequiredBn}
                  </div>

                  <div className="space-y-1">
                    <div className="font-bold text-slate-800 dark:text-slate-100 text-[11px]">
                      {lang === 'bn' ? 'কাটিং সূত্র ও মাপ হিসাব:' : 'Draft & Cutting Formulas:'}
                    </div>
                    <ul className="space-y-1 text-[11px] text-slate-700 dark:text-slate-300">
                      {rec.cuttingFormulasBn.map((f, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="text-[11px] text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1.5">
                    <div>
                      <strong className="text-indigo-700 dark:text-indigo-300">অ্যালাউন্স ও বকরম/ফিউজিং:</strong>{' '}
                      {rec.allowancesAndInterliningBn}
                    </div>
                    <div>
                      <strong className="text-emerald-700 dark:text-emerald-300">সেলাইয়ের ধারাবাহিক ধাপ:</strong>{' '}
                      {rec.stitchingOrderBn}
                    </div>
                    <div>
                      <strong className="text-rose-700 dark:text-rose-300">প্রয়োজনীয় এক্সেসরিজ:</strong>{' '}
                      {rec.trimsNeededBn}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ALL ACCESSORIES & TRIMS ENCYCLOPEDIA + BUTTON LIGNE CHART */}
      {activeSubTab === 'accessories' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <Package className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    {lang === 'bn'
                      ? `সকল গার্মেন্টস ও টেইলার্স এক্সেসরিজ / ট্রিমস তালিকা (${filteredAccessories.length}টি)`
                      : `Complete Garments & Tailors Accessories Catalog (${filteredAccessories.length})`}
                  </span>
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {lang === 'bn'
                    ? 'ইলাস্টিক (৮ ধরন), লেবেল, বাটন-স্ন্যাপ, জিপার, ফিউজিং-বকরম, সুতা-মবিলন টেপ, প্যাকেজিং ও টেইলারিং টুলস'
                    : 'Filter or search across Elastics, Labels, Buttons, Zippers, Interlinings, Threads, Packaging & Tools'}
                </p>
              </div>

              <div className="relative w-full lg:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={accQuery}
                  onChange={(e) => setAccQuery(e.target.value)}
                  placeholder={lang === 'bn' ? 'খুঁজুন (ইলাস্টিক, লেবেল, জিপার)...' : 'Search trims...'}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-900 dark:text-white outline-none"
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(categoryLabelsBn) as ('All' | AccessoryCategory)[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setAccCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition cursor-pointer whitespace-nowrap ${
                    accCategory === cat
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {categoryLabelsBn[cat]}
                </button>
              ))}
            </div>

            {/* Accessories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {filteredAccessories.map((acc) => (
                <div
                  key={acc.id}
                  className="p-4 rounded-xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase text-emerald-700 dark:text-emerald-400">
                        {acc.category}
                      </span>
                      <h4 className="font-extrabold text-slate-900 dark:text-white text-xs sm:text-sm leading-snug">
                        {acc.nameBn}
                      </h4>
                      <div className="font-mono text-[10.5px] text-indigo-700 dark:text-indigo-300 font-semibold">
                        {acc.nameEn}
                      </div>
                    </div>
                  </div>

                  <div className="p-2 rounded-lg bg-slate-900 text-amber-200 font-mono text-[11px] leading-snug">
                    {acc.specAndSizes}
                  </div>

                  <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong>{lang === 'bn' ? 'কোথায় ব্যবহার হয়:' : 'Usage:'}</strong> {acc.whereUsedBn}
                  </p>

                  <div className="p-2 rounded-lg bg-emerald-50/80 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900 text-[11px] text-emerald-950 dark:text-emerald-200 leading-relaxed">
                    <strong>{lang === 'bn' ? 'কোয়ালিটি ও টিপস:' : 'QC Tip:'}</strong> {acc.qualityCheckBn}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Button Ligne (L) to MM Conversion Chart */}
          <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div>
              <div className="text-[11px] font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                {lang === 'bn' ? 'বাটন সাইজ চার্ট (১ Ligne = ০.৬৩৫ mm · ১ ইঞ্চি = ৪০L)' : 'Universal Button Ligne (L) Chart'}
              </div>
              <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
                <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>
                  {lang === 'bn'
                    ? 'বাটন কত Ligne (L) মানে কত মিলিমিটার (mm) ও কোন পোশাকে বসে?'
                    : 'Button Ligne (L) to mm & Garment Application'}
                </span>
              </h4>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
                  <tr>
                    <th className="p-2.5 font-bold">Ligne (L)</th>
                    <th className="p-2.5 font-bold">মিলিমিটার (mm)</th>
                    <th className="p-2.5 font-bold">ইঞ্চি (Inch)</th>
                    <th className="p-2.5 font-bold">কোন পোশাকে ব্যবহার হয়</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-[11px]">
                  {BUTTON_LIGNE_CHART.map((row) => (
                    <tr key={row.ligne} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="p-2.5 font-mono font-black text-indigo-700 dark:text-indigo-300 whitespace-nowrap">
                        {row.ligne}
                      </td>
                      <td className="p-2.5 font-mono font-bold text-slate-900 dark:text-white whitespace-nowrap tabular-nums">
                        {row.mm}
                      </td>
                      <td className="p-2.5 font-mono font-semibold text-emerald-700 dark:text-emerald-300 whitespace-nowrap tabular-nums">
                        {row.inch}
                      </td>
                      <td className="p-2.5 text-slate-700 dark:text-slate-300">{row.commonUseBn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
