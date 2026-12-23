import type { Metadata } from "next";
import { cookies } from "next/headers";
import { getTranslations } from "next-intl/server";
import { CartView } from "@/features/cart/components/CartView";
import { getTenant } from "@/shared/lib/tenant";
import { CART_LINES_COOKIE, parseCartLines } from "@/shared/lib/cart-cookie";

export async function generateMetadata(): Promise<Metadata> {
  const [tenant, t] = await Promise.all([getTenant(), getTranslations("header")]);
  // Each shopper's own cart: nothing for search engines or AI to index.
  return { title: `${t("cart")} | ${tenant?.name ?? "Store"}`, robots: { index: false, follow: true } };
}

// Server shell: reads how many lines the shopper's cart has (the cart itself is in
// localStorage) so the first paint matches the cart. /cart is never edge-cached,
// so reading a cookie here is safe (docs/deploy/cloudflare-page-cache.md).
export default async function CartPage() {
  const cookieStore = await cookies();
  const expectedLines = parseCartLines(cookieStore.get(CART_LINES_COOKIE)?.value);
  return <CartView expectedLines={expectedLines} />;
}
