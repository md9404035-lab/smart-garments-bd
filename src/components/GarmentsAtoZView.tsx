import React, { useState, useMemo } from 'react';
import {
  Search,
  FileCheck2,
  Palette,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Calculator,
  X,
  CheckCircle2,
  Building2,
  Package,
  ClipboardCheck,
  Route,
  AlertTriangle,
  UserCheck,
  DraftingCompass,
  Briefcase,
  Scissors,
  Wrench,
  SlidersHorizontal,
  Droplets,
  Scale,
  Activity,
  Shirt,
  ZoomIn,
} from 'lucide-react';
import { Language } from '../utils/translations';
import { GuideSubTab } from './GuidesHubView';
import {
  ALL_GARMENTS_CATALOG,
  GARMENT_CATEGORIES,
  GarmentCatalogItem,
  GarmentCategoryId,
  getGarmentCategoryImage,
} from '../data/allGarmentsCatalog';
import {
  AtoZSectionId,
  ORDER_TO_SHIPMENT_14_STEPS,
  GARMENTS_DEPARTMENTS,
  CAREER_PATHS_AND_FLOWS,
  FLOOR_GOLDEN_RULES,
  ISO_STITCH_CLASSES,
  YARN_FABRIC_TRIMS_LIST,
  FLOOR_PROCESS_SPECS,
  QUALITY_DEFECT_GROUPS,
  AQL_INSPECTION_TABLE,
  FOUR_POINT_SYSTEM_RULES,
  GARMENTS_FORMULAS_A2Z,
  GARMENTS_A2Z_GLOSSARY,
} from '../data/garmentsAtoZData';

interface GarmentsAtoZViewProps {
  lang: Language;
  onJumpToGuide: (guide: GuideSubTab) => void;
}

export const GarmentsAtoZView: React.FC<GarmentsAtoZViewProps> = ({
  lang,
  onJumpToGuide,
}) => {
  const [activeSection, setActiveSection] = useState<AtoZSectionId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string>('ALL');
  const [selectedGarmentCat, setSelectedGarmentCat] = useState<GarmentCategoryId>('all');
  const [zoomedGarment, setZoomedGarment] = useState<GarmentCatalogItem | null>(null);

  const q = searchQuery.trim().toLowerCase();

  const availableLetters = useMemo(() => {
    const letters = Array.from(new Set(GARMENTS_A2Z_GLOSSARY.map((g) => g.letter))).sort();
    return ['ALL', ...letters];
  }, []);

  const filteredDepartments = useMemo(() => {
    if (!q) return GARMENTS_DEPARTMENTS;
    return GARMENTS_DEPARTMENTS.filter(
      (d) =>
        d.nameBn.toLowerCase().includes(q) ||
        d.nameEn.toLowerCase().includes(q) ||
        d.hierarchyPathBn.toLowerCase().includes(q) ||
        d.handoffPathBn.toLowerCase().includes(q) ||
        d.keyRolesBn.toLowerCase().includes(q) ||
        d.dailyResponsibilityBn.toLowerCase().includes(q) ||
        d.commonMistakeBn.toLowerCase().includes(q) ||
        d.howToDoRightBn.some((tip) => tip.toLowerCase().includes(q)) ||
        d.roleBreakdowns.some(
          (r) => r.roleTitleBn.toLowerCase().includes(q) || r.dutyBn.toLowerCase().includes(q)
        )
    );
  }, [q]);

  const filteredCareerPaths = useMemo(() => {
    if (!q) return CAREER_PATHS_AND_FLOWS;
    return CAREER_PATHS_AND_FLOWS.filter(
      (c) =>
        c.trackBn.toLowerCase().includes(q) ||
        c.trackEn.toLowerCase().includes(q) ||
        c.requiredSkillBn.toLowerCase().includes(q) ||
        c.nextGrowthTipBn.toLowerCase().includes(q) ||
        c.stepsBn.some((st) => st.toLowerCase().includes(q))
    );
  }, [q]);

  const filteredGoldenRules = useMemo(() => {
    if (!q) return FLOOR_GOLDEN_RULES;
    return FLOOR_GOLDEN_RULES.filter(
      (r) =>
        r.sectionBn.toLowerCase().includes(q) ||
        r.rightWayBn.toLowerCase().includes(q) ||
        r.wrongWayBn.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredWorkflow = useMemo(() => {
    if (!q) return ORDER_TO_SHIPMENT_14_STEPS;
    return ORDER_TO_SHIPMENT_14_STEPS.filter(
      (s) =>
        s.titleBn.toLowerCase().includes(q) ||
        s.titleEn.toLowerCase().includes(q) ||
        s.ownerBn.toLowerCase().includes(q) ||
        s.keyActionBn.toLowerCase().includes(q) ||
        s.correctWayBn.toLowerCase().includes(q) ||
        s.mistakeRiskBn.toLowerCase().includes(q) ||
        s.deliverableBn.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredStitches = useMemo(() => {
    if (!q) return ISO_STITCH_CLASSES;
    return ISO_STITCH_CLASSES.filter(
      (st) =>
        st.isoClass.toLowerCase().includes(q) ||
        st.nameBn.toLowerCase().includes(q) ||
        st.nameEn.toLowerCase().includes(q) ||
        st.usageBn.toLowerCase().includes(q) ||
        st.machineNoteBn.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredMaterials = useMemo(() => {
    if (!q) return YARN_FABRIC_TRIMS_LIST;
    return YARN_FABRIC_TRIMS_LIST.filter(
      (m) =>
        m.categoryBn.toLowerCase().includes(q) ||
        m.codeOrSpec.toLowerCase().includes(q) ||
        m.detailsBn.toLowerCase().includes(q) ||
        m.usageNoteBn.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredProcesses = useMemo(() => {
    if (!q) return FLOOR_PROCESS_SPECS;
    return FLOOR_PROCESS_SPECS.filter(
      (p) =>
        p.stageBn.toLowerCase().includes(q) ||
        p.stageEn.toLowerCase().includes(q) ||
        p.standardParams.toLowerCase().includes(q) ||
        p.criticalChecksBn.toLowerCase().includes(q) ||
        p.rejectRiskBn.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredDefects = useMemo(() => {
    if (!q) return QUALITY_DEFECT_GROUPS;
    return QUALITY_DEFECT_GROUPS.filter(
      (d) =>
        d.severityBn.toLowerCase().includes(q) ||
        d.severityEn.toLowerCase().includes(q) ||
        d.aqlStandard.toLowerCase().includes(q) ||
        d.examplesBn.toLowerCase().includes(q) ||
        d.actionBn.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredFormulas = useMemo(() => {
    if (!q) return GARMENTS_FORMULAS_A2Z;
    return GARMENTS_FORMULAS_A2Z.filter(
      (f) =>
        f.titleBn.toLowerCase().includes(q) ||
        f.titleEn.toLowerCase().includes(q) ||
        f.formula.toLowerCase().includes(q) ||
        f.exampleBn.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredGlossary = useMemo(() => {
    return GARMENTS_A2Z_GLOSSARY.filter((item) => {
      const matchLetter = selectedLetter === 'ALL' || item.letter === selectedLetter;
      if (!q) return matchLetter;
      return (
        matchLetter &&
        (item.term.toLowerCase().includes(q) ||
          item.fullForm.toLowerCase().includes(q) ||
          item.meaningBn.toLowerCase().includes(q) ||
          item.floorTipBn.toLowerCase().includes(q))
      );
    });
  }, [q, selectedLetter]);

  const filteredGarments = useMemo(() => {
    return ALL_GARMENTS_CATALOG.filter((item) => {
      const matchCat = selectedGarmentCat === 'all' || item.category === selectedGarmentCat;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.nameEn.toLowerCase().includes(q) ||
        item.nameBn.toLowerCase().includes(q) ||
        item.fabricAndGsm.toLowerCase().includes(q) ||
        item.machinesBn.toLowerCase().includes(q) ||
        item.constructionNoteBn.toLowerCase().includes(q)
      );
    });
  }, [q, selectedGarmentCat]);

  const sectionTabs: { numBn: string; id: AtoZSectionId; bn: string; en: string }[] = [
    { numBn: 'সব', id: 'all', bn: 'সব ডিটেইলস একসাথে', en: 'All A–Z Details' },
    { numBn: '০১', id: 'departments', bn: '১২ সেকশন: পদ ও কাজ', en: '12 Sections & Roles' },
    { numBn: '০২', id: 'career_paths', bn: 'কার কোন পথ ও ফ্লো', en: 'Career & Flow Paths' },
    { numBn: '০৩', id: 'golden_rules', bn: 'সঠিক কাজ বনাম ভুল', en: 'Right Way vs Mistakes' },
    { numBn: '০৪', id: 'workflow', bn: 'অর্ডার → শিপমেন্ট (১৪)', en: '14-Step Order Flow' },
    { numBn: '০৫', id: 'materials', bn: 'সুতা, কাপড় ও স্টিচ', en: 'Yarn, Fabric & Stitches' },
    { numBn: '০৬', id: 'production', bn: 'কাটিং, ফিউজিং ও ওয়াশ', en: 'Cutting, Fusing & Wash' },
    { numBn: '০৭', id: 'quality', bn: 'QC, ৪-পয়েন্ট ও AQL', en: 'QC, 4-Point & AQL' },
    { numBn: '০৮', id: 'ie_commercial', bn: 'IE, SMV, কস্টিং ও L/C', en: 'IE, Costing & L/C' },
    { numBn: '০৯', id: 'glossary', bn: `A–Z ডিকশনারি (${GARMENTS_A2Z_GLOSSARY.length})`, en: `A–Z Glossary (${GARMENTS_A2Z_GLOSSARY.length})` },
    { numBn: '১০', id: 'all_garments', bn: `সব গার্মেন্টসের নাম (${ALL_GARMENTS_CATALOG.length})`, en: `All Garments (${ALL_GARMENTS_CATALOG.length})` },
  ];

  const activeTabIdx = Math.max(
    0,
    sectionTabs.findIndex((t) => t.id === activeSection)
  );
  const prevChapter = activeTabIdx > 0 ? sectionTabs[activeTabIdx - 1] : null;
  const nextChapter =
    activeTabIdx < sectionTabs.length - 1 ? sectionTabs[activeTabIdx + 1] : null;

  const jumpToChapter = (id: AtoZSectionId) => {
    setActiveSection(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showSection = (id: AtoZSectionId) => activeSection === 'all' || activeSection === id;

  const hasAnyResults =
    filteredDepartments.length > 0 ||
    filteredCareerPaths.length > 0 ||
    filteredGoldenRules.length > 0 ||
    filteredWorkflow.length > 0 ||
    filteredStitches.length > 0 ||
    filteredMaterials.length > 0 ||
    filteredProcesses.length > 0 ||
    filteredDefects.length > 0 ||
    filteredFormulas.length > 0 ||
    filteredGlossary.length > 0 ||
    filteredGarments.length > 0 ||
    (!q && (activeSection === 'quality' || activeSection === 'all'));

  return (
    <div className="space-y-6">
      {/* Unified Header, Instant Search & Chapter Filter */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1 max-w-3xl">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2">
              <span>{lang === 'bn' ? 'অল-ইন-ওয়ান ডিটেলস ম্যানুয়াল' : 'Complete Floor Operations Manual'}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'bn' ? '১২ সেকশন · কার কোন পদ · কার কী কাজ' : '12 Sections · Hierarchy · Duties'}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'bn' ? 'কী করলে সঠিক হয় · A–Z সব' : 'Best Practices · Full A–Z'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
              {lang === 'bn'
                ? 'গার্মেন্টস এ টু জেড (A–Z) — সব সেকশনের কাজ, পদবি, পথ ও সঠিক নিয়ম'
                : 'Garments A to Z — All Sections, Roles, Paths & Best Practices'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {lang === 'bn'
                ? 'মার্চেন্ডাইজিং, প্যাটার্ন/CAD, স্যাম্পল, স্টোর-IQC, কাটিং, প্রিন্ট-এমব্রয়ডারি, স্যুইং, মেকানিক, IE, QC, ওয়াশ-ফিনিশিং এবং কমার্শিয়াল-কমপ্লায়েন্স—প্রতিটি সেকশনে কার কী কাজ, কার কোন পদ ও কোন পথ, কী করলে কাজ ১০০% সঠিক হয়, ১৪ ধাপের কাজের ফ্লো, AQL-৪ পয়েন্ট, ফর্মুলা ও ৫৭+ A–Z শব্দভাণ্ডার সব এক অপশনে।'
                : 'Complete breakdown of all 12 garment sections, every designation duty, career progression paths, exact dos & donts, 14-step order-to-shipment workflow, QC/AQL tables, formulas, and A–Z glossary.'}
            </p>
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'bn'
                  ? 'খুঁজুন: কাটিং, স্যাম্পল, সুপারভাইজার, মেকানিক, AQL, SMV...'
                  : 'Search: Cutting, Sample, Supervisor, Mechanic, AQL, SMV...'
              }
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-8 py-2.5 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Balanced 4-Column Chapter Selector Grid (3 Full Rows, Zero Orphan Item) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {sectionTabs.map((tab) => {
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSection(tab.id)}
                className={`p-2.5 rounded-xl border text-left transition cursor-pointer flex items-center gap-2 ${
                  tab.id === 'all' ? 'col-span-2' : ''
                } ${
                  active
                    ? 'bg-slate-900 dark:bg-indigo-600 text-white border-slate-900 dark:border-indigo-500 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                }`}
              >
                <span
                  className={`text-[10px] font-mono font-bold shrink-0 ${
                    active ? 'text-amber-300' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {tab.numBn}
                </span>
                <span className="text-xs font-bold truncate">
                  {lang === 'bn' ? tab.bn : tab.en}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty Search Fallback */}
      {!hasAnyResults && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center space-y-3">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            {lang === 'bn'
              ? `"${searchQuery}" সম্পর্কিত কোনো তথ্য পাওয়া যায়নি।`
              : `No matching entry found for "${searchQuery}".`}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedLetter('ALL');
              setActiveSection('all');
            }}
            className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
          >
            {lang === 'bn' ? 'সব তথ্য আবার দেখুন' : 'Reset Search & Filters'}
          </button>
        </div>
      )}

      {/* SECTION A: ALL 12 DEPARTMENTS — DETAILED ROLES, HIERARCHY & HOW TO DO IT RIGHT */}
      {showSection('departments') && filteredDepartments.length > 0 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                  {lang === 'bn'
                    ? '০১. ১২টি সেকশনের বিস্তারিত: কার কোন পদ, কার কী কাজ ও কী করলে সঠিক হয়'
                    : '01. All 12 Garments Sections: Designations, Duties & Best Practices'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'bn'
                    ? 'প্রতিটি বিভাগে কার কোন পদবি, কাজের ধারা কোন দিক থেকে কোন দিকে যায়, প্রতিটি পদের দায়িত্ব ও ভুল এড়ানোর উপায়'
                    : 'Full department hierarchy, material handoff flow, individual role duties, and quality checklists'}
                </p>
              </div>
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {filteredDepartments.length} / 12 {lang === 'bn' ? 'সেকশন' : 'Sections'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredDepartments.map((dept) => {
              const deptIcon = (() => {
                switch (dept.id) {
                  case 'merchandising':
                    return { icon: <Briefcase className="w-4 h-4" />, cls: 'bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800' };
                  case 'cad-pattern':
                    return { icon: <DraftingCompass className="w-4 h-4" />, cls: 'bg-cyan-100 dark:bg-cyan-950/70 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800' };
                  case 'sample-room':
                    return { icon: <FileCheck2 className="w-4 h-4" />, cls: 'bg-violet-100 dark:bg-violet-950/70 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800' };
                  case 'store-iqc':
                    return { icon: <Package className="w-4 h-4" />, cls: 'bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800' };
                  case 'cutting':
                    return { icon: <Scissors className="w-4 h-4" />, cls: 'bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800' };
                  case 'print-emb-section':
                    return { icon: <Palette className="w-4 h-4" />, cls: 'bg-pink-100 dark:bg-pink-950/70 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-800' };
                  case 'sewing-production':
                    return { icon: <Activity className="w-4 h-4" />, cls: 'bg-orange-100 dark:bg-orange-950/70 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800' };
                  case 'maintenance-mechanic':
                    return { icon: <Wrench className="w-4 h-4" />, cls: 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700' };
                  case 'ie-planning':
                    return { icon: <SlidersHorizontal className="w-4 h-4" />, cls: 'bg-teal-100 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800' };
                  case 'quality-qa':
                    return { icon: <ShieldCheck className="w-4 h-4" />, cls: 'bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800' };
                  case 'washing-finishing-packing':
                    return { icon: <Droplets className="w-4 h-4" />, cls: 'bg-sky-100 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800' };
                  default:
                    return { icon: <Scale className="w-4 h-4" />, cls: 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800' };
                }
              })();

              return (
              <div
                key={dept.id}
                className="p-4 sm:p-5 rounded-xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200/70 dark:border-slate-700/70">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${deptIcon.cls}`}>
                      {deptIcon.icon}
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {dept.nameBn}
                      </h4>
                      {dept.id === 'cad-pattern' && (
                        <span className="text-[11px] font-semibold text-cyan-700 dark:text-cyan-300 block">
                          {lang === 'bn' ? 'CAD ও টেকনিক্যাল সেকশন' : 'CAD & Technical Unit'}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
                    {dept.kpiMetrics}
                  </span>
                </div>

                {/* Hierarchy & Work Handoff Path */}
                <div className="space-y-1.5 text-xs">
                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80">
                    <span className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300 block mb-0.5">
                      {lang === 'bn' ? 'কার কোন পদ (পদবির ধাপ):' : 'Designation Hierarchy:'}
                    </span>
                    <span className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                      {dept.hierarchyPathBn}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80">
                    <span className="text-[11px] font-bold text-teal-700 dark:text-teal-300 block mb-0.5">
                      {lang === 'bn' ? 'এই সেকশনের কাজের পথ (Handoff Flow):' : 'Section Material & Work Path:'}
                    </span>
                    <span className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      {dept.handoffPathBn}
                    </span>
                  </div>
                </div>

                {/* Role-by-role Breakdown */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wide flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    {lang === 'bn' ? 'কোন পদে কার কী কাজ:' : 'Individual Role Duties:'}
                  </span>
                  <div className="divide-y divide-slate-200/70 dark:divide-slate-700/70 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 rounded-lg px-3">
                    {dept.roleBreakdowns.map((rb) => (
                      <div key={rb.roleTitleBn} className="py-2 text-xs space-y-0.5">
                        <strong className="text-slate-900 dark:text-slate-100 block">
                          {rb.roleTitleBn}
                        </strong>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                          {rb.dutyBn}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* How To Do It Right */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 block">
                    {lang === 'bn' ? 'কী করলে এই সেকশনের কাজ ১০০% সঠিক হয়:' : 'How To Do This Right:'}
                  </span>
                  <ul className="space-y-1">
                    {dept.howToDoRightBn.map((tip, idx) => (
                      <li
                        key={idx}
                        className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-1.5 leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Common Mistake Warning */}
                <div className="p-2.5 rounded-lg bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/70 dark:border-rose-900/60 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>{lang === 'bn' ? 'ভুল করলে ক্ষতি: ' : 'Risk: '}</strong>
                    {dept.commonMistakeBn}
                  </span>
                </div>
              </div>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION B: CAREER LADDERS & PHYSICAL FLOOR MATERIAL FLOW PATHS */}
      {showSection('career_paths') && filteredCareerPaths.length > 0 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Route className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                  {lang === 'bn'
                    ? '০২. কার কোন পথ: পদোন্নতির রাস্তা ও ফ্লোরে কাজের প্রবাহ'
                    : '02. Career Progression Ladders & Floor Workflow Paths'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'bn'
                    ? 'হেল্পার/ট্রেইনি থেকে শুরু করে সিনিয়র মাস্টার, ম্যানেজার ও GM হওয়ার ধাপে ধাপে সম্পূর্ণ পথ এবং কাপড় চলাচলের রাস্তা'
                    : 'Step-by-step career ladder across all 5 technical tracks plus complete factory floor material flow'}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCareerPaths.map((track) => (
              <div
                key={track.id}
                className="p-4 rounded-xl bg-slate-50/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 space-y-2.5"
              >
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                  {lang === 'bn' ? track.trackBn : track.trackEn}
                </h4>

                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                  {track.stepsBn.map((st, idx) => (
                    <React.Fragment key={st}>
                      <span className="px-2 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200">
                        {st}
                      </span>
                      {idx < track.stepsBn.length - 1 && (
                        <ArrowRight className="w-3 h-3 text-indigo-500 shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong className="text-slate-900 dark:text-slate-100">
                    {lang === 'bn' ? 'কী শিখতে হয়: ' : 'Core Skills: '}
                  </strong>
                  {track.requiredSkillBn}
                </p>
                <p className="text-xs text-emerald-700 dark:text-emerald-400 leading-relaxed">
                  <strong>{lang === 'bn' ? 'উন্নতির সূত্র: ' : 'Growth Tip: '}</strong>
                  {track.nextGrowthTipBn}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION C: GOLDEN RULES — HOW TO DO WORK 100% RIGHT vs WHAT NOT TO DO */}
      {showSection('golden_rules') && filteredGoldenRules.length > 0 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
              {lang === 'bn'
                ? '০৩. কী করলে কাজ ১০০% সঠিক হয় বনাম কোন ভুলে রিজেক্ট আসে'
                : '03. Floor Golden Rules: What Makes Work Right vs Common Failures'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'bn'
                ? '৬টি প্রধান সেকশনের সঠিক কাজের নিয়ম ও এড়িয়ে চলার ভুলগুলো পাশাপাশি দেখুন'
                : 'Side-by-side comparison of right execution vs preventable mistakes'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredGoldenRules.map((rule) => (
              <div
                key={rule.sectionBn}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-2.5"
              >
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                  {rule.sectionBn}
                </h4>
                <div className="p-2.5 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-900/70 text-xs text-emerald-900 dark:text-emerald-200 flex items-start gap-2 leading-relaxed">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>{lang === 'bn' ? 'সঠিক নিয়ম: ' : 'Do This: '}</strong>
                    {rule.rightWayBn}
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-900/70 text-xs text-rose-900 dark:text-rose-200 flex items-start gap-2 leading-relaxed">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>{lang === 'bn' ? 'যা করবেন না: ' : 'Avoid: '}</strong>
                    {rule.wrongWayBn}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION D: 14-STEP ORDER TO SHIPMENT WORKFLOW (WITH RIGHT WAY & RISK) */}
      {showSection('workflow') && filteredWorkflow.length > 0 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                {lang === 'bn'
                  ? '০৪. অর্ডার থেকে শিপমেন্ট — সম্পূর্ণ ১৪ ধাপ ও সঠিক করণীয়'
                  : '04. Order to Shipment — Complete 14-Stage Workflow & Controls'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'প্রতিটি ধাপে কার দায়িত্ব, কী ডকুমেন্ট তৈরি হয়, কী করলে কাজ সঠিক হয় এবং ভুল হলে কী ক্ষতি হয়'
                  : 'Owner, deliverable, exact best practice, and failure risk for every garment milestone'}
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {filteredWorkflow.length} / 14 {lang === 'bn' ? 'ধাপ' : 'Steps'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredWorkflow.map((item) => (
              <div
                key={item.step}
                className="p-4 rounded-xl bg-slate-50/80 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-2"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                    <span className="font-mono tabular-nums text-indigo-600 dark:text-indigo-400 mr-1.5">
                      {String(item.step).padStart(2, '0')}.
                    </span>
                    {lang === 'bn' ? item.titleBn : item.titleEn}
                  </h4>
                  <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                    {item.durationHint}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-1.5">
                  <span>{lang === 'bn' ? 'দায়িত্ব:' : 'Owner:'} {item.ownerBn}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.deliverableBn}</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {item.keyActionBn}
                </p>
                <p className="text-xs text-emerald-700 dark:text-emerald-400 leading-relaxed">
                  <strong>{lang === 'bn' ? 'কী করলে সঠিক হয়: ' : 'Right Way: '}</strong>
                  {item.correctWayBn}
                </p>
                <p className="text-[11px] text-rose-700 dark:text-rose-300 leading-relaxed">
                  <strong>{lang === 'bn' ? 'ভুল হলে: ' : 'Risk: '}</strong>
                  {item.mistakeRiskBn}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION E: YARN, FABRIC, TRIMS & ISO STITCH CLASSES */}
      {showSection('materials') &&
        (filteredMaterials.length > 0 || filteredStitches.length > 0) && (
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                    {lang === 'bn'
                      ? '০৫. সুতা, কাপড়, ট্রিমস-অ্যাক্সেসরিজ ও ISO স্টিচ ক্লাস (100–600)'
                      : '05. Yarn Count, Fabrics, Trims, Accessories & ISO Stitch Classes'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'bn'
                      ? 'সুতার Ne/Denier, GSM, বাটন Ligne, জিপার ও ৬ ধরনের আন্তর্জাতিক সেলাই শ্রেণি'
                      : 'Yarn counts, thread ticket numbers, trims vs accessories & ISO 4915 stitch guide'}
                  </p>
                </div>
              </div>
            </div>

            {filteredMaterials.length > 0 && (
              <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                {filteredMaterials.map((item) => (
                  <div key={item.categoryBn} className="p-4 space-y-1 bg-slate-50/40 dark:bg-slate-800/30">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                        {item.categoryBn}
                      </h4>
                      <span className="text-[11px] font-mono text-indigo-700 dark:text-indigo-300">
                        {item.codeOrSpec}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {item.detailsBn}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {lang === 'bn' ? 'ফ্লোর নোট:' : 'Floor Note:'} {item.usageNoteBn}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {filteredStitches.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                  {lang === 'bn'
                    ? 'আন্তর্জাতিক ISO 4915 স্টিচ ক্লাস (১০০ থেকে ৬০০):'
                    : 'ISO 4915 Garment Stitch Classes (100 to 600):'}
                </h4>
                <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
                        <th className="py-2.5 px-3 font-bold whitespace-nowrap">ISO Class</th>
                        <th className="py-2.5 px-3 font-bold">
                          {lang === 'bn' ? 'সেলাইয়ের নাম' : 'Stitch Name'}
                        </th>
                        <th className="py-2.5 px-3 font-bold">
                          {lang === 'bn' ? 'সুতার সংখ্যা' : 'Threads'}
                        </th>
                        <th className="py-2.5 px-3 font-bold">
                          {lang === 'bn' ? 'ব্যবহার ও মেশিন নোট' : 'Usage & Machine Note'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {filteredStitches.map((st) => (
                        <tr key={st.isoClass} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                          <td className="py-2.5 px-3 font-mono font-bold text-indigo-700 dark:text-indigo-300 whitespace-nowrap align-top">
                            {st.isoClass}
                          </td>
                          <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-slate-100 align-top">
                            {lang === 'bn' ? st.nameBn : st.nameEn}
                          </td>
                          <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300 align-top">
                            {st.threads}
                          </td>
                          <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300 align-top space-y-0.5">
                            <p>{st.usageBn}</p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              {st.machineNoteBn}
                            </p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        )}

      {/* SECTION F: CUTTING, FUSING, WASHING & FINISHING SPECS */}
      {showSection('production') && filteredProcesses.length > 0 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
              {lang === 'bn'
                ? '০৬. কাটিং, ফিউজিং, গার্মেন্টস ওয়াশ ও ফিনিশিং স্ট্যান্ডার্ড'
                : '06. Cutting, Fusing, Washing & Finishing Process Standards'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'bn'
                ? 'তাপমাত্রা, রিল্যাক্সেশন টাইম, নিডেল ডিটেক্টর ও রিজেক্ট প্রতিরোধ প্যারামিটার'
                : 'Standard temperatures, pressures, needle detection & reject prevention tolerances'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredProcesses.map((proc) => (
              <div
                key={proc.stageEn}
                className="p-4 rounded-xl bg-slate-50/80 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-2"
              >
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                    {lang === 'bn' ? proc.stageBn : proc.stageEn}
                  </h4>
                  <p className="text-[11px] font-mono tabular-nums text-indigo-700 dark:text-indigo-300 mt-0.5">
                    {proc.standardParams}
                  </p>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong className="text-slate-900 dark:text-slate-100">
                    {lang === 'bn' ? 'চেকপয়েন্ট: ' : 'Checkpoints: '}
                  </strong>
                  {proc.criticalChecksBn}
                </p>
                <p className="text-xs text-rose-700 dark:text-rose-300 leading-relaxed">
                  <strong>{lang === 'bn' ? 'ভুল হলে ঝুঁকি: ' : 'Risk: '}</strong>
                  {proc.rejectRiskBn}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION G: QC DEFECTS, 4-POINT SYSTEM & AQL 2.5 TABLE */}
      {showSection('quality') && (filteredDefects.length > 0 || !q) && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <ClipboardCheck className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                {lang === 'bn'
                  ? '০৭. কোয়ালিটি কন্ট্রোল (QC), ডিফেক্ট ক্লাসিফিকেশন, ৪-পয়েন্ট ও AQL চার্ট'
                  : '07. Quality Control (QC), Defect Grading, 4-Point Fabric System & AQL 2.5'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'ক্রিটিক্যাল-মেজর-মাইনর ত্রুটি, কাপড়ের ৪-পয়েন্ট সিস্টেম এবং ফাইনাল AQL ইন্সপেকশন টেবিল'
                  : 'Critical/Major/Minor rules, 4-point fabric penalty system & final AQL accept/reject limits'}
              </p>
            </div>
          </div>

          {filteredDefects.length > 0 && (
            <div className="space-y-3">
              {filteredDefects.map((grp) => (
                <div
                  key={grp.aqlStandard}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-1.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4
                      className={`text-xs sm:text-sm font-bold ${
                        grp.tone === 'rose'
                          ? 'text-rose-700 dark:text-rose-300'
                          : grp.tone === 'amber'
                          ? 'text-amber-800 dark:text-amber-300'
                          : 'text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {grp.severityBn}
                    </h4>
                    <span className="text-[11px] font-mono font-bold text-slate-600 dark:text-slate-300">
                      {grp.aqlStandard}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {grp.examplesBn}
                  </p>
                  <p className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{grp.actionBn}</span>
                  </p>
                </div>
              ))}
            </div>
          )}

          {!q && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-5 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                    {lang === 'bn'
                      ? 'কাপড় চেকিং: ৪-পয়েন্ট সিস্টেম (4-Point System)'
                      : 'Fabric Inspection: 4-Point Penalty System'}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {lang === 'bn'
                      ? 'পাশ সীমা: প্রতি ১০০ বর্গ গজে <= ৪০ পয়েন্ট (Points/100 yd²)'
                      : 'Passing standard: <= 40 penalty points per 100 square yards'}
                  </p>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {FOUR_POINT_SYSTEM_RULES.map((rule) => (
                    <div key={rule.defectLength} className="py-2 flex items-center justify-between gap-2">
                      <span className="text-slate-700 dark:text-slate-300">{rule.defectLength}</span>
                      <span className="font-mono font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                        {rule.points}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300">
                  Points/100 yd² = (Total Points × 3,600) ÷ (Inspected Yards × Fabric Width Inch)
                </div>
              </div>

              <div className="lg:col-span-7 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                <div className="p-3 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                    {lang === 'bn'
                      ? 'AQL লেভেল-II চার্ট (Accept / Reject)'
                      : 'AQL General Inspection Level II Chart'}
                  </h4>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                    ISO 2859-1
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-100/70 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
                        <th className="py-2 px-3 font-bold">
                          {lang === 'bn' ? 'লট সাইজ (অর্ডার)' : 'Lot Size'}
                        </th>
                        <th className="py-2 px-2 font-bold text-center">Code</th>
                        <th className="py-2 px-2 font-bold text-right">
                          {lang === 'bn' ? 'স্যাম্পল' : 'Sample'}
                        </th>
                        <th className="py-2 px-2 font-bold text-right">AQL 1.5</th>
                        <th className="py-2 px-2 font-bold text-right text-indigo-700 dark:text-indigo-300">
                          AQL 2.5
                        </th>
                        <th className="py-2 px-3 font-bold text-right">AQL 4.0</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono tabular-nums">
                      {AQL_INSPECTION_TABLE.map((row) => (
                        <tr key={row.sampleCode} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                          <td className="py-2 px-3 text-slate-800 dark:text-slate-200 font-sans">
                            {row.lotSize}
                          </td>
                          <td className="py-2 px-2 text-center font-bold text-slate-600 dark:text-slate-300">
                            {row.sampleCode}
                          </td>
                          <td className="py-2 px-2 text-right font-bold text-slate-900 dark:text-slate-100">
                            {row.sampleQty}
                          </td>
                          <td className="py-2 px-2 text-right text-slate-600 dark:text-slate-300">
                            {row.aql15AccRej}
                          </td>
                          <td className="py-2 px-2 text-right font-bold text-indigo-700 dark:text-indigo-300">
                            {row.aql25AccRej}
                          </td>
                          <td className="py-2 px-3 text-right text-slate-600 dark:text-slate-300">
                            {row.aql40AccRej}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* SECTION H: IE, SMV, CONSUMPTION, COSTING & COMMERCIAL L/C FORMULAS */}
      {showSection('ie_commercial') && filteredFormulas.length > 0 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Calculator className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                  {lang === 'bn'
                    ? '০৮. IE (SMV/টার্গেট), কনজাম্পশন, কার্টন CBM, FOB কস্টিং ও L/C সূত্র'
                    : '08. IE Efficiency, Fabric Consumption, Carton CBM, Costing & L/C Formulas'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'bn'
                    ? 'ফ্লোর সুপারভাইজার, IE, মার্চেন্ডাইজার ও কমার্শিয়ালের দৈনন্দিন আসল সূত্র'
                    : 'Essential mathematical formulas used on garments lines & merchandising desks'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onJumpToGuide('converter')}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{lang === 'bn' ? 'অটো ক্যালকুলেটরে হিসাব করুন' : 'Open Live Calculator'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredFormulas.map((f) => (
              <div
                key={f.id}
                className="p-4 rounded-xl bg-slate-50/80 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-2"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                    {lang === 'bn' ? f.titleBn : f.titleEn}
                  </h4>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 shrink-0">
                    {f.category}
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900 text-emerald-300 font-mono text-[11px] tabular-nums leading-relaxed break-words">
                  {f.formula}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {f.exampleBn}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION I: INTERACTIVE A–Z GARMENTS GLOSSARY (57 ESSENTIAL TERMS) */}
      {showSection('glossary') && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                {lang === 'bn'
                  ? `০৯. A থেকে Z গার্মেন্টস ডিকশনারি (${GARMENTS_A2Z_GLOSSARY.length}টি জরুরি শব্দ ও ফ্লোর টিপস)`
                  : `09. Complete Garments A–Z Glossary (${GARMENTS_A2Z_GLOSSARY.length} Terms)`}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'অক্ষর চাপুন অথবা উপরে সার্চ করুন — প্রতিটি শব্দের পূর্ণরূপ, বাংলা অর্থ ও ফ্লোর টিপস'
                  : 'Click any letter A–W to filter essential industry abbreviations & factory terms'}
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {filteredGlossary.length} / {GARMENTS_A2Z_GLOSSARY.length} {lang === 'bn' ? 'টি শব্দ' : 'Terms'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {availableLetters.map((letter) => {
              const active = selectedLetter === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => setSelectedLetter(letter)}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold transition cursor-pointer ${
                    active
                      ? 'bg-slate-900 dark:bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {letter === 'ALL' ? (lang === 'bn' ? 'সব A–Z' : 'ALL') : letter}
                </button>
              );
            })}
          </div>

          {filteredGlossary.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredGlossary.map((g) => (
                <div
                  key={g.term}
                  className="p-3.5 rounded-xl bg-slate-50/80 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <strong className="text-xs sm:text-sm font-mono font-bold text-indigo-700 dark:text-indigo-300">
                      {g.term}
                    </strong>
                    <span className="text-[11px] font-mono text-slate-400">
                      {g.letter}
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {g.fullForm}
                  </div>
                  <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
                    {g.meaningBn}
                  </p>
                  <p className="text-[11px] text-emerald-700 dark:text-emerald-400">
                    {lang === 'bn' ? 'টিপস:' : 'Tip:'} {g.floorTipBn}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 dark:text-slate-400 py-4 text-center">
              {lang === 'bn'
                ? 'এই ফিল্টারে কোনো শব্দ নেই — অন্য অক্ষর বা "সব A–Z" বেছে নিন।'
                : 'No glossary items match this filter.'}
            </p>
          )}
        </section>
      )}

      {/* 10. COMPLETE ALL GARMENTS ITEMS CATALOG (110+ TYPES) */}
      {showSection('all_garments') && (q === '' || filteredGarments.length > 0 || activeSection === 'all_garments') && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-start gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center shrink-0">
                <Shirt className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                  {lang === 'bn'
                    ? `১০. পৃথিবীর ও গার্মেন্টস ফ্যাক্টরির সব ধরনের পোশাকের নাম (${ALL_GARMENTS_CATALOG.length}টি আইটেম · ১২ ক্যাটাগরি)`
                    : `10. Complete All-Garments Directory (${ALL_GARMENTS_CATALOG.length} Garment Types · 12 Categories)`}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {lang === 'bn'
                    ? 'নিট, ওভেন, ডেনিম, সোয়েটার, হুডি, জ্যাকেট, ব্লেজার, স্পোর্টস, লঞ্জারি, বেবিওয়্যার ও ওয়ার্কওয়্যার — সব পোশাকের নাম, কাপড় ও মেশিন সেটআপ'
                    : 'Every garment item made in knit, woven, denim, sweater, outerwear, tailoring, activewear, lingerie, kids & workwear factories'}
                </p>
              </div>
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
              {filteredGarments.length} / {ALL_GARMENTS_CATALOG.length} {lang === 'bn' ? 'টি পোশাক' : 'Items'}
            </span>
          </div>

          {/* 12 Category Visual Photo Filter Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {GARMENT_CATEGORIES.map((cat) => {
              const active = selectedGarmentCat === cat.id;
              const count =
                cat.id === 'all'
                  ? ALL_GARMENTS_CATALOG.length
                  : ALL_GARMENTS_CATALOG.filter((g) => g.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedGarmentCat(cat.id)}
                  className={`android-press p-1.5 rounded-xl border text-left transition cursor-pointer flex items-center gap-2 ${
                    active
                      ? 'bg-slate-900 dark:bg-indigo-600 text-white border-slate-900 dark:border-indigo-500 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                  }`}
                >
                  <div className="w-10 h-8 rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-700 shrink-0 border border-black/10 dark:border-white/10">
                    <img
                      src={cat.imageUrl}
                      alt={lang === 'bn' ? cat.bn : cat.en}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold truncate leading-tight">
                      {cat.code} · {lang === 'bn' ? cat.bn : cat.en}
                    </div>
                    <div
                      className={`text-[10px] font-mono font-bold tabular-nums ${
                        active ? 'text-amber-300' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {count} {lang === 'bn' ? 'আইটেম' : 'items'}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* All Garments Cards Grid with Photos */}
          {filteredGarments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredGarments.map((g, idx) => {
                const catMeta = GARMENT_CATEGORIES.find((c) => c.id === g.category);
                const imgUrl = getGarmentCategoryImage(g.category);
                return (
                  <div
                    key={g.id}
                    className="rounded-2xl bg-slate-50/90 dark:bg-slate-800/50 border border-slate-200/90 dark:border-slate-700/80 hover:border-indigo-300 dark:hover:border-indigo-600 transition overflow-hidden flex flex-col justify-between"
                  >
                    {/* Garment Studio Photo Header */}
                    <div>
                      <button
                        type="button"
                        onClick={() => setZoomedGarment(g)}
                        aria-label={lang === 'bn' ? `${g.nameBn} ছবি বড় করে দেখুন` : `Zoom photo of ${g.nameEn}`}
                        className="group relative w-full aspect-[4/3] bg-slate-200 dark:bg-slate-900 overflow-hidden block cursor-pointer"
                      >
                        <img
                          src={imgUrl}
                          alt={`${g.nameEn} (${g.nameBn})`}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-slate-950/75 backdrop-blur-xs text-[10px] font-mono font-bold text-amber-300 border border-white/15">
                            {String(idx + 1).padStart(3, '0')} · {catMeta ? (lang === 'bn' ? catMeta.bn : catMeta.en) : g.category}
                          </span>
                          <span className="w-7 h-7 rounded-full bg-slate-950/70 backdrop-blur-xs text-white flex items-center justify-center border border-white/20 group-hover:bg-indigo-600 transition">
                            <ZoomIn className="w-3.5 h-3.5" />
                          </span>
                        </div>
                        <div className="absolute bottom-2.5 left-3 right-3 text-left">
                          <h4 className="text-sm font-extrabold text-white leading-snug drop-shadow-xs">
                            {lang === 'bn' ? g.nameBn : g.nameEn}
                          </h4>
                          <div className="text-[11px] font-semibold text-indigo-200 truncate">
                            {lang === 'bn' ? g.nameEn : g.nameBn}
                          </div>
                        </div>
                      </button>
                    </div>

                    <div className="p-3.5 space-y-2 text-[11px] flex-1 flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <div className="text-slate-700 dark:text-slate-300">
                          <strong className="text-slate-900 dark:text-slate-100">
                            {lang === 'bn' ? 'কাপড় ও GSM:' : 'Fabric & GSM:'}
                          </strong>{' '}
                          <span className="font-mono">{g.fabricAndGsm}</span>
                        </div>
                        <div className="text-slate-700 dark:text-slate-300">
                          <strong className="text-slate-900 dark:text-slate-100">
                            {lang === 'bn' ? 'মেশিন:' : 'Machines:'}
                          </strong>{' '}
                          {g.machinesBn}
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 leading-relaxed">
                        {g.constructionNoteBn}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-slate-500 dark:text-slate-400 py-4 text-center">
              {lang === 'bn'
                ? 'এই নামে কোনো গার্মেন্টস আইটেম পাওয়া যায়নি — অন্য নাম লিখুন বা "সব গার্মেন্টস" বেছে নিন।'
                : 'No garment items match this filter.'}
            </p>
          )}
        </section>
      )}

      {/* Garment Photo Zoom Lightbox Modal */}
      {zoomedGarment && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoomedGarment(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'bn' ? zoomedGarment.nameBn : zoomedGarment.nameEn}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="relative aspect-[4/3] bg-slate-900">
              <img
                src={getGarmentCategoryImage(zoomedGarment.category)}
                alt={`${zoomedGarment.nameEn} (${zoomedGarment.nameBn})`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setZoomedGarment(null)}
                aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-950/75 hover:bg-slate-950 text-white flex items-center justify-center border border-white/20 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent">
                <h4 className="text-base font-extrabold text-white">
                  {lang === 'bn' ? zoomedGarment.nameBn : zoomedGarment.nameEn}
                </h4>
                <p className="text-xs font-semibold text-indigo-200">
                  {lang === 'bn' ? zoomedGarment.nameEn : zoomedGarment.nameBn}
                </p>
              </div>
            </div>
            <div className="p-4 space-y-2 text-xs">
              <div className="text-slate-700 dark:text-slate-300">
                <strong className="text-slate-900 dark:text-slate-100">
                  {lang === 'bn' ? 'কাপড় ও GSM:' : 'Fabric & GSM:'}
                </strong>{' '}
                <span className="font-mono">{zoomedGarment.fabricAndGsm}</span>
              </div>
              <div className="text-slate-700 dark:text-slate-300">
                <strong className="text-slate-900 dark:text-slate-100">
                  {lang === 'bn' ? 'প্রয়োজনীয় মেশিন:' : 'Machines:'}
                </strong>{' '}
                {zoomedGarment.machinesBn}
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 leading-relaxed">
                {zoomedGarment.constructionNoteBn}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sequential Chapter Stepper Footer */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <button
          type="button"
          disabled={!prevChapter}
          onClick={() => prevChapter && jumpToChapter(prevChapter.id)}
          className={`px-3.5 py-2 rounded-lg border font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
            prevChapter
              ? 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-indigo-400 cursor-pointer'
              : 'bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 cursor-not-allowed'
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>
            {prevChapter
              ? lang === 'bn'
                ? `পূর্ববর্তী: ${prevChapter.bn}`
                : `Prev: ${prevChapter.en}`
              : lang === 'bn'
              ? 'শুরুতে আছেন'
              : 'Start'}
          </span>
        </button>

        <span className="font-mono font-bold text-slate-600 dark:text-slate-300">
          {lang === 'bn' ? `অধ্যায় ${activeTabIdx + 1} / ${sectionTabs.length}` : `Chapter ${activeTabIdx + 1} / ${sectionTabs.length}`}
        </span>

        <button
          type="button"
          disabled={!nextChapter}
          onClick={() => nextChapter && jumpToChapter(nextChapter.id)}
          className={`px-3.5 py-2 rounded-lg font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
            nextChapter
              ? 'bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-700 text-white cursor-pointer'
              : 'bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 cursor-not-allowed'
          }`}
        >
          <span>
            {nextChapter
              ? lang === 'bn'
                ? `পরবর্তী: ${nextChapter.bn}`
                : `Next: ${nextChapter.en}`
              : lang === 'bn'
              ? 'সব অধ্যায় দেখা শেষ'
              : 'End'}
          </span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
