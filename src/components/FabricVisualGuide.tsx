import React, { useState } from 'react';
import { FABRIC_CATALOG, FabricCatalogItem, FabricVisualCategory } from '../data/fabricCatalog';
import { Language } from '../utils/translations';
import {
  Layers,
  Search,
  Scissors,
  Cpu,
  AlertTriangle,
  Copy,
  Check,
  Maximize2,
  X,
  Shirt,
  ArrowRight,
  Image as ImageIcon,
  Ruler,
} from 'lucide-react';

interface FabricVisualGuideProps {
  lang: Language;
  onJumpToMachineNeedle?: () => void;
  onJumpToCalculator?: () => void;
}

export const FabricVisualGuide: React.FC<FabricVisualGuideProps> = ({
  lang,
  onJumpToMachineNeedle,
  onJumpToCalculator,
}) => {
  const [category, setCategory] = useState<FabricVisualCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFabric, setSelectedFabric] = useState<FabricCatalogItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const categories: { id: FabricVisualCategory; bn: string; en: string }[] = [
    { id: 'all', bn: `সব কাপড় (${FABRIC_CATALOG.length})`, en: `All (${FABRIC_CATALOG.length})` },
    { id: 'knit', bn: 'নিট (টি-শার্ট / পোলো / রিব / লাইক্রা)', en: 'Knitwear' },
    { id: 'woven', bn: 'ওভেন (শার্ট / লিনেন / চিনো / ফ্ল্যানেল)', en: 'Woven' },
    { id: 'denim', bn: 'ডেনিম / জিন্স', en: 'Denim' },
    { id: 'heavy', bn: 'ফ্লিস / কর্ডুরয় / পাফার / উল', en: 'Heavy & Winter' },
    { id: 'delicate', bn: 'শিফন / জর্জেট / সিল্ক / লেস', en: 'Delicate / Lace' },
  ];

  const filteredFabrics = FABRIC_CATALOG.filter((item) => {
    const matchesCat = category === 'all' || item.category === category;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.nameBn.toLowerCase().includes(q) ||
      item.nameEn.toLowerCase().includes(q) ||
      item.garmentsMadeBn.toLowerCase().includes(q) ||
      item.garmentsMadeEn.toLowerCase().includes(q) ||
      item.compositionBn.toLowerCase().includes(q) ||
      item.stitchStyleBn.toLowerCase().includes(q) ||
      item.seamCaseBn.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const handleCopySpec = (item: FabricCatalogItem) => {
    const text = `${item.nameBn} / ${item.nameEn}
Weight: ${item.weightGsm} | SPI: ${item.spiRange}
Garments: ${lang === 'bn' ? item.garmentsMadeBn : item.garmentsMadeEn}
Machine: ${lang === 'bn' ? item.machineBn : item.machineEn}
Stitch (শিলি): ${lang === 'bn' ? item.stitchStyleBn : item.stitchStyleEn}
Needle (নিডেল): ${item.needleSpec}
Thread (সুতা): ${item.threadSpec}
Seam & Bobbin Case (সিম ও সিম কেস): ${lang === 'bn' ? item.seamCaseBn : item.seamCaseEn}
Seam Allowance: ${item.seamAllowance}`;
    navigator.clipboard.writeText(text);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
            {lang === 'bn'
              ? `১৬ রকমের গার্মেন্টস কাপড়ের ছবি, শিলি, নিডেল ও সিম কেস গাইড`
              : '16 Garment Fabrics — Photos, Stitches, Needles & Seam Cases'}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            {lang === 'bn'
              ? 'কোন কাপড় কোনটি — ছবি, শিলি, নিডেল এবং সিম কেস নিয়মাবলি'
              : 'All Fabrics by Photo, Stitch Type, Needle Size & Seam Construction'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {lang === 'bn'
              ? 'সিঙ্গেল জার্সি, পিকুয়ে, রিব, ইন্টারলক, ফ্লিস, লাইক্রা, পপলিন, লিনেন, ফ্ল্যানেল, চিনো, ডেনিম, কর্ডুরয়, শিফন/সাটিন, লেস/নেট, নাইলন পাফার ও উল মেল্টন—প্রতিটি কাপড়ের আসল ছবি, কেমন শিলি (স্টিচ ও SPI), কোন নিডেল ও ববিন/সিম কেস কীভাবে সেট করবেন সব বিস্তারিত দেওয়া আছে।'
              : 'Inspect dedicated macro photos for every knit, woven, denim, fleece, delicate chiffon/lace & heavy winter cloth with complete stitch (SPI), needle, seam allowance & bobbin case setup.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {onJumpToMachineNeedle && (
            <button
              type="button"
              onClick={onJumpToMachineNeedle}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white transition flex items-center gap-1.5 whitespace-nowrap"
            >
              <Cpu className="w-4 h-4 text-indigo-400" />
              <span>{lang === 'bn' ? 'মেশিন ও নিডেল চার্ট' : 'Machine & Needle'}</span>
            </button>
          )}
          {onJumpToCalculator && (
            <button
              type="button"
              onClick={onJumpToCalculator}
              className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition flex items-center gap-1.5 whitespace-nowrap"
            >
              <Scissors className="w-4 h-4" />
              <span>{lang === 'bn' ? 'কাপড় ও সুতার হিসাব' : 'Calculators'}</span>
            </button>
          )}
        </div>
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
                ? 'কাপড়, পোশাক বা নিডেল খুঁজুন (যেমন: লিনেন, ফ্ল্যানেল, ফ্রেঞ্চ সিম)...'
                : 'Search fabric, garment, stitch or needle...'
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
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {lang === 'bn' ? cat.bn : cat.en}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fabrics Visual Grid */}
      {filteredFabrics.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 p-10 rounded-xl border border-slate-200 dark:border-slate-800 text-center space-y-2">
          <Layers className="w-8 h-8 text-slate-300 mx-auto" />
          <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
            {lang === 'bn' ? 'কোনো কাপড় পাওয়া যায়নি' : 'No matching fabrics found'}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setSearchQuery('');
            }}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            {lang === 'bn' ? 'সব ১৬টি কাপড় দেখুন' : 'Show all 16 fabrics'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredFabrics.map((fabric) => {
            const isBroken = brokenImages[fabric.id];
            const isCopied = copiedId === fabric.id;
            return (
              <article
                key={fabric.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between transition hover:shadow-md"
              >
                {/* Fabric Macro Swatch Photo */}
                <div className="relative aspect-4/3 bg-slate-100 dark:bg-slate-800 overflow-hidden group">
                  {!isBroken ? (
                    <img
                      src={fabric.imageUrl}
                      alt={`${fabric.nameBn} — ${fabric.nameEn}`}
                      referrerPolicy="no-referrer"
                      onError={() => setBrokenImages((prev) => ({ ...prev, [fabric.id]: true }))}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex flex-col items-center justify-center p-4 text-white"
                      style={{
                        background: `linear-gradient(135deg, ${fabric.swatchColorHex}, #0f172a)`,
                      }}
                    >
                      <ImageIcon className="w-8 h-8 opacity-70 mb-1.5" />
                      <span className="text-xs font-bold text-center">{fabric.nameEn}</span>
                    </div>
                  )}

                  {/* Measured Bottom Contrast Scrim */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-3.5 pt-10 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[11px] font-mono text-amber-300 font-semibold block">
                        {fabric.weightGsm} · {fabric.spiRange}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-white leading-snug truncate">
                        {lang === 'bn' ? fabric.nameBn : fabric.nameEn}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedFabric(fabric)}
                      aria-label={lang === 'bn' ? 'বড় করে ছবি ও তথ্য দেখুন' : 'Inspect fabric'}
                      className="p-2 rounded-lg bg-white/15 hover:bg-white/25 text-white backdrop-blur-xs shrink-0 transition"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Fabric Details Body */}
                <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between text-xs">
                  <div className="space-y-2.5">
                    {/* Metadata text */}
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                      {lang === 'bn' ? fabric.compositionBn : fabric.compositionEn}
                    </div>

                    {/* Identification & Garments */}
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200 block mb-0.5">
                        {lang === 'bn' ? 'কাপড় চেনার উপায়:' : 'Identification:'}
                      </span>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        {lang === 'bn' ? fabric.howToIdentifyBn : fabric.howToIdentifyEn}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                      <span className="font-bold text-indigo-700 dark:text-indigo-400 flex items-center gap-1 mb-0.5">
                        <Shirt className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'এই কাপড়ে কী তৈরি হয়:' : 'Garments Made:'}</span>
                      </span>
                      <p className="text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                        {lang === 'bn' ? fabric.garmentsMadeBn : fabric.garmentsMadeEn}
                      </p>
                    </div>

                    {/* Stitch (শিলি) & Needle (নিডেল) */}
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-[11px]">
                      <div>
                        <span className="font-bold text-emerald-700 dark:text-emerald-400 block">
                          {lang === 'bn' ? 'কেমন শিলি / সেলাই ও মেশিন:' : 'Stitch Type & Machine:'}
                        </span>
                        <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                          {lang === 'bn' ? fabric.stitchStyleBn : fabric.stitchStyleEn}
                        </p>
                      </div>

                      <div>
                        <span className="font-bold text-amber-700 dark:text-amber-400 block">
                          {lang === 'bn' ? 'নিডেল ও সুতা:' : 'Needle & Thread:'}
                        </span>
                        <p className="font-mono text-slate-900 dark:text-slate-100 font-semibold leading-relaxed">
                          {fabric.needleSpec}
                        </p>
                        <p className="font-mono text-slate-600 dark:text-slate-300">
                          {fabric.threadSpec}
                        </p>
                      </div>
                    </div>

                    {/* Seam Case & Allowance (সিম কেস ও এলাউন্স) */}
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1">
                          <Ruler className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                          <span>{lang === 'bn' ? 'সিম ও সিম কেস (ববিন/টেনশন):' : 'Seam & Bobbin Case Setup:'}</span>
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        {lang === 'bn' ? fabric.seamCaseBn : fabric.seamCaseEn}
                      </p>
                      <div className="font-mono text-[10px] font-semibold text-sky-700 dark:text-sky-300 pt-0.5">
                        {lang === 'bn' ? 'মার্জিন/এলাউন্স:' : 'Allowance:'} {fabric.seamAllowance}
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopySpec(fabric)}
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
                      onClick={() => setSelectedFabric(fabric)}
                      className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition flex items-center gap-1"
                    >
                      <span>{lang === 'bn' ? 'বড় ছবি ও পূর্ণ গাইড' : 'Full View'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Fabric Swatch Full Detail Modal */}
      {selectedFabric && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedFabric(null)}
        >
          <div
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-16/10 bg-slate-100 dark:bg-slate-800 overflow-hidden">
              {!brokenImages[selectedFabric.id] ? (
                <img
                  src={selectedFabric.imageUrl}
                  alt={selectedFabric.nameBn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: selectedFabric.swatchColorHex }}
                >
                  {selectedFabric.nameEn}
                </div>
              )}
              <button
                type="button"
                onClick={() => setSelectedFabric(null)}
                aria-label="Close modal"
                className="absolute top-3 right-3 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5">
                <span className="text-xs font-mono text-amber-300 font-semibold">
                  {selectedFabric.weightGsm} · {selectedFabric.spiRange}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  {lang === 'bn' ? selectedFabric.nameBn : selectedFabric.nameEn}
                </h3>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block mb-1">
                    {lang === 'bn' ? 'কাপড়ের উপাদান ও চেনার উপায়' : 'Composition & Identification'}
                  </span>
                  <p className="font-semibold text-slate-900 dark:text-slate-100 mb-1 text-xs">
                    {lang === 'bn' ? selectedFabric.compositionBn : selectedFabric.compositionEn}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lang === 'bn' ? selectedFabric.howToIdentifyBn : selectedFabric.howToIdentifyEn}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block mb-1">
                    {lang === 'bn' ? 'তৈরি পোশাক ও মেশিন' : 'Garments & Machines'}
                  </span>
                  <p className="font-semibold text-indigo-700 dark:text-indigo-300 mb-1 text-xs">
                    {lang === 'bn' ? selectedFabric.garmentsMadeBn : selectedFabric.garmentsMadeEn}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lang === 'bn' ? selectedFabric.machineBn : selectedFabric.machineEn}
                  </p>
                </div>
              </div>

              {/* Stitch + Needle + Thread */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-slate-900 dark:text-slate-100 text-xs">
                    {lang === 'bn' ? 'কেমন শিলি (Stitch) ও নিডেল সেটআপ' : 'Stitch, Needle & Thread Setup'}
                  </span>
                  <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                    {selectedFabric.spiRange}
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  <strong>{lang === 'bn' ? 'শিলি/স্টিচ:' : 'Stitch:'}</strong>{' '}
                  {lang === 'bn' ? selectedFabric.stitchStyleBn : selectedFabric.stitchStyleEn}
                </p>
                <p className="font-mono text-xs text-slate-900 dark:text-slate-100 font-semibold">
                  {selectedFabric.needleSpec}
                </p>
                <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                  {selectedFabric.threadSpec}
                </p>
              </div>

              {/* Seam Case & Bobbin Tension */}
              <div className="p-4 rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800/70 space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-sky-950 dark:text-sky-200">
                    {lang === 'bn' ? 'সিম ও সিম কেস (ববিন/লুপার টেনশন ও সিম এলাউন্স)' : 'Seam Construction & Bobbin Case Setup'}
                  </strong>
                  <span className="font-mono text-[11px] font-bold text-sky-700 dark:text-sky-300">
                    {selectedFabric.seamAllowance}
                  </span>
                </div>
                <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                  {lang === 'bn' ? selectedFabric.seamCaseBn : selectedFabric.seamCaseEn}
                </p>
              </div>

              {/* Shrinkage & Caution */}
              <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 flex items-start gap-2.5 text-amber-900 dark:text-amber-200 text-xs">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold block mb-0.5">
                    {lang === 'bn' ? 'শ্রিঙ্কেজ ও ফ্লোর সতর্কতা:' : 'Shrinkage & Floor Note:'}
                  </strong>
                  <span>
                    {lang === 'bn'
                      ? selectedFabric.shrinkageNoteBn
                      : selectedFabric.shrinkageNoteEn}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
