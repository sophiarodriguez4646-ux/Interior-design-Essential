import React from 'react';
import {ArrowUpRight} from 'lucide-react';
import {CADOGAN_SQUARE_STUDY, type PortfolioProject} from '../data/studioData';
import {ArchitecturalImage} from './ArchitecturalVisuals';

interface FeaturedStudySectionProps {
  onSelectStudy: (project: PortfolioProject) => void;
  onBookConsultation: () => void;
}

export const FeaturedStudySection: React.FC<FeaturedStudySectionProps> = ({
  onSelectStudy,
  onBookConsultation,
}) => {
  return (
    <section
      aria-labelledby="featured-study-heading"
      className="relative w-full surface-plaster border-t border-white/[0.06] py-16 sm:py-24"
    >
      {/* Subtle architectural vertical alignment grid */}
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1380px] hidden lg:grid grid-cols-12">
        <div className="col-span-4 border-r border-white/[0.05]" />
        <div className="col-span-4 border-r border-white/[0.05]" />
        <div className="col-span-4" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Clean, Unobstructed 4:3 Photograph */}
          <div className="md:col-span-7">
            <button
              type="button"
              onClick={() => onSelectStudy(CADOGAN_SQUARE_STUDY)}
              className="group block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <div className="w-full aspect-[4/3] overflow-hidden border border-white/10 bg-[#151618]">
                <ArchitecturalImage
                  src={CADOGAN_SQUARE_STUDY.image}
                  alt={CADOGAN_SQUARE_STUDY.imageAlt}
                  label={CADOGAN_SQUARE_STUDY.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </button>
          </div>

          {/* Dedicated Editorial Monograph Description */}
          <div className="md:col-span-5 space-y-5">
            <div>
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#9b9da3]">
                Chelsea Linen & Plaster Study
              </p>
              <h2
                id="featured-study-heading"
                className="mt-2 font-serif text-[38px] sm:text-[46px] leading-[1.02] font-normal text-white"
              >
                CADOGAN SQUARE
              </h2>
              <p className="mt-2 text-[12px] text-[#9b9da3] tabular-nums">
                {CADOGAN_SQUARE_STUDY.location} · {CADOGAN_SQUARE_STUDY.area} ·{' '}
                {CADOGAN_SQUARE_STUDY.year}
              </p>
            </div>

            <p className="text-[13.5px] leading-[1.75] text-[#c5c7cc]">
              {CADOGAN_SQUARE_STUDY.summary}
            </p>

            <p className="text-[13px] leading-[1.7] text-[#a7a9af]">
              {CADOGAN_SQUARE_STUDY.architecturalBrief}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectStudy(CADOGAN_SQUARE_STUDY)}
                className="inline-flex items-center gap-2 px-7 py-2.5 bg-white text-[#1c1d1f] text-[13px] font-medium rounded-[2px] hover:bg-[#e5e6e8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore Study</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onBookConsultation}
                className="px-5 py-2.5 border border-white/20 text-white text-[13px] hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Request Material Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
