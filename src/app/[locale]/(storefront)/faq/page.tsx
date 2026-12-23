import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { getTenant } from "@/shared/lib/tenant";
import { getStoreCategories } from "@/features/categories/storefront";
import { buildFaqJsonLd, buildStoreFaqs } from "@/features/stores/faq";
import { createStoreMetadata, jsonLdHtml } from "@/shared/lib/seo";
import { t as tl } from "@/shared/lib/i18n";

/** Top-level category names, the "what do you sell" answer. */
async function categoryNames(storeId: string, locale: string): Promise<string[]> {
  const categories = await getStoreCategories(storeId);
  return categories
    .filter((c) => c.isActive && !c.parentId)
    .map((c) => tl(c.name, locale));
}

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await getTenant();
  if (!tenant) return { title: "FAQ" };
  const locale = await getLocale();
  const tr = await getTranslations("faq");
  return createStoreMetadata(
    tenant,
    { title: tr("title"), description: tr("metaDescription", { store: tenant.name }), path: "/faq" },
    locale,
  );
}

export default async function FaqPage() {
  const tenant = await getTenant();
  if (!tenant) notFound();
  const locale = await getLocale();
  const tr = await getTranslations("faq");

  const faqs = buildStoreFaqs(tenant, tr, locale, await categoryNames(tenant._id, locale));
  const jsonLd = buildFaqJsonLd(faqs);
  const hasContact = Boolean(tenant.contact?.phone || tenant.contact?.email);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />

      <header className="mb-6 md:mb-10">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight mb-1">{tr("title")}</h1>
        <p className="text-text-secondary">{tr("intro", { store: tenant.name })}</p>
      </header>

      {/* Answers stay open (no accordion): shoppers scan, crawlers read every pair. */}
      <dl className="divide-y divide-border-subtle border-y border-border-subtle">
        {faqs.map((f) => (
          <div key={f.question} className="py-5">
            <dt className="font-semibold">{f.question}</dt>
            <dd className="mt-1.5 text-text-secondary leading-relaxed">{f.answer}</dd>
          </div>
        ))}
      </dl>

      {hasContact && (
        <p className="mt-8 text-text-secondary">
          {tr("stillNeedHelp")}{" "}
          <a
            href={tenant.contact.phone ? `tel:${tenant.contact.phone}` : `mailto:${tenant.contact.email}`}
            className="font-medium text-primary underline underline-offset-4"
          >
            {tr("contactCta")}
          </a>
        </p>
      )}
    </div>
  );
}
