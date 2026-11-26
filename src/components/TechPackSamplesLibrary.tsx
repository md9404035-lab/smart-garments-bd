import React, { useState, useMemo } from 'react';
import {
  SAMPLE_TECH_PACK_FILES,
  TECH_PACK_ALLOWANCE_CHART,
  BUYER_COMMENT_PHRASEBOOK,
  SampleTechPackFile,
} from '../data/techPackSamplesAndComments';
import {
  COUNTRY_BUYER_TECHPACK_STANDARDS,
  TECH_PACK_DOCUMENT_SHEETS,
  BuyerCountryRegion,
} from '../data/countryTechPackSheets';
import { Language } from '../utils/translations';
import {
  FileText,
  ZoomIn,
  X,
  Scissors,
  Ruler,
  MessageSquareText,
  AlertTriangle,
  CheckCircle2,
  Wrench,
  Search,
  Layers,
  Sparkles,
  Globe,
  ClipboardList,
  PackageCheck,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface TechPackSamplesLibraryProps {
  lang: Language;
}

export const TechPackSamplesLibrary: React.FC<TechPackSamplesLibraryProps> = ({ lang }) => {
  const [selectedCountry, setSelectedCountry] = useState<'All' | BuyerCountryRegion>('All');
  const [selectedCategory, setSelectedCategory] = useState<'All' | SampleTechPackFile['category']>('All');
  const [selectedFileId, setSelectedFileId] = useState<string>(SAMPLE_TECH_PACK_FILES[0].id);
  const [showCountryRules, setShowCountryRules] = useState<boolean>(true);
  const [commentCategory, setCommentCategory] = useState<string>('All');
  const [commentQuery, setCommentQuery] = useState('');
  const [zoomedPhoto, setZoomedPhoto] = useState<{ url: string; title: string; subtitle?: string } | null>(null);

  const filteredFiles = useMemo(() => {
    return SAMPLE_TECH_PACK_FILES.filter((f) => {
      const catOk = selectedCategory === 'All' || f.category === selectedCategory;
      const doc = TECH_PACK_DOCUMENT_SHEETS[f.id];
      const countryOk = selectedCountry === 'All' || (doc && doc.countryGroup === selectedCountry);
      return catOk && countryOk;
    });
  }, [selectedCategory, selectedCountry]);

  const activeFile = useMemo(
    () => filteredFiles.find((f) => f.id === selectedFileId) || filteredFiles[0] || SAMPLE_TECH_PACK_FILES[0],
    [filteredFiles, selectedFileId]
  );

  const activeDoc = TECH_PACK_DOCUMENT_SHEETS[activeFile.id];

  const filteredComments = useMemo(() => {
    const q = commentQuery.trim().toLowerCase();
    return BUYER_COMMENT_PHRASEBOOK.filter((c) => {
      const catOk = commentCategory === 'All' || c.category === commentCategory;
      if (!q) return catOk;
      return (
        catOk &&
        (c.phraseEn.toLowerCase().includes(q) ||
          c.phraseBn.toLowerCase().includes(q) ||
          c.sampleActionBn.toLowerCase().includes(q))
      );
    });
  }, [commentCategory, commentQuery]);

  return (
    <div className="space-y-6">
      {/* Header Strip */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-5 sm:p-6 rounded-2xl border border-indigo-900/60 shadow-xs space-y-2">
        <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-300">
          {lang === 'bn'
            ? 'বিভিন্ন দেশের আসল টেক প্যাক সিস্টেম · ছবি দেখে গার্মেন্টস তৈরি · অ্যালাউন্স ও কমেন্টস'
            : 'International Buyer Tech Pack Sheets · Construction Callouts · BOM · Allowances & Comments'}
        </div>
        <h3 className="text-lg sm:text-xl font-black tracking-tight text-white">
          {lang === 'bn'
            ? `বিদেশি বায়াররা যেভাবে আসল টেক প্যাক লেখে (${SAMPLE_TECH_PACK_FILES.length}টি দেশের ও পোশাকের ফাইল)`
            : `Real Buyer Tech Pack Sheets Across Countries (${SAMPLE_TECH_PACK_FILES.length} Garment Styles)`}
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {lang === 'bn'
            ? 'ইউরোপ (H&M, Zara, M&S, C&A), আমেরিকা (Levi’s, Nike, Carter’s, Target) ও জাপানের (Uniqlo) বায়াররা টেক প্যাকে কীভাবে ছবি, ১–২–৩–৪ সেলাই কলআউট, BOM, ইঞ্চি/সেমি অ্যালাউন্স এবং ফিট কমেন্টস লেখে তা দেখে পুরো পোশাক তৈরি করা শিখুন।'
            : 'Learn how European, American, British, German, and Japanese buyers structure real Tech Pack sheets—raw specs, numbered construction callouts, BOM trims, seam allowances, and buyer comments.'}
        </p>
      </div>

      {/* SECTION 0: HOW DIFFERENT COUNTRIES WRITE TECH PACKS */}
      <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <button
          type="button"
          onClick={() => setShowCountryRules((p) => !p)}
          className="w-full flex items-center justify-between gap-2 text-left cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <div>
              <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                {lang === 'bn'
                  ? '০. কোন দেশের বায়ার কীভাবে টেক প্যাক লেখে? (ইউরোপ · আমেরিকা · জাপান · ব্যাকপ্যাক/আউটডোর)'
                  : '0. How Different Countries Write Buyer Tech Packs (EU · USA · Japan · Outdoor/Bags)'}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'মাপ (ইঞ্চি বনাম সেমি/মিমি), টলারেন্স, স্টিচ কোড ও সেফটি নিয়মের পার্থক্য জানুন'
                  : 'Compare Inch vs cm/mm units, tolerances, ISO/ASTM stitch codes, and compliance rules'}
              </p>
            </div>
          </div>
          <span className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
            {showCountryRules ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </button>

        {showCountryRules && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            {COUNTRY_BUYER_TECHPACK_STANDARDS.map((std) => (
              <div
                key={std.id}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2"
              >
                <div className="font-extrabold text-slate-900 dark:text-white text-xs sm:text-sm">
                  {lang === 'bn' ? std.flagAndTitleBn : std.flagAndTitleEn}
                </div>
                <div className="font-mono text-[10.5px] font-bold text-indigo-700 dark:text-indigo-300">
                  {std.majorBuyers}
                </div>
                <ul className="space-y-1 text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
                  <li>• <strong>{lang === 'bn' ? 'মাপের একক:' : 'Units:'}</strong> {std.unitSystemBn}</li>
                  <li>• <strong>{lang === 'bn' ? 'টলারেন্স:' : 'Tolerance:'}</strong> {std.toleranceRuleBn}</li>
                  <li>• <strong>{lang === 'bn' ? 'স্টিচ কোড:' : 'Stitch Code:'}</strong> {std.stitchCodeSystemBn}</li>
                  <li>• <strong>{lang === 'bn' ? 'সেফটি নিয়ম:' : 'Safety:'}</strong> {std.safetyAndComplianceBn}</li>
                </ul>
                <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900 text-[11px] text-emerald-900 dark:text-emerald-200">
                  <strong>{lang === 'bn' ? 'স্যাম্পল রুম টিপস:' : 'Sample Tip:'}</strong> {std.sampleManKeyRuleBn}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SECTION 1: SAMPLE TECH PACK FILES SELECTOR */}
      <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>
                  {lang === 'bn'
                    ? `১. ছবিসহ দেশের ও পোশাকের টেক প্যাক ফাইল দেখুন (${filteredFiles.length}টি)`
                    : `1. Select Country & Garment Tech Pack Sheet (${filteredFiles.length})`}
                </span>
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'যেকোনো পোশাকের ফটো কার্ডে ক্লিক করলে বায়ারের আসল টেক প্যাক শিট, ১–৪ সেলাই কলআউট, BOM, অ্যালাউন্স ও কমেন্টস খুলবে'
                  : 'Click any photo file card to inspect its buyer Tech Pack sheet, construction callouts, BOM, allowances & comments'}
              </p>
            </div>

            {/* Country Filter Pills */}
            <div className="flex flex-wrap gap-1 bg-indigo-50/80 dark:bg-indigo-950/40 p-1 rounded-xl border border-indigo-200/70 dark:border-indigo-900">
              {(['All', 'Europe / UK', 'USA / America', 'Japan / Asia'] as const).map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => {
                    setSelectedCountry(region);
                    const match = SAMPLE_TECH_PACK_FILES.find((f) => {
                      const catOk = selectedCategory === 'All' || f.category === selectedCategory;
                      const doc = TECH_PACK_DOCUMENT_SHEETS[f.id];
                      const countryOk = region === 'All' || (doc && doc.countryGroup === region);
                      return catOk && countryOk;
                    });
                    if (match) setSelectedFileId(match.id);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer whitespace-nowrap ${
                    selectedCountry === region
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-indigo-900 dark:text-indigo-200 hover:bg-white/70 dark:hover:bg-slate-800'
                  }`}
                >
                  {region === 'All'
                    ? lang === 'bn'
                      ? 'সব দেশ'
                      : 'All Countries'
                    : region === 'Europe / UK'
                    ? lang === 'bn'
                      ? 'ইউরোপ ও UK'
                      : 'Europe / UK'
                    : region === 'USA / America'
                    ? lang === 'bn'
                      ? 'আমেরিকা (USA)'
                      : 'USA'
                    : lang === 'bn'
                    ? 'জাপান'
                    : 'Japan'}
                </button>
              ))}
            </div>
          </div>

          {/* Garment Category Filter */}
          <div className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl w-fit">
            {(['All', 'Knit', 'Woven / Denim', 'Outerwear / Formal', 'Kids'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  const firstMatch = SAMPLE_TECH_PACK_FILES.find((f) => {
                    const catOk = cat === 'All' || f.category === cat;
                    const doc = TECH_PACK_DOCUMENT_SHEETS[f.id];
                    const countryOk = selectedCountry === 'All' || (doc && doc.countryGroup === selectedCountry);
                    return catOk && countryOk;
                  });
                  if (firstMatch) setSelectedFileId(firstMatch.id);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat === 'All'
                  ? lang === 'bn'
                    ? `সব ফাইল (${SAMPLE_TECH_PACK_FILES.length})`
                    : `All (${SAMPLE_TECH_PACK_FILES.length})`
                  : cat === 'Knit'
                  ? lang === 'bn'
                    ? 'নিটওয়্যার ও স্পোর্টস'
                    : 'Knit & Sports'
                  : cat === 'Woven / Denim'
                  ? lang === 'bn'
                    ? 'ওভেন, ডেনিম ও ওয়ার্কওয়্যার'
                    : 'Woven & Denim'
                  : cat === 'Outerwear / Formal'
                  ? lang === 'bn'
                    ? 'জ্যাকেট ও ব্লেজার'
                    : 'Outer/Suit'
                  : lang === 'bn'
                  ? 'কিডস'
                  : 'Kids'}
              </button>
            ))}
          </div>
        </div>

        {/* File Picker Grid */}
        {filteredFiles.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
            {lang === 'bn'
              ? 'এই দেশ ও ক্যাটাগরির মিল পাওয়া যায়নি। "সব দেশ" বা "সব ফাইল" নির্বাচন করুন।'
              : 'No matching style for this filter combination. Reset country or category filter.'}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {filteredFiles.map((file) => {
              const isSelected = file.id === activeFile.id;
              const doc = TECH_PACK_DOCUMENT_SHEETS[file.id];
              return (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => setSelectedFileId(file.id)}
                  className={`group rounded-xl border p-2 text-left transition flex flex-col gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 dark:bg-indigo-950/90 text-white border-indigo-500 ring-2 ring-indigo-500/25 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800/70 text-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-slate-950">
                    <img
                      src={file.imageUrl}
                      alt={lang === 'bn' ? file.garmentNameBn : file.garmentNameEn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded bg-slate-950/85 text-amber-300 font-mono text-[9.5px] font-bold">
                      {file.styleCode}
                    </span>
                  </div>
                  <div className="min-w-0 px-0.5">
                    {doc && (
                      <div
                        className={`text-[10px] font-bold truncate ${
                          isSelected ? 'text-emerald-300' : 'text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        {lang === 'bn' ? doc.countryLabelBn : doc.countryLabelEn}
                      </div>
                    )}
                    <div
                      className={`text-[10px] font-mono font-bold truncate mt-0.5 ${
                        isSelected ? 'text-cyan-300' : 'text-indigo-600 dark:text-indigo-400'
                      }`}
                    >
                      {file.buyer}
                    </div>
                    <div className="text-[11px] font-extrabold leading-snug line-clamp-2 mt-0.5">
                      {lang === 'bn' ? file.garmentNameBn : file.garmentNameEn}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Active Tech Pack Detailed Inspector */}
        <div className="border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden bg-slate-50/40 dark:bg-slate-950/40">
          {/* Top Tech Pack File Sheet Header */}
          <div className="bg-slate-900 text-white p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-4">
              <button
                type="button"
                onClick={() =>
                  setZoomedPhoto({
                    url: activeFile.imageUrl,
                    title: lang === 'bn' ? activeFile.garmentNameBn : activeFile.garmentNameEn,
                    subtitle: `${activeFile.buyer} · ${activeFile.styleCode} · ${activeFile.baseSize}`,
                  })
                }
                className="group relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-slate-700 bg-black cursor-pointer block"
              >
                <img
                  src={activeFile.imageUrl}
                  alt={lang === 'bn' ? activeFile.garmentNameBn : activeFile.garmentNameEn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <span className="absolute bottom-2 right-2 px-2 py-1 rounded-md bg-slate-950/85 text-white text-[10px] font-bold flex items-center gap-1">
                  <ZoomIn className="w-3 h-3 text-amber-300" />
                  {lang === 'bn' ? 'ফটো বড় করুন' : 'Zoom'}
                </span>
              </button>
            </div>

            <div className="md:col-span-8 space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                {activeDoc && (
                  <>
                    <span className="text-emerald-300 font-bold font-sans">
                      {lang === 'bn' ? activeDoc.countryLabelBn : activeDoc.countryLabelEn}
                    </span>
                    <span className="text-slate-500">·</span>
                  </>
                )}
                <span className="text-amber-300 font-bold">{activeFile.buyer}</span>
                <span className="text-slate-500">·</span>
                <span className="text-cyan-300 font-bold">{activeFile.styleCode}</span>
                <span className="text-slate-500">·</span>
                <span className="text-indigo-300 font-bold">{activeFile.sampleStage}</span>
              </div>
              <h4 className="text-base sm:text-lg font-black text-white leading-snug">
                {lang === 'bn' ? activeFile.garmentNameBn : activeFile.garmentNameEn}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">
                    {lang === 'bn' ? 'বেস সাইজ (Base Size)' : 'Base Size'}
                  </span>
                  <span className="font-mono font-bold text-white">{activeFile.baseSize}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">
                    {lang === 'bn' ? 'কাপড় ও GSM (Fabric Spec)' : 'Fabric & GSM'}
                  </span>
                  <span className="font-semibold text-indigo-200">
                    {lang === 'bn' ? activeFile.fabricSpecBn : activeFile.fabricSpecEn}
                  </span>
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-indigo-950/70 border border-indigo-800/70 space-y-1">
                <div>
                  <strong className="text-amber-300">{lang === 'bn' ? 'মেশিন ও SPI:' : 'Machine & SPI:'}</strong>{' '}
                  <span className="text-slate-200">{activeFile.machineAndSpiBn}</span>
                </div>
                <div>
                  <strong className="text-emerald-300">{lang === 'bn' ? 'শ্রিঙ্কেজ অ্যালাউন্স:' : 'Shrinkage:'}</strong>{' '}
                  <span className="text-emerald-100">{activeFile.shrinkageNoteBn}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-5 space-y-5 text-xs">
            {/* AUTHENTIC BUYER TECH PACK DOCUMENT BLOCK + NUMBERED CALLOUTS */}
            {activeDoc && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <h5 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <ClipboardList className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                    <span>
                      {lang === 'bn'
                        ? 'আসল বায়ার টেক প্যাক শিট হেডার (যেভাবে বিদেশ থেকে আসে)'
                        : 'Original Buyer Tech Pack Cover Spec Sheet (English Format)'}
                    </span>
                  </h5>
                  <pre className="p-3.5 rounded-xl bg-slate-950 text-cyan-200 border border-slate-800 font-mono text-[10.5px] sm:text-[11px] leading-relaxed overflow-x-auto whitespace-pre">
                    {activeDoc.rawTechPackHeaderEn}
                  </pre>
                </div>

                {/* Construction Callouts ① ② ③ ④ (How the garment is actually sewn from the Tech Pack photo) */}
                <div className="space-y-2.5">
                  <h5 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Wrench className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span>
                      {lang === 'bn'
                        ? 'ছবি দেখে পুরো পোশাক সেলাইয়ের ১→৪ কলআউট নির্দেশনা (English Callout → বাংলা)'
                        : 'Photo Construction Callouts ①→④ (Step-by-Step Garment Assembly)'}
                    </span>
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeDoc.constructionSteps.map((st) => (
                      <div
                        key={st.stepNum}
                        className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1.5"
                      >
                        <div className="flex items-start gap-2">
                          <span className="text-sm font-black text-indigo-600 dark:text-indigo-400 shrink-0 leading-none mt-0.5">
                            {st.stepNum}
                          </span>
                          <div className="font-mono text-[11px] font-bold text-slate-900 dark:text-indigo-200 leading-snug">
                            {st.calloutEn}
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed pl-5 border-l-2 border-indigo-200 dark:border-indigo-800">
                          {st.meaningBn}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* BOM & Trims Placement Table */}
                <div className="space-y-2.5">
                  <h5 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <PackageCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>
                      {lang === 'bn'
                        ? 'BOM (কাপড়, সুতা, বাটন/জিপার ও লেবেল বসার স্থান)'
                        : 'Bill of Materials (BOM & Label Placement)'}
                    </span>
                  </h5>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                    <table className="w-full text-left border-collapse text-[11px]">
                      <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
                        <tr>
                          <th className="p-2.5 font-bold">{lang === 'bn' ? 'উপকরণ (Item)' : 'Item'}</th>
                          <th className="p-2.5 font-bold">{lang === 'bn' ? 'বায়ারের লেখা স্পেক (English)' : 'Buyer BOM Spec'}</th>
                          <th className="p-2.5 font-bold">{lang === 'bn' ? 'পোশাকে বসার স্থান (বাংলা)' : 'Placement'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {activeDoc.bomSpecs.map((b, i) => (
                          <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                            <td className="p-2.5 align-top min-w-[140px]">
                              <div className="font-bold text-slate-900 dark:text-white">{b.itemBn}</div>
                              <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">{b.itemEn}</div>
                            </td>
                            <td className="p-2.5 align-top font-mono font-semibold text-indigo-700 dark:text-indigo-300 min-w-[210px]">
                              {b.specEn}
                            </td>
                            <td className="p-2.5 align-top text-slate-700 dark:text-slate-300 min-w-[180px]">
                              {b.placementBn}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* A. Tech Pack Allowance Notes (English + বাংলা) */}
            <div className="space-y-2.5">
              <h5 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Scissors className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>
                  {lang === 'bn'
                    ? 'ক) টেক প্যাকে লেখা সেলাই ও অ্যালাউন্স নোট (English → বাংলা ব্যাখ্যা)'
                    : 'A) Tech Pack Allowance Notes (English → Bengali)'}
                </span>
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeFile.allowances.map((al, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-mono text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                          {al.locationEn}
                        </div>
                        <div className="font-bold text-slate-900 dark:text-white">
                          {al.locationBn}
                        </div>
                      </div>
                      <span className="font-mono font-black text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800 shrink-0 tabular-nums">
                        {al.allowanceValue}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {al.meaningBn}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* B. POM Measurements & Cut Size Allowance Table */}
            <div className="space-y-2.5">
              <h5 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Ruler className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>
                  {lang === 'bn'
                    ? 'খ) টেক প্যাক মেজারমেন্ট (POM), টলারেন্স ও কাটিং অ্যালাউন্স হিসাব'
                    : 'B) Buyer POM Specs, Tolerance & Cut Allowance Notes'}
                </span>
              </h5>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
                    <tr>
                      <th className="p-2.5 font-bold">{lang === 'bn' ? 'মেজারমেন্ট স্থান (English & বাংলা)' : 'Measurement Point'}</th>
                      <th className="p-2.5 font-bold whitespace-nowrap">{lang === 'bn' ? 'বায়ার স্পেক' : 'Buyer Spec'}</th>
                      <th className="p-2.5 font-bold whitespace-nowrap">{lang === 'bn' ? 'টলারেন্স (±)' : 'Tol'}</th>
                      <th className="p-2.5 font-bold">{lang === 'bn' ? 'প্যাটার্নে কাটিং ও অ্যালাউন্স নোট' : 'Pattern Cut Allowance Note'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {activeFile.pomSpecs.map((p, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="p-2.5 align-top min-w-[180px]">
                          <div className="font-mono font-bold text-indigo-700 dark:text-indigo-300">{p.pomEn}</div>
                          <div className="font-semibold text-slate-900 dark:text-slate-100">{p.pomBn}</div>
                        </td>
                        <td className="p-2.5 align-top font-mono font-extrabold text-slate-900 dark:text-white whitespace-nowrap tabular-nums">
                          {p.specCm}
                        </td>
                        <td className="p-2.5 align-top font-mono font-bold text-amber-700 dark:text-amber-300 whitespace-nowrap tabular-nums">
                          {p.tolerance}
                        </td>
                        <td className="p-2.5 align-top text-slate-700 dark:text-slate-300 min-w-[200px] leading-snug">
                          {p.cutAllowanceNoteBn}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* C. Buyer Sample Fit Comments (English & Bengali Action Guide) */}
            <div className="space-y-2.5">
              <h5 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                <MessageSquareText className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                <span>
                  {lang === 'bn'
                    ? 'গ) বায়ারের আসল ফিট ও স্যাম্পল কমেন্টস (ইংরেজি + বাংলা অর্থ ও স্যাম্পল রুমের করণীয়)'
                    : 'C) Real Buyer Fit & Sample Comments (English + Bengali Actions)'}
                </span>
              </h5>
              <div className="space-y-3">
                {activeFile.buyerComments.map((bc, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border space-y-2 ${
                      bc.status === 'Approved'
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-900'
                        : bc.status === 'Critical'
                        ? 'bg-rose-50/70 dark:bg-rose-950/25 border-rose-200 dark:border-rose-900'
                        : 'bg-amber-50/70 dark:bg-amber-950/25 border-amber-200 dark:border-amber-900'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                        {bc.status === 'Approved' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        ) : (
                          <AlertTriangle
                            className={`w-4 h-4 shrink-0 ${
                              bc.status === 'Critical' ? 'text-rose-600 dark:text-rose-400' : 'text-amber-600 dark:text-amber-400'
                            }`}
                          />
                        )}
                        <span>{lang === 'bn' ? `${bc.areaBn} (${bc.areaEn})` : bc.areaEn}</span>
                      </div>
                      <span
                        className={`text-[10px] font-mono font-extrabold px-2 py-0.5 rounded border ${
                          bc.status === 'Approved'
                            ? 'bg-emerald-600 text-white border-emerald-500'
                            : bc.status === 'Critical'
                            ? 'bg-rose-600 text-white border-rose-500'
                            : 'bg-amber-500 text-slate-950 border-amber-400'
                        }`}
                      >
                        {bc.status === 'Approved'
                          ? lang === 'bn'
                            ? 'অনুমোদিত (APPROVED)'
                            : 'APPROVED'
                          : bc.status === 'Critical'
                          ? lang === 'bn'
                            ? 'জরুরি সংশোধন (CRITICAL)'
                            : 'CRITICAL'
                          : lang === 'bn'
                          ? 'সামান্য পরিবর্তন (ADJUST)'
                          : 'ADJUST'}
                      </span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-900 text-indigo-100 font-mono text-[11px] leading-relaxed">
                      {bc.commentEn}
                    </div>
                    <p className="font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                      {bc.commentBn}
                    </p>
                    <div className="p-2.5 rounded-lg bg-white/85 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 flex items-start gap-2 text-[11px] text-slate-800 dark:text-slate-200">
                      <Wrench className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-indigo-700 dark:text-indigo-300">
                          {lang === 'bn' ? 'ফ্লোরে করণীয়:' : 'Floor Action:'}
                        </strong>{' '}
                        {bc.floorActionBn}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: COMPLETE TECH PACK ALLOWANCES CHART (INCHES -> MM/CM -> BANGLA USE) */}
      <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3.5">
        <div>
          <div className="text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
            {lang === 'bn' ? '২. টেক প্যাক অ্যালাউন্স (Allowance) শেখার সম্পূর্ণ চার্ট' : '2. Universal Seam & Shrinkage Allowance Chart'}
          </div>
          <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
            <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>
              {lang === 'bn'
                ? 'টেক প্যাকে লেখা ১/১৬", ১/৪", ৩/৮", ১/২", ১" এবং শ্রিঙ্কেজ অ্যালাউন্স বলতে কতটুকু বোঝায়?'
                : 'Decoding Seam, Hem & Shrinkage Allowances in Tech Packs'}
            </span>
          </h4>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="p-2.5 font-bold">{lang === 'bn' ? 'ইংরেজি টেক প্যাক নাম' : 'English Spec Name'}</th>
                <th className="p-2.5 font-bold whitespace-nowrap">{lang === 'bn' ? 'ইঞ্চি (Inch)' : 'Inch'}</th>
                <th className="p-2.5 font-bold whitespace-nowrap">{lang === 'bn' ? 'মিলি/সেমি (mm/cm)' : 'Metric'}</th>
                <th className="p-2.5 font-bold">{lang === 'bn' ? 'বাংলা অর্থ ও কোন অংশে ব্যবহার হয়' : 'Bengali Meaning & Usage'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-[11px]">
              {TECH_PACK_ALLOWANCE_CHART.map((row) => (
                <tr key={row.codeEn} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="p-2.5 align-top font-mono font-bold text-indigo-700 dark:text-indigo-300 min-w-[160px]">
                    {row.codeEn}
                  </td>
                  <td className="p-2.5 align-top font-mono font-black text-slate-900 dark:text-white whitespace-nowrap tabular-nums">
                    {row.inch}
                  </td>
                  <td className="p-2.5 align-top font-mono font-bold text-emerald-700 dark:text-emerald-300 whitespace-nowrap tabular-nums">
                    {row.cmMm}
                  </td>
                  <td className="p-2.5 align-top min-w-[230px]">
                    <div className="font-bold text-slate-900 dark:text-slate-100">{row.bnTitle}</div>
                    <div className="text-slate-600 dark:text-slate-300 mt-0.5">{row.whereUsedBn}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* SECTION 3: 18 BUYER FIT & TECH PACK COMMENTS PHRASEBOOK (ENGLISH -> BANGLA + ACTION) */}
      <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>
                {lang === 'bn'
                  ? `৩. বায়ারের কমন টেক প্যাক ও ফিট কমেন্টস ডিকশনারি (${filteredComments.length}টি)`
                  : `3. Buyer Tech Pack & Fit Comment Phrasebook (${filteredComments.length})`}
              </span>
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {lang === 'bn'
                ? 'বায়ার ইংরেজিতে যা লেখে তা খুঁজুন — সাথে সাথে বাংলা মানে ও প্যাটার্ন/স্যাম্পলে করণীয় দেখুন'
                : 'Search any English buyer comment phrase to read its Bengali translation and required pattern fix'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={commentQuery}
                onChange={(e) => setCommentQuery(e.target.value)}
                placeholder={lang === 'bn' ? 'কমেন্ট খুঁজুন (chest, collar, SA)...' : 'Search comment...'}
                className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-900 dark:text-white outline-none w-48 sm:w-56"
              />
            </div>
            <select
              value={commentCategory}
              onChange={(e) => setCommentCategory(e.target.value)}
              className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 outline-none"
            >
              <option value="All">{lang === 'bn' ? 'সব ধরন (১৮)' : 'All Categories'}</option>
              <option value="Fit & Measurement">{lang === 'bn' ? 'ফিট ও মেজারমেন্ট' : 'Fit & Measurement'}</option>
              <option value="Seam & Allowance">{lang === 'bn' ? 'সিম ও অ্যালাউন্স' : 'Seam & Allowance'}</option>
              <option value="Collar & Neck">{lang === 'bn' ? 'কলার ও গলা' : 'Collar & Neck'}</option>
              <option value="Wash & Defect">{lang === 'bn' ? 'ওয়াশ ও ত্রুটি' : 'Wash & Defect'}</option>
              <option value="Approval">{lang === 'bn' ? 'অনুমোদন (Approval)' : 'Approval'}</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {filteredComments.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2"
            >
              <div className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                {item.category}
              </div>
              <div className="p-2 rounded-lg bg-slate-900 text-amber-200 font-mono text-[11px] leading-snug">
                “{item.phraseEn}”
              </div>
              <div className="font-bold text-slate-900 dark:text-white leading-relaxed">
                {item.phraseBn}
              </div>
              <div className="text-[11px] text-emerald-900 dark:text-emerald-200 bg-emerald-50/80 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900 p-2 rounded-lg leading-relaxed">
                <strong>{lang === 'bn' ? 'করণীয়:' : 'Action:'}</strong> {item.sampleActionBn}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Photo Zoom Lightbox */}
      {zoomedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoomedPhoto(null)}
        >
          <div
            className="max-w-2xl w-full bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-800">
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-white truncate">{zoomedPhoto.title}</h4>
                {zoomedPhoto.subtitle && (
                  <p className="text-xs text-slate-300 truncate">{zoomedPhoto.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setZoomedPhoto(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer shrink-0"
                aria-label="Close zoom"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[75vh] overflow-hidden">
              <img
                src={zoomedPhoto.url}
                alt={zoomedPhoto.title}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[75vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
