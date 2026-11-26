import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowLeft, Home } from 'lucide-react';
import { INITIAL_SAMPLES } from './data/initialSamples';
import { Language } from './utils/translations';
import { Header, NavTab } from './components/Header';
import { FloorBoard } from './components/FloorBoard';
import { GuidesHubView, GuideSubTab } from './components/GuidesHubView';
import { GarmentsAtoZView } from './components/GarmentsAtoZView';
import { FactorySectorsView } from './components/FactorySectorsView';
import { CareerRolesBookView } from './components/CareerRolesBookView';
import { MeasurementConverter } from './components/MeasurementConverter';
import { HistoryEmergencyHealthView } from './components/HistoryEmergencyHealthView';
import { DownloadModal, DownloadModalTab } from './components/DownloadModal';
import { AndroidAppDrawer } from './components/AndroidAppDrawer';
import { TailorAndAccessoriesView } from './components/TailorAndAccessoriesView';
import { ThemeProvider } from './context/ThemeContext';

interface NavEntry {
  tab: NavTab;
  guideTab: GuideSubTab;
  bookRoleId: string | null;
  timingId: string | null;
}

const INITIAL_NAV_ENTRY: NavEntry = {
  tab: 'floor',
  guideTab: 'buyerspecs',
  bookRoleId: null,
  timingId: null,
};

function isSameNavEntry(a: NavEntry, b: NavEntry): boolean {
  if (a.tab !== b.tab) return false;
  if (a.tab === 'guides' && a.guideTab !== b.guideTab) return false;
  if (a.bookRoleId !== b.bookRoleId) return false;
  if (a.timingId !== b.timingId) return false;
  return true;
}

function getTabLabel(entry: NavEntry, lang: Language): string {
  switch (entry.tab) {
    case 'floor':
      return lang === 'bn' ? 'হোম ডিরেক্টরি' : 'Home Directory';
    case 'converter':
      return lang === 'bn' ? 'সব ক্যালকুলেটর' : 'All Calculators';
    case 'rmg-heritage':
      return lang === 'bn' ? 'ইতিহাস, নম্বর ও স্বাস্থ্য' : 'History, SOS & Health';
    case 'tailor-accessories':
      return lang === 'bn' ? 'টেইলার্স, ডামি ও এক্সেসরিজ' : 'Tailors, Dummy & Trims';
    case 'garments-a2z':
      return lang === 'bn' ? 'গার্মেন্টস A–Z' : 'Garments A–Z';
    case 'factory-sectors':
      return lang === 'bn' ? 'ফ্যাক্টরি সেক্টর (২৫)' : 'Factory Sectors (25)';
    case 'career-book':
      return lang === 'bn' ? 'কার কোন পদ বই' : 'Career & Rules Book';
    case 'guides':
    case 'fabric-guide':
    case 'techpackguide':
    case 'buyerspecs':
    case 'machine-needle': {
      const guide = entry.tab === 'guides' ? entry.guideTab : entry.tab;
      if (guide === 'bd-buyers') return lang === 'bn' ? 'বাংলাদেশ বায়ার ও চাহিদা' : 'BD Buyers';
      if (guide === 'buyerspecs') return lang === 'bn' ? 'সব সাইজ (৯ সিস্টেম)' : 'All Sizes';
      if (guide === 'machine-needle') return lang === 'bn' ? 'মেশিন, ফিট ও পার্টস' : 'Machines & Timing';
      if (guide === 'fabric-guide') return lang === 'bn' ? '১৬ কাপড়ের নাম ও ছবি' : '16 Fabrics';
      if (guide === 'print-emb-wash') return lang === 'bn' ? 'প্রিন্ট, এমব্রয়ডারি ও ওয়াশ' : 'Print, Emb & Wash';
      if (guide === 'techpackguide') return lang === 'bn' ? 'CAD ও টেক প্যাক গাইড' : 'CAD & Tech Pack';
      if (guide === 'converter') return lang === 'bn' ? 'সব ক্যালকুলেটর' : 'Calculators';
      if (guide === 'labor-buying') return lang === 'bn' ? 'শ্রম আইন ও অডিট' : 'Labor & Audits';
      return lang === 'bn' ? 'গাইড ও হিসাব' : 'Guides & Specs';
    }
    default:
      return 'Smart Garments Academy';
  }
}

function AppContent() {
  const [lang, setLang] = useState<Language>('bn');
  const [navStack, setNavStack] = useState<NavEntry[]>([INITIAL_NAV_ENTRY]);

  // Modals & Android App Drawer state
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const [downloadModalTab, setDownloadModalTab] = useState<DownloadModalTab>('share');

  const skipNextPopRef = useRef(0);
  const isDrawerOpenRef = useRef(isDrawerOpen);
  const isDownloadOpenRef = useRef(isDownloadOpen);
  isDrawerOpenRef.current = isDrawerOpen;
  isDownloadOpenRef.current = isDownloadOpen;

  const currentEntry = navStack[navStack.length - 1] || INITIAL_NAV_ENTRY;
  const prevEntry = navStack.length > 1 ? navStack[navStack.length - 2] : null;
  const activeTab = currentEntry.tab;
  const activeGuideTab = currentEntry.guideTab;
  const selectedBookRoleId = currentEntry.bookRoleId;
  const selectedTimingId = currentEntry.timingId;

  const navigateTo = useCallback((patch: Partial<NavEntry>) => {
    setNavStack((prev) => {
      const cur = prev[prev.length - 1] || INITIAL_NAV_ENTRY;
      const next: NavEntry = {
        tab: patch.tab ?? cur.tab,
        guideTab: patch.guideTab ?? cur.guideTab,
        bookRoleId: patch.bookRoleId !== undefined ? patch.bookRoleId : null,
        timingId: patch.timingId !== undefined ? patch.timingId : null,
      };
      if (isSameNavEntry(cur, next)) {
        return prev;
      }
      const nextStack = [...prev.slice(-49), next];
      try {
        window.history.pushState(
          { appNavIndex: nextStack.length - 1, entry: next },
          ''
        );
      } catch {
        // Ignore restricted history API contexts
      }
      return nextStack;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const resetFloorHome = useCallback(() => {
    setIsDrawerOpen(false);
    setIsDownloadOpen(false);
    setNavStack((prev) => {
      const cur = prev[prev.length - 1];
      if (cur && cur.tab === 'floor') return prev;
      const nextStack = [...prev.slice(-49), INITIAL_NAV_ENTRY];
      try {
        window.history.pushState(
          { appNavIndex: nextStack.length - 1, entry: INITIAL_NAV_ENTRY },
          ''
        );
      } catch {
        // Ignore restricted history API contexts
      }
      return nextStack;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goBack = useCallback(() => {
    if (isDrawerOpenRef.current) {
      setIsDrawerOpen(false);
      return;
    }
    if (isDownloadOpenRef.current) {
      setIsDownloadOpen(false);
      return;
    }

    setNavStack((prev) => {
      if (prev.length > 1) {
        return prev.slice(0, -1);
      }
      if (prev[0]?.tab !== 'floor') {
        return [INITIAL_NAV_ENTRY];
      }
      return prev;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const stateIdx = (window.history.state as { appNavIndex?: number } | null)?.appNavIndex;
      if (typeof stateIdx === 'number' && stateIdx > 0) {
        skipNextPopRef.current += 1;
        window.history.back();
        window.setTimeout(() => {
          skipNextPopRef.current = 0;
        }, 300);
      }
    } catch {
      // Ignore restricted history API contexts
    }
  }, []);

  // Sync browser & Android phone hardware Back button via History API
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      if (!window.history.state || typeof window.history.state.appNavIndex !== 'number') {
        window.history.replaceState({ appNavIndex: 0, entry: INITIAL_NAV_ENTRY }, '');
      }
    } catch {
      // Ignore restricted history API contexts
    }

    const handlePopState = (e: PopStateEvent) => {
      if (skipNextPopRef.current > 0) {
        skipNextPopRef.current -= 1;
        return;
      }

      if (isDrawerOpenRef.current) {
        setIsDrawerOpen(false);
      }
      if (isDownloadOpenRef.current) {
        setIsDownloadOpen(false);
      }

      const state = e.state as { appNavIndex?: number; entry?: NavEntry } | null;
      if (state && state.entry) {
        setNavStack((prev) => {
          if (typeof state.appNavIndex === 'number' && state.appNavIndex >= 0 && state.appNavIndex < prev.length - 1) {
            return prev.slice(0, state.appNavIndex + 1);
          }
          if (state.entry && state.entry.tab === 'floor') {
            return [INITIAL_NAV_ENTRY];
          }
          return [INITIAL_NAV_ENTRY, state.entry!];
        });
      } else {
        setNavStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : [INITIAL_NAV_ENTRY]));
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openShareOrDownload = (tab: DownloadModalTab) => {
    setDownloadModalTab(tab);
    setIsDownloadOpen(true);
  };

  const navigateToGuide = (guide: GuideSubTab, timingId: string | null = null) => {
    navigateTo({ tab: 'guides', guideTab: guide, timingId });
  };

  const handleHeaderTabSelect = (tab: NavTab) => {
    if (
      tab === 'fabric-guide' ||
      tab === 'techpackguide' ||
      tab === 'buyerspecs' ||
      tab === 'machine-needle'
    ) {
      navigateToGuide(tab);
      return;
    }
    navigateTo({ tab });
  };

  // Prevent Android WebView edge-to-edge status bar overlap when native inset is 0
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const cap = (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
    const isNative = Boolean(cap?.isNativePlatform?.());
    if (!isNative) return;
    const testEl = document.createElement('div');
    testEl.style.paddingTop = 'env(safe-area-inset-top, 0px)';
    document.body.appendChild(testEl);
    const computedTop = parseFloat(getComputedStyle(testEl).paddingTop || '0');
    document.body.removeChild(testEl);
    if (computedTop < 12 && window.innerHeight >= window.screen.height - 80) {
      document.documentElement.setAttribute('data-force-safe-top', 'true');
    }
  }, []);

  const currentPageLabel = getTabLabel(currentEntry, lang);
  const prevPageLabel = prevEntry
    ? getTabLabel(prevEntry, lang)
    : lang === 'bn'
    ? 'হোম ডিরেক্টরি'
    : 'Home Directory';

  return (
    <div className="min-h-screen bg-[var(--theme-canvas)] text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Top Android App Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleHeaderTabSelect}
        onResetFloorHome={resetFloorHome}
        onGoBack={goBack}
        canGoBack={navStack.length > 1 || activeTab !== 'floor'}
        onOpenDrawer={() => setIsDrawerOpen(true)}
        lang={lang}
        setLang={setLang}
        onOpenShare={() => openShareOrDownload('share')}
        onOpenDownload={() => openShareOrDownload('install')}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-2.5 sm:px-6 py-3 sm:py-6 pb-[calc(24px+var(--safe-bottom,0px))] lg:pb-8 space-y-4 sm:space-y-6">
        {/* Top Clear Back & Home Navigation Strip (visible on every sub-page) */}
        {activeTab !== 'floor' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 flex items-center justify-between gap-2 shadow-xs no-print">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={goBack}
                className="android-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white text-xs font-bold transition cursor-pointer shrink-0 shadow-xs"
              >
                <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'bn' ? 'পিছনে যান' : 'Back'}</span>
              </button>
              <span className="text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
                {lang === 'bn'
                  ? `আগের পাতা: ${prevPageLabel} → ${currentPageLabel}`
                  : `${prevPageLabel} → ${currentPageLabel}`}
              </span>
            </div>

            <button
              type="button"
              onClick={resetFloorHome}
              className="android-press inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-bold transition cursor-pointer shrink-0"
            >
              <Home className="w-3.5 h-3.5 shrink-0 text-indigo-600 dark:text-indigo-400" />
              <span>{lang === 'bn' ? 'হোম' : 'Home'}</span>
            </button>
          </div>
        )}

        {/* Home Directory (01 -> 08) */}
        {activeTab === 'floor' && (
          <FloorBoard
            lang={lang}
            onNavigateToPhotoSeriesTiming={() => {
              navigateToGuide('machine-needle', 'photo-series-juki-ddl7000a');
            }}
            onNavigateToBuyerSpecs={() => navigateToGuide('buyerspecs')}
            onNavigateToFabricGuide={() => navigateToGuide('fabric-guide')}
            onNavigateToPrintEmbWash={() => navigateToGuide('print-emb-wash')}
            onNavigateToTechPackGuide={() => navigateToGuide('techpackguide')}
            onNavigateToConverter={() => navigateTo({ tab: 'converter' })}
            onNavigateToMachineNeedle={() => navigateToGuide('machine-needle', null)}
            onNavigateToGarmentsA2Z={() => navigateTo({ tab: 'garments-a2z' })}
            onNavigateToFactorySectors={() => navigateTo({ tab: 'factory-sectors' })}
            onNavigateToCareerBook={() => navigateTo({ tab: 'career-book', bookRoleId: null })}
            onNavigateToHeritage={() => navigateTo({ tab: 'rmg-heritage' })}
            onNavigateToBdBuyers={() => navigateToGuide('bd-buyers')}
            onNavigateToLaborBuying={() => navigateToGuide('labor-buying')}
            onNavigateToTailorAccessories={() => navigateTo({ tab: 'tailor-accessories' })}
          />
        )}

        {/* Dedicated Master All-in-One Calculator Icon View */}
        {activeTab === 'converter' && <MeasurementConverter lang={lang} />}

        {/* Dedicated BD RMG History, Emergency Numbers, Fire & Sample Files, SPI & Worker Health View */}
        {activeTab === 'rmg-heritage' && <HistoryEmergencyHealthView lang={lang} />}

        {/* Dedicated Tailors, Dummy Fitting, Body Measurements & Accessories View */}
        {activeTab === 'tailor-accessories' && <TailorAndAccessoriesView lang={lang} />}

        {/* Unified Guides & Calculators Hub */}
        {(activeTab === 'guides' ||
          activeTab === 'fabric-guide' ||
          activeTab === 'techpackguide' ||
          activeTab === 'buyerspecs' ||
          activeTab === 'machine-needle') && (
          <GuidesHubView
            activeGuide={
              activeTab === 'guides' ? activeGuideTab : (activeTab as GuideSubTab)
            }
            onChangeGuide={(sub) => navigateToGuide(sub, null)}
            lang={lang}
            initialTimingId={selectedTimingId}
          />
        )}

        {/* Unified Garments A to Z All-in-One Encyclopedia & Manual */}
        {activeTab === 'garments-a2z' && (
          <GarmentsAtoZView
            lang={lang}
            onJumpToGuide={(sub) => navigateToGuide(sub)}
          />
        )}

        {/* Complete 25 Part-to-Part Factory Sectors & Medical Guide */}
        {activeTab === 'factory-sectors' && (
          <FactorySectorsView
            lang={lang}
            onOpenRoleInterview={(roleId) => {
              navigateTo({ tab: 'career-book', bookRoleId: roleId });
            }}
          />
        )}

        {/* Book-Style Garments Ranks, Duties, Skills & Rules Manual */}
        {activeTab === 'career-book' && (
          <CareerRolesBookView lang={lang} initialRoleId={selectedBookRoleId} />
        )}

        {/* Bottom Back & Home Bar so long scrolled pages are always easy to exit */}
        {activeTab !== 'floor' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 shadow-xs no-print">
            <button
              type="button"
              onClick={goBack}
              className="android-press inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white text-xs font-bold transition cursor-pointer shadow-xs"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'bn'
                  ? `পিছনে যান (${prevPageLabel})`
                  : `Go Back (${prevPageLabel})`}
              </span>
            </button>

            <button
              type="button"
              onClick={resetFloorHome}
              className="android-press inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-bold transition cursor-pointer"
            >
              <Home className="w-4 h-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
              <span>{lang === 'bn' ? 'হোম ডিরেক্টরিতে ফিরুন' : 'Back to Home Directory'}</span>
            </button>
          </div>
        )}
      </main>

      {/* App & Developer Footer (Visible on Mobile & Desktop) */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-4 mt-6 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1">
            <strong className="font-extrabold text-slate-900 dark:text-white">
              Smart Garments Academy
            </strong>
            <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
            <span>
              {lang === 'bn' ? 'নির্মাতা: ' : 'Creator: '}
              <strong className="font-bold text-slate-800 dark:text-slate-100">
                {lang === 'bn' ? 'মোঃ আসাদুল ইসলাম (স্যাম্পল কর্মী)' : 'Md. Asadul Islam (Sample Worker)'}
              </strong>
            </span>
          </div>
          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {lang === 'bn'
              ? 'অনেক চেষ্টায় ও ভালোবাসায় সবার শেখার জন্য তৈরি গার্মেন্টস হ্যান্ডবুক'
              : 'Built with heart and dedication for the entire Garments & Textile family'}
          </div>
        </div>
      </footer>

      {/* Share / Install / GitHub APK Modal */}
      <DownloadModal
        isOpen={isDownloadOpen}
        onClose={() => setIsDownloadOpen(false)}
        lang={lang}
        samples={INITIAL_SAMPLES}
        initialTab={downloadModalTab}
      />

      {/* Android Material 3 App Drawer / Bottom Sheet */}
      <AndroidAppDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        activeTab={activeTab}
        onSelectTab={handleHeaderTabSelect}
        onOpenShareOrInstall={() => openShareOrDownload('install')}
        lang={lang}
        setLang={setLang}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
