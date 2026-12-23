import type { MetadataRoute } from "next";
import { getTenant } from "@/shared/lib/tenant";

/**
 * AI assistants' crawlers, named so our "please read us" is explicit rather than
 * left to the wildcard rule. Search bots (OAI-SearchBot, Claude-SearchBot,
 * PerplexityBot, Bingbot, meta-webindexer, Amzn-SearchBot) decide whether we get
 * cited; the rest feed training or fetch a page when a user asks about it.
 * A bot that finds its own group ignores the "*" group, so the private paths are
 * repeated here.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "DuckAssistBot",
  "meta-webindexer",
  "meta-externalagent",
  "Amzn-SearchBot",
  "Amazonbot",
  "CCBot",
];

// Bangla copies of the private pages live under /bn (ADR 0004).
const PRIVATE_PATHS = ["/api/", "/admin/", "/checkout/", "/account/", "/bn/checkout/", "/bn/account/"];

export default async function robots(): Promise<MetadataRoute.Robots> {
  const tenant = await getTenant();
  const domain = tenant?.domains[0] || "localhost:3000";
  const baseUrl = `https://${domain}`;

  return {
    rules: [
      { userAgent: AI_CRAWLERS, allow: ["/", "/api/media/", "/llms.txt"], disallow: PRIVATE_PATHS },
      { userAgent: "*", allow: ["/", "/api/media/"], disallow: PRIVATE_PATHS },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
