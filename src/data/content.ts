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
    id: 'crc-low-mn',
    name: 'CRC Low Mn',
    subtitle: 'Low-Manganese Cold Rolled / Charge Material',
    description:
      'CRC Low Mn material graded for controlled metallurgical charging and precision alloy preparation where low manganese content is required.',
    characteristics: [
      'Controlled low manganese (Mn) composition',
      'Consistent metallurgical purity for melting',
      'Clean surface condition for furnace charging',
      'Predictable melt recovery and alloy balance',
    ],
    typicalApplications: [
      'Precision alloy charge preparation',
      'Controlled non-ferrous & composite melts',
      'Foundry raw material feedstock',
      'Industrial metallurgical processing',
    ],
    image: '/images/casting-aluminium.jpg',
  },
  {
    id: 'crc-high-mn',
    name: 'CRC High Mn',
    subtitle: 'High-Manganese Industrial Charge Material',
    description:
      'CRC High Mn material suited for industrial melting and alloying workflows requiring elevated manganese levels for strength and wear characteristics.',
    characteristics: [
      'Elevated manganese (Mn) content',
      'High structural & wear-oriented alloy contribution',
      'Uniform sizing for efficient furnace charging',
      'Reliable melting behavior',
    ],
    typicalApplications: [
      'High-strength alloy formulation',
      'Wear-resistant industrial castings',
      'Heavy-duty engineering feedstock',
      'Foundry alloying operations',
    ],
    image: '/images/industry-machinery.jpg',
  },
  {
    id: 'copper-99',
    name: 'Copper 99%',
    subtitle: 'High-Purity 99% Copper Material',
    description:
      'High-purity Copper 99% grade designed for electrical, thermal, and high-conductivity non-ferrous casting and industrial applications.',
    characteristics: [
      '99% copper purity grade',
      'Excellent electrical and thermal conductivity',
      'Low impurity profile for clean melting',
      'Superior ductility and corrosion resistance',
    ],
    typicalApplications: [
      'High-conductivity electrical components',
      'Busbars, terminals & switchgear hardware',
      'Thermal management & heat transfer parts',
      'Precision copper alloy casting',
    ],
    image: '/images/casting-copper.jpg',
  },
  {
    id: 'copper-92',
    name: 'Copper 92%',
    subtitle: '92% Copper Alloyed Industrial Grade',
    description:
      'Copper 92% grade offering balanced conductivity, mechanical strength, and machinability for general industrial casting and alloy blending.',
    characteristics: [
      '92% copper composition',
      'Balanced strength and thermal conductivity',
      'Good fluidity for foundry casting',
      'Versatile alloy blending compatibility',
    ],
    typicalApplications: [
      'Industrial fittings & valve components',
      'Bronze & brass alloy preparation',
      'General engineering castings',
      'Electrical & mechanical hardware',
    ],
    image: '/images/casting-copper.jpg',
  },
  {
    id: 'fish-cutting',
    name: 'Fish Cutting',
    subtitle: 'Processed Industrial Metal Cutting Grade',
    description:
      'Fish Cutting processed metal material prepared for convenient furnace charging, uniform melting, and streamlined foundry handling.',
    characteristics: [
      'Sized for convenient furnace charging',
      'Consistent piece geometry for packing density',
      'Cleanly processed for minimal slag',
      'Efficient handling and storage',
    ],
    typicalApplications: [
      'Direct induction & crucible furnace charging',
      'Non-ferrous & allied foundry melting',
      'Batch alloy preparation',
      'Industrial metal recycling & casting',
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
