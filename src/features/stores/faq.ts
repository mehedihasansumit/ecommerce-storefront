import type { IStore } from "./types";
import { getStoreTrustFacts } from "./trust";
import { formatPrice } from "@/shared/components/ui/Price";
import { DELIVERY_CURRENCY } from "@/shared/lib/delivery";

export interface StoreFaq {
  question: string;
  answer: string;
}

/** A next-intl translator bound to the "faq" namespace. */
type Translate = (key: string, values?: Record<string, string | number>) => string;

/**
 * The store's FAQ, built from its real config (delivery, returns, contact) so it
 * never promises what the store does not do. Read by the /faq page (with FAQPage
 * JSON-LD) and by /llms.txt, which is how AI assistants get direct answers to quote.
 * A question is left out when the store has not set up what it would answer.
 */
export function buildStoreFaqs(
  store: Pick<IStore, "name" | "deliveryConfig" | "refundPolicy" | "contact" | "socialOrdering">,
  tr: Translate,
  locale: string,
  categoryNames: string[] = [],
): StoreFaq[] {
  const faqs: StoreFaq[] = [];
  const add = (key: string, values?: Record<string, string | number>) =>
    faqs.push({ question: tr(`${key}Q`, values), answer: tr(`${key}A`, values) });

  const names = categoryNames.filter(Boolean).slice(0, 8);
  if (names.length) add("whatSell", { store: store.name, categories: names.join(", ") });

  // Checkout places every order as cash on delivery (see trust.ts).
  add("payment");
  add("area");

  for (const fact of getStoreTrustFacts(store)) {
    if (fact.kind === "delivery") {
      add("deliveryCharge", {
        inside: formatPrice(fact.insideDhaka, DELIVERY_CURRENCY, locale),
        outside: formatPrice(fact.outsideDhaka, DELIVERY_CURRENCY, locale),
      });
    }
    if (fact.kind === "exchange") add("returns", { days: fact.days });
  }

  const min = Number(store.deliveryConfig?.minDeliveryDays) || 0;
  const max = Number(store.deliveryConfig?.maxDeliveryDays) || 0;
  if (min > 0 && max >= min) add("deliveryTime", { min, max });

  add("track");

  if (store.socialOrdering?.whatsapp?.enabled && store.socialOrdering.whatsapp.phoneNumber) {
    add("whatsapp", { phone: store.socialOrdering.whatsapp.phoneNumber });
  }

  const phone = store.contact?.phone?.trim();
  const email = store.contact?.email?.trim();
  if (phone && email) add("contactBoth", { phone, email });
  else if (phone) add("contactPhone", { phone });
  else if (email) add("contactEmail", { email });

  return faqs;
}

/** FAQPage structured data: lets search engines and AI read each Q&A as a pair. */
export function buildFaqJsonLd(faqs: StoreFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
