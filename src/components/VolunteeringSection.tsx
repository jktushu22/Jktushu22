import { VOLUNTEERING_LIST } from '../data/portfolioData';

export function VolunteeringSection() {
  return (
    <section id="volunteering" className="bg-light-surface-container-low border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-4 flex flex-col gap-2">
            <span className="font-label text-[12px] tracking-[0.8px] uppercase font-semibold text-accent-text">
              Volunteering &amp; Social Impact
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-medium text-deep-navy text-balance">
              Small Actions. Meaningful Impact.
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant mt-2">
              Community engagement grounded in teamwork, coordination, and showing up where support is needed.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
            {VOLUNTEERING_LIST.map((item) => (
              <article
                key={item.organization}
                className="p-6 bg-light-surface-container-lowest border border-light-outline-variant rounded flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="font-label text-[11px] tracking-[1px] uppercase font-semibold text-accent-text tabular-nums">
                    {item.tag}
                  </span>
                  <h3 className="font-headline text-[22px] leading-[30px] font-medium text-deep-navy mt-1">
                    {item.organization}
                  </h3>
                  {item.points.length === 1 ? (
                    <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant mt-2">
                      {item.points[0]}
                    </p>
                  ) : (
                    <ul className="mt-2 flex flex-col gap-1.5 font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                      {item.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <span className="text-accent-text mt-0.5" aria-hidden="true">
                            ·
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
