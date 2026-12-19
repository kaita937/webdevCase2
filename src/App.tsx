import { useMemo } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ContactSection } from './components/sections/ContactSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { FeaturedResearchSection } from './components/sections/FeaturedResearchSection';
import { HeroSection } from './components/sections/HeroSection';
import { HonorsSection } from './components/sections/HonorsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ParticleBackground } from './components/ui/ParticleBackground';
import { NAV_ITEMS } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="relative min-h-screen bg-[var(--nb-bg)] text-[var(--nb-ink)]">
      <ParticleBackground />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[var(--nb-primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white brutalist-border brutalist-shadow"
      >
        Lewati ke konten utama
      </a>

      <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <ExperienceSection />
        <FeaturedResearchSection />
        <section
          id="proyek-keahlian"
          aria-label="Proyek & Keahlian"
          className="grid grid-cols-1 border-b-4 border-[var(--nb-border)] lg:grid-cols-2"
        >
          <ProjectsSection />
          <SkillsSection />
        </section>
        <HonorsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
