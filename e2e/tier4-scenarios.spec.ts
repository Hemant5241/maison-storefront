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
  corruptLocalStorage,
  discoverAvailableFilters,
  discoverCatalogProducts,
  discoverPdpVariants,
  fillCheckoutForm,
  formatInrOracle,
  getCartCount,
  getWishlistCount,
  openShopAndPickPurchasable,
  parseInr,
  parseShippingText,
  pickPurchasableProduct,
  pickTwoPurchasableProducts,
  readLocalStorageJson,
  submitNewsletter,
} from './helpers';

test.describe('Tier 4 — End-to-End Luxury Shopping Journeys', () => {
  test('T4-J01: Desktop (1440px) — Editorial Discovery to Express Demo Checkout', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    await expect(page.getByTestId('navbar')).toContainText('MAISON');
    await assertAllVisibleImagesLoaded(page);
    for (const slug of CATEGORY_SLUGS) {
      await expect(page.locator(`main a[href="/category/${slug}"]`).first()).toBeVisible();
    }

    await page.getByTestId('nav-shop-trigger').click();
    await expect(page.getByTestId('mega-menu')).toBeVisible();
    await page.getByTestId('mega-menu').locator('a[href="/category/clothing"]').first().click();
    await expect(page).toHaveURL(/\/category\/clothing$/);

    const catItems = await discoverCatalogProducts(page);
    const [firstItem, secondItem] = pickTwoPurchasableProducts(catItems);

    await page.getByTestId('product-card').nth(firstItem.index).getByTestId('product-card-quickview-btn').click();
    const modal = page.getByTestId('quickview-modal');
    await expect(modal).toBeVisible();
    await modal.getByRole('button', { name: /add to (bag|cart)/i }).click();
    await expect(page.getByTestId('cart-drawer')).toBeVisible();
    await closeCartDrawerIfOpen(page);

    await page.getByTestId('nav-search-btn').click();
    const queryToken = secondItem.name.split(' ')[0] ?? secondItem.name;
    await page.getByTestId('search-input').fill(queryToken);
    await page.getByTestId('search-results').locator(`a[href="/product/${secondItem.slug}"]`).first().click();
    await expect(page).toHaveURL(new RegExp(`/product/${secondItem.slug}$`));

    const thumbs = page.locator('[data-testid^="pdp-thumbnail-"], [data-testid="pdp-gallery-thumbs"] button');
    if ((await thumbs.count()) >= 2) {
      await thumbs.nth(1).click();
    }
    await page.getByTestId('pdp-add-to-cart').click();

    const drawer = page.getByTestId('cart-drawer');
    await expect(drawer.getByTestId('cart-item')).toHaveCount(2);
    await drawer.getByTestId('cart-qty-inc').first().click();
    await expect.poll(() => getCartCount(page)).toBe(3);

    await drawer.locator('a[href="/cart"]').first().click();
    await expect(page).toHaveURL(/\/cart$/);
    const expectedSubtotal = firstItem.priceInr * 2 + secondItem.priceInr;
    expect(parseInr(await page.locator('main').getByTestId('cart-subtotal').innerText())).toBe(expectedSubtotal);

    await page.locator('main a[href="/checkout"]').first().click();
    await expect(page).toHaveURL(/\/checkout$/);
    await fillCheckoutForm(page, { deliveryOption: 'express' });
    expect(parseShippingText(await page.getByTestId('cart-shipping').innerText())).toBe(650);
    expect(parseInr(await page.getByTestId('cart-total').innerText())).toBe(expectedSubtotal + 650);

    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/order-success$/);
    await expect(page.getByTestId('order-success-banner')).toBeVisible();
    await expect(page.getByTestId('order-id')).toContainText(/MSN-/);

    await page.reload();
    await expect(page.getByTestId('order-success-banner')).toBeVisible();
    await expect.poll(() => getCartCount(page)).toBe(0);

    assertNoRuntimeErrors(collector);
  });

  test('T4-J02: Mobile (390px) — Hamburger Drawer, Wishlist Curation & Free Shipping Checkout', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await assertNoHorizontalOverflow(page, [390]);

    await page.getByTestId('mobile-menu-btn').click();
    const mobileDrawer = page.getByTestId('mobile-drawer');
    await expect(mobileDrawer).toBeVisible();
    await mobileDrawer.locator('a[href="/shop"]').first().click();
    await expect(page).toHaveURL(/\/shop$/);
    await assertNoHorizontalOverflow(page, [390]);

    const all = await discoverCatalogProducts(page);
    const lowItem = pickPurchasableProduct(all, { maxPrice: 4999 });
    const otherItem = all.find((p) => !p.isOutOfStock && p.slug !== lowItem.slug);
    expect(otherItem).toBeTruthy();

    await page.getByTestId('product-card').nth(lowItem.index).getByTestId('product-card-wishlist-btn').click();
    await page.getByTestId('product-card').nth(otherItem!.index).getByTestId('product-card-wishlist-btn').click();
    await expect.poll(() => getWishlistCount(page)).toBe(2);

    await page.getByTestId('nav-wishlist-link').click();
    await expect(page).toHaveURL(/\/wishlist$/);
    await expect(page.getByTestId('wishlist-item')).toHaveCount(2);

    const lowRow = page.getByTestId('wishlist-item').filter({ hasText: lowItem.name }).first();
    await lowRow.getByTestId('wishlist-move-to-cart').click();
    await expect.poll(() => getWishlistCount(page)).toBe(1);
    await expect.poll(() => getCartCount(page)).toBe(1);

    await closeCartDrawerIfOpen(page);
    await page.goto('/cart');
    const incBtn = page.locator('main').getByTestId('cart-qty-inc').first();
    let qty = 1;
    while (lowItem.priceInr * qty < 5000 && qty < 10) {
      await incBtn.click();
      qty += 1;
    }

    expect(lowItem.priceInr * qty).toBeGreaterThanOrEqual(5000);
    expect(parseShippingText(await page.locator('main').getByTestId('cart-shipping').innerText())).toBe(0);

    await page.locator('main a[href="/checkout"]').first().click();
    await fillCheckoutForm(page, { deliveryOption: 'standard' });
    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/order-success$/);
    await expect(page.getByTestId('order-id')).toContainText(/MSN-/);

    assertNoRuntimeErrors(collector);
  });

  test('T4-J03: Narrow Mobile (320px) — Extreme Width End-to-End Purchase & Visual Integrity', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto('/');
    await assertNoHorizontalOverflow(page, [320]);

    await page.evaluate(() => window.scrollTo(0, 1400));
    await expect(page.getByTestId('scroll-to-top')).toBeVisible();
    await page.getByTestId('scroll-to-top').click();
    await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBeLessThanOrEqual(10);

    const feedback = await submitNewsletter(page, 'narrow320@example.com', 'footer');
    await expect(feedback).toContainText(/thank|subscribed|welcome|confirmed|joined/i);

    await page.goto('/shop');
    await assertNoHorizontalOverflow(page, [320]);
    await page.getByTestId('filter-category-accessories').click();
    const items = await discoverCatalogProducts(page);
    const chosen = pickPurchasableProduct(items);

    await page.goto(`/product/${chosen.slug}`);
    await assertNoHorizontalOverflow(page, [320]);
    await page.getByTestId('pdp-add-to-cart').click();
    await closeCartDrawerIfOpen(page);

    await page.goto('/cart');
    await assertNoHorizontalOverflow(page, [320]);
    await page.locator('main a[href="/checkout"]').first().click();
    await assertNoHorizontalOverflow(page, [320]);

    await fillCheckoutForm(page);
    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/order-success$/);
    await assertNoHorizontalOverflow(page, [320]);
    await expect(page.getByTestId('order-success-banner')).toBeVisible();

    assertNoRuntimeErrors(collector);
  });

  test('T4-J04: Tablet (768px & 1024px) — Multi-Filter Shop Comparison & Variant Cart', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/shop');
    await assertNoHorizontalOverflow(page, [768]);

    await page.getByTestId('filter-category-clothing').click();
    const filters = await discoverAvailableFilters(page);
    for (const color of filters.colors) {
      await page.getByTestId(`filter-color-${color}`).click();
      if ((await page.getByTestId('product-card').count()) > 0) {
        break;
      }
      await page.getByTestId(`filter-color-${color}`).click();
    }
    await page.getByTestId('sort-select').selectOption('price_asc');

    const matching = await discoverCatalogProducts(page);
    const chosen = pickPurchasableProduct(matching);
    await page.setViewportSize({ width: 1024, height: 768 });
    await assertNoHorizontalOverflow(page, [1024]);

    await page.goto(`/product/${chosen.slug}`);
    const variants = await discoverPdpVariants(page);
    expect(variants.sizes.length).toBeGreaterThanOrEqual(2);

    await page.getByTestId(`pdp-size-${variants.sizes[0]}`).click();
    await page.getByTestId('pdp-add-to-cart').click();
    await closeCartDrawerIfOpen(page);

    await page.getByTestId(`pdp-size-${variants.sizes[1]}`).click();
    await page.getByTestId('pdp-add-to-cart').click();

    await expect(page.getByTestId('cart-drawer').getByTestId('cart-item')).toHaveCount(2);
    await closeCartDrawerIfOpen(page);

    await page.goto('/checkout');
    await fillCheckoutForm(page, { deliveryOption: 'atelier_pickup' });
    expect(parseShippingText(await page.getByTestId('cart-shipping').innerText())).toBe(0);
    expect(parseInr(await page.getByTestId('cart-total').innerText())).toBe(chosen.priceInr * 2);

    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/order-success$/);
    await expect(page.getByTestId('order-id')).toContainText(/MSN-/);

    assertNoRuntimeErrors(collector);
  });

  test('T4-J05: Keyboard-Only Accessibility Journey (Zero Mouse Clicks)', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');
    const all = await discoverCatalogProducts(page);
    const chosen = pickPurchasableProduct(all);
    const queryToken = chosen.name.split(' ')[0] ?? chosen.name;

    await page.goto('/');
    await page.keyboard.press('Tab');
    const focusedTag = await page.evaluate(() => document.activeElement?.tagName ?? '');
    expect(focusedTag).toBe('A');

    await page.getByTestId('nav-search-btn').focus();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('search-overlay')).toBeVisible();

    await page.getByTestId('search-input').fill(queryToken);
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(`/shop\\?.*q=${encodeURIComponent(queryToken)}`, 'i'));

    const productLink = page.locator(`a[href="/product/${chosen.slug}"]`).first();
    await productLink.focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(`/product/${chosen.slug}$`));

    const addBtn = page.getByTestId('pdp-add-to-cart');
    await addBtn.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('cart-drawer')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('cart-drawer')).toBeHidden();

    await page.goto('/checkout');
    await fillCheckoutForm(page);
    await page.getByTestId('checkout-submit').focus();
    await page.keyboard.press('Enter');

    await expect(page).toHaveURL(/\/order-success$/);
    await expect(page.getByTestId('order-success-banner')).toBeVisible();

    assertNoRuntimeErrors(collector);
  });

  test('T4-J06: Reduced-Motion User Journey (prefers-reduced-motion: reduce)', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    const reduced = await page.evaluate(
      () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    );
    expect(reduced).toBe(true);

    await page.evaluate(() => window.scrollTo(0, 900));
    await expect(page.locator('main').getByTestId('newsletter-form')).toBeVisible();

    await page.getByTestId('nav-shop-trigger').click();
    await expect(page.getByTestId('mega-menu')).toBeVisible();
    await page.getByTestId('mega-menu').locator('a[href="/category/jewellery"]').first().click();

    const items = await discoverCatalogProducts(page);
    const chosen = pickPurchasableProduct(items);
    await page.getByTestId('product-card').nth(chosen.index).getByTestId('product-card-quickview-btn').click();
    await expect(page.getByTestId('quickview-modal')).toBeVisible();
    await page.getByTestId('quickview-modal').getByRole('button', { name: /add to (bag|cart)/i }).click();

    await expect(page.getByTestId('cart-drawer')).toBeVisible();
    await closeCartDrawerIfOpen(page);
    await expect(page.getByTestId('cart-drawer')).toBeHidden();

    await page.goto('/checkout');
    await fillCheckoutForm(page);
    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/order-success$/);
    await expect(page.getByTestId('order-success-banner')).toBeVisible();

    assertNoRuntimeErrors(collector);
  });

  test('T4-J07: Returning Shopper — Corrupted Storage Recovery into Complete Purchase', async ({ page }) => {
    const collector = attachErrorListeners(page);
    const { chosen } = await openShopAndPickPurchasable(page);

    await page.getByTestId('product-card').nth(chosen.index).getByTestId('product-card-wishlist-btn').click();
    await expect.poll(() => getWishlistCount(page)).toBe(1);

    await corruptLocalStorage(page, {
      cart: '{{{broken',
      lastOrder: JSON.stringify({ orderId: 'CORRUPT', isDemoOrder: false }),
    });

    await page.goto('/cart');
    await expect.poll(() => getCartCount(page)).toBe(0);
    await expect(page.getByTestId('cart-item')).toHaveCount(0);

    await page.goto('/wishlist');
    await expect.poll(() => getWishlistCount(page)).toBe(1);
    await expect(page.getByTestId('wishlist-item')).toHaveCount(1);
    await page.getByTestId('wishlist-item').first().getByTestId('wishlist-move-to-cart').click();

    await expect.poll(() => getCartCount(page)).toBe(1);
    await expect.poll(() => getWishlistCount(page)).toBe(0);
    await closeCartDrawerIfOpen(page);

    await page.goto('/checkout');
    await fillCheckoutForm(page, {
      country: 'France',
      postalCode: '75001',
      deliveryOption: 'express',
    });
    await page.getByTestId('checkout-submit').click();

    await expect(page).toHaveURL(/\/order-success$/);
    await expect(page.getByTestId('order-id')).toContainText(/MSN-/);
    const savedOrder = await readLocalStorageJson<{ isDemoOrder: boolean; shippingAddress: { country: string } }>(
      page,
      STORAGE_KEYS.lastOrder,
    );
    expect(savedOrder?.isDemoOrder).toBe(true);
    expect(savedOrder?.shippingAddress.country).toBe('France');

    assertNoRuntimeErrors(collector);
  });

  test('T4-J08: Error Recovery Journey — 404, Bad Search, Form Validation Errors -> Success', async ({ page }) => {
    const collector = attachErrorListeners(page, { ignoreHttpStatuses: [404] });
    await page.goto('/missing-collection-page');
    await expect(page.locator('main')).toContainText(/404|not found/i);

    await page.locator('main a[href="/shop"]').first().click();
    await expect(page).toHaveURL(/\/shop$/);

    await page.goto('/shop?q=nonexistent_xyz_000');
    await expect(page.getByTestId('product-card')).toHaveCount(0);
    await page.getByTestId('filter-reset-btn').click();
    await expect(page.getByTestId('product-card')).toHaveCount(24);

    const products = await discoverCatalogProducts(page);
    const chosen = pickPurchasableProduct(products);
    await addCardToCart(page, chosen.index);
    await closeCartDrawerIfOpen(page);

    await page.goto('/checkout');
    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/checkout$/);
    await expect(page.getByTestId('checkout-form')).toContainText(/full name/i);

    await fillCheckoutForm(page, { phone: '123', postalCode: '99' });
    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/checkout$/);
    await expect(page.getByTestId('checkout-form')).toContainText(/6-digit PIN/i);

    await fillCheckoutForm(page, { phone: '9876543210', postalCode: '400001' });
    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/order-success$/);
    await expect(page.getByTestId('order-success-banner')).toBeVisible();

    assertNoRuntimeErrors(collector);
  });

  test('T4-J09: Editorial Story & Customer Service Discovery to Gift Order', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/');

    const storyLink = page.locator('main a[href="/about"]').first();
    await storyLink.scrollIntoViewIfNeeded();
    await storyLink.click();
    await expect(page).toHaveURL(/\/about$/);

    await page.getByTestId('footer').locator('a[href*="/about#shipping"]').first().click();
    await expect(page.locator('#shipping')).toBeVisible();
    await page.getByTestId('footer').locator('a[href*="/about#care"]').first().click();
    await expect(page.locator('#care')).toBeVisible();

    const feedback = await submitNewsletter(page, 'concierge.gift@example.com', 'footer');
    await expect(feedback).toContainText(/thank|subscribed|welcome|confirmed|joined/i);

    await page.goto('/category/lifestyle');
    const items = await discoverCatalogProducts(page);
    const chosen = pickPurchasableProduct(items);
    await page.goto(`/product/${chosen.slug}`);

    const related = page.getByTestId('related-products');
    await expect(related).toBeVisible();
    const relatedCards = related.getByTestId('product-card');
    const relatedCount = await relatedCards.count();
    let clicked = false;
    for (let i = 0; i < relatedCount; i += 1) {
      const addBtn = relatedCards.nth(i).getByTestId('product-card-add-btn');
      if ((await addBtn.count()) === 0 || !(await addBtn.isDisabled())) {
        await relatedCards.nth(i).locator('a[href*="/product/"]').first().click();
        clicked = true;
        break;
      }
    }
    expect(clicked).toBe(true);
    await expect(page.getByTestId('pdp-add-to-cart')).toBeEnabled();
    await page.getByTestId('pdp-add-to-cart').click();
    await closeCartDrawerIfOpen(page);

    await page.goto('/checkout');
    await fillCheckoutForm(page, {
      addressLine2: 'Atelier Gift Desk, Floor 3',
      notes: 'Include handwritten card for Diwali',
    });
    await page.getByTestId('checkout-submit').click();

    await expect(page).toHaveURL(/\/order-success$/);
    const order = await readLocalStorageJson<{ notes?: string; shippingAddress: { addressLine2?: string } }>(
      page,
      STORAGE_KEYS.lastOrder,
    );
    expect(order?.notes).toBe('Include handwritten card for Diwali');
    expect(order?.shippingAddress.addressLine2).toBe('Atelier Gift Desk, Floor 3');

    assertNoRuntimeErrors(collector);
  });

  test('T4-J10: Repeat Buyer Session — Multiple Orders, Cart Clearance & Back-Navigation Safety', async ({ page }) => {
    const collector = attachErrorListeners(page);
    await page.goto('/shop');
    const all = await discoverCatalogProducts(page);
    const [first, second] = pickTwoPurchasableProducts(all);

    await addCardToCart(page, first.index);
    await closeCartDrawerIfOpen(page);
    await page.goto('/checkout');
    await fillCheckoutForm(page, { fullName: 'Meera Kapoor', deliveryOption: 'standard' });
    await page.getByTestId('checkout-submit').click();

    await expect(page).toHaveURL(/\/order-success$/);
    const firstOrderId = (await page.getByTestId('order-id').innerText()).trim();
    await page.reload();
    await expect(page.getByTestId('order-id')).toContainText(firstOrderId);

    await page.locator('main a[href="/shop"], main a[href="/"]').first().click();
    await page.goto('/shop');
    await addCardToCart(page, second.index);
    await closeCartDrawerIfOpen(page);

    await page.goto('/checkout');
    await fillCheckoutForm(page, { fullName: 'Meera Kapoor', deliveryOption: 'express' });
    const expectedTotal = second.priceInr + calculateShippingOracle(second.priceInr, 'express');
    expect(parseInr(await page.getByTestId('cart-total').innerText())).toBe(expectedTotal);

    await page.getByTestId('checkout-submit').click();
    await expect(page).toHaveURL(/\/order-success$/);
    const secondOrderId = (await page.getByTestId('order-id').innerText()).trim();
    expect(secondOrderId).not.toBe(firstOrderId);
    await expect(page.locator('main')).toContainText(formatInrOracle(expectedTotal));
    await expect.poll(() => getCartCount(page)).toBe(0);

    await page.goBack();
    await expect.poll(() => getCartCount(page)).toBe(0);

    assertNoRuntimeErrors(collector);
  });
});
