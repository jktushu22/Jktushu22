import { BarChart3, FileEdit, Sparkles, Users } from 'lucide-react';
import { WHAT_DRIVES_ME } from '../data/portfolioData';

function DriveIcon({ name }: { name: 'analytics' | 'styler' | 'diversity' | 'edit' }) {
  const cls = 'w-5 h-5 text-deep-navy mt-0.5 shrink-0';
  switch (name) {
    case 'analytics':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'styler':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'diversity':
      return <Users className={cls} aria-hidden="true" />;
    case 'edit':
      return <FileEdit className={cls} aria-hidden="true" />;
  }
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-24 border-b border-light-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-4 flex flex-col gap-2">
          <span className="font-label text-[12px] tracking-[0.8px] uppercase font-semibold text-accent-text">
            About Me
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-medium text-deep-navy text-balance">
            Beyond the Resume.
          </h2>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <p className="font-body text-[16px] leading-[27px] text-light-on-surface text-pretty">
              My academic journey began in the sciences, where I developed a disciplined, analytical approach to
              problem-solving. Transitioning into Business Administration at NUBTK allowed me to channel that analytical
              foundation toward strategy, marketing, and organizational leadership.
            </p>
            <p className="font-body text-[16px] leading-[27px] text-light-on-surface-variant text-pretty">
              Outside the classroom, I actively engage with youth organizations and community initiatives—hosting
              seminars, coordinating campus outreach, and supporting social impact drives. Alongside leadership, I
              explore digital storytelling, social media management, and self-taught garment construction as stepping
              stones toward fashion entrepreneurship.
            </p>
          </div>

          {/* Personal Statement Pull-Quote */}
          <blockquote className="p-6 lg:p-8 bg-light-secondary-container/45 border border-light-outline-variant rounded">
            <p className="font-headline italic text-[24px] leading-[34px] md:text-[28px] md:leading-[36px] font-medium text-deep-navy text-balance">
              “I believe that creativity gives ideas their identity, while strategy gives them direction.”
            </p>
          </blockquote>

          {/* What Drives Me */}
          <div className="pt-4">
            <h3 className="font-label text-[12px] tracking-[0.8px] uppercase font-semibold text-accent-text mb-4">
              What Drives Me
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              {WHAT_DRIVES_ME.map((item) => (
                <div
                  key={item.title}
                  className="p-6 bg-light-surface-container-low border border-light-outline-variant rounded flex items-start gap-4"
                >
                  <DriveIcon name={item.iconName} />
                  <div>
                    <h4 className="font-title text-[16px] leading-[24px] font-semibold text-deep-navy">
                      {item.title}
                    </h4>
                    <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
