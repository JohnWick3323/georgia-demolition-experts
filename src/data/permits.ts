export interface PermitTopicPage {
  readonly slug: string;
  readonly shortLabel: string;
  readonly title: string;
  readonly seoTitle: string;
  readonly metaDescription: string;
  readonly heroHeading: string;
  readonly heroSubheading: string;
  readonly authorityName: string;
  readonly primaryStatute: string;
  readonly leadTime: string;
  readonly geoAnswer: string;
  readonly checkpoints: ReadonlyArray<{ readonly title: string; readonly requirement: string; readonly appliesTo: string }>;
  readonly agencyDetails: ReadonlyArray<{ readonly label: string; readonly value: string }>;
  readonly relatedLinks: ReadonlyArray<{ readonly label: string; readonly href: string }>;
  readonly checklist: ReadonlyArray<string>;
  readonly faqs: ReadonlyArray<{ readonly question: string; readonly answer: string }>;
}

export const permitTopics: ReadonlyArray<PermitTopicPage> = [
  {
    slug: 'asbestos-neshap-georgia-epd',
    shortLabel: 'Georgia EPD Asbestos & GEOS',
    title: 'Georgia EPD Asbestos NESHAP & GEOS 10-Day Rules',
    seoTitle: 'Georgia EPD Asbestos Demolition Permit & 10-Day Rule',
    metaDescription: 'Understand Georgia EPD Asbestos NESHAP demolition rules, the 10-working-day GEOS filing window, residential vs. commercial triggers, and 6 EPD district offices.',
    heroHeading: 'Georgia EPD Asbestos Survey & GEOS Notification Rules',
    heroSubheading: 'Verify when Georgia demolition projects require a certified asbestos inspection and a 10-working-day electronic notice before mechanical teardown begins.',
    authorityName: 'Georgia Environmental Protection Division (EPD)',
    primaryStatute: 'O.C.G.A. § 12-12-1 · 40 CFR Part 61 Subpart M (NESHAP)',
    leadTime: '10 working days prior to demolition start',
    geoAnswer: 'Under Georgia Environmental Protection Division (EPD) rules and federal NESHAP standards (40 CFR Part 61 Subpart M), commercial, institutional, public, and multi-structure residential demolitions require a thorough asbestos inspection by an accredited inspector and an electronic notification through the Georgia EPD Online System (GEOS) at least 10 working days before demolition begins. While an isolated single residential structure with four or fewer dwelling units generally qualifies for the federal residential exemption unless demolished as part of a larger installation or urban project, local cities, counties, and Georgia landfills still routinely require documented survey sign-offs prior to issuing permits or accepting debris.',
    checkpoints: [
      {
        title: 'Commercial, Institutional & Multi-Unit Demolition',
        requirement: 'Mandatory thorough asbestos survey + 10-working-day GEOS notification prior to ANY regulated demolition, even when zero asbestos is detected.',
        appliesTo: 'Warehouses, retail buildings, churches, schools, 5+ unit apartments, and multiple homes cleared for one commercial redevelopment.',
      },
      {
        title: 'Single Residential Structure (4 or Fewer Dwelling Units)',
        requirement: 'Typically exempt from federal NESHAP filing when knocked down individually as a private residence, unless municipal code or landfill disposal rules still mandate testing.',
        appliesTo: 'Isolated single-family home tear-downs outside commercial assembly or municipal redevelopment projects.',
      },
      {
        title: 'Regulated Asbestos-Containing Material (RACM) Found',
        requirement: 'Must be removed cleanly under wet containment by a Georgia-licensed asbestos contractor prior to structural wrecking.',
        appliesTo: 'Transite siding, older pipe wrap, vermiculite insulation, popcorn ceilings, and VAT floor tile adhesive exceeding regulated thresholds.',
      },
    ],
    agencyDetails: [
      { label: 'Filing Portal', value: 'Georgia EPD Online System (GEOS)' },
      { label: 'Required Advance Window', value: '10 full working days prior to start date' },
      { label: '6 EPD District Offices', value: 'Metro Atlanta, Mountain (Cartersville), Northeast (Athens), East Central (Augusta), West Central (Macon), Coastal & Southwest (Brunswick / Albany)' },
      { label: 'Contractor Coordination', value: 'Coordinate licensed testing & local municipal sign-offs early during walkthrough' },
    ],
    relatedLinks: [
      { label: 'Commercial Demolition Services', href: '/services/core-demolition/commercial-demolition/' },
      { label: 'House Demolition Cost Guide', href: '/costs/house-demolition-cost-georgia/' },
      { label: 'Georgia Asbestos Abatement Overview', href: '/services/specialized-demolition/asbestos-abatement/' },
    ],
    checklist: [
      'Verify year built and whether multiple houses or commercial structures sit on the same parcel',
      'Order third-party Georgia-licensed asbestos inspection before submitting municipal permit packets',
      'Allow at least 10 full working days if GEOS NESHAP filing applies before scheduling equipment',
      'Keep survey and manifest paperwork on site for city inspectors and C&D landfill scale houses',
    ],
    faqs: [
      { question: 'Does every single-family house in Georgia need a 10-day EPD filing?', answer: 'An isolated single residential building with four or fewer units is generally exempt under federal NESHAP unless it is part of a commercial, highway, or multi-structure redevelopment installation. However, several Georgia municipalities and C&D landfills still ask for a pre-demolition survey.' },
      { question: 'Why is the GEOS filing required even when no asbestos is found?', answer: 'Under NESHAP rules, every regulated commercial or multi-unit demolition triggers the 10-working-day advance notification to Georgia EPD regardless of whether asbestos is present.' },
      { question: 'Who handles utility cutoffs vs. asbestos testing?', answer: 'Property owners normally coordinate licensed environmental testing and electric/gas/water meter pulls ahead of mobilization, or request guidance during our pre-demolition site walkthrough.' },
    ],
  },
  {
    slug: 'georgia-811-utility-locate',
    shortLabel: 'Georgia 811 Utility Locate',
    title: 'Georgia 811 (GUFPA) Utility Locate & Dig Rules',
    seoTitle: 'Georgia 811 Utility Locate & Demolition Prep Rules',
    metaDescription: 'Learn Georgia 811 (GUFPA) locate rules: the 2-business-day notice window, white-lining, tolerance zones, and utility disconnects before digging.',
    heroHeading: 'Georgia 811 Utility Locate & Demolition Safety Rules',
    heroSubheading: 'Avoid underground gas, fiber, and water strikes across Georgia by separating active utility disconnects from mandatory Georgia 811 locate tickets.',
    authorityName: 'Georgia Public Service Commission & Georgia 811 (Utilities Protection Center)',
    primaryStatute: 'O.C.G.A. § 25-9 (Georgia Utility Facility Protection Act · GUFPA)',
    leadTime: '2 full business days (excluding call day, weekends & holidays)',
    geoAnswer: 'Under the Georgia Utility Facility Protection Act (O.C.G.A. § 25-9), any contractor or property owner performing mechanized excavation, stump grubbing, pool removal, or deep demolition must submit a locate request to Georgia 811 (or EDEN online) at least two full business days—and no more than ten business days for standard tickets—before digging starts. Separate from utility locate paint marks, active gas, electrical, and water service meters running into a structure being demolished must be formally capped and disconnected by each utility provider prior to structural wrecking.',
    checkpoints: [
      {
        title: 'Standard 2-Business-Day Locate Window',
        requirement: 'Ticket entered before 4:30 PM ET starts counting the next full business day (large complex projects require 10 business days).',
        appliesTo: 'Foundation excavation, footing trenches, concrete breaking near mains, stump pulling, and pool demolition.',
      },
      {
        title: 'White-Lining & Private Utilities',
        requirement: 'Mark planned dig boundaries in white paint/flags. Remember Georgia 811 marks public member lines only—private septic tanks, wells, and yard lighting require owner or private locator identification.',
        appliesTo: 'All residential, agricultural, and commercial parcels.',
      },
      {
        title: 'Service Disconnections vs. Locates',
        requirement: 'Georgia 811 marking a gas or electric drop does NOT turn off service; utility companies must cut/pull meters beforehand for demolition safety.',
        appliesTo: 'Full structure demolitions and mobile home removals.',
      },
    ],
    agencyDetails: [
      { label: 'Phone / Portal', value: 'Dial 811 or submit via Georgia811.com (EDEN)' },
      { label: 'Ticket Life & Tolerance Zone', value: 'Valid 30 calendar days from start date · hand-dig only within 18" tolerance zone either side of mark' },
      { label: 'Damage Reporting', value: 'Emergency 911 + utility + Georgia 811 notice required for any line contact' },
    ],
    relatedLinks: [
      { label: 'Excavation Services in Georgia', href: '/services/ancillary-demolition/excavation-services/' },
      { label: 'Basement Excavation Cost Guide', href: '/costs/basement-excavation-cost-georgia/' },
      { label: 'House Demolition Service', href: '/services/residential-demolition/home-demolition/' },
    ],
    checklist: [
      'Call or submit Georgia 811 ticket with exact dig footprint white-lined',
      'Wait the full two business days and verify all positive response (PRIS) codes clear',
      'Identify private underground lines not covered by 811 (septic drain lines, detached garage sub-panels, propane)',
      'Obtain written disconnect confirmations for structures scheduled for full demolition',
    ],
    faqs: [
      { question: 'Does Georgia 811 mark my septic tank, irrigation, or private well line?', answer: 'No. Georgia 811 member utilities mark public distribution lines up to the meter or right-of-way. Private lines past the meter, septic systems, wells, and outbuilding feeds must be flagged separately or located privately.' },
      { question: 'How long is a Georgia 811 dig ticket active?', answer: 'A standard Georgia 811 ticket remains valid for 30 calendar days once active work begins, provided paint marks remain visible; otherwise a remark request must be submitted.' },
      { question: 'Who pulls the Georgia 811 ticket before excavation starts?', answer: 'Under GUFPA, the excavating party operating mechanized equipment must hold an active locate ticket under their work scope so positive-response status is verified directly before digging.' },
    ],
  },
  {
    slug: 'georgia-erosion-sediment-control',
    shortLabel: 'Georgia Erosion & Stream Buffers',
    title: 'Georgia Erosion Control, 1-Acre Rule & Stream Buffers',
    seoTitle: 'Georgia Land Clearing Permits, 1-Acre Rule & Buffers',
    metaDescription: 'Check Georgia Erosion & Sedimentation Act (O.C.G.A. § 12-7-1) triggers: 1.0-acre NPDES permits, 200-ft state waters, and 25-ft/50-ft trout buffers.',
    heroHeading: 'Georgia Erosion Control, Acreage Limits & Stream Buffers',
    heroSubheading: 'Know when land clearing or bulk earthwork stays under municipal limits versus triggering NPDES permits, silt fences, and protected Georgia stream buffers.',
    authorityName: 'Georgia EPD & Georgia Soil and Water Conservation Commission (GSWCC)',
    primaryStatute: 'O.C.G.A. § 12-7-1 (Erosion & Sedimentation Act) · NPDES GAR100001',
    leadTime: 'Local LDA review or 14-day NPDES NOI window prior to disturbance',
    geoAnswer: 'Under Georgia’s Erosion and Sedimentation Act (O.C.G.A. § 12-7-1), disturbing one acre or more of land—or clearing within 200 feet of the banks of Georgia state waters—generally triggers a local Land Disturbance Activity (LDA) permit and NPDES Construction Stormwater Notice of Intent (NOI) coverage, along with mandatory silt fencing and GSWCC Level IA certified supervision. Even smaller residential lots must preserve Georgia’s statutory undisturbed vegetative buffers: 25 feet along warm-water streams and 50 feet along classified cold-water trout streams unless an EPD buffer variance is formally granted.',
    checkpoints: [
      {
        title: 'Under 1.0 Acre Stand-Alone Lot Disturbance',
        requirement: 'Usually exempt from statewide NPDES NOI when isolated outside common developments and farther than 200 ft from state waters—still subject to city/county building or tree ordinances.',
        appliesTo: 'Single-family lot clearing, pool digs, and isolated infill house demolitions.',
      },
      {
        title: '1.0 Acre or More (or Part of Larger Common Plan)',
        requirement: 'Triggers NPDES stormwater Notice of Intent (NOI), certified Erosion & Sediment Control Plan, BMP installation, and periodic water-turbidity inspections.',
        appliesTo: 'Acreage residential tracts, commercial site prep, and subdivision clearing.',
      },
      {
        title: '25-Ft Warm-Water & 50-Ft Cold-Water Trout Buffers',
        requirement: 'No land clearing or grubbing allowed inside state stream buffers measured from wrested vegetation point without formal Georgia EPD variance.',
        appliesTo: 'Creeks, rivers, lakes, and North Georgia mountain trout waters statewide.',
      },
    ],
    agencyDetails: [
      { label: 'Local Enforcement', value: 'Local Issuing Authorities (LIAs) across Georgia counties & cities' },
      { label: 'Waterway Trigger', value: '200 feet of State Waters · 25-ft standard / 50-ft Trout Stream buffers' },
      { label: 'Clearing Exception Note', value: 'Selective above-ground forestry mulching reduces bare-soil exposure vs. full root grubbing' },
    ],
    relatedLinks: [
      { label: 'Land Clearing & Site Prep', href: '/services/specialized-demolition/site-clearing-land-preparation/' },
      { label: 'Land Clearing Cost per Acre', href: '/costs/land-clearing-cost-georgia/' },
      { label: 'Excavation Services in Georgia', href: '/services/ancillary-demolition/excavation-services/' },
    ],
    checklist: [
      'Measure total disturbed acreage including driveway, septic field, and staging areas',
      'Check county GIS maps for creeks, wetlands, and Georgia EPD Trout Stream classifications',
      'Check municipal tree-canopy protection or timber-harvest ordinances before cutting',
      'Confirm silt fence, construction exit stone pad, and seed/straw stabilization timing',
    ],
    faqs: [
      { question: 'Can forestry mulching help protect a sloped Georgia lot from erosion?', answer: 'Yes. Because forestry mulching shreds saplings and brush into a protective ground mat without tearing out deep root balls, bare red clay is far less exposed than with full bulldozer/excavator grubbing.' },
      { question: 'Does building inside a smaller 0.4-acre subdivision lot skip erosion rules?', answer: 'If the lot is part of a "larger common plan of development" still under active NPDES permits—or sits near state waters—municipal inspectors commonly still require silt fence and stabilized gravel entrances.' },
      { question: 'Who enforces stream buffers in North Georgia counties?', answer: 'While Georgia EPD administers formal buffer variances under state law, certified Local Issuing Authorities (county/city stormwater and building inspectors) monitor buffer boundaries daily on active permits.' },
    ],
  },
  {
    slug: 'septic-abandonment-coastal-permits-georgia',
    shortLabel: 'DPH Septic & 11 Coastal Counties',
    title: 'Georgia Septic Decommissioning & 11 Coastal CRD Counties',
    seoTitle: 'Georgia Septic Abandonment & Coastal Demolition Rules',
    metaDescription: 'Understand Georgia DPH septic tank pump-and-crush rules (Ch. 511-3-1), well grouting, and extra CRD review across Georgia’s 11 coastal counties.',
    heroHeading: 'Georgia Septic Abandonment & Coastal Zone Demolition Rules',
    heroSubheading: 'Check county Environmental Health requirements for abandoned septic tanks and Georgia Coastal Resources Division coordination along the coast.',
    authorityName: 'Georgia Dept. of Public Health (DPH) & DNR Coastal Resources Division (CRD)',
    primaryStatute: 'Ga. Comp. R. & Regs. Ch. 511-3-1 · Coastal Marshlands / Shore Protection Acts',
    leadTime: '1–3 weeks for pump receipt verification or CRD coastal jurisdiction check',
    geoAnswer: 'When demolishing a rural or suburban Georgia home that will not immediately tie into an approved active septic system, Georgia Department of Public Health rules (Chapter 511-3-1) normally require having a licensed pumper empty the tank, collapsing or punching drainage holes in the tank bottom and top, and backfilling cleanly under county Environmental Health documentation. Along Georgia’s coast, demolition and earthwork near marshlands or tidal dunes in 11 CRD-jurisdiction counties may also require coordination with the Georgia DNR Coastal Resources Division before disturbing shorelines.',
    checkpoints: [
      {
        title: 'Septic Tank Pump, Crush & Fill-In',
        requirement: 'Abandoned concrete, fiberglass, or brick tanks cannot be left hollow under yards due to collapse risk; pump-out receipts often go to the county health inspector.',
        appliesTo: 'Home demolitions and mobile home removals converting lots to open land or city sewer.',
      },
      {
        title: 'Abandoned Drilled or Bored Water Wells',
        requirement: 'Inactive wells on demolished homesteads must be safeguarded or sealed by a Georgia-licensed well contractor under the Water Well Standards Act.',
        appliesTo: 'Older rural farmsteads and pre-subdivision lots.',
      },
      {
        title: '11 Georgia Coastal CRD Counties',
        requirement: 'Chatham, Bryan, Liberty, McIntosh, Glynn, Camden, Effingham, Bulloch, Long, Wayne, and Charlton fall under Georgia Coastal Management Program coordination.',
        appliesTo: 'Coastal demolition, marsh-edge lot clearing, seawall/bulkhead adjacent work, and fill placement.',
      },
    ],
    agencyDetails: [
      { label: 'Septic Oversight', value: 'Local County Board of Health / Environmental Health Department' },
      { label: 'Coastal Oversight', value: 'Georgia DNR Coastal Resources Division (Brunswick, GA)' },
      { label: '11 Coastal Jurisdictions', value: 'Chatham, Bryan, Liberty, McIntosh, Glynn, Camden, Effingham, Bulloch, Long, Wayne, Charlton' },
    ],
    relatedLinks: [
      { label: 'Mobile Home Removal Service', href: '/services/residential-demolition/mobile-home-removal/' },
      { label: 'Pool Removal Service', href: '/services/residential-demolition/pool-removal/' },
      { label: 'Demolition Permits Overview', href: '/permits/' },
    ],
    checklist: [
      'Decide before demolition whether your existing septic system will be reused or permanently abandoned',
      'Keep septic pump-out receipts if your county Environmental Health department requires inspection sign-off',
      'Locate any inactive hand-dug or drilled wells hidden in brush before clearing begins',
      'Check coastal marsh buffer setbacks if the parcel touches tidal waters in Georgia’s 11 coastal counties',
    ],
    faqs: [
      { question: 'Why can’t a demolition crew simply push dirt into an empty septic tank?', answer: 'Unpumped sewage residue or intact hollow concrete lids create serious sinkhole and groundwater hazards. Georgia Environmental Health protocols call for licensed pumping first, followed by crushing/perforating and clean structural fill.' },
      { question: 'What if I plan to rebuild on the same lot using my existing septic tank?', answer: 'Tell our estimator during the walkthrough. We mark the tank lid and absorption field lines clearly so haul trucks and excavators stage strictly on the driveway or opposite side.' },
      { question: 'Do all coastal Savannah or Brunswick lot clearings require CRD permits?', answer: 'Interior upland parcels away from marshlands and shore buffers typically follow local city/county permits, while lots bordering tidal marshes or barrier island dunes face strict Coastal Marshlands or Shore Protection Act review.' },
    ],
  },
];

export const findPermitTopic = (slug: string): PermitTopicPage | undefined =>
  permitTopics.find((item) => item.slug === slug);
