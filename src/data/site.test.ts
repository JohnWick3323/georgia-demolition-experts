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
});
