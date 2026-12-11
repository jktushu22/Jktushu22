import { EDUCATION_LIST } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="bg-light-surface-container-low border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="font-label text-[12px] tracking-[0.8px] uppercase font-semibold text-accent-text">
              Academic Foundation
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-medium text-deep-navy mt-1 text-balance">
              Education
            </h2>
          </div>
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant max-w-md">
            A progression from analytical science studies to business administration and strategic leadership in Khulna.
          </p>
        </div>

        <div className="flex flex-col divide-y divide-light-outline-variant border-t border-b border-light-outline-variant">
          {EDUCATION_LIST.map((edu) => (
            <article
              key={edu.institution}
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
            >
              <div className="md:col-span-3">
                <span className="font-label text-[12px] tracking-[0.8px] uppercase font-semibold text-accent-text tabular-nums">
                  {edu.period}
                </span>
              </div>
              <div className="md:col-span-6">
                <h3 className="font-headline text-[22px] leading-[30px] font-medium text-deep-navy">
                  {edu.institution}
                </h3>
                <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant mt-1">
                  {edu.degree}
                </p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <span className="font-headline text-[28px] leading-[36px] font-medium text-deep-navy tabular-nums">
                  {edu.score}
                </span>
                <span className="font-body text-[13px] leading-[20px] text-light-on-surface-variant tabular-nums ml-1">
                  {edu.scale}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
