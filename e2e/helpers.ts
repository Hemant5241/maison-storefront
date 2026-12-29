import { expect, type Locator, type Page } from '@playwright/test';

export const VIEWPORTS = [320, 390, 768, 1024, 1440] as const;

export const CATEGORY_SLUGS = [
  'accessories',
  'clothing',
  'jewellery',
  'lifestyle',
] as const;

export const STORAGE_KEYS = {
  cart: 'maison_cart_v1',
  wishlist: 'maison_wishlist_v1',
  lastOrder: 'maison_last_order_v1',
} as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[number];
export type ShippingDeliveryOption = 'standard' | 'express' | 'atelier_pickup';

export interface DiscoveredProduct {
  index: number;
  name: string;
  slug: string;
  priceInr: number;
  href: string;
  isOutOfStock: boolean;
}

export interface DiscoveredFilters {
  categories: string[];
  colors: string[];
  sizes: string[];
}

export interface PdpVariants {
  colors: string[];
  sizes: string[];
  thumbnailCount: number;
}

export interface RuntimeErrorCollector {
  pageErrors: string[];
  consoleErrors: string[];
  failedResponses: string[];
  detach: () => void;
}

export interface ErrorListenerOptions {
  ignoreHttpStatuses?: number[];
  ignoreConsolePatterns?: RegExp[];
}

export interface CheckoutInput {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  deliveryOption?: ShippingDeliveryOption;
  notes?: string;
}

export function attachErrorListeners(
  page: Page,
  options?: ErrorListenerOptions,
): RuntimeErrorCollector {
  const pageErrors: string[] = [];
  const consoleErrors: string[] = [];
  const failedResponses: string[] = [];

  const ignoredStatuses = new Set(options?.ignoreHttpStatuses ?? []);
  const ignoredConsolePatterns = options?.ignoreConsolePatterns ?? [];

  const onPageError = (error: Error): void => {
    pageErrors.push(error.message || String(error));
  };

  const onConsole = (msg: { type: () => string; text: () => string }): void => {
    if (msg.type() === 'error') {
      const text = msg.text();
      const shouldIgnore = ignoredConsolePatterns.some((pattern) =>
        pattern.test(text),
      );
      if (!shouldIgnore) {
        consoleErrors.push(text);
      }
    }
  };

  const onResponse = (response: { url: () => string; status: () => number }): void => {
    const url = response.url();
    const status = response.status();
    if (
      url.startsWith('http://localhost:4173') &&
      status >= 400 &&
      !ignoredStatuses.has(status)
    ) {
      failedResponses.push(`${status} ${url}`);
    }
  };

  page.on('pageerror', onPageError);
  page.on('console', onConsole);
  page.on('response', onResponse);

  return {
    pageErrors,
    consoleErrors,
    failedResponses,
    detach: () => {
      page.off('pageerror', onPageError);
      page.off('console', onConsole);
      page.off('response', onResponse);
    },
  };
}

export function assertNoRuntimeErrors(collector: RuntimeErrorCollector): void {
  collector.detach();
  expect(
    collector.pageErrors,
    `Unexpected uncaught page errors: ${collector.pageErrors.join(' | ')}`,
  ).toEqual([]);
  expect(
    collector.consoleErrors,
    `Unexpected console.error messages: ${collector.consoleErrors.join(' | ')}`,
  ).toEqual([]);
  expect(
    collector.failedResponses,
    `Unexpected same-origin HTTP >= 400 responses: ${collector.failedResponses.join(' | ')}`,
  ).toEqual([]);
}

export function parseInr(text: string): number {
  const cleaned = text.trim();
  const match = cleaned.match(/-?\s*₹?\s*[\d,]+/);
  if (!match) {
    throw new Error(`Unable to parse INR amount from text: "${text}"`);
  }
  const normalized = match[0].replace(/[^\d-]/g, '');
  if (!normalized || normalized === '-') {
    throw new Error(`Parsed empty INR digits from text: "${text}"`);
  }
  const value = Number.parseInt(normalized, 10);
  if (!Number.isFinite(value)) {
    throw new Error(`Non-finite INR amount from text: "${text}"`);
  }
  return value;
}

export function parseShippingText(text: string): number {
  const trimmed = text.trim();
  if (/complimentary|free/i.test(trimmed) && !/₹\s*[1-9]/.test(trimmed)) {
    return 0;
  }
  return parseInr(trimmed);
}

export function formatInrOracle(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function calculateShippingOracle(
  subtotalInr: number,
  deliveryOption: ShippingDeliveryOption,
): number {
  if (deliveryOption === 'atelier_pickup') {
    return 0;
  }
  if (deliveryOption === 'express') {
    return 650;
  }
  if (subtotalInr <= 0 || subtotalInr >= 5000) {
    return 0;
  }
  return 250;
}

export async function discoverCatalogProducts(
  page: Page,
): Promise<DiscoveredProduct[]> {
  const cards = page.getByTestId('product-card');
  await expect(cards.first()).toBeVisible();
  const count = await cards.count();
  const products: DiscoveredProduct[] = [];

  for (let i = 0; i < count; i += 1) {
    const card = cards.nth(i);
    const link = card.locator('a[href*="/product/"]').first();
    const href = (await link.getAttribute('href')) ?? '';
    const slug = href.split('/product/')[1]?.split(/[?#]/)[0] ?? '';

    const titleCandidate = card
      .locator('[data-testid="product-card-title"], h2, h3, a[href*="/product/"]')
      .filter({ hasNotText: /^$/ });
    const titleCount = await titleCandidate.count();
    let name = '';
    for (let j = 0; j < titleCount; j += 1) {
      const candidateText = (await titleCandidate.nth(j).innerText()).trim();
      if (candidateText && !candidateText.startsWith('₹')) {
        name = candidateText.split('\n')[0]?.trim() ?? candidateText;
        break;
      }
    }

    const cardText = await card.innerText();
    const priceMatch = cardText.match(/₹[\d,]+/);
    if (!priceMatch) {
      throw new Error(`No INR price found on product card #${i}: "${cardText}"`);
    }
    const priceInr = parseInr(priceMatch[0]);

    const addBtn = card.getByTestId('product-card-add-btn');
    const hasAddBtn = (await addBtn.count()) > 0;
    const addDisabled = hasAddBtn ? await addBtn.first().isDisabled() : false;
    const isOutOfStock = addDisabled || /\bout of stock\b/i.test(cardText);

    products.push({
      index: i,
      name: name || slug,
      slug,
      priceInr,
      href,
      isOutOfStock,
    });
  }

  return products;
}

export function pickPurchasableProduct(
  products: DiscoveredProduct[],
  opts?: { minPrice?: number; maxPrice?: number },
): DiscoveredProduct {
  const match = products.find((p) => {
    if (p.isOutOfStock) return false;
    if (opts?.minPrice !== undefined && p.priceInr < opts.minPrice) return false;
    if (opts?.maxPrice !== undefined && p.priceInr > opts.maxPrice) return false;
    return true;
  });
  if (!match) {
    throw new Error(
      `No purchasable product found matching constraints: ${JSON.stringify(opts ?? {})}`,
    );
  }
  return match;
}

export function pickTwoPurchasableProducts(
  products: DiscoveredProduct[],
): [DiscoveredProduct, DiscoveredProduct] {
  const available = products.filter((p) => !p.isOutOfStock);
  const first = available[0];
  const second = available.find((p) => p.slug !== first?.slug);
  if (!first || !second) {
    throw new Error('Expected at least two distinct purchasable products in catalog');
  }
  return [first, second];
}

export async function discoverAvailableFilters(
  page: Page,
): Promise<DiscoveredFilters> {
  const collectSuffixes = async (prefix: string): Promise<string[]> => {
    const loc = page.locator(`[data-testid^="${prefix}"]`);
    const count = await loc.count();
    const values: string[] = [];
    for (let i = 0; i < count; i += 1) {
      const attr = await loc.nth(i).getAttribute('data-testid');
      if (attr && attr.startsWith(prefix)) {
        const suffix = attr.slice(prefix.length);
        if (suffix && !values.includes(suffix)) {
          values.push(suffix);
        }
      }
    }
    return values;
  };

  return {
    categories: await collectSuffixes('filter-category-'),
    colors: await collectSuffixes('filter-color-'),
    sizes: await collectSuffixes('filter-size-'),
  };
}

export async function discoverPdpVariants(page: Page): Promise<PdpVariants> {
  const collectSuffixes = async (prefix: string): Promise<string[]> => {
    const loc = page.locator(`[data-testid^="${prefix}"]`);
    const count = await loc.count();
    const values: string[] = [];
    for (let i = 0; i < count; i += 1) {
      const attr = await loc.nth(i).getAttribute('data-testid');
      if (attr && attr.startsWith(prefix)) {
        const suffix = attr.slice(prefix.length);
        if (suffix && !values.includes(suffix)) {
          values.push(suffix);
        }
      }
    }
    return values;
  };

  const thumbnails = page
    .locator('[data-testid^="pdp-thumbnail-"], [data-testid="pdp-gallery-thumbs"] button');
  const thumbnailCount = await thumbnails.count();

  return {
    colors: await collectSuffixes('pdp-color-'),
    sizes: await collectSuffixes('pdp-size-'),
    thumbnailCount,
  };
}

export async function getWishlistCount(page: Page): Promise<number> {
  const badge = page.getByTestId('wishlist-count').first();
  if ((await badge.count()) === 0) {
    return 0;
  }
  if (!(await badge.isVisible())) {
    return 0;
  }
  const text = (await badge.innerText()).trim();
  const digits = text.replace(/[^\d]/g, '');
  return digits ? Number.parseInt(digits, 10) : 0;
}

export async function getCartCount(page: Page): Promise<number> {
  const badge = page.getByTestId('cart-count').first();
  if ((await badge.count()) === 0) {
    return 0;
  }
  if (!(await badge.isVisible())) {
    return 0;
  }
  const text = (await badge.innerText()).trim();
  const digits = text.replace(/[^\d]/g, '');
  return digits ? Number.parseInt(digits, 10) : 0;
}

export async function clearMaisonStorage(page: Page): Promise<void> {
  await page.evaluate((keys) => {
    window.localStorage.removeItem(keys.cart);
    window.localStorage.removeItem(keys.wishlist);
    window.localStorage.removeItem(keys.lastOrder);
  }, STORAGE_KEYS);
}

export async function corruptLocalStorage(
  page: Page,
  entries: Partial<Record<'cart' | 'wishlist' | 'lastOrder', string>>,
): Promise<void> {
  await page.evaluate(
    ({ keys, payload }) => {
      if (payload.cart !== undefined) {
        window.localStorage.setItem(keys.cart, payload.cart);
      }
      if (payload.wishlist !== undefined) {
        window.localStorage.setItem(keys.wishlist, payload.wishlist);
      }
      if (payload.lastOrder !== undefined) {
        window.localStorage.setItem(keys.lastOrder, payload.lastOrder);
      }
    },
    { keys: STORAGE_KEYS, payload: entries },
  );
}

export async function readLocalStorageJson<T>(
  page: Page,
  key: string,
): Promise<T | null> {
  return page.evaluate((storageKey) => {
    const raw = window.localStorage.getItem(storageKey);
    if (raw === null) {
      return null;
    }
    return JSON.parse(raw) as T;
  }, key);
}

export async function assertNoHorizontalOverflow(
  page: Page,
  widths: readonly number[] = VIEWPORTS,
): Promise<void> {
  for (const width of widths) {
    const height = width < 768 ? 844 : 900;
    await page.setViewportSize({ width, height });
    await page.evaluate(
      () =>
        new Promise<void>((resolve) => {
          requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
        }),
    );
    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(
      metrics.scrollWidth,
      `Horizontal overflow detected at ${width}px: scrollWidth=${metrics.scrollWidth}, innerWidth=${metrics.innerWidth}`,
    ).toBeLessThanOrEqual(metrics.innerWidth);
  }
}

export async function assertAllVisibleImagesLoaded(page: Page): Promise<void> {
  const broken = await page.evaluate(() => {
    const images = Array.from(document.querySelectorAll('img'));
    const issues: string[] = [];
    for (const img of images) {
      const rect = img.getBoundingClientRect();
      const style = window.getComputedStyle(img);
      const isVisible =
        rect.width > 0 &&
        rect.height > 0 &&
        style.display !== 'none' &&
        style.visibility !== 'hidden' &&
        style.opacity !== '0';
      if (isVisible && (!img.complete || img.naturalWidth === 0)) {
        issues.push(`${img.getAttribute('src') ?? 'unknown'} (alt="${img.alt}")`);
      }
    }
    return issues;
  });

  expect(
    broken,
    `Visible images failed to load: ${broken.join(', ')}`,
  ).toEqual([]);
}

export async function fillCheckoutForm(
  page: Page,
  overrides?: Partial<CheckoutInput>,
): Promise<CheckoutInput> {
  const values: CheckoutInput = {
    fullName: 'Aarav Mehta',
    email: 'aarav.mehta@example.com',
    phone: '9876543210',
    addressLine1: '42 Kala Ghoda Lane',
    addressLine2: 'Suite 4B',
    city: 'Mumbai',
    state: 'Maharashtra',
    postalCode: '400001',
    country: 'India',
    deliveryOption: 'standard',
    notes: '',
    ...overrides,
  };

  const form = page.getByTestId('checkout-form');
  await expect(form).toBeVisible();

  const fillField = async (
    nameAttr: string,
    labelPattern: RegExp,
    value: string,
  ): Promise<void> => {
    const input = form
      .locator(`[name="${nameAttr}"], [data-testid="checkout-${nameAttr}"]`)
      .or(form.getByLabel(labelPattern))
      .first();
    await input.fill(value);
  };

  await fillField('fullName', /full\s*name/i, values.fullName);
  await fillField('email', /email/i, values.email);
  await fillField('phone', /phone|mobile/i, values.phone);
  await fillField('addressLine1', /address\s*line\s*1|street\s*address/i, values.addressLine1);

  const line2Locator = form
    .locator('[name="addressLine2"], [data-testid="checkout-addressLine2"]')
    .or(form.getByLabel(/address\s*line\s*2|apartment|suite/i))
    .first();
  if ((await line2Locator.count()) > 0 && values.addressLine2 !== undefined) {
    await line2Locator.fill(values.addressLine2);
  }

  await fillField('city', /^city/i, values.city);
  await fillField('state', /state|region/i, values.state);
  await fillField('postalCode', /pin|postal|zip/i, values.postalCode);
  await fillField('country', /country/i, values.country);

  if (values.notes !== undefined) {
    const notesLocator = form
      .locator('[name="notes"], [data-testid="checkout-notes"]')
      .or(form.getByLabel(/notes|instructions/i))
      .first();
    if ((await notesLocator.count()) > 0) {
      await notesLocator.fill(values.notes);
    }
  }

  if (values.deliveryOption) {
    await selectDeliveryOption(page, values.deliveryOption);
  }

  return values;
}

export async function selectDeliveryOption(
  page: Page,
  option: ShippingDeliveryOption,
): Promise<void> {
  const form = page.getByTestId('checkout-form');
  const byAttr = form.locator(
    `[name="deliveryOption"][value="${option}"], [data-testid="delivery-${option}"]`,
  );
  if ((await byAttr.count()) > 0) {
    await byAttr.first().click();
    return;
  }

  const labelMap: Record<ShippingDeliveryOption, RegExp> = {
    standard: /standard/i,
    express: /express/i,
    atelier_pickup: /atelier\s*pickup/i,
  };
  await form.getByLabel(labelMap[option]).first().click();
}

export async function submitNewsletter(
  page: Page,
  email: string,
  scope: 'footer' | 'home' = 'footer',
): Promise<Locator> {
  const root =
    scope === 'footer' ? page.getByTestId('footer') : page.locator('main');
  const form = root.getByTestId('newsletter-form').first();
  await form.scrollIntoViewIfNeeded();
  await form.getByTestId('newsletter-email').fill(email);
  await form.getByTestId('newsletter-submit').click();
  return form.getByTestId('newsletter-feedback');
}

export async function expectDialogContract(
  page: Page,
  dialogTestId: string,
): Promise<Locator> {
  const dialog = page.getByTestId(dialogTestId);
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAttribute('role', 'dialog');
  await expect(dialog).toHaveAttribute('aria-modal', 'true');

  const ariaLabel = await dialog.getAttribute('aria-label');
  const ariaLabelledBy = await dialog.getAttribute('aria-labelledby');
  expect(
    Boolean(ariaLabel?.trim() || ariaLabelledBy?.trim()),
    `Dialog ${dialogTestId} must expose aria-label or aria-labelledby`,
  ).toBe(true);

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  return dialog;
}

export async function openShopAndPickPurchasable(
  page: Page,
  opts?: { minPrice?: number; maxPrice?: number },
): Promise<{ all: DiscoveredProduct[]; chosen: DiscoveredProduct }> {
  await page.goto('/shop');
  const all = await discoverCatalogProducts(page);
  const chosen = pickPurchasableProduct(all, opts);
  return { all, chosen };
}

export async function addCardToCart(
  page: Page,
  cardIndex: number,
): Promise<void> {
  const card = page.getByTestId('product-card').nth(cardIndex);
  await card.getByTestId('product-card-add-btn').click();
  await expect(page.getByTestId('cart-drawer')).toBeVisible();
}

export async function closeCartDrawerIfOpen(page: Page): Promise<void> {
  const drawer = page.getByTestId('cart-drawer');
  if ((await drawer.count()) > 0 && (await drawer.isVisible())) {
    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();
  }
}
