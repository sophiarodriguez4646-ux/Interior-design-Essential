import React from 'react';
import {
  ArchitecturalImage,
  ChandelierLineArt,
  MaterialElevationPlate,
} from './ArchitecturalVisuals';

interface AboutSectionProps {
  onOpenStudioStory: () => void;
  onOpenMaterialCatalog: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenStudioStory,
  onOpenMaterialCatalog,
}) => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative w-full overflow-hidden surface-plaster border-t border-white/[0.06]"
    >
      {/* Vertical architectural alignment grid */}
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1380px] hidden lg:grid grid-cols-12">
        <div className="col-span-4 border-r border-white/[0.06]" />
        <div className="col-span-4 border-r border-white/[0.05]" />
        <div className="col-span-4" />
      </div>

      {/* Delicate architectural CAD chandelier line drawing at top-right */}
      <div className="pointer-events-none absolute right-[8%] top-2 w-44 lg:w-60 text-white/[0.07]">
        <ChandelierLineArt className="w-full h-auto" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 pt-16 sm:pt-24 pb-0 md:pb-12">
        {/* DESKTOP & TABLET ASYMMETRIC LAYOUT */}
        <div className="hidden md:grid grid-cols-12 gap-8 items-start">
          {/* Left Arched Doorway Photograph */}
          <div className="col-span-4 lg:col-span-3 relative">
            <div className="w-full aspect-[3/4.2] overflow-hidden rounded-t-[140px] border border-white/10 shadow-2xl">
              <ArchitecturalImage
                src="/src/assets/images/about_arch_armchair_1797066068058.jpg"
                alt="Arched doorway opening into a serene Chelsea parlor with charcoal lounge chair and glowing alabaster lamp"
                label="ATELIER MAISONNE Parlor"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right Content Area with Overlapping ABOUT US Headline */}
          <div className="col-span-8 lg:col-span-9 pt-10 lg:pt-20 relative">
            <h2
              id="about-heading"
              className="font-serif text-[44px] lg:text-[64px] leading-none tracking-[0.03em] font-normal text-white md:-ml-10 lg:-ml-16 mb-8 lg:mb-10 drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)]"
            >
              ABOUT US
            </h2>

            <div className="grid grid-cols-12 gap-6 lg:gap-10 pl-2 lg:pl-6">
              <p className="col-span-12 lg:col-span-5 text-[12.5px] lg:text-[13.5px] leading-[1.7] text-[#c5c7cc]">
                ATELIER MAISONNE is a luxury interior architecture and design studio founded by
                Creative Director Eleanor Whitmore in Chelsea, London. We specialise in thoughtfully
                curated residential spaces, bespoke interiors, and timeless contemporary living.
              </p>

              <div className="col-span-12 lg:col-span-7 flex flex-col justify-between">
                <p className="text-[12.5px] lg:text-[13.5px] leading-[1.7] text-[#c5c7cc]">
                  Combining architectural precision, refined materials, and considered craftsmanship,
                  Eleanor Whitmore and our Chelsea team guide discerning clients from spatial
                  planning and bespoke joinery through art curation and full renovation coordination—
                  creating understated living environments that feel like home and read like art.
                </p>

                <div className="mt-5 mb-8">
                  <button
                    type="button"
                    onClick={onOpenStudioStory}
                    className="text-[13px] text-white underline underline-offset-4 decoration-white/60 hover:decoration-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  >
                    Learn more...
                  </button>
                </div>

                {/* Bottom Architectural Material & Drapery Detail Plate matching reference bottom crop */}
                <div className="max-w-[340px]">
                  <MaterialElevationPlate onClick={onOpenMaterialCatalog} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE COMPOSITION (Matches mobile mockup in reference) */}
        <div className="md:hidden pb-10">
          <h2 className="font-serif text-[38px] leading-none tracking-[0.03em] font-normal text-white text-center mb-7">
            ABOUT US
          </h2>

          <div className="grid grid-cols-12 gap-4 items-start">
            <div className="col-span-5">
              <div className="w-full aspect-[3/4.6] overflow-hidden rounded-t-[90px] border border-white/10">
                <ArchitecturalImage
                  src="/src/assets/images/about_arch_armchair_1797066068058.jpg"
                  alt="Arched doorway into serene Chelsea parlor with charcoal armchair"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="col-span-7 space-y-3.5 text-[12px] leading-[1.6] text-[#c5c7cc]">
              <p>
                ATELIER MAISONNE is a luxury interior architecture studio founded by Eleanor
                Whitmore in Chelsea, London, dedicated to bespoke residential living.
              </p>
              <p>
                Our Chelsea team unites architectural precision, refined natural materials, and
                considered craftsmanship across London and beyond.
              </p>
              <button
                type="button"
                onClick={onOpenStudioStory}
                className="inline-block pt-1 text-[12.5px] text-white underline underline-offset-4 decoration-white/60"
              >
                Learn more...
              </button>
            </div>
          </div>

          <div className="mt-6">
            <MaterialElevationPlate onClick={onOpenMaterialCatalog} />
          </div>
        </div>
      </div>
    </section>
  );
};
