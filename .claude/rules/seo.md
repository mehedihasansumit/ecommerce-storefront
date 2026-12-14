---
paths:
  - "src/app/**/page.tsx"
  - "src/app/**/layout.tsx"
  - "src/app/sitemap.ts"
  - "src/app/robots.ts"
  - "src/shared/lib/seo.ts"
  - "src/shared/components/seo/**"
---

# SEO Best Practices

### Every storefront page MUST implement:
1. **`generateMetadata()`** - Dynamic title, description, og:image from store/product data
2. **Canonical URL** - `<link rel="canonical">` using the store's actual domain
3. **Open Graph tags** - og:title, og:description, og:image, og:url

### Product pages additionally need:
4. **JSON-LD Product structured data** - name, price, availability, rating, reviews
5. **JSON-LD BreadcrumbList** - Home > Category > Product

### Store-level SEO:
6. **Dynamic `sitemap.ts`** - generates sitemap.xml per store based on domain
7. **Dynamic `robots.ts`** - generates robots.txt per store
8. **JSON-LD Organization** - store name, logo, contact from Store document

### SEO helper pattern:
```typescript
// In page files, use the seo helper factory:
import { createStoreMetadata } from '@/shared/lib/seo';

export async function generateMetadata({ params }): Promise<Metadata> {
  const tenant = await getTenant();
  const product = await ProductService.findBySlug(tenant._id, params.slug);
  return createStoreMetadata(tenant, {
    title: product.name,
    description: product.shortDescription,
    image: product.thumbnail,
    path: `/products/${product.slug}`,
  });
}
```
