export interface CastingCategory {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  characteristics: string[];
  typicalApplications: string[];
  image: string;
}

export const CASTING_CATEGORIES: CastingCategory[] = [
  {
    id: 'aluminium',
    name: 'Aluminium Casting',
    subtitle: 'Lightweight Structural & Thermal Components',
    description:
      'Non-ferrous aluminium alloy casting is widely utilized across modern engineering where high strength-to-weight ratio, corrosion resistance, and thermal conductivity are critical.',
    characteristics: [
      'Low density with strong mechanical integrity',
      'Natural corrosion and oxidation resistance',
      'High thermal and electrical conductivity',
      'Adaptable to complex thin-wall geometries',
    ],
    typicalApplications: [
      'Automotive housings & brackets',
      'Electric motor & switchgear enclosures',
      'Industrial pump & compressor bodies',
      'Heat dissipation assemblies',
    ],
    image: '/images/casting-aluminium.jpg',
  },
  {
    id: 'brass',
    name: 'Brass Casting',
    subtitle: 'Machinable Copper-Zinc Alloy Solutions',
    description:
      'Brass castings combine copper and zinc to deliver excellent machinability, acoustic and hydraulic performance, and reliable resistance to dezincification and wear.',
    characteristics: [
      'Superior machinability and surface finish',
      'Corrosion resistance in fluid and marine environments',
      'Reliable dimensional stability',
      'Non-sparking and low-friction properties',
    ],
    typicalApplications: [
      'Fluid control valves & manifolds',
      'Plumbing & industrial pipe fittings',
      'Electrical terminals & connectors',
      'Precision instrumentation hardware',
    ],
    image: '/images/casting-copper.jpg',
  },
  {
    id: 'bronze',
    name: 'Bronze Casting',
    subtitle: 'High-Load Bearing & Wear-Resistant Alloys',
    description:
      'Bronze alloys are engineered for demanding mechanical duty cycles requiring low friction against steel, high load-bearing capacity, and endurance in harsh operating conditions.',
    characteristics: [
      'Exceptional wear and galling resistance',
      'High fatigue strength under cyclic loads',
      'Resistance to saltwater and chemical corrosion',
      'Optimal bearing and bushing performance',
    ],
    typicalApplications: [
      'Heavy machinery bushings & sleeves',
      'Worm gears & thrust washers',
      'Marine propulsion & pump impellers',
      'Industrial valve seats & wear plates',
    ],
    image: '/images/industry-machinery.jpg',
  },
  {
    id: 'copper-alloy',
    name: 'Copper Alloy Casting',
    subtitle: 'High-Conductivity Power & Thermal Castings',
    description:
      'Specialized copper alloy castings serve electrical, metallurgical, and thermal management applications where maximum current-carrying capacity and heat transfer are paramount.',
    characteristics: [
      'High electrical and thermal conductivity',
      'Resistance to thermal fatigue',
      'Strong metallurgical soundness',
      'Suitable for heavy-duty power distribution',
    ],
    typicalApplications: [
      'High-current switchgear & busbar clamps',
      'Furnace cooling elements & tuyeres',
      'Welding equipment components',
      'Transformer & generator hardware',
    ],
    image: '/images/casting-copper.jpg',
  },
  {
    id: 'zinc-alloy',
    name: 'Zinc Alloy Casting',
    subtitle: 'High-Precision Near-Net-Shape Components',
    description:
      'Zinc alloy casting enables tight dimensional tolerances, crisp surface detail, and thin-section structural parts with minimal secondary machining requirements.',
    characteristics: [
      'High fluidity for intricate geometries',
      'Tight dimensional repeatability',
      'Smooth as-cast surface quality',
      'Good impact strength and rigidity',
    ],
    typicalApplications: [
      'Precision industrial hardware & latches',
      'Automotive sensor & actuator housings',
      'Electronic shielding enclosures',
      'Mechanical linkage components',
    ],
    image: '/images/casting-zinc.jpg',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  detail: string;
}

export const MANUFACTURING_WORKFLOW: ProcessStep[] = [
  {
    step: '01',
    title: 'Material Selection',
    summary: 'Alloy specification & charge planning',
    detail:
      'Raw non-ferrous ingots and alloying elements are selected to align with target mechanical, thermal, and chemical composition requirements.',
  },
  {
    step: '02',
    title: 'Metal Preparation',
    summary: 'Charge weighing, cleaning & preheating',
    detail:
      'Careful charge preparation minimizes moisture, oxide inclusions, and contamination prior to furnace charging.',
  },
  {
    step: '03',
    title: 'Melting',
    summary: 'Controlled thermal & atmosphere management',
    detail:
      'Non-ferrous alloys are melted under controlled temperature profiles, followed by degassing and fluxing to maintain melt cleanliness.',
  },
  {
    step: '04',
    title: 'Mould Preparation',
    summary: 'Pattern alignment & cavity conditioning',
    detail:
      'Moulds and cores are prepared, dressed, and inspected to ensure accurate cavity geometry, proper venting, and controlled gating.',
  },
  {
    step: '05',
    title: 'Casting',
    summary: 'Controlled molten metal pouring',
    detail:
      'Molten metal is transferred and poured at calibrated temperatures and laminar flow rates to fill intricate cavities without turbulence.',
  },
  {
    step: '06',
    title: 'Cooling & Solidification',
    summary: 'Directional thermal extraction',
    detail:
      'Controlled solidification promotes uniform grain structure and minimizes shrinkage porosity across varying section thicknesses.',
  },
  {
    step: '07',
    title: 'Finishing',
    summary: 'Fettling, runner removal & surface dressing',
    detail:
      'Solidified castings undergo gate and riser removal, deburring, shot blasting or surface conditioning to achieve clean industrial geometry.',
  },
  {
    step: '08',
    title: 'Inspection',
    summary: 'Visual, dimensional & integrity verification',
    detail:
      'Finished components are evaluated for surface soundness, dimensional conformance, and alignment with customer engineering drawings.',
  },
];

export const INDUSTRIES_LIST = [
  {
    id: 'automotive',
    name: 'Automotive & Mobility',
    description:
      'Lightweight aluminium and precision zinc-alloy castings support powertrain brackets, thermal management housings, and structural sub-assemblies.',
    applications: ['Engine & transmission brackets', 'Thermal & fluid housings', 'EV battery & inverter enclosures'],
    image: '/images/casting-aluminium.jpg',
  },
  {
    id: 'electrical',
    name: 'Electrical & Electronics',
    description:
      'High-conductivity copper, brass, and non-magnetic aluminium castings provide reliable current paths, switchgear hardware, and EMI-shielded enclosures.',
    applications: ['Switchgear clamps & terminals', 'Explosion-proof & IP enclosures', 'Busbar & transformer hardware'],
    image: '/images/casting-copper.jpg',
  },
  {
    id: 'machinery',
    name: 'Industrial Machinery',
    description:
      'Wear-resistant bronze and robust non-ferrous castings power heavy-duty gearboxes, bearings, hydraulic manifolds, and rotating equipment.',
    applications: ['Bronze bushings & wear plates', 'Hydraulic pump & valve bodies', 'Gearbox & bearing housings'],
    image: '/images/industry-machinery.jpg',
  },
  {
    id: 'engineering',
    name: 'Engineering Equipment',
    description:
      'Custom non-ferrous cast components engineered for precision instrumentation, fluid handling systems, and specialized OEM assemblies.',
    applications: ['Flow meter & valve bodies', 'Compressor & blower impellers', 'Precision actuator housings'],
    image: '/images/casting-copper.jpg',
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure & Energy',
    description:
      'Corrosion-resistant brass, bronze, and aluminium castings designed for outdoor utility hardware, water distribution, and energy infrastructure.',
    applications: ['Utility pole & substation fittings', 'Industrial waterworks valves', 'Solar & wind mounting hardware'],
    image: '/images/hero-foundry.jpg',
  },
  {
    id: 'general',
    name: 'General Industrial Manufacturing',
    description:
      'Scalable non-ferrous casting solutions tailored for diverse industrial OEMs seeking repeatable metallurgy and dependable supply partnerships.',
    applications: ['Custom OEM structural castings', 'Material handling components', 'Process plant hardware'],
    image: '/images/hero-furnace.jpg',
  },
];

export const QUALITY_PILLARS = [
  {
    title: 'Material Consistency',
    description:
      'Disciplined raw material verification and melt control practices aimed at maintaining consistent alloy composition and metallurgical soundness.',
  },
  {
    title: 'Process Monitoring',
    description:
      'Structured tracking of melting temperatures, pouring parameters, and solidification conditions to reduce variability across production batches.',
  },
  {
    title: 'Dimensional Accuracy',
    description:
      'Attention to pattern integrity, mould alignment, and finishing tolerances to meet engineering drawing requirements.',
  },
  {
    title: 'Inspection Principles',
    description:
      'Systematic visual and dimensional checks at critical stages from incoming charge material to finished casting dispatch.',
  },
  {
    title: 'Continuous Improvement',
    description:
      'Ongoing refinement of gating design, thermal management, and shop-floor discipline to elevate yield and component reliability.',
  },
  {
    title: 'Customer Requirements',
    description:
      'Collaborative review of component specifications, alloy suitability, and application demands before production execution.',
  },
];
