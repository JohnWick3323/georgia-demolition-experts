import { locations, type Location } from './locations';

export interface CountyHub {
  readonly slug: string;
  readonly name: string;
  readonly displayName: string;
  readonly region: string;
  readonly cities: ReadonlyArray<Location>;
  readonly primaryCity: Location;
  readonly totalPopulation: number;
  readonly epdDistrict: string;
  readonly isCoastalCRD: boolean;
  readonly hasTroutWatershedNote: boolean;
  readonly soilProfiles: ReadonlyArray<string>;
  readonly landmarks: ReadonlyArray<string>;
  readonly waterNote: string;
  readonly metaDescription: string;
}

const REGION_FALLBACK_BY_COUNTY: Record<string, string> = {
  Chattahoochee: 'West Georgia',
  Telfair: 'South Georgia',
  Echols: 'South Georgia',
  Webster: 'Southwest Georgia',
  Crawford: 'Central Georgia',
  Oglethorpe: 'Northeast Georgia',
  Warren: 'East Georgia',
};

// Official 11 coastal counties under Georgia DNR Coastal Resources Division (CRD) jurisdiction.
export const COASTAL_CRD_COUNTIES: ReadonlySet<string> = new Set([
  'Camden',
  'Glynn',
  'McIntosh',
  'Liberty',
  'Bryan',
  'Chatham',
  'Effingham',
  'Long',
  'Wayne',
  'Brantley',
  'Charlton',
]);

const TROUT_WATERSHED_REGIONS: ReadonlySet<string> = new Set([
  'North Georgia',
  'North Georgia Mountains',
  'Northwest Georgia',
  'Northeast Georgia',
]);

function resolveEpdDistrict(region: string, isCoastalCRD: boolean): string {
  if (isCoastalCRD || region === 'Coastal Georgia') {
    return 'Coastal District (Brunswick)';
  }
  switch (region) {
    case 'Metro Atlanta':
      return 'Metro Atlanta District (Atlanta)';
    case 'North Georgia':
    case 'North Georgia Mountains':
    case 'Northwest Georgia':
      return 'Mountain District (Cartersville)';
    case 'Northeast Georgia':
      return 'Northeast District (Athens)';
    case 'Augusta Metro':
    case 'East Georgia':
      return 'East Central District (Augusta)';
    case 'Central Georgia':
    case 'West Georgia':
      return 'West Central District (Macon)';
    case 'Southwest Georgia':
    case 'South Georgia':
    case 'Southeast Georgia':
      return 'Southwest District (Albany)';
    default:
      return 'Georgia EPD Regional Office';
  }
}

export function countySlug(countyName: string): string {
  const normalized = countyName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return normalized.endsWith('-county') ? normalized : `${normalized}-county`;
}

function buildCountyMetaDescription(displayName: string, primaryCityName: string): string {
  const candidates = [
    `Demolition, land clearing & excavation in ${displayName}, GA (${primaryCityName}). Insured crews, EPD compliance & written estimates.`,
    `Demolition & site clearing in ${displayName}, GA near ${primaryCityName}. Insured crews & written estimates.`,
    `Demolition & site clearing in ${displayName}, GA. Insured crews & free estimates.`,
  ];
  for (const c of candidates) {
    if (c.length <= 155) return c;
  }
  return candidates[candidates.length - 1].slice(0, 154).replace(/\s+\S*$/, '') + '.';
}

function buildCountyHubs(): CountyHub[] {
  const grouped = new Map<string, Location[]>();
  for (const loc of locations) {
    const existing = grouped.get(loc.county);
    if (existing) existing.push(loc);
    else grouped.set(loc.county, [loc]);
  }

  return Array.from(grouped.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, countyCities]) => {
      const sortedCities = [...countyCities].sort(
        (a, b) => (b.population ?? 0) - (a.population ?? 0) || a.name.localeCompare(b.name)
      );
      const primaryCity = sortedCities[0];
      const specificRegionCounts = new Map<string, number>();
      for (const c of sortedCities) {
        if (c.region && c.region !== 'Georgia') {
          specificRegionCounts.set(c.region, (specificRegionCounts.get(c.region) ?? 0) + 1);
        }
      }
      const bestSpecificRegion = [...specificRegionCounts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
      const region = bestSpecificRegion ?? REGION_FALLBACK_BY_COUNTY[name] ?? 'Central Georgia';

      const displayName = `${name} County`;
      const isCoastalCRD = COASTAL_CRD_COUNTIES.has(name);
      const hasTroutWatershedNote = TROUT_WATERSHED_REGIONS.has(region);
      const epdDistrict = resolveEpdDistrict(region, isCoastalCRD);
      const totalPopulation = sortedCities.reduce((sum, c) => sum + (c.population ?? 0), 0);

      const soilProfiles = Array.from(
        new Set(sortedCities.map((c) => c.soilType?.trim()).filter((s): s is string => Boolean(s)))
      ).slice(0, 3);

      const landmarks = Array.from(
        new Set(sortedCities.flatMap((c) => c.landmarks.map((l) => l.trim()).filter(Boolean)))
      ).slice(0, 8);

      const firstWaterNote = sortedCities.find((c) => c.waterRestrictions)?.waterRestrictions;
      const waterNote =
        firstWaterNote ??
        `Land-disturbing projects in ${displayName} follow Georgia Erosion & Sedimentation Act (O.C.G.A. § 12-7-1) thresholds and ${
          hasTroutWatershedNote ? '50-ft cold-water trout / 25-ft standard stream buffers' : '25-ft state water buffers'
        }.`;

      return {
        slug: countySlug(name),
        name,
        displayName,
        region,
        cities: sortedCities,
        primaryCity,
        totalPopulation,
        epdDistrict,
        isCoastalCRD,
        hasTroutWatershedNote,
        soilProfiles,
        landmarks,
        waterNote,
        metaDescription: buildCountyMetaDescription(displayName, primaryCity.name),
      };
    });
}

export const countyHubs: ReadonlyArray<CountyHub> = buildCountyHubs();

export function findCountyBySlug(slug: string): CountyHub | undefined {
  return countyHubs.find((c) => c.slug === slug);
}

export function findCountyByName(countyName: string): CountyHub | undefined {
  const target = countySlug(countyName);
  return countyHubs.find((c) => c.slug === target);
}
