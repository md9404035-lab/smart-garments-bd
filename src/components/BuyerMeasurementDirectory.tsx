import React, { useState, useMemo } from 'react';
import { BUYER_SPECS, BuyerGarmentSpec } from '../data/buyerSpecs';
import { GARMENT_SIZE_SYSTEMS, GarmentSizeSystem } from '../data/garmentSizeSystems';
import { Language } from '../utils/translations';
import {
  Globe,
  Ruler,
  Layers,
  Check,
  Copy,
  Search,
  Info,
  Printer,
  CheckCircle2,
  ChevronRight,
  Scaling,
  Tags,
  Baby,
  Shirt,
  User,
  TableProperties,
  DraftingCompass,
} from 'lucide-react';

interface BuyerMeasurementDirectoryProps {
  lang: Language;
  onApplySpecToSample?: (spec: BuyerGarmentSpec, selectedSize: string) => void;
}

type SizeDirectoryTab = 'all-sizes' | 'specs';

export const BuyerMeasurementDirectory: React.FC<BuyerMeasurementDirectoryProps> = ({
  lang,
}) => {
  const [directoryTab, setDirectoryTab] = useState<SizeDirectoryTab>('specs');
  const [selectedSystemId, setSelectedSystemId] = useState<string>('all');
  const [sizeSystemSearch, setSizeSystemSearch] = useState('');

  const [selectedSpecId, setSelectedSpecId] = useState<string>(BUYER_SPECS[0].id);
  const [selectedSize, setSelectedSize] = useState<string>('S');
  const [unitMode, setUnitMode] = useState<'cm' | 'inch'>('cm');
  const [buyerFilter, setBuyerFilter] = useState<string>('All');
  const [countryFilter, setCountryFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);

  // Active spec
  const currentSpec = BUYER_SPECS.find((s) => s.id === selectedSpecId) || BUYER_SPECS[0];

  // Active size data
  const currentSizeData =
    currentSpec.sizes.find((s) => s.size === selectedSize) ||
    currentSpec.sizes.find((s) => s.isSmall) ||
    currentSpec.sizes[0];

  const handleSelectSpec = (spec: BuyerGarmentSpec) => {
    setSelectedSpecId(spec.id);
    const preferred =
      spec.sizes.find((s) => s.isSmall) ||
      spec.sizes.find((s) => s.size === 'S') ||
      spec.sizes[0];
    if (preferred) {
      setSelectedSize(preferred.size);
    }
  };

  // Filter list of buyer specs
  const filteredSpecs = BUYER_SPECS.filter((spec) => {
    const matchesBuyer = buyerFilter === 'All' || spec.buyer === buyerFilter;
    const matchesCountry = countryFilter === 'All' || spec.country === countryFilter;
    const matchesCategory = categoryFilter === 'All' || spec.category === categoryFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      spec.buyer.toLowerCase().includes(q) ||
      spec.category.toLowerCase().includes(q) ||
      spec.countryLabel.toLowerCase().includes(q) ||
      spec.fitType.toLowerCase().includes(q) ||
      spec.bnFitType.toLowerCase().includes(q) ||
      spec.sizes.some((sz) => sz.size.toLowerCase().includes(q));

    return matchesBuyer && matchesCountry && matchesCategory && matchesSearch;
  });

  // Filter 9 garment size systems
  const filteredSizeSystems = useMemo(() => {
    const q = sizeSystemSearch.trim().toLowerCase();
    return GARMENT_SIZE_SYSTEMS.filter((sys) => {
      const matchesTab = selectedSystemId === 'all' || sys.id === selectedSystemId;
      if (!matchesTab) return false;
      if (!q) return true;
      return (
        sys.titleBn.toLowerCase().includes(q) ||
        sys.titleEn.toLowerCase().includes(q) ||
        sys.rangeBadge.toLowerCase().includes(q) ||
        sys.buyersExample.toLowerCase().includes(q) ||
        sys.categoryTagBn.toLowerCase().includes(q) ||
        sys.rows.some(
          (r) =>
            r.sizeCode.toLowerCase().includes(q) ||
            r.altEquivalent.toLowerCase().includes(q) ||
            r.ageOrFitNoteBn.toLowerCase().includes(q)
        )
      );
    });
  }, [selectedSystemId, sizeSystemSearch]);

  const getSystemIcon = (iconKey: GarmentSizeSystem['iconKey']) => {
    switch (iconKey) {
      case 'alpha':
        return {
          icon: <Tags className="w-4 h-4" />,
          cls: 'bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
        };
      case 'kids-cm':
        return {
          icon: <Scaling className="w-4 h-4" />,
          cls: 'bg-cyan-100 dark:bg-cyan-950/70 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800',
        };
      case 'teens-numeric':
        return {
          icon: <TableProperties className="w-4 h-4" />,
          cls: 'bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800',
        };
      case 'baby-months':
        return {
          icon: <Baby className="w-4 h-4" />,
          cls: 'bg-pink-100 dark:bg-pink-950/70 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-800',
        };
      case 'ladies-numeric':
        return {
          icon: <User className="w-4 h-4" />,
          cls: 'bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800',
        };
      case 'mens-eu':
        return {
          icon: <Shirt className="w-4 h-4" />,
          cls: 'bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800',
        };
      case 'denim-waist':
        return {
          icon: <Ruler className="w-4 h-4" />,
          cls: 'bg-teal-100 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800',
        };
      case 'shirt-collar':
        return {
          icon: <DraftingCompass className="w-4 h-4" />,
          cls: 'bg-violet-100 dark:bg-violet-950/70 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800',
        };
      case 'plus-freesize':
        return {
          icon: <Layers className="w-4 h-4" />,
          cls: 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
        };
    }
  };

  // Unit conversion helper
  const formatVal = (valInCm: number) => {
    if (valInCm === 0) return '-';
    if (unitMode === 'cm') {
      return `${valInCm} cm`;
    }
    const inches = (valInCm / 2.54).toFixed(2);
    return `${inches}"`;
  };

  const handleCopySpecs = () => {
    const text = `BUYER: ${currentSpec.buyer} (${currentSpec.country})
STYLE / CATEGORY: ${currentSpec.category} - ${currentSpec.fitType}
SIZE: ${currentSizeData.size}
Body Length (HSP): ${formatVal(currentSizeData.bodyLengthHsp)}
1/2 Chest Width: ${formatVal(currentSizeData.halfChest)}
Across Shoulder: ${formatVal(currentSizeData.acrossShoulder)}
Sleeve Length: ${formatVal(currentSizeData.sleeveLength)}
Armhole Curved: ${formatVal(currentSizeData.armholeCurved)}
Bottom Sweep: ${formatVal(currentSizeData.bottomSweep)}
Grading Rule: ${currentSpec.gradingRule}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Quick 3 highlight cards for whichever spec is selected
  const quickSpotlightSizes = useMemo(() => {
    const hasSML =
      currentSpec.sizes.some((x) => x.size === 'S') &&
      currentSpec.sizes.some((x) => x.size === 'M') &&
      currentSpec.sizes.some((x) => x.size === 'L');
    if (hasSML) {
      return (['S', 'M', 'L'] as const)
        .map((sz) => currentSpec.sizes.find((x) => x.size === sz))
        .filter((x): x is NonNullable<typeof x> => Boolean(x));
    }
    // For Kids 98-164, 10-18 Teens, Zara 34-44: pick 3 balanced milestone sizes
    const picks: typeof currentSpec.sizes = [];
    if (currentSpec.sizes.length >= 3) {
      picks.push(
        currentSpec.sizes[0],
        currentSpec.sizes[Math.floor(currentSpec.sizes.length / 2)],
        currentSpec.sizes[currentSpec.sizes.length - 1]
      );
    } else {
      picks.push(...currentSpec.sizes);
    }
    return picks;
  }, [currentSpec]);

  return (
    <div className="space-y-6">
      {/* Hero Banner with Size & Grading Icon */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-7 rounded-2xl border border-slate-800 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-4 max-w-3xl">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center shrink-0 shadow-md">
              <Scaling className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded border border-amber-400/20">
                  <Tags className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'bn'
                      ? 'সব গার্মেন্টস সাইজ ও বায়ার মাপ (৯টি সিস্টেম)'
                      : 'All Apparel Size Systems & Buyer Specs'}
                  </span>
                </span>
                <span className="text-xs text-slate-300">
                  · S–3XL · 98–176 CM · 10–18 · NB–5T · EU/UK · W28–42
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                {lang === 'bn'
                  ? 'সব রকমের সাইজ চার্ট (S/M/L, 98–176 CM, 10–18) ও বায়ার মেজারমেন্ট'
                  : 'Complete Garment Size Systems & Country-Wise Buyer Charts'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {lang === 'bn'
                  ? 'অ্যাডাল্ট S/M/L/XL, ইউরোপীয় কিডস ৯৮-১১০-১২২-১২৮-১৭৬ সেমি, গার্লস/টিনেজার ১০-১৮ ও ১০-২০, বেবি মাস NB–24M, লেডিস EU ৩৪–৪৮ / UK ৬–২০, ডেনিম W28–42 এবং কলার ৩৭–৪৬ সব সাইজের তালিকা ও মাপ দেখুন।'
                  : 'Switch between buyer tech pack measurement charts and the complete 9-system apparel sizing encyclopedia (Alpha S–5XL, Kids 98–176cm, Teens 10–18, Baby months, Ladies EU/UK/US, Denim & Collar sizes).'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
            {/* Unit Toggle cm / inch */}
            <div className="flex items-center p-1 bg-slate-800 rounded-lg text-xs font-medium border border-slate-700">
              <button
                type="button"
                onClick={() => setUnitMode('cm')}
                className={`px-3 py-1.5 rounded transition cursor-pointer ${
                  unitMode === 'cm'
                    ? 'bg-indigo-600 text-white font-bold shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                সেমি (CM)
              </button>
              <button
                type="button"
                onClick={() => setUnitMode('inch')}
                className={`px-3 py-1.5 rounded transition cursor-pointer ${
                  unitMode === 'inch'
                    ? 'bg-indigo-600 text-white font-bold shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                ইঞ্চি (Inch)
              </button>
            </div>

            <button
              type="button"
              onClick={handlePrint}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg border border-slate-700 text-xs font-medium transition flex items-center gap-1.5 cursor-pointer"
              title="Print Spec Sheet"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">{lang === 'bn' ? 'প্রিন্ট' : 'Print'}</span>
            </button>
          </div>
        </div>

        {/* Mode Switcher + Instant 9-System Icon Quick Strip */}
        <div className="mt-5 pt-4 border-t border-white/10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 p-1 bg-slate-800/90 rounded-xl border border-slate-700">
              <button
                type="button"
                onClick={() => setDirectoryTab('specs')}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  directoryTab === 'specs'
                    ? 'bg-amber-400 text-slate-950 shadow-xs'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>
                  {lang === 'bn'
                    ? `বায়ার মেজারমেন্ট চার্ট (${BUYER_SPECS.length}টি)`
                    : `Buyer Spec Charts (${BUYER_SPECS.length})`}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setDirectoryTab('all-sizes')}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  directoryTab === 'all-sizes'
                    ? 'bg-amber-400 text-slate-950 shadow-xs'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <Scaling className="w-3.5 h-3.5" />
                <span>
                  {lang === 'bn'
                    ? `কত রকমের সাইজ আছে (${GARMENT_SIZE_SYSTEMS.length} সিস্টেম)`
                    : `All ${GARMENT_SIZE_SYSTEMS.length} Garment Size Systems`}
                </span>
              </button>
            </div>

            <span className="text-[11px] text-amber-200/90 font-medium">
              {lang === 'bn'
                ? 'নিচের যেকোনো সাইজ আইকনে ক্লিক করে সম্পূর্ণ চার্ট দেখুন ↓'
                : 'Click any size system below to inspect full conversion table ↓'}
            </span>
          </div>

          {/* 9 Quick Size-System Icon Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9 gap-2">
            {GARMENT_SIZE_SYSTEMS.map((sys) => {
              const isActive = directoryTab === 'all-sizes' && selectedSystemId === sys.id;
              return (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => {
                    setDirectoryTab('all-sizes');
                    setSelectedSystemId(sys.id);
                  }}
                  className={`p-2 rounded-xl border text-left transition flex flex-col justify-between gap-1 cursor-pointer ${
                    isActive
                      ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-sm'
                      : 'bg-white/5 hover:bg-white/15 border-white/10 text-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-[10px] font-mono font-bold ${
                        isActive ? 'text-slate-900' : 'text-amber-300'
                      }`}
                    >
                      {sys.orderNo}
                    </span>
                    <Scaling
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive ? 'text-slate-950' : 'text-slate-300'
                      }`}
                    />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold block leading-tight line-clamp-2">
                      {sys.id === 'alpha-sml'
                        ? 'S · M · L · XL'
                        : sys.id === 'kids-eu-cm'
                        ? '98–176 cm'
                        : sys.id === 'kids-teens-10-18'
                        ? '10–18 / 10–20'
                        : sys.id === 'baby-months'
                        ? 'NB – 24M · 5T'
                        : sys.id === 'ladies-numeric'
                        ? 'EU 34–48 · UK'
                        : sys.id === 'mens-eu-numeric'
                        ? 'EU 44–60'
                        : sys.id === 'denim-waist-inseam'
                        ? 'W28–42 × L32'
                        : sys.id === 'shirt-collar-cm'
                        ? 'কলার 37–46'
                        : '1X–5X / OS'}
                    </span>
                    <span
                      className={`text-[10px] block truncate ${
                        isActive ? 'text-slate-800 font-semibold' : 'text-slate-400'
                      }`}
                    >
                      {sys.id === 'alpha-sml'
                        ? lang === 'bn' ? 'অ্যাডাল্ট/গার্লস' : 'Alpha Sizes'
                        : sys.id === 'kids-eu-cm'
                        ? lang === 'bn' ? 'কিডস হাইট CM' : 'EU Kids CM'
                        : sys.id === 'kids-teens-10-18'
                        ? lang === 'bn' ? 'টিন/গার্লস/ডুয়েল' : 'Big Kids/Dual'
                        : sys.id === 'baby-months'
                        ? lang === 'bn' ? 'বেবি মাস/টডলার' : 'Baby Months'
                        : sys.id === 'ladies-numeric'
                        ? lang === 'bn' ? 'লেডিস নাম্বার' : 'Ladies Num'
                        : sys.id === 'mens-eu-numeric'
                        ? lang === 'bn' ? 'মেনস জ্যাকেট' : 'Mens EU'
                        : sys.id === 'denim-waist-inseam'
                        ? lang === 'bn' ? 'ডেনিম/চিনো' : 'Denim/Pant'
                        : sys.id === 'shirt-collar-cm'
                        ? lang === 'bn' ? 'ফরমাল শার্ট' : 'Dress Shirt'
                        : lang === 'bn' ? 'প্লাস ও ফ্রি' : 'Plus & OS'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* =====================================================================
          VIEW B: ALL 9 GARMENT SIZE SYSTEMS ENCYCLOPEDIA (সব রকমের সাইজ সিস্টেম)
         ===================================================================== */}
      {directoryTab === 'all-sizes' && (
        <div className="space-y-5">
          {/* Controls & System Filters */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-amber-100 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
                  <Scaling className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                    {lang === 'bn'
                      ? 'গার্মেন্টসে মোট ৯ ধরনের আন্তর্জাতিক সাইজ সিস্টেম (A–Z চার্ট)'
                      : 'All 9 International Apparel Size Systems Directory'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'bn'
                      ? 'স্মল-মিডিয়াম (S–5XL), ইউরোপ কিডস ৯৮–১৭৬ সেমি, গার্লস/টিন ১০–১৮ ও ১০–২০, বেবি NB–5T, লেডিস EU/UK, ডেনিম ও কলার সাইজ'
                      : 'Complete export sizing charts used by USA, European, UK and Asian buyers'}
                  </p>
                </div>
              </div>

              <div className="relative w-full md:w-72 shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={sizeSystemSearch}
                  onChange={(e) => setSizeSystemSearch(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? 'খুঁজুন: 98, 110, 128, 10-18, XL, W32, 36...'
                      : 'Search size: 98, 110, 128, 10-18, XL...'
                  }
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setSelectedSystemId('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  selectedSystemId === 'all'
                    ? 'bg-slate-900 dark:bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {lang === 'bn' ? 'সব ৯টি সিস্টেম দেখুন' : 'Show All 9 Systems'}
              </button>
              {GARMENT_SIZE_SYSTEMS.map((sys) => (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => setSelectedSystemId(sys.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer flex items-center gap-1.5 ${
                    selectedSystemId === sys.id
                      ? 'bg-indigo-600 text-white font-bold'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-75">{sys.orderNo}.</span>
                  <span>
                    {sys.id === 'alpha-sml'
                      ? 'S / M / L / XL'
                      : sys.id === 'kids-eu-cm'
                      ? '98–176 cm (Kids)'
                      : sys.id === 'kids-teens-10-18'
                      ? '10–18 / 10–20'
                      : sys.id === 'baby-months'
                      ? 'NB–24M / 5T'
                      : sys.id === 'ladies-numeric'
                      ? 'EU 34–48 / UK'
                      : sys.id === 'mens-eu-numeric'
                      ? 'EU 44–60'
                      : sys.id === 'denim-waist-inseam'
                      ? 'W28–42 (Denim)'
                      : sys.id === 'shirt-collar-cm'
                      ? '37–46 Collar'
                      : '1X–5X / OS'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* All Matching Size System Tables */}
          <div className="space-y-5">
            {filteredSizeSystems.map((sys) => {
              const iconObj = getSystemIcon(sys.iconKey);
              return (
                <div
                  key={sys.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
                >
                  <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 space-y-3">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span
                          className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${iconObj.cls}`}
                        >
                          {iconObj.icon}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                            <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                              {lang === 'bn' ? `সিস্টেম ${sys.orderNo}` : `System ${sys.orderNo}`}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{lang === 'bn' ? sys.categoryTagBn : sys.categoryTagEn}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono font-semibold text-amber-700 dark:text-amber-300">
                              {sys.rangeBadge}
                            </span>
                          </div>
                          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                            {lang === 'bn' ? sys.titleBn : sys.titleEn}
                          </h4>
                        </div>
                      </div>

                      <div className="text-[11px] font-medium text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 shrink-0">
                        <strong className="text-slate-900 dark:text-slate-100">
                          {lang === 'bn' ? 'প্রধান বায়ার: ' : 'Buyers: '}
                        </strong>
                        {sys.buyersExample}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                      <div className="p-2.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-900/60 text-indigo-950 dark:text-indigo-200">
                        <strong className="block text-[11px] text-indigo-700 dark:text-indigo-300 mb-0.5">
                          {lang === 'bn' ? 'গ্রেডিং ও জাম্প নিয়ম:' : 'Grading & Increment Rule:'}
                        </strong>
                        {lang === 'bn' ? sys.gradingRuleBn : sys.gradingRuleEn}
                      </div>

                      <div className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/60 text-amber-950 dark:text-amber-200">
                        <strong className="block text-[11px] text-amber-700 dark:text-amber-300 mb-0.5">
                          {lang === 'bn' ? 'স্যাম্পল রুম ও কাটিং টিপস:' : 'Sample Room & Pattern Tip:'}
                        </strong>
                        {lang === 'bn' ? sys.usageTipBn : sys.usageTipEn}
                      </div>
                    </div>
                  </div>

                  {/* Size Conversion Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700 font-bold">
                        <tr>
                          <th className="p-3 whitespace-nowrap">
                            {lang === 'bn' ? 'সাইজ কোড' : 'Size Code'}
                          </th>
                          <th className="p-3 whitespace-nowrap">
                            {lang === 'bn' ? 'সমতুল্য / বয়স / দেশ' : 'Equivalent / Age'}
                          </th>
                          <th className="p-3 whitespace-nowrap">
                            {lang === 'bn' ? 'বিস্তারিত বিবরণ' : 'Fit / Notes'}
                          </th>
                          <th className="p-3 text-right whitespace-nowrap font-mono">
                            {lang === 'bn' ? 'চেস্ট / হিপ (cm)' : 'Chest / Hip (cm)'}
                          </th>
                          <th className="p-3 text-right whitespace-nowrap font-mono">
                            {lang === 'bn' ? 'কোমর / Waist (cm)' : 'Waist (cm)'}
                          </th>
                          <th className="p-3 text-right whitespace-nowrap font-mono">
                            {lang === 'bn' ? 'বডি লেন্থ / ইনসিম (cm)' : 'Length / Inseam (cm)'}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                        {sys.rows.map((row) => (
                          <tr
                            key={row.sizeCode}
                            className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                          >
                            <td className="p-3 font-mono font-bold text-slate-900 dark:text-white whitespace-nowrap">
                              {row.sizeCode}
                            </td>
                            <td className="p-3 font-mono text-indigo-700 dark:text-indigo-300 font-semibold whitespace-nowrap">
                              {row.altEquivalent}
                            </td>
                            <td className="p-3">
                              {lang === 'bn' ? row.ageOrFitNoteBn : row.ageOrFitNoteEn}
                            </td>
                            <td className="p-3 text-right font-mono tabular-nums font-semibold whitespace-nowrap">
                              {row.chestOrBustCm}
                            </td>
                            <td className="p-3 text-right font-mono tabular-nums whitespace-nowrap">
                              {row.waistCm}
                            </td>
                            <td className="p-3 text-right font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                              {row.bodyLengthOrInseamCm}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}

            {filteredSizeSystems.length === 0 && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-3">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {lang === 'bn'
                    ? `"${sizeSystemSearch}" এর জন্য কোনো সাইজ পাওয়া যায়নি।`
                    : `No garment size matched "${sizeSystemSearch}".`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSystemId('all');
                    setSizeSystemSearch('');
                  }}
                  className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
                >
                  {lang === 'bn' ? 'সব সাইজ দেখুন' : 'Reset Filter'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          VIEW A: BUYER MEASUREMENT CHARTS (S/M/L + KIDS 98-164 + 10-18 + LADIES 34-44)
         ===================================================================== */}
      {directoryTab === 'specs' && (
        <>
          {/* Filter Toolbar: Brand, Market Country & Garment Category */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-wrap items-center justify-between gap-3">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px] max-w-xs">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'bn'
                    ? 'বায়ার বা সাইজ খুঁজুন (যেমন 98, 110, 10-18, S)...'
                    : 'Search buyer or size (98, 10-18, S)...'
                }
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            {/* Filter Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={buyerFilter}
                onChange={(e) => setBuyerFilter(e.target.value)}
                className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 outline-none"
              >
                <option value="All">{lang === 'bn' ? 'সকল বায়ার (All Buyers)' : 'All Buyers'}</option>
                <option value="H&M">H&M (Europe)</option>
                <option value="Zara">Zara (Europe)</option>
                <option value="Uniqlo">Uniqlo (Japan / Asia)</option>
                <option value="Walmart">Walmart (USA)</option>
                <option value="Target">Target (USA)</option>
                <option value="Levi's">Levi's (Global Denim)</option>
              </select>

              <select
                value={countryFilter}
                onChange={(e) => setCountryFilter(e.target.value)}
                className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 outline-none"
              >
                <option value="All">{lang === 'bn' ? 'সকল দেশ / মার্কেট' : 'All Countries'}</option>
                <option value="USA">USA (আমেরিকা)</option>
                <option value="Europe">Europe (ইউরোপ)</option>
                <option value="Japan">Japan (জাপান / এশিয়া)</option>
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 outline-none"
              >
                <option value="All">{lang === 'bn' ? 'সকল পোশাক ও সাইজ রেঞ্জ' : 'All Styles & Ranges'}</option>
                <option value="T-Shirt">T-Shirt (টি-শার্ট S–3XL)</option>
                <option value="Polo Shirt">Polo Shirt (পোলো S–XXL)</option>
                <option value="Hoodie">Hoodie (হুডি XS–XXL)</option>
                <option value="Woven Shirt">Woven Shirt (শার্ট)</option>
                <option value="Denim / Pants">Denim / Pants (প্যান্ট)</option>
                <option value="Kids CM (98–176)">Kids Height CM (98–164)</option>
                <option value="Girls / Teens (10–18)">Girls / Teens (10–18 / 8–20)</option>
                <option value="Ladies EU (34–46)">Ladies Numeric (EU 34–44)</option>
              </select>
            </div>
          </div>

          {/* Main Grid: Left Spec Navigator + Right Full Detail Spec Sheet */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Buyer & Brand List (4 cols) */}
            <div className="lg:col-span-4 space-y-2.5">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block px-1">
                {lang === 'bn' ? 'বায়ার স্পেক তালিকা নির্বাচন করুন:' : 'Select Buyer Specification:'}
              </span>

              <div className="space-y-2">
                {filteredSpecs.map((spec) => {
                  const isSelected = spec.id === selectedSpecId;
                  const baseSize = spec.sizes.find((s) => s.isSmall) || spec.sizes[0];
                  const firstSz = spec.sizes[0]?.size;
                  const lastSz = spec.sizes[spec.sizes.length - 1]?.size;

                  return (
                    <button
                      key={spec.id}
                      type="button"
                      onClick={() => handleSelectSpec(spec)}
                      className={`w-full text-left p-3.5 rounded-xl border transition flex items-start justify-between gap-3 cursor-pointer ${
                        isSelected
                          ? 'bg-indigo-50/70 dark:bg-indigo-950/50 border-indigo-400 dark:border-indigo-500 ring-2 ring-indigo-500/10 shadow-xs'
                          : 'bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border-slate-200/80 dark:border-slate-800'
                      }`}
                    >
                      <div className="space-y-1 flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                            {spec.buyer}
                          </span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold">
                            {spec.country}
                          </span>
                          <span className="text-[10px] font-mono text-amber-700 dark:text-amber-300 font-semibold">
                            {firstSz}–{lastSz}
                          </span>
                        </div>

                        <div className="text-xs font-medium text-slate-700 dark:text-slate-300">
                          {spec.category} · {lang === 'bn' ? spec.bnFitType : spec.fitType}
                        </div>

                        {baseSize && (
                          <div className="text-[11px] text-indigo-700 dark:text-indigo-400 font-mono font-medium pt-1">
                            Base {baseSize.size}: Length {formatVal(baseSize.bodyLengthHsp)}
                            {baseSize.halfChest > 0 && ` | Chest ${formatVal(baseSize.halfChest)}`}
                          </div>
                        )}
                      </div>

                      <ChevronRight
                        className={`w-4 h-4 mt-1 transition shrink-0 ${
                          isSelected
                            ? 'text-indigo-600 dark:text-indigo-400 translate-x-0.5'
                            : 'text-slate-300 dark:text-slate-600'
                        }`}
                      />
                    </button>
                  );
                })}

                {filteredSpecs.length === 0 && (
                  <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 text-center text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'bn' ? 'কোনো বায়ার স্পেক পাওয়া যায়নি।' : 'No buyer specs match filter.'}
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Complete Measurement Spec & Size Spotlight (8 cols) */}
            <div className="lg:col-span-8 space-y-5">
              {/* Card Header */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-lg font-black text-slate-900 dark:text-slate-100">
                        {currentSpec.buyer} — {currentSpec.category}
                      </span>
                      <span className="text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded">
                        {lang === 'bn' ? currentSpec.bnCountryLabel : currentSpec.countryLabel}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                      {lang === 'bn' ? currentSpec.bnDescription : currentSpec.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopySpecs}
                      className="px-3 py-1.5 text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg transition flex items-center gap-1.5 cursor-pointer"
                    >
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                      )}
                      <span>
                        {copied ? (lang === 'bn' ? 'কপি হয়েছে' : 'Copied!') : lang === 'bn' ? 'স্পেক কপি' : 'Copy Specs'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Interactive Size Tabs */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                      <Scaling className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                      {lang === 'bn' ? 'সাইজ নির্বাচন করুন:' : 'Select Garment Size:'}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                      {unitMode === 'cm' ? 'পরিমাপ: সেন্টিমিটার (cm)' : 'Units: Inches (in)'}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {currentSpec.sizes.map((s) => {
                      const isCurrent = s.size === currentSizeData.size;
                      const isBase = Boolean(s.isSmall);

                      return (
                        <button
                          key={s.size}
                          type="button"
                          onClick={() => setSelectedSize(s.size)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold font-mono transition flex items-center gap-1.5 cursor-pointer ${
                            isCurrent
                              ? 'bg-indigo-600 text-white shadow-xs'
                              : isBase
                              ? 'bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700'
                              : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {isBase && <span className="text-[10px] text-amber-500 font-sans">★</span>}
                          <span>{s.size}</span>
                          {isBase && (
                            <span
                              className={`text-[10px] font-sans ${
                                isCurrent ? 'text-indigo-200' : 'text-amber-700 dark:text-amber-300'
                              }`}
                            >
                              ({lang === 'bn' ? 'বেস' : 'Base'})
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Quick 3-Size Milestone Strip */}
                  {quickSpotlightSizes.length > 0 && (
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {quickSpotlightSizes.map((sRow) => {
                        const active = currentSizeData.size === sRow.size;
                        return (
                          <button
                            key={sRow.size}
                            type="button"
                            onClick={() => setSelectedSize(sRow.size)}
                            className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                              active
                                ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-400 dark:border-indigo-500'
                                : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                            }`}
                          >
                            <div className="flex items-center justify-between text-xs font-bold mb-1">
                              <span className="text-slate-900 dark:text-slate-100 font-mono">
                                {sRow.size === 'S'
                                  ? lang === 'bn' ? 'S (স্মল)' : 'S (Small)'
                                  : sRow.size === 'M'
                                  ? lang === 'bn' ? 'M (মিডিয়াম)' : 'M (Medium)'
                                  : sRow.size === 'L'
                                  ? lang === 'bn' ? 'L (লার্জ)' : 'L (Large)'
                                  : `${lang === 'bn' ? 'সাইজ' : 'Size'} ${sRow.size}`}
                              </span>
                              <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400">
                                {active ? (lang === 'bn' ? 'নির্বাচিত' : 'Selected') : ''}
                              </span>
                            </div>
                            <div className="text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-300 space-y-0.5">
                              <div>
                                {lang === 'bn' ? 'লেন্থ:' : 'Len:'}{' '}
                                <strong className="text-slate-900 dark:text-white">
                                  {formatVal(sRow.bodyLengthHsp)}
                                </strong>
                              </div>
                              {sRow.halfChest > 0 ? (
                                <div>
                                  {lang === 'bn' ? '১/২ চেস্ট:' : '1/2 Chest:'}{' '}
                                  <strong className="text-slate-900 dark:text-white">
                                    {formatVal(sRow.halfChest)}
                                  </strong>
                                </div>
                              ) : (
                                <div>
                                  {lang === 'bn' ? 'কোমর:' : 'Waist:'}{' '}
                                  <strong className="text-slate-900 dark:text-white">
                                    {formatVal(sRow.waistRelaxed || 0)}
                                  </strong>
                                </div>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Spotlight Card: Exact Measurements */}
                <div className="bg-slate-900 text-white rounded-xl p-5 shadow-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="px-2.5 h-7 rounded-lg bg-amber-400 text-slate-950 font-black flex items-center justify-center font-mono text-xs shrink-0">
                        {currentSizeData.size}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white leading-tight">
                          {lang === 'bn'
                            ? `সাইজ "${currentSizeData.size}" এর সম্পূর্ণ বডি মেজারমেন্ট`
                            : `Size ${currentSizeData.size} Complete Body Measurements`}
                        </h4>
                        <span className="text-[11px] text-indigo-300">
                          {currentSpec.buyer} · {currentSpec.countryLabel} ·{' '}
                          {lang === 'bn' ? currentSpec.bnFitType : currentSpec.fitType}
                        </span>
                      </div>
                    </div>

                    <span className="text-xs font-mono font-bold text-amber-300 bg-amber-400/10 px-2.5 py-1 rounded border border-amber-400/30">
                      {unitMode.toUpperCase()}
                    </span>
                  </div>

                  {/* High-Impact Measurement KPI Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs">
                    <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/80">
                      <span className="text-[11px] text-slate-400 font-semibold block uppercase">
                        {lang === 'bn' ? 'বডি লেন্থ (Body Length HSP)' : 'Body Length (HSP)'}
                      </span>
                      <span className="text-xl font-black text-amber-300 font-mono tabular-nums mt-0.5 block">
                        {formatVal(currentSizeData.bodyLengthHsp)}
                      </span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        {lang === 'bn' ? 'হাই শোল্ডার পয়েন্ট থেকে' : 'High shoulder point to hem'}
                      </span>
                    </div>

                    {currentSizeData.halfChest > 0 && (
                      <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/80">
                        <span className="text-[11px] text-slate-400 font-semibold block uppercase">
                          {lang === 'bn' ? '১/২ চেস্ট প্রস্থ (1/2 Chest)' : '1/2 Chest Width'}
                        </span>
                        <span className="text-xl font-black text-white font-mono tabular-nums mt-0.5 block">
                          {formatVal(currentSizeData.halfChest)}
                        </span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">
                          {lang === 'bn' ? 'আর্মহোলের ২.৫ সেমি নিচে' : '2.5cm below armhole'}
                        </span>
                      </div>
                    )}

                    {currentSizeData.acrossShoulder > 0 && (
                      <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/80">
                        <span className="text-[11px] text-slate-400 font-semibold block uppercase">
                          {lang === 'bn' ? 'শোল্ডার প্রস্থ (Shoulder)' : 'Across Shoulder'}
                        </span>
                        <span className="text-xl font-black text-white font-mono tabular-nums mt-0.5 block">
                          {formatVal(currentSizeData.acrossShoulder)}
                        </span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">
                          {lang === 'bn' ? 'সিম থেকে সিম' : 'Seam to seam width'}
                        </span>
                      </div>
                    )}

                    {currentSizeData.sleeveLength > 0 && (
                      <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/80">
                        <span className="text-[11px] text-slate-400 font-semibold block uppercase">
                          {lang === 'bn' ? 'হাতার ঝুল (Sleeve)' : 'Sleeve Length'}
                        </span>
                        <span className="text-xl font-black text-white font-mono tabular-nums mt-0.5 block">
                          {formatVal(currentSizeData.sleeveLength)}
                        </span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">
                          {lang === 'bn' ? 'শোল্ডার হেড থেকে কাফ' : 'From shoulder head to cuff'}
                        </span>
                      </div>
                    )}

                    {currentSizeData.armholeCurved > 0 && (
                      <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/80">
                        <span className="text-[11px] text-slate-400 font-semibold block uppercase">
                          {lang === 'bn' ? 'আমহোল কার্ভ (Armhole)' : 'Armhole (Curved)'}
                        </span>
                        <span className="text-lg font-bold text-indigo-300 font-mono tabular-nums mt-0.5 block">
                          {formatVal(currentSizeData.armholeCurved)}
                        </span>
                      </div>
                    )}

                    {currentSizeData.bottomSweep > 0 && (
                      <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/80">
                        <span className="text-[11px] text-slate-400 font-semibold block uppercase">
                          {lang === 'bn' ? 'বটম ঘের (Bottom Sweep)' : 'Bottom Opening'}
                        </span>
                        <span className="text-lg font-bold text-indigo-300 font-mono tabular-nums mt-0.5 block">
                          {formatVal(currentSizeData.bottomSweep)}
                        </span>
                      </div>
                    )}

                    {currentSizeData.waistRelaxed && currentSizeData.waistRelaxed > 0 ? (
                      <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/80">
                        <span className="text-[11px] text-slate-400 font-semibold block uppercase">
                          {lang === 'bn' ? 'কোমর (Waist Relaxed)' : 'Waist (Relaxed)'}
                        </span>
                        <span className="text-lg font-bold text-amber-300 font-mono tabular-nums mt-0.5 block">
                          {formatVal(currentSizeData.waistRelaxed)}
                        </span>
                      </div>
                    ) : null}

                    {currentSizeData.inseamLength && currentSizeData.inseamLength > 0 ? (
                      <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/80">
                        <span className="text-[11px] text-slate-400 font-semibold block uppercase">
                          {lang === 'bn' ? 'ইনসিম (Inseam Length)' : 'Inseam Length'}
                        </span>
                        <span className="text-lg font-bold text-emerald-300 font-mono tabular-nums mt-0.5 block">
                          {formatVal(currentSizeData.inseamLength)}
                        </span>
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Pattern Grading Rules & Shrinkage Allowance */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-900 rounded-xl text-indigo-900 dark:text-indigo-200">
                    <span className="font-bold text-[11px] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                      {lang === 'bn' ? 'প্যাটার্ন গ্রেডিং নিয়ম (Grading Rule):' : 'Grading Increment:'}
                    </span>
                    <p className="font-medium text-xs leading-relaxed">
                      {lang === 'bn' ? currentSpec.bnGradingRule : currentSpec.gradingRule}
                    </p>
                  </div>

                  <div className="p-3 bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-900 rounded-xl text-amber-900 dark:text-amber-200">
                    <span className="font-bold text-[11px] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      {lang === 'bn' ? 'ওয়াশ ও শ্রিঙ্কেজ এলাউন্স:' : 'Wash Shrinkage Allowance:'}
                    </span>
                    <p className="font-medium text-xs leading-relaxed">
                      {currentSpec.shrinkageAllowance}
                    </p>
                  </div>
                </div>

                {/* Critical Patternmaker Points */}
                <div className="pt-2">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider block mb-2">
                    {lang === 'bn'
                      ? 'বায়ার টেকনিক্যাল টিমের বিশেষ পয়েন্ট ও সতর্কতা:'
                      : 'Buyer Technical Critical Inspection Points:'}
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    {(lang === 'bn' ? currentSpec.bnCriticalPoints : currentSpec.criticalPoints).map(
                      (point, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>

              {/* Full Comparative Table: All Sizes Side-by-Side */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {lang === 'bn'
                      ? `সকল সাইজের গ্রেডিং মেজারমেন্ট চার্ট (${currentSpec.sizes[0]?.size} থেকে ${currentSpec.sizes[currentSpec.sizes.length - 1]?.size})`
                      : 'Complete Multi-Size Grading Matrix'}
                  </h3>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                    {currentSpec.buyer} · {currentSpec.category}
                  </span>
                </div>

                <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">
                      <tr>
                        <th className="p-2.5 font-sans whitespace-nowrap">
                          Point of Measurement (POM)
                        </th>
                        {currentSpec.sizes.map((s) => (
                          <th
                            key={s.size}
                            className={`p-2.5 text-right whitespace-nowrap ${
                              s.size === currentSizeData.size
                                ? 'bg-indigo-100/70 dark:bg-indigo-950/70 text-indigo-950 dark:text-indigo-200 font-black'
                                : s.isSmall
                                ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 font-bold'
                                : ''
                            }`}
                          >
                            {s.size} {s.size === 'S' ? '(Small)' : ''}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                      <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                        <td className="p-2.5 font-sans font-bold text-slate-900 dark:text-slate-100">
                          {lang === 'bn' ? 'বডি দৈর্ঘ্য (Body Length HSP)' : 'Body Length (HSP)'}
                        </td>
                        {currentSpec.sizes.map((s) => (
                          <td
                            key={s.size}
                            className={`p-2.5 text-right font-bold tabular-nums ${
                              s.size === currentSizeData.size
                                ? 'bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200'
                                : ''
                            }`}
                          >
                            {formatVal(s.bodyLengthHsp)}
                          </td>
                        ))}
                      </tr>

                      {currentSpec.sizes[0].halfChest > 0 && (
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="p-2.5 font-sans font-bold text-slate-900 dark:text-slate-100">
                            {lang === 'bn' ? '১/২ চেস্ট (1/2 Chest Width)' : '1/2 Chest Width'}
                          </td>
                          {currentSpec.sizes.map((s) => (
                            <td
                              key={s.size}
                              className={`p-2.5 text-right font-bold tabular-nums ${
                                s.size === currentSizeData.size
                                  ? 'bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200'
                                  : ''
                              }`}
                            >
                              {formatVal(s.halfChest)}
                            </td>
                          ))}
                        </tr>
                      )}

                      {currentSpec.sizes[0].acrossShoulder > 0 && (
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="p-2.5 font-sans text-slate-800 dark:text-slate-200">
                            {lang === 'bn' ? 'শোল্ডার প্রস্থ (Across Shoulder)' : 'Across Shoulder'}
                          </td>
                          {currentSpec.sizes.map((s) => (
                            <td
                              key={s.size}
                              className={`p-2.5 text-right tabular-nums ${
                                s.size === currentSizeData.size
                                  ? 'bg-indigo-50/50 dark:bg-indigo-950/40 font-bold text-indigo-900 dark:text-indigo-200'
                                  : ''
                              }`}
                            >
                              {formatVal(s.acrossShoulder)}
                            </td>
                          ))}
                        </tr>
                      )}

                      {currentSpec.sizes[0].sleeveLength > 0 && (
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="p-2.5 font-sans text-slate-800 dark:text-slate-200">
                            {lang === 'bn' ? 'হাতার দৈর্ঘ্য (Sleeve Length)' : 'Sleeve Length'}
                          </td>
                          {currentSpec.sizes.map((s) => (
                            <td
                              key={s.size}
                              className={`p-2.5 text-right tabular-nums ${
                                s.size === currentSizeData.size
                                  ? 'bg-indigo-50/50 dark:bg-indigo-950/40 font-bold text-indigo-900 dark:text-indigo-200'
                                  : ''
                              }`}
                            >
                              {formatVal(s.sleeveLength)}
                            </td>
                          ))}
                        </tr>
                      )}

                      {currentSpec.sizes[0].armholeCurved > 0 && (
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="p-2.5 font-sans text-slate-800 dark:text-slate-200">
                            {lang === 'bn' ? 'আমহোল কার্ভ (Armhole)' : 'Armhole (Curved)'}
                          </td>
                          {currentSpec.sizes.map((s) => (
                            <td
                              key={s.size}
                              className={`p-2.5 text-right tabular-nums ${
                                s.size === currentSizeData.size
                                  ? 'bg-indigo-50/50 dark:bg-indigo-950/40 font-bold text-indigo-900 dark:text-indigo-200'
                                  : ''
                              }`}
                            >
                              {formatVal(s.armholeCurved)}
                            </td>
                          ))}
                        </tr>
                      )}

                      {currentSpec.sizes[0].bottomSweep > 0 && (
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="p-2.5 font-sans text-slate-800 dark:text-slate-200">
                            {lang === 'bn' ? 'নিচের ঘের (Bottom Sweep)' : 'Bottom Opening'}
                          </td>
                          {currentSpec.sizes.map((s) => (
                            <td
                              key={s.size}
                              className={`p-2.5 text-right tabular-nums ${
                                s.size === currentSizeData.size
                                  ? 'bg-indigo-50/50 dark:bg-indigo-950/40 font-bold text-indigo-900 dark:text-indigo-200'
                                  : ''
                              }`}
                            >
                              {formatVal(s.bottomSweep)}
                            </td>
                          ))}
                        </tr>
                      )}

                      {currentSpec.sizes[0].waistRelaxed && currentSpec.sizes[0].waistRelaxed > 0 ? (
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="p-2.5 font-sans text-slate-800 dark:text-slate-200">
                            {lang === 'bn' ? 'কোমরের মাপ (Waist Relaxed)' : 'Waist (Relaxed)'}
                          </td>
                          {currentSpec.sizes.map((s) => (
                            <td
                              key={s.size}
                              className={`p-2.5 text-right tabular-nums ${
                                s.size === currentSizeData.size
                                  ? 'bg-indigo-50/50 dark:bg-indigo-950/40 font-bold text-indigo-900 dark:text-indigo-200'
                                  : ''
                              }`}
                            >
                              {formatVal(s.waistRelaxed || 0)}
                            </td>
                          ))}
                        </tr>
                      ) : null}

                      {currentSpec.sizes[0].inseamLength && currentSpec.sizes[0].inseamLength > 0 ? (
                        <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="p-2.5 font-sans text-slate-800 dark:text-slate-200">
                            {lang === 'bn' ? 'ইনসিম দৈর্ঘ্য (Inseam Length)' : 'Inseam Length'}
                          </td>
                          {currentSpec.sizes.map((s) => (
                            <td
                              key={s.size}
                              className={`p-2.5 text-right tabular-nums ${
                                s.size === currentSizeData.size
                                  ? 'bg-indigo-50/50 dark:bg-indigo-950/40 font-bold text-indigo-900 dark:text-indigo-200'
                                  : ''
                              }`}
                            >
                              {formatVal(s.inseamLength || 0)}
                            </td>
                          ))}
                        </tr>
                      ) : null}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
