import React, {useState} from 'react';
import {Instagram, Compass, Mail, Globe} from 'lucide-react';
import {HERO_SLIDES} from '../data/studioData';
import {ArchitecturalImage} from './ArchitecturalVisuals';

interface HeroSectionProps {
  onLearnMore: () => void;
  onBookConsultation: () => void;
  onInspectPortfolio: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onLearnMore,
  onBookConsultation,
  onInspectPortfolio,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentSlide = HERO_SLIDES[activeIndex];

  const handleCycleSlide = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="hero"
      aria-label="ATELIER MAISONNE Interior Architecture"
      className="relative w-full overflow-hidden surface-plaster"
    >
      {/* DESKTOP & TABLET COMPOSITION (>= 768px): Full-bleed atmospheric canvas with seamless directional scrim */}
      <div className="hidden md:flex relative min-h-[700px] lg:min-h-[760px] flex-col justify-between">
        {/* Full-bleed hero interior photograph */}
        <ArchitecturalImage
          src={currentSlide.mainImage}
          alt={currentSlide.mainImageAlt}
          priority
          label={currentSlide.studyLabel}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${currentSlide.imageFocusClass}`}
        />

        {/* Seamless atmospheric scrims so typography and header remain crisp without a hard split seam */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#18191b]/92 via-[#18191b]/55 to-[#18191b]/20" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18191b]/90 via-transparent to-[#18191b]/70" />

        {/* Subtle vertical architectural hairlines */}
        <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1380px] hidden lg:grid grid-cols-12">
          <div className="col-span-4 border-r border-white/[0.06]" />
          <div className="col-span-4 border-r border-white/[0.05]" />
          <div className="col-span-4" />
        </div>

        {/* Top spacer clearing the overlaid 80px Navbar */}
        <div className="relative z-20 h-24 shrink-0" />

        {/* Main Hero Editorial Lockup + Slide Switcher */}
        <div className="relative z-20 mx-auto w-full max-w-[1380px] px-8 lg:px-14 py-10 lg:py-14 flex items-end justify-between gap-10">
          <div className="max-w-[540px]">
            <p className="font-serif text-xl lg:text-2xl text-[#d6d7da] tracking-wide mb-1.5">
              {currentSlide.kicker}
            </p>

            <h1 className="font-serif text-[76px] lg:text-[104px] xl:text-[116px] leading-[0.92] tracking-[0.02em] font-normal text-white select-none">
              {currentSlide.headline}
            </h1>

            <p className="mt-6 max-w-[360px] text-[14px] leading-[1.65] text-[#d5d7db]">
              {currentSlide.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onLearnMore}
                className="px-7 py-2.5 bg-white text-[#1c1d1f] text-[13px] font-medium rounded-[2px] hover:bg-[#e5e6e8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Learn more
              </button>

              <button
                type="button"
                onClick={onBookConsultation}
                className="px-6 py-2.5 border border-white/30 bg-[#18191b]/40 text-white text-[13px] rounded-[2px] hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Book Consultation
              </button>

              <div className="flex items-center gap-3 text-[#b4b6bb] pl-1">
                <button
                  type="button"
                  onClick={onInspectPortfolio}
                  aria-label="Instagram @atelier.maisonne"
                  title="Instagram @atelier.maisonne"
                  className="p-1.5 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  <Instagram className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={onInspectPortfolio}
                  aria-label="View residential monographs"
                  title="View residential monographs"
                  className="p-1.5 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  <Compass className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={onBookConsultation}
                  aria-label="Email hello@ateliermaisonne.com"
                  title="Email hello@ateliermaisonne.com"
                  className="p-1.5 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={onLearnMore}
                  aria-label="Chelsea, London studio"
                  title="Chelsea, London studio"
                  className="p-1.5 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  <Globe className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>

          {/* Right-Aligned Perspective Counter & Label */}
          <div className="shrink-0 text-right pb-2">
            <button
              type="button"
              onClick={handleCycleSlide}
              aria-label={`Switch hero perspective, currently ${currentSlide.indexLabel}`}
              className="group inline-flex items-center gap-3 text-white/95 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className="inline-block w-14 h-px bg-white/70 group-hover:w-20 transition-all duration-200" />
              <span className="font-serif text-xl tracking-wider tabular-nums">
                {currentSlide.indexLabel}
              </span>
            </button>
            <p className="mt-2 text-[11.5px] tracking-wide text-[#c5c7cc]">
              {currentSlide.studyLabel}
            </p>
          </div>
        </div>

        {/* Bottom Translucent Glass Architectural Strip aligned to grid */}
        <div className="relative z-20 mx-auto w-full max-w-[1380px] px-8 lg:px-14 pb-8">
          <div className="bg-[#1e1f22]/75 backdrop-blur-md border border-white/15 px-6 lg:px-10 py-6">
            <div className="grid grid-cols-12 gap-6 lg:gap-10 items-start">
              <p className="col-span-12 lg:col-span-6 text-[12.5px] leading-[1.65] text-[#d5d7db]">
                {currentSlide.leadNote}
              </p>
              {currentSlide.pillars.map((pillar) => (
                <div key={pillar.title} className="col-span-6 lg:col-span-3">
                  <h2 className="text-[13px] font-medium text-white mb-1">{pillar.title}</h2>
                  <p className="text-[12px] leading-[1.55] text-[#b8babf]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE COMPOSITION (< 768px): Clean stacked editorial layout replacing cramped 50/50 split */}
      <div className="md:hidden pb-10">
        {/* Clean Full-Width 16:10 Hero Photograph */}
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#141517]">
          <ArchitecturalImage
            src={currentSlide.mainImage}
            alt={currentSlide.mainImageAlt}
            priority
            className={`w-full h-full object-cover ${currentSlide.imageFocusClass}`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1c1d1f] via-transparent to-black/25" />

          <button
            type="button"
            onClick={handleCycleSlide}
            aria-label={`Switch hero perspective, currently ${currentSlide.indexLabel}`}
            className="absolute right-4 bottom-3 inline-flex items-center gap-2 px-2.5 py-1 bg-[#18191b]/75 backdrop-blur-sm border border-white/15 text-white"
          >
            <span className="font-serif text-xs tracking-wider tabular-nums">
              {currentSlide.indexLabel}
            </span>
          </button>
        </div>

        {/* Crisp Typographic Headline & CTA Block */}
        <div className="px-5 pt-5 pb-6">
          <p className="font-serif text-base text-[#d6d7da] tracking-wide">{currentSlide.kicker}</p>
          <h1 className="font-serif text-[52px] leading-[0.94] tracking-[0.02em] font-normal text-white mt-0.5">
            {currentSlide.headline}
          </h1>
          <p className="mt-3 text-[13.5px] leading-[1.6] text-[#c5c7cc]">
            {currentSlide.subtitle}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onLearnMore}
                className="px-6 py-2.5 bg-white text-[#1c1d1f] text-[13px] font-medium rounded-[2px] whitespace-nowrap shrink-0"
              >
                Learn more
              </button>
              <button
                type="button"
                onClick={onBookConsultation}
                className="px-4 py-2.5 border border-white/25 text-white text-[13px] rounded-[2px] whitespace-nowrap shrink-0"
              >
                Enquire
              </button>
            </div>

            <div className="flex items-center gap-2 text-[#9b9da3]">
              <button
                type="button"
                onClick={onInspectPortfolio}
                aria-label="Instagram @atelier.maisonne"
                className="p-2 hover:text-white"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={onBookConsultation}
                aria-label="Email hello@ateliermaisonne.com"
                className="p-2 hover:text-white"
              >
                <Mail className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={onLearnMore}
                aria-label="Chelsea, London studio"
                className="p-2 hover:text-white"
              >
                <Globe className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width Frosted Studio Overview Card */}
        <div className="mx-5 bg-[#222326]/80 backdrop-blur-md border border-white/15 p-5 space-y-5">
          <p className="text-[12.5px] leading-[1.65] text-[#d5d7db]">{currentSlide.leadNote}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
            {currentSlide.pillars.map((pillar) => (
              <div key={pillar.title}>
                <h2 className="text-[13px] font-medium text-white mb-1">{pillar.title}</h2>
                <p className="text-[12px] leading-[1.55] text-[#b8babf]">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
