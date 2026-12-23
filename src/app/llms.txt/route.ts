import { getTranslations } from "next-intl/server";
import { getTenant } from "@/shared/lib/tenant";
import { getStoreCategories } from "@/features/categories/storefront";
import { getFeaturedProducts } from "@/features/products/storefront";
import { ProductService } from "@/features/products/service";
import { buildStoreFaqs } from "@/features/stores/faq";
import { formatPrice } from "@/shared/components/ui/Price";
import { storeBaseUrl, storeOffersBangla } from "@/shared/lib/seo";
import { t as tl } from "@/shared/lib/i18n";
import type { IProduct } from "@/features/products/types";

const LOCALE = "en";
const PRODUCT_LIMIT = 30;

/** One line of Markdown: newlines in admin text would break the list. */
const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

/**
 * /llms.txt (llmstxt.org): a short Markdown brief AI assistants can read to learn
 * what the store is, its ordering terms and where its main pages are. Built per
 * store from the Host, like robots.txt and sitemap.xml.
 */
export async function GET() {
  const tenant = await getTenant();
  if (!tenant) return new Response("Not found", { status: 404 });

  const baseUrl = storeBaseUrl(tenant);
  const [categories, featured, latest, tr] = await Promise.all([
    getStoreCategories(tenant._id),
    getFeaturedProducts(tenant._id),
    ProductService.getByStore(tenant._id, { page: 1, limit: PRODUCT_LIMIT }),
    getTranslations({ locale: LOCALE, namespace: "faq" }),
  ]);

  const topCategories = categories.filter((c) => c.isActive && !c.parentId);
  const faqs = buildStoreFaqs(
    tenant,
    tr,
    LOCALE,
    topCategories.map((c) => tl(c.name, LOCALE)),
  );

  // Featured first, then the newest, without repeats.
  const seen = new Set<string>();
  const products: IProduct[] = [];
  for (const p of [...featured, ...latest.data]) {
    if (seen.has(p._id) || products.length >= PRODUCT_LIMIT) continue;
    seen.add(p._id);
    products.push(p);
  }

  const summary =
    oneLine(tl(tenant.seo?.description, LOCALE)) || `${tenant.name} is an online shop in Bangladesh.`;
  const lines: string[] = [`# ${tenant.name}`, "", `> ${summary}`, ""];

  const aka = (tenant.seo?.alternateNames ?? []).map((n) => n.trim()).filter(Boolean);
  if (aka.length) lines.push(`Also known as: ${aka.join(", ")}.`, "");
  if (storeOffersBangla(tenant)) lines.push(`The site is also in Bangla at ${baseUrl}/bn.`, "");

  if (faqs.length) {
    lines.push("## Ordering, delivery and returns", "");
    for (const f of faqs) lines.push(`- **${f.question}** ${f.answer}`);
    lines.push("");
  }

  lines.push(
    "## Main pages",
    "",
    `- [All products](${baseUrl}/products)`,
    `- [Frequently asked questions](${baseUrl}/faq)`,
    `- [Track an order](${baseUrl}/orders/track)`,
    "",
  );

  if (topCategories.length) {
    lines.push("## Categories", "");
    for (const c of topCategories) {
      const desc = oneLine(tl(c.description, LOCALE));
      lines.push(`- [${oneLine(tl(c.name, LOCALE))}](${baseUrl}/categories/${c.slug})${desc ? `: ${desc}` : ""}`);
    }
    lines.push("");
  }

  if (products.length) {
    lines.push("## Products", "");
    for (const p of products) {
      const desc = oneLine(tl(p.shortDescription, LOCALE));
      const price = formatPrice(p.price, tenant.payment?.currency || "BDT", LOCALE);
      lines.push(`- [${oneLine(tl(p.name, LOCALE))}](${baseUrl}/products/${p.slug}): ${price}${desc ? `. ${desc}` : ""}`);
    }
    lines.push("");
  }

  lines.push("## Optional", "", `- [Sitemap](${baseUrl}/sitemap.xml): every product and category page`);

  return new Response(lines.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
