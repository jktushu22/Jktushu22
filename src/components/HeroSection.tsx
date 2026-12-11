import { useState } from 'react';
import { ArrowDown, ArrowRight, User } from 'lucide-react';
import { HERO_PORTRAIT } from '../data/portfolioData';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="max-w-6xl mx-auto px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-light-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col justify-center gap-6">
          <div className="flex flex-col gap-3">
            <p className="font-label text-[12px] leading-[18px] tracking-[0.8px] uppercase font-semibold text-accent-text">
              Curious Mind · Creative Vision · Strategic Ambition
            </p>
            <h1 className="font-display text-[36px] leading-[42px] md:text-[56px] md:leading-[62px] tracking-[-0.5px] md:tracking-[-1px] font-semibold text-deep-navy text-balance">
              Hello, I&apos;m Jariat.
            </h1>
            <p className="font-headline italic text-[22px] leading-[30px] font-medium text-deep-navy/90 text-balance">
              Building ideas at the intersection of business, creativity, and meaningful impact.
            </p>
          </div>

          <div className="py-3 border-y border-light-outline-variant/80">
            <p className="font-label text-[13px] leading-[20px] tracking-[0.4px] font-semibold text-deep-navy">
              Business Student · Leadership &amp; Community Engagement · Digital Content Creator · Aspiring Entrepreneur
            </p>
          </div>

          <p className="font-body text-[16px] leading-[27px] text-light-on-surface-variant max-w-prose text-pretty">
            I&apos;m a Business Administration student, youth volunteer, and creative enthusiast passionate about
            entrepreneurship, strategic communication, digital storytelling, and the fashion industry. I enjoy bringing
            ideas to life, connecting with people, and exploring opportunities that combine creativity with business
            thinking.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#about"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded bg-light-primary text-light-on-primary hover:bg-deep-navy/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-navy transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span className="font-label text-[13px] tracking-[0.5px] font-semibold">Explore My Journey</span>
            </a>

            <a
              href="#experience"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded border border-deep-navy text-deep-navy bg-transparent hover:bg-light-secondary-container/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-navy transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span className="font-label text-[13px] tracking-[0.5px] font-semibold">View My Experience</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-2 py-3.5 font-label text-[13px] tracking-[0.5px] font-semibold text-deep-navy hover:text-accent-text transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Let&apos;s Connect</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Column: Uploaded Portrait */}
        <div className="lg:col-span-5 flex items-center">
          <figure className="relative w-full max-w-md mx-auto lg:max-w-none">
            <div className="p-4 bg-light-surface-container-low border border-light-outline-variant rounded">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-sm bg-light-secondary-container/30 flex items-center justify-center">
                {!imgError ? (
                  <img
                    src={HERO_PORTRAIT.src}
                    alt={HERO_PORTRAIT.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-light-surface-container">
                    <User className="w-10 h-10 text-accent-text" aria-hidden="true" />
                    <span className="font-headline text-lg text-deep-navy">{HERO_PORTRAIT.captionName}</span>
                    <span className="font-body text-xs text-light-on-surface-variant">{HERO_PORTRAIT.captionLocation}</span>
                  </div>
                )}
              </div>
              <figcaption className="mt-4 flex items-center justify-between gap-2">
                <span className="font-label text-[12px] tracking-[0.8px] font-semibold text-deep-navy">
                  {HERO_PORTRAIT.captionName}
                </span>
                <span className="font-body text-[13px] text-light-on-surface-variant">
                  {HERO_PORTRAIT.captionLocation}
                </span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-light-outline-variant/60 pt-6">
        <span className="font-body text-[13px] text-light-on-surface-variant">
          BBA Candidate · Northern University of Business and Technology Khulna
        </span>
        <a
          href="#about"
          className="inline-flex items-center gap-1.5 font-label text-[12px] tracking-[0.8px] font-semibold text-accent-text hover:text-deep-navy transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          <span>Scroll to Explore</span>
          <ArrowDown className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
