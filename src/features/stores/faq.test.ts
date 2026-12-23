import { describe, expect, it } from "vitest";
import { createTranslator } from "next-intl";
import en from "../../../messages/en.json";
import type { IStore } from "./types";
import { buildFaqJsonLd, buildStoreFaqs } from "./faq";

const tr = createTranslator({ locale: "en", messages: en, namespace: "faq" }) as unknown as (
  key: string,
  values?: Record<string, string | number>,
) => string;

function makeStore(overrides: Partial<IStore> = {}): IStore {
  return {
    name: "Punjabi House",
    contact: { email: "hi@punjabi.example", phone: "+8801700000000", address: "" },
    refundPolicy: { enabled: true, windowDays: 7, description: "", autoApprove: false },
    deliveryConfig: { enabled: true, insideDhakaCharge: 70, outsideDhakaCharge: 130, minDeliveryDays: 1, maxDeliveryDays: 5 },
    socialOrdering: { whatsapp: { enabled: false, phoneNumber: "", messageTemplate: "" }, facebook: { enabled: false, pageUrl: "" } },
    ...overrides,
  } as IStore;
}

describe("buildStoreFaqs", () => {
  it("answers from the store's real config", () => {
    const answers = buildStoreFaqs(makeStore(), tr, "en", ["Punjabi", "Pajama"]).map((f) => f.answer);
    expect(answers).toContain("Punjabi House is an online shop in Bangladesh selling Punjabi, Pajama.");
    expect(answers).toContain("৳70 inside Dhaka and ৳130 outside Dhaka.");
    expect(answers).toContain("Usually 1 to 5 days from when you order.");
    expect(answers).toContain("Yes. You can ask for an exchange within 7 days of delivery.");
    expect(answers).toContain("Call us at +8801700000000 or email hi@punjabi.example.");
  });

  it("leaves out what the store has not set up", () => {
    const store = makeStore({
      refundPolicy: { enabled: false, windowDays: 7, description: "", autoApprove: false },
      deliveryConfig: { enabled: false, insideDhakaCharge: 0, outsideDhakaCharge: 0 },
      contact: { email: "", phone: "", address: "" },
    });
    const questions = buildStoreFaqs(store, tr, "en").map((f) => f.question);
    expect(questions).toEqual(["How do I pay?", "Do you deliver all over Bangladesh?", "How do I track my order?"]);
  });

  it("builds FAQPage structured data", () => {
    const ld = buildFaqJsonLd([{ question: "How do I pay?", answer: "Cash on delivery." }]);
    expect(ld["@type"]).toBe("FAQPage");
    expect(ld.mainEntity[0]).toEqual({
      "@type": "Question",
      name: "How do I pay?",
      acceptedAnswer: { "@type": "Answer", text: "Cash on delivery." },
    });
  });
});
