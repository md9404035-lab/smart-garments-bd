import React from 'react';
import { Layers, BookOpen, Compass, LayoutGrid } from 'lucide-react';
import { Language } from '../utils/translations';
import { NavTab } from './Header';

interface AndroidBottomNavProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  onResetFloorHome?: () => void;
  onOpenDrawer: () => void;
  isDrawerOpen: boolean;
  lang: Language;
}

export const AndroidBottomNav: React.FC<AndroidBottomNavProps> = ({
  activeTab,
  setActiveTab,
  onResetFloorHome,
  onOpenDrawer,
  isDrawerOpen,
  lang,
}) => {
  const isGuidesActive =
    activeTab === 'guides' ||
    activeTab === 'fabric-guide' ||
    activeTab === 'techpackguide' ||
    activeTab === 'buyerspecs' ||
    activeTab === 'machine-needle' ||
    activeTab === 'converter';

  const isMenuRouteActive = isDrawerOpen;

  const items: {
    id: string;
    labelBn: string;
    labelEn: string;
    active: boolean;
    icon: React.ReactNode;
    onClick: () => void;
  }[] = [
    {
      id: 'floor',
      labelBn: 'হোম',
      labelEn: 'Home',
      active: !isDrawerOpen && activeTab === 'floor',
      icon: <Layers className="w-[19px] h-[19px]" />,
      onClick: () => {
        if (onResetFloorHome) {
          onResetFloorHome();
        } else {
          setActiveTab('floor');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      },
    },
    {
      id: 'guides',
      labelBn: 'গাইড',
      labelEn: 'Guides',
      active: !isDrawerOpen && isGuidesActive,
      icon: <BookOpen className="w-[19px] h-[19px]" />,
      onClick: () => {
        setActiveTab('guides');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      id: 'garments-a2z',
      labelBn: 'A–Z',
      labelEn: 'A–Z',
      active: !isDrawerOpen && activeTab === 'garments-a2z',
      icon: <Compass className="w-[19px] h-[19px]" />,
      onClick: () => {
        setActiveTab('garments-a2z');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      id: 'menu',
      labelBn: 'মেনু',
      labelEn: 'Menu',
      active: isMenuRouteActive,
      icon: <LayoutGrid className="w-[19px] h-[19px]" />,
      onClick: onOpenDrawer,
    },
  ];

  return (
    <nav
      aria-label={lang === 'bn' ? 'অ্যান্ড্রয়েড বটম নেভিগেশন' : 'Mobile App Navigation'}
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 shadow-[0_-4px_20px_rgba(15,23,42,0.08)] pb-safe no-print"
    >
      <div className="grid grid-cols-4 items-center h-14 max-w-2xl mx-auto px-1">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={item.onClick}
            aria-current={item.active ? 'page' : undefined}
            className="android-press flex flex-col items-center justify-center min-h-[44px] w-full py-1 px-0.5 rounded-xl cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            {/* Material 3 Active Pill Indicator behind Icon */}
            <div
              className={`flex items-center justify-center w-12 h-6 rounded-full transition-all duration-200 ${
                item.active
                  ? 'shadow-xs scale-100'
                  : 'bg-transparent text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70'
              }`}
              style={
                item.active
                  ? {
                      backgroundColor: 'color-mix(in srgb, var(--theme-accent) 16%, transparent)',
                      color: 'var(--theme-accent)',
                    }
                  : undefined
              }
            >
              {item.icon}
            </div>
            <span
              className={`text-[10px] leading-tight mt-0.5 whitespace-nowrap shrink-0 transition-colors ${
                item.active
                  ? 'font-bold text-slate-900 dark:text-white'
                  : 'font-medium text-slate-500 dark:text-slate-400'
              }`}
            >
              {lang === 'bn' ? item.labelBn : item.labelEn}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
};
