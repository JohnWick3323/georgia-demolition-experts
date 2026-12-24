import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { site } from './site';
import { mainServices } from './services';
import { siteworkServices, findSitework } from './services/sitework';

describe('Site configuration', () => {
  it('has required fields', () => {
    expect(site.name).toBeTruthy();
    expect(site.url).toMatch(/^https:\/\//);
    expect(site.phone).toMatch(/^\(\d{3}\) \d{3}-\d{4}$/);
    expect(site.phoneRaw).toMatch(/^\d{10}$/);
    expect(site.email).toContain('@');
  });

  it('excludes unverified street addresses and fake aggregate ratings from site config', () => {
    expect('aggregateRating' in site).toBe(false);
    expect('address' in site).toBe(false);
    expect(site.ghlFormId).toBeTruthy();
  });

  it('has valid opening hours', () => {
    expect(site.openingHoursSpecification.length).toBeGreaterThanOrEqual(1);
    for (const spec of site.openingHoursSpecification) {
      expect(spec.opens).toMatch(/^\d{2}:\d{2}$/);
      expect(spec.closes).toMatch(/^\d{2}:\d{2}$/);
    }
  });
});

describe('Services & Sitework integrity', () => {
  it('has unique category and sub-service slugs', () => {
    const categorySlugs = mainServices.map((m) => m.slug);
    expect(new Set(categorySlugs).size).toBe(categorySlugs.length);
    for (const cat of mainServices) {
      const subSlugs = cat.subServices.map((s) => s.slug);
      expect(new Set(subSlugs).size).toBe(subSlugs.length);
      for (const sub of cat.subServices) {
        expect(sub.parentSlug).toBe(cat.slug);
      }
    }
  });

  it('has valid SEO metadata and existing WebP images for Land Clearing and Excavation', () => {
    expect(siteworkServices.length).toBe(2);
    for (const sw of siteworkServices) {
      expect(findSitework(sw.category, sw.slug)).toBeDefined();
      expect(sw.seoTitle.length).toBeGreaterThanOrEqual(30);
      expect(sw.seoTitle.length).toBeLessThanOrEqual(60);
      expect(sw.metaDescription.length).toBeGreaterThanOrEqual(120);
      expect(sw.metaDescription.length).toBeLessThanOrEqual(160);
      expect(sw.heroImage.alt.length).toBeGreaterThanOrEqual(10);
      expect(sw.heroImage.alt.length).toBeLessThanOrEqual(125);
      expect(existsSync(join(process.cwd(), 'public', sw.heroImage.w640))).toBe(true);
      expect(existsSync(join(process.cwd(), 'public', sw.heroImage.w1280))).toBe(true);
    }
  });

  it('prevents duplicate GTM + GA4 firing in BaseLayout and excludes Header tracking', () => {
    const header = readFileSync(join(process.cwd(), 'src/components/Header.astro'), 'utf8');
    const layout = readFileSync(join(process.cwd(), 'src/layouts/BaseLayout.astro'), 'utf8');
    expect(header).not.toContain('googletagmanager.com');
    expect(header).not.toContain('site.gtmId');
    expect(header).not.toContain('site.ga4Id');
    expect(layout).toContain('site.gtmId ?');
    expect(layout).toContain(': site.ga4Id &&');
    expect(existsSync(join(process.cwd(), 'public/_headers'))).toBe(true);
  });

  it('omits canonical on noindex utility pages (404) and removes unverified since-2010 claims on home/about', () => {
    const layout = readFileSync(join(process.cwd(), 'src/layouts/BaseLayout.astro'), 'utf8');
    const indexSrc = readFileSync(join(process.cwd(), 'src/pages/index.astro'), 'utf8');
    const aboutSrc = readFileSync(join(process.cwd(), 'src/pages/about.astro'), 'utf8');
    expect(layout).toContain('{!noindex && <link rel="canonical"');
    expect(indexSrc).not.toContain('since 2010');
    expect(aboutSrc).not.toContain('since 2010');
    expect(indexSrc).not.toContain('500+');
    expect(aboutSrc).not.toContain('500+');
    expect(indexSrc).not.toContain('handle every permit');
    expect(aboutSrc).not.toContain('handle every permit');
  });

  it('uses clean Organization schema, mobile sticky bar, and no duplicate BreadcrumbList scripts', () => {
    const layout = readFileSync(join(process.cwd(), 'src/layouts/BaseLayout.astro'), 'utf8');
    expect(layout).toContain('"@type": "Organization"');
    expect(layout).not.toContain('streetAddress');
    expect(layout).not.toContain('aggregateRating');
    expect(layout).toContain('id="mobile-sticky-bar"');
    expect(layout).toContain('noindex');

    for (const rel of [
      'src/pages/services/index.astro',
      'src/pages/locations/index.astro',
      'src/pages/about.astro',
      'src/pages/contact.astro',
      'src/pages/faqs.astro',
      'src/pages/privacy-policy.astro',
      'src/pages/terms-and-conditions.astro',
    ]) {
      const src = readFileSync(join(process.cwd(), rel), 'utf8');
      expect(src).not.toContain('"@type": "BreadcrumbList"');
    }

    const cityPage = readFileSync(join(process.cwd(), 'src/pages/locations/[city].astro'), 'utf8');
    expect(cityPage).not.toContain('"@type": "LocalBusiness"');
    expect(cityPage).not.toContain('aggregateRating');

    const cityServicePage = readFileSync(join(process.cwd(), 'src/pages/locations/[city]/[service]/index.astro'), 'utf8');
    expect(cityServicePage).not.toContain('slot="head"');
  });

  it('filters Pakistan & internal dev traffic before GTM/GA4 and explicitly allows AI crawlers in robots.txt', () => {
    const layout = readFileSync(join(process.cwd(), 'src/layouts/BaseLayout.astro'), 'utf8');
    expect(layout).toContain("asia/karachi");
    expect(layout).toContain("gd_internal_traffic");
    expect(layout).toContain("'ga-disable-'+");

    const robots = readFileSync(join(process.cwd(), 'public/robots.txt'), 'utf8');
    for (const bot of ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended']) {
      expect(robots).toContain(`User-agent: ${bot}`);
    }
    expect(robots).toContain('Sitemap: https://georgiademolitionandremoval.com/sitemap-index.xml');
  });

  it('includes valid Phase 2 /costs/ and /permits/ data modules linked to real services', async () => {
    const { costGuides, calculatorPresets } = await import('./costs');
    const { permitTopics } = await import('./permits');

    expect(calculatorPresets.length).toBe(6);
    expect(costGuides.length).toBe(6);
    expect(permitTopics.length).toBe(4);

    const validSubPaths = new Set(
      mainServices.flatMap((ms) => ms.subServices.map((s) => `/services/${ms.slug}/${s.slug}/`))
    );
    for (const guide of costGuides) {
      expect(guide.seoTitle.length).toBeLessThanOrEqual(60);
      expect(validSubPaths.has(guide.serviceHref)).toBe(true);
    }
    for (const topic of permitTopics) {
      expect(topic.seoTitle.length).toBeLessThanOrEqual(60);
    }
  });

  it('includes Phase 2B /credentials/ and /disposal/, service exclusion blocks, and Phase 3 anti-doorway hygiene', async () => {
    const { credentialCheckpoints, disposalStreams } = await import('./trust');
    const { serviceScopeNotes, WAVE1_PRUNED_SUBSERVICES } = await import('./services');
    const { locations } = await import('./locations');

    expect(credentialCheckpoints.length).toBe(4);
    expect(disposalStreams.length).toBe(4);
    expect(Object.keys(serviceScopeNotes)).toEqual([
      'home-demolition',
      'mobile-home-removal',
      'pool-removal',
      'concrete-removal',
      'fire-water-restoration',
      'selective-demolition',
    ]);
    expect(WAVE1_PRUNED_SUBSERVICES.size).toBe(5);

    const uniqueCounties = new Set(locations.map((l) => l.county));
    expect(uniqueCounties.size).toBe(159);
    for (const loc of locations) {
      expect(loc.testimonial?.author).not.toBe('Local Customer');
    }

    const configSrc = readFileSync(join(process.cwd(), 'astro.config.mjs'), 'utf8');
    expect(configSrc).toContain('sitemap-index.xml');
    expect(configSrc).toContain('entryLimit = 500');

    const redirectsSrc = readFileSync(join(process.cwd(), 'public/_redirects'), 'utf8');
    expect(redirectsSrc.toLowerCase()).not.toContain('carolina');

    for (const fnRel of [
      'functions/north-carolina/[[path]].js',
      'functions/south-carolina/[[path]].js',
    ]) {
      const fnSrc = readFileSync(join(process.cwd(), fnRel), 'utf8');
      expect(fnSrc).toContain('status: 410');
      expect(fnSrc).toContain('noindex, nofollow');
    }
  });

  it('validates Phase 4 Wave 2 consolidation, 159 county hubs, meta cleanup, edge 301s, and lead tracking', async () => {
    const { countyHubs, COASTAL_CRD_COUNTIES, countySlug } = await import('./counties');
    const { locations } = await import('./locations');
    const { PROTECTED_CITY_SUBSERVICES, PROTECTED_TIERC_CITY_SERVICES } = await import('./services');

    expect(countyHubs.length).toBe(159);
    expect(COASTAL_CRD_COUNTIES.size).toBe(11);
    expect(countyHubs.filter((c) => c.isCoastalCRD).length).toBe(11);
    expect(new Set(countyHubs.map((c) => c.slug)).size).toBe(159);
    expect(countyHubs.every((c) => c.slug.endsWith('-county'))).toBe(true);
    expect(countyHubs.reduce((sum, c) => sum + c.cities.length, 0)).toBe(576);
    expect(countyHubs.every((c) => c.metaDescription.length <= 155)).toBe(true);
    expect(countySlug('McDuffie')).toBe('mcduffie-county');
    expect(countySlug('Jeff Davis')).toBe('jeff-davis-county');

    expect(PROTECTED_CITY_SUBSERVICES.size).toBe(35);
    expect(PROTECTED_CITY_SUBSERVICES.has('chamblee/residential-demolition/pool-removal')).toBe(false);
    expect(PROTECTED_TIERC_CITY_SERVICES.size).toBe(1);
    expect(PROTECTED_TIERC_CITY_SERVICES.has('fitzgerald/post-demolition')).toBe(true);

    const locRaw = readFileSync(join(process.cwd(), 'src/data/locations.ts'), 'utf8');
    expect(locRaw).not.toContain('Georgia County');

    // Sync & unit-test functions/locations/[city]/[[rest]].js
    const fnPath = join(process.cwd(), 'functions/locations/[city]/[[rest]].js');
    const fnSrc = readFileSync(fnPath, 'utf8');
    expect(fnSrc).toContain('status !== 404');
    const locFn = await import('../../functions/locations/[city]/[[rest]].js');

    const callFn = async (urlPath: string, city: string, rest: string[], nextStatus: number) =>
      locFn.onRequest({
        request: new Request(`https://georgiademolitionandremoval.com${urlPath}`),
        params: { city, rest },
        next: async () => new Response('body', { status: nextStatus }),
      });

    // 1. Live static 200 passthrough
    const passRes = await callFn('/locations/gainesville/core-demolition/residential-demolition-service/', 'gainesville', ['core-demolition', 'residential-demolition-service'], 200);
    expect(passRes.status).toBe(200);

    // 2. Pruned Tier B subservice -> 301 /locations/:city/:service/
    const tierBRes = await callFn('/locations/chamblee/residential-demolition/pool-removal/', 'chamblee', ['residential-demolition', 'pool-removal'], 404);
    expect(tierBRes.status).toBe(301);
    expect(tierBRes.headers.get('location')).toBe('https://georgiademolitionandremoval.com/locations/chamblee/residential-demolition/');

    // 3. Pruned Tier C service -> 301 /locations/:city/
    const tierCRes = await callFn('/locations/abbeville/core-demolition/', 'abbeville', ['core-demolition'], 404);
    expect(tierCRes.status).toBe(301);
    expect(tierCRes.headers.get('location')).toBe('https://georgiademolitionandremoval.com/locations/abbeville/');

    // 4. Legacy Tier A service -> 301 /locations/:city/
    const tierARes = await callFn('/locations/macon/residential-demolition/', 'macon', ['residential-demolition'], 404);
    expect(tierARes.status).toBe(301);
    expect(tierARes.headers.get('location')).toBe('https://georgiademolitionandremoval.com/locations/macon/');

    // 5. Unknown city -> 404
    const missRes = await callFn('/locations/nonexistent-city/core-demolition/', 'nonexistent-city', ['core-demolition'], 404);
    expect(missRes.status).toBe(404);

    // Verify all 576 cities and 91 Tier B cities exist inside the function source
    const tierBCount = locations.filter((l) => (l.population ?? 0) >= 10000 && (l.population ?? 0) < 50000).length;
    expect(tierBCount).toBe(91);
    for (const loc of locations) {
      expect(fnSrc).toContain(`"${loc.slug}"`);
    }

    // Thank-you page & sitemap checks
    const tySrc = readFileSync(join(process.cwd(), 'src/pages/thank-you.astro'), 'utf8');
    expect(tySrc).toContain('noindex={true}');
    expect(tySrc).toContain('generate_lead');
    expect(tySrc).toContain('asia/karachi');

    const configSrc = readFileSync(join(process.cwd(), 'astro.config.mjs'), 'utf8');
    expect(configSrc).toContain("'/thank-you/'");
    expect(configSrc).toContain("'/counties/'");
    expect(configSrc).toContain('counties: []');

    const cityTpl = readFileSync(join(process.cwd(), 'src/pages/locations/[city].astro'), 'utf8');
    expect(cityTpl).not.toContain('Permit handling included');

    const countyTpl = readFileSync(join(process.cwd(), 'src/pages/counties/[slug].astro'), 'utf8');
    expect(countyTpl).toContain('rawTitle={true}');
    const faqsTpl = readFileSync(join(process.cwd(), 'src/pages/faqs.astro'), 'utf8');
    expect(faqsTpl.toLowerCase()).not.toContain('permit handling included');
    const servicesRaw = readFileSync(join(process.cwd(), 'src/data/services.ts'), 'utf8');
    expect(servicesRaw).not.toContain('All Georgia county permit handling');
  });
});
