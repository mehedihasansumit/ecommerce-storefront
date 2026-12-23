/**
 * IndexNow (indexnow.org): tells Bing (and Yandex, Naver, Seznam, Yep) the moment
 * a page changes, instead of waiting for the next crawl. Bing's index feeds Copilot
 * and ChatGPT search, so new prices and stock reach AI answers sooner. Google does
 * not take part.
 *
 * Off unless INDEXNOW_KEY is set. Each store domain serves the key at
 * /indexnow-key.txt (src/app/indexnow-key.txt/route.ts), which proves the ping
 * comes from the site's owner.
 */

const ENDPOINT = "https://api.indexnow.org/indexnow";
export const INDEXNOW_KEY_PATH = "/indexnow-key.txt";
/** The protocol's limit per request. */
const MAX_URLS = 10_000;

/** The configured key, or null when IndexNow is off or the key is malformed. */
export function indexNowKey(): string | null {
  const key = process.env.INDEXNOW_KEY?.trim();
  return key && /^[a-zA-Z0-9-]{8,128}$/.test(key) ? key : null;
}

/** Dev and test hosts (shirts.localhost, punjabi.local, bare names) are never pinged. */
function isPublicHost(host: string): boolean {
  return host.includes(".") && !/(^|\.)(localhost|local|test|internal)$/.test(host);
}

/** The request body for one host, or null when there is nothing to send. */
export function buildIndexNowBody(host: string, paths: string[], key: string) {
  const urlList = [...new Set(paths)].slice(0, MAX_URLS).map((p) => `https://${host}${p}`);
  if (!urlList.length || !isPublicHost(host)) return null;
  return { host, key, keyLocation: `https://${host}${INDEXNOW_KEY_PATH}`, urlList };
}

/**
 * Announce changed (or removed) pages of one store domain. Never throws: a failed
 * ping only means search engines learn of the change at their next crawl.
 */
export async function submitToIndexNow(host: string, paths: string[]): Promise<void> {
  const key = indexNowKey();
  if (!key) return;
  const body = buildIndexNowBody(host, paths, key);
  if (!body) return;
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.warn(`[indexnow] ${host}: HTTP ${res.status}`);
  } catch (err) {
    console.warn(`[indexnow] ${host}: ${(err as Error).message}`);
  }
}
