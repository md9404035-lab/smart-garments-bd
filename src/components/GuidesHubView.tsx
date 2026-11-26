import React from 'react';
import { Language } from '../utils/translations';
import { TechPackGuideView } from './TechPackGuideView';
import { BuyerMeasurementDirectory } from './BuyerMeasurementDirectory';
import { MachineNeedleReference } from './MachineNeedleReference';
import { MeasurementConverter } from './MeasurementConverter';
import { FabricVisualGuide } from './FabricVisualGuide';
import { PrintEmbWashGuide } from './PrintEmbWashGuide';
import { BangladeshBuyersDirectory } from './BangladeshBuyersDirectory';
import { LaborAndBuyingHouseGuide } from './LaborAndBuyingHouseGuide';
import {
  Cpu,
  Ruler,
  Layers,
  Palette,
  DraftingCompass,
  Scaling,
  Globe,
  Scale,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';

export type GuideSubTab =
  | 'bd-buyers'
  | 'buyerspecs'
  | 'machine-needle'
  | 'fabric-guide'
  | 'print-emb-wash'
  | 'techpackguide'
  | 'converter'
  | 'labor-buying';

interface GuidesHubViewProps {
  activeGuide: GuideSubTab;
  onChangeGuide: (tab: GuideSubTab) => void;
  lang: Language;
  initialTimingId?: string | null;
}

export const GuidesHubView: React.FC<GuidesHubViewProps> = ({
  activeGuide,
  onChangeGuide,
  lang,
  initialTimingId,
}) => {

  // Ordered 1 -> 7 logically so everything is tidy and never scattered
  const subTabs: {
    numBn: string;
    id: GuideSubTab;
    bn: string;
    en: string;
    hintBn: string;
    hintEn: string;
    icon: React.ReactNode;
  }[] = [
    {
      numBn: '০১',
      id: 'bd-buyers',
      bn: 'বাংলাদেশ বায়ার ও চাহিদা',
      en: 'BD Buyers & Demands',
      hintBn: '২৮+ বায়ার · FOB · AQL',
      hintEn: '28+ Buyers · AQL',
      icon: <Globe className="w-4 h-4" />,
    },
    {
      numBn: '০২',
      id: 'buyerspecs',
      bn: 'সব সাইজ (৯ সিস্টেম)',
      en: 'All Sizes (9 Systems)',
      hintBn: 'S–5XL · 98–176 · 10–18',
      hintEn: '9 Size Charts',
      icon: <Scaling className="w-4 h-4" />,
    },
    {
      numBn: '০৩',
      id: 'machine-needle',
      bn: 'মেশিন, ফিট ও পার্টস',
      en: 'Machines, Feet & Parts',
      hintBn: 'সব মেশিন · ফিট · ছবিসহ পার্টস',
      hintEn: 'Machines · Feet · Photos',
      icon: <Cpu className="w-4 h-4" />,
    },
    {
      numBn: '০৪',
      id: 'fabric-guide',
      bn: '১৬ কাপড়ের নাম ও ছবি',
      en: '16 Fabrics & Photos',
      hintBn: 'ছবি · GSM · নিডেল',
      hintEn: '16 Swatches · SPI',
      icon: <Layers className="w-4 h-4" />,
    },
    {
      numBn: '০৫',
      id: 'print-emb-wash',
      bn: 'প্রিন্ট, এমব্রয়ডারি ও ওয়াশ',
      en: 'Print, Emb & Wash',
      hintBn: '৩৮ কৌশল ও QC',
      hintEn: '38 Finishes & QC',
      icon: <Palette className="w-4 h-4" />,
    },
    {
      numBn: '০৬',
      id: 'techpackguide',
      bn: 'CAD ও টেক প্যাক গাইড',
      en: 'CAD & Tech Pack',
      hintBn: 'টেক প্যাক ছবি · কমেন্টস · অ্যালাউন্স',
      hintEn: 'Tech Packs · Comments · Allowances',
      icon: <DraftingCompass className="w-4 h-4" />,
    },
    {
      numBn: '০৭',
      id: 'converter',
      bn: 'গার্মেন্টসের সব ক্যালকুলেটর (২৮+ হিসাব)',
      en: 'All RMG Calculators (28+ Tools)',
      hintBn: 'সুতা · কাপড় · মার্কার · SMV/CM · বেতন/OT · AQL',
      hintEn: 'Thread · Fabric · Marker · Salary/OT · AQL · L/C',
      icon: <Ruler className="w-4 h-4" />,
    },
    {
      numBn: '০৮',
      id: 'labor-buying',
      bn: 'শ্রম আইন, বায়িং হাউজ ও অডিট',
      en: 'Labor Law, Buying & Audits',
      hintBn: 'বায়িং ১৬ পদ · ডিজাইনার · কান্ট্রি হেড · RSC',
      hintEn: 'BLA · 16 Buying Roles · Designer · 12 Audits',
      icon: <Scale className="w-4 h-4" />,
    },
  ];

  const activeIndex = Math.max(
    0,
    subTabs.findIndex((t) => t.id === activeGuide)
  );
  const currentTabMeta = subTabs[activeIndex] || subTabs[0];
  const prevTab = activeIndex > 0 ? subTabs[activeIndex - 1] : null;
  const nextTab = activeIndex < subTabs.length - 1 ? subTabs[activeIndex + 1] : null;
  const progressPercent = Math.round(((activeIndex + 1) / subTabs.length) * 100);

  const handleStepGuide = (targetId: GuideSubTab) => {
    onChangeGuide(targetId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-5">
      {/* Unified Ordered 1 -> 7 Reference Navigation Hub */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
        <div className="h-1 w-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full bg-gradient-to-r from-indigo-600 via-sky-500 to-emerald-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
              {lang === 'bn'
                ? `ধাপ ${currentTabMeta.numBn} / ০৮ · ক্রমিক গাইড ও হিসাব কেন্দ্র`
                : `Step ${activeIndex + 1} / 8 · Ordered Guides & Calculators`}
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              {lang === 'bn' ? currentTabMeta.bn : currentTabMeta.en}
            </h2>
          </div>
          <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 tabular-nums">
            {activeIndex + 1} / {subTabs.length}
          </span>
        </div>

        {/* Neat Equal-Height Ordered 8-Button Grid (2 balanced rows of 4 on desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {subTabs.map((tab) => {
            const isActive = activeGuide === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeGuide(tab.id)}
                className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between gap-1.5 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-br from-slate-900 to-indigo-950 dark:from-indigo-600 dark:to-indigo-700 text-white border-slate-900 dark:border-indigo-500 shadow-sm ring-2 ring-indigo-500/20'
                    : 'bg-slate-50/80 dark:bg-slate-800/70 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 hover:border-indigo-300 dark:hover:border-indigo-600 hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-[10px] font-mono font-bold ${
                      isActive ? 'text-amber-300' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {tab.numBn}
                  </span>
                  <span className={isActive ? 'text-white' : 'text-indigo-600 dark:text-indigo-400'}>
                    {tab.icon}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] sm:text-xs font-bold leading-snug line-clamp-2 block">
                    {lang === 'bn' ? tab.bn : tab.en}
                  </span>
                  <span
                    className={`text-[10px] mt-0.5 block truncate ${
                      isActive ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {lang === 'bn' ? tab.hintBn : tab.hintEn}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      </div>

      {/* Selected Reference Tool */}
      {activeGuide === 'bd-buyers' && <BangladeshBuyersDirectory lang={lang} />}
      {activeGuide === 'buyerspecs' && <BuyerMeasurementDirectory lang={lang} />}
      {activeGuide === 'machine-needle' && (
        <MachineNeedleReference lang={lang} initialTimingId={initialTimingId} />
      )}
      {activeGuide === 'fabric-guide' && (
        <FabricVisualGuide
          lang={lang}
          onJumpToMachineNeedle={() => onChangeGuide('machine-needle')}
          onJumpToCalculator={() => onChangeGuide('converter')}
        />
      )}
      {activeGuide === 'print-emb-wash' && (
        <PrintEmbWashGuide
          lang={lang}
          onJumpToFabricGuide={() => onChangeGuide('fabric-guide')}
          onJumpToMachineNeedle={() => onChangeGuide('machine-needle')}
        />
      )}
      {activeGuide === 'techpackguide' && <TechPackGuideView lang={lang} />}
      {activeGuide === 'converter' && <MeasurementConverter lang={lang} />}
      {activeGuide === 'labor-buying' && <LaborAndBuyingHouseGuide lang={lang} />}

      {/* Bottom Sequential Next/Prev Bar so user can move cleanly after reading */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <button
          type="button"
          disabled={!prevTab}
          onClick={() => prevTab && handleStepGuide(prevTab.id)}
          className={`px-3.5 py-2 rounded-lg border font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
            prevTab
              ? 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-indigo-400 cursor-pointer'
              : 'bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 cursor-not-allowed'
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>
            {prevTab
              ? lang === 'bn'
                ? `পূর্ববর্তী: ${prevTab.numBn}. ${prevTab.bn}`
                : `Previous: ${prevTab.en}`
              : lang === 'bn'
              ? 'শুরুতে আছেন'
              : 'Start'}
          </span>
        </button>

        <span className="font-mono font-bold text-slate-600 dark:text-slate-300">
          {lang === 'bn' ? `গাইড ${currentTabMeta.numBn} / ০৮` : `Guide ${activeIndex + 1} / 8`}
        </span>

        <button
          type="button"
          disabled={!nextTab}
          onClick={() => nextTab && handleStepGuide(nextTab.id)}
          className={`px-3.5 py-2 rounded-lg font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
            nextTab
              ? 'bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-700 text-white cursor-pointer'
              : 'bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 cursor-not-allowed'
          }`}
        >
          <span>
            {nextTab
              ? lang === 'bn'
                ? `পরবর্তী: ${nextTab.numBn}. ${nextTab.bn}`
                : `Next: ${nextTab.en}`
              : lang === 'bn'
              ? 'সব গাইড দেখা শেষ'
              : 'End of Guides'}
          </span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
