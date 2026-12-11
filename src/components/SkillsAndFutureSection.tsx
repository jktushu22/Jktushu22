import { FUTURE_INTERESTS, SKILL_GROUPS } from '../data/portfolioData';

export function SkillsAndFutureSection() {
  return (
    <>
      {/* Skills & Expertise */}
      <section id="skills" className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="mb-12">
            <span className="font-label text-[12px] tracking-[0.8px] uppercase font-semibold text-accent-text">
              Capabilities
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-medium text-deep-navy mt-1 text-balance">
              Skills &amp; Expertise
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="p-6 bg-light-surface-container-lowest border border-light-outline-variant rounded"
              >
                <h3 className="font-headline text-[22px] leading-[30px] font-medium text-deep-navy pb-4 border-b border-light-outline-variant">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5 font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                  {group.items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interests & Future Direction */}
      <section id="future" className="bg-deep-navy text-light-on-primary">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-label text-[12px] tracking-[0.8px] uppercase font-semibold text-soft-beige">
                Looking Ahead
              </span>
              <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-medium text-light-on-primary text-balance">
                Curious About What&apos;s Next.
              </h2>
              <p className="font-body text-[16px] leading-[27px] text-soft-beige text-pretty">
                “I&apos;m continuously exploring opportunities to learn, collaborate, create, and turn ideas into
                meaningful projects.”
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-wrap gap-3 items-center">
              {FUTURE_INTERESTS.map((interest) => (
                <span
                  key={interest}
                  className="px-4 py-2 rounded border border-soft-beige/40 font-body text-[15px] leading-[24px] text-warm-ivory"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
