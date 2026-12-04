import { useEffect, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HooksSection } from './components/HooksSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SitemapSection } from './components/SitemapSection';
import { WritingSection } from './components/WritingSection';

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#171615]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-[#D40016] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />

      <main id="main-content" className="flex-1">
        <HeroSection onOpenCommandPalette={() => setCommandOpen(true)} />
        <ProjectsSection />
        <ExperienceSection />
        <WritingSection />
        <HooksSection />
        <SitemapSection />
      </main>

      <Footer onOpenCommandPalette={() => setCommandOpen(true)} />

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}
