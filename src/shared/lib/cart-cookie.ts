// The cart itself lives in localStorage, which the server cannot read. This cookie
// carries only the number of cart lines, so the cart page's first paint can show
// the right number of skeleton rows (or the empty state) instead of jumping.
// Read only by /cart, which Cloudflare never caches (docs/deploy/cloudflare-page-cache.md).

export const CART_LINES_COOKIE = "cart_lines";

/** Skeleton rows are capped so a huge cart does not draw a very long placeholder. */
export const MAX_SKELETON_ROWS = 6;

/** Cookie value → line count, or null when unknown (no cookie yet / bad value). */
export function parseCartLines(value: string | undefined): number | null {
  if (value === undefined || !/^\d{1,4}$/.test(value)) return null;
  return Number(value);
}

/** Browser only. One year, whole site, sent on same-site requests. */
export function writeCartLinesCookie(lines: number): void {
  document.cookie = `${CART_LINES_COOKIE}=${lines}; path=/; max-age=31536000; samesite=lax`;
}
