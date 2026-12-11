import { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onOpenCv: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'volunteering', label: 'Volunteering' },
  { id: 'portfolio', label: 'Portfolio' },
];

export function Navbar({ activeSection, onOpenCv }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title */}
        <a
          href="#home"
          className="font-headline text-[22px] leading-[30px] font-medium text-deep-navy tracking-tight whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-deep-navy rounded-sm"
        >
          Jariat Kabir Tushi
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`font-label text-[12px] tracking-[0.8px] font-semibold pb-1 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-deep-navy rounded-sm ${
                  isActive
                    ? 'text-deep-navy border-deep-navy'
                    : 'text-light-on-surface-variant hover:text-deep-navy border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCv}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-deep-navy/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-navy transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-label text-[13px] tracking-[0.5px] font-semibold">Download CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant text-deep-navy bg-light-surface-container-lowest hover:border-muted-gold transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-low px-6 py-6"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            <a
              href="#home"
              onClick={() => setMobileOpen(false)}
              className="font-title text-[16px] font-semibold text-deep-navy py-2"
            >
              Home
            </a>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="font-title text-[16px] font-semibold text-light-on-surface-variant hover:text-deep-navy py-2"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="font-title text-[16px] font-semibold text-light-on-surface-variant hover:text-deep-navy py-2"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCv();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-light-primary text-light-on-primary font-label text-[13px] font-semibold cursor-pointer"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Download CV</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
