import { Camera, Globe, GraduationCap, Megaphone, Users } from 'lucide-react';
import { EXPERIENCE_LIST, ExperienceItem } from '../data/portfolioData';

function RoleIcon({ name }: { name: ExperienceItem['iconName'] }) {
  const cls = 'w-5 h-5 text-deep-navy shrink-0';
  switch (name) {
    case 'campaign':
      return <Megaphone className={cls} aria-hidden="true" />;
    case 'public':
      return <Globe className={cls} aria-hidden="true" />;
    case 'school':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'groups':
      return <Users className={cls} aria-hidden="true" />;
    case 'camera':
      return <Camera className={cls} aria-hidden="true" />;
  }
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-24 border-b border-light-outline-variant"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <span className="font-label text-[12px] tracking-[0.8px] uppercase font-semibold text-accent-text">
            Roles &amp; Contributions
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-medium text-deep-navy mt-1 text-balance">
            Experience &amp; Leadership
          </h2>
        </div>
        <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant max-w-md">
          Hands-on roles across student outreach, media coordination, campus representation, and digital page management.
        </p>
      </div>

      {/* 6-col editorial grid so 2 + 3 cards balance with zero trailing empty cells */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6 items-stretch">
        {EXPERIENCE_LIST.map((item) => (
          <article
            key={`${item.organization}-${item.role}`}
            className={`${
              item.colSpan === 'half' ? 'md:col-span-3' : 'md:col-span-2'
            } h-full flex flex-col justify-between p-6 bg-light-surface-container-lowest border border-light-outline-variant rounded hover:border-muted-gold transition-colors duration-150`}
          >
            <div>
              <header className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-headline text-[22px] leading-[30px] font-medium text-deep-navy">
                    {item.organization}
                  </h3>
                  <p className="font-label text-[12px] tracking-[0.8px] font-semibold text-accent-text mt-1">
                    {item.role}
                  </p>
                </div>
                <RoleIcon name={item.iconName} />
              </header>
              <ul className="flex flex-col gap-2 font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="text-accent-text mt-0.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
            <footer className="mt-6 pt-4 border-t border-light-outline-variant/60">
              <span className="font-label text-[11px] tracking-[1px] font-semibold text-light-on-surface-variant uppercase">
                {item.category}
              </span>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
