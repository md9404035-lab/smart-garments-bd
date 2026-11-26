import React, { useMemo, useState } from 'react';
import {
  Footprints,
  Search,
  Wrench,
  Sparkles,
  Shirt,
  RotateCcw,
  ZoomIn,
  X,
  ArrowRight,
} from 'lucide-react';
import { Language } from '../utils/translations';
import {
  ALL_GARMENT_MACHINES,
  PRESSER_FEET_AND_FEEDS,
  FactoryMachineEntry,
} from '../data/machinesFeetAndProcessesData';

interface MachinesFeetAndProcessesViewProps {
  lang: Language;
  onJumpToTimingTab?: () => void;
}

const formatBoldSegments = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-slate-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
};

export const MachinesFeetAndProcessesView: React.FC<MachinesFeetAndProcessesViewProps> = ({
  lang,
  onJumpToTimingTab,
}) => {
  const [mfView, setMfView] = useState<'all' | 'machines' | 'feet'>('all');
  const [machineSection, setMachineSection] = useState<'all' | FactoryMachineEntry['section']>('all');
  const [footKind, setFootKind] = useState<'all' | 'foot' | 'feed_dog'>('all');
  const [mfQuery, setMfQuery] = useState('');
  const [zoomedPhoto, setZoomedPhoto] = useState<{
    url: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  const filteredMachines = useMemo(() => {
    const q = mfQuery.toLowerCase().trim();
    return ALL_GARMENT_MACHINES.filter((m) => {
      const matchSec = machineSection === 'all' || m.section === machineSection;
      if (!q) return matchSec;
      const haystack = `${m.nameBn} ${m.nameEn} ${m.models} ${m.stitchAndNeedle} ${m.whatItDoesBn} ${m.garmentsUsedBn}`.toLowerCase();
      return matchSec && haystack.includes(q);
    });
  }, [machineSection, mfQuery]);

  const filteredFeet = useMemo(() => {
    const q = mfQuery.toLowerCase().trim();
    return PRESSER_FEET_AND_FEEDS.filter((f) => {
      const matchKind = footKind === 'all' || f.kind === footKind;
      if (!q) return matchKind;
      const haystack = `${f.nameBn} ${f.nameEn} ${f.codeName} ${f.machineUsed} ${f.whatItDoesBn} ${f.howToUseTipBn}`.toLowerCase();
      return matchKind && haystack.includes(q);
    });
  }, [footKind, mfQuery]);

  const machineCount = ALL_GARMENT_MACHINES.length;
  const feetCount = PRESSER_FEET_AND_FEEDS.filter((f) => f.kind === 'foot').length;
  const feedDogCount = PRESSER_FEET_AND_FEEDS.filter((f) => f.kind === 'feed_dog').length;

  return (
    <div className="space-y-6">
      {/* Section Intro Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-2">
              <Footprints className="w-4 h-4" />
              <span>
                {lang === 'bn'
                  ? `সুইং ফিট (${feetCount}টি) · ফিড-ডগ (${feedDogCount}টি) · স্পেশাল/কাটিং/ফিনিশিং মেশিন (${machineCount}টি)`
                  : `Presser Feet (${feetCount}) · Feed Dogs (${feedDogCount}) · Floor Machines (${machineCount})`}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100">
              {lang === 'bn'
                ? 'সুইং মেশিনের সব ফিট, ফিড-ডগ ও কাটিং-ফিউজিং-ফিনিশিং মেশিন (ছবিসহ)'
                : 'Sewing Presser Feet, Feed-Dogs & Cutting/Fusing/Finishing Machines'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              {lang === 'bn'
                ? 'মেশিনের মূল ২৫টি সেলাই মেশিন ও টাইমিং ট্যাব ৬-এ আলাদা রয়েছে যাতে কোনো ডাবল না থাকে। এখানে সুইং ফিট, ফিড-ডগ এবং অটো-কাটিং-ফিউজিং-ফিনিশিং মেশিন ছবিসহ দেওয়া হলো।'
                : 'Core 25 sewing machines & timing specs live in Tab 6 to prevent duplication. Here are all presser feet, feed-dogs, and cutting/fusing/finishing machines.'}
            </p>
            {onJumpToTimingTab && (
              <button
                type="button"
                onClick={onJumpToTimingTab}
                className="inline-flex items-center gap-1.5 mt-1 px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900/60 text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition cursor-pointer"
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>
                  {lang === 'bn'
                    ? '২৫টি মূল সেলাই মেশিনের টাইমিং ও পার্টস দেখুন (ট্যাব ৬)'
                    : 'Open 25 Core Sewing Machines & Timing (Tab 6)'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Quick Mode Switch */}
          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <button
              type="button"
              onClick={() => setMfView('all')}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                mfView === 'all'
                  ? 'bg-slate-900 dark:bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {lang === 'bn' ? 'সব দেখুন' : 'Show All'}
            </button>
            <button
              type="button"
              onClick={() => setMfView('feet')}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                mfView === 'feet'
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {lang === 'bn'
                ? `সুইং ফিট ও ফিড-ডগ (${PRESSER_FEET_AND_FEEDS.length})`
                : `Feet & Feed Dogs (${PRESSER_FEET_AND_FEEDS.length})`}
            </button>
            <button
              type="button"
              onClick={() => setMfView('machines')}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                mfView === 'machines'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {lang === 'bn' ? `ফ্লোর মেশিন (${machineCount})` : `Floor Machines (${machineCount})`}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={mfQuery}
            onChange={(e) => setMfQuery(e.target.value)}
            placeholder={
              lang === 'bn'
                ? 'ফিট বা মেশিনের নাম, কোড বা কাজ লিখে খুঁজুন (যেমন: CR, জিপার, ইনভিজিবল, টেফলন, কাটিং, ফিউজিং, নিডেল ডিটেক্টর)...'
                : 'Search presser foot, code, cutting/fusing machine...'
            }
            className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {mfQuery && (
            <button
              type="button"
              onClick={() => setMfQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1 cursor-pointer"
              aria-label="Clear search"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* PART A: PRESSER FEET & FEED DOGS WITH PHOTOS */}
      {(mfView === 'all' || mfView === 'feet') && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
                <Footprints className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
                  {lang === 'bn'
                    ? '১. সুইং মেশিনের সব ফিট (Presser Feet) ও ফিড-ডগের ছবি ও কাজ'
                    : '1. Sewing Machine Presser Feet & Feed-Dog Visual Guide'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'bn'
                    ? `মোট ${filteredFeet.length}টি ফিট ও ফিড-ডগ ছবিসহ দেখানো হচ্ছে`
                    : `Showing ${filteredFeet.length} presser feet & feed-dog assemblies`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { id: 'all', labelBn: 'সব', labelEn: 'All' },
                { id: 'foot', labelBn: 'সুইং ফিট (Feet)', labelEn: 'Presser Feet' },
                { id: 'feed_dog', labelBn: 'ফিড-ডগ (Feed Dog)', labelEn: 'Feed Dogs' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFootKind(btn.id as typeof footKind)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                    footKind === btn.id
                      ? 'bg-teal-600 text-white'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-400'
                  }`}
                >
                  {lang === 'bn' ? btn.labelBn : btn.labelEn}
                </button>
              ))}
            </div>
          </div>

          {filteredFeet.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              {lang === 'bn' ? 'কোনো ফিট বা ফিড-ডগ পাওয়া যায়নি।' : 'No presser feet matched your filter.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFeet.map((f, idx) => (
                <article
                  key={f.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs flex flex-col justify-between"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setZoomedPhoto({
                        url: f.imageUrl,
                        title: f.nameBn,
                        subtitle: `কোড: ${f.codeName} · মেশিন: ${f.machineUsed}`,
                      })
                    }
                    className="relative group w-full h-48 bg-slate-900 overflow-hidden block cursor-pointer"
                    title={lang === 'bn' ? 'ছবি জুম করে দেখুন' : 'Zoom Photo'}
                  >
                    <img
                      src={f.imageUrl}
                      alt={f.nameBn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-900/80 text-teal-200 text-[11px] font-mono font-bold tabular-nums">
                      {(idx + 1).toString().padStart(2, '0')} · {f.kind === 'foot' ? 'সুইং ফিট' : 'ফিড-ডগ'}
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-slate-900/80 text-white text-[11px] font-bold flex items-center gap-1">
                      <ZoomIn className="w-3.5 h-3.5 text-amber-300" />
                      <span>{lang === 'bn' ? 'ছবি জুম' : 'Zoom'}</span>
                    </span>
                    <div className="absolute bottom-3 left-3 right-3 text-left text-white">
                      <div className="text-[11px] text-slate-200 truncate">{f.imageCaptionBn}</div>
                    </div>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-2.5">
                      <div>
                        <div className="text-[11px] font-mono font-bold text-teal-600 dark:text-teal-400">
                          কোড: {f.codeName}
                        </div>
                        <h4 className="text-base font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
                          {f.nameBn}
                        </h4>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {f.nameEn} · মেশিন: <span className="font-semibold text-slate-700 dark:text-slate-300">{f.machineUsed}</span>
                        </div>
                      </div>

                      <div className="space-y-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                        <div className="text-xs font-bold uppercase tracking-wide text-teal-700 dark:text-teal-400">
                          কোন ফিটে কী কাজ হয়:
                        </div>
                        <p>{formatBoldSegments(f.whatItDoesBn)}</p>
                      </div>
                    </div>

                    <div className="bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 rounded-xl px-3.5 py-2.5 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="font-bold">ফ্লোর ও সেটিং টিপস: </strong>
                        <span>{formatBoldSegments(f.howToUseTipBn)}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* PART B: SPECIAL AUTO, CUTTING, FUSING & FINISHING MACHINES */}
      {(mfView === 'all' || mfView === 'machines') && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 flex items-center justify-center shrink-0">
                <Wrench className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
                  {lang === 'bn'
                    ? '২. কাটিং, ফিউজিং, অটো পকেট-স্ন্যাপ ও ফিনিশিং মেশিনসমূহ'
                    : '2. Cutting, Fusing, Auto & Finishing Floor Machines'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'bn'
                    ? `মোট ${filteredMachines.length}টি স্পেশাল ও ফ্লোর মেশিন ছবিসহ দেখানো হচ্ছে`
                    : `Showing ${filteredMachines.length} specialized industrial machines`}
                </p>
              </div>
            </div>

            {/* Section Filters */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { id: 'all', labelBn: 'সব', labelEn: 'All' },
                { id: 'special', labelBn: 'স্পেশাল/অটো', labelEn: 'Special/Auto' },
                { id: 'cutting_fusing', labelBn: 'কাটিং ও ফিউজিং', labelEn: 'Cutting/Fusing' },
                { id: 'finish_other', labelBn: 'ফিনিশিং ও টেস্ট', labelEn: 'Finishing' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setMachineSection(btn.id as typeof machineSection)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                    machineSection === btn.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
                  }`}
                >
                  {lang === 'bn' ? btn.labelBn : btn.labelEn}
                </button>
              ))}
            </div>
          </div>

          {filteredMachines.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              {lang === 'bn' ? 'কোনো মেশিন পাওয়া যায়নি—সার্চ পরিবর্তন করে দেখুন।' : 'No machines matched your filter.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredMachines.map((m, idx) => (
                <article
                  key={m.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs flex flex-col justify-between"
                >
                  {/* Visual Photo Header */}
                  <button
                    type="button"
                    onClick={() =>
                      setZoomedPhoto({
                        url: m.imageUrl,
                        title: m.nameBn,
                        subtitle: `${m.models} · ${m.stitchAndNeedle}`,
                      })
                    }
                    className="relative group w-full h-48 bg-slate-900 overflow-hidden block cursor-pointer"
                    title={lang === 'bn' ? 'ছবি জুম করে দেখুন' : 'Zoom Photo'}
                  >
                    <img
                      src={m.imageUrl}
                      alt={m.nameBn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-900/80 text-indigo-200 text-[11px] font-mono font-bold tabular-nums">
                      {(idx + 1).toString().padStart(2, '0')} · {m.sectionLabelBn}
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-slate-900/80 text-white text-[11px] font-bold flex items-center gap-1">
                      <ZoomIn className="w-3.5 h-3.5 text-amber-300" />
                      <span>{lang === 'bn' ? 'ছবি জুম' : 'Zoom'}</span>
                    </span>
                    <div className="absolute bottom-3 left-3 right-3 text-left text-white">
                      <div className="text-[11px] text-slate-200 truncate">{m.imageCaptionBn}</div>
                    </div>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-2.5">
                      <div>
                        <h4 className="text-base font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
                          {m.nameBn}
                        </h4>
                        <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {m.nameEn}
                        </div>
                      </div>

                      <div className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 rounded-xl px-3.5 py-2.5 border border-slate-200/70 dark:border-slate-700/60 space-y-1">
                        <div>
                          <span className="font-bold text-slate-800 dark:text-slate-200">মডেল: </span>
                          <span className="font-mono text-[11px]">{m.models}</span>
                        </div>
                        <div>
                          <span className="font-bold text-slate-800 dark:text-slate-200">স্টিচ ও নিডেল: </span>
                          <span>{m.stitchAndNeedle}</span>
                        </div>
                      </div>

                      <div className="space-y-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                        <div className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                          কোন মেশিনে কী কাজ হয়:
                        </div>
                        <p>{formatBoldSegments(m.whatItDoesBn)}</p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2">
                      <Shirt className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-800 dark:text-slate-200">কোন পোশাকে লাগে: </strong>
                        <span>{m.garmentsUsedBn}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Zoom Lightbox Modal */}
      {zoomedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoomedPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-900 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-800 text-white">
              <div className="min-w-0">
                <h4 className="text-sm font-bold truncate">{zoomedPhoto.title}</h4>
                {zoomedPhoto.subtitle && (
                  <p className="text-xs text-slate-400 truncate">{zoomedPhoto.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setZoomedPhoto(null)}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white cursor-pointer shrink-0"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[75vh] overflow-hidden">
              <img
                src={zoomedPhoto.url}
                alt={zoomedPhoto.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[75vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
