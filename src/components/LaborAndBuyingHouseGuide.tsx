import React, { useMemo, useRef, useState } from 'react';
import {
  Scale,
  Building2,
  ClipboardList,
  Rocket,
  Search,
  X,
  CheckCircle2,
  AlertTriangle,
  Calculator,
  Briefcase,
  ShieldCheck,
  TrendingUp,
  FileCheck2,
  Crown,
  Palette,
  Users,
  Award,
  RotateCcw,
} from 'lucide-react';
import { Language } from '../utils/translations';
import { parseBnNumber, sanitizeNumericInput } from '../utils/numberInput';
import {
  LABOR_LAW_TOPICS,
  BUYING_HOUSE_OVERVIEW,
  ORDER_PROCESS_STEPS,
  NEW_FACTORY_BUYER_PILLARS,
  AUDIT_AGENCIES_LIST,
  TAX_AND_AUDIT_REGISTRATIONS,
} from '../data/laborAndBuyingHouseData';
import {
  BUYING_HOUSE_ROLE_CATEGORIES,
  BUYING_HOUSE_ROLES,
  BUYING_HOUSE_DESIGNER_SPOTLIGHT,
  COUNTRY_MANAGER_SPOTLIGHT,
  BuyingHouseRoleCategory,
} from '../data/buyingHouseRolesData';

interface LaborAndBuyingHouseGuideProps {
  lang: Language;
}

type GuideSectionId = 'labor' | 'buying_house' | 'order_process' | 'new_factory' | 'audit_tax';

const toBnNum = (val: string | number): string =>
  String(val).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)] ?? d);

const renderInlineRich = (text: string): React.ReactNode => {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={i} className="font-bold text-slate-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-200/80 dark:bg-slate-700/80 font-mono text-[11px] sm:text-xs font-semibold text-indigo-800 dark:text-indigo-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
};

export const LaborAndBuyingHouseGuide: React.FC<LaborAndBuyingHouseGuideProps> = ({ lang }) => {
  const [activeSection, setActiveSection] = useState<GuideSectionId>('labor');
  const [searchQuery, setSearchQuery] = useState('');
  const [roleCategory, setRoleCategory] = useState<BuyingHouseRoleCategory>('all');
  const [roleSearch, setRoleSearch] = useState('');

  // Practical Bangladesh Labor Law Overtime, Leave & Service Benefit Calculator
  const [salaryInputMode, setSalaryInputMode] = useState<'gross' | 'basic'>('gross');
  const [grossSalary, setGrossSalary] = useState<string>('12500');
  const [manualBasicSalary, setManualBasicSalary] = useState<string>('6700');
  const [otHours, setOtHours] = useState<string>('52');
  const [attendanceBonus, setAttendanceBonus] = useState<string>('750');
  const [presentDays, setPresentDays] = useState<string>('288');
  const [serviceYears, setServiceYears] = useState<string>('6');
  const [blaConfirmed, setBlaConfirmed] = useState<boolean>(false);
  const blaResultRef = useRef<HTMLDivElement | null>(null);

  const triggerBlaCalculate = (scrollToResult = false) => {
    setBlaConfirmed(true);
    setTimeout(() => setBlaConfirmed(false), 2200);
    if (scrollToResult && blaResultRef.current) {
      blaResultRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // RMG Gazetted formula: Gross = Basic + 50% House Rent + 750 Medical + 450 Transport + 1250 Food (Fixed Allowances = 2450)
  const FIXED_ALLOWANCE = 2450;

  const computedBasicSalary = useMemo(() => {
    if (salaryInputMode === 'basic') {
      return parseBnNumber(manualBasicSalary, 0, 0);
    }
    const gross = parseBnNumber(grossSalary, 0, 0);
    if (gross <= FIXED_ALLOWANCE) return gross;
    return (gross - FIXED_ALLOWANCE) / 1.5;
  }, [salaryInputMode, manualBasicSalary, grossSalary]);

  const computedGrossSalary = useMemo(() => {
    if (salaryInputMode === 'gross') {
      return parseBnNumber(grossSalary, 0, 0);
    }
    const basic = parseBnNumber(manualBasicSalary, 0, 0);
    return basic > 0 ? basic * 1.5 + FIXED_ALLOWANCE : 0;
  }, [salaryInputMode, grossSalary, manualBasicSalary]);

  const houseRentAmount = useMemo(() => computedBasicSalary * 0.5, [computedBasicSalary]);

  const regularHourlyBasicRate = useMemo(() => {
    return computedBasicSalary > 0 ? computedBasicSalary / 208 : 0;
  }, [computedBasicSalary]);

  const otHourlyRate = useMemo(() => {
    return computedBasicSalary > 0 ? computedBasicSalary / 104 : 0;
  }, [computedBasicSalary]);

  const totalOtPay = useMemo(() => {
    const hrs = parseBnNumber(otHours, 0, 0);
    return otHourlyRate * hrs;
  }, [otHourlyRate, otHours]);

  const totalMonthlyTakeHome = useMemo(() => {
    const bonus = parseBnNumber(attendanceBonus, 0, 0);
    return computedGrossSalary + totalOtPay + bonus;
  }, [computedGrossSalary, totalOtPay, attendanceBonus]);

  const earnedLeaveDays = useMemo(() => {
    const days = parseBnNumber(presentDays, 0, 0);
    return days / 18;
  }, [presentDays]);

  const earnedLeaveCashValue = useMemo(() => {
    return earnedLeaveDays * (computedGrossSalary / 30);
  }, [earnedLeaveDays, computedGrossSalary]);

  const serviceBenefitInfo = useMemo(() => {
    const yrs = Math.floor(parseBnNumber(serviceYears, 0, 0));
    const perDayBasic = computedBasicSalary / 30;
    if (yrs < 5) {
      return {
        years: yrs,
        daysPerYear: 0,
        totalDays: 0,
        amount: 0,
        ruleLabel: '৫ বছরের কম চাকরিতে ধারা ২৭ অনুযায়ী রিজাইন সার্ভিস বেনিফিট প্রযোজ্য নয় (তবে প্রাপ্য অর্জিত ছুটি পাবেন)',
      };
    }
    if (yrs < 10) {
      const totalDays = yrs * 14;
      return {
        years: yrs,
        daysPerYear: 14,
        totalDays,
        amount: totalDays * perDayBasic,
        ruleLabel: '৫ থেকে ৯ বছর পূর্ণ: প্রতি পূর্ণ বছরের জন্য ১৪ দিনের মূল বেতন',
      };
    }
    const totalDays = yrs * 30;
    return {
      years: yrs,
      daysPerYear: 30,
      totalDays,
      amount: totalDays * perDayBasic,
      ruleLabel: '১০ বছর বা তার বেশি: প্রতি পূর্ণ বছরের জন্য ৩০ দিনের মূল বেতন',
    };
  }, [serviceYears, computedBasicSalary]);

  const sectionTabs: {
    id: GuideSectionId;
    noBn: string;
    bn: string;
    en: string;
    subBn: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'labor',
      noBn: '০১',
      bn: 'বাংলাদেশ শ্রম আইন (BLA)',
      en: 'Bangladesh Labor Law',
      subBn: 'বেতন · OT · ছুটি · মাতৃত্ব · কমিটি',
      icon: <Scale className="w-4 h-4" />,
    },
    {
      id: 'buying_house',
      noBn: '০২',
      bn: 'বায়িং হাউজ: ১৬ পদ, ডিজাইনার ও কান্ট্রি হেড',
      en: 'Buying House: 16 Roles & Designer',
      subBn: '১৬ পদ · ডিজাইনার · কান্ট্রি ম্যানেজার',
      icon: <Building2 className="w-4 h-4" />,
    },
    {
      id: 'order_process',
      noBn: '০৩',
      bn: 'কীভাবে অর্ডার নেওয়া হয়',
      en: 'How Orders Are Taken',
      subBn: 'Inquiry ➔ L/C ➔ শিপমেন্ট (১০ ধাপ)',
      icon: <ClipboardList className="w-4 h-4" />,
    },
    {
      id: 'new_factory',
      noBn: '০৪',
      bn: 'নতুন গার্মেন্টসে বায়ার ধরা',
      en: 'Get Buyers for New Factory',
      subBn: 'লাইসেন্স · প্রোফাইল · ৫ রাস্তা',
      icon: <Rocket className="w-4 h-4" />,
    },
    {
      id: 'audit_tax',
      noBn: '০৫',
      bn: 'অডিট সংস্থা (১২টি), RSC ও ট্যাক্স নিবন্ধন',
      en: '12 Audit Agencies, RSC & Tax Reg',
      subBn: 'RSC · BSCI · Sedex · TIN/BIN/বন্ড',
      icon: <FileCheck2 className="w-4 h-4" />,
    },
  ];

  const filteredLaborTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return LABOR_LAW_TOPICS;
    return LABOR_LAW_TOPICS.filter((t) =>
      [t.sectionRefBn, t.titleBn, t.titleEn, t.summaryBn, ...t.detailsBn, t.practicalExampleBn]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [searchQuery]);

  const filteredBuyingRoles = useMemo(() => {
    const q = roleSearch.trim().toLowerCase();
    return BUYING_HOUSE_ROLES.filter((role) => {
      if (roleCategory !== 'all' && role.category !== roleCategory) return false;
      if (!q) return true;
      return [
        role.titleBn,
        role.titleEn,
        role.tierBn,
        role.skillsToLearnBn,
        role.promotionPathBn,
        ...role.coreWorkBn,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [roleCategory, roleSearch]);

  return (
    <div className="space-y-5">
      {/* Header Banner & 4-Pillar Navigation */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <div
              className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shrink-0 shadow-sm"
              style={{ backgroundColor: 'var(--theme-accent)' }}
            >
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                {lang === 'bn'
                  ? 'আইন, ব্যবসা, বায়ার ও অডিট গাইডলাইন · ৫টি পূর্ণাঙ্গ মডিউল'
                  : 'Labor Law, Buying House, Buyer Acquisition & 12 Audit Agencies'}
              </p>
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-0.5">
                {lang === 'bn'
                  ? 'শ্রম আইন, বায়িং হাউজ, অর্ডার, বায়ার ধরা, RSC/অডিট সংস্থা ও ট্যাক্স নিবন্ধন'
                  : 'BD Labor Law, Buying House, Order Flow, Buyer Acquisition & Audit/Tax Registration'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-3xl leading-relaxed">
                {lang === 'bn'
                  ? 'শ্রমিক ও HR-এর অধিকার-ছুটি-ওভারটাইম আইন, বায়িং হাউজের কার্যক্রম, Inquiry–L/C–শিপমেন্টের ১০ ধাপ, নতুন গার্মেন্টসে বায়ার পাওয়ার উপায় এবং ১২টি অডিট সংস্থা (RSC, BSCI, Sedex, WRAP) ও ট্যাক্স/বন্ড নিবন্ধনের সম্পূর্ণ গাইড।'
                  : 'Worker rights under BLA, Buying House workflow, 10-step PO/L/C lifecycle, winning buyers for new factories, plus 12 audit bodies (RSC, BSCI, Sedex, WRAP) & tax/bond registration.'}
              </p>
            </div>
          </div>
        </div>

        {/* 5 Equal-Height Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {sectionTabs.map((tab) => {
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSection(tab.id)}
                className={`android-press p-3.5 rounded-xl border text-left transition flex flex-col justify-between gap-2 cursor-pointer ${
                  active
                    ? 'bg-slate-900 dark:bg-indigo-600 text-white border-slate-900 dark:border-indigo-500 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-mono font-bold ${
                      active ? 'text-amber-300' : 'text-indigo-600 dark:text-indigo-400'
                    }`}
                  >
                    {tab.noBn}
                  </span>
                  <span className={active ? 'text-white' : 'text-slate-500 dark:text-slate-400'}>
                    {tab.icon}
                  </span>
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-extrabold leading-snug">
                    {lang === 'bn' ? tab.bn : tab.en}
                  </div>
                  <div
                    className={`text-[11px] mt-0.5 truncate ${
                      active ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {tab.subBn}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION 1: BANGLADESH LABOR LAW */}
      {activeSection === 'labor' && (
        <div className="space-y-5">
          {/* Interactive OT, Wage Breakdown, Earned Leave & Service Benefit Calculator */}
          <section className="bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/60 rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm sm:text-base font-extrabold text-emerald-950 dark:text-emerald-200">
                    {lang === 'bn'
                      ? 'শ্রম আইন অনুযায়ী সম্পূর্ণ বেতন, ওভারটাইম (OT), ছুটি ও সার্ভিস বেনিফিট ক্যালকুলেটর'
                      : 'Complete BLA Wage, Overtime (2x Basic), Leave & Service Benefit Calculator'}
                  </h2>
                  <p className="text-xs text-emerald-900/80 dark:text-emerald-300/85 mt-0.5">
                    শুধু আপনার মাসিক মোট বেতন (Gross) অথবা মূল বেতন (Basic) লিখুন — নিচে অংকসহ প্রতিটি হিসাব পরিষ্কার দেখাবে
                  </p>
                </div>
              </div>

              {/* Gross vs Basic Input Mode Switch */}
              <div className="inline-flex rounded-xl bg-white dark:bg-slate-900 p-1 border border-emerald-200 dark:border-slate-700 self-start lg:self-center shrink-0">
                <button
                  type="button"
                  onClick={() => setSalaryInputMode('gross')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    salaryInputMode === 'gross'
                      ? 'bg-emerald-600 text-white shadow-2xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                  }`}
                >
                  মোট বেতন (Gross) দিয়ে হিসাব
                </button>
                <button
                  type="button"
                  onClick={() => setSalaryInputMode('basic')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    salaryInputMode === 'basic'
                      ? 'bg-emerald-600 text-white shadow-2xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                  }`}
                >
                  সরাসরি Basic দিয়ে হিসাব
                </button>
              </div>
            </div>

            {/* 1-Click RMG Grade Presets */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-emerald-900 dark:text-emerald-300">
                ১-ক্লিকে বাংলাদেশের গার্মেন্টস গ্রেড অনুযায়ী উদাহরণ দেখুন:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'গ্রেড ৪ · হেল্পার (১২,৫০০৳)', gross: '12500', basic: '6700' },
                  { label: 'গ্রেড ৩ · জুনিয়র অপারেটর (১৩,৫৫০৳)', gross: '13550', basic: '7400' },
                  { label: 'গ্রেড ২ · অপারেটর (১৪,১৫০৳)', gross: '14150', basic: '7800' },
                  { label: 'গ্রেড ১ · সিনিয়র অপারেটর (১৪,৭৫০৳)', gross: '14750', basic: '8200' },
                  { label: 'সুপারভাইজার / স্টাফ (২৫,০০০৳)', gross: '25000', basic: '15033' },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setGrossSalary(preset.gross);
                      setManualBasicSalary(preset.basic);
                      triggerBlaCalculate(true);
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-emerald-200 dark:border-slate-700 hover:border-emerald-500 text-[11px] font-bold text-slate-800 dark:text-slate-200 transition cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Clean 5-Field Inputs Form with OK / Calculate Action */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerBlaCalculate(true);
              }}
              className="space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {salaryInputMode === 'gross' ? (
                  <div className="bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-800 rounded-xl p-3 space-y-1">
                    <label className="text-xs font-bold text-slate-800 dark:text-slate-100 block">
                      ১. মোট বেতন / Gross (টাকা)
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={grossSalary}
                      onChange={(e) => setGrossSalary(sanitizeNumericInput(e.target.value))}
                      placeholder="১২৫০০ বা 12500"
                      className="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-mono font-bold text-slate-900 dark:text-white"
                    />
                    <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold">
                      স্বয়ংক্রিয় Basic: {toBnNum(Math.round(computedBasicSalary).toLocaleString())}৳
                    </div>
                  </div>
                ) : (
                  <div className="bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-800 rounded-xl p-3 space-y-1">
                    <label className="text-xs font-bold text-slate-800 dark:text-slate-100 block">
                      ১. মূল বেতন / Basic (টাকা)
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={manualBasicSalary}
                      onChange={(e) => setManualBasicSalary(sanitizeNumericInput(e.target.value))}
                      placeholder="৬৭০০ বা 6700"
                      className="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-mono font-bold text-slate-900 dark:text-white"
                    />
                    <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold">
                      আনুমানিক Gross: {toBnNum(Math.round(computedGrossSalary).toLocaleString())}৳
                    </div>
                  </div>
                )}

                <div className="bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-slate-800 rounded-xl p-3 space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-200 block">
                    ২. মাসিক ওভারটাইম (ঘণ্টা)
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={otHours}
                    onChange={(e) => setOtHours(sanitizeNumericInput(e.target.value))}
                    placeholder="৫২ বা 52"
                    className="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    দৈনিক ২ ঘণ্টা × ২৬ দিন = ৫২ ঘণ্টা
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-slate-800 rounded-xl p-3 space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-200 block">
                    ৩. হাজিরা বোনাস (টাকা)
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={attendanceBonus}
                    onChange={(e) => setAttendanceBonus(sanitizeNumericInput(e.target.value))}
                    placeholder="৭৫০ বা 750"
                    className="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    না থাকলে ০ বসান
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-slate-800 rounded-xl p-3 space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-200 block">
                    ৪. বছরে কাজের দিন (EL ছুটি)
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={presentDays}
                    onChange={(e) => setPresentDays(sanitizeNumericInput(e.target.value))}
                    placeholder="২৮৮ বা 288"
                    className="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    প্রতি ১৮ দিনে ১ দিন অর্জিত ছুটি
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-slate-800 rounded-xl p-3 space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-200 block">
                    ৫. চাকরির মেয়াদ (বছর)
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={serviceYears}
                    onChange={(e) => setServiceYears(sanitizeNumericInput(e.target.value))}
                    placeholder="৬ বা 6"
                    className="w-full min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    ৫+ বছরে সার্ভিস বেনিফিট
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="text-[11px] font-semibold text-emerald-900 dark:text-emerald-300">
                  ইংরেজি বা বাংলা (১২৫০০ / 12500) যেকোনো সংখ্যা লিখে <strong>ওকে</strong> বাটনে চাপ দিন:
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSalaryInputMode('gross');
                      setGrossSalary('12500');
                      setManualBasicSalary('6700');
                      setOtHours('52');
                      setAttendanceBonus('750');
                      setPresentDays('288');
                      setServiceYears('6');
                      triggerBlaCalculate(false);
                    }}
                    className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>রিসেট</span>
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-xs sm:text-sm font-extrabold shadow-sm transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>ওকে · ফলাফল বের করুন (OK)</span>
                  </button>
                </div>
              </div>
            </form>

            {/* 4 Key Output Summary Cards */}
            <div
              ref={blaResultRef}
              className={`rounded-2xl transition-all duration-300 space-y-2 ${
                blaConfirmed
                  ? 'ring-2 ring-emerald-500 bg-emerald-100/60 dark:bg-emerald-900/30 p-2'
                  : ''
              }`}
            >
              {blaConfirmed && (
                <div className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5 px-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>হিসাব সফলভাবে বের হয়েছে (ফলাফল নিচে দেখুন)</span>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="bg-white dark:bg-slate-900 rounded-xl p-3.5 border border-emerald-200/80 dark:border-slate-800 space-y-0.5">
                <div className="text-slate-500 dark:text-slate-400 font-semibold">
                  ১ ঘণ্টার ওভারটাইম রেট (২x)
                </div>
                <div className="text-base sm:text-lg font-extrabold font-mono text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {toBnNum(otHourlyRate.toFixed(2))} টাকা / ঘণ্টা
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  সাধারণ রেট {toBnNum(regularHourlyBasicRate.toFixed(2))}৳ × ২
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-xl p-3.5 border border-emerald-200/80 dark:border-slate-800 space-y-0.5">
                <div className="text-slate-500 dark:text-slate-400 font-semibold">
                  মোট ওভারটাইম ও মাসিক আয়
                </div>
                <div className="text-base sm:text-lg font-extrabold font-mono text-indigo-700 dark:text-indigo-400 tabular-nums">
                  OT: {toBnNum(Math.round(totalOtPay).toLocaleString())} টাকা
                </div>
                <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                  মোট হাতে: {toBnNum(Math.round(totalMonthlyTakeHome).toLocaleString())} টাকা
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-xl p-3.5 border border-emerald-200/80 dark:border-slate-800 space-y-0.5">
                <div className="text-slate-500 dark:text-slate-400 font-semibold">
                  জমা হওয়া অর্জিত ছুটি (EL)
                </div>
                <div className="text-base sm:text-lg font-extrabold font-mono text-amber-700 dark:text-amber-400 tabular-nums">
                  {toBnNum(earnedLeaveDays.toFixed(1))} দিন
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300">
                  পূর্ণ নগদ মূল্য: ~{toBnNum(Math.round(earnedLeaveCashValue).toLocaleString())}৳ (৫০%: ~{toBnNum(Math.round(earnedLeaveCashValue * 0.5).toLocaleString())}৳)
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-xl p-3.5 border border-emerald-200/80 dark:border-slate-800 space-y-0.5">
                <div className="text-slate-500 dark:text-slate-400 font-semibold">
                  রিজাইন / সার্ভিস বেনিফিট ({toBnNum(serviceBenefitInfo.years)} বছর)
                </div>
                <div className="text-base sm:text-lg font-extrabold font-mono text-rose-700 dark:text-rose-400 tabular-nums">
                  {toBnNum(Math.round(serviceBenefitInfo.amount).toLocaleString())} টাকা
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {serviceBenefitInfo.totalDays > 0
                    ? `${toBnNum(serviceBenefitInfo.years)} × ${toBnNum(serviceBenefitInfo.daysPerYear)} = ${toBnNum(serviceBenefitInfo.totalDays)} দিনের Basic`
                    : '৫ বছরের কম হওয়ায় প্রযোজ্য নয়'}
                </div>
              </div>
              </div>
            </div>

            {/* Crystal-Clear Step-by-Step Math Explanation Panel */}
            <div className="bg-white dark:bg-slate-900 border border-emerald-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
              <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>ক্যালকুলেশনটি কীভাবে হলো? — ধাপে ধাপে সহজ অংক (আপনার সংখ্যা অনুযায়ী)</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-xs leading-relaxed">
                <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3 space-y-1.5 border border-slate-200/80 dark:border-slate-700">
                  <div className="font-extrabold text-indigo-700 dark:text-indigo-300">
                    ১) মোট বেতন থেকে মূল বেতন (Basic) ভাগ করার নিয়ম:
                  </div>
                  <p className="text-slate-700 dark:text-slate-200">
                    বাংলাদেশ গার্মেন্টস মজুরি বোর্ড অনুযায়ী:{' '}
                    <strong>মোট বেতন = মূল বেতন (Basic) + বাড়ি ভাড়া (৫০%) + চিকিৎসা ৭৫০৳ + যাতায়াত ৪৫০৳ + খাদ্য ১,২৫০৳</strong>।
                  </p>
                  <div className="font-mono text-[11px] sm:text-xs bg-white dark:bg-slate-900 rounded-lg p-2 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100">
                    Basic ({toBnNum(Math.round(computedBasicSalary).toLocaleString())}৳) + বাড়ি ভাড়া ({toBnNum(Math.round(houseRentAmount).toLocaleString())}৳) + স্থির ভাতা (২,৪৫০৳) ={' '}
                    <strong>{toBnNum(Math.round(computedGrossSalary).toLocaleString())}৳</strong>
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3 space-y-1.5 border border-slate-200/80 dark:border-slate-700">
                  <div className="font-extrabold text-emerald-700 dark:text-emerald-300">
                    ২) ওভারটাইমে কেন ১০৪ দিয়ে ভাগ করা হয়? (ধারা ১০৮)
                  </div>
                  <p className="text-slate-700 dark:text-slate-200">
                    মাসে সাধারণ কর্মদিবস <strong>২৬ দিন × ৮ ঘণ্টা = ২০৮ ঘণ্টা</strong>। তাই ১ ঘণ্টার বেসিক ={' '}
                    <code className="px-1 rounded bg-slate-200 dark:bg-slate-700 font-mono">Basic ÷ ২০৮</code>। ওভারটাইমে দ্বিগুণ (২x) রেট দিতে হয় বলে{' '}
                    <code className="px-1 rounded bg-slate-200 dark:bg-slate-700 font-mono">(Basic ÷ ২০৮) × ২ = Basic ÷ ১০৪</code>!
                  </p>
                  <div className="font-mono text-[11px] sm:text-xs bg-white dark:bg-slate-900 rounded-lg p-2 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100">
                    {toBnNum(Math.round(computedBasicSalary).toLocaleString())} ÷ ১০৪ = <strong>{toBnNum(otHourlyRate.toFixed(2))}৳/ঘণ্টা</strong> ×{' '}
                    {toBnNum(otHours || '0')} ঘণ্টা = <strong>{toBnNum(Math.round(totalOtPay).toLocaleString())}৳</strong>
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3 space-y-1 border border-slate-200/80 dark:border-slate-700">
                  <div className="font-extrabold text-amber-700 dark:text-amber-300">
                    ৩) অর্জিত ছুটি (Earned Leave — ধারা ১১৭):
                  </div>
                  <div className="font-mono text-[11px] sm:text-xs text-slate-800 dark:text-slate-100">
                    বাস্তব কাজের দিন ({toBnNum(presentDays || '0')}) ÷ ১৮ = <strong>{toBnNum(earnedLeaveDays.toFixed(1))} দিন</strong>। (১ দিনের মোট মজুরি ~{toBnNum(Math.round(computedGrossSalary / 30).toLocaleString())}৳)
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3 space-y-1 border border-slate-200/80 dark:border-slate-700">
                  <div className="font-extrabold text-rose-700 dark:text-rose-300">
                    ৪) সার্ভিস বেনিফিট ও ছুটিতে কাজের সূত্র (ধারা ২৭ ও ১১৮):
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-700 dark:text-slate-200">
                    {serviceBenefitInfo.ruleLabel}। আর <strong>উৎসব ছুটিতে (ঈদ/সরকারি ছুটি)</strong> কাজ করলে পাবেন <strong>২ দিনের দ্বিগুণ মজুরি + ১ দিন বিকল্প ছুটি</strong>!
                  </div>
                </div>
              </div>
            </div>

            {/* Official Bangladesh RMG Minimum Wage Gazette Grades Table */}
            <div className="bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800/80 rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    বাংলাদেশ সরকারি গার্মেন্টস ন্যূনতম মজুরি গেজেট (গ্রেড ১–৪, শিক্ষানবিশ ও ৫% ইনক্রিমেন্ট)
                  </h4>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                    সূত্র: মূল বেতন (Basic) + ৫০% বাড়িভাড়া + ৭৫০৳ চিকিৎসা + ৪৫০৳ যাতায়াত + ১,২৫০৳ খাদ্য = মোট Gross। যেকোনো গ্রেডে ক্লিক করে উপরের ক্যালকুলেটরে বসান।
                  </p>
                </div>
                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold text-emerald-800 dark:text-emerald-300 shrink-0">
                  প্রতি বছর +৫% মূল বেতন বৃদ্ধি
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs min-w-[680px]">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-b border-slate-200 dark:border-slate-700">
                      <th className="py-2.5 px-3 font-extrabold rounded-tl-lg">গ্রেড ও পদবি</th>
                      <th className="py-2.5 px-3 font-extrabold">মূল (Basic)</th>
                      <th className="py-2.5 px-3 font-extrabold">বাড়িভাড়া (৫০%)</th>
                      <th className="py-2.5 px-3 font-extrabold">চিকিৎসা+যাতায়াত+খাদ্য</th>
                      <th className="py-2.5 px-3 font-extrabold">মোট (Gross)</th>
                      <th className="py-2.5 px-3 font-extrabold">১ ঘণ্টা OT</th>
                      <th className="py-2.5 px-3 font-extrabold text-right rounded-tr-lg">ক্যালকুলেটর</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {[
                      {
                        grade: 'গ্রেড ১',
                        role: 'সিনিয়র মেশিন অপারেটর / সিনিয়র কাটার / সিনিয়র কোয়ালিটি',
                        basic: 8200,
                        houseRent: 4100,
                        gross: 14750,
                        otRate: '78.85',
                      },
                      {
                        grade: 'গ্রেড ২',
                        role: 'মেশিন অপারেটর / কাটার / আয়রন ম্যান / কোয়ালিটি ইনস্পেক্টর',
                        basic: 7800,
                        houseRent: 3900,
                        gross: 14150,
                        otRate: '75.00',
                      },
                      {
                        grade: 'গ্রেড ৩',
                        role: 'জুনিয়র মেশিন অপারেটর / ফোল্ডার / পলি-প্যাকার',
                        basic: 7400,
                        houseRent: 3700,
                        gross: 13550,
                        otRate: '71.15',
                      },
                      {
                        grade: 'গ্রেড ৪',
                        role: 'সাধারণ কর্মী / হেল্পার / ক্লিনার / লোডার',
                        basic: 6700,
                        houseRent: 3350,
                        gross: 12500,
                        otRate: '64.42',
                      },
                    ].map((row) => {
                      const isSelected = grossSalary === String(row.gross);
                      return (
                        <tr
                          key={row.grade}
                          className={`transition ${
                            isSelected
                              ? 'bg-emerald-50/80 dark:bg-emerald-950/30'
                              : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                          }`}
                        >
                          <td className="py-2.5 px-3">
                            <div className="font-extrabold text-slate-900 dark:text-white">{row.grade}</div>
                            <div className="text-[11px] text-slate-600 dark:text-slate-400">{row.role}</div>
                          </td>
                          <td className="py-2.5 px-3 font-mono font-bold text-slate-800 dark:text-slate-100">
                            {toBnNum(row.basic.toLocaleString())}৳
                          </td>
                          <td className="py-2.5 px-3 font-mono text-slate-700 dark:text-slate-300">
                            {toBnNum(row.houseRent.toLocaleString())}৳
                          </td>
                          <td className="py-2.5 px-3 font-mono text-slate-700 dark:text-slate-300">
                            ২,৪৫০৳
                          </td>
                          <td className="py-2.5 px-3 font-mono font-extrabold text-emerald-700 dark:text-emerald-300">
                            {toBnNum(row.gross.toLocaleString())}৳
                          </td>
                          <td className="py-2.5 px-3 font-mono font-bold text-indigo-700 dark:text-indigo-300">
                            {toBnNum(row.otRate)}৳
                          </td>
                          <td className="py-2.5 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                setGrossSalary(String(row.gross));
                                setManualBasicSalary(String(row.basic));
                                triggerBlaCalculate(true);
                              }}
                              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                                isSelected
                                  ? 'bg-emerald-600 text-white shadow-2xs'
                                  : 'bg-slate-100 dark:bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
                              }`}
                            >
                              {isSelected ? 'হিসাবে যুক্ত' : 'হিসাবে বসান'}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px] sm:text-xs">
                <div className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-slate-700 dark:text-slate-200">
                  <strong className="text-slate-900 dark:text-white">শিক্ষানবিশ (Apprentice — ৩ মাস):</strong> সর্বসাকুল্যে <strong>৯,৮৭৫৳</strong>। ৩ মাস সফলভাবে সম্পন্ন হলে স্থায়ী হয়ে গ্রেড-৪ (বা দক্ষতা অনুযায়ী উচ্চতর গ্রেড) অনুযায়ী পূর্ণ বেতন ও সকল ভাতা পাবেন।
                </div>
                <div className="bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 rounded-xl p-3 text-amber-950 dark:text-amber-100">
                  <strong>বার্ষিক ৫% ইনক্রিমেন্ট + উৎসব বোনাস:</strong> প্রতি ১ বছর চাকরি পূর্ণ হলে <strong>মূল বেতনের (Basic) ওপর ন্যূনতম ৫%</strong> বার্ষিক ইনক্রিমেন্ট এবং বছরে <strong>২টি ঈদে মূল বেতনের সমান (১০০%)</strong> উৎসব বোনাস প্রাপ্য।
                </div>
              </div>
            </div>
          </section>

          {/* Search Bar inside Labor Law */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'bn'
                  ? 'শ্রম আইনের ধারা বা বিষয় খুঁজুন: ওভারটাইম, মাতৃত্বকালীন, ছুটি, বয়স, রিজাইন, গ্র্যাচুইটি, বেতন...'
                  : 'Search Bangladesh Labor Law: overtime, maternity, leave, age, gratuity, wages...'
              }
              className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* 10 Comprehensive Labor Law Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredLaborTopics.map((topic) => (
              <article
                key={topic.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-[11px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {topic.noBn} · {topic.sectionRefBn}
                    </div>
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                      {topic.titleBn}
                    </h3>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    {topic.keyNumbersBn}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {renderInlineRich(topic.summaryBn)}
                </p>

                <ul className="space-y-1.5 pt-1">
                  {topic.detailsBn.map((detail, idx) => (
                    <li
                      key={idx}
                      className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 flex items-start gap-2 leading-relaxed"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                      <span>{renderInlineRich(detail)}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong className="text-slate-900 dark:text-white">উদাহরণ: </strong>
                  {renderInlineRich(topic.practicalExampleBn)}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 2: BUYING HOUSE FUNCTIONS & STRUCTURE */}
      {activeSection === 'buying_house' && (
        <div className="space-y-5">
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                <Building2 className="w-4 h-4" />
                <span>বায়িং হাউজ পরিচিতি ও ব্যবসার মডেল</span>
              </div>
              <h2 className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white">
                {BUYING_HOUSE_OVERVIEW.titleBn}
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed max-w-4xl">
                {renderInlineRich(BUYING_HOUSE_OVERVIEW.summaryBn)}
              </p>
            </div>

            {/* 6 Core Functions */}
            <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                বায়িং হাউজের ৬টি প্রধান কাজ
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {BUYING_HOUSE_OVERVIEW.coreRolesBn.map((roleText, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-50/80 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700 rounded-xl p-3.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                    <span>{renderInlineRich(roleText)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Key Departments inside a Buying House */}
            <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                বায়িং হাউজের ভেতর যেসব ডিপার্টমেন্ট থাকে
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {BUYING_HOUSE_OVERVIEW.departments.map((dept, i) => (
                  <div
                    key={i}
                    className="bg-indigo-50/60 dark:bg-indigo-950/25 border border-indigo-200/80 dark:border-indigo-900/50 rounded-xl p-4 space-y-1.5"
                  >
                    <div className="text-xs sm:text-sm font-extrabold text-indigo-950 dark:text-indigo-200">
                      {dept.nameBn}
                    </div>
                    <div className="text-[11px] font-mono text-indigo-700 dark:text-indigo-400">
                      {dept.nameEn}
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {dept.dutyBn}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Commission & Business Models */}
            <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                বায়িং হাউজ কীভাবে কাজ ও আয় করে (কমিশন বনাম সরাসরি ব্র্যান্ড)
              </h3>
              <div className="space-y-2.5">
                {BUYING_HOUSE_OVERVIEW.commissionModelsBn.map((m, idx) => (
                  <div
                    key={idx}
                    className="bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/60 rounded-xl p-3.5 space-y-1"
                  >
                    <div className="text-xs sm:text-sm font-extrabold text-amber-950 dark:text-amber-200">
                      {m.modelBn}
                    </div>
                    <p className="text-xs sm:text-sm text-amber-950/90 dark:text-amber-100/90 leading-relaxed">
                      {renderInlineRich(m.detailBn)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 rounded-xl p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed">
                <strong>আইনি নিবন্ধন ও লাইসেন্স: </strong>
                {renderInlineRich(BUYING_HOUSE_OVERVIEW.licenseRequirementBn)}
              </div>
            </div>
          </section>

          {/* PART B: 16 BUYING HOUSE DESIGNATIONS & HIERARCHY */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  <Users className="w-4 h-4" />
                  <span>বায়িং হাউজ অর্গানোগ্রাম ও ক্যারিয়ার ল্যাডার · মোট ১৬টি মূল পদ</span>
                </div>
                <h2 className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white">
                  বায়িং হাউজে কয়টি ও কী কী পদ থাকে? (কার কী কাজ, যোগ্যতা ও প্রমোশন পথ)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-4xl">
                  একটি পূর্ণাঙ্গ আন্তর্জাতিক বায়িং হাউজ বা ব্র্যান্ড লিয়াজোঁ অফিসে সাধারণত{' '}
                  <strong className="font-bold text-slate-900 dark:text-white">৫টি বিভাগে ১৬টি স্বীকৃত পদ</strong>{' '}
                  থাকে—সর্বোচ্চ কান্ট্রি ম্যানেজার থেকে শুরু করে ফ্যাশন ডিজাইনার, টেকনোলজিস্ট, মার্চেন্ডাইজার, GPQ এবং কমার্শিয়াল-কমপ্লায়েন্স পর্যন্ত:
                </p>
              </div>
              <div className="shrink-0 px-3 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-900 text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300 text-center">
                মোট ১৬টি পদ · ৫ বিভাগ
              </div>
            </div>

            {/* Category Filters + Search */}
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {BUYING_HOUSE_ROLE_CATEGORIES.map((cat) => {
                  const active = roleCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setRoleCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer flex items-center gap-1.5 ${
                        active
                          ? 'bg-slate-900 dark:bg-indigo-600 text-white border-slate-900 dark:border-indigo-500'
                          : 'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                      }`}
                    >
                      <span>{cat.bn}</span>
                      <span
                        className={`font-mono text-[11px] ${
                          active ? 'text-amber-300' : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        ({cat.countBn})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={roleSearch}
                  onChange={(e) => setRoleSearch(e.target.value)}
                  placeholder="বায়িং হাউজের পদ খুঁজুন: কান্ট্রি ম্যানেজার, ডিজাইনার, GPQ, মার্চেন্ডাইজার, L/C, CLO 3D..."
                  className="w-full min-h-[42px] pl-10 pr-10 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                {roleSearch && (
                  <button
                    type="button"
                    onClick={() => setRoleSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* 16 Role Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
              {filteredBuyingRoles.map((role) => (
                <article
                  key={role.noBn}
                  className="bg-slate-50/75 dark:bg-slate-800/45 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="text-[11px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        পদ {role.noBn} · {role.tierBn}
                      </div>
                      <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                        {role.titleBn}
                      </h3>
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {role.titleEn}
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                    <div>
                      <strong>রিপোর্টিং: </strong>
                      {role.reportsToBn}
                    </div>
                    <div>
                      <strong>যোগ্যতা: </strong>
                      {role.qualificationBn}
                    </div>
                  </div>

                  <ul className="space-y-1.5 pt-1">
                    {role.coreWorkBn.map((work, i) => (
                      <li
                        key={i}
                        className="text-xs text-slate-700 dark:text-slate-200 flex items-start gap-2 leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{renderInlineRich(work)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong>কী কী শিখতে হবে: </strong>
                    {renderInlineRich(role.skillsToLearnBn)}
                  </div>

                  <div className="bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-900/50 rounded-xl p-2.5 text-xs text-amber-950 dark:text-amber-200 leading-relaxed">
                    <strong>প্রমোশন পথ: </strong>
                    {renderInlineRich(role.promotionPathBn)}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* PART C: COUNTRY MANAGER DEEP-DIVE SPOTLIGHT */}
          <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-800/70 rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/20 border border-amber-400/40 text-amber-300 flex items-center justify-center shrink-0">
                <Crown className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-mono font-bold text-amber-300">
                  শীর্ষ নির্বাহী পরিচিতি · বায়িং হাউজের #১ প্রধান পদ
                </div>
                <h2 className="text-base sm:text-xl font-extrabold text-white">
                  {COUNTRY_MANAGER_SPOTLIGHT.titleBn}
                </h2>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-4xl">
                  {COUNTRY_MANAGER_SPOTLIGHT.subtitleBn}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {COUNTRY_MANAGER_SPOTLIGHT.powersAndDutiesBn.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white/8 border border-white/15 rounded-xl p-3.5 space-y-1"
                >
                  <div className="text-xs sm:text-sm font-extrabold text-amber-300">
                    {item.titleBn}
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {item.detailBn}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 pt-1">
              <div className="bg-white/10 border border-white/15 rounded-xl p-3.5 space-y-2">
                <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Award className="w-4 h-4" />
                  <span>কান্ট্রি ম্যানেজারকে যেসব KPI-তে মূল্যায়ন করা হয়:</span>
                </div>
                <ul className="space-y-1 text-xs text-slate-100">
                  {COUNTRY_MANAGER_SPOTLIGHT.kpisBn.map((kpi, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{kpi}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-500/15 border border-amber-400/30 rounded-xl p-3.5 space-y-1.5 flex flex-col justify-center">
                <div className="text-xs font-bold text-amber-300">
                  কান্ট্রি ম্যানেজার হওয়ার সম্পূর্ণ ক্যারিয়ার রোডম্যাপ:
                </div>
                <p className="text-xs sm:text-sm text-amber-50 leading-relaxed">
                  {COUNTRY_MANAGER_SPOTLIGHT.roadmapToReachBn.replace(/\*\*/g, '')}
                </p>
              </div>
            </div>
          </section>

          {/* PART D: FASHION & PRODUCT DESIGNER IN BUYING HOUSE SPOTLIGHT */}
          <section className="bg-white dark:bg-slate-900 border border-pink-200 dark:border-pink-900/60 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xs">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl bg-pink-100 dark:bg-pink-950/70 text-pink-700 dark:text-pink-300 flex items-center justify-center shrink-0">
                <Palette className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-mono font-bold text-pink-600 dark:text-pink-400">
                  বায়িং হাউজ ডিজাইন ও R&D ডিপার্টমেন্ট · ৭ ধাপের কাজ
                </div>
                <h2 className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white">
                  {BUYING_HOUSE_DESIGNER_SPOTLIGHT.titleBn}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
                  {BUYING_HOUSE_DESIGNER_SPOTLIGHT.subtitleBn}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {BUYING_HOUSE_DESIGNER_SPOTLIGHT.sevenWorkflowsBn.map((wf, idx) => (
                <div
                  key={idx}
                  className="bg-pink-50/45 dark:bg-pink-950/20 border border-pink-200/80 dark:border-pink-900/50 rounded-xl p-3.5 space-y-1"
                >
                  <div className="text-xs sm:text-sm font-extrabold text-pink-950 dark:text-pink-200">
                    {wf.stepBn}
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
                    {renderInlineRich(wf.detailBn)}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-2">
              <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                বায়িং হাউজের ডিজাইনার হতে গেলে যে সফটওয়্যার ও দক্ষতা অবশ্যই শিখতে হবে:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {BUYING_HOUSE_DESIGNER_SPOTLIGHT.mustLearnToolsBn.map((tool, i) => (
                  <div
                    key={i}
                    className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-pink-600 dark:text-pink-400 shrink-0" />
                    <span>{tool}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* SECTION 3: 10-STEP GARMENTS ORDER PROCESS */}
      {activeSection === 'order_process' && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400">
              <ClipboardList className="w-4 h-4" />
              <span>অর্ডার লাইফসাইকেল · শুরু থেকে ডলার আসা পর্যন্ত</span>
            </div>
            <h2 className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white">
              গার্মেন্টসে কীভাবে অর্ডার নেওয়া হয় — ধাপে ধাপে ১০টি পর্যায়
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
              বায়ারের টেক প্যাক পাওয়ার পর থেকে দাম ঠিক করা, স্যাম্পল পাস, Master L/C ও BTB L/C খোলা, PP মিটিং এবং শিপমেন্ট পর্যন্ত প্রতিটি বাস্তব ধাপ।
            </p>
          </div>

          <div className="space-y-4">
            {ORDER_PROCESS_STEPS.map((step) => (
              <article
                key={step.stepNo}
                className="bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white font-mono text-sm font-extrabold tabular-nums flex items-center justify-center shrink-0">
                      {step.stepNo}
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                        {step.titleBn}
                      </h3>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {step.titleEn} · দায়িত্বে: <strong className="text-slate-700 dark:text-slate-200">{step.ownerBn}</strong>
                      </div>
                    </div>
                  </div>
                  <span className="self-start sm:self-center px-2.5 py-1 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 font-mono text-xs font-bold shrink-0">
                    {step.timelineBn}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {renderInlineRich(step.descriptionBn)}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 rounded-xl p-3 space-y-1.5">
                    <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                      করণীয় চেকলিস্ট:
                    </div>
                    {step.checklistBn.map((c, idx) => (
                      <div key={idx} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{renderInlineRich(c)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/50 rounded-xl p-3 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <div className="text-xs text-amber-950 dark:text-amber-100 leading-relaxed">
                      <strong>সতর্কতা: </strong>
                      {renderInlineRich(step.cautionBn)}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* 9 Essential Export Commercial Documents & Payment Pack */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  <FileCheck2 className="w-4 h-4" />
                  <span>এক্সপোর্ট-ইমপোর্ট কমার্শিয়াল ডকুমেন্টস ও L/C পেমেন্ট ফাইল</span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
                  অর্ডার নেওয়া থেকে শিপমেন্ট ও টাকা তোলার ৯টি অপরিহার্য কমার্শিয়াল কাগজপত্র
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-[11px] font-bold text-indigo-800 dark:text-indigo-300 shrink-0">
                Commercial & Banking Checklist
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                {
                  code: '০১ · PI',
                  title: 'Proforma Invoice (PI)',
                  desc: 'বায়ার ও ফ্যাক্টরির মধ্যে দাম, পরিমাণ, ডেলিভারি তারিখ ও পেমেন্ট টার্মস (L/C বা TT) লেখা প্রাথমিক চুক্তিপত্র। এটি দিয়েই ব্যাংক L/C খোলে।',
                },
                {
                  code: '০২ · Master L/C / Contract',
                  title: 'Master L/C বা Sales Contract',
                  desc: 'বায়ারের ব্যাংক থেকে ফ্যাক্টরির ব্যাংকে আসা গ্যারান্টি পেমেন্ট দলিল। এখানে শিপমেন্টের শেষ তারিখ, পোর্ট ও শর্ত লেখা থাকে।',
                },
                {
                  code: '০৩ · BTB L/C',
                  title: 'Back-to-Back (BTB) L/C',
                  desc: 'Master L/C-এর বিপরীতে ফ্যাক্টরি নিজের ক্যাশ টাকা ছাড়াই সুতা, কাপড় ও এক্সেসরিজ কেনার জন্য সাপ্লায়ারকে যে L/C দেয়।',
                },
                {
                  code: '০৪ · UD',
                  title: 'Utilization Declaration (UD)',
                  desc: 'শুল্কমুক্ত বন্ড সুবিধায় আনা কতটুকু কাঁচামাল কোন এক্সপোর্ট অর্ডারে ব্যবহার হবে—BGMEA বা BKMEA থেকে নেওয়া বাধ্যতামূলক অনুমোদনপত্র।',
                },
                {
                  code: '০৫ · EXP Form',
                  title: 'Export Permission (EXP)',
                  desc: 'বাংলাদেশ ব্যাংকের অনুমোদিত ফর্ম যা ফ্যাক্টরির ব্যাংক ইস্যু করে। EXP ছাড়া কাস্টমস দিয়ে কোনো রপ্তানি পণ্য জাহাজে তোলা যায় না।',
                },
                {
                  code: '০৬ · CI & PL',
                  title: 'Commercial Invoice ও Packing List',
                  desc: 'কার্টনে মোট কত পিস, কত কার্টন, নেট/গ্রস ওজন, কার্টনের মাপ (CBM) এবং মোট ডলার মূল্যের চূড়ান্ত শিপমেন্ট বিল।',
                },
                {
                  code: '০৭ · B/L বা AWB',
                  title: 'Bill of Lading (B/L) / Air Waybill',
                  desc: 'সমুদ্রপথে (FCL/LCL) জাহাজ কোম্পানি B/L এবং আকাশপথে (Air Shipment) এয়ারলাইন AWB দেয়—এটি পণ্যের মালিকানার প্রমাণপত্র।',
                },
                {
                  code: '০৮ · GSP / REX / CO',
                  title: 'Certificate of Origin (CO / REX)',
                  desc: 'পণ্যটি "Made in Bangladesh"—তার প্রমাণপত্র। ইউরোপে শুল্কমুক্ত সুবিধা পেতে Registered Exporter (REX) ও EPB-এর সনদ লাগে।',
                },
                {
                  code: '০৯ · IC / FCR',
                  title: 'Inspection Certificate ও FCR',
                  desc: 'বায়ারের QA ইনস্পেকশন পাস রিপোর্ট (IC) ও ফ্রেইট ফরওয়ার্ডার রিসিপ্ট (FCR)—এই সব কাগজ ব্যাংকে জমা দিলে রপ্তানির টাকা রিলিজ হয়।',
                },
              ].map((doc) => (
                <div
                  key={doc.code}
                  className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 space-y-1.5"
                >
                  <span className="inline-block text-[10px] font-extrabold px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200">
                    {doc.code}
                  </span>
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                    {doc.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {doc.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Key Buyer Lab Test & Metal Detection Standards */}
            <div className="bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900/60 rounded-xl p-4 space-y-2.5">
              <h4 className="text-xs sm:text-sm font-extrabold text-rose-900 dark:text-rose-200 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                বায়ার শিপমেন্টের আগে ৪টি বাধ্যতামূলক ল্যাব টেস্ট ও মেটাল সেফটি স্ট্যান্ডার্ড (SGS / Intertek / BV)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-[11px] sm:text-xs">
                <div className="bg-white dark:bg-slate-900 border border-rose-200/80 dark:border-rose-900/50 rounded-lg p-2.5 space-y-1">
                  <div className="font-extrabold text-slate-900 dark:text-white">১. Shrinkage ও Spirality</div>
                  <p className="text-slate-600 dark:text-slate-300">
                    নিট কাপড়ে ওয়াশের পর দৈর্ঘ্য/প্রস্থে সাধারণত <strong>±৩% থেকে ±৫%</strong> এবং স্পাইরালিটি/টুইস্টিং <strong>≤ ৩%–৫%</strong> এর মধ্যে থাকতে হবে।
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-rose-200/80 dark:border-rose-900/50 rounded-lg p-2.5 space-y-1">
                  <div className="font-extrabold text-slate-900 dark:text-white">২. Color Fastness (রং পাকা)</div>
                  <p className="text-slate-600 dark:text-slate-300">
                    ওয়াশ ও ঘষা (Crocking Dry/Wet) গ্রে-স্কেলে <strong>গ্রেড ৪.০</strong> (Wet ৪.০ বা মিনিমাম ৩.৫)। গাঢ় রঙে Dye Transfer হলে পুরো শিপমেন্ট বাতিল হয়।
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-rose-200/80 dark:border-rose-900/50 rounded-lg p-2.5 space-y-1">
                  <div className="font-extrabold text-slate-900 dark:text-white">৩. Button / Snap Pull Test</div>
                  <p className="text-slate-600 dark:text-slate-300">
                    বাচ্চাদের পোশাকে বাটন/স্ন্যাপ <strong>৯০ নিউটন (90N)</strong> বা ৭০N বলে ১০ সেকেন্ড টেনেও খোলা যাবে না—না হলে চোকিং (Choking) হ্যাজার্ড ফেল।
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-rose-200/80 dark:border-rose-900/50 rounded-lg p-2.5 space-y-1">
                  <div className="font-extrabold text-slate-900 dark:text-white">৪. Broken Needle & Metal Detector</div>
                  <p className="text-slate-600 dark:text-slate-300">
                    প্রতিটি প্যাকিংকৃত গার্মেন্টস <strong>১.০ মি.মি. থেকে ১.২ মি.মি. Ferrous</strong> মেটাল ডিটেক্টর মেশিনে ৯-পয়েন্ট ক্যালিব্রেশনসহ পাস করা বাধ্যতামূলক।
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 4: NEW FACTORY BUYER ACQUISITION ROADMAP */}
      {activeSection === 'new_factory' && (
        <section className="space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-2 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400">
              <Rocket className="w-4 h-4" />
              <span>নতুন গার্মেন্টস উদ্যোক্তা ও ফ্যাক্টরি গাইডলাইন</span>
            </div>
            <h2 className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white">
              নতুন গার্মেন্টস করলে কীভাবে বায়ার ধরবেন — সম্পূর্ণ বাস্তব গাইডলাইন
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-4xl leading-relaxed">
              নতুন কারখানা চালু করে প্রথম দিনেই বড় বায়ার আশা না করে সঠিক লাইসেন্স, কমপ্লায়েন্স প্রস্তুতি, সাব-কন্ট্রাক্ট থেকে বায়িং হাউজ নেটওয়ার্কিং ও ট্রেড শো-এর মাধ্যমে স্থায়ী এক্সপোর্ট বায়ার গড়ে তোলার ৪টি বাস্তব স্তম্ভ।
            </p>
          </div>

          <div className="space-y-4">
            {NEW_FACTORY_BUYER_PILLARS.map((pillar) => (
              <article
                key={pillar.noBn}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xs"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white font-mono text-sm font-extrabold flex items-center justify-center shrink-0">
                    {pillar.noBn}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm sm:text-lg font-extrabold text-slate-900 dark:text-white">
                      {pillar.titleBn}
                    </h3>
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {pillar.titleEn}
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {renderInlineRich(pillar.summaryBn)}
                </p>

                <div className="space-y-2.5">
                  {pillar.actionItemsBn.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 rounded-xl p-3.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed flex items-start gap-2.5"
                    >
                      <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{renderInlineRich(item)}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900/60 rounded-xl p-3.5 flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-rose-950 dark:text-rose-100 leading-relaxed">
                    <strong>গুরুত্বপূর্ণ সতর্কতা: </strong>
                    {renderInlineRich(pillar.warningBn)}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/60 rounded-2xl p-4 sm:p-5 flex items-start gap-3">
            <Briefcase className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-indigo-950 dark:text-indigo-100 leading-relaxed">
              <strong>মালিকদের জন্য সারসংক্ষেপ পরামর্শ: </strong>
              নতুন ফ্যাক্টরিতে প্রথম ৬ মাসে লাভের চেয়ে <strong>১০০% অন-টাইম ডেলিভারি, শূন্য কোয়ালিটি রিজেকশন এবং কর্মীদের নিয়মিত বেতন-নিরাপত্তা</strong> নিশ্চিত করুন—তাতে বাংলাদেশে সক্রিয় যেকোনো বায়িং হাউজই আপনাকে স্বতঃস্ফূর্তভাবে বড় অর্ডার দেবে।
            </div>
          </div>
        </section>
      )}

      {/* SECTION 5: 12 AUDIT AGENCIES (RSC, BSCI, SEDEX, WRAP) & TAX/BOND REGISTRATION */}
      {activeSection === 'audit_tax' && (
        <div className="space-y-5">
          {/* Part A: All 12 Audit & Certification Bodies */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xs">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                <ShieldCheck className="w-4 h-4" />
                <span>অডিটকারী সংস্থা পরিচিতি · মোট ১২টি প্রধান জাতীয় ও আন্তর্জাতিক সংস্থা</span>
              </div>
              <h2 className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white">
                গার্মেন্টস ফ্যাক্টরিতে কারা অডিট করে? (RSC, নিরাপন, BSCI, Sedex, WRAP ও সব সংস্থা)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-4xl leading-relaxed">
                একটি গার্মেন্টস ফ্যাক্টরিতে মূলত ৫টি বিষয়ে অডিট হয়—ভবন-অগ্নি নিরাপত্তা, শ্রম ও কর্মী কল্যাণ (Social), সিকিউরিটি, পরিবেশ-কেমিক্যাল এবং চূড়ান্ত পণ্যের কোয়ালিটি। নিচে বাংলাদেশে সক্রিয় সব{' '}
                <strong className="font-bold text-slate-900 dark:text-white">১২টি প্রধান অডিট সংস্থা</strong> ও কীভাবে নিবন্ধন করবেন তা দেওয়া হলো:
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
              {AUDIT_AGENCIES_LIST.map((agency) => (
                <article
                  key={agency.noBn}
                  className="bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        সংস্থা {agency.noBn} · {agency.categoryBn}
                      </div>
                      <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                        {agency.nameBn}
                      </h3>
                    </div>
                  </div>

                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    <strong>কোন বায়াররা চায়: </strong>
                    {agency.buyerRegionBn}
                  </div>

                  <div className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                    <strong>কী কী অডিট করে: </strong>
                    {renderInlineRich(agency.whatItAuditsBn)}
                  </div>

                  <div className="bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-emerald-900/50 rounded-xl p-3 text-xs text-emerald-950 dark:text-emerald-200 leading-relaxed">
                    <strong>কীভাবে নিবন্ধন ও অডিট হয়: </strong>
                    {renderInlineRich(agency.howToRegisterBn)}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Part B: Tax (TIN/BIN), VAT, Bond License & Compliance Registration Guide */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xs">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                <FileCheck2 className="w-4 h-4" />
                <span>সরকারি ট্যাক্স, ভ্যাট (BIN), বন্ড লাইসেন্স ও অডিট নিবন্ধন ধাপসমূহ</span>
              </div>
              <h2 className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white">
                গার্মেন্টসের ট্যাক্স (TIN/BIN), বন্ড লাইসেন্স ও অডিট কীভাবে নিবন্ধন করবেন?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-4xl">
                নতুন গার্মেন্টস বা বায়িং হাউজ চালু করতে সরকারি কর-ভ্যাট নিবন্ধন থেকে শুরু করে বন্ডেড ওয়্যারহাউজ ও অডিট পোর্টালে নিবন্ধনের ৬টি ধাপ:
              </p>
            </div>

            <div className="space-y-3">
              {TAX_AND_AUDIT_REGISTRATIONS.map((reg) => (
                <div
                  key={reg.noBn}
                  className="bg-slate-50/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-mono text-xs font-extrabold flex items-center justify-center shrink-0">
                        {reg.noBn}
                      </span>
                      <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                        {reg.titleBn}
                      </h3>
                    </div>
                    <span className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1 rounded-lg border border-indigo-200/70 dark:border-indigo-900">
                      {renderInlineRich(reg.authorityBn)}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    <strong>কেন প্রয়োজন: </strong>
                    {renderInlineRich(reg.purposeBn)}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                    <strong>নিবন্ধন পদ্ধতি: </strong>
                    {renderInlineRich(reg.processBn)}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
