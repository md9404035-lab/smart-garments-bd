import React, { useState, useRef, useEffect } from 'react';
import {
  Scissors,
  Layers,
  BookOpen,
  Globe,
  Share2,
  Palette,
  Check,
  ChevronDown,
  Compass,
  Menu,
  ArrowLeft,
  Factory,
  Award,
  Calculator,
  Landmark,
} from 'lucide-react';
import { Language } from '../utils/translations';
import { useTheme, APP_THEMES } from '../context/ThemeContext';

export type NavTab =
  | 'floor'
  | 'guides'
  | 'garments-a2z'
  | 'factory-sectors'
  | 'career-book'
  | 'rmg-heritage'
  | 'tailor-accessories'
  | 'fabric-guide'
  | 'techpackguide'
  | 'buyerspecs'
  | 'machine-needle'
  | 'converter';

interface HeaderProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  onResetFloorHome?: () => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
  onOpenDrawer?: () => void;
  lang: Language;
  setLang: (lang: Language) => void;
  onOpenShare?: () => void;
  onOpenDownload?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onResetFloorHome,
  onGoBack,
  canGoBack,
  onOpenDrawer,
  lang,
  setLang,
  onOpenShare,
  onOpenDownload,
}) => {
  const { theme, setTheme, currentTheme } = useTheme();
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target as Node)) {
        setIsThemeMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isGuidesActive =
    activeTab === 'guides' ||
    activeTab === 'fabric-guide' ||
    activeTab === 'techpackguide' ||
    activeTab === 'buyerspecs' ||
    activeTab === 'machine-needle';

  const navItems: {
    id: NavTab;
    isActive: boolean;
    bn: string;
    en: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'floor',
      isActive: activeTab === 'floor',
      bn: 'হোম ডিরেক্টরি',
      en: 'Home',
      icon: <Layers className="w-3.5 h-3.5" />,
    },
    {
      id: 'guides',
      isActive: isGuidesActive,
      bn: 'গাইড ও হিসাব',
      en: 'Guides & Specs',
      icon: <BookOpen className="w-3.5 h-3.5" />,
    },
    {
      id: 'garments-a2z',
      isActive: activeTab === 'garments-a2z',
      bn: 'গার্মেন্টস A–Z',
      en: 'Garments A–Z',
      icon: <Compass className="w-3.5 h-3.5" />,
    },
    {
      id: 'factory-sectors',
      isActive: activeTab === 'factory-sectors',
      bn: 'ফ্যাক্টরি সেক্টর (২৫)',
      en: 'Factory Sectors (25)',
      icon: <Factory className="w-3.5 h-3.5" />,
    },
    {
      id: 'converter',
      isActive: activeTab === 'converter',
      bn: 'সব ক্যালকুলেটর',
      en: 'All Calculators',
      icon: <Calculator className="w-3.5 h-3.5" />,
    },
    {
      id: 'career-book',
      isActive: activeTab === 'career-book',
      bn: 'পদ ও নিয়মের বই',
      en: 'Career & Rules Book',
      icon: <Award className="w-3.5 h-3.5" />,
    },
    {
      id: 'rmg-heritage',
      isActive: activeTab === 'rmg-heritage',
      bn: 'ইতিহাস, নম্বর ও স্বাস্থ্য',
      en: 'History, SOS & Health',
      icon: <Landmark className="w-3.5 h-3.5" />,
    },
    {
      id: 'tailor-accessories',
      isActive: activeTab === 'tailor-accessories',
      bn: 'টেইলার্স ও এক্সেসরিজ',
      en: 'Tailors & Trims',
      icon: <Scissors className="w-3.5 h-3.5" />,
    },
  ];

  const getMobilePageTitle = () => {
    if (activeTab === 'converter') return lang === 'bn' ? 'সব ক্যালকুলেটর হাব' : 'All Calculators';
    if (activeTab === 'rmg-heritage')
      return lang === 'bn' ? 'ইতিহাস, নম্বর ও স্বাস্থ্য' : 'History, SOS & Health';
    if (activeTab === 'tailor-accessories')
      return lang === 'bn' ? 'টেইলার্স, ডামি ও এক্সেসরিজ' : 'Tailors & Trims';
    if (isGuidesActive) return lang === 'bn' ? 'গাইড ও স্পেক হাব' : 'Guides & Specs';
    if (activeTab === 'garments-a2z') return lang === 'bn' ? 'গার্মেন্টস A–Z ও সব পোশাক' : 'Garments A–Z';
    if (activeTab === 'factory-sectors')
      return lang === 'bn' ? 'ফ্যাক্টরি সব সেক্টর (২৫)' : 'Factory Sectors (25)';
    if (activeTab === 'career-book')
      return lang === 'bn' ? 'কার কোন পদ ও কাজের বই' : 'Career & Rules Book';
    return 'Smart Garments Academy';
  };

  return (
    <header
      className="text-white border-b sticky top-0 z-40 transition-colors duration-200 shadow-sm pt-safe no-print"
      style={{
        backgroundColor: 'var(--theme-header)',
        borderColor: 'var(--theme-header-border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-2 sm:px-6 flex items-center justify-between gap-1.5 sm:gap-2 h-12 sm:h-15">
        {/* Zone 1: Android TopAppBar Leading Menu/Back + App Title */}
        <div className="flex items-center gap-1 sm:gap-2 min-w-0 flex-1">
          {onOpenDrawer && (
            <button
              type="button"
              onClick={onOpenDrawer}
              aria-label={lang === 'bn' ? 'অ্যাপ মেনু খুলুন' : 'Open App Drawer'}
              className="android-press w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center text-slate-200 hover:text-white hover:bg-white/10 transition cursor-pointer shrink-0"
            >
              <Menu className="w-[18px] h-[18px] sm:w-5 sm:h-5" />
            </button>
          )}

          {(activeTab !== 'floor' || canGoBack) && (
            <button
              type="button"
              onClick={() => {
                if (onGoBack) onGoBack();
                else if (onResetFloorHome) onResetFloorHome();
                else setActiveTab('floor');
              }}
              aria-label={lang === 'bn' ? 'আগের পেজে ফিরে যান' : 'Go Back'}
              title={lang === 'bn' ? 'আগের পেজে ফিরে যান' : 'Go Back'}
              className="android-press h-8 sm:h-9 px-2 sm:px-2.5 rounded-lg flex items-center justify-center gap-1 bg-white/15 hover:bg-white/25 text-white font-bold text-xs transition cursor-pointer shrink-0 border border-white/15"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline whitespace-nowrap">
                {lang === 'bn' ? 'পিছনে' : 'Back'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (onResetFloorHome) {
                onResetFloorHome();
              } else {
                setActiveTab('floor');
              }
            }}
            title={lang === 'bn' ? 'হোম / স্যাম্পল ফ্লোর' : 'Home / Floor Board'}
            className="flex items-center gap-1.5 sm:gap-2 min-w-0 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg"
          >
            <div
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center text-white shrink-0 shadow-xs"
              style={{ backgroundColor: 'var(--theme-accent)' }}
            >
              <Scissors className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <span className="lg:hidden text-[13px] font-bold tracking-tight text-white truncate">
              {getMobilePageTitle()}
            </span>
            <span className="hidden lg:inline text-base font-bold tracking-tight text-white whitespace-nowrap">
              Smart Garments Academy
            </span>
          </button>
        </div>

        {/* Zone 2: Clean Desktop Primary Navigation */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 shrink-0">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`px-2 xl:px-2.5 py-2 text-[11px] xl:text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer ${
                item.isActive
                  ? 'bg-white/15 text-white shadow-xs'
                  : 'text-slate-200/85 hover:text-white hover:bg-white/10'
              }`}
            >
              <span
                style={
                  item.isActive
                    ? {
                        color:
                          currentTheme.accentHex === '#059669'
                            ? '#6ee7b7'
                            : currentTheme.accentHex === '#d97706'
                            ? '#fcd34d'
                            : '#93c5fd',
                      }
                    : undefined
                }
                className={item.isActive ? '' : 'text-slate-300/75'}
              >
                {item.icon}
              </span>
              <span>{lang === 'bn' ? item.bn : item.en}</span>
            </button>
          ))}
        </nav>

        {/* Zone 3: Quick Calculator Icon (Mobile), Theme, Share/App Install, Language */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setActiveTab('rmg-heritage');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label={lang === 'bn' ? 'ইতিহাস, জরুরি নম্বর ও স্বাস্থ্য খুলুন' : 'Open History & Emergency'}
            title={lang === 'bn' ? 'ইতিহাস, জরুরি নম্বর, ফাইল ও স্বাস্থ্য' : 'History, SOS, Files & Health'}
            className={`lg:hidden android-press flex items-center justify-center w-8 h-8 rounded-lg transition shrink-0 cursor-pointer ${
              activeTab === 'rmg-heritage'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'bg-rose-500/20 text-rose-200 hover:text-white border border-rose-400/30'
            }`}
          >
            <Landmark className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('converter');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label={lang === 'bn' ? 'সব ক্যালকুলেটর খুলুন' : 'Open All Calculators'}
            title={lang === 'bn' ? 'সব ক্যালকুলেটর (২৮+ হিসাব)' : 'All Calculators (28+ Tools)'}
            className={`lg:hidden android-press flex items-center justify-center w-8 h-8 rounded-lg transition shrink-0 cursor-pointer ${
              activeTab === 'converter'
                ? 'bg-emerald-500 text-white shadow-xs'
                : 'bg-emerald-500/20 text-emerald-200 hover:text-white border border-emerald-400/30'
            }`}
          >
            <Calculator className="w-4 h-4" />
          </button>

          {/* Theme Picker Dropdown */}
          <div className="relative" ref={themeMenuRef}>
            <button
              type="button"
              onClick={() => setIsThemeMenuOpen((prev) => !prev)}
              aria-expanded={isThemeMenuOpen}
              aria-haspopup="listbox"
              title={lang === 'bn' ? 'অ্যাপের থিম পরিবর্তন করুন' : 'Change App Theme'}
              className="android-press flex items-center justify-center gap-1 text-xs font-semibold text-slate-100 hover:text-white bg-white/10 hover:bg-white/15 px-2 sm:px-2.5 h-8 sm:h-9 rounded-lg sm:rounded-xl transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5 text-slate-200 shrink-0" />
              <span
                className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full border border-white/50 shrink-0"
                style={{ backgroundColor: currentTheme.accentHex }}
              />
              <span className="hidden xl:inline">{lang === 'bn' ? 'থিম' : 'Theme'}</span>
              <ChevronDown className="w-3 h-3 text-slate-300 hidden sm:inline" />
            </button>

            {isThemeMenuOpen && (
              <div
                role="listbox"
                aria-label={lang === 'bn' ? 'থিম নির্বাচন করুন' : 'Select theme'}
                className="absolute right-0 mt-2 w-56 max-w-[calc(100vw-1rem)] bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 py-1.5 z-50 text-slate-800 dark:text-slate-100"
              >
                <div className="px-3 py-1.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {lang === 'bn' ? 'থিম পছন্দ করুন' : 'Choose Studio Theme'}
                  </span>
                  <Palette className="w-3.5 h-3.5 text-slate-400" />
                </div>
                <div className="p-1 space-y-0.5">
                  {APP_THEMES.map((item) => {
                    const isSelected = theme === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setTheme(item.id);
                          setIsThemeMenuOpen(false);
                        }}
                        className={`w-full px-2.5 py-2 rounded-xl text-left text-xs flex items-center justify-between gap-2 transition cursor-pointer ${
                          isSelected
                            ? 'bg-slate-100 dark:bg-slate-800 font-bold text-slate-900 dark:text-white'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-200 font-medium'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="flex items-center -space-x-1 shrink-0">
                            <span
                              className="w-4 h-4 rounded-full border border-white dark:border-slate-700 shadow-xs"
                              style={{ backgroundColor: item.headerHex }}
                            />
                            <span
                              className="w-4 h-4 rounded-full border border-white dark:border-slate-700 shadow-xs"
                              style={{ backgroundColor: item.accentHex }}
                            />
                          </div>
                          <div className="min-w-0">
                            <span className="block truncate">
                              {lang === 'bn' ? item.bn : item.en}
                            </span>
                          </div>
                        </div>
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {(onOpenShare || onOpenDownload) && (
            <button
              type="button"
              onClick={onOpenShare || onOpenDownload}
              className="android-press flex items-center justify-center gap-1 text-xs font-semibold text-emerald-200 hover:text-white bg-emerald-500/20 hover:bg-emerald-500/30 w-8 h-8 sm:w-auto sm:h-9 sm:px-2.5 rounded-lg sm:rounded-xl border border-emerald-400/30 transition whitespace-nowrap shrink-0 cursor-pointer"
              title={
                lang === 'bn'
                  ? 'হোয়াটসঅ্যাপে লিংক শেয়ার ও অ্যাপ ইনস্টল'
                  : 'Share Link & Install App'
              }
            >
              <Share2 className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xl:inline">
                {lang === 'bn' ? 'শেয়ার ও অ্যাপ' : 'Share App'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
            aria-label="Toggle language"
            className="android-press flex items-center justify-center gap-1 text-[11px] sm:text-xs font-semibold text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 px-2 sm:px-2.5 h-8 sm:h-9 rounded-lg sm:rounded-xl transition whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-300 shrink-0 hidden sm:inline" />
            <span>{lang === 'bn' ? 'EN' : 'বাং'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
