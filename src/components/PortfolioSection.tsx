import React from 'react';
import {PORTFOLIO_PROJECTS, type PortfolioProject} from '../data/studioData';
import {ArchitecturalImage} from './ArchitecturalVisuals';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
  onOpenArchive: () => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onSelectProject,
  onOpenArchive,
}) => {
  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="relative w-full overflow-hidden surface-drapery border-t border-white/[0.06] py-16 sm:py-24"
    >
      {/* Vertical architectural grid guides */}
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1380px] hidden lg:grid grid-cols-12">
        <div className="col-span-4 border-r border-white/[0.05]" />
        <div className="col-span-4 border-r border-white/[0.05]" />
        <div className="col-span-4" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14">
        {/* DESKTOP & TABLET COMPOSITION */}
        <div className="hidden md:grid grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left 3 Vertical Portfolio Cards */}
          <div className="col-span-8 grid grid-cols-3 gap-5 lg:gap-6">
            {PORTFOLIO_PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <div className="w-full aspect-[3/4.2] overflow-hidden bg-[#18191b] border border-white/10">
                  <ArchitecturalImage
                    src={project.image}
                    alt={project.imageAlt}
                    label={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3.5">
                  <h3 className="text-[13.5px] font-medium text-white group-hover:text-white/80 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] text-[#9b9da3] tabular-nums">
                    {project.location} · {project.area}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Right Stacked PORT / FOLIO Typography + CTA */}
          <div className="col-span-4 pl-2 lg:pl-6">
            <h2
              id="portfolio-heading"
              className="font-serif text-[42px] lg:text-[64px] leading-[0.95] tracking-[0.02em] font-normal text-white"
            >
              PORT
              <br />
              FOLIO
            </h2>

            <p className="mt-6 text-[12.5px] lg:text-[13.5px] leading-[1.7] text-[#c5c7cc] max-w-[270px]">
              Explore our recent residential works. We maintain a quiet balance between sculptural
              clarity and everyday comfort—allowing natural light and tactile warmth to shape each
              home.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenArchive}
                className="px-7 py-2.5 bg-white text-[#1c1d1f] text-[13px] font-medium rounded-[2px] hover:bg-[#e5e6e8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Learn more
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE COMPOSITION (Matches mobile reference below About Us) */}
        <div className="md:hidden">
          <div className="mb-7">
            <h2 className="font-serif text-[38px] leading-none tracking-[0.02em] font-normal text-white">
              PORTFOLIO
            </h2>
            <p className="mt-3 text-[12.5px] leading-[1.6] text-[#c5c7cc]">
              Explore our recent residential works balancing architectural clarity with everyday
              warmth and natural light.
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={onOpenArchive}
                className="px-6 py-2.5 bg-white text-[#1c1d1f] text-[13px] font-medium rounded-[2px]"
              >
                Learn more
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {PORTFOLIO_PROJECTS.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className={`group text-left ${index === 2 ? 'col-span-2 sm:col-span-1' : ''}`}
              >
                <div
                  className={`w-full overflow-hidden bg-[#18191b] border border-white/10 ${
                    index === 2 ? 'aspect-[16/10]' : 'aspect-[3/4]'
                  }`}
                >
                  <ArchitecturalImage
                    src={project.image}
                    alt={project.imageAlt}
                    label={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-2.5">
                  <h3 className="text-[13px] font-medium text-white">{project.title}</h3>
                  <p className="text-[11px] text-[#9b9da3] tabular-nums">
                    {project.location} · {project.area}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
