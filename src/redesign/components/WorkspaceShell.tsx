import type { ReactNode } from 'react';
import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Building2,
  Calculator,
  CalendarCheck,
  CloudSun,
  FlaskConical,
  Landmark,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Moon,
  Settings,
  Sun,
  Tractor,
  TrendingUp,
  X,
  Leaf,
} from 'lucide-react';
import { DISTRICTS, LANGUAGE_OPTIONS, NAV_LABELS, WORKSPACE_GROUPS } from '../data/krishiData';
import type { FarmerProfile, Language, ThemeMode, ViewId } from '../types';
import MithraFloatingAvatar from './MithraFloatingAvatar';

interface WorkspaceShellProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  language: Language;
  onSelectLanguage: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  profile: FarmerProfile;
  activeCropName: string;
  isDemo: boolean;
  onExitDemo: () => void;
  onSignOut: () => void;
  children: ReactNode;
}

const VIEW_ICONS: Partial<Record<ViewId, typeof LayoutDashboard>> = {
  dashboard: LayoutDashboard,
  weather: CloudSun,
  plan: CalendarCheck,
  journal: BookOpen,
  market: TrendingUp,
  disease: Leaf,
  soil: FlaskConical,
  support: Building2,
  chat: MessageSquare,
  rentals: Tractor,
  schemes: Landmark,
  finance: Calculator,
  settings: Settings,
};

export default function WorkspaceShell({
  activeView,
  onNavigate,
  language,
  onSelectLanguage,
  theme,
  onToggleTheme,
  profile,
  activeCropName,
  isDemo,
  onExitDemo,
  onSignOut,
  children,
}: WorkspaceShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const labels = NAV_LABELS[language];
  const district = DISTRICTS.find((d) => d.id === profile.districtId) ?? DISTRICTS[0];

  const handleNav = (view: ViewId) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  const activeTitle =
    activeView === 'landing' || activeView === 'auth'
      ? 'Krishi Mithra'
      : labels[activeView];

  const navContent = (
    <div className="flex flex-col h-full">
      <div className="h-16 px-5 flex items-center justify-between border-b border-[#DCE2DA] dark:border-[#24302A] shrink-0">
        <button
          type="button"
          onClick={() => handleNav('landing')}
          className="font-display text-lg font-semibold tracking-tight text-[#17211B] dark:text-[#ECF1EE] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Krishi Mithra
        </button>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation menu"
          className="lg:hidden p-1.5 rounded-md text-[#55635A] dark:text-[#9AA89E] hover:bg-[#EEF1EC] dark:hover:bg-[#1C2621] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
        {WORKSPACE_GROUPS.map((group) => (
          <div key={group.title}>
            <p className="px-3 mb-2 text-xs font-medium text-[#647369] dark:text-[#86968C]">
              {group.title}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = VIEW_ICONS[item] ?? LayoutDashboard;
                const isActive = activeView === item;
                const label = item === 'landing' || item === 'auth' ? 'Home' : labels[item];
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleNav(item)}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#E6F2EA] dark:bg-[#1D3528] text-[#144A2D] dark:text-[#8BE0AE] font-medium'
                        : 'text-[#4B5950] dark:text-[#A9B7AE] hover:bg-[#EEF1EC] dark:hover:bg-[#18211C] hover:text-[#17211B] dark:hover:text-[#ECF1EE]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-[#DCE2DA] dark:border-[#24302A] p-4 shrink-0 space-y-3">
        <div className="text-xs leading-snug">
          <p className="font-medium text-[#17211B] dark:text-[#ECF1EE] truncate">
            {profile.name}
          </p>
          <p className="text-[#55635A] dark:text-[#9AA89E] truncate">
            {language === 'kn' ? district.nameKn : district.name} ·{' '}
            <span className="tabular-nums">{profile.farmSizeAcres}</span> ac
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sidebar-lang" className="sr-only">
            Language
          </label>
          <select
            id="sidebar-lang"
            value={language}
            onChange={(e) => onSelectLanguage(e.target.value as Language)}
            className="flex-1 py-1.5 px-2 text-xs font-medium rounded-md border border-[#DCE2DA] dark:border-[#2A3730] bg-white dark:bg-[#131A16] text-[#35443B] dark:text-[#C5D1C9]"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.native}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Cycle display theme"
            title={`Theme: ${theme}`}
            className="p-1.5 rounded-md border border-[#DCE2DA] dark:border-[#2A3730] text-[#35443B] dark:text-[#C5D1C9] hover:bg-[#EEF1EC] dark:hover:bg-[#1A241E] transition-colors shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F3EA] dark:bg-[#0E1411] text-[#1E1A15] dark:text-[#ECF1EE] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[256px] shrink-0 border-r border-[#E3DACB] dark:border-[#24302A] bg-[#FCF9F3] dark:bg-[#131A16] sticky top-0 h-screen">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[270px] max-w-[82vw] h-full bg-[#FCF9F3] dark:bg-[#131A16] border-r border-[#E3DACB] dark:border-[#24302A]">
            {navContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-16 border-b border-[#E3DACB] dark:border-[#24302A] bg-[#FCF9F3]/95 dark:bg-[#0E1411]/95 backdrop-blur-sm px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-[#35443B] dark:text-[#C5D1C9] hover:bg-[#EFE8DC] dark:hover:bg-[#1A241E] cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <button
                type="button"
                onClick={() => onNavigate('landing')}
                className="hidden sm:inline text-[#6A5A4D] dark:text-[#9AA89E] hover:text-[#261810] dark:hover:text-[#ECF1EE] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Krishi Mithra
              </button>
              <span className="hidden sm:inline text-[#B8A997] dark:text-[#55635A]" aria-hidden="true">
                /
              </span>
              <span className="font-semibold text-[#261810] dark:text-[#ECF1EE] truncate">
                {activeTitle}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {isDemo && (
              <button
                type="button"
                onClick={onExitDemo}
                className="hidden sm:inline px-3 py-1.5 text-xs font-medium rounded-lg border border-[#E5C97B] bg-[#FFF6DC] text-[#7A5200] hover:bg-[#FDEFC4] dark:border-[#5C4918] dark:bg-[#2B2311] dark:text-[#F0CB4E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Exit Demo
              </button>
            )}
            {!isDemo && (
              <button
                type="button"
                onClick={onSignOut}
                className="hidden sm:inline px-3 py-1.5 text-xs font-medium rounded-lg border border-[#DCE2DA] dark:border-[#2A3730] text-[#35443B] dark:text-[#C5D1C9] hover:border-[#B91C1C] hover:text-[#B91C1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Sign out
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('settings')}
              aria-label="Open Settings"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-[#DCE2DA] dark:border-[#2A3730] bg-white dark:bg-[#131A16] text-[#35443B] dark:text-[#C5D1C9] hover:border-[#1B5E3A] hover:text-[#1B5E3A] dark:hover:border-[#49B178] dark:hover:text-[#66D195] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">{labels.settings}</span>
            </button>
          </div>
        </header>

        {isDemo && (
          <div className="border-b border-[#EED693] dark:border-[#493B17] bg-[#FFF7DF] dark:bg-[#1E1A0F] px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3 text-xs text-[#6B4A00] dark:text-[#F0CB4E]">
            <p className="truncate">
              Demo mode · Sample data &amp; edits stay safely inside this browser.
            </p>
            <button
              type="button"
              onClick={onExitDemo}
              className="sm:hidden font-semibold underline shrink-0 cursor-pointer"
            >
              Exit
            </button>
          </div>
        )}
        {!isDemo && (
          <button
            type="button"
            onClick={onSignOut}
            className="sm:hidden border-b border-[#DCE2DA] dark:border-[#24302A] bg-white dark:bg-[#131A16] px-4 py-2 text-right text-xs text-[#55635A] dark:text-[#9AA89E]"
          >
            Sign out
          </button>
        )}

        <main className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {activeView !== 'dashboard' && (
            <div className="mb-5 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold rounded-xl border border-[#DCE2DA] dark:border-[#24302A] bg-white dark:bg-[#131A16] text-[#17211B] dark:text-[#ECF1EE] hover:border-[#1B5E3A] hover:bg-[#EAF5EC] dark:hover:border-[#49B178] dark:hover:bg-[#172C20] transition-colors cursor-pointer shadow-xs"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{language === 'kn' ? 'ಅವಲೋಕನಕ್ಕೆ ಹಿಂತಿರುಗಿ' : 'Back to Overview'}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('plan')}
                className={`text-xs font-semibold text-[#1B5E3A] dark:text-[#66D195] hover:underline cursor-pointer ${
                  activeView === 'plan' ? 'hidden' : 'inline-flex items-center gap-1'
                }`}
              >
                <span>{language === 'kn' ? 'ಸಕ್ರಿಯ ಬೆಳೆ ಯೋಜನೆ →' : 'Resume Active Plan →'}</span>
              </button>
            </div>
          )}
          <div key={activeView} className={`km-page-in ${activeView !== 'chat' ? 'pb-20' : ''}`}>
            {children}
          </div>
        </main>
      </div>

      {/* Floating Interactive Mithra Avatar after login/demo */}
      {activeView !== 'chat' && (
        <MithraFloatingAvatar
          language={language}
          farmerName={profile.name}
          activeCropName={activeCropName}
          showGreetingOnHome={activeView === 'dashboard'}
          onNavigate={onNavigate}
        />
      )}
    </div>
  );
}
