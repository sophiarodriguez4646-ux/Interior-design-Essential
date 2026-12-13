import React from 'react';
import {ArrowUpRight} from 'lucide-react';
import {ATELIER_SERVICES, type AtelierService} from '../data/studioData';
import {ArchitecturalImage, SiteCoordinationVisual} from './ArchitecturalVisuals';

interface AtelierServicesSectionProps {
  onSelectService: (service: AtelierService) => void;
  onStartEnquiry: (serviceTitle: string) => void;
}

export const AtelierServicesSection: React.FC<AtelierServicesSectionProps> = ({
  onSelectService,
  onStartEnquiry,
}) => {
  return (
    <section
      id="atelier"
      aria-labelledby="atelier-heading"
      className="relative w-full surface-plaster border-t border-white/[0.06] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-white/10 items-end">
          <div className="lg:col-span-6">
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#9b9da3] mb-3">
              Atelier Disciplines
            </p>
            <h2
              id="atelier-heading"
              className="font-serif text-[38px] sm:text-[48px] lg:text-[54px] leading-[1.02] font-normal text-white"
            >
              ATELIER & SERVICES
            </h2>
          </div>
          <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <p className="text-[13px] leading-[1.7] text-[#c5c7cc] max-w-[400px]">
              From spatial planning and residential interior architecture to bespoke joinery and art
              curation, each discipline reflects our commitment to understated luxury.
            </p>
            <button
              type="button"
              onClick={() => onStartEnquiry('Full-Service Interior Design')}
              className="px-6 py-2.5 bg-white text-[#1c1d1f] text-[13px] font-medium rounded-[2px] hover:bg-[#e5e6e8] transition-colors whitespace-nowrap shrink-0 self-start sm:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Request Fee Guide
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 pt-10">
          {ATELIER_SERVICES.map((service, index) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between bg-[#1a1b1d]/85 border border-white/10 hover:border-white/30 transition-colors overflow-hidden"
            >
              <div>
                {/* Crisp 4:3 Aesthetic Photograph or Site Elevation Plate */}
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  aria-label={`Inspect ${service.title}`}
                  className="block w-full aspect-[4/3] overflow-hidden border-b border-white/10 bg-[#141517] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
                >
                  {service.image ? (
                    <ArchitecturalImage
                      src={service.image}
                      alt={service.imageAlt || service.title}
                      label={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <SiteCoordinationVisual className="transition-transform duration-500 group-hover:scale-[1.02]" />
                  )}
                </button>

                <div className="p-6 pb-4">
                  <div className="flex items-center justify-between text-[11px] text-[#9b9da3] tabular-nums mb-3">
                    <span>0{index + 1}</span>
                    <span>{service.timeline}</span>
                  </div>

                  <h3 className="font-serif text-[23px] leading-[1.2] text-white mb-3">
                    {service.title}
                  </h3>

                  <p className="text-[12.5px] leading-[1.65] text-[#b8babf]">
                    {service.shortDescription}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3">
                <div className="pt-4 border-t border-white/10 text-[12px] text-[#d6d7da] tabular-nums">
                  Commissions from {service.startingFee}
                </div>

                <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-1.5 text-[12.5px] text-white hover:text-white/80 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  >
                    <span>Scope & deliverables</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onStartEnquiry(service.title)}
                    className="text-[12px] text-[#b4b6bb] underline underline-offset-4 hover:text-white transition-colors whitespace-nowrap"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
