import React, { useEffect } from 'react';
import {
  X,
  Scissors,
  Layers,
  BookOpen,
  Compass,
  Smartphone,
  Share2,
  Palette,
  Globe,
  Check,
  ChevronRight,
  Factory,
  Award,
  Calculator,
  Landmark,
} from 'lucide-react';
import { Language } from '../utils/translations';
import { NavTab } from './Header';
import { APP_THEMES, useTheme } from '../context/ThemeContext';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface AndroidAppDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenShareOrInstall: () => void;
  lang: Language;
  setLang: (lang: Language) => void;
}

export const AndroidAppDrawer: React.FC<AndroidAppDrawerProps> = ({
  isOpen,
  onClose,
  activeTab,
  onSelectTab,
  onOpenShareOrInstall,
  lang,
  setLang,
}) => {
  const { theme, setTheme } = useTheme();
  const { isInstallable, isInstalled, install } = usePWAInstall();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isGuidesActive =
    activeTab === 'guides' ||
    activeTab === 'fabric-guide' ||
    activeTab === 'techpackguide' ||
    activeTab === 'buyerspecs' ||
    activeTab === 'machine-needle';

  const navigate = (tab: NavTab) => {
    onSelectTab(tab);
    onClose();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const menuDestinations: {
    id: NavTab;
    active: boolean;
    titleBn: string;
    titleEn: string;
    descBn: string;
    descEn: string;
    badge?: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'floor',
      active: activeTab === 'floor',
      titleBn: 'হোম ডিরেক্টরি (০১ → ০৮)',
      titleEn: 'Home Directory (01 → 08)',
      descBn: 'বায়ার, সাইজ, মেশিন, কাপড়, CAD ও হিসাব',
      descEn: 'Buyers, sizes, machines, fabrics, CAD & costing',
      icon: <Layers className="w-5 h-5" />,
    },
    {
      id: 'converter',
      active: activeTab === 'converter',
      titleBn: 'সব ক্যালকুলেটর (এক আইকনে সব হিসাব)',
      titleEn: 'All Calculators (28+ Tools in One)',
      descBn: 'সুতা, কাপড়, মার্কার, SMV/CM, AQL, বেতন/OT, ওয়াশ ও L/C',
      descEn: 'Thread, Fabric, Marker, SMV/CM, AQL, Salary/OT & L/C',
      badge: '২৮+',
      icon: <Calculator className="w-5 h-5" />,
    },
    {
      id: 'guides',
      active: isGuidesActive,
      titleBn: 'গাইড ও স্পেক হাব (৮-ইন-১)',
      titleEn: 'Guides & Spec Hub (8-in-1)',
      descBn: 'বায়ার, মেশিন, কাপড়, CAD, শ্রম আইন, বায়িং ও RSC অডিট',
      descEn: 'Buyers, machines, fabric, CAD, labor law & 12 audits',
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      id: 'garments-a2z',
      active: activeTab === 'garments-a2z',
      titleBn: 'গার্মেন্টস A–Z সম্পূর্ণ ম্যানুয়াল',
      titleEn: 'Garments A–Z Complete Manual',
      descBn: 'প্রত্যেক সেকশন, পদবি ও সঠিক কাজের নিয়মাবলি',
      descEn: 'Full department SOPs, roles & quality rules',
      icon: <Compass className="w-5 h-5" />,
    },
    {
      id: 'factory-sectors',
      active: activeTab === 'factory-sectors',
      titleBn: 'ফ্যাক্টরি পার্ট-টু-পার্ট সব সেক্টর',
      titleEn: 'Factory Part-to-Part Sectors',
      descBn: 'স্পিনিং, স্যুইং, ফায়ার, সিকিউরিটি, HR, চাইল্ড কেয়ার ও চিকিৎসা',
      descEn: 'Spinning, Sewing, Fire, Security, HR, Childcare & Medical',
      badge: '২৫',
      icon: <Factory className="w-5 h-5" />,
    },
    {
      id: 'career-book',
      active: activeTab === 'career-book',
      titleBn: 'কার কোন পদ, কাজ ও নিয়ম বই',
      titleEn: 'Career Ranks, Duties & Rules Book',
      descBn: 'হেল্পার, ক্লিনার, সুইপার, লোডার, মেকানিক, GM সব ৩৭ পদের বই',
      descEn: '8 Chapters · 37 Roles · Duties, Interview & Rules',
      badge: '৩৭',
      icon: <Award className="w-5 h-5" />,
    },
    {
      id: 'rmg-heritage',
      active: activeTab === 'rmg-heritage',
      titleBn: 'গার্মেন্টস ইতিহাস, জরুরি নম্বর, ফাইল ও স্বাস্থ্য',
      titleEn: 'RMG History, Emergency, Files & Health',
      descBn: 'রিয়াজ/দেশ ও ১৩০ জন · ৯৯৯/১৬৩৫৭ · ফায়ার ও স্যাম্পল ফাইল · SPI ও পুষ্টি',
      descEn: 'BD RMG History, Emergency Helplines, Fire/Sample Files, SPI & Nutrition',
      badge: 'নতুন',
      icon: <Landmark className="w-5 h-5" />,
    },
    {
      id: 'tailor-accessories',
      active: activeTab === 'tailor-accessories',
      titleBn: 'টেইলার্স, ডামি ফিটিং, মাপ ও সব এক্সেসরিজ',
      titleEn: 'Tailors, Dummy Fit, Measurements & Trims',
      descBn: 'ব্লাউজ/শার্ট/প্যান্ট/কামিজ কাটিং · ইলাস্টিক · লেবেল · বাটন · জিপার',
      descEn: 'Dummy fitting, body tape rules, cutting formulas & 37+ accessories',
      badge: 'নতুন',
      icon: <Scissors className="w-5 h-5" />,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-start no-print">
      {/* Backdrop Scrim */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer / Bottom Sheet Container */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'bn' ? 'অ্যাপ মেনু' : 'App Navigation Drawer'}
        className="relative z-10 w-full sm:w-88 max-h-[88vh] sm:max-h-full bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-t-none sm:rounded-r-3xl border-t sm:border-t-0 sm:border-r border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom sm:slide-in-from-left duration-200 pb-safe"
      >
        {/* Mobile Drag Handle */}
        <div className="sm:hidden pt-2.5 pb-1 flex justify-center shrink-0">
          <div className="w-10 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>

        {/* Drawer App Identity Header */}
        <div
          className="px-4 py-3.5 text-white flex items-center justify-between gap-3 shrink-0"
          style={{ backgroundColor: 'var(--theme-header)' }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-sm"
              style={{ backgroundColor: 'var(--theme-accent)' }}
            >
              <Scissors className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-extrabold truncate">
                Smart Garments Academy
              </div>
              <div className="text-[11px] text-slate-300 truncate">
                {lang === 'bn'
                  ? 'ডেভেলপার: আসাদুল ইসলাম'
                  : 'Developer: Asadul Islam'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close menu'}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable App Content */}
        <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
          {/* Quick Android Share / App Action */}
          <div>
            <button
              type="button"
              onClick={async () => {
                if (isInstallable && !isInstalled) {
                  await install();
                } else {
                  onClose();
                  onOpenShareOrInstall();
                }
              }}
              className="android-press w-full min-h-[48px] px-3 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              {isInstallable && !isInstalled ? (
                <Smartphone className="w-4 h-4 shrink-0" />
              ) : (
                <Share2 className="w-4 h-4 shrink-0" />
              )}
              <span className="truncate">
                {isInstallable && !isInstalled
                  ? lang === 'bn'
                    ? 'অ্যাপ ইনস্টল'
                    : 'Install App'
                  : lang === 'bn'
                  ? 'শেয়ার লিংক ও APK / ফাইল'
                  : 'Share Link & APK / File'}
              </span>
            </button>
          </div>

          {/* All App Screens List */}
          <div>
            <div className="px-2 pb-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
              {lang === 'bn' ? 'সব সেকশন ও টুলস' : 'App Sections'}
            </div>
            <div className="space-y-1">
              {menuDestinations.map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => navigate(dest.id)}
                  className={`android-press w-full min-h-[54px] px-3 py-2.5 rounded-2xl flex items-center justify-between gap-3 text-left transition cursor-pointer ${
                    dest.active
                      ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-950 dark:text-indigo-100 border border-indigo-200 dark:border-indigo-800'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        dest.active
                          ? 'text-white shadow-xs'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                      style={
                        dest.active ? { backgroundColor: 'var(--theme-accent)' } : undefined
                      }
                    >
                      {dest.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">
                        {lang === 'bn' ? dest.titleBn : dest.titleEn}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {lang === 'bn' ? dest.descBn : dest.descEn}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {dest.badge && (
                      <span className="font-mono text-[11px] font-bold tabular-nums text-slate-500 dark:text-slate-400">
                        {dest.badge}
                      </span>
                    )}
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Appearance & Language Controls */}
          <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                <Globe className="w-4 h-4 text-indigo-500" />
                <span>{lang === 'bn' ? 'অ্যাপের ভাষা' : 'App Language'}</span>
              </div>
              <div className="flex items-center gap-1 bg-white dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setLang('bn')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                    lang === 'bn'
                      ? 'bg-slate-900 dark:bg-indigo-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  বাংলা
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                    lang === 'en'
                      ? 'bg-slate-900 dark:bg-indigo-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">
                <Palette className="w-4 h-4 text-indigo-500" />
                <span>{lang === 'bn' ? 'অ্যান্ড্রয়েড থিম কালার' : 'Material Theme Color'}</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {APP_THEMES.map((item) => {
                  const selected = theme === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTheme(item.id)}
                      className={`android-press p-2 rounded-xl border flex flex-col items-center gap-1 text-[10px] font-bold transition cursor-pointer ${
                        selected
                          ? 'bg-white dark:bg-slate-900 border-indigo-500 text-slate-900 dark:text-white shadow-xs'
                          : 'bg-white/60 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <span
                        className="w-6 h-6 rounded-full border border-white dark:border-slate-700 shadow-xs flex items-center justify-center text-white"
                        style={{ backgroundColor: item.accentHex }}
                      >
                        {selected && <Check className="w-3.5 h-3.5" />}
                      </span>
                      <span className="truncate w-full text-center">
                        {item.id === 'slate'
                          ? lang === 'bn'
                            ? 'স্লাইট'
                            : 'Slate'
                          : item.id === 'navy'
                          ? lang === 'bn'
                            ? 'নেভি'
                            : 'Navy'
                          : item.id === 'emerald'
                          ? lang === 'bn'
                            ? 'সবুজ'
                            : 'Green'
                          : item.id === 'amber'
                          ? lang === 'bn'
                            ? 'অ্যাম্বার'
                            : 'Amber'
                          : lang === 'bn'
                          ? 'ডার্ক'
                          : 'Dark'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Developer Attribution & Creator Note Card */}
          <div className="bg-slate-900 dark:bg-slate-800 text-white rounded-2xl p-3.5 space-y-1.5">
            <div className="text-[11px] text-amber-300 font-semibold">
              {lang === 'bn' ? 'নির্মাতা · স্যাম্পল সেকশন কর্মী' : 'Creator · Sample Room Worker'}
            </div>
            <div className="text-xs font-extrabold">
              Smart Garments Academy · {lang === 'bn' ? 'মোঃ আসাদুল ইসলাম' : 'Md. Asadul Islam'}
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              {lang === 'bn'
                ? '“নতুন অবস্থায় কিছুই জানতাম না—অনেক চেষ্টা ও ভালোবাসা দিয়ে সবার উপকারের জন্য এই অ্যাপটি বানিয়েছি। মন দিয়ে শিখুন, এগিয়ে যান।”'
                : '“Built from scratch with relentless effort for every garment worker—keep learning and growing.”'}
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
};
