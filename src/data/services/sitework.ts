export interface SiteworkRichParagraph {
  before: string;
  link?: { label: string; href: string };
  after?: string;
  secondLink?: { label: string; href: string };
  end?: string;
}

export interface SiteworkService {
  readonly category: string;
  readonly slug: string;
  readonly label: string;
  readonly seoTitle: string;
  readonly metaDescription: string;
  readonly heroHeading: string;
  readonly heroLead: string;
  readonly heroImage: {
    readonly w640: string;
    readonly w1280: string;
    readonly width: number;
    readonly height: number;
    readonly alt: string;
  };
  readonly overviewHeading: string;
  readonly overviewParagraphs: ReadonlyArray<SiteworkRichParagraph>;
  readonly checklistHeading: string;
  readonly checklistItems: ReadonlyArray<{ readonly label: string; readonly detail: string }>;
  readonly tableHeading: string;
  readonly tableIntro?: string;
  readonly tableColumns: ReadonlyArray<string>;
  readonly tableRows: ReadonlyArray<ReadonlyArray<string>>;
  readonly estimateHeading: string;
  readonly estimateIntro: string;
  readonly estimateFactors: ReadonlyArray<{ readonly title: string; readonly detail: string }>;
  readonly quotePrepHeading: string;
  readonly quotePrepIntro: string;
  readonly quotePrepItems: ReadonlyArray<string>;
  readonly faqs: ReadonlyArray<{ readonly question: string; readonly answer: string }>;
  readonly relatedLink: {
    readonly prompt: string;
    readonly label: string;
    readonly href: string;
  };
  readonly secondaryLink?: {
    readonly prompt: string;
    readonly label: string;
    readonly href: string;
  };
}

const landClearing: SiteworkService = {
  category: 'specialized-demolition',
  slug: 'site-clearing-land-preparation',
  label: 'Land Clearing',
  seoTitle: 'Land Clearing & Site Prep Georgia | Licensed Contractors',
  metaDescription:
    'Request a free on-site land clearing estimate in Georgia. Stand-alone lot clearing, brush & stump removal with clear site boundaries. Call today.',
  heroHeading: 'Land Clearing & Site Preparation in Georgia',
  heroLead:
    'Stand-alone lot clearing and site preparation across Georgia — tell us what needs to be cleared, which trees or features stay, and how you plan to use the property next.',
  heroImage: {
    w640: '/images/services/land-clearing-lot-640.webp',
    w1280: '/images/services/land-clearing-lot-1280.webp',
    width: 1280,
    height: 714,
    alt: 'Cleared Georgia red-clay residential lot bordered by a preserved pine and hardwood tree line',
  },
  overviewHeading: 'Plan Your Land Clearing Project',
  overviewParagraphs: [
    {
      before:
        'Land clearing prepares a defined residential, commercial, or acreage parcel in Georgia for its next phase — whether you are clearing a home pad, opening an overgrown lot, or removing brush and old structures together. You can book land clearing as a stand-alone service or pair it with demolition on the same site walk.',
    },
    {
      before:
        'Every successful clearing job starts with clear boundaries. Before equipment mobilizes, we walk the property with you to separate what must be removed from the trees, buffers, driveways, and utilities you want protected. If your project also requires digging foundation trenches or moving bulk soil below grade, mention ',
      link: { label: 'excavation services', href: '/services/ancillary-demolition/excavation-services/' },
      after: ' in your request so both scopes are quoted cleanly.',
    },
  ],
  checklistHeading: 'Clear, Keep & Confirm Checklist',
  checklistItems: [
    {
      label: 'What to Clear',
      detail:
        'Overgrown brush, saplings, surface timber, stumps and root systems in building footprints, and any unwanted sheds or old structures on the parcel.',
    },
    {
      label: 'What to Keep',
      detail:
        'Marked specimen trees, privacy buffers along property lines, existing driveways or fencing, septic drain fields, wells, and natural water buffers.',
    },
    {
      label: 'What to Confirm',
      detail:
        'Equipment access width, gate or overhead power-line clearances, how cut vegetation should be handled (hauled off-site vs. chipped on-site), and whether the cleared ground stays natural or moves straight into pad earthwork.',
    },
  ],
  tableHeading: 'Clearing Method Comparison: Forestry Mulching vs. Full Grubbing',
  tableIntro:
    'Choosing the right clearing method prevents foundation delays and avoids unnecessary soil disturbance:',
  tableColumns: ['Factor', 'Forestry Mulching / Brush Clearing', 'Full Clearing, Stump Removal & Grubbing'],
  tableRows: [
    [
      'Best Use Case',
      'Overgrowth, underbrush, fence lines, trails, and pasture reclamation where topsoil should stay intact.',
      'Building pads, driveways, and structural footprints where decaying roots cannot remain underground.',
    ],
    [
      'Root & Stump Handling',
      'Grinds vegetation and surface stumps flush at grade; subsurface root balls remain in place.',
      'Extracts stumps and root systems so clean structural fill and compaction can follow.',
    ],
    [
      'Cut-Material Handling',
      'Leaves a protective organic mulch layer on-site with minimal hauling.',
      'Separates timber, brush, and root debris for haul-away or designated disposal.',
    ],
    [
      'Erosion & Soil Impact',
      'Low soil disturbance; mulch layer helps stabilize Georgia red clay slopes.',
      'Exposes bare earth; requires silt fencing and erosion controls per Georgia guidelines.',
    ],
  ],
  estimateHeading: 'What Affects a Georgia Land Clearing Estimate',
  estimateIntro:
    'Because no two Georgia parcels share the same terrain or tree cover, we provide free written estimates after an on-site walkthrough rather than guessing over the phone:',
  estimateFactors: [
    {
      title: 'Cleared Acreage & Vegetation Density',
      detail: 'Open pine saplings clear much faster than dense mature hardwoods, briars, and tangled undergrowth.',
    },
    {
      title: 'Stump & Root Extraction Scope',
      detail:
        'Grinding flush at grade differs significantly from full root-raking and grubbing required for a home or commercial slab.',
    },
    {
      title: 'Site Access, Slope & Soil Conditions',
      detail:
        'Steep North Georgia grades, wet red clay, narrow urban access in metro neighborhoods, or coastal sandy soils affect machine selection and staging.',
    },
    {
      title: 'Debris Disposal & Georgia EPD Buffers',
      detail:
        'Hauling timber and root balls off-site adds trucking volume. Under the Georgia Erosion and Sedimentation Act (O.C.G.A. § 12-7-1 et seq.), disturbing one acre or more — or clearing within 200 feet of state waters — can trigger local Land Disturbance Permits, silt fencing, and 25-foot (or 50-foot trout stream) natural buffers.',
    },
  ],
  quotePrepHeading: 'What to Include in Your Land Clearing Request',
  quotePrepIntro: 'Sharing these details upfront helps us prepare an accurate on-site walkthrough:',
  quotePrepItems: [
    'Property city/county or street address in Georgia',
    'Approximate area to clear (lot size, staked corners, or a marked aerial screenshot)',
    'What must remain untouched (marked trees, structures, septic/well locations, fences)',
    'Preferred material handling (off-site haul-away vs. on-site chipping/mulching)',
    'Your planned next phase — open land, excavation, or finish grading',
  ],
  faqs: [
    {
      question: 'Can I book land clearing without hiring you for demolition?',
      answer:
        'Yes. We handle stand-alone lot and land clearing across Georgia for vacant parcels, new home builds, and commercial sites, as well as combined clearing and teardown projects when old structures are still standing.',
    },
    {
      question: 'What is the difference between forestry mulching and full grubbing?',
      answer:
        'Forestry mulching shreds brush and small trees into surface mulch while leaving deep root systems in place, which works well for acreage maintenance and erosion control. Full clearing and grubbing removes stumps and roots below grade, which is essential before pouring a building foundation.',
    },
    {
      question: 'Can I clear only part of my property and keep privacy trees?',
      answer:
        'Yes. Before work starts, we confirm marked boundaries, buffer zones, and any specimen trees you want preserved so heavy equipment stays strictly inside the approved clearing footprint.',
    },
    {
      question: 'Do I need a permit to clear land in Georgia?',
      answer:
        'Permit requirements depend on acreage, county ordinances, and proximity to streams or wetlands. Under Georgia EPD rules, disturbing one acre or more — or clearing within 200 feet of state waters — generally requires a local Land Disturbance Permit and erosion controls. We help clarify local requirements during your site assessment.',
    },
    {
      question: 'Is excavation or finish grading included in land clearing?',
      answer:
        'Land clearing covers vegetation, brush, and stump removal. Subsurface digging (excavation services) and final drainage slope (land grading) are separate scopes that can be quoted together if your project needs them.',
    },
    {
      question: 'How do I get an estimate for land clearing in Georgia?',
      answer:
        'Call (888) 643-4199 or submit your property location and clearing goals through our online estimate form. We provide free on-site evaluations and written quotes with no obligation.',
    },
  ],
  relatedLink: {
    prompt: 'Need soil dug or moved after the lot is cleared?',
    label: 'Explore Excavation Services',
    href: '/services/ancillary-demolition/excavation-services/',
  },
  secondaryLink: {
    prompt: 'Preparing a cleared pad for drainage slope?',
    label: 'See Land Grading',
    href: '/services/ancillary-demolition/land-grading/',
  },
};

const excavation: SiteworkService = {
  category: 'ancillary-demolition',
  slug: 'excavation-services',
  label: 'Excavation Services',
  seoTitle: 'Excavation Services in Georgia | Licensed Site Contractors',
  metaDescription:
    'Request a free on-site excavation estimate in Georgia. Foundation digs, utility trenching & earthmoving with Georgia 811 safety. Call (888) 643-4199.',
  heroHeading: 'Excavation Services in Georgia',
  heroLead:
    'Stand-alone foundation excavation, utility trenching, and bulk earthmoving across Georgia — share where soil needs to be dug or moved, site access, and how excavated dirt should be handled.',
  heroImage: {
    w640: '/images/services/site-excavation-earthwork-640.webp',
    w1280: '/images/services/site-excavation-earthwork-1280.webp',
    width: 1280,
    height: 714,
    alt: 'Unbranded hydraulic excavator beside a stepped Georgia red-clay foundation excavation cut',
  },
  overviewHeading: 'Scope Your Excavation Project',
  overviewParagraphs: [
    {
      before:
        'Excavation turns a cleared Georgia parcel into workable elevations — from digging crawl-space, slab, or basement foundations to cutting utility trenches and moving bulk earth. You can hire our crews for stand-alone excavation work or combine earthmoving directly with ',
      link: { label: 'land clearing and site preparation', href: '/services/specialized-demolition/site-clearing-land-preparation/' },
      after: ' or ',
      secondLink: { label: 'foundation removal', href: '/services/residential-demolition/foundation-removal/' },
      end: '.',
    },
    {
      before:
        'Before a bucket touches the dirt, we review your site layout, access constraints, and utility markings so there are no surprises mid-dig. If your primary goal is adjusting final yard slope or stormwater drainage after earthmoving is done, see our separate ',
      link: { label: 'land grading service', href: '/services/ancillary-demolition/land-grading/' },
      after: '.',
    },
  ],
  checklistHeading: 'What to Dig, Where Material Goes & Site Handoff',
  checklistItems: [
    {
      label: 'What Needs to Be Dug or Moved',
      detail:
        'Footing and foundation excavations, utility or drainage trenches, retaining-wall cuts, pool or basement dig-outs, and cut-and-fill earthmoving to target depths.',
    },
    {
      label: 'Where Excavated Material Goes',
      detail:
        'Confirm whether clean spoil should be stockpiled on your property for later backfill, relocated to low areas on the same lot, or hauled off-site.',
    },
    {
      label: 'Site Handoff & Georgia 811 Utilities',
      detail:
        'Share grading plans, survey stakes, and access widths for equipment and dump trucks. Under Georgia law, mechanized digging requires contacting Georgia 811 at least 48 hours (and no more than 10 working days) ahead so public utility lines are marked; private lines such as septic tanks, wells, or secondary outbuilding water/propane runs must also be identified before digging.',
    },
  ],
  tableHeading: 'Common Excavation Scopes & Planning Inputs',
  tableIntro: 'Review how different earthwork scopes are evaluated during your on-site assessment:',
  tableColumns: ['Scope Type', 'Typical Purpose', 'Key Inputs Needed for Your Quote'],
  tableRows: [
    [
      'Foundation & Basement Excavation',
      'Digging footprints for slabs, crawl spaces, footings, or full basements.',
      'Footprint dimensions, target cut depth, soil/water-table conditions, and backfill vs. haul-off preference.',
    ],
    [
      'Utility & Drainage Trenching',
      'Cutting clean trenches for water, power, sewer, septic, or stormwater lines.',
      'Trench length, target depth/width, crossings under driveways/walkways, and public vs. private utility locations.',
    ],
    [
      'Bulk Earthmoving (Cut & Fill)',
      'Moving larger volumes of Georgia clay or sandy loam to prep pads or level grades.',
      'Site plan or elevation targets, haul distance on-site or off-site, and truck staging access.',
    ],
    [
      'Rock & Hard-Ground Excavation',
      'Breaking shallow Piedmont granite or dense rock layers encountered below grade.',
      'Known rock outcrops or geotechnical notes so hydraulic breaker attachments can be scoped cleanly.',
    ],
  ],
  estimateHeading: 'What Affects a Georgia Excavation Estimate',
  estimateIntro:
    'Because subsurface conditions across Georgia vary sharply — from shallow bedrock in North Georgia Piedmont counties to expansive red clay in metro Atlanta and high water tables near the coast — we issue written estimates after a free on-site assessment:',
  estimateFactors: [
    {
      title: 'Excavation Volume & Target Depth',
      detail:
        'Deeper cuts require wider safe slopes or trench shoring, longer cycle times, and greater machine capacity.',
    },
    {
      title: 'Soil Composition & Subsurface Rock',
      detail:
        'Wet Georgia red clay slows loading and cannot be properly compacted while saturated; shallow rock requires hydraulic hammer attachments.',
    },
    {
      title: 'Equipment Access & Proximity to Structures',
      detail:
        'Tight urban lots near existing homes, fences, or overhead lines call for compact excavators and careful spoil staging.',
    },
    {
      title: 'Spoil Hauling vs. On-Site Stockpiling',
      detail:
        'Keeping usable fill on-site reduces dump-truck hauling and disposal fees, while off-site export requires haul capacity and certified fill/disposal routing.',
    },
  ],
  quotePrepHeading: 'What to Include in Your Excavation Estimate Request',
  quotePrepIntro: 'Have these details ready when requesting your on-site walkthrough:',
  quotePrepItems: [
    'Property location (Georgia city/county or street address)',
    'Planned use of the excavated area (new foundation, trench run, pad cut, or structural removal)',
    'Any available site plans, survey sketches, or target depths/dimensions',
    'Site access constraints (gate widths, steep grades, nearby buildings, or overhead wires)',
    'Whether excavated soil should stay on-site or be hauled away',
  ],
  faqs: [
    {
      question: 'Can I request excavation work even if no building is being demolished?',
      answer:
        'Yes. We perform stand-alone residential and commercial excavation across Georgia — including foundation digs, utility trenching, and earthmoving — as well as post-demolition excavation.',
    },
    {
      question: 'Can you quote an excavation project before final engineering plans are finished?',
      answer:
        'We can walk the property and provide a preliminary planning estimate based on your rough footprint and access, then finalize the written bid once target depths and plans are confirmed.',
    },
    {
      question: 'How does excavation differ from land grading?',
      answer:
        'Excavation focuses on digging below grade, trenching, and moving bulk volumes of soil. Land grading shapes and smooths the finished surface slope for drainage and pad preparation. Both can be coordinated on the same project.',
    },
    {
      question: 'Who handles utility locates before digging in Georgia?',
      answer:
        'Georgia 811 locates must be called in at least 48 hours before any mechanized excavation so member electric, gas, water, and telecom lines are marked. Because 811 does not mark private lines (such as septic systems, well lines, or detached-garage feeds), property owners should flag any private underground lines during the site walkthrough.',
    },
    {
      question: 'How does Georgia red clay or rock affect my excavation timeline?',
      answer:
        'Heavy rain saturates Georgia red clay and delays safe digging or compaction, while shallow rock in Piedmont and mountain counties requires hydraulic breakers. We inspect terrain and access during your site visit so potential delays are flagged upfront.',
    },
    {
      question: 'How do I schedule an excavation estimate?',
      answer:
        'Call (888) 643-4199 or send your project location and details through our online estimate form to schedule a free on-site assessment.',
    },
  ],
  relatedLink: {
    prompt: 'Need brush or trees cleared before excavation begins?',
    label: 'Explore Land Clearing & Site Preparation',
    href: '/services/specialized-demolition/site-clearing-land-preparation/',
  },
  secondaryLink: {
    prompt: 'Looking for surface slope and drainage finishing instead?',
    label: 'Compare with Land Grading',
    href: '/services/ancillary-demolition/land-grading/',
  },
};

export const siteworkServices: readonly SiteworkService[] = [landClearing, excavation];

export function siteworkHref(service: Pick<SiteworkService, 'category' | 'slug'>): string {
  return `/services/${service.category}/${service.slug}/`;
}

export function findSitework(category: string, slug: string): SiteworkService | undefined {
  return siteworkServices.find((entry) => entry.category === category && entry.slug === slug);
}
