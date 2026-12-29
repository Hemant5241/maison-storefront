import { expect, test } from '@playwright/test';
import {
  CATEGORY_SLUGS,
  STORAGE_KEYS,
  addCardToCart,
  assertAllVisibleImagesLoaded,
  assertNoHorizontalOverflow,
  assertNoRuntimeErrors,
  attachErrorListeners,
  calculateShippingOracle,
  closeCartDrawerIfOpen,
  discoverAvailableFilters,
  discoverCatalogProducts,
  discoverPdpVariants,
  expectDialogContract,
  fillCheckoutForm,
  formatInrOracle,
  getCartCount,
  getWishlistCount,
  openShopAndPickPurchasable,
  parseInr,
  parseShippingText,
  pickTwoPurchasableProducts,
  readLocalStorageJson,
  selectDeliveryOption,
  submitNewsletter,
} from './helpers';

test.describe('Tier 1 — C1: Brand, Tokens & Media', () => {
  test('T1-C1-01: renders MAISON wordmark, tagline, and page title', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    await expect(page).toHaveTitle(/MAISON/i);
    await expect(page.getByTestId('navbar')).toContainText('MAISON');
    await expect(page.locator('body')).toContainText(/Luxury,\s*with a little more life\./i);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C1-02: exposes locked warm ivory surface and accent CSS tokens', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    const tokens = await page.evaluate(() => {
      const rootStyle = window.getComputedStyle(document.documentElement);
      const bodyStyle = window.getComputedStyle(document.body);
      return {
        bodyBg: bodyStyle.backgroundColor,
        ivory: rootStyle.getPropertyValue('--color-ivory').trim().toUpperCase(),
        coral: rootStyle.getPropertyValue('--color-coral').trim().toUpperCase(),
        lavender: rootStyle.getPropertyValue('--color-lavender').trim().toUpperCase(),
        cobalt: rootStyle.getPropertyValue('--color-cobalt').trim().toUpperCase(),
        butter: rootStyle.getPropertyValue('--color-butter').trim().toUpperCase(),
      };
    });

    expect(tokens.bodyBg).toBe('rgb(250, 247, 242)');
    expect(tokens.ivory).toBe('#FAF7F2');
    expect(tokens.coral).toBe('#E86A58');
    expect(tokens.lavender).toBe('#A992D8');
    expect(tokens.cobalt).toBe('#2248B8');
    expect(tokens.butter).toBe('#F4D35E');

    assertNoRuntimeErrors(collector);
  });

  test('T1-C1-03: loads Cormorant Garamond serif headings and Plus Jakarta Sans body', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    const typography = await page.evaluate(async () => {
      await document.fonts.ready;
      const h1 = document.querySelector('h1');
      const h1Font = h1 ? window.getComputedStyle(h1).fontFamily : '';
      const bodyFont = window.getComputedStyle(document.body).fontFamily;
      return {
        fontsStatus: document.fonts.status,
        h1Font,
        bodyFont,
      };
    });

    expect(typography.fontsStatus).toBe('loaded');
    expect(typography.h1Font).toMatch(/Cormorant Garamond/i);
    expect(typography.bodyFont).toMatch(/Plus Jakarta Sans/i);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C1-04: renders visible editorial and product images with naturalWidth > 0', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');
    const homeImageCount = await page.locator('img').count();
    expect(homeImageCount).toBeGreaterThan(0);
    await assertAllVisibleImagesLoaded(page);

    await page.goto('/shop');
    const shopImageCount = await page.locator('img').count();
    expect(shopImageCount).toBeGreaterThanOrEqual(24);
    await assertAllVisibleImagesLoaded(page);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C1-05: mounts semantic landmarks and skip-to-main-content link', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    await expect(page.locator('header')).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toBeVisible();
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();

    const skipLink = page.locator('a[href="#main-content"]');
    await expect(skipLink).toHaveCount(1);
    const mainId = await page.locator('main').getAttribute('id');
    expect(mainId).toBe('main-content');

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 1 — C2: Routes & Static Pages', () => {
  test('T1-C2-01: navigates cleanly across all primary informational and utility routes', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const routes = ['/', '/shop', '/wishlist', '/cart', '/about'] as const;

    for (const route of routes) {
      await page.goto(route);
      await expect(page).toHaveURL(new RegExp(`${route === '/' ? '/$' : route}`));
      await expect(page.locator('main')).toBeVisible();
    }

    assertNoRuntimeErrors(collector);
  });

  test('T1-C2-02: resolves all 4 category collection routes with matching products', async ({ page }) => {
    const collector = attachErrorListeners(page);

    for (const slug of CATEGORY_SLUGS) {
      await page.goto(`/category/${slug}`);
      await expect(page).toHaveURL(new RegExp(`/category/${slug}$`));
      const cards = page.getByTestId('product-card');
      await expect(cards.first()).toBeVisible();
      expect(await cards.count()).toBe(6);
      await expect(page.locator('h1')).toContainText(new RegExp(slug, 'i'));
    }

    assertNoRuntimeErrors(collector);
  });

  test('T1-C2-03: navigates to About page section anchors from footer customer service links', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    const footer = page.getByTestId('footer');
    const anchors = ['#shipping', '#returns', '#care', '#faq', '#contact'] as const;

    for (const anchor of anchors) {
      const link = footer.locator(`a[href*="/about${anchor}"]`).first();
      await expect(link).toBeVisible();
      await link.click();
      await expect(page).toHaveURL(new RegExp(`/about${anchor}$`));
      await expect(page.locator(anchor)).toBeVisible();
    }

    assertNoRuntimeErrors(collector);
  });

  test('T1-C2-04: supports browser back and forward history across Shop and PDP', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await page.getByTestId('product-card').nth(chosen.index).locator('a[href*="/product/"]').first().click();
    await expect(page).toHaveURL(new RegExp(`/product/${chosen.slug}$`));
    await expect(page.getByTestId('pdp-add-to-cart')).toBeVisible();

    await page.goBack();
    await expect(page).toHaveURL(/\/shop$/);
    await expect(page.getByTestId('product-card').first()).toBeVisible();

    await page.goForward();
    await expect(page).toHaveURL(new RegExp(`/product/${chosen.slug}$`));

    assertNoRuntimeErrors(collector);
  });

  test('T1-C2-05: renders custom 404 page with working recovery links', async ({ page }) => {
    const collector = attachErrorListeners(page, { ignoreHttpStatuses: [404] });
    await page.goto('/this-luxury-route-does-not-exist');

    await expect(page.locator('main')).toContainText(/404|not found/i);
    const recoveryLink = page
      .locator('main a[href="/"], main a[href="/shop"]')
      .first();
    await expect(recoveryLink).toBeVisible();
    await recoveryLink.click();
    await expect(page).toHaveURL(/\/(|shop)$/);

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 1 — C3: Navigation, Mega Menu & Drawer', () => {
  test('T1-C3-01: displays announcement bar and primary desktop navigation items', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    await expect(page.getByTestId('announcement-bar')).toBeVisible();
    const navbar = page.getByTestId('navbar');
    await expect(navbar).toBeVisible();
    await expect(page.getByTestId('nav-shop-trigger')).toBeVisible();
    await expect(page.getByTestId('nav-search-btn')).toBeVisible();
    await expect(page.getByTestId('nav-wishlist-link')).toBeVisible();
    await expect(page.getByTestId('nav-cart-btn')).toBeVisible();

    assertNoRuntimeErrors(collector);
  });

  test('T1-C3-02: opens Shop mega menu with all 4 category links and navigates on click', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    await page.getByTestId('nav-shop-trigger').click();
    const megaMenu = page.getByTestId('mega-menu');
    await expect(megaMenu).toBeVisible();

    for (const slug of CATEGORY_SLUGS) {
      await expect(megaMenu.locator(`a[href="/category/${slug}"]`).first()).toBeVisible();
    }

    await megaMenu.locator('a[href="/category/accessories"]').first().click();
    await expect(page).toHaveURL(/\/category\/accessories$/);
    await expect(megaMenu).toBeHidden();

    assertNoRuntimeErrors(collector);
  });

  test('T1-C3-03: transitions sticky navbar scroll state after scrolling down homepage', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    const navbar = page.getByTestId('navbar');
    const before = await navbar.evaluate((el) => {
      const style = window.getComputedStyle(el);
      return {
        position: style.position,
        className: el.className,
        bg: style.backgroundColor,
        shadow: style.boxShadow,
        scrolledAttr: el.getAttribute('data-scrolled'),
      };
    });

    expect(['sticky', 'fixed']).toContain(before.position);

    await page.evaluate(() => window.scrollTo(0, 650));
    await page.waitForTimeout(250);

    const after = await navbar.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      const style = window.getComputedStyle(el);
      return {
        top: rect.top,
        className: el.className,
        bg: style.backgroundColor,
        shadow: style.boxShadow,
        scrolledAttr: el.getAttribute('data-scrolled'),
      };
    });

    expect(after.top).toBeLessThanOrEqual(48);
    const transitioned =
      after.className !== before.className ||
      after.bg !== before.bg ||
      after.shadow !== before.shadow ||
      after.scrolledAttr !== before.scrolledAttr;
    expect(transitioned).toBe(true);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C3-04: opens mobile drawer at 390px and navigates cleanly on link click', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const mobileBtn = page.getByTestId('mobile-menu-btn');
    await expect(mobileBtn).toBeVisible();
    await mobileBtn.click();

    const drawer = page.getByTestId('mobile-drawer');
    await expect(drawer).toBeVisible();
    await expect(drawer).toHaveAttribute('role', 'dialog');
    await expect(drawer).toHaveAttribute('aria-modal', 'true');

    await drawer.locator('a[href="/shop"]').first().click();
    await expect(page).toHaveURL(/\/shop$/);
    await expect(drawer).toBeHidden();

    assertNoRuntimeErrors(collector);
  });

  test('T1-C3-05: shows live wishlist and shopping bag counts in header', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    expect(await getWishlistCount(page)).toBe(0);
    expect(await getCartCount(page)).toBe(0);

    const card = page.getByTestId('product-card').nth(chosen.index);
    await card.getByTestId('product-card-wishlist-btn').click();
    await expect.poll(() => getWishlistCount(page)).toBe(1);

    await addCardToCart(page, chosen.index);
    await closeCartDrawerIfOpen(page);
    await expect.poll(() => getCartCount(page)).toBe(1);

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 1 — C4: Search, Footer, Newsletter & Top', () => {
  test('T1-C4-01: opens search overlay and renders live matches for a discovered product name', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await page.getByTestId('nav-search-btn').click();
    const overlay = page.getByTestId('search-overlay');
    await expect(overlay).toBeVisible();
    await expect(overlay).toHaveAttribute('role', 'dialog');

    const queryToken = chosen.name.split(' ')[0] ?? chosen.name;
    await page.getByTestId('search-input').fill(queryToken);
    const results = page.getByTestId('search-results');
    await expect(results).toBeVisible();
    await expect(results).toContainText(chosen.name);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C4-02: submits search overlay query to /shop?q=...', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);
    const queryToken = chosen.name.split(' ')[0] ?? chosen.name;

    await page.goto('/');
    await page.getByTestId('nav-search-btn').click();
    const input = page.getByTestId('search-input');
    await input.fill(queryToken);
    await input.press('Enter');

    await expect(page).toHaveURL(new RegExp(`/shop\\?.*q=${encodeURIComponent(queryToken)}`, 'i'));
    await expect(page.getByTestId('search-overlay')).toBeHidden();
    await expect(page.getByTestId('product-card').first()).toBeVisible();

    assertNoRuntimeErrors(collector);
  });

  test('T1-C4-03: footer links all have valid non-empty destinations and zero dead anchors', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    const footer = page.getByTestId('footer');
    await expect(footer).toBeVisible();

    const hrefs = await footer.locator('a').evaluateAll((links) =>
      links.map((a) => ({
        text: (a.textContent ?? '').trim(),
        href: a.getAttribute('href') ?? '',
      })),
    );

    expect(hrefs.length).toBeGreaterThanOrEqual(8);
    for (const link of hrefs) {
      expect(link.href, `Footer link "${link.text}" has empty href`).not.toBe('');
      expect(link.href, `Footer link "${link.text}" is a dead # placeholder`).not.toBe('#');
      expect(link.href.startsWith('javascript:'), `Invalid href on "${link.text}"`).toBe(false);
    }

    assertNoRuntimeErrors(collector);
  });

  test('T1-C4-04: submits valid email in footer newsletter form with confirmation feedback', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    const feedback = await submitNewsletter(page, 'atelier.guest@example.com', 'footer');
    await expect(feedback).toBeVisible();
    await expect(feedback).toContainText(/thank|subscribed|welcome|confirmed|joined/i);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C4-05: reveals scroll-to-top button after scroll and scrolls back to top on click', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    await page.evaluate(() => window.scrollTo(0, 1400));
    const scrollBtn = page.getByTestId('scroll-to-top');
    await expect(scrollBtn).toBeVisible();

    await scrollBtn.click();
    await expect
      .poll(() => page.evaluate(() => Math.round(window.scrollY)), { timeout: 5000 })
      .toBeLessThanOrEqual(10);

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 1 — C5: Homepage & 24-Product Catalog', () => {
  test('T1-C5-01: renders all homepage editorial sections from hero to newsletter', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    await expect(page.getByTestId('announcement-bar')).toBeVisible();
    await expect(page.getByTestId('navbar')).toBeVisible();
    await expect(page.locator('main h1')).toBeVisible();
    const sectionCount = await page.locator('main section').count();
    expect(sectionCount).toBeGreaterThanOrEqual(6);

    for (const slug of CATEGORY_SLUGS) {
      await expect(page.locator(`main a[href="/category/${slug}"]`).first()).toBeVisible();
    }

    await expect(page.locator('main').getByTestId('newsletter-form')).toBeVisible();
    await expect(page.getByTestId('footer')).toBeVisible();

    assertNoRuntimeErrors(collector);
  });

  test('T1-C5-02: renders exactly 24 demo products on /shop', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');

    const products = await discoverCatalogProducts(page);
    expect(products.length).toBe(24);
    await expect(page.getByTestId('product-count')).toContainText('24');
    const uniqueSlugs = new Set(products.map((p) => p.slug));
    expect(uniqueSlugs.size).toBe(24);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C5-03: distributes 6 products across each of the 4 categories', async ({ page }) => {
    const collector = attachErrorListeners(page);

    for (const slug of CATEGORY_SLUGS) {
      await page.goto(`/category/${slug}`);
      const products = await discoverCatalogProducts(page);
      expect(products.length, `Expected 6 products in ${slug}`).toBe(6);
    }

    assertNoRuntimeErrors(collector);
  });

  test('T1-C5-04: formats all product prices in INR with Indian grouping', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');

    const products = await discoverCatalogProducts(page);
    expect(products.length).toBe(24);

    for (const product of products) {
      const cardText = await page.getByTestId('product-card').nth(product.index).innerText();
      const expectedFormatted = formatInrOracle(product.priceInr);
      expect(cardText).toContain(expectedFormatted);
    }

    assertNoRuntimeErrors(collector);
  });

  test('T1-C5-05: navigates from homepage category showcase card to matching category route', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    const categoryLink = page.locator('main a[href="/category/jewellery"]').first();
    await categoryLink.scrollIntoViewIfNeeded();
    await categoryLink.click();

    await expect(page).toHaveURL(/\/category\/jewellery$/);
    const products = await discoverCatalogProducts(page);
    expect(products.length).toBe(6);

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 1 — C6: Filters, Sorting & URL Sync', () => {
  test('T1-C6-01: filters products by category and updates product count', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');

    await page.getByTestId('filter-category-clothing').click();
    await expect(page.getByTestId('product-card')).toHaveCount(6);
    await expect(page.getByTestId('product-count')).toContainText('6');
    await expect(page).toHaveURL(/category=clothing/);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C6-02: filters products by discovered color swatch', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');

    const filters = await discoverAvailableFilters(page);
    expect(filters.colors.length).toBeGreaterThan(0);
    const targetColor = filters.colors[0]!;

    await page.getByTestId(`filter-color-${targetColor}`).click();
    const filteredCount = await page.getByTestId('product-card').count();
    expect(filteredCount).toBeGreaterThan(0);
    expect(filteredCount).toBeLessThan(24);
    await expect(page.getByTestId('product-count')).toContainText(String(filteredCount));

    assertNoRuntimeErrors(collector);
  });

  test('T1-C6-03: filters products by discovered size option', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');

    const filters = await discoverAvailableFilters(page);
    expect(filters.sizes.length).toBeGreaterThan(0);
    const targetSize = filters.sizes[0]!;

    await page.getByTestId(`filter-size-${targetSize}`).click();
    const filteredCount = await page.getByTestId('product-card').count();
    expect(filteredCount).toBeGreaterThan(0);
    expect(filteredCount).toBeLessThanOrEqual(24);
    await expect(page.getByTestId('product-count')).toContainText(String(filteredCount));

    assertNoRuntimeErrors(collector);
  });

  test('T1-C6-04: sorts products by price ascending and descending accurately', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');

    const sortSelect = page.getByTestId('sort-select');
    await sortSelect.selectOption('price_asc');
    const ascProducts = await discoverCatalogProducts(page);
    const ascPrices = ascProducts.map((p) => p.priceInr);
    expect(ascPrices).toEqual([...ascPrices].sort((a, b) => a - b));

    await sortSelect.selectOption('price_desc');
    const descProducts = await discoverCatalogProducts(page);
    const descPrices = descProducts.map((p) => p.priceInr);
    expect(descPrices).toEqual([...descPrices].sort((a, b) => b - a));
    expect(ascPrices[0]!).toBeLessThanOrEqual(descPrices[0]!);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C6-05: resets active filters via filter-reset-btn back to full catalog', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');

    await page.getByTestId('filter-category-lifestyle').click();
    await expect(page.getByTestId('product-card')).toHaveCount(6);

    await page.getByTestId('filter-reset-btn').click();
    await expect(page.getByTestId('product-card')).toHaveCount(24);
    await expect(page.getByTestId('product-count')).toContainText('24');

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 1 — C7: PDP, Gallery & Quick View', () => {
  test('T1-C7-01: renders PDP details, INR price, variants, and add-to-cart button', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await page.goto(`/product/${chosen.slug}`);
    await expect(page.locator('h1')).toContainText(chosen.name);
    await expect(page.locator('main')).toContainText(formatInrOracle(chosen.priceInr));
    await expect(page.getByTestId('pdp-gallery-main')).toBeVisible();
    const variants = await discoverPdpVariants(page);
    expect(variants.colors.length + variants.sizes.length).toBeGreaterThanOrEqual(2);
    await expect(page.getByTestId('pdp-add-to-cart')).toBeEnabled();

    assertNoRuntimeErrors(collector);
  });

  test('T1-C7-02: switches main PDP gallery image when clicking secondary thumbnail', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);
    await page.goto(`/product/${chosen.slug}`);

    const mainImage = page.getByTestId('pdp-gallery-main').locator('img').first().or(page.getByTestId('pdp-gallery-main'));
    const initialSrc = await mainImage.getAttribute('src');
    const thumbs = page.locator('[data-testid^="pdp-thumbnail-"], [data-testid="pdp-gallery-thumbs"] button');
    const thumbCount = await thumbs.count();
    expect(thumbCount).toBeGreaterThanOrEqual(2);

    await thumbs.nth(1).click();
    const nextSrc = await mainImage.getAttribute('src');
    expect(nextSrc).toBeTruthy();
    expect(nextSrc).not.toBe(initialSrc);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C7-03: opens Quick View modal from product card with dialog semantics', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await page.getByTestId('product-card').nth(chosen.index).getByTestId('product-card-quickview-btn').click();
    const modal = page.getByTestId('quickview-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toContainText(chosen.name);
    await expect(modal).toContainText(formatInrOracle(chosen.priceInr));
    await expectDialogContract(page, 'quickview-modal');

    assertNoRuntimeErrors(collector);
  });

  test('T1-C7-04: adds product to bag directly from Quick View modal', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await page.getByTestId('product-card').nth(chosen.index).getByTestId('product-card-quickview-btn').click();
    const modal = page.getByTestId('quickview-modal');
    await expect(modal).toBeVisible();

    await modal.getByRole('button', { name: /add to (bag|cart)/i }).click();
    await expect(modal).toBeHidden();
    await expect(page.getByTestId('cart-drawer')).toBeVisible();
    await expect(page.getByTestId('cart-drawer')).toContainText(chosen.name);
    await expect.poll(() => getCartCount(page)).toBe(1);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C7-05: displays related products on PDP and navigates to related item', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);
    await page.goto(`/product/${chosen.slug}`);

    const related = page.getByTestId('related-products');
    await expect(related).toBeVisible();
    const relatedCards = related.getByTestId('product-card');
    expect(await relatedCards.count()).toBeGreaterThanOrEqual(2);

    const firstRelatedLink = relatedCards.first().locator('a[href*="/product/"]').first();
    const targetHref = (await firstRelatedLink.getAttribute('href')) ?? '';
    await firstRelatedLink.click();

    await expect(page).toHaveURL(new RegExp(`${targetHref.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`));
    await expect(page.getByTestId('pdp-add-to-cart')).toBeVisible();

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 1 — C8: Wishlist & Persistence', () => {
  test('T1-C8-01: toggles wishlist from product card and updates navbar count', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    const btn = page.getByTestId('product-card').nth(chosen.index).getByTestId('product-card-wishlist-btn');
    await btn.click();
    await expect.poll(() => getWishlistCount(page)).toBe(1);

    await btn.click();
    await expect.poll(() => getWishlistCount(page)).toBe(0);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C8-02: toggles wishlist from PDP and reflects saved state on /wishlist', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);
    await page.goto(`/product/${chosen.slug}`);

    await page.getByTestId('pdp-wishlist-toggle').click();
    await expect.poll(() => getWishlistCount(page)).toBe(1);

    await page.getByTestId('nav-wishlist-link').click();
    await expect(page).toHaveURL(/\/wishlist$/);
    await expect(page.getByTestId('wishlist-item')).toHaveCount(1);
    await expect(page.getByTestId('wishlist-item').first()).toContainText(chosen.name);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C8-03: persists wishlist items in maison_wishlist_v1 across page reload', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await page.getByTestId('product-card').nth(chosen.index).getByTestId('product-card-wishlist-btn').click();
    await expect.poll(() => getWishlistCount(page)).toBe(1);

    const stored = await readLocalStorageJson<Array<{ productId: string }>>(page, STORAGE_KEYS.wishlist);
    expect(stored?.length).toBe(1);

    await page.reload();
    await expect.poll(() => getWishlistCount(page)).toBe(1);
    await page.goto('/wishlist');
    await expect(page.getByTestId('wishlist-item').first()).toContainText(chosen.name);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C8-04: removes item from /wishlist page and updates count', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await page.getByTestId('product-card').nth(chosen.index).getByTestId('product-card-wishlist-btn').click();
    await page.goto('/wishlist');
    const item = page.getByTestId('wishlist-item').first();
    await expect(item).toBeVisible();

    await item.getByRole('button', { name: /remove/i }).click();
    await expect(page.getByTestId('wishlist-item')).toHaveCount(0);
    await expect.poll(() => getWishlistCount(page)).toBe(0);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C8-05: moves wishlisted item to cart and removes it from wishlist', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await page.getByTestId('product-card').nth(chosen.index).getByTestId('product-card-wishlist-btn').click();
    await page.goto('/wishlist');

    const item = page.getByTestId('wishlist-item').first();
    await item.getByTestId('wishlist-move-to-cart').click();

    await expect(page.getByTestId('wishlist-item')).toHaveCount(0);
    await expect.poll(() => getWishlistCount(page)).toBe(0);
    await expect.poll(() => getCartCount(page)).toBe(1);

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 1 — C9: Cart, Drawer & Shipping', () => {
  test('T1-C9-01: adds item from product card, opens cart drawer, and updates bag count', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    const drawer = page.getByTestId('cart-drawer');
    await expect(drawer).toContainText(chosen.name);
    await expect(drawer.getByTestId('cart-item')).toHaveCount(1);
    await expect.poll(() => getCartCount(page)).toBe(1);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C9-02: increments and decrements quantity in cart drawer with live subtotal', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    const drawer = page.getByTestId('cart-drawer');

    await drawer.getByTestId('cart-qty-inc').first().click();
    await expect.poll(() => getCartCount(page)).toBe(2);
    expect(parseInr(await drawer.getByTestId('cart-subtotal').innerText())).toBe(chosen.priceInr * 2);

    await drawer.getByTestId('cart-qty-dec').first().click();
    await expect.poll(() => getCartCount(page)).toBe(1);
    expect(parseInr(await drawer.getByTestId('cart-subtotal').innerText())).toBe(chosen.priceInr);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C9-03: removes item from cart drawer and updates totals', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    const drawer = page.getByTestId('cart-drawer');
    await drawer.getByTestId('cart-remove-btn').first().click();

    await expect(drawer.getByTestId('cart-item')).toHaveCount(0);
    await expect.poll(() => getCartCount(page)).toBe(0);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C9-04: synchronizes cart items and totals between Cart Drawer and /cart page', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');
    const all = await discoverCatalogProducts(page);
    const [first, second] = pickTwoPurchasableProducts(all);

    await addCardToCart(page, first.index);
    await closeCartDrawerIfOpen(page);
    await addCardToCart(page, second.index);

    const drawerSubtotal = parseInr(await page.getByTestId('cart-drawer').getByTestId('cart-subtotal').innerText());
    await closeCartDrawerIfOpen(page);

    await page.goto('/cart');
    await expect(page.getByTestId('cart-item')).toHaveCount(2);
    const pageSubtotal = parseInr(await page.locator('main').getByTestId('cart-subtotal').innerText());
    expect(pageSubtotal).toBe(drawerSubtotal);
    expect(pageSubtotal).toBe(first.priceInr + second.priceInr);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C9-05: persists maison_cart_v1 across browser reload', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    const stored = await readLocalStorageJson<Array<{ slug: string; quantity: number }>>(page, STORAGE_KEYS.cart);
    expect(stored?.length).toBe(1);
    expect(stored?.[0]?.slug).toBe(chosen.slug);

    await page.reload();
    await expect.poll(() => getCartCount(page)).toBe(1);

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 1 — C10: Checkout, Order Success & A11y', () => {
  test('T1-C10-01: renders checkout form, order summary, and non-payment demo notice', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    await page.goto('/checkout');

    await expect(page.getByTestId('checkout-form')).toBeVisible();
    await expect(page.getByTestId('cart-subtotal')).toBeVisible();
    await expect(page.getByTestId('cart-total')).toBeVisible();
    await expect(page.locator('main')).toContainText(/demo|no real payment|no payment/i);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C10-02: updates checkout shipping and total when switching delivery options', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    await page.goto('/checkout');

    const subtotal = parseInr(await page.getByTestId('cart-subtotal').innerText());
    expect(subtotal).toBe(chosen.priceInr);

    await selectDeliveryOption(page, 'express');
    expect(parseShippingText(await page.getByTestId('cart-shipping').innerText())).toBe(
      calculateShippingOracle(subtotal, 'express'),
    );
    expect(parseInr(await page.getByTestId('cart-total').innerText())).toBe(subtotal + 650);

    await selectDeliveryOption(page, 'atelier_pickup');
    expect(parseShippingText(await page.getByTestId('cart-shipping').innerText())).toBe(0);
    expect(parseInr(await page.getByTestId('cart-total').innerText())).toBe(subtotal);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C10-03: places demo order, clears cart, and navigates to /order-success', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    await page.goto('/checkout');
    await fillCheckoutForm(page, { deliveryOption: 'standard' });
    await page.getByTestId('checkout-submit').click();

    await expect(page).toHaveURL(/\/order-success$/);
    await expect(page.getByTestId('order-success-banner')).toBeVisible();
    await expect(page.getByTestId('order-id')).toContainText(/MSN-/);
    await expect.poll(() => getCartCount(page)).toBe(0);
    await expect(page.locator('main')).toContainText(chosen.name);

    assertNoRuntimeErrors(collector);
  });

  test('T1-C10-04: persists order confirmation across reload via maison_last_order_v1', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    await page.goto('/checkout');
    await fillCheckoutForm(page);
    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/order-success$/);

    const orderIdText = (await page.getByTestId('order-id').innerText()).trim();
    const storedOrder = await readLocalStorageJson<{ orderId: string; isDemoOrder: boolean }>(
      page,
      STORAGE_KEYS.lastOrder,
    );
    expect(storedOrder?.isDemoOrder).toBe(true);
    expect(orderIdText).toContain(storedOrder?.orderId ?? '');

    await page.reload();
    await expect(page.getByTestId('order-success-banner')).toBeVisible();
    await expect(page.getByTestId('order-id')).toContainText(storedOrder?.orderId ?? 'MSN-');

    assertNoRuntimeErrors(collector);
  });

  test('T1-C10-05: passes zero horizontal overflow across all 5 breakpoints on Home & Shop', async ({ page }) => {
    const collector = attachErrorListeners(page);

    await page.goto('/');
    await assertNoHorizontalOverflow(page);

    await page.goto('/shop');
    await assertNoHorizontalOverflow(page);
    expect(await page.getByTestId('product-card').count()).toBe(24);

    assertNoRuntimeErrors(collector);
  });
});
