import { useEffect, useState } from 'react';
import { ArrowUpRight, Film, Palette, Scissors, Sparkles, X } from 'lucide-react';
import {
  ARCHIVE_STUDIES,
  ArchiveStudy,
  PORTFOLIO_PILLARS,
  PortfolioCategory,
  PortfolioPillar,
} from '../data/portfolioData';

const FILTER_TABS: { id: PortfolioCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fashion', label: 'Fashion & Design' },
  { id: 'content', label: 'Digital Content' },
  { id: 'branding', label: 'Branding' },
];

function ArchiveIcon({ name }: { name: ArchiveStudy['iconName'] }) {
  const cls = 'w-5 h-5 text-accent-text';
  switch (name) {
    case 'garment':
      return <Scissors className={cls} aria-hidden="true" />;
    case 'video':
      return <Film className={cls} aria-hidden="true" />;
    case 'palette':
      return <Palette className={cls} aria-hidden="true" />;
  }
}

export function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('all');
  const [selectedPillar, setSelectedPillar] = useState<PortfolioPillar | null>(null);
  const [selectedArchive, setSelectedArchive] = useState<ArchiveStudy | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visiblePillars =
    activeFilter === 'all'
      ? PORTFOLIO_PILLARS
      : PORTFOLIO_PILLARS.filter((pillar) => pillar.category === activeFilter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPillar(null);
        setSelectedArchive(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="portfolio"
      className="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-24 border-b border-light-outline-variant"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <span className="font-label text-[12px] tracking-[0.8px] uppercase font-semibold text-accent-text">
            Creative Portfolio
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-medium text-deep-navy mt-1 text-balance">
            Where Business Meets Creativity.
          </h2>
        </div>

        {/* Interactive Category Filter */}
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-light-surface-container-low border border-light-outline-variant rounded-md"
          role="tablist"
          aria-label="Filter creative pillars"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded font-label text-[12px] tracking-[0.5px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-deep-navy'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Core Creative Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {visiblePillars.map((pillar) => {
          const isImgBroken = Boolean(brokenImages[pillar.id]);
          return (
            <article
              key={pillar.id}
              className="h-full flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden hover:border-muted-gold transition-colors duration-150 group"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container-low">
                {!isImgBroken ? (
                  <img
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenImages((prev) => ({
                        ...prev,
                        [pillar.id]: true,
                      }))
                    }
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center bg-light-surface-container">
                    <Sparkles className="w-7 h-7 text-accent-text" aria-hidden="true" />
                    <span className="font-headline text-lg text-deep-navy">{pillar.title}</span>
                  </div>
                )}
              </div>

              <header className="px-6 pt-6 pb-2">
                <p className="font-label text-[11px] tracking-[1px] uppercase font-semibold text-accent-text">
                  {pillar.kicker}
                </p>
                <h3 className="font-headline text-[22px] leading-[30px] font-medium text-deep-navy mt-1">
                  {pillar.title}
                </h3>
              </header>

              <div className="px-6 pb-4 flex-1">
                <ul className="flex flex-col gap-1.5 font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                  {pillar.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span className="text-accent-text mt-0.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <footer className="px-6 py-4 border-t border-light-outline-variant/60 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedPillar(pillar)}
                  className="inline-flex items-center gap-1.5 font-label text-[12px] tracking-[0.6px] font-semibold text-deep-navy hover:text-accent-text transition-colors duration-150 cursor-pointer"
                >
                  <span>View Creative Focus</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </footer>
            </article>
          );
        })}
      </div>

      {/* Personal Archive & Upcoming Works */}
      <div className="mt-14 pt-10 border-t border-light-outline-variant">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h3 className="font-headline text-[22px] leading-[30px] font-medium text-deep-navy">
              Personal Archive &amp; Upcoming Works
            </h3>
            <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant">
              Dedicated gallery collections for garment photography, video reels, and brand concept studies.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {ARCHIVE_STUDIES.map((study) => (
            <button
              key={study.id}
              type="button"
              onClick={() => setSelectedArchive(study)}
              className="text-left p-6 border border-dashed border-muted-gold bg-light-surface-container-low/60 hover:bg-light-surface-container-low hover:border-deep-navy rounded flex flex-col items-start justify-between min-h-40 transition-colors duration-150 cursor-pointer"
            >
              <div className="w-full flex items-center justify-between gap-2">
                <ArchiveIcon name={study.iconName} />
                <span className="font-label text-[11px] tracking-[0.8px] uppercase font-semibold text-accent-text">
                  {study.status}
                </span>
              </div>
              <div className="mt-4">
                <p className="font-title text-[16px] leading-[24px] font-semibold text-deep-navy">
                  {study.title}
                </p>
                <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant mt-1">
                  {study.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Creative Pillar Lightbox Modal */}
      {selectedPillar && (
        <div
          className="fixed inset-0 z-50 bg-deep-navy/45 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pillar-modal-title"
          onClick={() => setSelectedPillar(null)}
        >
          <div
            className="max-w-2xl w-full bg-light-surface border border-light-outline-variant rounded overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] w-full bg-light-surface-container-low overflow-hidden">
              {!brokenImages[selectedPillar.id] ? (
                <img
                  src={selectedPillar.image}
                  alt={selectedPillar.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-light-surface-container">
                  <Sparkles className="w-8 h-8 text-accent-text" aria-hidden="true" />
                </div>
              )}
            </div>
            <div className="p-6 sm:p-8 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-label text-[11px] tracking-[1px] uppercase font-semibold text-accent-text">
                    {selectedPillar.kicker}
                  </p>
                  <h3 id="pillar-modal-title" className="font-headline text-[26px] leading-[34px] font-medium text-deep-navy mt-1">
                    {selectedPillar.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPillar(null)}
                  aria-label="Close detail view"
                  className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant text-deep-navy hover:border-muted-gold cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface">
                {selectedPillar.focusSummary}
              </p>
              <div className="pt-2 border-t border-light-outline-variant">
                <p className="font-label text-[12px] tracking-[0.8px] uppercase font-semibold text-accent-text mb-2">
                  Key Focus Areas
                </p>
                <ul className="flex flex-col gap-1.5 font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                  {selectedPillar.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-accent-text" aria-hidden="true">
                        ·
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Archive Collection Study Modal */}
      {selectedArchive && (
        <div
          className="fixed inset-0 z-50 bg-deep-navy/45 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="archive-modal-title"
          onClick={() => setSelectedArchive(null)}
        >
          <div
            className="max-w-lg w-full bg-light-surface border border-light-outline-variant rounded p-6 sm:p-8 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-label text-[11px] tracking-[1px] uppercase font-semibold text-accent-text">
                  Personal Archive · {selectedArchive.status}
                </p>
                <h3 id="archive-modal-title" className="font-headline text-[24px] leading-[32px] font-medium text-deep-navy mt-1">
                  {selectedArchive.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArchive(null)}
                aria-label="Close archive preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant text-deep-navy hover:border-muted-gold cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
              {selectedArchive.description}
            </p>
            <div className="pt-3 border-t border-light-outline-variant">
              <p className="font-label text-[12px] tracking-[0.8px] uppercase font-semibold text-accent-text mb-2">
                Planned Collection Entries
              </p>
              <ul className="flex flex-col gap-1.5 font-body text-[14px] leading-[22px] text-light-on-surface">
                {selectedArchive.plannedItems.map((entry) => (
                  <li key={entry} className="flex items-start gap-2">
                    <span className="text-accent-text" aria-hidden="true">
                      ·
                    </span>
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
