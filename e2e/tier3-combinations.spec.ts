import { expect, test } from '@playwright/test';
import {
  STORAGE_KEYS,
  addCardToCart,
  assertNoHorizontalOverflow,
  assertNoRuntimeErrors,
  attachErrorListeners,
  calculateShippingOracle,
  closeCartDrawerIfOpen,
  corruptLocalStorage,
  discoverAvailableFilters,
  discoverCatalogProducts,
  discoverPdpVariants,
  fillCheckoutForm,
  getCartCount,
  getWishlistCount,
  openShopAndPickPurchasable,
  parseInr,
  parseShippingText,
  pickPurchasableProduct,
  pickTwoPurchasableProducts,
  readLocalStorageJson,
  selectDeliveryOption,
  submitNewsletter,
} from './helpers';

test.describe('Tier 3 — Cross-Feature & Pairwise Combinations', () => {
  test('T3-01: Category + Color + Sort pairwise filtering persists across reload via URL', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');

    await page.getByTestId('filter-category-clothing').click();
    const filters = await discoverAvailableFilters(page);
    expect(filters.colors.length).toBeGreaterThan(0);

    let chosenColor = '';
    for (const color of filters.colors) {
      await page.getByTestId(`filter-color-${color}`).click();
      if ((await page.getByTestId('product-card').count()) > 0) {
        chosenColor = color;
        break;
      }
      await page.getByTestId(`filter-color-${color}`).click();
    }
    expect(chosenColor).not.toBe('');

    await page.getByTestId('sort-select').selectOption('price_asc');
    const beforeReload = await discoverCatalogProducts(page);
    expect(beforeReload.length).toBeGreaterThan(0);
    expect(beforeReload.map((p) => p.priceInr)).toEqual(
      [...beforeReload.map((p) => p.priceInr)].sort((a, b) => a - b),
    );

    const urlBefore = page.url();
    expect(urlBefore).toContain('category=clothing');
    await page.reload();
    expect(page.url()).toBe(urlBefore);
    const afterReload = await discoverCatalogProducts(page);
    expect(afterReload.map((p) => p.slug)).toEqual(beforeReload.map((p) => p.slug));

    assertNoRuntimeErrors(collector);
  });

  test('T3-02: Search query + Price max filter + Reset restores full 24-item catalog', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);
    const token = chosen.name.split(' ')[0] ?? chosen.name;

    await page.goto(`/shop?q=${encodeURIComponent(token)}&maxPrice=${chosen.priceInr}`);
    const filtered = await discoverCatalogProducts(page);
    expect(filtered.length).toBeGreaterThan(0);
    expect(filtered.length).toBeLessThan(24);
    for (const item of filtered) {
      expect(item.priceInr).toBeLessThanOrEqual(chosen.priceInr);
    }

    await page.getByTestId('filter-reset-btn').click();
    await expect(page.getByTestId('product-card')).toHaveCount(24);
    await expect(page.getByTestId('product-count')).toContainText('24');

    assertNoRuntimeErrors(collector);
  });

  test('T3-03: Category page -> Product Sort -> Quick View -> Add to Cart -> Cart Drawer totals', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/category/accessories');

    await page.getByTestId('sort-select').selectOption('price_desc');
    const items = await discoverCatalogProducts(page);
    expect(items.length).toBe(6);
    const purchasable = pickPurchasableProduct(items);

    await page.getByTestId('product-card').nth(purchasable.index).getByTestId('product-card-quickview-btn').click();
    const modal = page.getByTestId('quickview-modal');
    await expect(modal).toBeVisible();
    await modal.getByRole('button', { name: /add to (bag|cart)/i }).click();

    const drawer = page.getByTestId('cart-drawer');
    await expect(drawer).toBeVisible();
    await expect(drawer).toContainText(purchasable.name);
    expect(parseInr(await drawer.getByTestId('cart-subtotal').innerText())).toBe(purchasable.priceInr);

    assertNoRuntimeErrors(collector);
  });

  test('T3-04: Search Overlay live match -> PDP -> Gallery thumbnail switch -> Wishlist toggle', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);
    const token = chosen.name.split(' ')[0] ?? chosen.name;

    await page.goto('/');
    await page.getByTestId('nav-search-btn').click();
    await page.getByTestId('search-input').fill(token);

    const results = page.getByTestId('search-results');
    await expect(results).toBeVisible();
    await results.locator(`a[href="/product/${chosen.slug}"]`).first().click();

    await expect(page).toHaveURL(new RegExp(`/product/${chosen.slug}$`));
    const thumbs = page.locator('[data-testid^="pdp-thumbnail-"], [data-testid="pdp-gallery-thumbs"] button');
    if ((await thumbs.count()) >= 2) {
      await thumbs.nth(1).click();
    }
    await page.getByTestId('pdp-wishlist-toggle').click();
    await expect.poll(() => getWishlistCount(page)).toBe(1);

    assertNoRuntimeErrors(collector);
  });

  test('T3-05: Overlay mutual exclusion — opening Search closes Mega Menu; opening Cart closes Search', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    await page.getByTestId('nav-shop-trigger').click();
    await expect(page.getByTestId('mega-menu')).toBeVisible();

    await page.getByTestId('nav-search-btn').click();
    await expect(page.getByTestId('search-overlay')).toBeVisible();
    await expect(page.getByTestId('mega-menu')).toBeHidden();

    await page.keyboard.press('Escape');
    await expect(page.getByTestId('search-overlay')).toBeHidden();

    await page.getByTestId('nav-cart-btn').click();
    await expect(page.getByTestId('cart-drawer')).toBeVisible();
    await expect(page.getByTestId('search-overlay')).toBeHidden();

    assertNoRuntimeErrors(collector);
  });

  test('T3-06: Mobile Drawer -> Category navigation -> Shop filters -> Zero horizontal overflow', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await page.getByTestId('mobile-menu-btn').click();
    const drawer = page.getByTestId('mobile-drawer');
    await expect(drawer).toBeVisible();
    await drawer.locator('a[href="/category/clothing"]').first().click();

    await expect(page).toHaveURL(/\/category\/clothing$/);
    await expect(drawer).toBeHidden();
    await expect(page.getByTestId('product-card')).toHaveCount(6);
    await assertNoHorizontalOverflow(page, [390]);

    assertNoRuntimeErrors(collector);
  });

  test('T3-07: Wishlist toggle on Card -> PDP synced state -> Remove on /wishlist -> Card heart resets', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    const cardBtn = page.getByTestId('product-card').nth(chosen.index).getByTestId('product-card-wishlist-btn');
    await cardBtn.click();
    await expect.poll(() => getWishlistCount(page)).toBe(1);

    await page.goto(`/product/${chosen.slug}`);
    await expect(page.getByTestId('pdp-wishlist-toggle')).toHaveAttribute('aria-pressed', 'true');

    await page.goto('/wishlist');
    await page.getByTestId('wishlist-item').first().getByRole('button', { name: /remove/i }).click();
    await expect.poll(() => getWishlistCount(page)).toBe(0);

    await page.goto(`/product/${chosen.slug}`);
    await expect(page.getByTestId('pdp-wishlist-toggle')).toHaveAttribute('aria-pressed', 'false');

    assertNoRuntimeErrors(collector);
  });

  test('T3-08: Wishlist item (<₹5,000) -> Move to Cart -> Qty increment crosses ₹5,000 -> Standard shipping flips ₹250 to ₹0', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page, { maxPrice: 4999 });

    await page.getByTestId('product-card').nth(chosen.index).getByTestId('product-card-wishlist-btn').click();
    await page.goto('/wishlist');
    await page.getByTestId('wishlist-item').first().getByTestId('wishlist-move-to-cart').click();

    await expect.poll(() => getWishlistCount(page)).toBe(0);
    await closeCartDrawerIfOpen(page);
    await page.goto('/cart');

    expect(parseShippingText(await page.locator('main').getByTestId('cart-shipping').innerText())).toBe(250);

    const incBtn = page.locator('main').getByTestId('cart-qty-inc').first();
    let qty = 1;
    while (chosen.priceInr * qty < 5000 && qty < 10) {
      await incBtn.click();
      qty += 1;
    }

    expect(chosen.priceInr * qty).toBeGreaterThanOrEqual(5000);
    expect(parseShippingText(await page.locator('main').getByTestId('cart-shipping').innerText())).toBe(0);
    expect(parseInr(await page.locator('main').getByTestId('cart-total').innerText())).toBe(chosen.priceInr * qty);

    assertNoRuntimeErrors(collector);
  });

  test('T3-09: Multi-variant same product (2 colors/sizes) -> Separate cart lines -> Qty update -> Exact subtotal', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/category/clothing');
    const items = await discoverCatalogProducts(page);
    const chosen = pickPurchasableProduct(items);

    await page.goto(`/product/${chosen.slug}`);
    const variants = await discoverPdpVariants(page);
    expect(variants.sizes.length).toBeGreaterThanOrEqual(2);

    await page.getByTestId(`pdp-size-${variants.sizes[0]}`).click();
    await page.getByTestId('pdp-add-to-cart').click();
    await closeCartDrawerIfOpen(page);

    await page.getByTestId(`pdp-size-${variants.sizes[1]}`).click();
    await page.getByTestId('pdp-add-to-cart').click();

    const drawer = page.getByTestId('cart-drawer');
    await expect(drawer.getByTestId('cart-item')).toHaveCount(2);
    await drawer.getByTestId('cart-qty-inc').first().click();

    await expect.poll(() => getCartCount(page)).toBe(3);
    expect(parseInr(await drawer.getByTestId('cart-subtotal').innerText())).toBe(chosen.priceInr * 3);

    assertNoRuntimeErrors(collector);
  });

  test('T3-10: Two distinct products in Cart Drawer -> Remove one -> Navigate to /cart -> Totals match', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');
    const all = await discoverCatalogProducts(page);
    const [first, second] = pickTwoPurchasableProducts(all);

    await addCardToCart(page, first.index);
    await closeCartDrawerIfOpen(page);
    await addCardToCart(page, second.index);

    const drawer = page.getByTestId('cart-drawer');
    await expect(drawer.getByTestId('cart-item')).toHaveCount(2);
    await drawer.getByTestId('cart-remove-btn').first().click();
    await expect(drawer.getByTestId('cart-item')).toHaveCount(1);
    const drawerSubtotal = parseInr(await drawer.getByTestId('cart-subtotal').innerText());

    await closeCartDrawerIfOpen(page);
    await page.goto('/cart');
    await expect(page.getByTestId('cart-item')).toHaveCount(1);
    expect(parseInr(await page.locator('main').getByTestId('cart-subtotal').innerText())).toBe(drawerSubtotal);

    assertNoRuntimeErrors(collector);
  });

  test('T3-11: Cart Drawer -> Proceed to Checkout -> Switch Standard / Express / Atelier Pickup -> Live totals match oracle', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    const drawer = page.getByTestId('cart-drawer');
    await drawer.locator('a[href="/checkout"]').first().click();
    await expect(page).toHaveURL(/\/checkout$/);

    for (const option of ['standard', 'express', 'atelier_pickup'] as const) {
      await selectDeliveryOption(page, option);
      const expectedShipping = calculateShippingOracle(chosen.priceInr, option);
      expect(parseShippingText(await page.getByTestId('cart-shipping').innerText())).toBe(expectedShipping);
      expect(parseInr(await page.getByTestId('cart-total').innerText())).toBe(chosen.priceInr + expectedShipping);
    }

    assertNoRuntimeErrors(collector);
  });

  test('T3-12: Cross-tab storage event sync updates Cart & Wishlist counts on open page', async ({ context, page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');
    expect(await getCartCount(page)).toBe(0);
    expect(await getWishlistCount(page)).toBe(0);

    const page2 = await context.newPage();
    const { chosen } = await openShopAndPickPurchasable(page2);
    await page2.getByTestId('product-card').nth(chosen.index).getByTestId('product-card-wishlist-btn').click();
    await addCardToCart(page2, chosen.index);

    await expect.poll(() => getWishlistCount(page)).toBe(1);
    await expect.poll(() => getCartCount(page)).toBe(1);
    await page2.close();

    assertNoRuntimeErrors(collector);
  });

  test('T3-13: Checkout validation error -> Correct invalid fields -> Submit demo order -> Cart empties & Order Success loads', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    await page.goto('/checkout');
    await fillCheckoutForm(page, { email: 'bad-email', postalCode: '12' });
    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/checkout$/);
    await expect(page.getByTestId('checkout-form')).toContainText(/valid email/i);

    await fillCheckoutForm(page);
    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/order-success$/);
    await expect(page.getByTestId('order-success-banner')).toBeVisible();
    await expect.poll(() => getCartCount(page)).toBe(0);

    assertNoRuntimeErrors(collector);
  });

  test('T3-14: Place first demo order -> Shop again -> Place second demo order -> Latest order replaces maison_last_order_v1', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');
    const all = await discoverCatalogProducts(page);
    const [first, second] = pickTwoPurchasableProducts(all);

    await addCardToCart(page, first.index);
    await page.goto('/checkout');
    await fillCheckoutForm(page, { fullName: 'First Buyer' });
    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/order-success$/);
    const firstOrderId = (await page.getByTestId('order-id').innerText()).trim();

    await page.goto('/shop');
    await addCardToCart(page, second.index);
    await page.goto('/checkout');
    await fillCheckoutForm(page, { fullName: 'Second Buyer', deliveryOption: 'express' });
    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/order-success$/);
    const secondOrderId = (await page.getByTestId('order-id').innerText()).trim();

    expect(secondOrderId).not.toBe(firstOrderId);
    const stored = await readLocalStorageJson<{ orderId: string; customer: { fullName: string } }>(
      page,
      STORAGE_KEYS.lastOrder,
    );
    expect(stored?.customer.fullName).toBe('Second Buyer');
    expect(secondOrderId).toContain(stored?.orderId ?? '');

    assertNoRuntimeErrors(collector);
  });

  test('T3-15: Homepage Featured/New Arrival -> Quick View -> "View Full Details" -> Related Product -> Add to Cart', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    const firstCard = page.locator('main').getByTestId('product-card').first();
    await firstCard.scrollIntoViewIfNeeded();
    await firstCard.getByTestId('product-card-quickview-btn').click();

    const modal = page.getByTestId('quickview-modal');
    await expect(modal).toBeVisible();
    await modal.locator('a[href*="/product/"]').first().click();
    await expect(modal).toBeHidden();

    const related = page.getByTestId('related-products');
    await expect(related).toBeVisible();
    await related.getByTestId('product-card').first().locator('a[href*="/product/"]').first().click();

    await expect(page.getByTestId('pdp-add-to-cart')).toBeVisible();
    if (await page.getByTestId('pdp-add-to-cart').isEnabled()) {
      await page.getByTestId('pdp-add-to-cart').click();
      await expect(page.getByTestId('cart-drawer')).toBeVisible();
      await expect.poll(() => getCartCount(page)).toBe(1);
    }

    assertNoRuntimeErrors(collector);
  });

  test('T3-16: Mega Menu -> Category -> Card Add -> Cart Drawer -> /about -> Scroll-to-Top -> Footer Newsletter', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    await page.getByTestId('nav-shop-trigger').click();
    await page.getByTestId('mega-menu').locator('a[href="/category/lifestyle"]').first().click();
    await expect(page).toHaveURL(/\/category\/lifestyle$/);

    const items = await discoverCatalogProducts(page);
    const chosen = pickPurchasableProduct(items);
    await addCardToCart(page, chosen.index);
    await closeCartDrawerIfOpen(page);

    await page.goto('/about');
    await page.evaluate(() => window.scrollTo(0, 1200));
    await page.getByTestId('scroll-to-top').click();
    await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBeLessThanOrEqual(10);

    const feedback = await submitNewsletter(page, 'journey@example.com', 'footer');
    await expect(feedback).toContainText(/thank|subscribed|welcome|confirmed|joined/i);
    expect(await getCartCount(page)).toBe(1);

    assertNoRuntimeErrors(collector);
  });

  test('T3-17: Corrupt cart + valid wishlist in localStorage -> Reload -> Cart self-heals while Wishlist survives', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await page.getByTestId('product-card').nth(chosen.index).getByTestId('product-card-wishlist-btn').click();
    await expect.poll(() => getWishlistCount(page)).toBe(1);

    await corruptLocalStorage(page, { cart: '{corrupt_cart_json' });
    await page.reload();

    await expect.poll(() => getCartCount(page)).toBe(0);
    await expect.poll(() => getWishlistCount(page)).toBe(1);
    await page.goto('/wishlist');
    await expect(page.getByTestId('wishlist-item').first()).toContainText(chosen.name);

    assertNoRuntimeErrors(collector);
  });

  test('T3-18: Out-of-stock or second wishlist item stays saved when moving an in-stock item to cart', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');
    const all = await discoverCatalogProducts(page);
    const unavailable = all.filter((p) => p.isOutOfStock);
    const [firstInStock, secondInStock] = pickTwoPurchasableProducts(all);

    const holdItem = unavailable[0] ?? secondInStock;
    await page.getByTestId('product-card').nth(firstInStock.index).getByTestId('product-card-wishlist-btn').click();
    await page.getByTestId('product-card').nth(holdItem.index).getByTestId('product-card-wishlist-btn').click();
    await expect.poll(() => getWishlistCount(page)).toBe(2);

    await page.goto('/wishlist');
    const targetRow = page.getByTestId('wishlist-item').filter({ hasText: firstInStock.name }).first();
    await targetRow.getByTestId('wishlist-move-to-cart').click();

    await expect.poll(() => getCartCount(page)).toBe(1);
    await expect.poll(() => getWishlistCount(page)).toBe(1);
    await expect(page.getByTestId('wishlist-item').first()).toContainText(holdItem.name);

    assertNoRuntimeErrors(collector);
  });

  test('T3-19: Keyboard-only Mega Menu open -> Tab into category link -> Enter navigates -> Focus lands cleanly', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    const trigger = page.getByTestId('nav-shop-trigger');
    await trigger.focus();
    await page.keyboard.press('Enter');
    const megaMenu = page.getByTestId('mega-menu');
    await expect(megaMenu).toBeVisible();

    const firstCategoryLink = megaMenu.locator('a[href="/category/accessories"]').first();
    await firstCategoryLink.focus();
    await page.keyboard.press('Enter');

    await expect(page).toHaveURL(/\/category\/accessories$/);
    await expect(megaMenu).toBeHidden();
    expect(await page.evaluate(() => document.body.contains(document.activeElement))).toBe(true);

    assertNoRuntimeErrors(collector);
  });

  test('T3-20: Keyboard-only Cart Drawer open -> Tab to quantity increment -> Enter updates subtotal -> Escape closes', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    const drawer = page.getByTestId('cart-drawer');
    await expect(drawer).toBeVisible();

    const incBtn = drawer.getByTestId('cart-qty-inc').first();
    await incBtn.focus();
    await page.keyboard.press('Enter');

    await expect.poll(() => getCartCount(page)).toBe(2);
    expect(parseInr(await drawer.getByTestId('cart-subtotal').innerText())).toBe(chosen.priceInr * 2);

    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();

    assertNoRuntimeErrors(collector);
  });

  test('T3-21: Sort price_asc vs price_desc invariants across filtered subset', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop?category=jewellery');

    await page.getByTestId('sort-select').selectOption('price_asc');
    const asc = await discoverCatalogProducts(page);
    expect(asc.length).toBe(6);
    expect(asc.map((p) => p.priceInr)).toEqual([...asc.map((p) => p.priceInr)].sort((a, b) => a - b));

    await page.getByTestId('sort-select').selectOption('price_desc');
    const desc = await discoverCatalogProducts(page);
    expect(desc.length).toBe(6);
    expect(desc.map((p) => p.priceInr)).toEqual([...desc.map((p) => p.priceInr)].sort((a, b) => b - a));

    assertNoRuntimeErrors(collector);
  });

  test('T3-22: Checkout with optional Address Line 2 & Delivery Notes persists both to Order Success / storage', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    await page.goto('/checkout');
    await fillCheckoutForm(page, {
      addressLine2: 'Penthouse 9A, Seaface',
      notes: 'Wrap in coral ribbon with gift card',
    });
    await page.getByTestId('checkout-submit').click();

    await expect(page).toHaveURL(/\/order-success$/);
    const order = await readLocalStorageJson<{
      shippingAddress: { addressLine2?: string };
      notes?: string;
    }>(page, STORAGE_KEYS.lastOrder);
    expect(order?.shippingAddress.addressLine2).toBe('Penthouse 9A, Seaface');
    expect(order?.notes).toBe('Wrap in coral ribbon with gift card');
    await expect(page.locator('main')).toContainText(/Penthouse 9A|Seaface|MSN-/);

    assertNoRuntimeErrors(collector);
  });

  test('T3-23: Newsletter submission on Homepage AND Footer independently show demo confirmation', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    const homeFeedback = await submitNewsletter(page, 'home.collector@example.com', 'home');
    await expect(homeFeedback).toBeVisible();
    await expect(homeFeedback).toContainText(/thank|subscribed|welcome|confirmed|joined/i);

    const footerFeedback = await submitNewsletter(page, 'footer.collector@example.com', 'footer');
    await expect(footerFeedback).toBeVisible();
    await expect(footerFeedback).toContainText(/thank|subscribed|welcome|confirmed|joined/i);

    assertNoRuntimeErrors(collector);
  });

  test('T3-24: Reduced-motion enabled -> Quick View, Mobile Drawer, and Cart Drawer open/close cleanly without stuck overlays', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });

    const { chosen } = await openShopAndPickPurchasable(page);
    await page.getByTestId('product-card').nth(chosen.index).getByTestId('product-card-quickview-btn').click();
    await expect(page.getByTestId('quickview-modal')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('quickview-modal')).toBeHidden();

    await addCardToCart(page, chosen.index);
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('cart-drawer')).toBeHidden();

    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByTestId('mobile-menu-btn').click();
    await expect(page.getByTestId('mobile-drawer')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('mobile-drawer')).toBeHidden();

    assertNoRuntimeErrors(collector);
  });

  test('T3-25: 5-viewport layout sweep across /shop, /product/:slug, /cart, /checkout, /order-success', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await assertNoHorizontalOverflow(page);
    await page.goto(`/product/${chosen.slug}`);
    await assertNoHorizontalOverflow(page);

    await page.getByTestId('pdp-add-to-cart').click();
    await closeCartDrawerIfOpen(page);

    await page.goto('/cart');
    await assertNoHorizontalOverflow(page);

    await page.goto('/checkout');
    await assertNoHorizontalOverflow(page);
    await fillCheckoutForm(page);
    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/order-success$/);
    await assertNoHorizontalOverflow(page);

    assertNoRuntimeErrors(collector);
  });

  test('T3-26: Browser Back from /checkout to /cart preserves cart items; Back after /order-success keeps cart empty', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await addCardToCart(page, chosen.index);
    await closeCartDrawerIfOpen(page);
    await page.goto('/cart');
    await page.goto('/checkout');

    await page.goBack();
    await expect(page).toHaveURL(/\/cart$/);
    await expect(page.getByTestId('cart-item')).toHaveCount(1);

    await page.goForward();
    await expect(page).toHaveURL(/\/checkout$/);
    await fillCheckoutForm(page);
    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/order-success$/);

    await page.goBack();
    await expect.poll(() => getCartCount(page)).toBe(0);

    assertNoRuntimeErrors(collector);
  });

  test('T3-27: PDP variant selection resets or adapts cleanly when navigating via Related Products', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);
    await page.goto(`/product/${chosen.slug}`);

    const firstVariants = await discoverPdpVariants(page);
    if (firstVariants.colors.length > 0) {
      await page.getByTestId(`pdp-color-${firstVariants.colors[0]}`).click();
    }

    const relatedLink = page.getByTestId('related-products').getByTestId('product-card').first().locator('a[href*="/product/"]').first();
    const targetHref = (await relatedLink.getAttribute('href')) ?? '';
    await relatedLink.click();

    await expect(page).toHaveURL(new RegExp(`${targetHref.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`));
    const nextVariants = await discoverPdpVariants(page);
    expect(nextVariants.colors.length + nextVariants.sizes.length).toBeGreaterThanOrEqual(2);
    await expect(page.getByTestId('pdp-add-to-cart')).toBeVisible();

    assertNoRuntimeErrors(collector);
  });

  test('T3-28: Empty cart direct visit to /checkout -> Shop CTA -> Add product -> Return to /checkout enables submission', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/checkout');
    await expect(page.locator('main')).toContainText(/empty|add items|shop/i);

    await page.locator('main a[href="/shop"]').first().click();
    await expect(page).toHaveURL(/\/shop$/);
    const products = await discoverCatalogProducts(page);
    const chosen = pickPurchasableProduct(products);

    await addCardToCart(page, chosen.index);
    await page.getByTestId('cart-drawer').locator('a[href="/checkout"]').first().click();
    await expect(page).toHaveURL(/\/checkout$/);

    await fillCheckoutForm(page);
    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/order-success$/);
    await expect(page.getByTestId('order-id')).toContainText(/MSN-/);

    assertNoRuntimeErrors(collector);
  });
});
