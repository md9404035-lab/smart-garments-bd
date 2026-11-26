import React, { useState, useEffect, useMemo } from 'react';
import {
  Wrench,
  Cog,
  Building2,
  Search,
  AlertTriangle,
  CheckCircle2,
  Plus,
  Trash2,
  Phone,
  MapPin,
  ShieldCheck,
  Gauge,
  ZoomIn,
  X,
  Camera,
  TableProperties,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { Language } from '../utils/translations';
import {
  MACHINE_TIMING_SPECS,
  SPARE_PARTS_CATALOG,
  PARTS_PARTY_DIRECTORY,
  INITIAL_LOCAL_PARTIES,
  SPARE_PARTS_OVERVIEW_IMAGE,
  SPARE_PARTS_CALLOUTS,
  SavedLocalParty,
  SparePartItem,
  GalleryPhotoItem,
} from '../data/machineTimingAndParts';
import { TimingVisualDiagram } from './TimingVisualDiagram';

interface MachineTimingPartsTabProps {
  lang: Language;
  defaultInnerTab?: 'timing' | 'parts' | 'parties';
  initialTimingId?: string | null;
}

const LOCAL_PARTIES_KEY = 'smart_garments_parts_parties_v1';

export const MachineTimingPartsTab: React.FC<MachineTimingPartsTabProps> = ({
  lang,
  defaultInnerTab = 'timing',
  initialTimingId,
}) => {
  const [innerTab, setInnerTab] = useState<'timing' | 'parts' | 'parties'>(defaultInnerTab);
  const [eraFilter, setEraFilter] = useState<'all' | 'photo-series' | '2010-15' | 'updated'>(
    initialTimingId?.startsWith('photo-series-') ? 'photo-series' : 'all'
  );
  const [machineQuery, setMachineQuery] = useState('');
  const [showMasterChart, setShowMasterChart] = useState(false);
  const [selectedTimingId, setSelectedTimingId] = useState<string>(
    initialTimingId || MACHINE_TIMING_SPECS[0].id
  );
  const [zoomedImage, setZoomedImage] = useState<{
    url: string;
    title: string;
    caption?: string;
    gallery?: GalleryPhotoItem[];
    index?: number;
  } | null>(null);

  useEffect(() => {
    if (initialTimingId) {
      setInnerTab('timing');
      setEraFilter(initialTimingId.startsWith('photo-series-') ? 'photo-series' : 'all');
      setMachineQuery('');
      setShowMasterChart(false);
      setSelectedTimingId(initialTimingId);
    }
  }, [initialTimingId]);

  // Parts search & filter
  const [partMachineFilter, setPartMachineFilter] = useState<'All' | SparePartItem['machineType']>('All');
  const [partQuery, setPartQuery] = useState('');

  // Custom Local Parts Party Directory
  const [localParties, setLocalParties] = useState<SavedLocalParty[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_PARTIES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return INITIAL_LOCAL_PARTIES;
  });

  const [newPartyName, setNewPartyName] = useState('');
  const [newContactPerson, setNewContactPerson] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newSpecialty, setNewSpecialty] = useState('');
  const [newArea, setNewArea] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_PARTIES_KEY, JSON.stringify(localParties));
    } catch {
      // ignore
    }
  }, [localParties]);

  const filteredTimingSpecs = useMemo(() => {
    const byEra =
      eraFilter === 'photo-series'
        ? MACHINE_TIMING_SPECS.filter((t) => t.eraTag === 'photo-series')
        : eraFilter === '2010-15'
        ? MACHINE_TIMING_SPECS.filter((t) => t.eraTag === '2010-15')
        : eraFilter === 'updated'
        ? MACHINE_TIMING_SPECS.filter((t) => t.isNewUpdated && t.eraTag !== '2010-15' && t.eraTag !== 'photo-series')
        : MACHINE_TIMING_SPECS;

    const q = machineQuery.trim().toLowerCase();
    if (!q) return byEra;
    return byEra.filter(
      (t) =>
        t.machineBn.toLowerCase().includes(q) ||
        t.machineEn.toLowerCase().includes(q) ||
        t.models.toLowerCase().includes(q) ||
        t.needleSystem.toLowerCase().includes(q)
    );
  }, [eraFilter, machineQuery]);

  const countPhotoSeries = useMemo(
    () => MACHINE_TIMING_SPECS.filter((t) => t.eraTag === 'photo-series').length,
    []
  );

  const count201015 = useMemo(
    () => MACHINE_TIMING_SPECS.filter((t) => t.eraTag === '2010-15').length,
    []
  );

  const countUpdated = useMemo(
    () => MACHINE_TIMING_SPECS.filter((t) => t.isNewUpdated && t.eraTag !== '2010-15' && t.eraTag !== 'photo-series').length,
    []
  );

  const activeTiming = useMemo(
    () =>
      filteredTimingSpecs.find((t) => t.id === selectedTimingId) ||
      filteredTimingSpecs[0] ||
      MACHINE_TIMING_SPECS[0],
    [filteredTimingSpecs, selectedTimingId]
  );

  const activeTimingIndex = Math.max(
    0,
    filteredTimingSpecs.findIndex((t) => t.id === activeTiming.id)
  );
  const prevMachine =
    activeTimingIndex > 0 ? filteredTimingSpecs[activeTimingIndex - 1] : null;
  const nextMachine =
    activeTimingIndex < filteredTimingSpecs.length - 1
      ? filteredTimingSpecs[activeTimingIndex + 1]
      : null;

  const filteredParts = useMemo(() => {
    const q = partQuery.trim().toLowerCase();
    return SPARE_PARTS_CATALOG.filter((p) => {
      const matchType = partMachineFilter === 'All' || p.machineType === partMachineFilter;
      if (!q) return matchType;
      return (
        matchType &&
        (p.partNameBn.toLowerCase().includes(q) ||
          p.partNameEn.toLowerCase().includes(q) ||
          p.oemPartNo.toLowerCase().includes(q) ||
          p.topBrands.toLowerCase().includes(q) ||
          p.functionBn.toLowerCase().includes(q))
      );
    });
  }, [partMachineFilter, partQuery]);

  const handleAddParty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPartyName.trim()) return;
    const item: SavedLocalParty = {
      id: `party-${Date.now()}`,
      partyName: newPartyName.trim(),
      contactPerson: newContactPerson.trim() || (lang === 'bn' ? 'সেলস ও সাপ্লাই ডেস্ক' : 'Sales Desk'),
      phone: newPhone.trim(),
      specialty: newSpecialty.trim() || (lang === 'bn' ? 'সেলাই মেশিন স্পেয়ার পার্টস' : 'Sewing Machine Spare Parts'),
      area: newArea.trim() || (lang === 'bn' ? 'ঢাকা / গাজীপুর' : 'Dhaka / Gazipur'),
    };
    setLocalParties((prev) => [item, ...prev]);
    setNewPartyName('');
    setNewContactPerson('');
    setNewPhone('');
    setNewSpecialty('');
    setNewArea('');
  };

  const handleDeleteParty = (id: string) => {
    setLocalParties((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="space-y-5">
      {/* Inner Switcher Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
            {lang === 'bn'
              ? 'সুইং মেশিন টাইমিং (ছবি ও ডায়াগ্রামসহ), পার্টস ও পার্টস পার্টি'
              : 'Sewing Machine Timing (Photos & Schematics), Spare Parts & Suppliers'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'bn'
              ? 'ছবি জুম করে হুক-লুপার-নিডেল টাইমিং, মিলিমিটার গ্যাপ ডায়াগ্রাম, পার্টস ছবি ও পার্টি তালিকা দেখুন'
              : 'Click any workshop photo to zoom — visual hook/looper timing schematics, OEM parts & supplier directory'}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl shrink-0">
          <button
            type="button"
            onClick={() => setInnerTab('timing')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
              innerTab === 'timing'
                ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Gauge className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? `মেশিন টাইমিং ও ছবি (${MACHINE_TIMING_SPECS.length})` : `Timing & Photos (${MACHINE_TIMING_SPECS.length})`}</span>
          </button>

          <button
            type="button"
            onClick={() => setInnerTab('parts')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
              innerTab === 'parts'
                ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Cog className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'পার্টস ছবি ও কোড' : 'Parts & Codes'}</span>
          </button>

          <button
            type="button"
            onClick={() => setInnerTab('parties')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
              innerTab === 'parties'
                ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'পার্টস পার্টি ডিরেক্টরি' : 'Parts Parties'}</span>
          </button>
        </div>
      </div>

      {/* SECTION A: MACHINE TIMING GUIDE WITH REAL PHOTOS & SCHEMATIC DIAGRAMS */}
      {innerTab === 'timing' && (
        <div className="space-y-4">
          {/* Clean Top Toolbar: View Switcher (Detailed Card vs Master Chart) & Search */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                {lang === 'bn'
                  ? `বাংলাদেশের কারখানার সব এভেলেবেল মেশিনের টাইমিং (${filteredTimingSpecs.length} / ${MACHINE_TIMING_SPECS.length}টি)`
                  : `Bangladesh Available Garment Machines Timing (${filteredTimingSpecs.length} / ${MACHINE_TIMING_SPECS.length})`}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'সব মেশিন এক চার্টে তুলনা করুন অথবা ১টি করে ছবি, ডায়াগ্রাম ও মিলিমিটার গ্যাপ পরপর দেখুন'
                  : 'Switch cleanly between the All-Machines Summary Table and 1-by-1 Machine Timing Inspector'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setShowMasterChart(false)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                    !showMasterChart
                      ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {lang === 'bn' ? '১টি করে মেশিন (ছবি ও ডায়াগ্রাম)' : '1-by-1 Machine View'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowMasterChart(true)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap cursor-pointer ${
                    showMasterChart
                      ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <TableProperties className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? `সব ${MACHINE_TIMING_SPECS.length} মেশিন এক চার্টে` : `All ${MACHINE_TIMING_SPECS.length} Master Table`}</span>
                </button>
              </div>
            </div>
          </div>

          {showMasterChart ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
              <div className="p-3.5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={machineQuery}
                    onChange={(e) => setMachineQuery(e.target.value)}
                    placeholder={
                      lang === 'bn'
                        ? 'মেশিন খুঁজুন (Juki, Jack, Brother, ওভারলক, ফ্ল্যাটলক)...'
                        : 'Search machine (Juki, Jack, Brother, Overlock)...'
                    }
                    className="w-full pl-8 pr-8 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-slate-100"
                  />
                  {machineQuery && (
                    <button
                      type="button"
                      onClick={() => setMachineQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <span className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                  {lang === 'bn' ? 'যে কোনো মেশিনের সারিতে ক্লিক করলে ছবি ও বিস্তারিত খুলবে →' : 'Click any row to open its full photo & schematic →'}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
                    <tr>
                      <th className="p-2.5 font-bold">#</th>
                      <th className="p-2.5 font-bold">{lang === 'bn' ? 'মেশিন ও বাংলাদেশের জনপ্রিয় মডেল' : 'Machine & BD Models'}</th>
                      <th className="p-2.5 font-bold whitespace-nowrap">{lang === 'bn' ? 'নিডেল সিস্টেম' : 'Needle'}</th>
                      <th className="p-2.5 font-bold">{lang === 'bn' ? 'নিডেল বার হাইট' : 'Needle Bar Height'}</th>
                      <th className="p-2.5 font-bold">{lang === 'bn' ? 'হুক / লুপার টাইমিং' : 'Hook / Looper Timing'}</th>
                      <th className="p-2.5 font-bold whitespace-nowrap">{lang === 'bn' ? 'ক্লিয়ারেন্স (mm)' : 'Clearance'}</th>
                      <th className="p-2.5 font-bold">{lang === 'bn' ? 'ফিড ডগ হাইট' : 'Feed Dog'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredTimingSpecs.map((m, idx) => {
                      const isSel = m.id === activeTiming.id;
                      return (
                        <tr
                          key={m.id}
                          onClick={() => {
                            setSelectedTimingId(m.id);
                            setShowMasterChart(false);
                          }}
                          className={`cursor-pointer transition ${
                            isSel
                              ? 'bg-indigo-50/80 dark:bg-indigo-950/40'
                              : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                          }`}
                        >
                          <td className="p-2.5 align-top font-mono font-bold text-slate-400 tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </td>
                          <td className="p-2.5 align-top min-w-[200px]">
                            <div className="font-bold text-slate-900 dark:text-slate-100">
                              {lang === 'bn' ? m.machineBn : m.machineEn}
                            </div>
                            <div className="font-mono text-[10px] text-indigo-600 dark:text-indigo-300 mt-0.5">
                              {m.models}
                            </div>
                          </td>
                          <td className="p-2.5 align-top font-mono font-semibold text-slate-800 dark:text-slate-200 whitespace-nowrap">
                            {m.needleSystem}
                          </td>
                          <td className="p-2.5 align-top text-slate-700 dark:text-slate-300 min-w-[180px] leading-snug">
                            {m.needleBarHeight}
                          </td>
                          <td className="p-2.5 align-top text-slate-700 dark:text-slate-300 min-w-[190px] leading-snug">
                            {m.hookOrLooperTiming}
                          </td>
                          <td className="p-2.5 align-top font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-300 min-w-[125px]">
                            {m.clearanceMm}
                          </td>
                          <td className="p-2.5 align-top text-slate-600 dark:text-slate-400 min-w-[155px] leading-snug">
                            {m.feedDogTiming}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Machine List with Search, Era Filter & Visual Thumbnails */}
          <div className="lg:col-span-4 space-y-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={machineQuery}
                onChange={(e) => setMachineQuery(e.target.value)}
                placeholder={
                  lang === 'bn'
                    ? 'মেশিন খুঁজুন (Juki, Jack, Brother, ওভারলক)...'
                    : 'Search machine (Juki, Jack, Brother, Overlock)...'
                }
                className="w-full pl-8 pr-8 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-slate-100"
              />
              {machineQuery && (
                <button
                  type="button"
                  onClick={() => setMachineQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => {
                  setEraFilter('all');
                  if (MACHINE_TIMING_SPECS[0]) setSelectedTimingId(MACHINE_TIMING_SPECS[0].id);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
                  eraFilter === 'all'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {lang === 'bn' ? `সব BD মেশিন (${MACHINE_TIMING_SPECS.length})` : `All BD (${MACHINE_TIMING_SPECS.length})`}
              </button>

              {countPhotoSeries > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setEraFilter('photo-series');
                    const first = MACHINE_TIMING_SPECS.find((t) => t.eraTag === 'photo-series');
                    if (first) setSelectedTimingId(first.id);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
                    eraFilter === 'photo-series'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-indigo-800 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100'
                  }`}
                >
                  {lang === 'bn' ? `ফটোর ৫ সিরিজ (${countPhotoSeries})` : `Photo 5 Series (${countPhotoSeries})`}
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setEraFilter('2010-15');
                  const first = MACHINE_TIMING_SPECS.find((t) => t.eraTag === '2010-15');
                  if (first) setSelectedTimingId(first.id);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
                  eraFilter === '2010-15'
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100'
                }`}
              >
                {lang === 'bn' ? `২০১০–১৫ অ্যাভেলেবেল (${count201015})` : `2010–15 Era (${count201015})`}
              </button>

              <button
                type="button"
                onClick={() => {
                  setEraFilter('updated');
                  const first = MACHINE_TIMING_SPECS.find((t) => t.isNewUpdated && t.eraTag !== '2010-15' && t.eraTag !== 'photo-series');
                  if (first) setSelectedTimingId(first.id);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
                  eraFilter === 'updated'
                    ? 'bg-amber-700 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {lang === 'bn' ? `আপডেট/BD স্পেশাল (${countUpdated})` : `Updated/BD (${countUpdated})`}
              </button>
            </div>

            <div className="space-y-2 max-h-[770px] lg:overflow-y-auto pr-0.5">
              {filteredTimingSpecs.map((m, idx) => {
                const active = m.id === activeTiming.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedTimingId(m.id)}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all duration-150 cursor-pointer flex items-center gap-2.5 ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-xs'
                    }`}
                  >
                    <span
                      className={`text-[10px] font-mono font-bold w-5 text-center shrink-0 tabular-nums ${
                        active ? 'text-amber-300' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <img
                      src={m.imageUrl}
                      alt={lang === 'bn' ? m.machineBn : m.machineEn}
                      referrerPolicy="no-referrer"
                      className="w-14 h-11 rounded-lg object-cover shrink-0 border border-slate-300/30"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="text-xs font-bold leading-snug truncate">
                          {lang === 'bn' ? m.machineBn : m.machineEn}
                        </span>
                        {m.eraTag === 'photo-series' ? (
                          <span
                            className={`px-1.5 py-0.5 rounded border text-[9px] font-bold shrink-0 ${
                              active
                                ? 'bg-indigo-500/30 text-indigo-200 border-indigo-400/50'
                                : 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-300 dark:border-indigo-700'
                            }`}
                          >
                            {lang === 'bn' ? 'ফটো সিরিজ' : 'PHOTO'}
                          </span>
                        ) : m.eraTag === '2010-15' ? (
                          <span
                            className={`px-1.5 py-0.5 rounded border text-[9px] font-bold shrink-0 ${
                              active
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                                : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                            }`}
                          >
                            {lang === 'bn' ? '২০১০-১৫' : '2010-15'}
                          </span>
                        ) : m.isNewUpdated ? (
                          <span
                            className={`px-1.5 py-0.5 rounded border text-[9px] font-bold shrink-0 ${
                              active
                                ? 'bg-amber-500/20 text-amber-300 border-amber-400/40'
                                : 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700'
                            }`}
                          >
                            {lang === 'bn' ? 'আপডেট' : 'NEW'}
                          </span>
                        ) : (
                          <Wrench className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-amber-300' : 'text-slate-400'}`} />
                        )}
                      </div>
                      <div className={`text-[10.5px] font-mono mt-0.5 truncate ${active ? 'text-indigo-300' : 'text-slate-500 dark:text-slate-400'}`}>
                        {m.models}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Detailed Timing Card */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
            <div className="h-1 bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500" />
            <div className="bg-slate-900 text-white p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono font-bold text-amber-300 uppercase tracking-wider">
                    {lang === 'bn' ? 'মেকানিকাল টাইমিং ও ক্লিয়ারেন্স স্পেক' : 'Mechanical Timing & Clearance Spec'}
                  </span>
                  {activeTiming.eraTag === 'photo-series' && (
                    <span className="px-2 py-0.5 rounded-md bg-indigo-500/25 border border-indigo-400/50 text-indigo-200 text-[10px] font-bold">
                      {lang === 'bn' ? 'আপলোডকৃত ফ্লোর মেশিন সিরিজ (৪ ধাপের ফটো সহ)' : 'Uploaded Floor Series (4-Zone Photos)'}
                    </span>
                  )}
                  {activeTiming.eraTag === '2010-15' && (
                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-bold">
                      {lang === 'bn' ? '২০১০–১৫ অ্যাভেলেবেল মডেল' : '2010–15 Garment Workhorse'}
                    </span>
                  )}
                </div>
                <h4 className="text-base sm:text-lg font-black mt-0.5">
                  {lang === 'bn' ? activeTiming.machineBn : activeTiming.machineEn}
                </h4>
                <p className="text-xs text-slate-300 font-mono mt-0.5">{activeTiming.models}</p>
              </div>
              <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-mono font-bold">
                {activeTiming.needleSystem}
              </span>
            </div>

            <div className="p-5 space-y-4 text-xs">
              {/* REAL WORKSHOP PHOTO + VISUAL CLEARANCE SCHEMATIC */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-3 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 flex items-center gap-1">
                      <Camera className="w-3.5 h-3.5" />
                      {lang === 'bn' ? 'আসল মেকানিজম ক্লোজ-আপ ছবি' : 'Real Mechanism Macro Photo'}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      {lang === 'bn' ? 'বড় করতে চাপুন' : 'Tap to zoom'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setZoomedImage({
                        url: activeTiming.imageUrl,
                        title: lang === 'bn' ? activeTiming.machineBn : activeTiming.machineEn,
                        caption: lang === 'bn' ? activeTiming.imageCaptionBn : activeTiming.imageCaptionEn,
                      })
                    }
                    className="group relative w-full aspect-[4/3] rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-900 cursor-pointer"
                  >
                    <img
                      src={activeTiming.imageUrl}
                      alt={lang === 'bn' ? activeTiming.machineBn : activeTiming.machineEn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <span className="absolute bottom-2 right-2 px-2 py-1 rounded-md bg-slate-900/80 text-white text-[10px] font-bold flex items-center gap-1">
                      <ZoomIn className="w-3 h-3 text-amber-300" />
                      {lang === 'bn' ? 'জুম' : 'Zoom'}
                    </span>
                  </button>

                  <p className="text-[11px] font-medium text-slate-700 dark:text-slate-300 mt-2 leading-snug">
                    {lang === 'bn' ? activeTiming.imageCaptionBn : activeTiming.imageCaptionEn}
                  </p>
                </div>

                <TimingVisualDiagram visualKey={activeTiming.visualKey} lang={lang} />
              </div>

              {/* STEP-BY-STEP PHOTO TIMING GUIDE (4 STEPS WITH RULES) */}
              {activeTiming.galleryPhotos && activeTiming.galleryPhotos.length > 0 && (
                <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                      <Camera className="w-3.5 h-3.5" />
                      {lang === 'bn'
                        ? `ধাপে ধাপে ফটো টাইমিং গাইড (ধাপ ১ → ${activeTiming.galleryPhotos.length})`
                        : `Step-by-Step Timing Photo Guide (${activeTiming.galleryPhotos.length} Steps)`}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      {lang === 'bn' ? 'যেকোনো ফটোতে চাপ দিলে বড় হয়ে খুলবে ও আগের/পরের ধাপ দেখাবে' : 'Tap any photo to zoom & step through'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {activeTiming.galleryPhotos.map((photo, pIdx) => {
                      const stepRule =
                        lang === 'bn'
                          ? photo.stepRuleBn || activeTiming.mechanicChecklistBn[pIdx]
                          : photo.stepRuleEn;
                      return (
                        <button
                          key={pIdx}
                          type="button"
                          onClick={() =>
                            setZoomedImage({
                              url: photo.url,
                              title: lang === 'bn' ? photo.labelBn : photo.labelEn,
                              caption:
                                stepRule || (lang === 'bn' ? activeTiming.machineBn : activeTiming.machineEn),
                              gallery: activeTiming.galleryPhotos,
                              index: pIdx,
                            })
                          }
                          className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 rounded-xl overflow-hidden text-left transition cursor-pointer flex flex-col shadow-2xs"
                        >
                          <div className="relative aspect-[4/3] w-full bg-slate-900 overflow-hidden">
                            <img
                              src={photo.url}
                              alt={lang === 'bn' ? photo.labelBn : photo.labelEn}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                            />
                            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-slate-950/85 text-amber-300 font-mono text-[10px] font-extrabold">
                              {lang === 'bn' ? `ধাপ ${pIdx + 1}` : `STEP ${pIdx + 1}`}
                            </span>
                            <span className="absolute top-2 right-2 w-6 h-6 rounded-md bg-slate-900/80 text-white flex items-center justify-center">
                              <ZoomIn className="w-3 h-3 text-amber-300" />
                            </span>
                          </div>
                          <div className="p-2.5 flex-1 space-y-1">
                            <div className="text-[11px] font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
                              {lang === 'bn' ? photo.labelBn : photo.labelEn}
                            </div>
                            {stepRule && (
                              <p className="text-[10.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
                                {stepRule}
                              </p>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 6-Box Timing Specifications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 space-y-1">
                  <strong className="text-[11px] uppercase tracking-wider text-indigo-700 dark:text-indigo-300 block">
                    {lang === 'bn' ? '১. নিডেল বার হাইট (Needle Bar Height)' : '1. Needle Bar Height'}
                  </strong>
                  <p className="text-slate-900 dark:text-slate-100 font-semibold leading-relaxed">
                    {activeTiming.needleBarHeight}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 space-y-1">
                  <strong className="text-[11px] uppercase tracking-wider text-emerald-700 dark:text-emerald-300 block">
                    {lang === 'bn' ? '২. হুক / লুপার টাইমিং (Timing Point)' : '2. Hook / Looper Timing'}
                  </strong>
                  <p className="text-slate-900 dark:text-slate-100 font-semibold leading-relaxed">
                    {activeTiming.hookOrLooperTiming}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1">
                  <strong className="text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-300 block">
                    {lang === 'bn' ? '৩. নিডেল ↔ হুক/লুপার গ্যাপ (Clearance)' : '3. Needle-to-Hook Clearance'}
                  </strong>
                  <p className="font-mono font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                    {activeTiming.clearanceMm}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1">
                  <strong className="text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-300 block">
                    {lang === 'bn' ? '৪. নিডেল গার্ড (Needle Guard)' : '4. Needle Guard Clearance'}
                  </strong>
                  <p className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                    {activeTiming.needleGuardSpec}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1">
                  <strong className="text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-300 block">
                    {lang === 'bn' ? '৫. ফিড ডগ হাইট ও টাইমিং (Feed Dog)' : '5. Feed Dog Height & Timing'}
                  </strong>
                  <p className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                    {activeTiming.feedDogTiming}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1">
                  <strong className="text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-300 block">
                    {lang === 'bn' ? '৬. নাইফ ও টেনশন সেটিংস (Knife & Tension)' : '6. Knife & Tension Spec'}
                  </strong>
                  <p className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                    {activeTiming.tensionAndKnifeSpec}
                  </p>
                </div>
              </div>

              {/* Caution */}
              <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold text-rose-900 dark:text-rose-200 block">
                    {lang === 'bn' ? 'টাইমিং আউট হলে যে সমস্যা হয়:' : 'Common Timing Mistake Alert:'}
                  </strong>
                  <p className="text-rose-800 dark:text-rose-300 mt-0.5 leading-relaxed">
                    {lang === 'bn' ? activeTiming.commonMistakesBn : activeTiming.commonMistakesEn}
                  </p>
                </div>
              </div>

              {/* Mechanic Checklist */}
              <div className="p-3.5 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900 space-y-2">
                <strong className="font-bold text-emerald-900 dark:text-emerald-200 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{lang === 'bn' ? 'মেকানিক ফ্লোর চেকলিস্ট (টাইমিং করার আগে ও পরে):' : 'Mechanic Verification Checklist:'}</span>
                </strong>
                <ul className="space-y-1 pl-5 list-disc text-emerald-950 dark:text-emerald-200/90">
                  {activeTiming.mechanicChecklistBn.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ul>
              </div>

              {/* Sequential Prev / Next Machine Stepper */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={!prevMachine}
                  onClick={() => prevMachine && setSelectedTimingId(prevMachine.id)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
                    prevMachine
                      ? 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-indigo-400 cursor-pointer'
                      : 'bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 cursor-not-allowed'
                  }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'আগের মেশিন' : 'Prev Machine'}</span>
                </button>

                <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300 tabular-nums">
                  {String(activeTimingIndex + 1).padStart(2, '0')} / {String(filteredTimingSpecs.length).padStart(2, '0')}
                </span>

                <button
                  type="button"
                  disabled={!nextMachine}
                  onClick={() => nextMachine && setSelectedTimingId(nextMachine.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
                    nextMachine
                      ? 'bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-700 text-white cursor-pointer'
                      : 'bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 cursor-not-allowed'
                  }`}
                >
                  <span>{lang === 'bn' ? 'পরের মেশিন' : 'Next Machine'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
          )}
        </div>
      )}

      {/* SECTION B: SPARE PARTS & OEM PART NUMBERS WITH VISUAL IDENTIFICATION FLAT-LAY */}
      {innerTab === 'parts' && (
        <div className="space-y-4">
          {/* Visual Flat-lay Overview Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative bg-slate-900">
                <button
                  type="button"
                  onClick={() =>
                    setZoomedImage({
                      url: SPARE_PARTS_OVERVIEW_IMAGE,
                      title:
                        lang === 'bn'
                          ? 'গার্মেন্টস সুইং মেশিন স্পেয়ার পার্টস পরিচিতি সেট'
                          : 'Garments Sewing Machine Spare Parts Kit Overview',
                      caption:
                        lang === 'bn'
                          ? 'রোটারি হুক, ববিন কেস, নাইফ, থ্রোট প্লেট (E14), ফিড ডগ, প্রেসার ফুট (CR/Teflon), বায়াস বাইন্ডার ও নিডেল'
                          : 'Rotary Hook, Bobbin Case, Carbide Knives, E14 Plate & Feed Dog, Presser Feet, A10 Folder & Needles',
                    })
                  }
                  className="w-full h-full min-h-[200px] block relative group cursor-pointer"
                >
                  <img
                    src={SPARE_PARTS_OVERVIEW_IMAGE}
                    alt="Garment Sewing Spare Parts Kit"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent pointer-events-none" />
                  <span className="absolute bottom-3 left-3 text-left text-xs font-bold text-white pr-24 truncate">
                    {lang === 'bn' ? 'আসল স্পেয়ার পার্টস পরিচিতি সেট' : 'OEM Spare Parts Kit'}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-slate-900/90 border border-white/15 text-white text-xs font-bold flex items-center gap-1.5">
                    <ZoomIn className="w-3.5 h-3.5 text-amber-300" />
                    {lang === 'bn' ? 'ছবি জুম করুন' : 'Zoom Photo'}
                  </span>
                </button>
              </div>

              <div className="lg:col-span-7 p-4 sm:p-5 space-y-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {lang === 'bn' ? 'ছবিতে পার্টস চেনার গাইড' : 'Visual Parts Identification Key'}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                    {lang === 'bn'
                      ? 'প্রতিদিন ব্যবহৃত আসল গার্মেন্টস স্পেয়ার পার্টস ও কোড চিনে নিন'
                      : 'Identify Essential Garment Spare Parts & OEM Codes at a Glance'}
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SPARE_PARTS_CALLOUTS.map((c) => (
                    <div
                      key={c.num}
                      className="flex items-start gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-[11px]"
                    >
                      <span className="w-5 h-5 rounded-md bg-slate-900 dark:bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0">
                        {c.num}
                      </span>
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 dark:text-slate-100 leading-tight">
                          {lang === 'bn' ? c.labelBn : c.labelEn}
                        </div>
                        <div className="font-mono text-[10px] text-indigo-600 dark:text-indigo-300 mt-0.5">
                          {c.codeHint}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={partQuery}
                onChange={(e) => setPartQuery(e.target.value)}
                placeholder={
                  lang === 'bn'
                    ? 'পার্টসের নাম, পার্ট কোড (যেমন B1830, 118-45609) বা ব্র্যান্ড খুঁজুন...'
                    : 'Search part name, OEM part no., or brand...'
                }
                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  'All',
                  'SNLS (প্লেইন)',
                  '2-Needle & Zigzag',
                  'Overlock (ওভারলক)',
                  'Flatlock (ফ্ল্যাটলক)',
                  'FOA / Chainstitch',
                  'Kansai & Pattern',
                  'Bartack / Button',
                  'Motor & Folder',
                ] as const
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setPartMachineFilter(cat)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                    partMachineFilter === cat
                      ? 'bg-slate-900 dark:bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {cat === 'All' ? (lang === 'bn' ? 'সব মেশিন' : 'All Machines') : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredParts.map((part) => (
              <div
                key={part.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs flex flex-col"
              >
                <button
                  type="button"
                  onClick={() =>
                    setZoomedImage({
                      url: part.imageUrl,
                      title: lang === 'bn' ? part.partNameBn : part.partNameEn,
                      caption: `OEM No: ${part.oemPartNo} · ${part.topBrands}`,
                    })
                  }
                  className="relative group w-full h-44 bg-slate-900 block overflow-hidden cursor-pointer"
                  title={lang === 'bn' ? 'ছবি বড় করে দেখুন' : 'Zoom Photo'}
                >
                  <img
                    src={part.imageUrl}
                    alt={part.imageLabelBn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-slate-900/80 text-indigo-200 text-[10px] font-bold">
                    {part.machineType}
                  </span>
                  <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-slate-900/80 text-white text-[10px] font-bold flex items-center gap-1">
                    <ZoomIn className="w-3 h-3 text-amber-300" />
                    <span>{lang === 'bn' ? 'জুম করুন' : 'Zoom'}</span>
                  </span>
                  <span className="absolute bottom-2.5 left-3 right-3 text-left text-xs font-bold text-white truncate">
                    {part.imageLabelBn}
                  </span>
                </button>

                <div className="p-4 space-y-2.5 flex-1">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
                    {lang === 'bn' ? part.partNameBn : part.partNameEn}
                  </h4>

                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-[11px] space-y-1">
                  <div>
                    <strong className="text-slate-500 dark:text-slate-400">
                      {lang === 'bn' ? 'আসল পার্ট নং (OEM Part No): ' : 'OEM Part No: '}
                    </strong>
                    <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
                      {part.oemPartNo}
                    </span>
                  </div>
                  <div>
                    <strong className="text-slate-500 dark:text-slate-400">
                      {lang === 'bn' ? 'সেরা ব্র্যান্ড / মেকানিক পছন্দ: ' : 'Top Brands: '}
                    </strong>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">{part.topBrands}</span>
                  </div>
                  <div>
                    <strong className="text-slate-500 dark:text-slate-400">
                      {lang === 'bn' ? 'স্পেক / মেটেরিয়াল: ' : 'Spec: '}
                    </strong>
                    <span className="text-slate-700 dark:text-slate-300">{part.materialOrSpec}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong>{lang === 'bn' ? 'কাজ: ' : 'Role: '}</strong>
                  {part.functionBn}
                </p>

                <p className="text-[11px] font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 px-2.5 py-1.5 rounded-lg border border-amber-200/80 dark:border-amber-900">
                  <strong>{lang === 'bn' ? 'কখন পাল্টাবেন: ' : 'Replace When: '}</strong>
                  {part.replaceIntervalBn}
                </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION C: PARTS PARTY & SUPPLIER DIRECTORY */}
      {innerTab === 'parties' && (
        <div className="space-y-6">
          {/* Industry Parts Party Categories with Mechanism Visuals */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PARTS_PARTY_DIRECTORY.map((party) => (
              <div
                key={party.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs flex flex-col"
              >
                <div className="relative h-36 bg-slate-900">
                  <button
                    type="button"
                    onClick={() =>
                      setZoomedImage({
                        url: party.imageUrl,
                        title: lang === 'bn' ? party.partyTypeBn : party.partyTypeEn,
                        caption: party.itemsSuppliedBn,
                      })
                    }
                    className="w-full h-full block relative group cursor-pointer"
                  >
                    <img
                      src={party.imageUrl}
                      alt={lang === 'bn' ? party.partyTypeBn : party.partyTypeEn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 text-left text-white">
                      <h4 className="text-sm font-bold leading-snug">
                        {lang === 'bn' ? party.partyTypeBn : party.partyTypeEn}
                      </h4>
                      <p className="text-[11px] text-slate-200 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-amber-300 shrink-0" />
                        <span className="truncate">{party.bdMarketHubsBn}</span>
                      </p>
                    </div>
                    <span className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-slate-900/75 text-white">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>

                <div className="p-4 space-y-3 flex-1">
                  <div className="flex flex-wrap gap-1.5">
                    {party.famousGlobalBrands.map((brand) => (
                      <span
                        key={brand}
                        className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-800 dark:text-slate-200"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    <strong>{lang === 'bn' ? 'যেসব পার্টস পাওয়া যায়: ' : 'Items Supplied: '}</strong>
                    {party.itemsSuppliedBn}
                  </p>

                  <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-[11px] text-emerald-900 dark:text-emerald-200 flex items-start gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>{lang === 'bn' ? 'আসল যাচাই টিপস: ' : 'Authenticity Check: '}</strong>
                      {party.qualityVerifyTipBn}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Local Factory Parts Party Address Book */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {lang === 'bn'
                  ? 'আপনার ফ্যাক্টরির পার্টস পার্টি / সাপ্লায়ার খাতা (সেভ করে রাখুন)'
                  : 'Your Factory Parts Party & Supplier Book'}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'নিয়মিত যেসব পার্টস পার্টির কাছ থেকে মেশিনের পার্টস, হুক, নিডেল ও ফোল্ডার কেনা হয় তাদের নাম ও ফোন সেভ রাখুন'
                  : 'Save your regular spare parts dealers, phone numbers & specialized items for quick ordering'}
              </p>
            </div>

            <form onSubmit={handleAddParty} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
              <input
                type="text"
                required
                value={newPartyName}
                onChange={(e) => setNewPartyName(e.target.value)}
                placeholder={lang === 'bn' ? 'পার্টস পার্টির / দোকানের নাম *' : 'Party / Shop Name *'}
                className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="text"
                value={newContactPerson}
                onChange={(e) => setNewContactPerson(e.target.value)}
                placeholder={lang === 'bn' ? 'প্রতিনিধির নাম' : 'Contact Person'}
                className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="tel"
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder={lang === 'bn' ? 'মোবাইল নাম্বার' : 'Phone Number'}
                className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 text-xs font-mono outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="text"
                value={newSpecialty}
                onChange={(e) => setNewSpecialty(e.target.value)}
                placeholder={lang === 'bn' ? 'কী পার্টস দেয় (হুক/নিডেল)' : 'Parts Supplied'}
                className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={newArea}
                  onChange={(e) => setNewArea(e.target.value)}
                  placeholder={lang === 'bn' ? 'এলাকা' : 'Area'}
                  className="w-24 flex-1 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-2.5 py-2 text-xs outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'যোগ' : 'Add'}</span>
                </button>
              </div>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {localParties.map((lp) => (
                <div
                  key={lp.id}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs space-y-1.5 relative"
                >
                  <div className="flex items-start justify-between gap-2">
                    <strong className="font-bold text-slate-900 dark:text-slate-100 leading-snug">
                      {lp.partyName}
                    </strong>
                    <button
                      type="button"
                      onClick={() => handleDeleteParty(lp.id)}
                      title={lang === 'bn' ? 'মুছে ফেলুন' : 'Delete'}
                      className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">{lp.specialty}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-200/70 dark:border-slate-700 text-[11px]">
                    <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {lp.area}
                    </span>
                    {lp.phone ? (
                      <a
                        href={`tel:${lp.phone.replace(/[^0-9+]/g, '')}`}
                        className="font-mono font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1 hover:underline"
                      >
                        <Phone className="w-3 h-3" />
                        {lp.phone}
                      </a>
                    ) : (
                      <span className="text-slate-400 italic">
                        {lp.contactPerson}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Interactive Zoom Lightbox Modal */}
      {zoomedImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoomedImage(null)}
        >
          <div
            className="max-w-3xl w-full bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-800">
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-white leading-snug">{zoomedImage.title}</h4>
                {zoomedImage.caption && (
                  <p className="text-xs text-amber-200/95 mt-0.5 leading-relaxed">{zoomedImage.caption}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setZoomedImage(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer shrink-0"
                aria-label="Close zoom"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[68vh] overflow-hidden">
              <img
                src={zoomedImage.url}
                alt={zoomedImage.title}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[68vh] object-contain"
              />
            </div>
            {zoomedImage.gallery && zoomedImage.gallery.length > 1 && typeof zoomedImage.index === 'number' && (
              <div className="px-4 py-3 border-t border-slate-800 bg-slate-900 flex items-center justify-between gap-2 text-xs">
                <button
                  type="button"
                  disabled={zoomedImage.index <= 0}
                  onClick={() => {
                    const prevIdx = (zoomedImage.index ?? 0) - 1;
                    const g = zoomedImage.gallery;
                    if (g && prevIdx >= 0) {
                      const nextItem = g[prevIdx];
                      setZoomedImage({
                        url: nextItem.url,
                        title: lang === 'bn' ? nextItem.labelBn : nextItem.labelEn,
                        caption: lang === 'bn' ? nextItem.stepRuleBn : nextItem.stepRuleEn,
                        gallery: g,
                        index: prevIdx,
                      });
                    }
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white font-bold flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'আগের ধাপ' : 'Prev Step'}</span>
                </button>
                <span className="font-mono font-bold text-amber-300 tabular-nums">
                  {zoomedImage.index + 1} / {zoomedImage.gallery.length}
                </span>
                <button
                  type="button"
                  disabled={zoomedImage.index >= zoomedImage.gallery.length - 1}
                  onClick={() => {
                    const nextIdx = (zoomedImage.index ?? 0) + 1;
                    const g = zoomedImage.gallery;
                    if (g && nextIdx < g.length) {
                      const nextItem = g[nextIdx];
                      setZoomedImage({
                        url: nextItem.url,
                        title: lang === 'bn' ? nextItem.labelBn : nextItem.labelEn,
                        caption: lang === 'bn' ? nextItem.stepRuleBn : nextItem.stepRuleEn,
                        gallery: g,
                        index: nextIdx,
                      });
                    }
                  }}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-bold flex items-center gap-1 cursor-pointer"
                >
                  <span>{lang === 'bn' ? 'পরের ধাপ' : 'Next Step'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

