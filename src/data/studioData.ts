export interface HeroSlide {
  id: string;
  indexLabel: string;
  kicker: string;
  headline: string;
  subtitle: string;
  mainImage: string;
  mainImageAlt: string;
  imageFocusClass: string;
  studyLabel: string;
  leadNote: string;
  pillars: {
    title: string;
    description: string;
  }[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  location: string;
  area: string;
  year: string;
  category: 'Residence' | 'Townhouse' | 'Penthouse';
  scope: string;
  image: string;
  imageAlt: string;
  summary: string;
  architecturalBrief: string;
  materialPalette: {name: string; finish: string; hex: string}[];
  highlights: string[];
  duration: string;
}

export interface AtelierService {
  id: string;
  title: string;
  shortDescription: string;
  timeline: string;
  startingFee: string;
  image?: string;
  imageAlt?: string;
  deliverables: string[];
  overview: string;
  processSteps: {phase: string; detail: string}[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  role: string;
  projectRef: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface StudioOffice {
  city: string;
  country: string;
  address: string;
  phone: string;
  email: string;
  instagram: string;
  hours: string;
}

export const BRAND_INFO = {
  name: 'ATELIER MAISONNE',
  displayName: 'Atelier Maisonne',
  founder: 'Eleanor Whitmore',
  founderTitle: 'Founder & Creative Director',
  location: 'Chelsea, London, United Kingdom',
  email: 'hello@ateliermaisonne.com',
  phone: '+44 20 7946 0832',
  instagram: '@atelier.maisonne',
  tagline: 'Spaces That Feel Like Home. Designed to Feel Like Art.',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'chelsea-drawing-room',
    indexLabel: '01/03',
    kicker: 'Interior',
    headline: 'DESIGN',
    subtitle: 'Spaces That Feel Like Home. Designed to Feel Like Art.',
    mainImage: '/src/assets/images/hero_arch_living_1797066067411.jpg',
    mainImageAlt:
      'Moody luxury architectural drawing room with curved black floor lamp, dark lounge chair, and monochrome portrait artworks',
    imageFocusClass: 'object-center',
    studyLabel: 'Chelsea Drawing Room · Mineral Plaster & Steel',
    leadNote:
      'ATELIER MAISONNE is a luxury interior architecture and design studio specialising in thoughtfully curated residential spaces, bespoke interiors and timeless contemporary living.',
    pillars: [
      {
        title: 'Craftsmanship',
        description:
          'Architectural precision paired with refined natural stone, timber, and tailored upholstery.',
      },
      {
        title: 'Artistry',
        description:
          'Understated luxury and quiet spatial proportions curated for distinctive contemporary living.',
      },
    ],
  },
  {
    id: 'cheyne-walk-atmosphere',
    indexLabel: '02/03',
    kicker: 'Interior',
    headline: 'DESIGN',
    subtitle: 'Restorative private residences balancing soft London light, plaster, and tactile textiles.',
    mainImage: '/src/assets/images/hero_arch_living_1797066067411.jpg',
    mainImageAlt:
      'Evening architectural salon perspective highlighting curved matte black floor lamp and hand-troweled plaster walls',
    imageFocusClass: 'object-[65%_center]',
    studyLabel: 'Evening Study · Hand-Troweled Plaster & Lighting',
    leadNote:
      'Each private residence is resolved with bespoke upholstery, acoustic wool-linen drapery, and warm architectural lighting scenes.',
    pillars: [
      {
        title: 'Materiality',
        description:
          'Hand-troweled mineral walls paired with unlacquered brass hardware and Belgian linen.',
      },
      {
        title: 'Serenity',
        description:
          'Concealed bespoke joinery maintains clean architectural sightlines across every room.',
      },
    ],
  },
  {
    id: 'chelsea-bespoke-curation',
    indexLabel: '03/03',
    kicker: 'Interior',
    headline: 'DESIGN',
    subtitle: 'From spatial planning to art curation, every residence is guided with calm precision.',
    mainImage: '/src/assets/images/hero_arch_living_1797066067411.jpg',
    mainImageAlt:
      'Detail perspective of framed monochrome fine art photography leaning against textured mineral plaster wall',
    imageFocusClass: 'object-[30%_center]',
    studyLabel: 'Gallery Curation · Monochrome Portraiture & Oak',
    leadNote:
      'Founded by Eleanor Whitmore, our Chelsea studio coordinates architectural detailing, bespoke furniture, and turnkey installation.',
    pillars: [
      {
        title: 'Precision',
        description:
          'Full interior architectural drawings, joinery elevations, and dedicated site coordination.',
      },
      {
        title: 'Continuity',
        description:
          'A cohesive material language linking drawing rooms, dining salons, and private suites.',
      },
    ],
  },
];

export const CADOGAN_SQUARE_STUDY: PortfolioProject = {
  id: 'cadogan-square-study',
  title: 'Cadogan Square',
  location: 'Chelsea, London',
  area: '195 m²',
  year: '2026',
  category: 'Residence',
  scope: 'Chelsea Linen & Plaster Study · Material & Finish Consultation',
  image: '/src/assets/images/hero_inset_bedroom_1797066067509.jpg',
  imageAlt:
    'Cadogan Square private bedroom with crisp white linen bedding, charcoal headboard, warm brass sconces, and framed botanical prints',
  summary:
    'A tranquil Cadogan Square principal suite pairing mineral mist plaster, tailored charcoal wool upholstery, warm brushed brass sconces, and botanical works on paper.',
  architecturalBrief:
    'Commissioned as part of a lateral Chelsea refurbishment, this private suite demonstrates Atelier Maisonne’s quiet material restraint. Morning daylight from tall steel-framed casements washes across hand-troweled lime plaster, crisp European linen, and a symmetric triptych of framed botanical studies.',
  materialPalette: [
    {name: 'Chalk Mist Lime Plaster', finish: 'Breathable mineral wall finish', hex: '#D6D5D0'},
    {name: 'Charcoal Melton Wool', finish: 'Tailored upholstered headboard', hex: '#2D2F33'},
    {name: 'Brushed Aged Brass', finish: 'Pair of architectural bedside sconces', hex: '#B49662'},
    {name: 'Pure Belgian Linen', finish: 'Crisp matte bedding & full-height drapery', hex: '#F2F0EB'},
  ],
  highlights: [
    'Symmetric botanical triptych framed in ebonised ash with museum glass',
    'Warm 2700K bedside dimming integrated cleanly into custom walnut joinery',
    'Acoustic under-carpet wool weave paired with wide-plank English oak flooring',
  ],
  duration: '5 months',
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'sloane-street-residence',
    title: 'Sloane Street Residence',
    location: 'Chelsea, London',
    area: '285 m²',
    year: '2025',
    category: 'Residence',
    scope: 'Full-Service Interior Design',
    image: '/src/assets/images/portfolio_nordhavn_bedroom_1797066069398.jpg',
    imageAlt:
      'Sloane Street Residence monochrome bedroom with quilted ivory bed, brass chandelier, and charcoal sheer drapery',
    summary:
      'A lateral Chelsea apartment reimagined as a sequence of luminous, calm rooms defined by hand-troweled lime plaster, smoked oak parquet, and bespoke textile layering.',
    architecturalBrief:
      'Our clients sought a London home that felt quietly restorative above the cadence of Chelsea. Atelier Maisonne reworked the principal suite sightlines, introduced full-height charcoal linen drapery, and commissioned custom quilted upholstery alongside sculptural aged brass lighting.',
    materialPalette: [
      {name: 'Mineral Lime Plaster', finish: 'Hand-troweled matte mist grey', hex: '#B9BBB8'},
      {name: 'Charcoal Belgian Linen', finish: 'Double-height acoustic drapery', hex: '#2B2D30'},
      {name: 'Smoked English Oak', finish: 'Brushed matte plank flooring', hex: '#4D4238'},
      {name: 'Aged Unlacquered Brass', finish: 'Sculptural lighting & hardware', hex: '#A58E65'},
    ],
    highlights: [
      'Complete spatial re-planning across 4 bedrooms and formal drawing gallery',
      'Bespoke bedroom joinery concealing climate control and audio hardware',
      'Hand-knotted geometric wool carpets woven exclusively for the residence',
    ],
    duration: '8 months',
  },
  {
    id: 'eaton-square-townhouse',
    title: 'Eaton Square Townhouse',
    location: 'Belgravia, London',
    area: '320 m²',
    year: '2025',
    category: 'Townhouse',
    scope: 'Residential Interior Architecture & Bespoke Joinery',
    image: '/src/assets/images/portfolio_engadin_dining_1797066068765.jpg',
    imageAlt:
      'Eaton Square Townhouse dark charcoal dining room with solid oak table, leather chairs, and smoked glass pendant cluster',
    summary:
      'An intimate Grade II Belgravia dining salon pairing deep charcoal mineral plaster walls with warm heartwood oak, saddle leather seating, and hand-blown smoked glass lighting.',
    architecturalBrief:
      'Designed as an atmospheric evening entertaining space overlooking a private courtyard, the Eaton Square dining room balances historic Georgian proportions with enveloping charcoal walls, a monolithic oak dining table, and bespoke steel-framed garden glazing.',
    materialPalette: [
      {name: 'Anthracite Chalk Finish', finish: 'Velvet mineral wall paint', hex: '#232528'},
      {name: 'English Heartwood Oak', finish: 'Soap-treated monolithic joinery', hex: '#8F6A47'},
      {name: 'Vegetable-Tanned Leather', finish: 'Matte espresso dining chairs', hex: '#1F1B18'},
      {name: 'Smoked Mouth-Blown Glass', finish: 'Multi-drop dining chandelier', hex: '#4B453F'},
    ],
    highlights: [
      'Bespoke 3.2-meter solid oak dining table crafted by British master joiners',
      'Tuned multi-circuit lighting scenes shifting smoothly from afternoon tea to evening',
      'Concealed acoustic wall treatments integrated behind framed botanical works',
    ],
    duration: '10 months',
  },
  {
    id: 'holland-park-penthouse',
    title: 'Holland Park Penthouse',
    location: 'Kensington, London',
    area: '410 m²',
    year: '2026',
    category: 'Penthouse',
    scope: 'Full-Service Interior Design & Art Curation',
    image: '/src/assets/images/portfolio_seefeld_living_1797066070170.jpg',
    imageAlt:
      'Holland Park Penthouse double-height living room with sheer white curtains, limestone feature wall, and charcoal modular sofa',
    summary:
      'A double-height Kensington penthouse overlooking private gardens, balancing exposed architectural concrete coffers against split-face limestone and soaring sheer drapery.',
    architecturalBrief:
      'Collaborating from shell completion, Eleanor Whitmore softened the 5.8-meter concrete volume with floor-to-ceiling wool-linen sheers, warm herringbone oak flooring, and a low-profile charcoal modular seating island oriented toward the terrace canopy.',
    materialPalette: [
      {name: 'Architectural Concrete', finish: 'Sealed raw coffered ceiling', hex: '#8F8E8B'},
      {name: 'Split-Face Limestone', finish: 'Full-height feature masonry', hex: '#D8CFC2'},
      {name: 'Herringbone Smoked Oak', finish: 'Matte natural oil parquet', hex: '#7A5E42'},
      {name: 'Bouclé Charcoal Wool', finish: 'Modular low-profile seating', hex: '#2D2E32'},
    ],
    highlights: [
      '5.8m motorised acoustic sheer drapery spanning the double-height garden facade',
      'Custom cantilevered steel-and-glass mezzanine balustrade',
      'Curated contemporary art placement and bespoke gallery lighting system',
    ],
    duration: '11 months',
  },
];

export const ATELIER_SERVICES: AtelierService[] = [
  {
    id: 'full-service-interior-design',
    title: 'Full-Service Interior Design',
    shortDescription:
      'End-to-end residential design from concept development and bespoke sourcing through final installation.',
    timeline: '6 – 12 Months',
    startingFee: '£24,000',
    image: '/src/assets/images/service_full_design_1797067819717.jpg',
    imageAlt:
      'Moody Chelsea drawing room with charcoal bouclé sofa, sculpted travertine plinth table, lime plaster walls, and brass floor lamp',
    deliverables: [
      'Comprehensive concept boards, elevations, and 3D spatial visualisations',
      'Curated furniture, lighting, drapery, and textile specification',
      'Dedicated procurement management and white-glove home dressing',
    ],
    overview:
      'Our signature commission for discerning private clients. ATELIER MAISONNE oversees every detail from initial creative direction to final art placement, creating cohesive residences with understated luxury.',
    processSteps: [
      {phase: '01. Vision & Briefing', detail: 'In-depth lifestyle study, architectural walk-through, and concept monograph.'},
      {phase: '02. Design & Sourcing', detail: 'Bespoke furniture, natural stone, textiles, and lighting specification.'},
      {phase: '03. Turnkey Dressing', detail: 'Artisan fabrication tracking, delivery logistics, and final styling.'},
    ],
  },
  {
    id: 'residential-interior-architecture',
    title: 'Residential Interior Architecture',
    shortDescription:
      'Architectural reconfiguration, structural detailing, ceiling treatments, and bespoke kitchen and bath design.',
    timeline: '4 – 9 Months',
    startingFee: '£18,500',
    image: '/src/assets/images/service_interior_architecture_1797067820511.jpg',
    imageAlt:
      'London townhouse interior architecture with tall black steel-framed glass doors, dark plaster archway, and honed Portland limestone floor',
    deliverables: [
      'Architectural CAD drawing package for walls, lighting, and plumbing',
      'Bespoke kitchen, dressing room, and stone bathroom elevations',
      'Collaboration with structural engineers and heritage building consultants',
    ],
    overview:
      'Working on Georgian townhouses, lateral Kensington apartments, and contemporary residences, we refine proportions, daylight flow, and architectural finishes before interior furnishing begins.',
    processSteps: [
      {phase: '01. Measured Survey', detail: 'Laser survey, heritage constraint review, and daylight orientation mapping.'},
      {phase: '02. Technical Package', detail: 'Full tender drawings for contractors, stone masons, and lighting teams.'},
      {phase: '03. Architectural Review', detail: 'On-site inspection of structural openings, reveals, and shadow gaps.'},
    ],
  },
  {
    id: 'bespoke-furniture-joinery',
    title: 'Bespoke Furniture & Joinery',
    shortDescription:
      'Custom-designed architectural cabinetry, dining tables, upholstered pieces, and sculpted stone elements.',
    timeline: '8 – 14 Weeks',
    startingFee: '£12,000',
    image: '/src/assets/images/service_bespoke_joinery_1797067820976.jpg',
    imageAlt:
      'Custom fluted smoked oak cabinetry meeting a monolithic honed grey limestone island with aged brass edge detail',
    deliverables: [
      '1:20 and 1:5 custom joinery and furniture workshop drawings',
      'Timber flitch, natural marble, bronze, and textile sampling',
      'Direct fabrication oversight with master British and European workshops',
    ],
    overview:
      'One-of-a-kind pieces shaped to the exact architecture of your home—from floor-to-ceiling library panelling and pocket doors to monolithic oak dining tables and tailored upholstery.',
    processSteps: [
      {phase: '01. Form & Proportion', detail: 'Tailored elevations calibrated to room scale and daily storage needs.'},
      {phase: '02. Craft Selection', detail: 'Selecting individual stone slabs, timber veneers, and patinated metals.'},
      {phase: '03. Workshop & Fit', detail: 'Factory dry-fit sign-off followed by precision on-site scribing.'},
    ],
  },
  {
    id: 'material-finish-consultation',
    title: 'Material & Finish Consultation',
    shortDescription:
      'Tactile palette direction across lime plaster, natural stone, hardwood flooring, fabrics, and hardware.',
    timeline: '3 – 6 Weeks',
    startingFee: '£6,500',
    image: '/src/assets/images/service_material_consultation_1797067821105.jpg',
    imageAlt:
      'Material sample tray on charcoal slate with chalk lime plaster, honed limestone, smoked oak, Belgian linen, and brushed brass handle',
    deliverables: [
      'Room-by-room physical material sample tray and finish schedule',
      'Architectural paint, mineral plaster, and patinated metal specifications',
      'Trade supplier introductions and care guidance for natural surfaces',
    ],
    overview:
      'Designed for homeowners or development teams seeking an authoritative, harmonious material palette grounded in honest craftsmanship and enduring natural patinas.',
    processSteps: [
      {phase: '01. Light & Surface Audit', detail: 'Testing undertones against your home’s natural north/south light.'},
      {phase: '02. Palette Curation', detail: 'Assembling stone, timber, linen, and metalwork combinations.'},
      {phase: '03. Specification Schedule', detail: 'Complete room schedule ready for contractor ordering.'},
    ],
  },
  {
    id: 'spatial-planning',
    title: 'Spatial Planning',
    shortDescription:
      'Circulation refinement, furniture layout studies, and proportion optimisation prior to purchase or renovation.',
    timeline: '3 – 5 Weeks',
    startingFee: '£5,800',
    image: '/src/assets/images/service_spatial_planning_1797067821444.jpg',
    imageAlt:
      'Architectural floorplan drawings in crisp white ink on charcoal vellum beside brass scale ruler and limestone sample cube',
    deliverables: [
      'Three distinct floorplan reconfiguration options',
      'Scaled furniture layout and sightline circulation diagrams',
      'Pre-acquisition spatial potential report for prospective buyers',
    ],
    overview:
      'Good interior design starts with effortless flow. We unlock wasted square footage, establish serene axial sightlines, and verify furniture proportions before structural commitments are made.',
    processSteps: [
      {phase: '01. Flow Analysis', detail: 'Evaluating bottlenecks, natural light reach, and room adjacencies.'},
      {phase: '02. Layout Studies', detail: 'Iterative scaled plans balancing entertaining and private living zones.'},
      {phase: '03. Resolved Blueprint', detail: 'Final dimensioned plan guiding architects and furnishing teams.'},
    ],
  },
  {
    id: 'styling-art-curation',
    title: 'Styling & Art Curation',
    shortDescription:
      'Fine art sourcing, framing, collectible objects, sculptural lighting, and final architectural dressing.',
    timeline: '4 – 8 Weeks',
    startingFee: '£7,500',
    image: '/src/assets/images/service_styling_art_1797067821578.jpg',
    imageAlt:
      'Chelsea residence corner curated with framed monochrome London photography, travertine pedestal, and stoneware vessel with dried branches',
    deliverables: [
      'Curated gallery and artist shortlist tailored to each room’s scale',
      'Bespoke framing, museum-grade picture lighting, and placement plan',
      'Final installation of ceramics, textiles, books, and objects',
    ],
    overview:
      'The final layer that transforms a finely finished residence into a personal sanctuary. Eleanor Whitmore curates contemporary paintings, photography, ceramics, and tactile objects that feel collected over time.',
    processSteps: [
      {phase: '01. Collection Review', detail: 'Cataloguing existing artworks alongside spatial wall opportunities.'},
      {phase: '02. Gallery Sourcing', detail: 'Private viewings and commissioned works aligned with room palettes.'},
      {phase: '03. Curated Placement', detail: 'Precision hanging, lighting calibration, and object styling.'},
    ],
  },
  {
    id: 'renovation-project-coordination',
    title: 'Renovation & Project Coordination',
    shortDescription:
      'Contractor tendering, programme scheduling, regular Chelsea & London site visits, and quality stewardship.',
    timeline: 'Project Duration',
    startingFee: '£14,000',
    deliverables: [
      'Contractor tender comparison and craftsperson vetting',
      'Bi-weekly on-site progress reviews and photographic client reports',
      'Snagging inspection and final handover dossier',
    ],
    overview:
      'Renovating a London property requires calm oversight. We liaise directly with main contractors, joiners, and specialist trades so design intent is protected on site from strip-out to handover.',
    processSteps: [
      {phase: '01. Tender & Programme', detail: 'Aligning trades, lead times, and realistic build sequencing.'},
      {phase: '02. Site Stewardship', detail: 'Regular walk-throughs resolving architectural details in real time.'},
      {phase: '03. Final Handover', detail: 'Rigorous snagging completion and maintenance documentation.'},
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Our Chelsea lateral apartment lacked warmth and coherence. Eleanor Whitmore reimagined the entire floorplan, introduced hand-troweled lime plaster and custom oak joinery, and delivered a home that feels genuinely serene.',
    clientName: 'Victoria & James Sterling',
    role: 'Private Homeowners',
    projectRef: 'Sloane Street Residence · Chelsea',
    outcome: 'Full 285 m² interior architecture & bespoke furnishing completed on schedule',
  },
  {
    id: 't2',
    quote:
      'What sets Atelier Maisonne apart is their quiet restraint. Every stone seam, brass detail, and piece of contemporary art feels intentional—nothing is superfluous, yet every room is deeply inviting.',
    clientName: 'Dr. Alistair Vance',
    role: 'Art Patron & Physician',
    projectRef: 'Eaton Square Townhouse · Belgravia',
    outcome: 'Grade II dining salon renovation and gallery lighting curation',
  },
  {
    id: 't3',
    quote:
      'Coordinating a penthouse renovation while travelling frequently could have been overwhelming. Their Chelsea team handled every material approval, joinery review, and art installation seamlessly.',
    clientName: 'Charlotte & Oliver Bennett',
    role: 'Private Clients',
    projectRef: 'Holland Park Penthouse · Kensington',
    outcome: 'Turnkey 410 m² penthouse transformation delivered two weeks early',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'At what stage of a renovation or purchase should we contact ATELIER MAISONNE?',
    answer:
      'Ideally before building works begin or even prior to exchange on a property. Engaging us early allows Eleanor Whitmore to assess spatial planning, structural openings, and lighting chases before contractors fix layouts on site.',
  },
  {
    id: 'faq-2',
    question: 'Do you take on residential projects outside Chelsea and Central London?',
    answer:
      'Yes. While our studio is based in Chelsea, London, we regularly undertake townhouses, country estates, and private residences across the United Kingdom and Europe.',
  },
  {
    id: 'faq-3',
    question: 'How are design fees and bespoke procurement structured?',
    answer:
      'Interior architecture, spatial planning, and concept phases are agreed on a clear fixed-stage fee tailored to property size and scope. Trade privileges on bespoke furniture, lighting, and textiles are managed transparently with clear client budgets.',
  },
  {
    id: 'faq-4',
    question: 'What is a typical timeline for a full-service London residential commission?',
    answer:
      'Styling, art curation, or single-room bespoke joinery commissions typically complete within 8 to 14 weeks. Full-service renovations involving spatial architecture and turnkey furnishing generally span 6 to 12 months.',
  },
];

export const STUDIO_OFFICES: StudioOffice[] = [
  {
    city: 'Chelsea, London',
    country: 'United Kingdom',
    address: 'Chelsea, London, United Kingdom',
    phone: '+44 20 7946 0832',
    email: 'hello@ateliermaisonne.com',
    instagram: '@atelier.maisonne',
    hours: 'Mon – Fri · 09:00 – 18:00 GMT (By Appointment)',
  },
];
