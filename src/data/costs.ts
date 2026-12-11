export type CalculatorProjectKey =
  | 'house-demolition'
  | 'mobile-home'
  | 'pool-removal'
  | 'concrete-removal'
  | 'land-clearing'
  | 'basement-excavation';

export interface CostGuidePage {
  readonly slug: string;
  readonly calcKey: CalculatorProjectKey;
  readonly title: string;
  readonly seoTitle: string;
  readonly metaDescription: string;
  readonly heroHeading: string;
  readonly heroSubheading: string;
  readonly benchmarkRange: string;
  readonly unitLabel: string;
  readonly serviceHref: string;
  readonly serviceLabel: string;
  readonly geoAnswer: string;
  readonly costDrivers: ReadonlyArray<{ readonly factor: string; readonly impact: string; readonly detail: string }>;
  readonly scopeBreakdown: ReadonlyArray<{ readonly item: string; readonly typicalRange: string; readonly notes: string }>;
  readonly regionalNotes: ReadonlyArray<{ readonly title: string; readonly detail: string }>;
  readonly checklist: ReadonlyArray<string>;
  readonly faqs: ReadonlyArray<{ readonly question: string; readonly answer: string }>;
}

export interface CalculatorPreset {
  readonly key: CalculatorProjectKey;
  readonly label: string;
  readonly unitName: string;
  readonly unitStep: number;
  readonly unitMin: number;
  readonly unitMax: number;
  readonly defaultUnits: number;
  readonly lowRatePerUnit: number;
  readonly highRatePerUnit: number;
  readonly baseMobilizationLow: number;
  readonly baseMobilizationHigh: number;
  readonly summaryNote: string;
  readonly serviceHref: string;
  readonly guideHref: string;
  readonly optionLabel: string;
  readonly options: ReadonlyArray<{
    readonly id: string;
    readonly label: string;
    readonly lowAdd: number;
    readonly highAdd: number;
    readonly multiplier?: number;
  }>;
}

export const calculatorPresets: ReadonlyArray<CalculatorPreset> = [
  {
    key: 'house-demolition',
    label: 'House Demolition',
    unitName: 'Living Area (Sq Ft)',
    unitStep: 100,
    unitMin: 800,
    unitMax: 6000,
    defaultUnits: 1800,
    lowRatePerUnit: 5.5,
    highRatePerUnit: 11.5,
    baseMobilizationLow: 2500,
    baseMobilizationHigh: 4500,
    summaryNote: 'Planning estimate includes mechanical tear-down, debris load-out, landfill tipping allowance, and rough grade.',
    serviceHref: '/services/residential-demolition/home-demolition/',
    guideHref: '/costs/house-demolition-cost-georgia/',
    optionLabel: 'Foundation Type',
    options: [
      { id: 'pier-crawl', label: 'Pier & Beam / Crawlspace', lowAdd: 0, highAdd: 1200 },
      { id: 'slab', label: 'Concrete Slab-on-Grade (+Slab Removal)', lowAdd: 1800, highAdd: 3600 },
      { id: 'basement', label: 'Full Basement (+Wall Removal & Backfill)', lowAdd: 4200, highAdd: 8500 },
    ],
  },
  {
    key: 'mobile-home',
    label: 'Mobile / Manufactured Home Removal',
    unitName: 'Home Length (Linear Ft)',
    unitStep: 4,
    unitMin: 40,
    unitMax: 84,
    defaultUnits: 64,
    lowRatePerUnit: 55,
    highRatePerUnit: 110,
    baseMobilizationLow: 1600,
    baseMobilizationHigh: 3200,
    summaryNote: 'Planning estimate covers dismantling, frame/axle handling, C&D disposal, and clean pad clearance.',
    serviceHref: '/services/residential-demolition/mobile-home-removal/',
    guideHref: '/costs/mobile-home-removal-cost-georgia/',
    optionLabel: 'Configuration',
    options: [
      { id: 'single-wide', label: 'Single-Wide Unit', lowAdd: 0, highAdd: 800 },
      { id: 'double-wide', label: 'Double-Wide Unit', lowAdd: 1800, highAdd: 3500 },
      { id: 'additions', label: 'Double-Wide + Porch / Carport / Concrete Pad', lowAdd: 2900, highAdd: 5400 },
    ],
  },
  {
    key: 'pool-removal',
    label: 'Pool Demolition & Fill-In',
    unitName: 'Pool Surface Area (Sq Ft)',
    unitStep: 50,
    unitMin: 250,
    unitMax: 1200,
    defaultUnits: 500,
    lowRatePerUnit: 9,
    highRatePerUnit: 19,
    baseMobilizationLow: 2400,
    baseMobilizationHigh: 4500,
    summaryNote: 'Covers draining verification, shell breaking or full excavation, imported clean fill, and compaction lifts.',
    serviceHref: '/services/residential-demolition/pool-removal/',
    guideHref: '/costs/pool-removal-cost-georgia/',
    optionLabel: 'Removal Method',
    options: [
      { id: 'partial', label: 'Partial Demolition (Drain Holes & Crush-in-Place)', lowAdd: 0, highAdd: 1200 },
      { id: 'full-gunite', label: 'Full Excavation (100% Concrete Shell Removal)', lowAdd: 3500, highAdd: 7500 },
      { id: 'tight-access', label: 'Full Excavation + Tight Backyard Access', lowAdd: 4800, highAdd: 9500 },
    ],
  },
  {
    key: 'concrete-removal',
    label: 'Concrete Slab & Driveway Removal',
    unitName: 'Concrete Area (Sq Ft)',
    unitStep: 100,
    unitMin: 200,
    unitMax: 5000,
    defaultUnits: 1000,
    lowRatePerUnit: 3.2,
    highRatePerUnit: 7.5,
    baseMobilizationLow: 1100,
    baseMobilizationHigh: 2200,
    summaryNote: 'Covers saw-cutting, hydraulic breaking, rebar extraction, and concrete recycling or haul-off.',
    serviceHref: '/services/residential-demolition/concrete-removal/',
    guideHref: '/costs/concrete-demolition-cost-georgia/',
    optionLabel: 'Slab Thickness & Reinforcement',
    options: [
      { id: 'standard-4', label: 'Standard Residential Driveway (4" Unreinforced)', lowAdd: 0, highAdd: 400 },
      { id: 'rebar-6', label: 'Reinforced Driveway / Patio (4–6" w/ Rebar or Mesh)', lowAdd: 600, highAdd: 1800 },
      { id: 'commercial-8', label: 'Thick Commercial Pad / Footings (8"+ Heavy Rebar)', lowAdd: 1800, highAdd: 4500 },
    ],
  },
  {
    key: 'land-clearing',
    label: 'Land Clearing & Lot Prep',
    unitName: 'Lot Size (Tenths of an Acre · 10 = 1.0 ac)',
    unitStep: 5,
    unitMin: 5,
    unitMax: 100,
    defaultUnits: 15,
    lowRatePerUnit: 220,
    highRatePerUnit: 490,
    baseMobilizationLow: 1400,
    baseMobilizationHigh: 2600,
    summaryNote: 'Planning estimate for brush, saplings, surface timber clearing, and boundary cleanup across buildable acreage.',
    serviceHref: '/services/specialized-demolition/site-clearing-land-preparation/',
    guideHref: '/costs/land-clearing-cost-georgia/',
    optionLabel: 'Vegetation & Stump Scope',
    options: [
      { id: 'light-mulch', label: 'Light Brush & Understory (Forestry Mulching)', lowAdd: 0, highAdd: 900 },
      { id: 'medium-grub', label: 'Mixed Pine / Hardwood + Stump Grubbing', lowAdd: 1600, highAdd: 4200 },
      { id: 'heavy-haul', label: 'Dense Timber + Off-Site Debris Haul-Off', lowAdd: 3400, highAdd: 7800 },
    ],
  },
  {
    key: 'basement-excavation',
    label: 'Basement & Site Excavation',
    unitName: 'Footprint Area (Sq Ft)',
    unitStep: 100,
    unitMin: 600,
    unitMax: 4500,
    defaultUnits: 1500,
    lowRatePerUnit: 3.5,
    highRatePerUnit: 8.5,
    baseMobilizationLow: 1900,
    baseMobilizationHigh: 3800,
    summaryNote: 'Covers bulk earthmoving for basement cuts, foundation footings, utility trenches, and soil spoil management.',
    serviceHref: '/services/ancillary-demolition/excavation-services/',
    guideHref: '/costs/basement-excavation-cost-georgia/',
    optionLabel: 'Soil & Spoil Handling',
    options: [
      { id: 'stockpile', label: 'Red Clay / Standard Earth (Stockpile Soil On-Site)', lowAdd: 0, highAdd: 1100 },
      { id: 'haul-off', label: 'Standard Earth + Excess Spoil Hauled Off-Site', lowAdd: 2200, highAdd: 5200 },
      { id: 'rock-tight', label: 'Hard Piedmont Rock / Tight Urban Access Allowance', lowAdd: 3800, highAdd: 8900 },
    ],
  },
];

export const costGuides: ReadonlyArray<CostGuidePage> = [
  {
    slug: 'house-demolition-cost-georgia',
    calcKey: 'house-demolition',
    title: 'House Demolition Cost in Georgia',
    seoTitle: 'House Demolition Cost in Georgia | 2026 Price Guide',
    metaDescription: 'Plan your Georgia house tear-down budget. Review typical residential demolition cost ranges per sq ft, foundation removal add-ons, and utility prep.',
    heroHeading: 'House Demolition Cost Guide for Georgia Homeowners',
    heroSubheading: 'Explore benchmark Georgia residential tear-down pricing by square footage, foundation type, and haul-off requirements before requesting a binding site quote.',
    benchmarkRange: '$8,500 – $26,000+',
    unitLabel: '$5.50 – $11.50 / sq ft typical market planning range',
    serviceHref: '/services/residential-demolition/home-demolition/',
    serviceLabel: 'House Demolition Service',
    geoAnswer: 'Most standard single-family house demolitions in Georgia fall within a broad planning range of $8,500 to $26,000+ depending on heated square footage, whether a slab or full basement must be extracted, utility disconnect status, and haul distance to an approved construction and demolition (C&D) landfill. Because municipal permits, septic tank decommissioning under Georgia Department of Public Health rules, and Georgia EPD asbestos surveys vary by structure age and location, final written pricing always follows an on-site walkthrough.',
    costDrivers: [
      { factor: 'Structure Size & Stories', impact: 'Primary Driver', detail: 'Two-story homes and multi-wing floor plans generate higher cubic yardage of framing, roofing, and drywall requiring dump-trailer haul trips.' },
      { factor: 'Foundation Removal', impact: '+$1,800 – $8,500', detail: 'Pier-and-beam crawlspaces clear quickly, whereas concrete slab-on-grade extraction or knocking out poured basement walls and importing structural backfill adds excavator hours and fill.' },
      { factor: 'Asbestos Survey & Abatement', impact: 'Variable (Pre-Walk)', detail: 'Older Georgia structures often require a third-party asbestos inspection prior to demolition; regulated materials must be properly handled before mechanical tear-down begins.' },
      { factor: 'Lot Access & Proximity', impact: 'Equipment / Labor', detail: 'Narrow Atlanta intown driveways, overhead power drops, zero-lot-line neighbors, and steep grades restrict heavy excavator swing and dump-truck staging.' },
    ],
    scopeBreakdown: [
      { item: 'Small Single-Story Frame Home (800 – 1,200 sq ft)', typicalRange: '$6,500 – $12,500', notes: 'Assumes open lot access and crawlspace foundation' },
      { item: 'Standard Georgia Ranch Home (1,500 – 2,200 sq ft)', typicalRange: '$11,000 – $21,000', notes: 'Includes concrete slab removal & rough lot grade' },
      { item: 'Two-Story / Full Basement Home (2,500+ sq ft)', typicalRange: '$18,000 – $34,000+', notes: 'Includes basement wall demolition and compacted backfill' },
      { item: 'Utility Disconnect & Municipal Permit Prep', typicalRange: 'Owner or Line-Item', notes: 'Electric, gas, water meter pull, and septic pump/crush' },
    ],
    regionalNotes: [
      { title: 'Metro Atlanta & Historic Intown Lots', detail: 'Older neighborhoods across Fulton, DeKalb, and Cobb counties typically feature tight setbacks, mature tree-save ordinances, and strict municipal demolition sign-offs.' },
      { title: 'Rural Acreage & Septic Properties', detail: 'Outside municipal sewer service, knocking down a primary dwelling usually requires pumping, crushing, and documenting septic tank abandonment through the county Environmental Health office.' },
    ],
    checklist: [
      'Confirm utility disconnects (Georgia Power/EMC, Atlanta Gas Light or propane, city/county water cap-off)',
      'Verify property boundaries, septic tank/drain field location, and well position',
      'Check city or county building department demolition permit and asbestos survey requirements',
      'Clarify whether concrete slabs, driveways, outbuildings, and trees stay or go',
    ],
    faqs: [
      { question: 'What is included in a typical Georgia house demolition quote?', answer: 'A written demolition estimate typically covers mobilization of excavators and haul trucks, mechanical demolition of the structure, loading and hauling debris to a licensed C&D facility, removing agreed-upon foundations or slabs, and leaving the footprint rough-graded for drainage.' },
      { question: 'How much extra does removing a basement or concrete slab add?', answer: 'Concrete slab extraction usually adds moderate hydraulic breaker and concrete recycling haul costs, while full poured basement demolition increases cost further because perimeter walls must be collapsed and clean imported dirt or stone must be compacted in lifts.' },
      { question: 'Does Georgia require an asbestos inspection before knocking down a house?', answer: 'Under Georgia EPD Asbestos NESHAP rules, commercial, institutional, and multi-building residential demolition sites face strict survey and 10-working-day GEOS notification requirements. Even single-family homeowners often face municipal permit checks or landfill acceptance rules requiring prior testing.' },
    ],
  },
  {
    slug: 'basement-excavation-cost-georgia',
    calcKey: 'basement-excavation',
    title: 'Basement & Site Excavation Cost in Georgia',
    seoTitle: 'Basement Excavation Cost Georgia | Earthmoving Guide',
    metaDescription: 'Estimate Georgia basement and foundation excavation pricing. Compare soil cut rates, Georgia red clay vs. Piedmont rock, and spoil haul-off costs.',
    heroHeading: 'Basement & Foundation Excavation Cost in Georgia',
    heroSubheading: 'See how footprint square footage, cut depth, Georgia Piedmont rock risk, and on-site vs. off-site soil hauling affect excavation budgets statewide.',
    benchmarkRange: '$5,500 – $22,000+',
    unitLabel: '$3.50 – $8.50 / sq ft bulk earthwork planning range',
    serviceHref: '/services/ancillary-demolition/excavation-services/',
    serviceLabel: 'Excavation Services',
    geoAnswer: 'Residential basement and structural foundation excavation in Georgia generally ranges from $5,500 to $22,000+ depending on total cubic yards excavated, cut depth, access for tracked excavators, and whether excavated Georgia clay can stay stockpiled on the lot or must be trucked off-site. Encountering hard granite bedrock in the Piedmont region or high water tables near Coastal Plain creeks can introduce hydraulic hammering or dewatering steps verified prior to final pricing.',
    costDrivers: [
      { factor: 'Cubic Yards & Cut Depth', impact: 'Primary Driver', detail: 'Walkout basements cut into sloped lots move dramatically less soil on the downhill side than a full 9-to-10-foot deep flat-lot basement dig.' },
      { factor: 'Soil Haul-Off vs. On-Site Fill', impact: '+$2,200 – $5,200', detail: 'Stockpiling clean red clay for future lot backfill costs far less than loading and paying dump-truck haul fees for 20+ loads.' },
      { factor: 'Georgia Piedmont Rock / Granite', impact: 'Conditional', detail: 'Solid granite shelves in North and Central Georgia cannot be bucket-dug cleanly and may require hydraulic rock hammering or specialized blasting.' },
      { factor: 'Georgia 811 & Trench Safety', impact: 'Mandatory Scope', detail: 'Deep vertical cuts require safe benching/sloping and 48-hour Georgia 811 locates before mechanized digging starts.' },
    ],
    scopeBreakdown: [
      { item: 'Shallow Strip Footings / Crawlspace Dig', typicalRange: '$3,500 – $7,500', notes: 'Trench footings and pier pads on pre-cleared ground' },
      { item: 'Walkout Basement Cut (1,200 – 1,800 sq ft)', typicalRange: '$6,500 – $13,500', notes: 'On-site soil stockpile assumed where space permits' },
      { item: 'Full Deep Basement + Excess Spoil Haul-Off', typicalRange: '$12,000 – $24,000+', notes: 'Includes tandem dump haul-off and perimeter safety slope' },
      { item: 'Utility / Drainage Line Trenching Add-On', typicalRange: 'Scope-Dependent', notes: 'Quoted by linear footage, depth, and bedding requirements' },
    ],
    regionalNotes: [
      { title: 'North & Metro Georgia Clay + Saprolite', detail: 'Dense Georgia red clay holds vertical cuts fairly well when dry but swells and turns slick when saturated, making drainage control critical during open-hole phases.' },
      { title: 'Coastal Plain High Water Tables', detail: 'Around Savannah, Brunswick, and Southeast Georgia, sandy soils and shallow groundwater limit basement practicality and require slab-on-grade or shallow stem-wall footings.' },
    ],
    checklist: [
      'Call Georgia 811 / EDEN at least two full business days before any digging begins',
      'Provide stamped foundation drawings or dimensioned dig plans with target elevations',
      'Decide before mobilization where good clay topsoil/fill should be stockpiled or hauled',
      'Check county erosion control silt-fence triggers before opening raw soil on site',
    ],
    faqs: [
      { question: 'What makes basement excavation more expensive on smaller Georgia lots?', answer: 'When a tight subdivision lot has no room to stockpile 150 to 300 cubic yards of excavated dirt, every bucket of soil must be loaded directly into tandem dump trucks and hauled to an off-site fill yard, adding trucking and tipping expense.' },
      { question: 'What happens if the excavator hits solid granite rock?', answer: 'Hard Piedmont granite encountered below grade slows standard bucket production. Quotes normally handle rock via an hourly hydraulic hammer rate or change-order allowance after test pits or site excavation expose the rock seam.' },
      { question: 'Is finish grading included with basement excavation?', answer: 'Excavation covers rough bulk earthmoving, footings, and backfill after walls go up. Final topsoil spreading and laser finish grading is typically quoted as a separate sitework step once construction traffic ends.' },
    ],
  },
  {
    slug: 'land-clearing-cost-georgia',
    calcKey: 'land-clearing',
    title: 'Land Clearing Cost per Acre in Georgia',
    seoTitle: 'Land Clearing Cost per Acre Georgia | Lot Prep Prices',
    metaDescription: 'Compare Georgia land clearing prices per acre for forestry mulching vs. full excavator grubbing, brush removal, and residential lot preparation.',
    heroHeading: 'Land Clearing & Lot Prep Cost Guide in Georgia',
    heroSubheading: 'Understand realistic Georgia per-acre and half-acre budgets for brush clearing, tree-line preservation, stump grubbing, and C&D debris haul-off.',
    benchmarkRange: '$2,500 – $9,500 / acre',
    unitLabel: '$2,200 – $4,900 per acre typical density range',
    serviceHref: '/services/specialized-demolition/site-clearing-land-preparation/',
    serviceLabel: 'Land Clearing & Site Prep',
    geoAnswer: 'Land clearing in Georgia typically runs between $2,500 and $9,500+ per acre, driven primarily by tree diameter density, steepness, whether stumps and roots must be excavated (full grubbing) for a home pad, and whether cut debris stays on site as mulch or leaves by dump truck. Light overgrown kudzu, privet, and saplings cost significantly less than clearing mature loblolly pine and hardwood stands down to buildable red clay.',
    costDrivers: [
      { factor: 'Vegetation & Tree Density', impact: 'Primary Driver', detail: 'Overgrown pasture and honeysuckle clear rapidly compared to dense mixed Georgia pines and mature hardwoods exceeding 12–18 inches DBH.' },
      { factor: 'Forestry Mulching vs. Stump Grubbing', impact: 'Method Split', detail: 'Mulching grinds brush above grade leaving roots intact for natural areas; structural house pads require pulling stumps and roots cleanly.' },
      { factor: 'Material Haul-Off vs. On-Site Management', impact: '+$1,800 – $4,500+', detail: 'Chipping or stacking clear brush within large acreage avoids commercial roll-off or logging dump fees required on tight suburban lots.' },
      { factor: 'Permits & Stream Buffers', impact: 'Local Rules', detail: 'Land disturbance exceeding 1.0 acre—or clearing within 200 feet of Georgia state waters—triggers local LDA permits and 25-ft or 50-ft vegetative stream buffers.' },
    ],
    scopeBreakdown: [
      { item: 'Half-Acre Suburban House Lot (Light–Medium)', typicalRange: '$2,200 – $4,800', notes: 'Building envelope cleared; perimeter trees preserved' },
      { item: '1 Acre Forestry Mulching (Understory/Brush)', typicalRange: '$2,500 – $4,500', notes: 'Leaves surface mulch blanket; no below-grade stump pulling' },
      { item: '1 Acre Full Excavator Clearing + Stumps', typicalRange: '$4,500 – $9,500+', notes: 'Stump/root grubbing for driveways, pads, or septic fields' },
      { item: 'Old Shed / Fence Removal Combo', typicalRange: 'Bundled Savings', notes: 'Combining minor structure tear-down avoids dual mobilization' },
    ],
    regionalNotes: [
      { title: 'North Georgia Slopes & Trout Buffers', detail: 'Mountain and foothill properties often sit along cold-water trout streams carrying strict 50-foot undisturbed buffer ordinances that reduce net buildable clearing area.' },
      { title: 'Suburban HOAs & Specimen Tree Ordinances', detail: 'Cities across Metro Atlanta enforce tree-canopy replacement permits requiring flagged tree-save fencing before heavy tracked equipment enters the lot.' },
    ],
    checklist: [
      'Walk and ribbon all trees, property corners, driveways, and privacy buffers to protect',
      'Separate areas needing structural stump removal (house pad/driveway) from natural mulch zones',
      'Verify municipal tree-removal permits and county soil erosion / LDA acreage thresholds',
      'Confirm overhead wire heights and gate width along the equipment approach',
    ],
    faqs: [
      { question: 'Should I choose forestry mulching or excavator stump grubbing?', answer: 'Choose forestry mulching for fence lines, trails, sight lines, and acreage cleanup where roots help prevent Georgia red-clay erosion. Choose full excavator grubbing inside planned house pads, driveways, and septic drain fields where decaying buried roots could cause future settling.' },
      { question: 'Can I clear my lot without pulling stumps everywhere?', answer: 'Yes. Many Georgia landowners grub stumps only inside the home footprint and driveway while selectively thinning or mulching outer acreage, keeping project costs lower and reducing soil disturbance.' },
      { question: 'Is land clearing priced per acre or flat rate?', answer: 'Small residential pads under one acre are usually priced by flat scope after seeing tree size and access, while multi-acre tracts are benchmarked per acre adjusted for timber density and haul requirements.' },
    ],
  },
  {
    slug: 'mobile-home-removal-cost-georgia',
    calcKey: 'mobile-home',
    title: 'Mobile & Manufactured Home Removal Cost in Georgia',
    seoTitle: 'Mobile Home Demolition & Removal Cost Georgia',
    metaDescription: 'Check typical Georgia single-wide and double-wide mobile home demolition costs, frame/steel hauling, skirting cleanup, and pad restoration.',
    heroHeading: 'Mobile Home Demolition & Removal Cost in Georgia',
    heroSubheading: 'Transparent cost planning for dismantling older single-wide and double-wide trailers across rural, park, and residential Georgia parcels.',
    benchmarkRange: '$3,800 – $11,500+',
    unitLabel: '$55 – $110 per linear ft typical range',
    serviceHref: '/services/residential-demolition/mobile-home-removal/',
    serviceLabel: 'Mobile Home Removal Service',
    geoAnswer: 'Mobile and manufactured home demolition in Georgia typically costs between $3,800 and $6,800 for an unencumbered single-wide unit and $6,500 to $11,500+ for a double-wide home with add-on porches, roofing overlays, or concrete runner pads. Final cost hinges on steel frame recycling accessibility, personal contents left inside, utility disconnect completion, and distance to a licensed Georgia C&D landfill.',
    costDrivers: [
      { factor: 'Single-Wide vs. Double-Wide Width', impact: 'Primary Driver', detail: 'Double-wide units contain roughly twice the roofing, chassis I-beams, gypsum board, and flooring volume of a single-wide.' },
      { factor: 'Porches, Carports & Concrete Slabs', impact: '+$1,000 – $3,000', detail: 'Site-built stick-framed rooms, metal carports, masonry skirting, and underlying concrete pads add demolition and disposal weight.' },
      { factor: 'Debris & Household Contents', impact: 'Tonnage / Haul', detail: 'Removing appliances, furniture, and old tires left inside the unit increases landfill tipping charges compared to an empty shell.' },
      { factor: 'Utility Cap-Off & Septic Check', impact: 'Site Prep', detail: 'Power drops, well risers, propane tanks, and septic lids must be disconnected and clearly marked before equipment crushes the frame.' },
    ],
    scopeBreakdown: [
      { item: 'Empty Single-Wide Unit (14×60 – 16×80 ft)', typicalRange: '$3,800 – $6,800', notes: 'Includes metal frame haul-off, debris load-out, clean pad' },
      { item: 'Double-Wide Manufactured Home (28×52 – 32×76 ft)', typicalRange: '$6,500 – $10,500', notes: 'Includes dual steel frames and brick/vinyl skirting removal' },
      { item: 'Concrete Runners / Full Slab & Porch Add-On', typicalRange: '+$1,200 – $3,200', notes: 'Adds hydraulic breaking and concrete disposal trips' },
      { item: 'Park / Tight Pad Relocation Protection', typicalRange: 'Scope-Dependent', notes: 'Careful dismantling when neighboring units sit under 15 ft away' },
    ],
    regionalNotes: [
      { title: 'Rural Counties & Family Acreage', detail: 'Replacing an aging 1970s–1990s HUD unit with a newer manufactured or site-built home often leaves existing septic/well hookups in place—tell us upfront which hookups stay untouched.' },
      { title: 'Manufactured Home Parks', detail: 'Tight park lanes often prohibit oversized roll-offs or large excavators, requiring compact track loaders and coordinated lot-by-lot scheduling.' },
    ],
    checklist: [
      'Confirm clear ownership/title cancellation paperwork where required by county tax assessors',
      'Disconnect electric meter/pole feed, gas line, water riser, and sewer lateral',
      'Empty personal belongings, refrigerants, and loose tires prior to arrival if possible',
      'Flag existing septic tank and drain lines so equipment avoids crushing active systems',
    ],
    faqs: [
      { question: 'Can an old Georgia mobile home just be hauled down the road instead of demolished?', answer: 'Units built before HUD code changes or suffering structural rot, roof leaks, or rusted axles rarely qualify for legal highway transport permits or insurance, making on-site mechanical demolition and steel recycling the safer path.' },
      { question: 'What happens to the steel I-beam undercarriage frame?', answer: 'Once upper framing and interior debris are loaded out, crews cut or load the heavy steel chassis beams separately for metal recycling, which helps keep net landfill weight under control.' },
      { question: 'Do you leave the septic tank and power pole intact for my new home?', answer: 'Yes—if your county Environmental Health department approves reusing an existing septic system, we protect the marked tank, lines, well head, and meter pole while clearing only the old unit.' },
    ],
  },
  {
    slug: 'pool-removal-cost-georgia',
    calcKey: 'pool-removal',
    title: 'Inground Pool Removal Cost in Georgia',
    seoTitle: 'Inground Pool Removal Cost Georgia | Fill-In vs. Full',
    metaDescription: 'Compare partial vs. full inground pool demolition cost in Georgia. Learn how concrete shells, compacted fill dirt, and backyard access drive price.',
    heroHeading: 'Inground Pool Removal & Fill-In Cost in Georgia',
    heroSubheading: 'See typical price differences between partial crush-and-fill removal and full concrete shell extraction across Georgia backyards.',
    benchmarkRange: '$5,500 – $18,000+',
    unitLabel: '$9 – $19 / sq ft plus shell extraction & engineered fill variables',
    serviceHref: '/services/residential-demolition/pool-removal/',
    serviceLabel: 'Pool Removal Service',
    geoAnswer: 'Inground swimming pool demolition in Georgia normally spans $5,500 to $18,000+ depending on pool dimensions, shell construction (vinyl/steel vs. thick steel-reinforced gunite concrete), backyard equipment access, and whether you select a partial collapse-and-fill or complete shell removal. Clean imported fill volume, mechanical lift compaction, and municipal build-over rules also drive total cost.',
    costDrivers: [
      { factor: 'Partial Fill-In vs. Full Shell Removal', impact: 'Primary Split', detail: 'Partial removal punches drainage holes and drops upper 18–24 inches of bond beam; full removal breaks out 100% of floor, walls, and decking.' },
      { factor: 'Gunite / Shotcrete vs. Vinyl Liner', impact: '+$2,000 – $5,500', detail: 'Thick poured gunite with heavy #4 rebar takes substantially more hydraulic breaker time and concrete dump loads than a vinyl/steel-wall kit pool.' },
      { factor: 'Backyard Fence & Side-Yard Width', impact: 'Equipment / Labor', detail: 'Side yards narrower than 8–9 feet require mini-excavators and track dumpers to shuttle every yard of broken concrete and fill dirt.' },
      { factor: 'Fill Dirt & Topsoil Compaction', impact: '$1,500 – $4,500', detail: 'Deep diving bowls hold 60–120+ cubic yards of fill, which must be compacted in thin lifts to prevent future lawn sinking.' },
    ],
    scopeBreakdown: [
      { item: 'Vinyl-Liner / Fiberglass Pool Removal + Fill', typicalRange: '$5,500 – $9,500', notes: 'Liner/shell removed, clean fill imported and compacted' },
      { item: 'Partial Gunite Pool Demolition (Crush-in-Place)', typicalRange: '$6,500 – $11,000', notes: 'Drilled floor drainage, upper 24" removed, buried cleanly' },
      { item: 'Full Gunite Pool Extraction (100% Shell Out)', typicalRange: '$11,000 – $18,500+', notes: 'All concrete & rebar hauled off-site; ideal before new building' },
      { item: 'Pool Deck / Patio Concrete Demolition', typicalRange: '+$1,200 – $3,500', notes: 'Sidewalks, coping, diving boards, and equipment pad removal' },
    ],
    regionalNotes: [
      { title: 'Metro Atlanta Real Estate Disclosure Rules', detail: 'Selling or expanding a home over a filled pool often favors full shell extraction so the former pool footprint can safely support future additions, patios, or buyer inspections.' },
      { title: 'Suburban Septic Line Proximity', detail: 'In non-sewered Georgia suburbs, pool equipment and dump trucks must stay off rear septic drain fields while accessing the backyard.' },
    ],
    checklist: [
      'Decide if you ever plan to build a deck footing, garage, or addition over the old pool area',
      'Drain standing water safely and verify electrical pump, heater, and gas lines are shut off',
      'Measure narrowest side-yard gate width or fence panels available for equipment access',
      'Confirm whether surrounding patio concrete and spa basins stay or come out too',
    ],
    faqs: [
      { question: 'When is full pool removal better than partial demolition in Georgia?', answer: 'Choose full concrete extraction if you plan to sell the property without buried-concrete disclosures or plan to build any structure, sunroom, or deep foundation near the pool footprint. Partial fill works mainly for budget yard-reclamation where nothing will be built on top.' },
      { question: 'Why does backyard access affect pool removal pricing so heavily?', answer: 'If dump trucks cannot reach the pool edge or side-yard clearances restrict track loaders, smaller shuttles must make dozens of extra trips hauling wet concrete rubble out and clean backfill dirt in.' },
      { question: 'Will my filled pool sink after Georgia rainstorms?', answer: 'Improperly dumped loose dirt settles quickly. Properly draining the shell, avoiding buried organic logs, and compacting fill dirt in layered lifts keeps final backyard grade stable.' },
    ],
  },
  {
    slug: 'concrete-demolition-cost-georgia',
    calcKey: 'concrete-removal',
    title: 'Concrete Driveway & Slab Removal Cost in Georgia',
    seoTitle: 'Concrete Removal Cost Georgia | Slab & Driveway Prices',
    metaDescription: 'Check Georgia concrete demolition cost per sq ft for driveways, garages, patios, and reinforced commercial pads including haul-off and saw-cutting.',
    heroHeading: 'Concrete Slab, Driveway & Patio Removal Cost in Georgia',
    heroSubheading: 'Calculate realistic budgeting ranges for breaking, rebar separation, saw-cutting, and recycling residential driveways or thick commercial slabs.',
    benchmarkRange: '$1,800 – $12,000+',
    unitLabel: '$3.20 – $7.50 / sq ft typical concrete breaking & haul-off range',
    serviceHref: '/services/residential-demolition/concrete-removal/',
    serviceLabel: 'Concrete Removal Service',
    geoAnswer: 'Concrete driveway and slab demolition in Georgia typically costs between $3.20 and $7.50 per square foot, or $1,800 to $6,500+ for most residential driveways and detached garage pads. Final pricing depends primarily on slab thickness (4-inch residential vs. 8-inch+ commercial), embedded rebar or wire mesh density, perimeter saw-cutting next to attached structures, and proximity to Georgia concrete recycling centers.',
    costDrivers: [
      { factor: 'Slab Thickness & Rebar Density', impact: 'Primary Driver', detail: 'Thick poured warehouse aprons, footings, and heavily rebarred slabs slow hydraulic hammers and require torching or shearing exposed steel.' },
      { factor: 'Minimum Mobilization vs. Area Scale', impact: 'Base Cost', detail: 'Small jobs under 300 sq ft still carry fixed excavator, skid-steer, and dump-truck mobilization minimums, while larger slabs drop per-sq-ft cost.' },
      { factor: 'Precision Perimeter Saw-Cutting', impact: 'Scope Add-On', detail: 'Removing part of a driveway or separating a patio cleanly from an attached house foundation requires diamond wet saw-cutting beforehand.' },
      { factor: 'Clean Concrete Recycling Access', impact: 'Disposal Variance', detail: 'Uncontaminated concrete hauls cleanly to Georgia crushing yards, while dirt/asphalt/wood-mixed rubble pays full C&D landfill tipping.' },
    ],
    scopeBreakdown: [
      { item: 'Residential Patio or Walkway (200 – 450 sq ft)', typicalRange: '$1,800 – $3,200', notes: 'Meets single-day mobilization & clean haul minimum' },
      { item: '2-Car Driveway Removal (700 – 1,200 sq ft, 4–5")', typicalRange: '$2,900 – $5,800', notes: 'Includes apron saw-cut at curb/garage and base cleanup' },
      { item: 'Detached Garage Slab + Perimeter Footings', typicalRange: '$3,800 – $7,500', notes: 'Includes thickened edge beam removal and backfill fill' },
      { item: 'Commercial Parking Pad / Heavy Rebar (2,500+ sq ft)', typicalRange: '$8,500 – $22,000+', notes: 'Excavator hydraulic hammer + multi-load aggregate haul' },
    ],
    regionalNotes: [
      { title: 'Metro Concrete Crushing Yards', detail: 'Clean rebar-separated concrete around Atlanta, Macon, Augusta, and Savannah often enters recycled aggregate crushing streams rather than taking up municipal landfill capacity.' },
      { title: 'Garage & Expansion Joint Protection', detail: 'Dry-crushing concrete tight against your garage slab without first cutting the expansion joint risks fracturing concrete you intend to keep.' },
    ],
    checklist: [
      'Measure total length × width and check visible edge thickness (4 inches vs. thickened edge)',
      'Note whether the slab contains steel rebar, welded wire mesh, or sits adjacent to your home slab',
      'Request Georgia 811 utility marks if shallow irrigation, gas, or low-voltage lines run under sidewalks',
      'Specify whether exposed dirt should simply be raked smooth or prepped for replacement pour',
    ],
    faqs: [
      { question: 'Is concrete priced per square foot or by load in Georgia?', answer: 'Most residential driveways use a minimum mobilization base plus per-square-foot breaking and disposal tonnage. Reinforced 6-to-12-inch slabs and thick footings move pricing upward due to weight and hydraulic hammering time.' },
      { question: 'Can you remove half a driveway and leave the upper pad clean?', answer: 'Yes. We mark and saw-cut along a clean joint line before breaking so vibration does not crack adjacent concrete slabs or brick stoops.' },
      { question: 'What happens to broken concrete rubble after haul-off?', answer: 'Clean concrete free of trash and asphalt is separated from steel rebar and hauled to approved Georgia aggregate recyclers or disposal facilities.' },
    ],
  },
];

export const findCostGuide = (slug: string): CostGuidePage | undefined =>
  costGuides.find((item) => item.slug === slug);
