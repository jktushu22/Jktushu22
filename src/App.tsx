import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CvModal } from './components/CvModal';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { SkillsAndFutureSection } from './components/SkillsAndFutureSection';
import { VolunteeringSection } from './components/VolunteeringSection';
import { CONTACT_INFO } from './data/portfolioData';

const OBSERVED_SECTION_IDS = [
  'home',
  'about',
  'education',
  'experience',
  'volunteering',
  'portfolio',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [cvModalOpen, setCvModalOpen] = useState(false);

  useEffect(() => {
    const sections = OBSERVED_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar activeSection={activeSection} onOpenCv={() => setCvModalOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <ExperienceSection />
        <VolunteeringSection />
        <PortfolioSection />
        <SkillsAndFutureSection />
        <ContactSection />
      </main>

      <footer className="border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-headline text-[20px] leading-[28px] font-medium text-deep-navy">
              Jariat Kabir Tushi
            </p>
            <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant mt-1">
              Curious Mind. Creative Vision. Strategic Ambition.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-[12px] tracking-[0.8px] font-semibold text-deep-navy hover:text-accent-text transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              LinkedIn
            </a>
            <a
              href="#home"
              className="font-label text-[12px] tracking-[0.8px] font-semibold text-light-on-surface-variant hover:text-deep-navy transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Back to Top
            </a>
          </div>
        </div>
      </footer>

      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
