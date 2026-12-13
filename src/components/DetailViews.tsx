import React, {useEffect, useState} from 'react';
import {ArrowLeft, X, Check, Loader2, AlertCircle, Lock} from 'lucide-react';
import {
  CADOGAN_SQUARE_STUDY,
  PORTFOLIO_PROJECTS,
  type AtelierService,
  type PortfolioProject,
} from '../data/studioData';
import {ArchitecturalImage, SiteCoordinationVisual} from './ArchitecturalVisuals';

const ALL_MONOGRAPHS: PortfolioProject[] = [...PORTFOLIO_PROJECTS, CADOGAN_SQUARE_STUDY];

/* 1. DEDICATED PROJECT MONOGRAPH PAGE VIEW */
export const ProjectMonographView: React.FC<{
  project: PortfolioProject;
  onBack: () => void;
  onSelectOtherProject: (project: PortfolioProject) => void;
  onEnquireSimilar: (projectTitle: string) => void;
}> = ({project, onBack, onSelectOtherProject, onEnquireSimilar}) => {
  const otherProjects = ALL_MONOGRAPHS.filter((item) => item.id !== project.id);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack]);

  return (
    <div className="min-h-screen surface-plaster text-white pb-20">
      {/* Persistent Top Exit Bar */}
      <div className="sticky top-0 z-40 bg-[#1a1b1d]/95 backdrop-blur-md border-b border-white/10">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2.5 text-[13px] text-white hover:text-white/75 transition-colors py-2 px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </button>

          <span className="hidden sm:inline text-[12px] text-[#9b9da3] tabular-nums">
            {project.location} · {project.area} · {project.year}
          </span>

          <button
            type="button"
            onClick={onBack}
            aria-label="Close project monograph"
            className="inline-flex items-center justify-center w-10 h-10 border border-white/15 text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Monograph Image */}
          <div className="lg:col-span-6">
            <div className="w-full aspect-[3/4] overflow-hidden border border-white/10 bg-[#141517]">
              <ArchitecturalImage
                src={project.image}
                alt={project.imageAlt}
                priority
                label={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Monograph Specifications & Narrative */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-[12px] tracking-[0.16em] uppercase text-[#9b9da3]">
                {project.category} · {project.scope}
              </p>
              <h1 className="mt-2 font-serif text-[42px] sm:text-[56px] leading-[1.02] font-normal text-white">
                {project.title}
              </h1>
              <p className="mt-5 text-[15px] leading-[1.7] text-[#d7d8dc]">{project.summary}</p>
            </div>

            {/* Clean Architectural Specification Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-white/10">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#9b9da3]">Location</div>
                <div className="mt-1 text-[13.5px] text-white">{project.location}</div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#9b9da3]">Area</div>
                <div className="mt-1 text-[13.5px] text-white tabular-nums">{project.area}</div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#9b9da3]">Duration</div>
                <div className="mt-1 text-[13.5px] text-white tabular-nums">{project.duration}</div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#9b9da3]">Completed</div>
                <div className="mt-1 text-[13.5px] text-white tabular-nums">{project.year}</div>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-[24px] text-white mb-2.5">Architectural Brief</h2>
              <p className="text-[13.5px] leading-[1.75] text-[#c5c7cc]">
                {project.architecturalBrief}
              </p>
            </div>

            <div>
              <h2 className="font-serif text-[24px] text-white mb-3">Material Palette</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.materialPalette.map((mat) => (
                  <div
                    key={mat.name}
                    className="flex items-center gap-3 p-3 bg-[#17181a] border border-white/10"
                  >
                    <span
                      className="w-8 h-8 shrink-0 border border-white/20"
                      style={{backgroundColor: mat.hex}}
                    />
                    <div>
                      <div className="text-[12.5px] font-medium text-white">{mat.name}</div>
                      <div className="text-[11px] text-[#9b9da3]">{mat.finish}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-[24px] text-white mb-3">Key Interventions</h2>
              <ul className="space-y-2">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] text-[#c5c7cc]">
                    <Check className="w-4 h-4 text-white/80 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onEnquireSimilar(`Commission inquiry inspired by ${project.title}`)}
                className="px-7 py-3 bg-white text-[#1c1d1f] text-[13px] font-medium rounded-[2px] hover:bg-[#e5e6e8] transition-colors whitespace-nowrap"
              >
                Enquire About a Similar Commission
              </button>
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-3 border border-white/25 text-white text-[13px] hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                Return to Homepage
              </button>
            </div>
          </div>
        </div>

        {/* Next Residences Navigation */}
        <div className="mt-16 pt-10 border-t border-white/10">
          <div className="text-[12px] uppercase tracking-wider text-[#9b9da3] mb-6">
            Continue Exploring Works
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherProjects.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectOtherProject(item)}
                className="group flex items-center gap-5 p-4 bg-[#1a1b1d] border border-white/10 hover:border-white/30 text-left transition-colors"
              >
                <div className="w-20 h-24 shrink-0 overflow-hidden">
                  <ArchitecturalImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-serif text-[22px] text-white group-hover:underline">
                    {item.title}
                  </div>
                  <div className="text-[12px] text-[#9b9da3] tabular-nums">
                    {item.location} · {item.area}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* 2. FULL FILTERABLE PORTFOLIO ARCHIVE VIEW */
export const PortfolioArchiveView: React.FC<{
  onBack: () => void;
  onSelectProject: (project: PortfolioProject) => void;
}> = ({onBack, onSelectProject}) => {
  const [filter, setFilter] = useState<'All' | 'Residence' | 'Townhouse' | 'Penthouse'>(
    'All'
  );

  const visibleProjects =
    filter === 'All'
      ? ALL_MONOGRAPHS
      : ALL_MONOGRAPHS.filter((project) => project.category === filter);

  return (
    <div className="min-h-screen surface-drapery text-white pb-20">
      <div className="sticky top-0 z-40 bg-[#1a1b1d]/95 backdrop-blur-md border-b border-white/10">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2.5 text-[13px] text-white hover:text-white/75 transition-colors py-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Homepage</span>
          </button>

          <button
            type="button"
            onClick={onBack}
            aria-label="Close portfolio archive"
            className="inline-flex items-center justify-center w-10 h-10 border border-white/15 text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 pt-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div>
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#9b9da3] mb-2">
              Selected Monograph Index
            </p>
            <h1 className="font-serif text-[44px] sm:text-[56px] leading-none text-white">
              PORTFOLIO ARCHIVE
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 bg-[#17181a] p-1 border border-white/15">
            {(['All', 'Residence', 'Townhouse', 'Penthouse'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 text-[12px] transition-colors whitespace-nowrap shrink-0 ${
                  filter === cat ? 'bg-white text-[#1c1d1f] font-medium' : 'text-[#b4b6bb] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
          {visibleProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <div className="w-full aspect-[3/4] overflow-hidden border border-white/10 bg-[#151618]">
                <ArchitecturalImage
                  src={project.image}
                  alt={project.imageAlt}
                  label={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4">
                <div className="text-[11px] uppercase tracking-wider text-[#9b9da3]">
                  {project.category} · {project.year}
                </div>
                <h2 className="mt-1 font-serif text-[26px] text-white group-hover:underline">
                  {project.title}
                </h2>
                <p className="mt-1 text-[12.5px] text-[#b8babf] line-clamp-2">{project.summary}</p>
                <div className="mt-2 text-[12px] text-[#9b9da3] tabular-nums">
                  {project.location} · {project.area}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* 3. SERVICE DETAIL VIEW */
export const ServiceDetailView: React.FC<{
  service: AtelierService;
  onBack: () => void;
  onEnquireService: (serviceTitle: string) => void;
}> = ({service, onBack, onEnquireService}) => (
  <div className="min-h-screen surface-plaster text-white pb-20">
    <div className="sticky top-0 z-40 bg-[#1a1b1d]/95 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2.5 text-[13px] text-white hover:text-white/75 py-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Atelier & Services</span>
        </button>

        <button
          type="button"
          onClick={onBack}
          aria-label="Close service details"
          className="inline-flex items-center justify-center w-10 h-10 border border-white/15 text-white hover:bg-white/10"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>

    <div className="mx-auto max-w-[1040px] px-5 sm:px-8 pt-14 space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-white/10 pb-10">
        <div className="md:col-span-7">
          <p className="text-[12px] tracking-[0.18em] uppercase text-[#9b9da3]">
            Atelier Discipline · {service.timeline}
          </p>
          <h1 className="mt-3 font-serif text-[40px] sm:text-[50px] leading-[1.05] text-white">
            {service.title}
          </h1>
          <p className="mt-5 text-[15px] leading-[1.75] text-[#d5d7db]">
            {service.overview}
          </p>
          <div className="mt-6 text-[13.5px] text-white tabular-nums">
            Commission Fee Benchmark: From {service.startingFee}
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="w-full aspect-[4/3] overflow-hidden border border-white/10 bg-[#141517]">
            {service.image ? (
              <ArchitecturalImage
                src={service.image}
                alt={service.imageAlt || service.title}
                priority
                label={service.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <SiteCoordinationVisual />
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <h2 className="font-serif text-[26px] text-white mb-4">Included Deliverables</h2>
          <ul className="space-y-3">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 p-4 bg-[#17181a] border border-white/10 text-[13px] text-[#d5d7db]"
              >
                <Check className="w-4 h-4 text-white shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-serif text-[26px] text-white mb-4">Studio Execution Sequence</h2>
          <div className="space-y-4">
            {service.processSteps.map((step) => (
              <div key={step.phase} className="p-4 bg-[#17181a] border border-white/10">
                <div className="text-[13px] font-medium text-white">{step.phase}</div>
                <p className="mt-1 text-[12.5px] leading-[1.6] text-[#b4b6bb]">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => onEnquireService(service.title)}
          className="px-8 py-3 bg-white text-[#1c1d1f] text-[13px] font-medium rounded-[2px] hover:bg-[#e5e6e8]"
        >
          Request Consultation for This Discipline
        </button>
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-3 border border-white/25 text-white text-[13px] hover:bg-white/10"
        >
          Back
        </button>
      </div>
    </div>
  </div>
);

/* 4. STUDIO STORY, PRINCIPALS & MATERIAL LIBRARY VIEW */
export const AboutPracticeView: React.FC<{
  onBack: () => void;
  onStartEnquiry: () => void;
}> = ({onBack, onStartEnquiry}) => (
  <div className="min-h-screen surface-plaster text-white pb-20">
    <div className="sticky top-0 z-40 bg-[#1a1b1d]/95 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2.5 text-[13px] text-white hover:text-white/75 py-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Homepage</span>
        </button>

        <button
          type="button"
          onClick={onBack}
          aria-label="Close studio profile"
          className="inline-flex items-center justify-center w-10 h-10 border border-white/15 text-white hover:bg-white/10"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>

    <div className="mx-auto max-w-[1100px] px-5 sm:px-8 pt-14 space-y-14">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center border-b border-white/10 pb-12">
        <div className="md:col-span-5">
          <div className="aspect-[3/4] overflow-hidden rounded-t-[140px] border border-white/15">
            <ArchitecturalImage
              src="/src/assets/images/about_arch_armchair_1797066068058.jpg"
              alt="ATELIER MAISONNE Chelsea parlor"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="md:col-span-7 space-y-5">
          <p className="text-[12px] tracking-[0.18em] uppercase text-[#9b9da3]">
            Chelsea, London · Practice Profile
          </p>
          <h1 className="font-serif text-[44px] sm:text-[54px] leading-[1.03] text-white">
            ATELIER MAISONNE
          </h1>
          <p className="text-[14px] leading-[1.75] text-[#d5d7db]">
            Founded in Chelsea, London by Creative Director Eleanor Whitmore, ATELIER MAISONNE is
            a luxury interior architecture and design studio specialising in thoughtfully curated
            residential spaces, bespoke interiors, and timeless contemporary living.
          </p>
          <p className="text-[13.5px] leading-[1.75] text-[#b8babf]">
            Guided by the studio ethos “Spaces That Feel Like Home. Designed to Feel Like Art.”, we
            combine architectural precision, refined materials, and considered craftsmanship to
            shape living environments of quiet permanence for discerning residential clients across
            London and beyond.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 bg-[#18191b] border border-white/10">
          <div className="text-[11px] uppercase tracking-wider text-[#9b9da3]">
            Founder & Creative Director
          </div>
          <h2 className="mt-1 font-serif text-[28px] text-white">Eleanor Whitmore</h2>
          <p className="mt-3 text-[13px] leading-[1.7] text-[#b8babf]">
            With a background spanning classical London residential architecture and bespoke
            furniture craftsmanship, Eleanor leads every commission personally—from spatial planning
            and joinery detailing through art curation and final home dressing.
          </p>
        </div>
        <div className="p-6 bg-[#18191b] border border-white/10">
          <div className="text-[11px] uppercase tracking-wider text-[#9b9da3]">
            Chelsea Atelier & Materials
          </div>
          <h2 className="mt-1 font-serif text-[28px] text-white">Craft & Materiality</h2>
          <p className="mt-3 text-[13px] leading-[1.7] text-[#b8babf]">
            Our private material library in Chelsea brings together hand-troweled lime plasters,
            natural British and European limestones, smoked oaks, aged bronzes, and woven Belgian
            linens curated for understated luxury.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={onStartEnquiry}
          className="px-8 py-3 bg-white text-[#1c1d1f] text-[13px] font-medium rounded-[2px] hover:bg-[#e5e6e8]"
        >
          Schedule a Studio Meeting
        </button>
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-3 border border-white/25 text-white text-[13px] hover:bg-white/10"
        >
          Back to Homepage
        </button>
      </div>
    </div>
  </div>
);

/* 5. CLIENT PORTAL LOGIN MODAL (Top-right "Login" CTA) */
export const ClientPortalModal: React.FC<{
  onClose: () => void;
  onRequestConsultation: () => void;
}> = ({onClose, onRequestConsultation}) => {
  const [projectCode, setProjectCode] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [portalProject, setPortalProject] = useState<{
    code: string;
    clientName: string;
    projectTitle: string;
    city: string;
    phase: string;
    completionEstimate: string;
    nextMilestone: string;
    leadArchitect: string;
    updates: {date: string; title: string; summary: string}[];
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const response = await fetch('/api/client-portal', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({projectCode, email: clientEmail}),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Access denied.');
      }
      setPortalProject(data.project);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to verify project credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
    >
      <div className="relative w-full max-w-[540px] bg-[#1a1b1d] border border-white/15 p-6 sm:p-8 text-white shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close client portal"
          className="absolute right-4 top-4 w-9 h-9 inline-flex items-center justify-center border border-white/15 text-[#c5c7cc] hover:text-white hover:bg-white/10"
        >
          <X className="w-4 h-4" />
        </button>

        {!portalProject ? (
          <div>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-[#9b9da3] mb-2 pr-12">
              <Lock className="w-3.5 h-3.5" />
              <span>Private Client Dossier</span>
            </div>
            <h2 id="portal-modal-title" className="font-serif text-[32px] leading-tight text-white pr-12">
              Client Project Access
            </h2>
            <p className="mt-2 text-[12.5px] leading-[1.6] text-[#b8babf]">
              Active commission clients may inspect weekly site notes, stone approvals, and
              milestones using their project dossier code.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label htmlFor="portal-code" className="block text-[12px] text-[#d5d7db] mb-1.5">
                  Project Reference Code <span className="text-white">*</span>
                </label>
                <input
                  id="portal-code"
                  type="text"
                  required
                  value={projectCode}
                  onChange={(e) => setProjectCode(e.target.value)}
                  placeholder="AM-2026-LON"
                  className="w-full px-3.5 py-2.5 bg-[#121315] border border-white/15 text-[13px] text-white placeholder-[#6f7278] focus:outline-none focus:border-white uppercase"
                />
              </div>

              <div>
                <label htmlFor="portal-email" className="block text-[12px] text-[#d5d7db] mb-1.5">
                  Registered Client Email <span className="text-white">*</span>
                </label>
                <input
                  id="portal-email"
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="client@domain.co.uk"
                  className="w-full px-3.5 py-2.5 bg-[#121315] border border-white/15 text-[13px] text-white placeholder-[#6f7278] focus:outline-none focus:border-white"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 p-3 bg-[#2d1a1a] border border-red-400/35 text-[12px] text-red-200"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-white text-[#1c1d1f] text-[13px] font-medium rounded-[2px] hover:bg-[#e5e6e8] disabled:opacity-60"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{loading ? 'Verifying...' : 'Open Project Dossier'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setProjectCode('AM-2026-LON');
                    setClientEmail('sterling@chelsea-residence.co.uk');
                  }}
                  className="text-[12px] text-[#b4b6bb] underline underline-offset-4 hover:text-white"
                >
                  Fill Sample Dossier
                </button>
              </div>
            </form>

            <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-4 text-[12px] text-[#9b9da3]">
              <span>Planning a new residence?</span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestConsultation();
                }}
                className="text-white underline underline-offset-4 hover:text-white/80"
              >
                Request Initial Consultation
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#9b9da3] tabular-nums">
                Dossier {portalProject.code} · {portalProject.city}
              </div>
              <h2 id="portal-modal-title" className="mt-1 font-serif text-[28px] text-white">
                {portalProject.projectTitle}
              </h2>
              <p className="text-[12.5px] text-[#b8babf] mt-1">
                Clients: {portalProject.clientName} · Lead Architect: {portalProject.leadArchitect}
              </p>
            </div>

            <div className="p-4 bg-[#141517] border border-white/10 space-y-2 text-[12.5px]">
              <div>
                <span className="text-[#9b9da3]">Active Phase: </span>
                <span className="text-white">{portalProject.phase}</span>
              </div>
              <div>
                <span className="text-[#9b9da3]">Next Sign-Off: </span>
                <span className="text-white">{portalProject.nextMilestone}</span>
              </div>
              <div>
                <span className="text-[#9b9da3]">Handover Target: </span>
                <span className="text-white tabular-nums">{portalProject.completionEstimate}</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-[11px] uppercase tracking-wider text-[#9b9da3]">
                Recent Site Logs
              </div>
              {portalProject.updates.map((upd) => (
                <div key={upd.title} className="p-3.5 bg-[#141517] border border-white/10">
                  <div className="text-[11px] text-[#9b9da3] tabular-nums">{upd.date}</div>
                  <div className="text-[13px] font-medium text-white mt-0.5">{upd.title}</div>
                  <p className="text-[12px] text-[#b4b6bb] mt-1">{upd.summary}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setPortalProject(null)}
                className="text-[12.5px] text-[#b4b6bb] underline underline-offset-4 hover:text-white"
              >
                Switch Dossier
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 bg-white text-[#1c1d1f] text-[12.5px] font-medium rounded-[2px]"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
