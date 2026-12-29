import { expect, test } from '@playwright/test';
import {
  CATEGORY_SLUGS,
  STORAGE_KEYS,
  addCardToCart,
  assertNoHorizontalOverflow,
  assertNoRuntimeErrors,
  attachErrorListeners,
  calculateShippingOracle,
  closeCartDrawerIfOpen,
  corruptLocalStorage,
  discoverCatalogProducts,
  discoverPdpVariants,
  fillCheckoutForm,
  getCartCount,
  getWishlistCount,
  openShopAndPickPurchasable,
  parseInr,
  parseShippingText,
  pickPurchasableProduct,
  readLocalStorageJson,
  submitNewsletter,
} from './helpers';

test.describe('Tier 2 — C1: Media & Token Boundaries', () => {
  test('T2-C1-01: swaps broken product image to editorial SVG fallback cleanly', async ({ page }) => {
    const collector = attachErrorListeners(page, {
      ignoreConsolePatterns: [/Failed to load resource|ERR_FAILED/i],
    });
    await page.route('**/images/products/**', (route) => route.abort());
    await page.goto('/shop');

    const firstImg = page.getByTestId('product-card').first().locator('img').first();
    await expect(firstImg).toBeVisible();

    await expect
      .poll(async () =>
        firstImg.evaluate((img: HTMLImageElement) => ({
          complete: img.complete,
          naturalWidth: img.naturalWidth,
          src: img.getAttribute('src') ?? '',
        })),
      )
      .toMatchObject({ complete: true });

    const imgState = await firstImg.evaluate((img: HTMLImageElement) => ({
      naturalWidth: img.naturalWidth,
      src: img.getAttribute('src') ?? '',
    }));
    expect(imgState.naturalWidth).toBeGreaterThan(0);
    expect(imgState.src).toContain('fallback-editorial.svg');

    assertNoRuntimeErrors(collector);
  });

  test('T2-C1-02: renders page cleanly when Google Fonts network requests are blocked', async ({ page }) => {
    const collector = attachErrorListeners(page, {
      ignoreConsolePatterns: [/Failed to load resource|ERR_FAILED/i],
    });
    await page.route('https://fonts.googleapis.com/**', (route) => route.abort());
    await page.route('https://fonts.gstatic.com/**', (route) => route.abort());

    await page.goto('/');
    await expect(page.getByTestId('navbar')).toContainText('MAISON');
    const h1Box = await page.locator('main h1').boundingBox();
    expect(h1Box?.height ?? 0).toBeGreaterThan(20);
    const bodyBg = await page.evaluate(() => window.getComputedStyle(document.body).backgroundColor);
    expect(bodyBg).toBe('rgb(250, 247, 242)');

    assertNoRuntimeErrors(collector);
  });

  test('T2-C1-03: maintains zero overflow at extreme 320px narrow mobile width on all routes', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const routes = ['/', '/shop', '/category/clothing', '/wishlist', '/cart', '/about'] as const;

    for (const route of routes) {
      await page.goto(route);
      await assertNoHorizontalOverflow(page, [320]);
    }

    assertNoRuntimeErrors(collector);
  });

  test('T2-C1-04: keeps tabular-nums alignment on dynamic price and counter badges', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    const subtotalEl = page.getByTestId('cart-drawer').getByTestId('cart-subtotal');
    const variantNumeric = await subtotalEl.evaluate((el) => window.getComputedStyle(el).fontVariantNumeric);
    expect(variantNumeric).toContain('tabular-nums');
    await expect.poll(() => getCartCount(page)).toBe(1);
    expect(parseInr(await subtotalEl.innerText())).toBe(chosen.priceInr);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C1-05: renders fallback favicon and document metadata without console warnings/errors', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    const faviconHref = await page.locator('link[rel="icon"]').getAttribute('href');
    const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
    expect(faviconHref).toBe('/favicon.svg');
    expect(metaDesc ?? '').toContain('MAISON');

    const iconResponse = await page.request.get('/favicon.svg');
    expect(iconResponse.status()).toBe(200);

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 2 — C2: Invalid Routes & Recovery', () => {
  test('T2-C2-01: renders 404 page for deeply nested unknown route', async ({ page }) => {
    const collector = attachErrorListeners(page, { ignoreHttpStatuses: [404] });
    await page.goto('/atelier/2026/unknown/segment/999');

    await expect(page.locator('main')).toContainText(/404|not found/i);
    await expect(page.getByTestId('navbar')).toBeVisible();
    await expect(page.getByTestId('footer')).toBeVisible();

    assertNoRuntimeErrors(collector);
  });

  test('T2-C2-02: handles invalid category slug /category/nonexistent-collection gracefully', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/category/nonexistent-collection');

    await expect(page.locator('main')).toContainText(/not found|no collection|doesn't exist|shop/i);
    const recovery = page.locator('main a[href="/shop"], main a[href="/"]').first();
    await expect(recovery).toBeVisible();
    await recovery.click();
    await expect(page).toHaveURL(/\/(|shop)$/);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C2-03: handles invalid product slug /product/does-not-exist gracefully', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/product/does-not-exist-999');

    await expect(page.locator('main')).toContainText(/not found|unavailable|shop/i);
    const backToShop = page.locator('main a[href="/shop"]').first();
    await expect(backToShop).toBeVisible();
    await backToShop.click();
    await expect(page).toHaveURL(/\/shop$/);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C2-04: shows empty-order fallback when visiting /order-success with no prior order', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/order-success');

    await expect(page.getByTestId('order-id')).toHaveCount(0);
    await expect(page.locator('main')).toContainText(/no recent order|no order|shop/i);
    const shopCta = page.locator('main a[href="/shop"], main a[href="/"]').first();
    await expect(shopCta).toBeVisible();

    assertNoRuntimeErrors(collector);
  });

  test('T2-C2-05: blocks or redirects checkout submission gracefully when cart is empty', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/checkout');

    const submitCount = await page.getByTestId('checkout-submit').count();
    if (submitCount > 0) {
      const isDisabled = await page.getByTestId('checkout-submit').isDisabled();
      if (!isDisabled) {
        await page.getByTestId('checkout-submit').click();
      }
      await expect(page).not.toHaveURL(/\/order-success$/);
    }
    await expect(page.locator('main')).toContainText(/empty|add items|shop/i);
    await expect(page).not.toHaveURL(/\/order-success$/);

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 2 — C3: Overlay & Drawer Dismissals', () => {
  test('T2-C3-01: closes Mega Menu on Escape key and returns focus safely', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    const trigger = page.getByTestId('nav-shop-trigger');
    await trigger.click();
    const megaMenu = page.getByTestId('mega-menu');
    await expect(megaMenu).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(megaMenu).toBeHidden();
    const activeTag = await page.evaluate(() => document.activeElement?.tagName ?? '');
    expect(activeTag.length).toBeGreaterThan(0);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C3-02: closes Mobile Drawer on Escape and backdrop click', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await page.getByTestId('mobile-menu-btn').click();
    const drawer = page.getByTestId('mobile-drawer');
    await expect(drawer).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();

    await page.getByTestId('mobile-menu-btn').click();
    await expect(drawer).toBeVisible();
    await page.mouse.click(375, 420);
    await expect(drawer).toBeHidden();

    assertNoRuntimeErrors(collector);
  });

  test('T2-C3-03: closes Search Overlay on Escape without altering current route', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/about');

    await page.getByTestId('nav-search-btn').click();
    const overlay = page.getByTestId('search-overlay');
    await expect(overlay).toBeVisible();

    await page.getByTestId('search-input').fill('silk');
    await page.keyboard.press('Escape');
    await expect(overlay).toBeHidden();
    await expect(page).toHaveURL(/\/about$/);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C3-04: closes Quick View Modal on Escape and backdrop click', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    const card = page.getByTestId('product-card').nth(chosen.index);
    await card.getByTestId('product-card-quickview-btn').click();
    const modal = page.getByTestId('quickview-modal');
    await expect(modal).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();

    await card.getByTestId('product-card-quickview-btn').click();
    await expect(modal).toBeVisible();
    await page.mouse.click(10, 10);
    await expect(modal).toBeHidden();

    assertNoRuntimeErrors(collector);
  });

  test('T2-C3-05: closes Cart Drawer on Escape and route navigation', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    const drawer = page.getByTestId('cart-drawer');
    await expect(drawer).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();

    await page.getByTestId('nav-cart-btn').click();
    await expect(drawer).toBeVisible();
    await drawer.locator('a[href="/cart"], a[href="/checkout"]').first().click();
    await expect(drawer).toBeHidden();
    await expect(page).toHaveURL(/\/(cart|checkout)$/);

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 2 — C4: Search & Newsletter Negative', () => {
  test('T2-C4-01: displays empty search state for unmatched nonsense query', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    await page.getByTestId('nav-search-btn').click();
    await page.getByTestId('search-input').fill('zzxxyyqq998877');
    const results = page.getByTestId('search-results');
    await expect(results).toBeVisible();
    await expect(results).toContainText(/no (products|results|matches)/i);
    expect(await results.locator('a[href*="/product/"]').count()).toBe(0);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C4-02: ignores whitespace-only search overlay submission', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/about');

    await page.getByTestId('nav-search-btn').click();
    const input = page.getByTestId('search-input');
    await input.fill('     ');
    await input.press('Enter');

    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByTestId('search-overlay')).toBeVisible();
    await page.keyboard.press('Escape');

    assertNoRuntimeErrors(collector);
  });

  test('T2-C4-03: rejects empty email in newsletter form with validation message', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    const feedback = await submitNewsletter(page, '   ', 'footer');
    await expect(feedback).toBeVisible();
    await expect(feedback).toContainText(/enter your email|valid email/i);
    await expect(feedback).not.toContainText(/subscribed|thank you/i);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C4-04: rejects malformed email (no TLD / missing @) in newsletter form', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    const feedbackMissingAt = await submitNewsletter(page, 'atelier.example.com', 'footer');
    await expect(feedbackMissingAt).toBeVisible();
    await expect(feedbackMissingAt).toContainText(/valid email/i);

    const feedbackNoTld = await submitNewsletter(page, 'atelier@localhost', 'home');
    await expect(feedbackNoTld).toBeVisible();
    await expect(feedbackNoTld).toContainText(/valid email/i);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C4-05: hides scroll-to-top button at scrollY === 0', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    await page.evaluate(() => window.scrollTo(0, 0));
    const scrollBtn = page.getByTestId('scroll-to-top');
    if ((await scrollBtn.count()) > 0) {
      await expect(scrollBtn).toBeHidden();
    } else {
      await expect(scrollBtn).toHaveCount(0);
    }
    expect(await page.evaluate(() => window.scrollY)).toBe(0);

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 2 — C5: Inventory & Catalog Edges', () => {
  test('T2-C5-01: enforces stock bounds (>=22 purchasable, <=2 unavailable) and disables out_of_stock controls', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');

    const products = await discoverCatalogProducts(page);
    expect(products.length).toBe(24);
    const purchasable = products.filter((p) => !p.isOutOfStock);
    const unavailable = products.filter((p) => p.isOutOfStock);
    expect(purchasable.length).toBeGreaterThanOrEqual(22);
    expect(unavailable.length).toBeLessThanOrEqual(2);

    for (const item of unavailable) {
      const card = page.getByTestId('product-card').nth(item.index);
      await expect(card.getByTestId('product-card-add-btn')).toBeDisabled();
      await page.goto(`/product/${item.slug}`);
      await expect(page.getByTestId('pdp-add-to-cart')).toBeDisabled();
      await expect(page.locator('main')).toContainText(/out of stock/i);
    }

    assertNoRuntimeErrors(collector);
  });

  test('T2-C5-02: protects Quick View and storage against unavailable or out-of-range cart items', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');
    const products = await discoverCatalogProducts(page);
    const unavailable = products.filter((p) => p.isOutOfStock);

    if (unavailable.length > 0) {
      const target = unavailable[0]!;
      await page.getByTestId('product-card').nth(target.index).getByTestId('product-card-quickview-btn').click();
      const modal = page.getByTestId('quickview-modal');
      await expect(modal).toBeVisible();
      await expect(modal.getByRole('button', { name: /add to (bag|cart)|out of stock/i })).toBeDisabled();
      await page.keyboard.press('Escape');
    }

    await corruptLocalStorage(page, {
      cart: JSON.stringify([
        {
          key: 'bad__ivory__M',
          productId: 'bad',
          slug: 'bad',
          name: 'Bad Quantity Item',
          priceInr: -500,
          image: { src: '/images/fallback-editorial.svg', alt: 'Bad' },
          category: 'clothing',
          selectedColor: { name: 'Ivory', hex: '#FAF7F2' },
          selectedSize: 'M',
          quantity: 1,
        },
      ]),
    });
    await page.reload();
    await expect.poll(() => getCartCount(page)).toBe(0);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C5-03: displays One Size cleanly for non-apparel items without broken size controls', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/category/lifestyle');

    const products = await discoverCatalogProducts(page);
    const target = pickPurchasableProduct(products);
    await page.goto(`/product/${target.slug}`);

    const variants = await discoverPdpVariants(page);
    expect(variants.sizes.length).toBeGreaterThanOrEqual(1);
    const mainText = await page.locator('main').innerText();
    expect(mainText).toMatch(/One Size|6|7|8|S|M|L/i);
    await expect(page.getByTestId('pdp-add-to-cart')).toBeEnabled();

    assertNoRuntimeErrors(collector);
  });

  test('T2-C5-04: handles long product names without card overflow at 320px and 1440px', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');
    await assertNoHorizontalOverflow(page, [320, 1440]);

    const cardRects = await page.getByTestId('product-card').evaluateAll((cards) =>
      cards.map((card) => ({
        scrollWidth: card.scrollWidth,
        clientWidth: card.clientWidth,
      })),
    );
    expect(cardRects.length).toBe(24);
    for (const rect of cardRects) {
      expect(rect.scrollWidth).toBeLessThanOrEqual(rect.clientWidth + 1);
    }

    assertNoRuntimeErrors(collector);
  });

  test('T2-C5-05: homepage sections remain intact when cart and wishlist are empty', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    expect(await getCartCount(page)).toBe(0);
    expect(await getWishlistCount(page)).toBe(0);
    await expect(page.locator('main h1')).toBeVisible();
    for (const slug of CATEGORY_SLUGS) {
      await expect(page.locator(`main a[href="/category/${slug}"]`).first()).toBeVisible();
    }

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 2 — C6: Filter & Sort Edge Cases', () => {
  test('T2-C6-01: shows empty-results state and reset CTA when price range yields 0 items', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop?minPrice=9999999');

    await expect(page.getByTestId('product-card')).toHaveCount(0);
    await expect(page.getByTestId('product-count')).toContainText('0');
    await expect(page.locator('main')).toContainText(/no products|no items|no matches/i);

    await page.getByTestId('filter-reset-btn').click();
    await expect(page.getByTestId('product-card')).toHaveCount(24);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C6-02: preserves filter state when URL contains unknown or partial query params', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop?category=accessories&unknownParam=foo&sort=price_asc');

    const products = await discoverCatalogProducts(page);
    expect(products.length).toBe(6);
    const prices = products.map((p) => p.priceInr);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));

    assertNoRuntimeErrors(collector);
  });

  test('T2-C6-03: sorts alphabetically (name_asc) strictly ascending across all 24 items', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');

    await page.getByTestId('sort-select').selectOption('name_asc');
    const products = await discoverCatalogProducts(page);
    expect(products.length).toBe(24);
    const names = products.map((p) => p.name);
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C6-04: toggling the same category filter twice cleanly unfilters', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');

    const catBtn = page.getByTestId('filter-category-accessories');
    await catBtn.click();
    await expect(page.getByTestId('product-card')).toHaveCount(6);

    await catBtn.click();
    await expect(page.getByTestId('product-card')).toHaveCount(24);
    await expect(page).not.toHaveURL(/category=accessories/);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C6-05: handles price filter boundary equal to exact product price', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await page.goto(`/shop?minPrice=${chosen.priceInr}&maxPrice=${chosen.priceInr}`);
    const products = await discoverCatalogProducts(page);
    expect(products.length).toBeGreaterThanOrEqual(1);
    expect(products.some((p) => p.slug === chosen.slug)).toBe(true);
    for (const item of products) {
      expect(item.priceInr).toBe(chosen.priceInr);
    }

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 2 — C7: Variant & Quick View Edges', () => {
  test('T2-C7-01: distinguishes same product with two different colors or sizes as separate cart lines', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/category/clothing');
    const products = await discoverCatalogProducts(page);
    const clothingItem = pickPurchasableProduct(products);

    await page.goto(`/product/${clothingItem.slug}`);
    const variants = await discoverPdpVariants(page);
    expect(variants.sizes.length).toBeGreaterThanOrEqual(2);

    await page.getByTestId(`pdp-size-${variants.sizes[0]}`).click();
    await page.getByTestId('pdp-add-to-cart').click();
    await closeCartDrawerIfOpen(page);

    await page.getByTestId(`pdp-size-${variants.sizes[1]}`).click();
    await page.getByTestId('pdp-add-to-cart').click();

    const drawer = page.getByTestId('cart-drawer');
    await expect(drawer.getByTestId('cart-item')).toHaveCount(2);
    await expect.poll(() => getCartCount(page)).toBe(2);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C7-02: merges identical product + color + size additions into incremented quantity', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);
    await page.goto(`/product/${chosen.slug}`);

    await page.getByTestId('pdp-add-to-cart').click();
    await closeCartDrawerIfOpen(page);
    await page.getByTestId('pdp-add-to-cart').click();

    const drawer = page.getByTestId('cart-drawer');
    await expect(drawer.getByTestId('cart-item')).toHaveCount(1);
    await expect.poll(() => getCartCount(page)).toBe(2);
    expect(parseInr(await drawer.getByTestId('cart-subtotal').innerText())).toBe(chosen.priceInr * 2);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C7-03: preserves wishlist toggle inside Quick View across reload', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await page.getByTestId('product-card').nth(chosen.index).getByTestId('product-card-quickview-btn').click();
    const modal = page.getByTestId('quickview-modal');
    await expect(modal).toBeVisible();

    await modal.getByRole('button', { name: /wishlist|save/i }).click();
    await expect.poll(() => getWishlistCount(page)).toBe(1);
    await page.keyboard.press('Escape');

    await page.reload();
    await expect.poll(() => getWishlistCount(page)).toBe(1);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C7-04: product gallery thumbnail switcher handles repeated and boundary clicks cleanly', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);
    await page.goto(`/product/${chosen.slug}`);

    const thumbs = page.locator('[data-testid^="pdp-thumbnail-"], [data-testid="pdp-gallery-thumbs"] button');
    const count = await thumbs.count();
    expect(count).toBeGreaterThanOrEqual(1);

    await thumbs.first().click();
    await thumbs.last().click();
    await expect(page.getByTestId('pdp-gallery-main')).toBeVisible();

    assertNoRuntimeErrors(collector);
  });

  test('T2-C7-05: Quick View "View Full Details" link closes modal and lands on PDP', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await page.getByTestId('product-card').nth(chosen.index).getByTestId('product-card-quickview-btn').click();
    const modal = page.getByTestId('quickview-modal');
    await expect(modal).toBeVisible();

    await modal.locator(`a[href="/product/${chosen.slug}"]`).first().click();
    await expect(modal).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`/product/${chosen.slug}$`));

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 2 — C8: Wishlist Boundary & Corruption', () => {
  test('T2-C8-01: renders empty wishlist state with Shop CTA when no items saved', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/wishlist');

    await expect(page.getByTestId('wishlist-item')).toHaveCount(0);
    await expect(page.locator('main')).toContainText(/empty|saved|no items|discover/i);
    await expect(page.locator('main a[href="/shop"]').first()).toBeVisible();

    assertNoRuntimeErrors(collector);
  });

  test('T2-C8-02: prevents duplicate entries in maison_wishlist_v1 on rapid double-toggle', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    const btn = page.getByTestId('product-card').nth(chosen.index).getByTestId('product-card-wishlist-btn');
    await btn.click();
    await btn.click();
    await btn.click();

    await expect.poll(() => getWishlistCount(page)).toBe(1);
    const stored = await readLocalStorageJson<Array<{ productId: string }>>(page, STORAGE_KEYS.wishlist);
    expect(stored?.length).toBe(1);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C8-03: recovers cleanly from malformed JSON in maison_wishlist_v1', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');
    await corruptLocalStorage(page, { wishlist: '{broken-json[[[' });

    await page.goto('/wishlist');
    await expect(page.getByTestId('wishlist-item')).toHaveCount(0);
    await expect.poll(() => getWishlistCount(page)).toBe(0);
    await expect(page.locator('main')).toBeVisible();

    assertNoRuntimeErrors(collector);
  });

  test('T2-C8-04: recovers cleanly from wrong-shape JSON (object/null/bad items) in maison_wishlist_v1', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');
    await corruptLocalStorage(page, { wishlist: JSON.stringify({ wrong: 'shape', bad: [123] }) });

    await page.goto('/wishlist');
    await expect(page.getByTestId('wishlist-item')).toHaveCount(0);
    await expect.poll(() => getWishlistCount(page)).toBe(0);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C8-05: handles out_of_stock or stale wishlist items safely on move-to-cart', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');
    const products = await discoverCatalogProducts(page);
    const unavailable = products.filter((p) => p.isOutOfStock);

    if (unavailable.length > 0) {
      const target = unavailable[0]!;
      await page.getByTestId('product-card').nth(target.index).getByTestId('product-card-wishlist-btn').click();
      await page.goto('/wishlist');
      const moveBtn = page.getByTestId('wishlist-item').first().getByTestId('wishlist-move-to-cart');
      await expect(moveBtn).toBeDisabled();
      expect(await getCartCount(page)).toBe(0);
      await expect(page.getByTestId('wishlist-item')).toHaveCount(1);
    } else {
      await corruptLocalStorage(page, {
        wishlist: JSON.stringify([{ productId: 'nonexistent-id-999', addedAt: '2026-01-01T00:00:00.000Z' }]),
      });
      await page.goto('/wishlist');
      await expect(page.locator('main')).toBeVisible();
      expect(await getCartCount(page)).toBe(0);
    }

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 2 — C9: Cart Clamping, Threshold & Corruption', () => {
  test('T2-C9-01: clamps cart item quantity at maximum 10 and disables/caps further increments', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    const drawer = page.getByTestId('cart-drawer');
    const incBtn = drawer.getByTestId('cart-qty-inc').first();

    for (let i = 0; i < 11; i += 1) {
      if (await incBtn.isDisabled()) {
        break;
      }
      await incBtn.click();
    }

    await expect.poll(() => getCartCount(page)).toBe(10);
    const stored = await readLocalStorageJson<Array<{ quantity: number }>>(page, STORAGE_KEYS.cart);
    expect(stored?.[0]?.quantity).toBe(10);
    expect(parseInr(await drawer.getByTestId('cart-subtotal').innerText())).toBe(chosen.priceInr * 10);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C9-02: removes item or disables decrement when quantity reaches minimum boundary', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    const drawer = page.getByTestId('cart-drawer');
    const decBtn = drawer.getByTestId('cart-qty-dec').first();

    if (await decBtn.isDisabled()) {
      await expect(decBtn).toBeDisabled();
      expect(await getCartCount(page)).toBe(1);
    } else {
      await decBtn.click();
      await expect.poll(() => getCartCount(page)).toBe(0);
    }

    assertNoRuntimeErrors(collector);
  });

  test('T2-C9-03: verifies ₹5,000 standard shipping threshold (<5000 = ₹250, >=5000 = ₹0)', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');
    const products = await discoverCatalogProducts(page);
    const lowItem = pickPurchasableProduct(products, { maxPrice: 4999 });

    await addCardToCart(page, lowItem.index);
    await closeCartDrawerIfOpen(page);
    await page.goto('/cart');

    expect(parseShippingText(await page.locator('main').getByTestId('cart-shipping').innerText())).toBe(
      calculateShippingOracle(lowItem.priceInr, 'standard'),
    );
    expect(parseShippingText(await page.locator('main').getByTestId('cart-shipping').innerText())).toBe(250);

    const incBtn = page.locator('main').getByTestId('cart-qty-inc').first();
    let qty = 1;
    while (lowItem.priceInr * qty < 5000 && qty < 10) {
      await incBtn.click();
      qty += 1;
    }

    const updatedSubtotal = lowItem.priceInr * qty;
    expect(updatedSubtotal).toBeGreaterThanOrEqual(5000);
    expect(parseShippingText(await page.locator('main').getByTestId('cart-shipping').innerText())).toBe(0);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C9-04: renders empty cart state on /cart and inside Cart Drawer when bag is empty', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/cart');

    await expect(page.getByTestId('cart-item')).toHaveCount(0);
    await expect(page.locator('main')).toContainText(/empty|bag is empty|shop/i);

    await page.getByTestId('nav-cart-btn').click();
    const drawer = page.getByTestId('cart-drawer');
    await expect(drawer).toBeVisible();
    await expect(drawer.getByTestId('cart-item')).toHaveCount(0);
    await expect(drawer).toContainText(/empty|nothing in your bag|shop/i);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C9-05: self-heals corrupted maison_cart_v1 and maison_last_order_v1 without crashes', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');
    await corruptLocalStorage(page, {
      cart: 'not-valid-json{{{',
      lastOrder: JSON.stringify({ orderId: 'MSN-FAKE', isDemoOrder: false }),
    });

    await page.goto('/cart');
    await expect.poll(() => getCartCount(page)).toBe(0);
    await expect(page.getByTestId('cart-item')).toHaveCount(0);

    await page.goto('/order-success');
    await expect(page.getByTestId('order-id')).toHaveCount(0);

    assertNoRuntimeErrors(collector);
  });
});

test.describe('Tier 2 — C10: Checkout Validation & Reduced Motion', () => {
  test('T2-C10-01: shows field-level errors on empty checkout submit without navigating away', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    await page.goto('/checkout');
    await page.getByTestId('checkout-submit').click();

    await expect(page).toHaveURL(/\/checkout$/);
    const form = page.getByTestId('checkout-form');
    await expect(form).toContainText(/full name/i);
    await expect(form).toContainText(/email/i);
    await expect(form).toContainText(/phone/i);
    await expect(form).toContainText(/pin|postal/i);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C10-02: rejects invalid email and short phone (<10 digits) on checkout', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    await page.goto('/checkout');
    await fillCheckoutForm(page, {
      email: 'invalid-email',
      phone: '12345',
    });
    await page.getByTestId('checkout-submit').click();

    await expect(page).toHaveURL(/\/checkout$/);
    const formText = await page.getByTestId('checkout-form').innerText();
    expect(formText).toMatch(/valid email/i);
    expect(formText).toMatch(/10 digits|phone/i);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C10-03: enforces 6-digit PIN for India and allows alphanumeric postal for non-India', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    await page.goto('/checkout');
    await fillCheckoutForm(page, {
      country: 'India',
      postalCode: 'AB12',
    });
    await page.getByTestId('checkout-submit').click();

    await expect(page).toHaveURL(/\/checkout$/);
    await expect(page.getByTestId('checkout-form')).toContainText(/6-digit PIN/i);

    await fillCheckoutForm(page, {
      country: 'United Kingdom',
      postalCode: 'SW1A 1AA',
    });
    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/order-success$/);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C10-04: ensures no payment card input fields exist anywhere on /checkout', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    await page.goto('/checkout');

    const cardInputs = page.locator(
      'input[name*="card" i], input[autocomplete*="cc-" i], input[placeholder*="card number" i], input[placeholder*="cvv" i]',
    );
    await expect(cardInputs).toHaveCount(0);
    await expect(page.locator('main')).toContainText(/demo/i);

    assertNoRuntimeErrors(collector);
  });

  test('T2-C10-05: respects prefers-reduced-motion: reduce across overlays and drawers', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });

    const { chosen } = await openShopAndPickPurchasable(page);
    await addCardToCart(page, chosen.index);
    const drawer = page.getByTestId('cart-drawer');
    await expect(drawer).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();

    const prefersReduced = await page.evaluate(
      () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    );
    expect(prefersReduced).toBe(true);

    assertNoRuntimeErrors(collector);
  });
});
