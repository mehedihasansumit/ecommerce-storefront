import { describe, expect, it } from "vitest";
import { updateStoreSchema } from "./schemas";

const seo = (extra: Record<string, string>) => ({
  seo: { title: { en: "" }, description: { en: "" }, ...extra },
});

describe("store SEO verification codes", () => {
  it("keeps only the code when the whole meta tag is pasted", () => {
    const parsed = updateStoreSchema.parse(
      seo({
        googleVerification: '<meta name="google-site-verification" content="abc_DEF-123" />',
        bingVerification: "1A2B3C",
      }),
    );
    expect(parsed.seo?.googleVerification).toBe("abc_DEF-123");
    expect(parsed.seo?.bingVerification).toBe("1A2B3C");
  });

  it("rejects text that is not a code", () => {
    expect(updateStoreSchema.safeParse(seo({ googleVerification: "<script>x</script>" })).success).toBe(false);
  });
});
