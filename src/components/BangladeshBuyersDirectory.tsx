import React, { useState, useMemo } from 'react';
import {
  Globe,
  Search,
  X,
  ShieldCheck,
  CheckCircle2,
  TableProperties,
  LayoutGrid,
  FlaskConical,
  DollarSign,
  Clock,
  Shirt,
  DraftingCompass,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { Language } from '../utils/translations';
import {
  BANGLADESH_BUYERS_LIST,
  BuyerRegion,
  BuyerSegment,
} from '../data/bangladeshBuyers';

interface BangladeshBuyersDirectoryProps {
  lang: Language;
}

export const BangladeshBuyersDirectory: React.FC<BangladeshBuyersDirectoryProps> = ({
  lang,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<'All' | BuyerRegion>('All');
  const [segmentFilter, setSegmentFilter] = useState<'All' | BuyerSegment>('All');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  const regionCounts = useMemo(() => {
    const counts: Record<BuyerRegion, number> = {
      Europe: 0,
      UK: 0,
      'USA / Canada': 0,
      'Japan / Asia': 0,
      Australia: 0,
    };
    for (const b of BANGLADESH_BUYERS_LIST) {
      counts[b.region]++;
    }
    return counts;
  }, []);

  const filteredBuyers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BANGLADESH_BUYERS_LIST.filter((b) => {
      const matchRegion = regionFilter === 'All' || b.region === regionFilter;
      const matchSegment = segmentFilter === 'All' || b.specialtySegment === segmentFilter;
      if (!matchRegion || !matchSegment) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.parentOrOrigin.toLowerCase().includes(q) ||
        b.region.toLowerCase().includes(q) ||
        b.specialtySegment.toLowerCase().includes(q) ||
        b.mainProductsBn.toLowerCase().includes(q) ||
        b.mainProductsEn.toLowerCase().includes(q) ||
        b.fobPriceTierBn.toLowerCase().includes(q) ||
        b.qualityAqlDemandBn.toLowerCase().includes(q) ||
        b.fabricAndTestDemandsBn.toLowerCase().includes(q) ||
        b.complianceAuditDemandBn.toLowerCase().includes(q) ||
        b.sampleRoomTipBn.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, regionFilter, segmentFilter]);

  const regionOptions: { id: 'All' | BuyerRegion; numBn: string; labelBn: string; labelEn: string }[] = [
    { id: 'All', numBn: '০১', labelBn: `সব দেশ (${BANGLADESH_BUYERS_LIST.length})`, labelEn: `All Regions (${BANGLADESH_BUYERS_LIST.length})` },
    { id: 'Europe', numBn: '০২', labelBn: `ইউরোপ (${regionCounts['Europe']})`, labelEn: `Europe (${regionCounts['Europe']})` },
    { id: 'UK', numBn: '০৩', labelBn: `যুক্তরাজ্য / UK (${regionCounts['UK']})`, labelEn: `UK (${regionCounts['UK']})` },
    { id: 'USA / Canada', numBn: '০৪', labelBn: `USA ও কানাডা (${regionCounts['USA / Canada']})`, labelEn: `USA / Canada (${regionCounts['USA / Canada']})` },
    { id: 'Japan / Asia', numBn: '০৫', labelBn: `জাপান (${regionCounts['Japan / Asia']})`, labelEn: `Japan (${regionCounts['Japan / Asia']})` },
    { id: 'Australia', numBn: '০৬', labelBn: `অস্ট্রেলিয়া (${regionCounts['Australia']})`, labelEn: `Australia (${regionCounts['Australia']})` },
  ];

  const segmentOptions: { id: 'All' | BuyerSegment; labelBn: string; labelEn: string }[] = [
    { id: 'All', labelBn: 'সব ক্যাটাগরি (All Segments)', labelEn: 'All Categories' },
    { id: 'Fast Fashion / Volume', labelBn: 'ফাস্ট ফ্যাশন ও ভলিউম', labelEn: 'Fast Fashion / Volume' },
    { id: 'Value / Hypermarket', labelBn: 'ভ্যালু ও হাইপারমার্কেট', labelEn: 'Value / Hypermarket' },
    { id: 'Premium / Branded', labelBn: 'প্রিমিয়াম ব্র্যান্ডেড', labelEn: 'Premium / Branded' },
    { id: 'Kids & Baby', labelBn: 'কিডস ও বেবিওয়্যার', labelEn: 'Kids & Babywear' },
    { id: 'Sports / Technical', labelBn: 'স্পোর্টস ও টেকনিক্যাল', labelEn: 'Sports / Technical' },
    { id: 'Denim / Workwear', labelBn: 'ডেনিম ও ওয়ার্কওয়্যার', labelEn: 'Denim / Workwear' },
  ];

  const activeRegionIdx = Math.max(
    0,
    regionOptions.findIndex((r) => r.id === regionFilter)
  );
  const prevRegion = activeRegionIdx > 0 ? regionOptions[activeRegionIdx - 1] : null;
  const nextRegion =
    activeRegionIdx < regionOptions.length - 1 ? regionOptions[activeRegionIdx + 1] : null;

  return (
    <div className="space-y-5">
      {/* Header & Ordered Filter Panel */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-700 dark:text-indigo-300">
              <Globe className="w-4 h-4" />
              <span>
                {lang === 'bn'
                  ? 'বাংলাদেশ গার্মেন্টস (RMG) রপ্তানি বায়ার ডিরেক্টরি'
                  : 'Bangladesh RMG Export Buyers & Requirements Directory'}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
              {lang === 'bn'
                ? 'বাংলাদেশে যত বায়ার কাজ করে তাদের নাম, পোশাক, দাম (FOB), AQL ও কমপ্লায়েন্স চাহিদা'
                : 'Active Bangladesh Garment Buyers: Products, Pricing, AQL, Lab Testing & Audit Demands'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'bn'
                ? 'দেশ বা ক্যাটাগরি অনুযায়ী ধাপে ধাপে বায়ার দেখুন অথবা এক নজরে তুলনা চার্ট খুলুন।'
                : 'Step through buyers cleanly by region, filter by garment category, or switch to the comparison matrix.'}
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl shrink-0 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 ${
                viewMode === 'cards'
                  ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? '১. বিস্তারিত বায়ার কার্ড' : '1. Detailed Cards'}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 ${
                viewMode === 'table'
                  ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <TableProperties className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? '২. তুলনা চার্ট (টেবিল)' : '2. Comparison Table'}</span>
            </button>
          </div>
        </div>

        {/* Clean 6-Column Aligned Region Selector Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {regionOptions.map((reg) => {
            const isSel = regionFilter === reg.id;
            return (
              <button
                key={reg.id}
                type="button"
                onClick={() => setRegionFilter(reg.id)}
                className={`p-2.5 rounded-xl border text-left transition cursor-pointer flex items-center justify-between gap-2 ${
                  isSel
                    ? 'bg-slate-900 dark:bg-indigo-600 text-white border-slate-900 dark:border-indigo-500 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-800/70 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                }`}
              >
                <div className="min-w-0">
                  <div className={`text-[10px] font-mono font-bold ${isSel ? 'text-amber-300' : 'text-slate-400'}`}>
                    {reg.numBn}
                  </div>
                  <div className="text-xs font-bold truncate">
                    {lang === 'bn' ? reg.labelBn : reg.labelEn}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Clean Single-Row Search + Category Select + Showing Count */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
          <div className="md:col-span-7 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'bn'
                  ? 'বায়ারের নাম, পোশাক বা চাহিদা খুঁজুন (H&M, Zara, Walmart, ডেনিম, AQL 1.5, BSCI)...'
                  : 'Search buyer name, product, test standard (H&M, Zara, Walmart, Denim, AQL 1.5)...'
              }
              className="w-full pl-10 pr-9 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-slate-100"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="md:col-span-3">
            <select
              value={segmentFilter}
              onChange={(e) => setSegmentFilter(e.target.value as 'All' | BuyerSegment)}
              aria-label={lang === 'bn' ? 'ক্যাটাগরি নির্বাচন করুন' : 'Select Segment'}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              {segmentOptions.map((seg) => (
                <option key={seg.id} value={seg.id}>
                  {lang === 'bn' ? seg.labelBn : seg.labelEn}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 text-right font-mono text-xs font-bold text-slate-600 dark:text-slate-300 tabular-nums">
            {lang === 'bn'
              ? `মোট: ${filteredBuyers.length} / ${BANGLADESH_BUYERS_LIST.length}`
              : `Showing: ${filteredBuyers.length} / ${BANGLADESH_BUYERS_LIST.length}`}
          </div>
        </div>

        {/* Sequential Region Switcher */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          <button
            type="button"
            disabled={!prevRegion}
            onClick={() => prevRegion && setRegionFilter(prevRegion.id)}
            className={`px-3 py-1.5 rounded-lg border font-semibold flex items-center gap-1.5 transition whitespace-nowrap ${
              prevRegion
                ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400 cursor-pointer'
                : 'bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 cursor-not-allowed'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>
              {prevRegion
                ? lang === 'bn'
                  ? `আগের অঞ্চল: ${prevRegion.labelBn}`
                  : `Prev: ${prevRegion.labelEn}`
                : lang === 'bn'
                ? 'শুরুতে আছেন'
                : 'Start'}
            </span>
          </button>

          <button
            type="button"
            disabled={!nextRegion}
            onClick={() => nextRegion && setRegionFilter(nextRegion.id)}
            className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition whitespace-nowrap ${
              nextRegion
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer'
                : 'bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 cursor-not-allowed'
            }`}
          >
            <span>
              {nextRegion
                ? lang === 'bn'
                  ? `পরের অঞ্চল: ${nextRegion.labelBn}`
                  : `Next: ${nextRegion.labelEn}`
                : lang === 'bn'
                ? 'সব অঞ্চল শেষ'
                : 'End'}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Empty State */}
      {filteredBuyers.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center space-y-2">
          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
            {lang === 'bn' ? 'কোনো বায়ার খুঁজে পাওয়া যায়নি।' : 'No matching buyers found.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setRegionFilter('All');
              setSegmentFilter('All');
            }}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold cursor-pointer"
          >
            {lang === 'bn' ? 'ফিল্টার রিসেট করুন' : 'Reset Filters'}
          </button>
        </div>
      ) : viewMode === 'table' ? (
        /* Comparison Matrix Table View */
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="p-3 font-bold">#</th>
                  <th className="p-3 font-bold">{lang === 'bn' ? 'বায়ার ও দেশ' : 'Buyer & Origin'}</th>
                  <th className="p-3 font-bold">{lang === 'bn' ? 'প্রধান পোশাক' : 'Main Products'}</th>
                  <th className="p-3 font-bold">{lang === 'bn' ? 'FOB রেট ও MOQ' : 'FOB & MOQ'}</th>
                  <th className="p-3 font-bold">{lang === 'bn' ? 'AQL ও কোয়ালিটি চাহিদা' : 'AQL & Quality'}</th>
                  <th className="p-3 font-bold">{lang === 'bn' ? 'কমপ্লায়েন্স ও ল্যাব টেস্ট' : 'Compliance & Testing'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredBuyers.map((b, idx) => (
                  <tr key={b.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                    <td className="p-3 align-top font-mono font-bold text-slate-400 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </td>
                    <td className="p-3 align-top min-w-[200px]">
                      <div className="font-bold text-slate-900 dark:text-slate-100">{b.name}</div>
                      <div className="text-[11px] text-indigo-600 dark:text-indigo-300 font-medium mt-0.5">
                        {b.parentOrOrigin}
                      </div>
                      <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                        {b.region} · {b.specialtySegment}
                      </div>
                    </td>
                    <td className="p-3 align-top text-slate-700 dark:text-slate-300 min-w-[200px] leading-snug">
                      {lang === 'bn' ? b.mainProductsBn : b.mainProductsEn}
                    </td>
                    <td className="p-3 align-top min-w-[190px] space-y-1">
                      <div className="font-semibold text-emerald-700 dark:text-emerald-300">
                        {lang === 'bn' ? b.fobPriceTierBn : b.fobPriceTierEn}
                      </div>
                      <div className="text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-400">
                        {lang === 'bn' ? b.moqAndLeadTimeBn : b.moqAndLeadTimeEn}
                      </div>
                    </td>
                    <td className="p-3 align-top text-slate-700 dark:text-slate-300 min-w-[210px] leading-snug">
                      {lang === 'bn' ? b.qualityAqlDemandBn : b.qualityAqlDemandEn}
                    </td>
                    <td className="p-3 align-top min-w-[220px] space-y-1">
                      <div className="font-semibold text-slate-800 dark:text-slate-200 leading-snug">
                        {lang === 'bn' ? b.complianceAuditDemandBn : b.complianceAuditDemandEn}
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                        {lang === 'bn' ? b.fabricAndTestDemandsBn : b.fabricAndTestDemandsEn}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Detailed Cards Grid */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredBuyers.map((buyer, idx) => {
            const regionBar =
              buyer.region === 'Europe'
                ? 'from-indigo-500 to-blue-500'
                : buyer.region === 'UK'
                ? 'from-teal-500 to-cyan-500'
                : buyer.region === 'USA / Canada'
                ? 'from-amber-500 to-orange-500'
                : buyer.region === 'Japan / Asia'
                ? 'from-rose-500 to-pink-500'
                : 'from-emerald-500 to-green-500';
            return (
            <div
              key={buyer.id}
              className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md transition-all rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className={`h-1 w-full bg-gradient-to-r ${regionBar}`} />
                {/* Card Header */}
                <div className="px-4 py-3.5 bg-slate-900 text-white flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-amber-300 uppercase tracking-wider">
                      <span>#{String(idx + 1).padStart(2, '0')}</span>
                      <span>·</span>
                      <span>{buyer.region}</span>
                      <span>·</span>
                      <span>{buyer.specialtySegment}</span>
                    </div>
                    <h4 className="text-sm sm:text-base font-bold leading-snug mt-0.5">
                      {buyer.name}
                    </h4>
                    <p className="text-[11px] text-slate-300 mt-0.5">{buyer.parentOrOrigin}</p>
                  </div>
                </div>

                {/* 6 Core Demand Specifications */}
                <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                      <Shirt className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                      <span>{lang === 'bn' ? 'প্রধান পোশাক (Products)' : 'Main Products'}</span>
                    </div>
                    <p className="text-slate-900 dark:text-slate-100 font-medium leading-relaxed">
                      {lang === 'bn' ? buyer.mainProductsBn : buyer.mainProductsEn}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      <DollarSign className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? 'FOB দাম ও মার্জিন ধরন' : 'FOB Price & Margin Tier'}</span>
                    </div>
                    <p className="text-slate-900 dark:text-slate-100 font-semibold leading-relaxed font-mono tabular-nums">
                      {lang === 'bn' ? buyer.fobPriceTierBn : buyer.fobPriceTierEn}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                      <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      <span>{lang === 'bn' ? 'অর্ডার পরিমাণ (MOQ) ও লিড টাইম' : 'MOQ & Lead Time'}</span>
                    </div>
                    <p className="text-slate-800 dark:text-slate-200 font-medium font-mono tabular-nums leading-relaxed">
                      {lang === 'bn' ? buyer.moqAndLeadTimeBn : buyer.moqAndLeadTimeEn}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/25 border border-indigo-200 dark:border-indigo-900 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? 'কোয়ালিটি ও AQL চাহিদা' : 'Quality & AQL Demand'}</span>
                    </div>
                    <p className="text-slate-900 dark:text-slate-100 font-medium leading-relaxed">
                      {lang === 'bn' ? buyer.qualityAqlDemandBn : buyer.qualityAqlDemandEn}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                      <FlaskConical className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                      <span>{lang === 'bn' ? 'ফেব্রিক ও ল্যাব টেস্ট শর্ত' : 'Fabric & Lab Testing'}</span>
                    </div>
                    <p className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                      {lang === 'bn' ? buyer.fabricAndTestDemandsBn : buyer.fabricAndTestDemandsEn}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                      <ShieldCheck className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                      <span>{lang === 'bn' ? 'কমপ্লায়েন্স অডিট শর্ত' : 'Compliance Audits'}</span>
                    </div>
                    <p className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                      {lang === 'bn' ? buyer.complianceAuditDemandBn : buyer.complianceAuditDemandEn}
                    </p>
                  </div>
                </div>
              </div>

              {/* Sample Room Actionable Tip Footer */}
              <div className="px-4 py-3 bg-cyan-50/70 dark:bg-cyan-950/30 border-t border-cyan-200 dark:border-cyan-900 flex items-start gap-2.5 text-xs">
                <DraftingCompass className="w-4 h-4 text-cyan-700 dark:text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold text-cyan-900 dark:text-cyan-200">
                    {lang === 'bn' ? 'স্যাম্পল রুম ও টেকনিক্যাল টিপস: ' : 'Sample Room Key Tip: '}
                  </strong>
                  <span className="text-cyan-950 dark:text-cyan-100 leading-relaxed">
                    {lang === 'bn' ? buyer.sampleRoomTipBn : buyer.sampleRoomTipEn}
                  </span>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
