import React from 'react';
import { Language } from '../utils/translations';
import {
  Layers,
  Cpu,
  Ruler,
  Palette,
  Compass,
  DraftingCompass,
  Scaling,
  Globe,
  Factory,
  ArrowRight,
  Spool,
  Grid3x3,
  Scissors,
  Stethoscope,
  Flame,
  Award,
  BookOpen,
  Scale,
  Calculator,
  Landmark,
  PhoneCall,
  Wrench,
} from 'lucide-react';

const UPLOADED_PHOTO_PREVIEWS = [
  {
    src: '/assets/aistudio/IMG_20261123_181127_960_b998bfd3.jpg',
    alt: 'JUKI DDL-7000A S7NB',
  },
  {
    src: '/assets/aistudio/IMG_20261123_184921_987_897f583c.jpg',
    alt: 'PEGASUS M952-52H',
  },
  {
    src: '/assets/aistudio/IMG_20261123_181118_386_a3f0b69a.jpg',
    alt: 'PEGASUS W662PCH-01G',
  },
  {
    src: '/assets/aistudio/IMG_20261123_184908_827_9f923fc5.jpg',
    alt: 'BROTHER HE-800C-3',
  },
  {
    src: '/assets/aistudio/IMG_20261123_184845_016_1e7816b6.jpg',
    alt: 'BROTHER KE-430HS-03',
  },
];

interface FloorBoardProps {
  lang: Language;
  onNavigateToPhotoSeriesTiming?: () => void;
  onNavigateToBuyerSpecs?: () => void;
  onNavigateToFabricGuide?: () => void;
  onNavigateToPrintEmbWash?: () => void;
  onNavigateToTechPackGuide?: () => void;
  onNavigateToConverter?: () => void;
  onNavigateToMachineNeedle?: () => void;
  onNavigateToGarmentsA2Z?: () => void;
  onNavigateToFactorySectors?: () => void;
  onNavigateToCareerBook?: () => void;
  onNavigateToHeritage?: () => void;
  onNavigateToBdBuyers?: () => void;
  onNavigateToLaborBuying?: () => void;
  onNavigateToTailorAccessories?: () => void;
}

export const FloorBoard: React.FC<FloorBoardProps> = ({
  lang,
  onNavigateToPhotoSeriesTiming,
  onNavigateToBuyerSpecs,
  onNavigateToFabricGuide,
  onNavigateToPrintEmbWash,
  onNavigateToTechPackGuide,
  onNavigateToConverter,
  onNavigateToMachineNeedle,
  onNavigateToGarmentsA2Z,
  onNavigateToFactorySectors,
  onNavigateToCareerBook,
  onNavigateToHeritage,
  onNavigateToBdBuyers,
  onNavigateToLaborBuying,
  onNavigateToTailorAccessories,
}) => {
  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Clean Top Home Intro Strip */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-4 sm:p-5 border border-indigo-900/50 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="text-[11px] font-mono text-indigo-300 font-semibold">
            {lang === 'bn'
              ? 'Smart Garments Academy · বাংলাদেশের সম্পূর্ণ গার্মেন্টস শিক্ষা ও ফ্লোর হাব'
              : 'Smart Garments Academy · Complete Bangladesh Apparel Engineering Hub'}
          </div>
          <h1 className="text-base sm:text-xl font-black tracking-tight text-white">
            {lang === 'bn'
              ? 'ফ্যাক্টরি সেক্টর, পদ-দায়িত্ব, বায়ার, সাইজ, মেশিন ও হিসাব এক জায়গায়'
              : 'All 25 Sectors, Career Book, Buyers, Sizes, Machines & Calculators'}
          </h1>
        </div>
        <div className="text-xs font-mono text-amber-300 font-bold shrink-0">
          {lang === 'bn'
            ? '২৫ সেক্টর · ৩৭ পদের বই · ২৮+ বায়ার · ০১–১০ টুলস'
            : '25 Sectors · 37 Roles · 28+ Buyers · 01–10 Tools'}
        </div>
      </div>

      {/* Featured 5 Uploaded Machine Series Complete Timing & Repair Card */}
      {onNavigateToPhotoSeriesTiming && (
        <button
          type="button"
          onClick={onNavigateToPhotoSeriesTiming}
          className="android-press group w-full bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-900/70 hover:border-indigo-500 dark:hover:border-indigo-500 rounded-2xl p-4 sm:p-5 shadow-xs hover:shadow-md transition-all text-left flex flex-col lg:flex-row lg:items-center justify-between gap-4 cursor-pointer"
        >
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
              <Wrench className="w-6 h-6" />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="text-[11px] font-mono font-bold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider">
                {lang === 'bn'
                  ? 'আপনার দেওয়া ৫টি ফটো মেশিন সিরিজের টাইমিং ও মেরামত গাইড (৪ ধাপের ফটো সহ)'
                  : 'Complete Timing & Repair Guide for All 5 Photo Machine Series (4-Zone Photos)'}
              </div>
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-snug">
                {lang === 'bn'
                  ? 'Juki DDL-7000A · Pegasus M952 / W662P · Brother HE-800C / KE-430HS · Jack ও Butterfly সিরিজ টাইমিং'
                  : 'Full Mechanical Step-by-Step Timing for Juki, Pegasus, Brother, Jack & Butterfly Series'}
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300">
                {lang === 'bn'
                  ? 'ধাপে ধাপে ফটোসহ নিডেল রাইজ (mm), হুক/লুপার গ্যাপ, স্ক্রু অ্যাডজাস্টমেন্ট ও UTT/UT3R/D222 নাইফ ঠিক করার নিয়ম'
                  : 'Step-by-step timing photos with mm needle rise, hook/looper gap, UTT/UT3R/D222 knife tuning & repair checklist'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center justify-between lg:justify-end gap-3 shrink-0">
            <div className="flex items-center -space-x-2">
              {UPLOADED_PHOTO_PREVIEWS.map((m) => (
                <img
                  key={m.alt}
                  src={m.src}
                  alt={m.alt}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-xl object-cover border-2 border-white dark:border-slate-900 shadow-xs"
                />
              ))}
            </div>
            <span className="px-3.5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold flex items-center gap-1.5 shrink-0 shadow-xs group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
              <Cpu className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'সব টাইমিং দেখুন' : 'View All Timings'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </button>
      )}

      {/* 1. Primary Highlighted Hubs (2x2 Balanced Grid on Desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {onNavigateToFactorySectors && (
          <button
            type="button"
            onClick={onNavigateToFactorySectors}
            className="android-press group w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 rounded-2xl p-4 sm:p-5 shadow-xs hover:shadow-md transition-all text-left flex flex-col justify-between gap-4 cursor-pointer"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <div
                className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform"
                style={{ backgroundColor: 'var(--theme-accent)' }}
              >
                <Factory className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {lang === 'bn'
                    ? '০১ – ২৫ পার্ট-টু-পার্ট ফ্যাক্টরি সেক্টর'
                    : '01 – 25 Part-to-Part Factory Sectors'}
                </div>
                <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug mt-0.5">
                  {lang === 'bn'
                    ? 'গার্মেন্টসের সব ২৫টি সেক্টর আইকন সহ শিখুন'
                    : 'All 25 Factory Sectors with Visual Icons'}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  {lang === 'bn'
                    ? 'স্পিনিং, নেট-নিটিং, ডাইং, স্যুইং, ফায়ার ফাইটার, সিকিউরিটি, HR অ্যাডমিন, চাইল্ড কেয়ার ও চিকিৎসা'
                    : 'Spinning, Net/Knit, Dyeing, Sewing, Fire, Security, HR Admin, Childcare & Medical'}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <span className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center justify-center">
                  <Spool className="w-3.5 h-3.5" />
                </span>
                <ArrowRight className="w-3 h-3 text-slate-400" />
                <span className="w-7 h-7 rounded-lg bg-cyan-50 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 flex items-center justify-center">
                  <Grid3x3 className="w-3.5 h-3.5" />
                </span>
                <ArrowRight className="w-3 h-3 text-slate-400" />
                <span className="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center">
                  <Scissors className="w-3.5 h-3.5" />
                </span>
                <ArrowRight className="w-3 h-3 text-slate-400" />
                <span className="w-7 h-7 rounded-lg bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300 flex items-center justify-center">
                  <Stethoscope className="w-3.5 h-3.5" />
                </span>
                <ArrowRight className="w-3 h-3 text-slate-400" />
                <span className="w-7 h-7 rounded-lg bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300 flex items-center justify-center">
                  <Flame className="w-3.5 h-3.5" />
                </span>
              </div>
              <span className="px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white text-xs font-bold flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                <span>{lang === 'bn' ? 'খুলুন' : 'Open'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>
        )}

        {onNavigateToCareerBook && (
          <button
            type="button"
            onClick={onNavigateToCareerBook}
            className="android-press group w-full bg-[#fffdf9] dark:bg-slate-900 border border-amber-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-600 rounded-2xl p-4 sm:p-5 shadow-xs hover:shadow-md transition-all text-left flex flex-col justify-between gap-4 cursor-pointer"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-mono font-bold text-amber-700 dark:text-amber-400">
                  {lang === 'bn'
                    ? '৮ অধ্যায় · ৩৭টি পদের সম্পূর্ণ বই'
                    : '8 Chapters · 37 Designations Book'}
                </div>
                <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug mt-0.5">
                  {lang === 'bn'
                    ? 'কার কোন পদ, কী কাজ, কী শিখবেন ও নিয়ম-কারণ বই'
                    : 'Ranks, Promotion Ladder, Work, Skills & Rules Book'}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  {lang === 'bn'
                    ? 'হেল্পার, অপারেটর, ক্লিনার, সুইপার, লোডার, ইনপুট, মেকানিক, প্যাটার্ন থেকে GM পর্যন্ত ইন্টারভিউ ও নিয়ম বই'
                    : 'Helper, Operator, Cleaner, Sweeper, Loader, Input, Mechanic, Pattern Master to GM with interview guides'}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-amber-100 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300">
                <Award className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'bn'
                    ? 'প্রমোশন সিঁড়ি + নিয়ম-কারণসহ'
                    : 'Promotion Path + Rules & Reasons'}
                </span>
              </div>
              <span className="px-3 py-1.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                <span>{lang === 'bn' ? 'বই পড়ুন' : 'Read Book'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>
        )}

        {onNavigateToConverter && (
          <button
            type="button"
            onClick={onNavigateToConverter}
            className="android-press group w-full bg-gradient-to-br from-emerald-600 via-teal-600 to-indigo-700 text-white rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md border border-emerald-500/50 transition-all text-left flex flex-col justify-between gap-4 cursor-pointer"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 text-amber-300 flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                <Calculator className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-mono font-bold text-amber-200 uppercase tracking-wider">
                  {lang === 'bn'
                    ? 'এক আইকনে সব হিসাব · ২৮+ ক্যালকুলেটর'
                    : 'All-in-One Calculator Hub · 28+ Tools'}
                </div>
                <h2 className="text-sm sm:text-base font-black text-white leading-snug mt-0.5">
                  {lang === 'bn'
                    ? 'গার্মেন্টসের সব হিসাব-নিকাশ ও গ্রেড-২ বেতন (৳১৬,৭০০ OT)'
                    : 'Every RMG, Costing, Quality & Grade-2 Salary Calculator'}
                </h2>
                <p className="text-[11px] sm:text-xs text-emerald-50/90 mt-1 leading-relaxed">
                  {lang === 'bn'
                    ? 'সুতা · কাপড় গজ/কেজি · মার্কার · নিটিং · বাটন · SMV/CM · AQL · ওয়াশ · বেতন/OT ও B2B L/C'
                    : 'Thread · Fabric · Marker · Bundle · FOB/SMV/CM · AQL · Wash · Salary/OT · B2B L/C'}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-white/15">
              <span className="text-[11px] font-mono font-bold text-emerald-100">
                {lang === 'bn' ? 'বাংলা ০–৯ ইনপুট সাপোর্ট' : 'Quick Floor Formulas'}
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-white text-emerald-900 text-xs font-extrabold flex items-center gap-1.5 shrink-0 shadow-xs group-hover:translate-x-0.5 transition-transform">
                <Calculator className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'সব ক্যালকুলেটর' : 'Open Hub'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>
        )}

        {onNavigateToHeritage && (
          <button
            type="button"
            onClick={onNavigateToHeritage}
            className="android-press group w-full bg-gradient-to-br from-rose-700 via-red-700 to-amber-700 text-white rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md border border-rose-500/60 transition-all text-left flex flex-col justify-between gap-4 cursor-pointer"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 text-amber-200 flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                <Landmark className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-mono font-bold text-amber-200 uppercase tracking-wider">
                  {lang === 'bn'
                    ? 'ইতিহাস · জরুরি হেল্পলাইন · ফায়ার/স্যাম্পল ফাইল · স্বাস্থ্য'
                    : 'BD RMG History · Emergency Numbers · Files · Health'}
                </div>
                <h2 className="text-sm sm:text-base font-black text-white leading-snug mt-0.5">
                  {lang === 'bn'
                    ? 'গার্মেন্টস ইতিহাস (রিয়াজ/দেশ · ১৩০ জন), জরুরি নম্বর (999/16357), ফায়ার ফাইল ও স্বাস্থ্য'
                    : 'BD RMG History (130 Pioneers), 999/16357/RSC, Fire Files, SPI & Health'}
                </h2>
                <p className="text-[11px] sm:text-xs text-rose-50/90 mt-1 leading-relaxed">
                  {lang === 'bn'
                    ? 'প্রথম কারখানা ও ১৩০ জনের শুরু · শিল্প পুলিশ · মেটাল/নিডেল/ফায়ার ফাইল · Standard of SPI ও পুষ্টি'
                    : '1978 Reaz & 1979 Desh · Industrial Police · 5 Master Files · SPI & Nutrition'}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-white/15">
              <span className="text-[11px] font-mono font-bold text-rose-100">
                {lang === 'bn' ? '১-ট্যাপ কল ও কপি সুবিধা' : '1-Tap Emergency Dial'}
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-white text-rose-900 text-xs font-extrabold flex items-center gap-1.5 shrink-0 shadow-xs group-hover:translate-x-0.5 transition-transform">
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'ইতিহাস ও নম্বর' : 'Open Section'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>
        )}
      </div>

      {/* 2. Organized Quick Directory (01 -> 08) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xs">
        <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-slate-100 leading-tight">
              {lang === 'bn'
                ? 'গার্মেন্টস গাইড, বায়ার, সাইজ ও ক্যালকুলেটর ডিরেক্টরি (০১ → ০৮)'
                : 'Garments Guides, Buyers & Calculators Directory (01 → 08)'}
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {lang === 'bn'
                ? 'প্রয়োজনীয় যেকোনো সেকশন ১ ক্লিকে খুলুন — প্রতিটি মডিউলে আইকন ও সহজ স্টেপ দেওয়া আছে'
                : 'Open any module in 1 click with clean icon navigation inside'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {onNavigateToBdBuyers && (
            <button
              type="button"
              onClick={onNavigateToBdBuyers}
              className="android-press group p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-sky-300 dark:hover:border-sky-600 hover:shadow-xs text-left transition-all flex flex-col gap-2.5 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-11 h-11 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Globe className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs font-bold tabular-nums text-sky-600 dark:text-sky-400">
                  ০১
                </span>
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2">
                  {lang === 'bn' ? 'বাংলাদেশ বায়ার ও চাহিদা' : 'BD Buyers & Demands'}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {lang === 'bn' ? '২৮+ বায়ার · FOB · AQL' : '28+ Buyers · FOB · AQL'}
                </div>
              </div>
            </button>
          )}

          {onNavigateToBuyerSpecs && (
            <button
              type="button"
              onClick={onNavigateToBuyerSpecs}
              className="android-press group p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-600 hover:shadow-xs text-left transition-all flex flex-col gap-2.5 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-11 h-11 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Scaling className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs font-bold tabular-nums text-amber-600 dark:text-amber-400">
                  ০২
                </span>
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2">
                  {lang === 'bn' ? 'সব সাইজ (৯ সিস্টেম)' : 'All Sizes (9 Systems)'}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {lang === 'bn' ? 'S–5XL · 98–176 · 10–18' : 'S–5XL · 98–176 · 10–18'}
                </div>
              </div>
            </button>
          )}

          {onNavigateToMachineNeedle && (
            <button
              type="button"
              onClick={onNavigateToMachineNeedle}
              className="android-press group p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow-xs text-left transition-all flex flex-col gap-2.5 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-11 h-11 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Cpu className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs font-bold tabular-nums text-indigo-600 dark:text-indigo-400">
                  ০৩
                </span>
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2">
                  {lang === 'bn' ? 'মেশিন, ফিট ও পার্টস' : 'Machines, Feet & Parts'}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {lang === 'bn' ? 'Juki · Brother · Jack · Butterfly' : 'Juki · Brother · Jack · Butterfly'}
                </div>
              </div>
            </button>
          )}

          {onNavigateToFabricGuide && (
            <button
              type="button"
              onClick={onNavigateToFabricGuide}
              className="android-press group p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-teal-300 dark:hover:border-teal-600 hover:shadow-xs text-left transition-all flex flex-col gap-2.5 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-11 h-11 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs font-bold tabular-nums text-teal-600 dark:text-teal-400">
                  ০৪
                </span>
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2">
                  {lang === 'bn' ? '১৬ কাপড়ের নাম ও ছবি' : '16 Fabrics & Photos'}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {lang === 'bn' ? 'GSM · শিলি SPI · নিডেল' : 'GSM · Stitch SPI · Needle'}
                </div>
              </div>
            </button>
          )}

          {onNavigateToPrintEmbWash && (
            <button
              type="button"
              onClick={onNavigateToPrintEmbWash}
              className="android-press group p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-pink-300 dark:hover:border-pink-600 hover:shadow-xs text-left transition-all flex flex-col gap-2.5 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-11 h-11 rounded-xl bg-pink-100 dark:bg-pink-950 text-pink-700 dark:text-pink-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Palette className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs font-bold tabular-nums text-pink-600 dark:text-pink-400">
                  ০৫
                </span>
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2">
                  {lang === 'bn' ? 'প্রিন্ট, এমব্রয়ডারি ও ওয়াশ' : 'Print, Emb & Wash'}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {lang === 'bn' ? '৩৮ কৌশল · ছবি ও QC' : '38 Techniques · QC Guide'}
                </div>
              </div>
            </button>
          )}

          {onNavigateToTechPackGuide && (
            <button
              type="button"
              onClick={onNavigateToTechPackGuide}
              className="android-press group p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-cyan-300 dark:hover:border-cyan-600 hover:shadow-xs text-left transition-all flex flex-col gap-2.5 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-11 h-11 rounded-xl bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <DraftingCompass className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs font-bold tabular-nums text-cyan-600 dark:text-cyan-400">
                  ০৬
                </span>
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2">
                  {lang === 'bn' ? 'স্যাম্পল CAD ও টেক প্যাক (ছবি-কমেন্টস)' : 'Sample CAD & Tech Pack'}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {lang === 'bn' ? 'টেক প্যাক ছবি · কমেন্টস · অ্যালাউন্স' : 'Tech Pack · Comments · SA'}
                </div>
              </div>
            </button>
          )}

          {onNavigateToConverter && (
            <button
              type="button"
              onClick={onNavigateToConverter}
              className="android-press group p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-600 hover:shadow-xs text-left transition-all flex flex-col gap-2.5 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Ruler className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                  ০৭
                </span>
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2">
                  {lang === 'bn' ? 'সব গার্মেন্টস ক্যালকুলেটর (২৮+)' : 'All RMG Calculators (28+)'}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {lang === 'bn' ? 'মার্কার · AQL · CM · বেতন · L/C' : 'Marker · AQL · CM · Pay · L/C'}
                </div>
              </div>
            </button>
          )}

          {onNavigateToGarmentsA2Z && (
            <button
              type="button"
              onClick={onNavigateToGarmentsA2Z}
              className="android-press group p-3.5 rounded-xl bg-slate-900 dark:bg-indigo-700 hover:bg-slate-800 dark:hover:bg-indigo-600 border border-slate-900 dark:border-indigo-500 text-white text-left transition-all flex flex-col gap-2.5 cursor-pointer shadow-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-11 h-11 rounded-xl bg-white/15 text-amber-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Compass className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs font-bold tabular-nums text-amber-300">
                  ০৮
                </span>
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold leading-snug line-clamp-2">
                  {lang === 'bn' ? 'গার্মেন্টস এ টু জেড (A–Z)' : 'Garments A–Z Manual'}
                </div>
                <div className="text-[11px] text-slate-300 truncate mt-0.5">
                  {lang === 'bn' ? '১১০+ সব পোশাকের নাম · ছবি' : '110+ Garments · Photos · SOP'}
                </div>
              </div>
            </button>
          )}
        </div>

        {/* 09 & 10 Featured Pair: Labor/Audits + Tailors, Dummy Fitting & Accessories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          {onNavigateToTailorAccessories && (
            <button
              type="button"
              onClick={onNavigateToTailorAccessories}
              className="android-press group w-full bg-gradient-to-r from-rose-50/90 via-white to-amber-50/80 dark:from-rose-950/35 dark:via-slate-900 dark:to-amber-950/30 border border-rose-200 dark:border-rose-900/60 hover:border-rose-400 dark:hover:border-rose-600 rounded-2xl p-4 sm:p-5 text-left transition-all flex flex-col justify-between gap-3.5 cursor-pointer shadow-2xs hover:shadow-sm"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                  <Scissors className="w-6 h-6" />
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="text-xs font-mono font-bold text-rose-700 dark:text-rose-400">
                    {lang === 'bn'
                      ? '০৯ · টেইলার্স আইকন · ডামি ফিটিং · মেজারমেন্ট · ৩৭+ এক্সেসরিজ'
                      : '09 · Tailors Hub · Dummy Fit · Measurements · 37+ Trims'}
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                    {lang === 'bn'
                      ? 'টেইলার্স মাস্টার (ব্লাউজ/কামিজ/শার্ট/প্যান্ট), ডামি ফিটিং, বডি মাপ ও ইলাস্টিক-লেবেল-জিপার সব এক্সেসরিজ'
                      : 'Master Tailor Formulas, Dummy Fitting, Tape Measurement & Full Trims Encyclopedia'}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lang === 'bn'
                      ? 'ডামি চেক · ১৬ বডি মাপ · ব্লাউজ/কামিজ/শার্ট/প্যান্ট কাটিং ক্যালকুলেটর · ইলাস্টিক (৮ ধরন), লেবেল, বাটন (Ligne), জিপার, বকরম ও টুলস'
                      : 'Dummy check, tape points, cutting calculator & Elastics, Labels, Buttons, Zippers, Buckram & Tailor tools'}
                  </p>
                </div>
              </div>
              <div className="flex justify-end">
                <span className="px-3.5 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <span>{lang === 'bn' ? 'টেইলার্স ও এক্সেসরিজ খুলুন' : 'Open Tailor Hub'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          )}

          {onNavigateToLaborBuying && (
            <button
              type="button"
              onClick={onNavigateToLaborBuying}
              className="android-press group w-full bg-gradient-to-r from-emerald-50/90 via-white to-indigo-50/80 dark:from-emerald-950/35 dark:via-slate-900 dark:to-indigo-950/35 border border-emerald-200 dark:border-emerald-900/60 hover:border-emerald-400 dark:hover:border-emerald-600 rounded-2xl p-4 sm:p-5 text-left transition-all flex flex-col justify-between gap-3.5 cursor-pointer shadow-2xs hover:shadow-sm"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                  <Scale className="w-6 h-6" />
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                    {lang === 'bn'
                      ? '১০ · বাংলাদেশ শ্রম আইন · বায়িং হাউজ ১৬ পদ · ১২ অডিট (RSC) ও ট্যাক্স'
                      : '10 · BD Labor Law · Buying House 16 Roles · 12 Audits & Tax'}
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                    {lang === 'bn'
                      ? 'শ্রম আইন (OT/ছুটি), বায়িং হাউজের ১৬ পদ · ডিজাইনার · কান্ট্রি ম্যানেজার, বায়ার ধরা ও ১২ অডিট (RSC/ট্যাক্স)'
                      : 'Labor Law + OT, Buying House 16 Roles · Designer · Country Manager, Buyer Acquisition & 12 Audits'}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lang === 'bn'
                      ? 'ওভারটাইম ক্যালকুলেটর, বায়িং হাউজের ১৬ পদ (কান্ট্রি ম্যানেজার, ফ্যাশন ডিজাইনার, GPQ), ১০ ধাপে অর্ডার, ১২ অডিট ও TIN/BIN/বন্ড'
                      : 'OT calculator, Buying House 16 roles (Country Manager, Fashion Designer, GPQ), 10-step PO/L/C, 12 audits & e-TIN/BIN/Bond'}
                  </p>
                </div>
              </div>
              <div className="flex justify-end">
                <span className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <span>{lang === 'bn' ? 'গাইড খুলুন' : 'Open Guide'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          )}
        </div>
      </div>

      {/* Inspirational Note from Creator: মোঃ আসাদুল ইসলাম */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-5 sm:p-6 border border-indigo-800/70 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex items-center gap-3.5">
            <div className="w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden border-2 border-amber-300/60 bg-slate-800 shrink-0 shadow-md">
              <img
                src="/assets/aistudio/FB_IMG_1795445357431_32d1e876.jpg"
                alt={
                  lang === 'bn'
                    ? 'সুন্দর পোশাক সুন্দর বাংলাদেশ — প্রেরণামূলক ফ্লোর ছবি'
                    : 'Inspirational Garment Floor Portrait — Beautiful Garments, Beautiful Bangladesh'
                }
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <span className="text-[11px] font-mono font-bold text-amber-300 uppercase tracking-wider block">
                {lang === 'bn'
                  ? 'সবার জন্য নির্মাতার প্রেরণামূলক বার্তা'
                  : 'An Inspiring Note from the Creator'}
              </span>
              <h3 className="text-sm sm:text-base font-extrabold text-white">
                {lang === 'bn'
                  ? 'মোঃ আসাদুল ইসলাম · স্যাম্পল সেকশন কর্মী'
                  : 'Md. Asadul Islam · Sample Room Worker'}
              </h3>
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-indigo-100 leading-relaxed font-medium">
          {lang === 'bn'
            ? '“আসসালামু আলাইকুম ও ভালোবাসা রইল গার্মেন্টস ও টেক্সটাইল পরিবারের প্রতিটি মানুষের জন্য। আমার নাম মোঃ আসাদুল ইসলাম—আমি নিজে গার্মেন্টসের স্যাম্পল সেকশনে কাজ করি। অ্যাপ বানানো বা কোডিংয়ের ব্যাপারে আমি ছিলাম একদমই নতুন, বলতে গেলে কিছুই পারতাম না। তবুও শুধু এই বিশ্বাস আর ভালোবাসা থেকে—আমার মতো ফ্লোরে কাজ করা ভাই-বোন ও নতুন শিখতে আসা মানুষদের একটু উপকার হোক, সবার হাতে সব হিসাব-নিকাশ, নিয়ম-কানুন আর কাজের শিক্ষা সহজে পৌঁছে যাক—এই ইচ্ছা নিয়েই অনেক কষ্ট, রাত জাগা আর চেষ্টার পর আজকের এই Smart Garments Academy অ্যাপটি তৈরি করেছি। মনে রাখবেন, কেউ জন্ম থেকে সব শিখে আসে না; মনোযোগ, ধৈর্য আর সৎ চেষ্টা থাকলে একসময় কঠিন কাজও সহজ হয়ে যায়। আপনারা সবাই মন দিয়ে শিখুন, নিজের দক্ষতা বাড়ান এবং এগিয়ে যান—সবার জন্য রইল আন্তরিক দোয়া ও শুভকামনা।”'
            : '“Greetings and heartfelt respect to everyone in the Garments & Textile family. My name is Md. Asadul Islam, and I work in a garment factory Sample Section. When I started, I knew nothing about coding or building software—I was completely new. Yet with deep love for my fellow factory workers and a strong desire to put every practical calculation, factory rule, and career guide in one place, I built Smart Garments Academy through relentless effort and determination. Nobody starts knowing everything—stay curious, keep learning with patience and sincerity, and no skill is beyond your reach. Wishing growth, respect, and success to all of you.”'}
        </p>
      </div>
    </div>
  );
};
