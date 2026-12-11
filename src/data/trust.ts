export interface VerificationStep {
  readonly title: string;
  readonly authority: string;
  readonly whatToCheck: string;
  readonly whereToVerify: string;
}

export interface PaperworkItem {
  readonly label: string;
  readonly issuedBeforeWork: boolean;
  readonly detail: string;
}

export interface DisposalStream {
  readonly material: string;
  readonly pathway: string;
  readonly costFactor: string;
  readonly notes: string;
}

export const credentialCheckpoints: ReadonlyArray<VerificationStep> = [
  {
    title: 'Georgia Business Entity Standing',
    authority: 'Georgia Secretary of State — Corporations Division',
    whatToCheck:
      'Confirm an active domestic or foreign LLC/corporation registration in good standing before signing any contract or issuing a deposit.',
    whereToVerify: 'ecorp.sos.ga.gov',
  },
  {
    title: 'General Liability & Workers Compensation COI',
    authority: 'Direct Insurance Carrier Certificate of Insurance (COI)',
    whatToCheck:
      'Request a current COI issued directly from the contractor insurance agent naming your property owner or general contractor before equipment unloads on site.',
    whereToVerify: 'Request via written estimate packet or call (888) 643-4199',
  },
  {
    title: 'Asbestos Inspection & Abatement Licensing',
    authority: 'Georgia Environmental Protection Division (EPD) — Lead & Asbestos Unit',
    whatToCheck:
      'Any regulated commercial, institutional, or multi-unit asbestos survey or abatement scope must use a Georgia EPD-licensed inspector and contractor alongside GEOS 10-working-day notification.',
    whereToVerify: 'epd.georgia.gov',
  },
  {
    title: 'Municipal & County Demolition Permits',
    authority: 'City Building Inspection / County Development Office',
    whatToCheck:
      'Confirm whether the municipal code requires utility disconnection letters, septic pump/crush documentation (DPH Ch. 511-3-1), or historic review prior to demo issuance.',
    whereToVerify: 'Local city or county building & zoning office',
  },
];

export const preWorkPaperwork: ReadonlyArray<PaperworkItem> = [
  {
    label: 'Written Scope & Exclusions Sheet',
    issuedBeforeWork: true,
    detail:
      'Lists exact structures or acreage to clear, foundations/slabs included or excluded, preserved tree/buffer boundaries, and backfill expectations.',
  },
  {
    label: 'Certificate of Insurance (COI)',
    issuedBeforeWork: true,
    detail:
      'Provided prior to mobilization confirming commercial general liability and workers compensation coverage for project operations.',
  },
  {
    label: 'Utility Disconnect & Georgia 811 Ticket Check',
    issuedBeforeWork: true,
    detail:
      'Active Georgia 811 ticket confirmation (2+ full business days advance under O.C.G.A. § 25-9) plus verified electric, gas, and water disconnects before wrecking.',
  },
  {
    label: 'C&D Disposal & Clean Concrete Routing Plan',
    issuedBeforeWork: true,
    detail:
      'Identifies permitted Georgia C&D landfill tipping vs. clean concrete crushing/steel recycling and confirms septic/well safeguards.',
  },
];

export const credentialsFaqs = [
  {
    question: 'Does Georgia issue one single statewide residential demolition license number?',
    answer:
      'Georgia regulates contractor licensing through the State Licensing Board for Residential and General Contractors alongside local city and county building permits, while Georgia EPD separately licenses asbestos contractors and regulates NESHAP GEOS filings. Property owners should verify business entity standing, insurance certificates, and municipal permit pull authority for their specific parcel.',
  },
  {
    question: 'Can I receive a Certificate of Insurance (COI) before demolition begins?',
    answer:
      'Yes. Request your certificate during estimate approval so our office coordinates carrier documentation prior to equipment mobilization.',
  },
  {
    question: 'Why does utility disconnection sit separate from Georgia 811 paint marks?',
    answer:
      'Georgia 811 locate paint marks identify underground public mains so crews dig safely, but marking a gas or power drop does not turn off active service inside a house or mobile home scheduled for demolition. Utility providers must disconnect meters directly before structural tear-down.',
  },
];

export const disposalStreams: ReadonlyArray<DisposalStream> = [
  {
    material: 'Structural Wood, Drywall, Roofing & Mixed C&D Debris',
    pathway: 'Georgia EPD-Permitted Construction & Demolition (C&D) Landfills',
    costFactor: 'Weighed per ton at county/private transfer scales',
    notes:
      'Loaded cleanly into dump trailers or roll-offs and hauled to permitted Georgia C&D disposal facilities matched to your county corridor.',
  },
  {
    material: 'Clean Concrete Driveways, Footings, Slabs & Block',
    pathway: 'Georgia Aggregate & Concrete Crushing Facilities',
    costFactor: 'Usually priced by load + rebar separation labor',
    notes:
      'Uncontaminated concrete kept free of wood, trash, and asphalt is separated from steel rebar and crushed into reusable road base.',
  },
  {
    material: 'Mobile Home Steel Chassis, Structural I-Beams & Copper/Alum',
    pathway: 'Regional Ferrous & Non-Ferrous Scrap Metal Recyclers',
    costFactor: 'Offsets landfill weight when accessible clean',
    notes:
      'Heavy undercarriage frames and structural steel are cut and segregated prior to general framing haul-out.',
  },
  {
    material: 'Brush, Logs & Organic Land Clearing Slash',
    pathway: 'Forestry Mulching On-Site / Clean Biomass Yards',
    costFactor: 'On-site chipping lowers dump trucking substantially',
    notes:
      'Depending on municipal rules and parcel acreage, clean woody brush is either mulched in place or hauled to permitted biomass/inert yards—never burned illegally without local burn authorization.',
  },
];

export const excludedDisposalMaterials: ReadonlyArray<{ readonly item: string; readonly reason: string }> = [
  {
    item: 'Regulated Asbestos-Containing Material (RACM)',
    reason:
      'Requires prior Georgia EPD survey, GEOS notification, and specialized wet abatement/manifesting before general C&D disposal.',
  },
  {
    item: 'Underground Fuel Storage Tanks & Drums',
    reason:
      'Requires environmental pumping, soil testing, and Georgia EPD UST remediation protocols rather than standard C&D hauling.',
  },
  {
    item: 'Appliances Containing Refrigerants, Lead Batteries & Bulk Tires',
    reason:
      'State landfills reject intact Freon compressors and bulk scrap tires; refrigerants and hazardous items must be reclaimed or removed beforehand.',
  },
  {
    item: 'Liquid Paint, Solvents, Pesticides & Bio-Hazards',
    reason:
      'Standard construction and demolition landfills cannot legally accept liquid chemical wastes.',
  },
];

export const disposalFaqs = [
  {
    question: 'Why do Georgia demolition disposal costs vary between counties?',
    answer:
      'Haul distance to the nearest Georgia EPD-permitted C&D landfill, local county tipping rates per ton, and whether concrete can be routed separately to a clean crushing yard create significant regional differences between Metro Atlanta, North Georgia, and rural South Georgia.',
  },
  {
    question: 'Can broken concrete or tree brush be buried on my Georgia property?',
    answer:
      'Burying demolition wood, drywall, tires, or municipal waste on-site violates Georgia solid waste rules and creates future structural settling. Even clean fill or stump pits face local county inert-disposal and disclosure restrictions.',
  },
  {
    question: 'Do you mix concrete rubble with wood framing in the same dump load?',
    answer:
      'When access allows, we separate clean concrete from mixed framing/roofing debris so heavy concrete reaches aggregate crushers cleanly rather than filling limited landfill cells.',
  },
];
