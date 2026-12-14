import type { MetadataRoute } from "next";
import { getTenant } from "@/shared/lib/tenant";
import { resolveTheme } from "@/features/stores/presets";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const tenant = await getTenant();

  const name = tenant?.name ?? "Shop";
  const shortName = name.split(/\s+/)[0].slice(0, 12);
  const theme = tenant ? resolveTheme(tenant.theme) : null;
  const themeColor = theme?.primaryColor ?? "#3B82F6";
  const bgColor = theme?.backgroundColor ?? "#FFFFFF";

  // Favicon first: it is always square, while a header logo may be a wide
  // icon + name lockup that would be squashed as an app icon.
  const largeIcon = tenant?.favicon || tenant?.logo || "/icons/icon-512.png";
  const smallIcon = tenant?.favicon || tenant?.logo || "/icons/icon-192.png";

  return {
    id: "/",
    name,
    short_name: shortName,
    description: `Shop at ${name}`,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: bgColor,
    theme_color: themeColor,
    orientation: "portrait-primary",
    categories: ["shopping"],
    icons: [
      {
        src: smallIcon,
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: smallIcon,
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: largeIcon,
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: largeIcon,
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
