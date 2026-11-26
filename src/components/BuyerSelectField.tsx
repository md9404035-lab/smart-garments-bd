import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ChevronDown, Search, Check, Globe, Plus } from 'lucide-react';
import { BANGLADESH_BUYERS_LIST, BuyerRegion } from '../data/bangladeshBuyers';
import { Language } from '../utils/translations';
import { TargetMarket } from '../types/sample';

export interface BuyerOption {
  name: string;
  groupLabel: string;
  region: BuyerRegion;
  targetMarket: TargetMarket;
}

const REGION_TO_TARGET_MARKET: Record<BuyerRegion, TargetMarket> = {
  Europe: 'Europe',
  UK: 'UK',
  'USA / Canada': 'USA',
  'Japan / Asia': 'Japan',
  Australia: 'Australia',
};

const EXTRA_INDIVIDUAL_BUYERS: BuyerOption[] = [
  { name: 'H&M', groupLabel: 'H&M Group', region: 'Europe', targetMarket: 'Europe' },
  { name: 'COS', groupLabel: 'H&M Group', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Zara', groupLabel: 'Inditex Group', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Bershka', groupLabel: 'Inditex Group', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Pull&Bear', groupLabel: 'Inditex Group', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Stradivarius', groupLabel: 'Inditex Group', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Massimo Dutti', groupLabel: 'Inditex Group', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Jack & Jones', groupLabel: 'Bestseller Group', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Vero Moda', groupLabel: 'Bestseller Group', region: 'Europe', targetMarket: 'Europe' },
  { name: 'ONLY', groupLabel: 'Bestseller Group', region: 'Europe', targetMarket: 'Europe' },
  { name: 'C&A', groupLabel: 'C&A Europe', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Lidl (Esmara / Livergy)', groupLabel: 'Lidl Germany', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Aldi', groupLabel: 'Aldi Germany', region: 'Europe', targetMarket: 'Europe' },
  { name: 'KiK', groupLabel: 'KiK Textilien', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Tom Tailor', groupLabel: 'Tom Tailor Germany', region: 'Europe', targetMarket: 'Europe' },
  { name: 's.Oliver', groupLabel: 's.Oliver Germany', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Mango', groupLabel: 'Mango Spain', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Kiabi', groupLabel: 'Kiabi France', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Celio', groupLabel: 'Celio France', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Carrefour (Tex)', groupLabel: 'Carrefour France', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Decathlon', groupLabel: 'Decathlon Sports', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Puma', groupLabel: 'Puma Activewear', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Adidas', groupLabel: 'Adidas Performance', region: 'Europe', targetMarket: 'Europe' },
  { name: 'Marks & Spencer (M&S)', groupLabel: 'UK Department', region: 'UK', targetMarket: 'UK' },
  { name: 'Primark', groupLabel: 'Primark UK/EU', region: 'UK', targetMarket: 'UK' },
  { name: 'Next UK', groupLabel: 'Next PLC', region: 'UK', targetMarket: 'UK' },
  { name: 'Tesco (F&F)', groupLabel: 'Tesco UK', region: 'UK', targetMarket: 'UK' },
  { name: 'ASDA (George)', groupLabel: 'George UK', region: 'UK', targetMarket: 'UK' },
  { name: 'Sainsbury’s (Tu)', groupLabel: 'Sainsbury UK', region: 'UK', targetMarket: 'UK' },
  { name: 'New Look', groupLabel: 'New Look UK', region: 'UK', targetMarket: 'UK' },
  { name: 'River Island', groupLabel: 'River Island UK', region: 'UK', targetMarket: 'UK' },
  { name: 'Matalan', groupLabel: 'Matalan UK', region: 'UK', targetMarket: 'UK' },
  { name: 'Walmart', groupLabel: 'Walmart USA', region: 'USA / Canada', targetMarket: 'USA' },
  { name: 'Target USA', groupLabel: 'Target Corp', region: 'USA / Canada', targetMarket: 'USA' },
  { name: 'Gap', groupLabel: 'Gap Inc.', region: 'USA / Canada', targetMarket: 'USA' },
  { name: 'Old Navy', groupLabel: 'Gap Inc.', region: 'USA / Canada', targetMarket: 'USA' },
  { name: 'Banana Republic', groupLabel: 'Gap Inc.', region: 'USA / Canada', targetMarket: 'USA' },
  { name: 'Tommy Hilfiger (PVH)', groupLabel: 'PVH Corp', region: 'USA / Canada', targetMarket: 'USA' },
  { name: 'Calvin Klein (PVH)', groupLabel: 'PVH Corp', region: 'USA / Canada', targetMarket: 'USA' },
  { name: "Levi's", groupLabel: 'Levi Strauss', region: 'USA / Canada', targetMarket: 'USA' },
  { name: 'American Eagle', groupLabel: 'AEO USA', region: 'USA / Canada', targetMarket: 'USA' },
  { name: 'Ralph Lauren', groupLabel: 'Polo RL', region: 'USA / Canada', targetMarket: 'USA' },
  { name: "Carter's / OshKosh", groupLabel: "Carter's Kids", region: 'USA / Canada', targetMarket: 'USA' },
  { name: 'Costco (Kirkland)', groupLabel: 'Costco Wholesale', region: 'USA / Canada', targetMarket: 'USA' },
  { name: 'JCPenney', groupLabel: 'JCPenney USA', region: 'USA / Canada', targetMarket: 'USA' },
  { name: 'Kohl’s', groupLabel: 'Kohl’s USA', region: 'USA / Canada', targetMarket: 'USA' },
  { name: 'Nike', groupLabel: 'Nike Sports', region: 'USA / Canada', targetMarket: 'USA' },
  { name: 'Under Armour', groupLabel: 'Under Armour', region: 'USA / Canada', targetMarket: 'USA' },
  { name: 'Lululemon', groupLabel: 'Lululemon Athletica', region: 'USA / Canada', targetMarket: 'USA' },
  { name: 'Uniqlo', groupLabel: 'Fast Retailing', region: 'Japan / Asia', targetMarket: 'Japan' },
  { name: 'GU', groupLabel: 'Fast Retailing', region: 'Japan / Asia', targetMarket: 'Japan' },
  { name: 'Muji', groupLabel: 'Ryohin Keikaku', region: 'Japan / Asia', targetMarket: 'Japan' },
  { name: 'Shimamura', groupLabel: 'Shimamura Japan', region: 'Japan / Asia', targetMarket: 'Japan' },
  { name: 'Aeon (Topvalu)', groupLabel: 'Aeon Japan', region: 'Japan / Asia', targetMarket: 'Japan' },
  { name: 'Kmart Australia', groupLabel: 'Wesfarmers AU', region: 'Australia', targetMarket: 'Australia' },
  { name: 'Cotton On', groupLabel: 'Cotton On Group', region: 'Australia', targetMarket: 'Australia' },
  { name: 'Target Australia', groupLabel: 'Target AU', region: 'Australia', targetMarket: 'Australia' },
  { name: 'Big W', groupLabel: 'Woolworths AU', region: 'Australia', targetMarket: 'Australia' },
  { name: 'Country Road', groupLabel: 'Country Road AU', region: 'Australia', targetMarket: 'Australia' },
];

export const ALL_BUYER_OPTIONS: BuyerOption[] = (() => {
  const map = new Map<string, BuyerOption>();
  for (const b of EXTRA_INDIVIDUAL_BUYERS) {
    map.set(b.name.toLowerCase(), b);
  }
  for (const bg of BANGLADESH_BUYERS_LIST) {
    if (!map.has(bg.name.toLowerCase())) {
      map.set(bg.name.toLowerCase(), {
        name: bg.name,
        groupLabel: bg.specialtySegment,
        region: bg.region,
        targetMarket: REGION_TO_TARGET_MARKET[bg.region],
      });
    }
  }
  return Array.from(map.values());
})();

interface BuyerSelectFieldProps {
  value: string;
  onChange: (buyerName: string, suggestedMarket?: TargetMarket) => void;
  lang: Language;
  placeholder?: string;
  compact?: boolean;
  required?: boolean;
}

export const BuyerSelectField: React.FC<BuyerSelectFieldProps> = ({
  value,
  onChange,
  lang,
  placeholder,
  compact = false,
  required = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState<'ALL' | BuyerRegion>('ALL');
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredBuyers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_BUYER_OPTIONS.filter((b) => {
      const matchReg = regionFilter === 'ALL' || b.region === regionFilter;
      if (!matchReg) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.groupLabel.toLowerCase().includes(q) ||
        b.region.toLowerCase().includes(q)
      );
    });
  }, [search, regionFilter]);

  const handleSelectOption = (opt: BuyerOption) => {
    onChange(opt.name, opt.targetMarket);
    setSearch('');
    setIsOpen(false);
  };

  const handleUseCustom = () => {
    const clean = search.trim();
    if (!clean) return;
    onChange(clean);
    setSearch('');
    setIsOpen(false);
  };

  const regionPills: { id: 'ALL' | BuyerRegion; label: string }[] = [
    { id: 'ALL', label: lang === 'bn' ? 'সব' : 'All' },
    { id: 'Europe', label: 'Europe' },
    { id: 'UK', label: 'UK' },
    { id: 'USA / Canada', label: 'USA' },
    { id: 'Japan / Asia', label: 'Japan' },
    { id: 'Australia', label: 'AU' },
  ];

  return (
    <div ref={containerRef} className="relative">
      <div className="relative flex items-center">
        <input
          type="text"
          required={required}
          value={value}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          placeholder={
            placeholder ||
            (lang === 'bn'
              ? 'বায়ার সিলেক্ট করুন বা নাম লিখুন...'
              : 'Select or type buyer name...')
          }
          className={`w-full pr-8 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 outline-none ${
            compact
              ? 'px-2.5 py-1.5 rounded-lg text-xs'
              : 'p-2.5 rounded-lg text-xs font-medium'
          }`}
        />
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={lang === 'bn' ? 'বায়ার তালিকা খুলুন' : 'Toggle buyer list'}
          className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer"
        >
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {isOpen && (
        <div className="absolute left-0 right-0 mt-1.5 min-w-[270px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl z-50 overflow-hidden">
          {/* Search + Region Filter inside Dropdown */}
          <div className="p-2.5 border-b border-slate-100 dark:border-slate-800 space-y-2 bg-slate-50/80 dark:bg-slate-950/60">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  lang === 'bn'
                    ? 'বায়ার খুঁজুন (H&M, Zara, Primark, Uniqlo)...'
                    : 'Search buyer (H&M, Zara, Primark, Uniqlo)...'
                }
                className="w-full pl-8 pr-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex flex-wrap gap-1">
              {regionPills.map((rp) => (
                <button
                  key={rp.id}
                  type="button"
                  onClick={() => setRegionFilter(rp.id)}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition cursor-pointer ${
                    regionFilter === rp.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {rp.label}
                </button>
              ))}
            </div>
          </div>

          {/* Buyer Options List */}
          <div className="max-h-56 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80">
            {filteredBuyers.map((opt) => {
              const isSelected = value.trim().toLowerCase() === opt.name.toLowerCase();
              return (
                <button
                  key={opt.name}
                  type="button"
                  onClick={() => handleSelectOption(opt)}
                  className={`w-full px-3 py-2 text-left flex items-center justify-between gap-2 text-xs transition cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-200 font-bold'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-semibold truncate">{opt.name}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <Globe className="w-2.5 h-2.5 text-indigo-500 shrink-0" />
                      <span>{opt.region}</span>
                      <span>·</span>
                      <span className="truncate">{opt.groupLabel}</span>
                    </div>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />}
                </button>
              );
            })}

            {search.trim() && (
              <button
                type="button"
                onClick={handleUseCustom}
                className="w-full px-3 py-2.5 text-left bg-emerald-50/70 dark:bg-emerald-950/30 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>
                  {lang === 'bn'
                    ? `"${search.trim()}" বায়ার হিসেবে ব্যবহার করুন`
                    : `Use custom buyer "${search.trim()}"`}
                </span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
