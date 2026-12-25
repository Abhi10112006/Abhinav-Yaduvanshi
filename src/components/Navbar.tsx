import { Compass, FolderKanban, Home, Lightbulb, Moon, Sparkles, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  GlassButton,
  GlassTabs,
  type GlassTabOption,
} from '@/components/liquid-glass';
import { GlassTabBar, type GlassTabBarItem } from '@/components/liquid-glass/glass-tab-bar';
import { Switch } from '@/components/liquid-glass/controls/Switch';
import { PROFILE } from '@/data/profile';

export type NavSectionId = 'home' | 'projects' | 'about' | 'ideas';

const DESKTOP_TABS: readonly GlassTabOption<NavSectionId>[] = [
  { value: 'home', label: 'Home' },
  { value: 'projects', label: 'Projects' },
  { value: 'about', label: 'About' },
  { value: 'ideas', label: 'Ideas' },
];

const MOBILE_TAB_ITEMS: readonly GlassTabBarItem<NavSectionId>[] = [
  { value: 'home', label: 'Home', icon: <Home /> },
  { value: 'projects', label: 'Work', icon: <FolderKanban /> },
  { value: 'about', label: 'About', icon: <Compass /> },
  { value: 'ideas', label: 'Ideas', icon: <Lightbulb /> },
];

export function Navbar({
  theme,
  onToggleTheme,
  onPitchIdea,
}: {
  theme: 'light' | 'dark';
  onToggleTheme: (nextDark: boolean) => void;
  onPitchIdea: () => void;
}) {
  const [active, setActive] = useState<NavSectionId>('home');

  useEffect(() => {
    const ids: NavSectionId[] = ['home', 'projects', 'about', 'ideas'];

    const syncActive = () => {
      const probe = 150;
      let current: NavSectionId = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probe && rect.bottom > probe) {
          current = id;
          break;
        }
      }
      setActive(current);
    };

    syncActive();
    window.addEventListener('scroll', syncActive, { passive: true });
    return () => window.removeEventListener('scroll', syncActive);
  }, []);

  function navigateTo(section: NavSectionId) {
    setActive(section);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <>
      {/* Desktop & Mobile Top Bar — WebGL2 Liquid Glass Controls */}
      <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border border-[var(--border)] bg-[var(--background)]/80 px-2.5 py-1.5 sm:px-3 sm:py-2 backdrop-blur-xl shadow-[0_10px_34px_rgba(0,0,0,0.08)] dark:shadow-[0_14px_38px_rgba(0,0,0,0.45)] pointer-events-auto">
          {/* Identity Mark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home');
            }}
            className="flex items-center gap-2 pl-0.5 pr-1 sm:pr-2 rounded-full transition-opacity hover:opacity-90 shrink-0"
          >
            <img
              src={PROFILE.avatarSmall}
              alt="Abhinav A logo"
              className="size-8 rounded-full bg-white object-contain p-0.5 ring-1 ring-black/10 dark:ring-white/20"
              width={32}
              height={32}
            />
            <span className="font-display text-sm font-bold tracking-tight text-[var(--foreground)] whitespace-nowrap">
              Abhinav
            </span>
            <span className="hidden sm:inline-flex items-center rounded-full bg-[var(--m3-primary-container)] px-2.5 py-0.5 text-[11px] font-mono-tabular font-semibold text-[var(--m3-on-primary-container)]">
              20
            </span>
          </a>

          {/* Desktop Traveling-Lens WebGL2 GlassTabs */}
          <div className="hidden md:flex items-center shrink-0">
            <GlassTabs
              aria-label="Primary sections"
              size="sm"
              value={active}
              onValueChange={navigateTo}
              options={DESKTOP_TABS}
            />
          </div>

          {/* Right Controls: Theme Switch (label="" removes default "Notifications") + Primary Glass Action */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1 rounded-full px-1 sm:px-2 py-0.5 text-[var(--muted-foreground)]">
              <Sun className="size-3.5 hidden sm:block" aria-hidden="true" />
              <Switch
                label=""
                aria-label="Toggle dark cosmic mode"
                checked={theme === 'dark'}
                onChange={onToggleTheme}
                theme={theme}
                size="sm"
                color="#3291FF"
              />
              <Moon className="size-3.5 hidden sm:block" aria-hidden="true" />
            </div>

            <GlassButton
              size="sm"
              material="tinted"
              tempo="quick"
              icon={<Sparkles />}
              onClick={onPitchIdea}
              className="bg-[#2563EB] text-white"
            >
              Pitch Idea
            </GlassButton>
          </div>
        </div>
      </header>

      {/* Mobile Floating Bottom WebGL2 GlassTabBar (drag-stretchable M3/iOS26 dock) */}
      <div className="md:hidden fixed bottom-3 left-0 right-0 z-40 flex justify-center px-3 pointer-events-none">
        <GlassTabBar
          aria-label="Mobile sections"
          value={active}
          onValueChange={navigateTo}
          items={MOBILE_TAB_ITEMS}
          live
          className="pointer-events-auto w-[min(22rem,calc(100vw-1.5rem))] [--tab-bar-accent:#3291FF]"
        />
      </div>
    </>
  );
}
