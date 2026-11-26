import React, { useState } from 'react';
import {
  EMBROIDERY_PRINT_WASH_CATALOG,
  GUIDE_SHOWCASES,
  EmbroideryPrintWashItem,
  GuideMediaCategory,
} from '../data/embroideryPrintWashCatalog';
import { Language } from '../utils/translations';
import {
  Palette,
  Sparkles,
  Droplets,
  Search,
  Copy,
  Check,
  Maximize2,
  X,
  AlertTriangle,
  ShieldCheck,
  Layers,
  ArrowRight,
  Cpu,
} from 'lucide-react';

interface PrintEmbWashGuideProps {
  lang: Language;
  onJumpToFabricGuide?: () => void;
  onJumpToMachineNeedle?: () => void;
}

export const PrintEmbWashGuide: React.FC<PrintEmbWashGuideProps> = ({
  lang,
  onJumpToFabricGuide,
  onJumpToMachineNeedle,
}) => {
  const [category, setCategory] = useState<GuideMediaCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<EmbroideryPrintWashItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const embCount = EMBROIDERY_PRINT_WASH_CATALOG.filter((i) => i.category === 'embroidery').length;
  const prtCount = EMBROIDERY_PRINT_WASH_CATALOG.filter((i) => i.category === 'printing').length;
  const wshCount = EMBROIDERY_PRINT_WASH_CATALOG.filter((i) => i.category === 'wash').length;

  const categories: {
    id: GuideMediaCategory;
    bn: string;
    en: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'all',
      bn: `সব (${EMBROIDERY_PRINT_WASH_CATALOG.length})`,
      en: `All (${EMBROIDERY_PRINT_WASH_CATALOG.length})`,
      icon: <Layers className="w-3.5 h-3.5" />,
    },
    {
      id: 'embroidery',
      bn: `এমব্রয়ডারি (${embCount} প্রকার)`,
      en: `Embroidery (${embCount})`,
      icon: <Sparkles className="w-3.5 h-3.5 text-pink-600 dark:text-pink-400" />,
    },
    {
      id: 'printing',
      bn: `প্রিন্টিং (${prtCount} প্রকার)`,
      en: `Printing (${prtCount})`,
      icon: <Palette className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />,
    },
    {
      id: 'wash',
      bn: `গার্মেন্টস ওয়াশ (${wshCount} প্রকার)`,
      en: `Garment Wash (${wshCount})`,
      icon: <Droplets className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />,
    },
  ];

  const filteredItems = EMBROIDERY_PRINT_WASH_CATALOG.filter((item) => {
    const matchesCat = category === 'all' || item.category === category;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.nameBn.toLowerCase().includes(q) ||
      item.nameEn.toLowerCase().includes(q) ||
      item.appearanceBn.toLowerCase().includes(q) ||
      item.fabricsSuitedBn.toLowerCase().includes(q) ||
      item.technicalSpecBn.toLowerCase().includes(q) ||
      item.rejectCausesBn.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const handleCopyItem = (item: EmbroideryPrintWashItem) => {
    const text = `${item.nameBn} (${item.nameEn})
ধরন: ${lang === 'bn' ? item.appearanceBn : item.appearanceEn}
কাপড়: ${lang === 'bn' ? item.fabricsSuitedBn : item.fabricsSuitedEn}
সেটআপ/টেকনিক: ${lang === 'bn' ? item.technicalSpecBn : item.technicalSpecEn}
QC স্ট্যান্ডার্ড: ${lang === 'bn' ? item.qualityCheckBn : item.qualityCheckEn}
রিজেক্ট কারণ: ${lang === 'bn' ? item.rejectCausesBn : item.rejectCausesEn}`;
    navigator.clipboard.writeText(text);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const getCategoryMeta = (cat: EmbroideryPrintWashItem['category']) => {
    switch (cat) {
      case 'embroidery':
        return {
          labelBn: 'এমব্রয়ডারি',
          labelEn: 'Embroidery',
          bar: 'bg-gradient-to-r from-pink-500 to-rose-600',
          text: 'text-pink-700 dark:text-pink-300',
          border: 'border-pink-200 dark:border-pink-900/70',
        };
      case 'printing':
        return {
          labelBn: 'প্রিন্টিং',
          labelEn: 'Printing',
          bar: 'bg-gradient-to-r from-violet-500 to-purple-600',
          text: 'text-violet-700 dark:text-violet-300',
          border: 'border-violet-200 dark:border-violet-900/70',
        };
      case 'wash':
        return {
          labelBn: 'ওয়াশ',
          labelEn: 'Wash',
          bar: 'bg-gradient-to-r from-cyan-500 to-sky-600',
          text: 'text-cyan-700 dark:text-cyan-300',
          border: 'border-cyan-200 dark:border-cyan-900/70',
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Studio Banner */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-pink-400">
            {lang === 'bn'
              ? `১২ প্রকার এমব্রয়ডারি · ১৪ প্রকার প্রিন্টিং · ১২ প্রকার ওয়াশ (মোট ৩৮টি)`
              : '12 Embroidery · 14 Printing · 12 Garment Wash Types (38 Total)'}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            {lang === 'bn'
              ? 'কোন এমব্রয়ডারি কেমন, কোন প্রিন্ট কত প্রকার ও গার্মেন্টস ওয়াশ গাইড'
              : 'Complete Embroidery, Printing & Garment Wash Visual Encyclopedia'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {lang === 'bn'
              ? 'স্যাম্পল রুম ও কোয়ালিটি টিমের জন্য ফ্ল্যাট, সাটিন, ৩ডি পাফ, অ্যাপ্লিক, চেনিল, সিকুইন, শিফলি থেকে প্লাস্টিসল, রাবার, HD, ডিসচার্জ, সাব্লিমেশন, DTF এবং এনজাইম-স্টোন-অ্যাসিড-পিপি-লেজার ওয়াশ—সবকিছুর ছবি, মেস/নিডেল/টেম্পারেচার ও রিজেক্ট সমাধান।'
              : 'Inspect every embroidery stitch, screen/digital print process, and denim/fleece garment wash with curing specs, backing setup, QC tolerances, and common defect prevention.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {onJumpToFabricGuide && (
            <button
              type="button"
              onClick={onJumpToFabricGuide}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Layers className="w-4 h-4 text-teal-400" />
              <span>{lang === 'bn' ? '১৬ কাপড়ের ছবি ও সিম কেস' : 'Fabrics & Photos'}</span>
            </button>
          )}
          {onJumpToMachineNeedle && (
            <button
              type="button"
              onClick={onJumpToMachineNeedle}
              className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Cpu className="w-4 h-4" />
              <span>{lang === 'bn' ? 'মেশিন ও নিডেল গাইড' : 'Machine & Needle'}</span>
            </button>
          )}
        </div>
      </div>

      {/* 6 Studio Macro Visual Showcase Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {GUIDE_SHOWCASES.map((sc) => {
          const isSelectedCat = category === sc.category;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => setCategory(sc.category)}
              className={`group rounded-2xl border overflow-hidden text-left bg-white dark:bg-slate-900 transition shadow-xs hover:shadow-md cursor-pointer flex flex-col ${
                isSelectedCat
                  ? 'border-indigo-500 ring-2 ring-indigo-500/20'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="relative aspect-16/10 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img
                  src={sc.imageUrl}
                  alt={sc.titleBn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-3.5 pt-8">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300 block">
                    {sc.category.toUpperCase()}
                  </span>
                  <h3 className="text-sm font-bold text-white leading-snug">
                    {lang === 'bn' ? sc.titleBn : sc.titleEn}
                  </h3>
                </div>
              </div>
              <div className="p-3 space-y-1 text-xs flex-1">
                <p className="font-semibold text-slate-800 dark:text-slate-100">
                  {lang === 'bn' ? sc.subtitleBn : sc.subtitleEn}
                </p>
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {lang === 'bn' ? sc.highlightsBn : sc.highlightsEn}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              lang === 'bn'
                ? 'খুঁজুন: পাফ, চেনিল, প্লাস্টিসল, DTF, সাব্লিমেশন, এনজাইম...'
                : 'Search puff, chenille, plastisol, DTF, enzyme, laser...'
            }
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-x-auto no-scrollbar">
          {categories.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat.icon}
                <span>{lang === 'bn' ? cat.bn : cat.en}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Encyclopedia Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 p-10 rounded-xl border border-slate-200 dark:border-slate-800 text-center space-y-2">
          <Palette className="w-8 h-8 text-slate-300 mx-auto" />
          <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
            {lang === 'bn' ? 'কোনো প্রিন্ট/এমব্রয়ডারি/ওয়াশ পাওয়া যায়নি' : 'No matching items found'}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setSearchQuery('');
            }}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            {lang === 'bn' ? 'সব ৩৮টি আইটেম দেখুন' : 'Show all 38 techniques'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const meta = getCategoryMeta(item.category);
            const isCopied = copiedId === item.id;
            return (
              <article
                key={item.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between transition hover:shadow-md"
              >
                <div className={`h-1 w-full ${meta.bar}`} />

                {/* Macro Photo */}
                <div className="relative aspect-16/10 bg-slate-100 dark:bg-slate-800 overflow-hidden group">
                  <img
                    src={item.imageUrl}
                    alt={item.nameBn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-3.5 pt-8 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono text-amber-300 font-semibold block truncate">
                        {lang === 'bn' ? `${meta.labelBn} · ${item.shortTagBn}` : `${meta.labelEn} · ${item.shortTagEn}`}
                      </span>
                      <h3 className="text-sm font-bold text-white leading-snug line-clamp-1">
                        {lang === 'bn' ? item.nameBn : item.nameEn}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      aria-label={lang === 'bn' ? 'বিস্তারিত দেখুন' : 'Inspect details'}
                      className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white backdrop-blur-xs shrink-0 transition"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Body */}
                <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between text-xs">
                  <div className="space-y-2.5">
                    <div>
                      <span className={`font-bold block mb-0.5 ${meta.text}`}>
                        {lang === 'bn' ? 'কেমন হয় / চেনার উপায়:' : 'Appearance & Type:'}
                      </span>
                      <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                        {lang === 'bn' ? item.appearanceBn : item.appearanceEn}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                      <span className="font-bold text-slate-900 dark:text-slate-100 block mb-0.5">
                        {lang === 'bn' ? 'কোন কাপড়ে চলে:' : 'Suited Fabrics:'}
                      </span>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        {lang === 'bn' ? item.fabricsSuitedBn : item.fabricsSuitedEn}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                      <span className="font-bold text-indigo-700 dark:text-indigo-400 block mb-0.5">
                        {lang === 'bn' ? 'মেশিন, মেস / নিডেল / তাপমাত্রা:' : 'Technical Setup:'}
                      </span>
                      <p className="font-mono text-[11px] text-slate-800 dark:text-slate-200 leading-relaxed">
                        {lang === 'bn' ? item.technicalSpecBn : item.technicalSpecEn}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-[11px]">
                      <div className="flex items-start gap-1.5 text-emerald-800 dark:text-emerald-300">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>
                          <strong>QC: </strong>
                          {lang === 'bn' ? item.qualityCheckBn : item.qualityCheckEn}
                        </span>
                      </div>
                      <div className="flex items-start gap-1.5 text-rose-800 dark:text-rose-300">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                        <span>
                          <strong>{lang === 'bn' ? 'রিজেক্ট ঝুঁকি: ' : 'Reject Risk: '}</strong>
                          {lang === 'bn' ? item.rejectCausesBn : item.rejectCausesEn}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyItem(item)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold transition flex items-center gap-1.5"
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isCopied
                          ? lang === 'bn'
                            ? 'কপি হয়েছে'
                            : 'Copied'
                          : lang === 'bn'
                          ? 'তথ্য কপি'
                          : 'Copy'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition flex items-center gap-1"
                    >
                      <span>{lang === 'bn' ? 'পূর্ণ গাইড' : 'Full Guide'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Quick Reject-Prevention Matrix Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {lang === 'bn'
              ? 'ফ্লোর সুপারভাইজার ও QC শর্ট-গাইড: কোথায় কী চেক করলে রিজেক্ট হবে না'
              : 'Floor & QC Supervisor Anti-Reject Checklist'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'bn'
              ? 'কাটিং, প্রিন্টিং, এমব্রয়ডারি, স্যুইং, ওয়াশ ও মেজারমেন্ট QC—প্রতিটি ধাপের জরুরি সতর্কতা'
              : 'Essential inspection checkpoints across Cutting, Printing, Embroidery, Sewing, Wash & QC'}
          </p>
        </div>
        <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="p-3 whitespace-nowrap">{lang === 'bn' ? 'সেকশন' : 'Department'}</th>
                <th className="p-3 whitespace-nowrap">{lang === 'bn' ? 'কখন রিজেক্ট হয়?' : 'Main Reject Cause'}</th>
                <th className="p-3">{lang === 'bn' ? 'প্রতিরোধ ও সমাধান' : 'Prevention Standard'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              <tr>
                <td className="p-3 font-bold text-blue-700 dark:text-blue-400 whitespace-nowrap">কাটিং (Cutting)</td>
                <td className="p-3">কাপড়ে ছিদ্র, বাউইং, শেড অমিল, শ্রিঙ্কেজ বাদ</td>
                <td className="p-3">৪-পয়েন্ট ফ্যাব্রিক চেক, ডাই-লট ম্যাচিং এবং ওয়াশ/সাব্লিমেশন শ্রিঙ্কেজ এলাউন্স (+২% থেকে +৬%) প্যাটার্নে যোগ করুন।</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-violet-700 dark:text-violet-400 whitespace-nowrap">প্রিন্টিং (Printing)</td>
                <td className="p-3">ওয়াশে প্রিন্ট ফেটে যাওয়া বা রং উঠে যাওয়া</td>
                <td className="p-3">প্লাস্টিসল/রাবার ১৬০°C ওভেনে পুরো কিউর করুন; পলিয়েস্টারে অ্যান্টি-ব্লিড আন্ডারবেস এবং নাইলনে সিলিকন কালি দিন।</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-pink-700 dark:text-pink-400 whitespace-nowrap">এমব্রয়ডারি (Embroidery)</td>
                <td className="p-3">পাকারিং (কাপড় কুঁকড়ে যাওয়া), ববিন ওঠা, নিডেল কাট</td>
                <td className="p-3">নিটে Cut-away 60 GSM ব্যাকিং, বলপয়েন্ট #11 SES নিডেল, এবং ডাবল আন্ডারলে দিয়ে ১/৩ ববিন টেনশন সেট করুন।</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-amber-700 dark:text-amber-400 whitespace-nowrap">স্যুইং (Sewing)</td>
                <td className="p-3">সিম কেস / পাকারিং, স্কিপ স্টিচ, কাপড়ে হোল</td>
                <td className="p-3">কাপড় অনুযায়ী ববিন কেস স্ক্রু ও টপ টেনশন ব্যালান্স রাখুন, বলপয়েন্ট নিডেল ব্যবহার করুন ও ডিফারেনশিয়াল ফিড ঠিক রাখুন।</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-cyan-700 dark:text-cyan-400 whitespace-nowrap">ওয়াশ (Wash)</td>
                <td className="p-3">অতিরিক্ত শ্রিঙ্কেজ, টুইস্ট, ছোপ বা ইলাস্টেন নষ্ট</td>
                <td className="p-3">রিন্স/ব্লিচ/PP-এর পর মেটাবাইসালফাইটে নিউট্রালাইজ করুন, এনজাইম ৮০°C-এ Kill করুন ও RFD স্যাম্পলে প্রাক-শ্রিঙ্কেজ দিন।</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-purple-700 dark:text-purple-400 whitespace-nowrap">মেজারমেন্ট QC</td>
                <td className="p-3">টলারেন্সের বাইরে মাপ (±0.5 সেমি বেশি)</td>
                <td className="p-3">প্রতিটি POM টেপে মেপে রিজেক্ট বা পাশ নিশ্চিত করুন—ফেইল হলে কারণসহ সরাসরি রিজেক্ট লিস্টে পাঠান।</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Full Detail Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-16/10 bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.nameBn}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close modal"
                className="absolute top-3 right-3 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5">
                <span className="text-xs font-mono text-amber-300 font-semibold block">
                  {lang === 'bn' ? selectedItem.shortTagBn : selectedItem.shortTagEn}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  {lang === 'bn' ? selectedItem.nameBn : selectedItem.nameEn}
                </h3>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-4 text-xs sm:text-sm">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
                  {lang === 'bn' ? 'কেমন দেখতে ও ধরন' : 'Appearance & Purpose'}
                </span>
                <p className="text-slate-800 dark:text-slate-100 leading-relaxed text-xs">
                  {lang === 'bn' ? selectedItem.appearanceBn : selectedItem.appearanceEn}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1">
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
                    {lang === 'bn' ? 'কোন কাপড়ে উপযোগী' : 'Best Fabric Pairing'}
                  </span>
                  <p className="font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                    {lang === 'bn' ? selectedItem.fabricsSuitedBn : selectedItem.fabricsSuitedEn}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/70 space-y-1">
                  <span className="text-[11px] font-bold text-indigo-700 dark:text-indigo-400 block">
                    {lang === 'bn' ? 'মেশিন, মেস / নিডেল / কেমিক্যাল সেটআপ' : 'Technical Specifications'}
                  </span>
                  <p className="font-mono text-slate-900 dark:text-slate-100 leading-relaxed">
                    {lang === 'bn' ? selectedItem.technicalSpecBn : selectedItem.technicalSpecEn}
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/70 flex items-start gap-2.5 text-xs text-emerald-950 dark:text-emerald-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block mb-0.5">
                    {lang === 'bn' ? 'QC ও ওয়াশ টেস্ট স্ট্যান্ডার্ড:' : 'QC & Wash Fastness Check:'}
                  </strong>
                  <span>{lang === 'bn' ? selectedItem.qualityCheckBn : selectedItem.qualityCheckEn}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/70 flex items-start gap-2.5 text-xs text-rose-950 dark:text-rose-200">
                <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block mb-0.5">
                    {lang === 'bn' ? 'কী কারণে রিজেক্ট হয় ও সমাধান:' : 'Common Reject Triggers & Fixes:'}
                  </strong>
                  <span>{lang === 'bn' ? selectedItem.rejectCausesBn : selectedItem.rejectCausesEn}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
