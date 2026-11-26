import React, { useMemo, useRef, useState } from 'react';
import {
  Factory,
  Disc,
  Spool,
  Grid3x3,
  Droplets,
  Palette,
  ClipboardCheck,
  DraftingCompass,
  Scissors,
  Activity,
  Waves,
  Shirt,
  ShieldCheck,
  Stethoscope,
  HeartPulse,
  Search,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Users,
  Cpu,
  X,
  Briefcase,
  FlaskConical,
  Tags,
  BookOpen,
  ListChecks,
  Wrench,
  ShieldAlert,
  ChevronRight,
  Package,
  BarChart3,
  Laptop,
  Ship,
  UserCheck,
  Baby,
  Flame,
  Shield,
  Utensils,
} from 'lucide-react';
import { Language } from '../utils/translations';
import {
  FACTORY_SECTORS_DATA,
  FACTORY_SECTOR_GROUPS,
  FactorySectorItem,
  SectorGroupId,
} from '../data/factorySectorsData';

interface FactorySectorsViewProps {
  lang: Language;
  onOpenRoleInterview?: (roleId: string) => void;
}

const SECTOR_TO_ROLE_LINKS: Record<string, { roleId: string; labelBn: string; labelEn: string }[]> = {
  merchandising: [
    { roleId: 'merchandiser', labelBn: 'মার্চেন্ডাইজার ইন্টারভিউ ও বই', labelEn: 'Merchandiser Interview & Book' },
  ],
  spinning: [
    { roleId: 'spinning_engineer', labelBn: 'স্পিনিং ইঞ্জিনিয়ার ইন্টারভিউ ও বই', labelEn: 'Spinning Engineer Interview & Book' },
  ],
  yarn: [
    { roleId: 'spinning_engineer', labelBn: 'সুতা ও স্পিনিং ইন্টারভিউ গাইড', labelEn: 'Yarn & Spinning Interview Guide' },
  ],
  yarn_dyeing: [
    { roleId: 'dyeing_master', labelBn: 'ডাইং মাস্টার ইন্টারভিউ ও বই', labelEn: 'Dyeing Master Interview & Book' },
  ],
  knitting: [
    { roleId: 'knitting_master', labelBn: 'নিটিং মাস্টার ইন্টারভিউ ও বই', labelEn: 'Knitting Master Interview & Book' },
  ],
  dyeing: [
    { roleId: 'dyeing_master', labelBn: 'ডাইং মাস্টার ইন্টারভিউ ও বই', labelEn: 'Dyeing Master Interview & Book' },
    { roleId: 'etp_operator', labelBn: 'ইটিপি (ETP) অপারেটর ইন্টারভিউ', labelEn: 'ETP Operator Interview & Book' },
  ],
  fabric_lab: [
    { roleId: 'qa_gpq', labelBn: 'ফেব্রিক / QA-GPQ ইন্টারভিউ ও বই', labelEn: 'Fabric / GPQ Interview & Book' },
    { roleId: 'loader_unloader', labelBn: 'রোল লোডার / হ্যান্ডলার ইন্টারভিউ', labelEn: 'Roll Loader Interview & Book' },
  ],
  trims_store: [
    { roleId: 'store_manager', labelBn: 'স্টোর ম্যানেজার ইন্টারভিউ ও বই', labelEn: 'Store Manager Interview & Book' },
    { roleId: 'loader_unloader', labelBn: 'লোডার / আনলোডার ইন্টারভিউ ও বই', labelEn: 'Loader / Unloader Interview & Book' },
  ],
  cad_sample: [
    { roleId: 'sample_master', labelBn: 'স্যাম্পল ম্যান ইন্টারভিউ ও বই', labelEn: 'Sampleman Interview & Book' },
    { roleId: 'pattern_cad', labelBn: 'প্যাটার্ন ও CAD ইন্টারভিউ ও বই', labelEn: 'Pattern & CAD Interview & Book' },
  ],
  ie_planning: [
    { roleId: 'ie_planner', labelBn: 'IE অফিসার ইন্টারভিউ ও বই', labelEn: 'IE Officer Interview & Book' },
  ],
  cutting: [
    { roleId: 'cutting_master', labelBn: 'কাটিং মাস্টার ইন্টারভিউ ও বই', labelEn: 'Cutting Master Interview & Book' },
    { roleId: 'spreader_numbering', labelBn: 'স্প্রেডার ও নাম্বারিং ইন্টারভিউ', labelEn: 'Spreader & Numbering Interview' },
    { roleId: 'sweeper_staff', labelBn: 'সুইপার ও ঝুট সংগ্রহ ইন্টারভিউ', labelEn: 'Sweeper & Waste Collector Interview' },
  ],
  print_emb: [
    { roleId: 'print_wash_master', labelBn: 'প্রিন্ট ও ওয়াশ মাস্টার ইন্টারভিউ', labelEn: 'Print & Wash Master Interview' },
  ],
  sewing: [
    { roleId: 'sewing_operator', labelBn: 'সুইং অপারেটর ইন্টারভিউ ও বই', labelEn: 'Sewing Operator Interview & Book' },
    { roleId: 'line_supervisor', labelBn: 'সুপারভাইজার ইন্টারভিউ ও বই', labelEn: 'Line Supervisor Interview & Book' },
    { roleId: 'input_bundle_man', labelBn: 'ইনপুট ম্যান ও লাইন ফিডার', labelEn: 'Input Man & Line Feeder' },
  ],
  washing: [
    { roleId: 'print_wash_master', labelBn: 'ওয়াশিং ও প্রিন্ট ইন্টারভিউ ও বই', labelEn: 'Washing Master Interview & Book' },
    { roleId: 'etp_operator', labelBn: 'ইটিপি (ETP) অপারেটর ইন্টারভিউ', labelEn: 'ETP Operator Interview & Book' },
  ],
  finishing: [
    { roleId: 'iron_packing_staff', labelBn: 'আয়রন ও প্যাকিং ম্যান ইন্টারভিউ', labelEn: 'Iron & Packing Interview & Book' },
    { roleId: 'spot_remover', labelBn: 'স্পট রিমুভার ও সাকার অপারেটর', labelEn: 'Spot Remover & Thread Sucker' },
    { roleId: 'loader_unloader', labelBn: 'কার্টন লোডার ও ট্রলি ম্যান', labelEn: 'Carton Loader & Trolley Man' },
  ],
  qc_audit: [
    { roleId: 'line_qc', labelBn: 'লাইন কিউসি (QC) ইন্টারভিউ ও বই', labelEn: 'Line QC Interview & Book' },
    { roleId: 'qa_head', labelBn: 'QA হেড / ম্যানেজার ইন্টারভিউ', labelEn: 'QA Head Interview & Book' },
  ],
  maintenance: [
    { roleId: 'sewing_mechanic', labelBn: 'সুইং মেকানিক ইন্টারভিউ ও বই', labelEn: 'Sewing Mechanic Interview & Book' },
    { roleId: 'utility_boiler_eng', labelBn: 'বয়লার ও ইউটিলিটি ইঞ্জিনিয়ার', labelEn: 'Boiler & Utility Engineer' },
  ],
  it_system: [
    { roleId: 'commercial_accounts_it', labelBn: 'ERP / IT ও কমার্শিয়াল ইন্টারভিউ', labelEn: 'ERP / IT & Commercial Interview' },
  ],
  commercial_ship: [
    { roleId: 'commercial_accounts_it', labelBn: 'কমার্শিয়াল ও শিপিং ইন্টারভিউ', labelEn: 'Commercial & Shipping Interview' },
    { roleId: 'loader_unloader', labelBn: 'কনটেইনার লোডার ইন্টারভিউ ও বই', labelEn: 'Container Loader Interview' },
    { roleId: 'driver_transport', labelBn: 'কাভার্ড ভ্যান ও ট্রাক ড্রাইভার', labelEn: 'Covered Van & Truck Driver' },
  ],
  hr_admin: [
    { roleId: 'hr_welfare_manager', labelBn: 'HR ও ওয়েলফেয়ার ইন্টারভিউ ও বই', labelEn: 'HR & Welfare Interview & Book' },
    { roleId: 'cleaner_staff', labelBn: 'ক্লিনার ও হাউজকিপিং ইন্টারভিউ', labelEn: 'Cleaner & Housekeeping Interview' },
    { roleId: 'sweeper_staff', labelBn: 'সুইপার ও ওয়েস্ট কালেক্টর', labelEn: 'Sweeper & Waste Collector' },
    { roleId: 'office_peon_reception', labelBn: 'অফিস পিওন ও রিসেপশনিস্ট', labelEn: 'Office Peon & Receptionist' },
  ],
  medical: [
    { roleId: 'medical_doctor_nurse', labelBn: 'মেডিকেল ডাক্তার/নার্স ইন্টারভিউ', labelEn: 'Medical Doctor/Nurse Interview' },
  ],
  child_care: [
    { roleId: 'childcare_caregiver', labelBn: 'চাইল্ড কেয়ারগিভার ইন্টারভিউ ও বই', labelEn: 'Childcare Caregiver Interview' },
  ],
  fire_fighter: [
    { roleId: 'fire_fighter_ehs', labelBn: 'ফায়ার ফাইটার ও EHS ইন্টারভিউ', labelEn: 'Fire Fighter & EHS Interview' },
  ],
  security: [
    { roleId: 'security_ctpat_officer', labelBn: 'সিকিউরিটি ও C-TPAT ইন্টারভিউ', labelEn: 'Security & C-TPAT Interview' },
  ],
  canteen_water: [
    { roleId: 'canteen_hygiene_staff', labelBn: 'ক্যান্টিন ও হাইজিন ইন্টারভিউ ও বই', labelEn: 'Canteen & Hygiene Interview' },
    { roleId: 'cleaner_staff', labelBn: 'ক্লিনার ও ওয়াশরুম হাইজিন', labelEn: 'Cleaner & Washroom Hygiene' },
  ],
};

type DetailStudyTab = 'all' | 'steps' | 'sop' | 'machines' | 'medical';

const renderRichText = (text: string): React.ReactNode => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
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

export const getSectorIcon = (
  iconKey: FactorySectorItem['iconKey'],
  className = 'w-5 h-5'
) => {
  switch (iconKey) {
    case 'merchandising':
      return <Briefcase className={className} />;
    case 'spinning':
      return <Disc className={className} />;
    case 'yarn':
      return <Spool className={className} />;
    case 'yarn_dyeing':
      return <FlaskConical className={className} />;
    case 'knitting':
      return <Grid3x3 className={className} />;
    case 'dyeing':
      return <Droplets className={className} />;
    case 'fabric_lab':
      return <ClipboardCheck className={className} />;
    case 'trims_store':
      return <Tags className={className} />;
    case 'cad_sample':
      return <DraftingCompass className={className} />;
    case 'ie_planning':
      return <BarChart3 className={className} />;
    case 'cutting':
      return <Scissors className={className} />;
    case 'print_emb':
      return <Palette className={className} />;
    case 'sewing':
      return <Activity className={className} />;
    case 'washing':
      return <Waves className={className} />;
    case 'finishing':
      return <Shirt className={className} />;
    case 'qc_audit':
      return <ShieldCheck className={className} />;
    case 'maintenance':
      return <Wrench className={className} />;
    case 'it_system':
      return <Laptop className={className} />;
    case 'commercial_ship':
      return <Ship className={className} />;
    case 'hr_admin':
      return <UserCheck className={className} />;
    case 'medical':
      return <Stethoscope className={className} />;
    case 'child_care':
      return <Baby className={className} />;
    case 'fire_fighter':
      return <Flame className={className} />;
    case 'security':
      return <Shield className={className} />;
    case 'canteen_water':
      return <Utensils className={className} />;
    default:
      return <Factory className={className} />;
  }
};

export const FactorySectorsView: React.FC<FactorySectorsViewProps> = ({
  lang,
  onOpenRoleInterview,
}) => {
  const [selectedGroup, setSelectedGroup] = useState<SectorGroupId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(FACTORY_SECTORS_DATA[0].id);
  const [studyTab, setStudyTab] = useState<DetailStudyTab>('all');
  const detailRef = useRef<HTMLDivElement | null>(null);

  const filteredSectors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FACTORY_SECTORS_DATA.filter((sector) => {
      const matchesGroup = selectedGroup === 'all' || sector.group === selectedGroup;
      if (!matchesGroup) return false;
      if (!q) return true;
      const haystack = [
        sector.stepNo,
        sector.titleBn,
        sector.titleEn,
        sector.subtitleBn,
        sector.subtitleEn,
        sector.whatHappensBn,
        sector.medicalAndSafetyBn,
        ...sector.howItWorksStepsBn,
        ...sector.machinesAndToolsBn,
        ...sector.keyRolesBn,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedGroup, searchQuery]);

  const activeSector = useMemo(() => {
    return (
      FACTORY_SECTORS_DATA.find((item) => item.id === selectedId) ||
      filteredSectors[0] ||
      FACTORY_SECTORS_DATA[0]
    );
  }, [selectedId, filteredSectors]);

  const activeIndex = FACTORY_SECTORS_DATA.findIndex((item) => item.id === activeSector.id);
  const prevSector = activeIndex > 0 ? FACTORY_SECTORS_DATA[activeIndex - 1] : null;
  const nextSector =
    activeIndex >= 0 && activeIndex < FACTORY_SECTORS_DATA.length - 1
      ? FACTORY_SECTORS_DATA[activeIndex + 1]
      : null;

  const handleSelectSector = (id: string, scrollToDetail = true) => {
    setSelectedId(id);
    if (scrollToDetail) {
      setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  };

  const jumpToSector = (id: string) => {
    setSelectedGroup('all');
    setSearchQuery('');
    setStudyTab('all');
    handleSelectSector(id, true);
  };

  const studyTabs: {
    id: DetailStudyTab;
    bn: string;
    en: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'all',
      bn: 'সব একসাথে',
      en: 'Full View',
      icon: <BookOpen className="w-3.5 h-3.5" />,
    },
    {
      id: 'steps',
      bn: 'কাজ ও ধাপ',
      en: 'Work & Steps',
      icon: <ListChecks className="w-3.5 h-3.5" />,
    },
    {
      id: 'sop',
      bn: 'নিয়ম ও ভুল',
      en: 'Rules & Errors',
      icon: <ShieldAlert className="w-3.5 h-3.5" />,
    },
    {
      id: 'machines',
      bn: 'মেশিন ও পদবি',
      en: 'Machines & Staff',
      icon: <Wrench className="w-3.5 h-3.5" />,
    },
    {
      id: 'medical',
      bn: 'চিকিৎসা ও সেফটি',
      en: 'Medical & Safety',
      icon: <HeartPulse className="w-3.5 h-3.5" />,
    },
  ];

  const visualStages: {
    group: SectorGroupId;
    stepRange: string;
    titleBn: string;
    titleEn: string;
    subBn: string;
    icon: React.ReactNode;
    iconColorClass: string;
  }[] = [
    {
      group: 'textile_yarn',
      stepRange: '০১ – ০৭',
      titleBn: 'অর্ডার, স্পিনিং, নেট ও ডাইং',
      titleEn: 'Order, Spinning, Net & Dyeing',
      subBn: 'তুলা ➔ সুতা ➔ নেট/নিট কাপড় ➔ রঙ',
      icon: <Spool className="w-4 h-4" />,
      iconColorClass: 'bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300',
    },
    {
      group: 'garment_prod',
      stepRange: '০৮ – ১৬',
      titleBn: 'ট্রিমস, IE, কাটিং, স্যুইং ও QC',
      titleEn: 'Trims, IE, Cut, Sew & QC',
      subBn: 'বাটন ➔ প্যাটার্ন ➔ কাটিং ➔ সেলাই ➔ AQL',
      icon: <Scissors className="w-4 h-4" />,
      iconColorClass: 'bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300',
    },
    {
      group: 'utility_export',
      stepRange: '১৭ – ১৯',
      titleBn: 'মেইনটেন্যান্স, IT ও শিপমেন্ট',
      titleEn: 'Maintenance, IT & Export',
      subBn: 'মেকানিক ➔ বয়লার ➔ ERP ➔ বন্দর',
      icon: <Wrench className="w-4 h-4" />,
      iconColorClass: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200',
    },
    {
      group: 'safety_welfare',
      stepRange: '২০ – ২৫',
      titleBn: 'HR, চিকিৎসা, চাইল্ড কেয়ার ও ফায়ার',
      titleEn: 'HR, Medical, Childcare & Fire',
      subBn: 'বেতন ➔ ডাক্তার ➔ শিশু ➔ ফায়ার ➔ সিকিউরিটি',
      icon: <Flame className="w-4 h-4" />,
      iconColorClass: 'bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300',
    },
  ];

  return (
    <div className="space-y-5">
      {/* 1. Architectural Header + Quick Visual Production Chain */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div
              className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shrink-0 shadow-sm"
              style={{ backgroundColor: 'var(--theme-accent)' }}
            >
              <Factory className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'পার্ট-টু-পার্ট সম্পূর্ণ ফ্যাক্টরি ম্যানুয়াল · ২৫টি সেক্টর'
                  : 'Complete Part-to-Part Factory Guide · 25 Departments'}
              </p>
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-0.5 text-balance">
                {lang === 'bn'
                  ? 'গার্মেন্টস তৈরির ২৫টি সেক্টর — স্পিনিং থেকে ফায়ার, সিকিউরিটি, HR ও চিকিৎসা'
                  : 'All 25 Factory Sectors — Spinning to Fire Fighter, Security, HR & Medical'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl leading-relaxed">
                {lang === 'bn'
                  ? 'সুতা ও নেট/নিট কাপড় থেকে স্যুইং-ওয়াশ, মেইনটেন্যান্স, HR অ্যাডমিন, মেডিকেল চিকিৎসা, চাইল্ড কেয়ার, ফায়ার ফাইটার ও সিকিউরিটি টিম—একটি ফ্যাক্টরির কোনো সেকশন বাদ পড়েনি।'
                  : 'Tap any of the 25 icons to learn every job, machine, role, safety team, child care, and medical center workflow.'}
              </p>
            </div>
          </div>

          {/* Quick Jump Buttons for Care & Safety Teams */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => jumpToSector('medical')}
              className="android-press min-h-[40px] px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs"
            >
              <HeartPulse className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'bn' ? '২১. চিকিৎসা' : '21. Medical'}</span>
            </button>
            <button
              type="button"
              onClick={() => jumpToSector('child_care')}
              className="android-press min-h-[40px] px-3 py-2 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs"
            >
              <Baby className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'bn' ? '২২. চাইল্ড কেয়ার' : '22. Child Care'}</span>
            </button>
            <button
              type="button"
              onClick={() => jumpToSector('fire_fighter')}
              className="android-press min-h-[40px] px-3 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs"
            >
              <Flame className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'bn' ? '২৩. ফায়ার টিম' : '23. Fire Team'}</span>
            </button>
            <button
              type="button"
              onClick={() => jumpToSector('security')}
              className="android-press min-h-[40px] px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs"
            >
              <Shield className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'bn' ? '২৪. সিকিউরিটি' : '24. Security'}</span>
            </button>
          </div>
        </div>

        {/* Visual 4-Stage Learning Shortcut Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
          {visualStages.map((stage) => {
            const isSelectedStage = selectedGroup === stage.group;
            return (
              <button
                key={stage.group}
                type="button"
                onClick={() =>
                  setSelectedGroup(isSelectedStage ? 'all' : stage.group)
                }
                className={`android-press text-left p-3 rounded-xl border transition flex items-center gap-3 cursor-pointer ${
                  isSelectedStage
                    ? 'bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-400 dark:border-indigo-700'
                    : 'bg-slate-50/70 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${stage.iconColorClass}`}
                >
                  {stage.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    <span>{stage.stepRange}</span>
                    <span>{isSelectedStage ? (lang === 'bn' ? 'সক্রিয়' : 'Active') : ''}</span>
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {lang === 'bn' ? stage.titleBn : stage.titleEn}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {stage.subBn}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Search + Clean Segmented Stage Filter */}
        <div className="flex flex-col lg:flex-row gap-3 pt-1">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'bn'
                  ? 'খুঁজুন: স্পিনিং, নেট, ফায়ার, সিকিউরিটি, HR অ্যাডমিন, চাইল্ড কেয়ার, চিকিৎসা, স্যুইং...'
                  : 'Search: spinning, net, fire, security, HR admin, child care, medical, sewing...'
              }
              className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-x-auto no-scrollbar shrink-0">
            {FACTORY_SECTOR_GROUPS.map((grp) => {
              const isActive = selectedGroup === grp.id;
              return (
                <button
                  key={grp.id}
                  type="button"
                  onClick={() => setSelectedGroup(grp.id)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                    isActive
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {lang === 'bn' ? grp.bn : grp.en}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Interactive Visual Icon System Grid (17 Sectors) */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0">
              <Package className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                {lang === 'bn'
                  ? `সেক্টর আইকন বোর্ড (${filteredSectors.length}টি সেক্টর)`
                  : `Sector Icon Board (${filteredSectors.length} Sectors)`}
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'যেকোনো আইকনে ট্যাপ করলেই নিচে ওই সেক্টরের সহজ পাঠ খুলে যাবে'
                  : 'Tap any sector icon to open its guided step-by-step lesson below'}
              </p>
            </div>
          </div>

          <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
            {activeSector.stepNo} / ২৫
          </div>
        </div>

        {filteredSectors.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
              {lang === 'bn'
                ? 'এই নামে কোনো সেক্টর খুঁজে পাওয়া যায়নি।'
                : 'No matching sector found.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedGroup('all');
                setSearchQuery('');
              }}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white text-xs font-bold cursor-pointer"
            >
              {lang === 'bn' ? 'সব ২৫টি সেক্টর দেখুন' : 'Show all 25 sectors'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {filteredSectors.map((sector) => {
              const isSelected = activeSector.id === sector.id;
              return (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => handleSelectSector(sector.id, true)}
                  aria-pressed={isSelected}
                  className={`android-press group relative text-left p-3.5 rounded-xl border transition-all flex flex-col justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isSelected
                      ? 'bg-indigo-50/70 dark:bg-indigo-950/50 border-indigo-500 ring-2 ring-indigo-500/20 shadow-sm'
                      : 'bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 w-full">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 shadow-xs ${sector.iconBgClass}`}
                    >
                      {getSectorIcon(sector.iconKey, 'w-6 h-6')}
                    </div>

                    <div className="flex items-center gap-1 font-mono text-xs font-bold tabular-nums text-slate-400 dark:text-slate-500">
                      <span className={isSelected ? sector.badgeTextClass : ''}>
                        {sector.stepNo}
                      </span>
                      <ChevronRight
                        className={`w-3.5 h-3.5 transition-transform ${
                          isSelected
                            ? 'text-indigo-600 dark:text-indigo-400 translate-x-0.5'
                            : 'opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="min-w-0 space-y-1">
                    <div className="text-xs sm:text-[13px] font-bold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2">
                      {lang === 'bn' ? sector.titleBn : sector.titleEn}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug line-clamp-2">
                      {lang === 'bn' ? sector.subtitleBn : sector.subtitleEn}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* 3. Selected Sector Master Learning Panel */}
      <section
        ref={detailRef}
        className="scroll-mt-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm"
      >
        {/* Clean Architectural Sector Header */}
        <div
          className="text-white p-5 sm:p-6 border-b border-white/10"
          style={{ backgroundColor: 'var(--theme-header)' }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-4">
              <div
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-md ${activeSector.iconBgClass}`}
              >
                {getSectorIcon(activeSector.iconKey, 'w-7 h-7 sm:w-8 sm:h-8')}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 font-mono tabular-nums">
                  <span>
                    {lang === 'bn'
                      ? `সেক্টর ${activeSector.stepNo} / ২৫`
                      : `Sector ${activeSector.stepNum} / 25`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans">{activeSector.titleEn}</span>
                </div>
                <h3 className="text-lg sm:text-2xl font-extrabold text-white mt-0.5 leading-snug">
                  {activeSector.titleBn}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  {lang === 'bn' ? activeSector.subtitleBn : activeSector.subtitleEn}
                </p>
              </div>
            </div>

            {/* Prev / Next Navigation Buttons */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={!prevSector}
                onClick={() => prevSector && handleSelectSector(prevSector.id, false)}
                className="android-press min-h-[42px] px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:bg-white/5 disabled:text-slate-300/80 disabled:border-white/10 disabled:cursor-not-allowed text-white text-xs font-bold flex items-center gap-1.5 border border-white/15 transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{lang === 'bn' ? 'আগের ধাপ' : 'Previous'}</span>
              </button>
              <button
                type="button"
                disabled={!nextSector}
                onClick={() => nextSector && handleSelectSector(nextSector.id, false)}
                className="android-press min-h-[42px] px-4 py-2 rounded-xl bg-white text-slate-900 hover:bg-slate-100 disabled:bg-white/15 disabled:text-slate-200 disabled:shadow-none disabled:cursor-not-allowed text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer"
              >
                <span>{lang === 'bn' ? 'পরের ধাপ' : 'Next'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 3-Node Visual Material Transfer Chain */}
          <div className="mt-5 pt-4 border-t border-white/15 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-3 text-xs">
            <div className="bg-white/5 rounded-xl p-3 border border-white/10">
              <div className="text-[11px] text-slate-300 font-medium">
                {lang === 'bn' ? 'এখানে যা আসে (ইনপুট)' : 'Incoming Material'}
              </div>
              <div className="font-bold text-white mt-0.5">{activeSector.startFromBn}</div>
            </div>

            <div className="hidden sm:flex items-center justify-center w-8 h-8 rounded-full bg-white/15 text-white shrink-0">
              <ArrowRight className="w-4 h-4" />
            </div>

            <div className="bg-white/5 rounded-xl p-3 border border-white/10">
              <div className="text-[11px] text-slate-300 font-medium">
                {lang === 'bn' ? 'তৈরি হয়ে পরের ধাপে যায় (আউটপুট)' : 'Passed To Next Sector'}
              </div>
              <div className="font-bold text-emerald-300 mt-0.5">{activeSector.outputToBn}</div>
            </div>
          </div>
        </div>

        {/* Focused Study Mode Bar */}
        <div className="px-4 sm:px-6 pt-4 pb-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 flex items-center justify-between gap-3 flex-wrap">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {lang === 'bn' ? 'সহজে পড়ার মোড:' : 'Study Focus:'}
          </span>
          <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-xl overflow-x-auto no-scrollbar max-w-full">
            {studyTabs.map((tab) => {
              const isSelected = studyTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStudyTab(tab.id)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer ${
                    isSelected
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.icon}
                  <span>{lang === 'bn' ? tab.bn : tab.en}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sector Content Sections (Airy, Hairline-Separated, Zero Heavy Nested Boxes) */}
        <div className="p-4 sm:p-6 divide-y divide-slate-100 dark:divide-slate-800 space-y-6">
          {/* Section A: Overview + Visual Step-by-Step Timeline */}
          {(studyTab === 'all' || studyTab === 'steps') && (
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${activeSector.iconBgClass}`}
                  >
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                    {lang === 'bn'
                      ? 'এই সেক্টরে মূলত কী কাজ হয়?'
                      : 'What Work Happens Here?'}
                  </h4>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed max-w-4xl">
                  {lang === 'bn'
                    ? renderRichText(activeSector.whatHappensBn)
                    : activeSector.whatHappensEn}
                </p>
              </div>

              {/* Connected Vertical Stepper Timeline */}
              <div>
                <div className="flex items-center gap-2.5 mb-3.5">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 flex items-center justify-center shrink-0">
                    <ListChecks className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                    {lang === 'bn'
                      ? 'কীভাবে ধাপে ধাপে কাজ শুরু ও সম্পন্ন হয়'
                      : 'Step-by-Step Workflow'}
                  </h4>
                </div>

                <ol className="relative pl-4 sm:pl-5 space-y-4">
                  <span
                    aria-hidden="true"
                    className="absolute left-[19px] sm:left-[23px] top-3 bottom-3 w-px bg-slate-200 dark:bg-slate-700"
                  />
                  {activeSector.howItWorksStepsBn.map((step, idx) => (
                    <li key={idx} className="relative flex items-start gap-3.5">
                      <span className="relative z-10 w-7 h-7 rounded-full bg-slate-900 dark:bg-indigo-600 text-white font-mono text-xs font-bold tabular-nums flex items-center justify-center shrink-0 shadow-xs">
                        {idx + 1}
                      </span>
                      <div className="pt-0.5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed max-w-4xl">
                        {renderRichText(step)}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {/* Section B: Do Right (SOP) vs Common Mistakes */}
          {(studyTab === 'all' || studyTab === 'sop') && (
            <div className={studyTab === 'all' ? 'pt-6' : ''}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                      {lang === 'bn'
                        ? 'সঠিকভাবে কাজ করার নিয়ম (SOP)'
                        : 'How To Do It Right'}
                    </h4>
                  </div>
                  <ul className="space-y-2.5">
                    {activeSector.howToDoRightBn.map((rule, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                        <span>{renderRichText(rule)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/60 rounded-2xl p-4 sm:p-5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm sm:text-base font-extrabold text-amber-950 dark:text-amber-200">
                      {lang === 'bn'
                        ? 'যে ভুলে মাল নষ্ট হয় ও সমাধান'
                        : 'Common Mistakes & Prevention'}
                    </h4>
                  </div>
                  <p className="text-sm text-amber-950/90 dark:text-amber-100/90 leading-relaxed">
                    {renderRichText(activeSector.mistakesAndFixBn)}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Section C: Machines & Key Staff */}
          {(studyTab === 'all' || studyTab === 'machines') && (
            <div className={studyTab === 'all' ? 'pt-6' : ''}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 flex items-center justify-center shrink-0">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                      {lang === 'bn' ? 'ব্যবহৃত মেশিন ও টুলস' : 'Machines & Tools'}
                    </h4>
                  </div>
                  <ul className="divide-y divide-slate-100 dark:divide-slate-800 border-t border-slate-100 dark:border-slate-800">
                    {activeSector.machinesAndToolsBn.map((machine, idx) => (
                      <li
                        key={idx}
                        className="py-2.5 text-sm text-slate-700 dark:text-slate-200 flex items-center gap-2.5"
                      >
                        <Wrench className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{machine}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                      <Users className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                      {lang === 'bn'
                        ? 'এই ফ্লোরে কারা কাজ করেন (পদবি)'
                        : 'Key Roles & Staff'}
                    </h4>
                  </div>
                  <ul className="divide-y divide-slate-100 dark:divide-slate-800 border-t border-slate-100 dark:border-slate-800">
                    {activeSector.keyRolesBn.map((role, idx) => (
                      <li
                        key={idx}
                        className="py-2.5 text-sm text-slate-700 dark:text-slate-200 flex items-center gap-2.5"
                      >
                        <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Section D: Medical Care, First Aid & Safety */}
          {(studyTab === 'all' || studyTab === 'medical') && (
            <div className={studyTab === 'all' ? 'pt-6' : ''}>
              <div className="bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/70 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 flex items-center justify-center shrink-0">
                      <HeartPulse className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm sm:text-base font-extrabold text-rose-950 dark:text-rose-200">
                      {lang === 'bn'
                        ? 'এই সেক্টরের চিকিৎসা, ফার্স্ট এইড ও সেফটি কেয়ার'
                        : 'Medical Care, First Aid & Safety'}
                    </h4>
                  </div>
                  <p className="text-sm text-rose-950/90 dark:text-rose-100/90 leading-relaxed max-w-4xl">
                    {renderRichText(activeSector.medicalAndSafetyBn)}
                  </p>
                </div>

                {activeSector.id !== 'medical' && (
                  <button
                    type="button"
                    onClick={() => jumpToSector('medical')}
                    className="android-press shrink-0 min-h-[40px] px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-100/70 dark:hover:bg-rose-950 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Stethoscope className="w-4 h-4" />
                    <span>{lang === 'bn' ? '২১ · মূল মেডিকেল রুম' : '21 · Medical Room'}</span>
                  </button>
                )}
              </div>
            </div>
          )}
          {/* Sector-to-Role Interview Prep Deep Link */}
          {onOpenRoleInterview && SECTOR_TO_ROLE_LINKS[activeSector.id]?.length > 0 && (
            <div className="pt-6">
              <div className="bg-violet-50/70 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-900/60 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-xs sm:text-sm font-extrabold text-violet-950 dark:text-violet-200">
                    {lang === 'bn'
                      ? 'এই সেক্টরের পদের ইন্টারভিউ প্রস্তুতি (মূল দায়িত্ব, ৬টি প্রশ্নোত্তর ও পরামর্শ)'
                      : 'Role Interview Prep & Career Handbook for this Sector'}
                  </div>
                  <p className="text-xs text-violet-900/75 dark:text-violet-300/80">
                    {lang === 'bn'
                      ? 'সরাসরি পদের দায়িত্ব, ইন্টারভিউ বোর্ডের ৬টি কমন প্রশ্নোত্তর এবং প্রমোশন গাইড পড়ুন।'
                      : 'Jump directly to key responsibilities, 6 interview Q&As, and promotion tips.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {SECTOR_TO_ROLE_LINKS[activeSector.id].map((link) => (
                    <button
                      key={link.roleId}
                      type="button"
                      onClick={() => onOpenRoleInterview(link.roleId)}
                      className="android-press min-h-[40px] px-3.5 py-2 rounded-xl bg-violet-700 hover:bg-violet-800 dark:bg-violet-600 dark:hover:bg-violet-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 shrink-0" />
                      <span>{lang === 'bn' ? link.labelBn : link.labelEn}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. Sequential Quick-Jump Table Across All 25 Sectors */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xs space-y-3">
        <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-slate-800">
          <Stethoscope className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            {lang === 'bn'
              ? 'এক নজরে ১ থেকে ২৫ সব সেক্টরের ধারাবাহিক তালিকা'
              : 'Quick Part-to-Part Sequential Index (01 → 25)'}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {FACTORY_SECTORS_DATA.map((item) => {
            const selected = item.id === activeSector.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectSector(item.id, true)}
                className={`android-press text-left p-3 rounded-xl border transition cursor-pointer flex items-center gap-3 ${
                  selected
                    ? 'bg-indigo-50/80 dark:bg-indigo-950/50 border-indigo-400 dark:border-indigo-700'
                    : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.iconBgClass}`}
                >
                  {getSectorIcon(item.iconKey, 'w-4 h-4')}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400">
                    <span>{item.stepNo}</span>
                    <span>·</span>
                    <span className="font-sans truncate text-slate-700 dark:text-slate-300 font-bold">
                      {item.titleBn}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {item.outputToBn}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
