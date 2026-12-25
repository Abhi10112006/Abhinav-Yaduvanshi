import { MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import { GlassSurfaceProvider, type GlassSurface } from '@/components/liquid-glass';
import { GlassToaster } from '@/components/liquid-glass/glass-toast';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IdeasContactSection } from './components/IdeasContactSection';
import { M3WavyDivider } from './components/M3WavyProgress';
import { Navbar } from './components/Navbar';
import { ProjectDetailDialog } from './components/ProjectDetailDialog';
import { ProjectsSection } from './components/ProjectsSection';
import type { ProjectItem } from './data/profile';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('abhinav-theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [globalSurface, setGlobalSurface] = useState<GlassSurface>('liquid');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [pitchTarget, setPitchTarget] = useState<string | undefined>(undefined);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    try {
      localStorage.setItem('abhinav-theme', theme);
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'dark' ? '#090B11' : '#F4F5FA');
      }
    } catch {
      // Ignore storage errors
    }
    const timer = window.setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 60);
    return () => window.clearTimeout(timer);
  }, [theme]);

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handlePitchForProject(projectName: string) {
    setPitchTarget(projectName);
    scrollTo('ideas');
  }

  return (
    <MotionConfig reducedMotion="user">
      <GlassSurfaceProvider surface={globalSurface}>
        <div className="min-h-dvh bg-[var(--background)] text-[var(--foreground)]">
          <Navbar
            theme={theme}
            onToggleTheme={(isDark) => setTheme(isDark ? 'dark' : 'light')}
            onPitchIdea={() => {
              setPitchTarget('New Project');
              scrollTo('ideas');
            }}
          />

          <main>
            <HeroSection
              onExploreProjects={() => scrollTo('projects')}
              onPitchIdea={() => {
                setPitchTarget('New Project');
                scrollTo('ideas');
              }}
            />

            <div className="mx-auto max-w-6xl px-3 sm:px-6">
              <M3WavyDivider accentHex="#3291FF" height={20} amplitude={3.2} />
            </div>

            <ProjectsSection
              onInspectProject={setSelectedProject}
              onPitchForProject={handlePitchForProject}
            />

            <div className="mx-auto max-w-6xl px-3 sm:px-6">
              <M3WavyDivider accentHex="#FF6B4A" height={20} amplitude={3.2} />
            </div>

            <AboutSection
              theme={theme}
              globalSurface={globalSurface}
              onChangeSurface={setGlobalSurface}
            />

            <div className="mx-auto max-w-6xl px-3 sm:px-6">
              <M3WavyDivider accentHex="#10B981" height={20} amplitude={3.2} />
            </div>

            <IdeasContactSection preselectedTarget={pitchTarget} />
          </main>

          <Footer />

          <ProjectDetailDialog
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onPitchIdea={handlePitchForProject}
          />

          <GlassToaster title="Abhinav · Updates" side="top" align="end" offset={78} tint={0.84} />
        </div>
      </GlassSurfaceProvider>
    </MotionConfig>
  );
}
