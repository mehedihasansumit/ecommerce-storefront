# Product feeds, merchant programs and agent-commerce protocols for AI shopping answers (as of Dec 2026) — focus: small Bangladesh store (BDT, cash on delivery, Next.js)

Research date: 2026-12-23. About 16 tool calls. Official pages were preferred; trade press is labelled where used.

## 1. ChatGPT shopping: how products are picked, the merchant feed spec, Instant Checkout, ACP

### Takeaway
ChatGPT picks products from structured metadata supplied by third-party providers or by merchants directly, plus its own web search. A direct feed is optional, not required. The official OpenAI feed is applied for through Business Hub, and the docs say the standard upload "currently targets the US" (the shared format covers US/CA/MX). Instant Checkout launched US-only in Sept 2025 and was then reportedly moved into "Apps" in March 2026. For a BDT, cash-on-delivery store in Bangladesh, the direct feed and checkout are not realistically open today. Organic visibility through web search (letting OAI-SearchBot crawl, plus Product structured data) is the usable path.

### Cited Findings
- ChatGPT shows products "when it perceives the product(s) to be relevant to your intent". It uses "structured metadata from first-party and third-party providers" (price, description), its own model responses, and OpenAI safety and product policies — [OpenAI Help: Improved shopping results](https://help.openai.com/en/articles/11128490-improved-shopping-results-from-chatgpt-search)
- Merchants are "ranked based on factors like availability, price, quality" and on whether the merchant is the maker or primary seller — [OpenAI Help](https://help.openai.com/en/articles/11128490-improved-shopping-results-from-chatgpt-search)
- Shopify merchants' data "is already integrated into ChatGPT through Shopify Catalog". Other merchants can read the Product Feed docs and apply for direct-feed access — [OpenAI Help](https://help.openai.com/en/articles/11128490-improved-shopping-results-from-chatgpt-search)
- Feed spec, from the developer docs:
  - Formats: JSONL, CSV or TSV.
  - Delivery: manual upload, a hosted HTTPS URL, or SFTP, sending full snapshots.
  - Required fields: `item_id, title, description, url, brand, seller_name, image_url, availability, price, target_countries`.
  - Price is written as `"amount CURRENCY"` with an ISO 4217 code, in "the currency agreed for your feed".
  - Flags: `is_eligible_search` (on by default), `is_eligible_checkout` (off by default, and needs a separately enabled checkout integration), `is_ads_eligible` (off by default). The legacy aliases `enable_search` and `enable_checkout` are still accepted.
  - Onboarding goes through Business Hub (chatgpt.com/business-hub/): claim the business, verify identity, upload products, choose countries and currencies.
  - Source: [OpenAI Commerce docs (llms-full.txt)](https://developers.openai.com/commerce/llms-full.txt)
- Region limits in the same spec: "The standard OpenAI-format upload currently targets the US". `target_countries` currently represents US, CA and MX. Additional markets require OpenAI to confirm the allowed countries and currencies — [OpenAI Commerce docs](https://developers.openai.com/commerce/llms-full.txt)
- Instant Checkout launched on 29 Sep 2025. It was US-only, started with US Etsy sellers, and had Shopify merchants "coming soon". Stripe powered it and co-developed the open Agentic Commerce Protocol (ACP) — [OpenAI: Buy it in ChatGPT](https://openai.com/index/buy-it-in-chatgpt/); [Stripe newsroom](https://stripe.com/newsroom/news/stripe-openai-instant-checkout); [TechCrunch 2025-09-29](https://techcrunch.com/2025/09/29/openai-takes-on-google-amazon-with-new-agentic-shopping-system)
- 6 Mar 2026: OpenAI spokesperson: "Instant Checkout is moving to Apps, where purchases can happen more seamlessly… We're prioritizing making ChatGPT search and product discovery great, with ACP serving as the infrastructure" — [Digital Commerce 360, 2026-03-06](https://www.digitalcommerce360.com/?p=1356969)
- March 2026: the Shopify integration was reworked. Products come from Shopify's Global Catalog, and checkout finishes on the merchant's own store in an in-app browser — [Digital Commerce 360, 2026-03-17](https://www.digitalcommerce360.com/2026/03/17/shopify-integration-with-chatgpt-changes/)
- Checkout.com (20 Apr 2026) describes OpenAI moving away from Instant Checkout toward merchant-controlled checkout — [Checkout.com blog](https://checkout.com/blog/openai-agentic-commerce-shift)
- The current docs describe merchants accepting ChatGPT Wallet payments on their own website with "no Wallet-specific integration required". The merchant still handles orders, fulfilment, support and fraud. Payment is by card network token — [OpenAI Commerce: Key concepts](https://developers.openai.com/commerce/guides/key-concepts)
- Sites that block OAI-SearchBot "will not be shown in ChatGPT search answers" (they may still appear as navigational links). robots.txt changes take about 24 hours to apply. Blocking GPTBot (the training crawler) is separate and does not affect search — [OpenAI bots docs](https://developers.openai.com/api/docs/bots); [OpenAI Publishers FAQ](https://help.openai.com/en/articles/12627856-publishers-and-developers-faq)

### Inferences
- A direct feed is not required to appear in ChatGPT shopping answers. Products can come from third-party metadata and web search. For a Bangladesh store, the useful levers are:
  - allow OAI-SearchBot in robots.txt;
  - serve rich Product JSON-LD with price in BDT and availability;
  - make sure the site is indexed by Bing (see section 5).
- ChatGPT checkout (Instant Checkout, ACP, Wallet) assumes card or tokenised payments. It does not fit a cash-on-delivery model. ACP is an open spec, so integration is technically possible, but OpenAI controls which merchants and countries it enables.
- The `seller_name`, `availability` and `price` fields map closely onto schema.org Product/Offer. Building a JSONL/CSV feed endpoint now would be cheap insurance if OpenAI opens more markets.

### Gaps
- No primary OpenAI 2026 page confirms whether "Instant Checkout" still exists by name. The current docs talk about "checkout integration", "Apps/plugins" and "Wallet".
- No official statement on Bangladesh or BDT. The spec only says that markets outside US/CA/MX need OpenAI confirmation.
- I did not verify whether chatgpt.com/merchants still exists or redirects to Business Hub.

## 2. Google: Merchant Center (free listings), AI Mode/Gemini, Bangladesh, website crawl, UCP/AP2

### Takeaway
Google's official "Supported languages and currencies" table does not list Bangladesh or BDT. India (INR) is the only South Asian country on it. So a Bangladesh-targeted store cannot currently run free listings or Shopping ads aimed at Bangladeshi shoppers. Merchant Center can build a catalogue from on-page structured data ("website crawl"/"Website" source) instead of a feed file, but that only helps in supported target countries. UCP (agentic checkout in AI Mode and Gemini) launched in Jan 2026 for select US merchants (eligibility mentions US, Canada, Australia). For Bangladesh, ordinary organic Search with Product structured data stays the main path into AI Overviews and AI Mode.

### Cited Findings
- Of the South Asian countries checked, only "India † | Indian Rupee (INR)" is listed. Bangladesh, Pakistan, Sri Lanka and Nepal are absent, and BDT is not a listed currency. The table notes that "other currencies may be supported using currency conversion" — [Google Merchant Center Help: Supported languages and currencies (160637)](https://support.google.com/merchants/answer/160637?hl=en)
- Beta countries can be added as target countries for Shopping ads and free listings, and "participation in beta countries may initially only be available to certain retailers". The fetched page was truncated, and no Bangladesh entry was visible — [Google MC Help: beta countries (7101265)](https://support.google.com/merchants/answer/7101265?hl=en)
- Free listings require that you sell to a supported country/region. If you don't, "you aren't eligible to opt in" — [Shopify: free Google listings](https://www.shopify.com/in/blog/free-google-listings) (secondary)
- Automated feeds / website crawl:
  - Google scans the site for product pages and reads their structured data (title, price, availability).
  - It requires valid markup on the required attributes, no existing feed, and an account that isn't suspended.
  - A newer "Website" data source adds only products not already in other sources.
  - Sources: [Google MC Help: Use automated feeds (7538732)](https://support.google.com/merchants/answer/7538732); [Add products automatically from your online store (12158480)](https://support.google.com/merchants/answer/12158480); [Search Engine Land](https://searchengineland.com/google-product-listings-website-crawl-443243)
- Structured data also powers "automatic item updates" (price, availability, condition) — [Google MC Help: About structured data markup (6069143)](https://support.google.com/merchants/answer/6069143)
- Google Search Central says web crawling "is not guaranteed to find all products". A Merchant Center feed is the more complete route — [Google Search Central: Share your product data with Google](https://developers.google.com/search/docs/advanced/ecommerce/share-your-product-data-with-google)
- UCP is an open standard announced at NRF in January 2026. It covers agent ↔ merchant-backend exchange over API, MCP or A2A, and powers checkout in AI Mode and the Gemini app. Availability is "select US merchants", with a waitlist. The retailer stays merchant of record. UCP is expanding to lodging and food — [Google MC Help: About UCP (16837055)](https://support.google.com/merchants/answer/16837055); [Google Developers: UCP](https://developers.google.com/merchant/ucp); [TechCrunch 2026-01-11](https://www.techcrunch.com/2026/01/11/google-announces-a-new-protocol-to-facilitate-commerce-using-ai-agents/); [Google blog: UCP updates](https://blog.google/products-and-platforms/products/shopping/ucp-updates/)
- UCP onboarding happens inside Merchant Center — [Google MC Help: How to onboard to UCP (16992327)](https://support.google.com/merchants/answer/16992327?hl=en)

### Inferences
- Merchant Center is not available for Bangladesh as a target country, and UCP requires Merchant Center, so a BDT, Bangladesh-only store has no Google feed or agentic-checkout path today.
- Visibility in AI Overviews and AI Mode for Bangladeshi users therefore depends on standard Google Search indexing plus Product/Offer, BreadcrumbList and Organization structured data. The project already does this per `.claude/rules/seo.md`. Correct markup also keeps the store ready for Merchant Center's website crawl if Bangladesh is ever added.
- If the store ships internationally and can price in a supported currency, it could in principle target a supported country, but that does not suit a cash-on-delivery model.

### Gaps
- I did not get the full beta-country list. The fetched page was truncated, so Bangladesh beta status is unconfirmed. Check the target-country dropdown in a Merchant Center account.
- AP2 (Agent Payments Protocol) was not researched in this pass, so I have no fetched source on its status.
- No official Google statement on whether AI Mode/Gemini shopping cards require Merchant Center, or whether they can draw on organic structured data alone.

## 3. Perplexity: Merchant Program, Buy with Pro, PayPal

### Takeaway
Perplexity's Merchant Program is free and works like Google Merchant Center. Secondary sources say it is generally for US sellers that ship within the US. Checkout ("Buy with Pro", later PayPal/Venmo "Instant Buy") is US-only. Submitting products is a distribution step and does not guarantee recommendations. A Bangladesh store is very unlikely to qualify, but Perplexity still cites ordinary web pages.

### Cited Findings
- Perplexity launched AI shopping ("Buy with Pro" and the Merchant Program) in Nov 2024 for US users — [Perplexity blog: Shop like a pro](https://perplexity.ai/hub/blog/shop-like-a-pro); [MediaPost](https://www.mediapost.com/publications/article/401224/perplexity-takes-on-google-intros-shopping-for-u.html)
- The Merchant Program is free. Merchants share catalogue data (prices, specs, reviews), generally need to sell and ship in the US, and apply through a form. Shopify, BigCommerce and PayPal-integrated merchants have their own routes — [WebFX](https://www.webfx.com/blog/ai/perplexity-merchant-program/) (secondary)
- Nov 2025: PayPal and Perplexity launched "Instant Buy" / agentic shopping for US users. The retailer stays merchant of record — [PayPal newsroom](https://newsroom.paypal-corp.com/2025-11-PayPal-and-Perplexity-Launch-Instant-Buy); [PayPal newsroom](https://newsroom.paypal-corp.com/2025-11-PayPal-Launches-Agentic-Shopping-with-Perplexity)
- "Submission is a distribution step—not proof that a product will be recommended" — [Alhena guide](https://alhena.ai/blog/perplexity-shopping-merchants-setup-guide/). Perplexity has not published a ranking algorithm — [Shopify blog](https://www.shopify.com/blog/perplexity-shopping)

### Inferences
- Not joinable for a Bangladesh store in practice. Joining isn't needed for Perplexity to cite product pages in normal answers. Allow PerplexityBot and keep pages crawlable.

### Gaps
- I did not fetch an official Perplexity merchant-program page with current (2026) eligibility, feed format or country rules.

## 4. Microsoft Copilot shopping / Microsoft (Bing) Merchant Center

### Takeaway
Products reach Copilot shopping through a Bing Shopping feed in Microsoft Merchant Center. Copilot shopping is "only available in certain markets", and Copilot Checkout is US-only, with expansion promised but not dated. Microsoft is also adopting UCP feeds.

### Cited Findings
- Microsoft: "To sell products in Copilot experiences, your catalog must be submitted via Microsoft Merchant Center using a Bing Shopping feed." It wants to expand to other markets but "cannot provide a timeline" — [Microsoft Advertising: Agentic commerce](https://about.ads.microsoft.com/en/solutions/technology/agentic-commerce)
- Copilot shopping features "are only available in certain markets" — [Microsoft Support: Shopping with Copilot](https://support.microsoft.com/en-us/Microsoft-Copilot/shopping-with-microsoft-copilot)
- Copilot Checkout runs in the US Copilot mobile app and has expanded to 500,000+ merchants — [Windows Report](https://windowsreport.com/?p=1494448); [Windows Central](https://www.windowscentral.com/microsoft/windows-11/copilots-shopping-upgrade-brings-checkout-to-the-mobile-app-with-deeper-data-from-half-a-million-merchants)
- Microsoft Merchant Center is adding UCP feed support — [The Keyword](https://www.thekeyword.co/news/microsoft-copilot-ucp-feeds) (secondary)

### Inferences
- Bangladesh is almost certainly not a supported Microsoft Merchant Center market, though I did not find a list to confirm it. Bing organic indexing (Bing Webmaster Tools, sitemap, IndexNow) is still worth doing because it also feeds ChatGPT, Copilot and other engines.

### Gaps
- I did not find an official, current list of Microsoft Merchant Center countries, so Bangladesh is unconfirmed.

## 5. Bing's role in ChatGPT search; IndexNow

### Takeaway
ChatGPT search uses third-party search providers, most notably Bing, plus OpenAI's own crawler (OAI-SearchBot). Sources disagree on how much it leans on Bing, but being indexed by Bing clearly helps. IndexNow is a free open protocol: you host a key file and ping an endpoint when URLs change, and Bing, Yandex, Naver, Seznam and Yep pick it up. No source confirms that OpenAI consumes IndexNow directly; any benefit to ChatGPT is indirect, through Bing.

### Cited Findings
- ChatGPT search combines third-party providers (Bing being the best known) with OpenAI's own crawler and index. Blog sources range from "depends heavily on Bing" to "a blend" — [Search Engine Journal](https://www.searchenginejournal.com/chatgpt-search-indexing-essential-steps-for-websites/531739/); [bloggersideas](https://www.bloggersideas.com/what-search-engine-does-chatgpt-use/) (secondary; conflicting emphasis)
- Making sure OAI-SearchBot is not blocked is OpenAI's stated requirement for appearing in ChatGPT search snippets — [OpenAI Publishers FAQ](https://help.openai.com/en/articles/12627856-publishers-and-developers-faq)
- IndexNow is supported by Bing, Yandex, Naver, Seznam and Yep (one Drupal module also lists Amazon). Submissions are shared with all participating engines — [Wikipedia: IndexNow](https://en.wikipedia.org/wiki/IndexNow); [Bing IndexNow get started](https://www.bing.com/indexnow/getstarted)
- IndexNow mechanics:
  - Key: 8–128 characters from a–z, A–Z, 0–9 and `-`.
  - Key file: host a UTF-8 file `{key}.txt` containing the key at the site root, or elsewhere on the same host if you pass `keyLocation`. A key in a subfolder only covers URLs under that folder.
  - Single URL: `GET https://<engine>/indexnow?url=<escaped-url>&key=<key>`.
  - Bulk: `POST /indexnow` with JSON `{host, key, keyLocation?, urlList:[…]}`, up to 10,000 URLs.
  - Responses: 200 OK, 202 accepted (key pending), 400 bad format, 403 key invalid, 422 URL/host mismatch, 429 too many requests.
  - Global endpoint: `https://api.indexnow.org/indexnow`.
  - Sources: [indexnow.org documentation](https://www.indexnow.org/documentation); [Yandex key rules](https://yandex.com/support/webmaster/en/indexnow/key.md); [indexnow.org FAQ](https://indexnow.org/faq)
- The IndexNow FAQ says the protocol helps keep content current in "AI-powered search results" but names no AI product — [indexnow.org FAQ](https://indexnow.org/faq)

### Inferences
- Next.js implementation, multi-tenant:
  1. Serve the key file through a route handler, e.g. `src/app/[key].txt/route.ts`, or a rewrite to a `/indexnow-key.txt`-style route. It can return a per-store key, which is fine because the key is checked per host.
  2. After a product is created, updated or deleted, the service layer sends a POST to `https://api.indexnow.org/indexnow` with `{ host: store.domain, key, keyLocation: "https://<domain>/<key>.txt", urlList: [productUrl, productUrl_bn] }`.
  3. Fire-and-forget, and batch the requests to stay clear of 429 responses.
- Google does not support IndexNow. Sitemaps (`src/app/sitemap.ts`) remain the Google mechanism.

### Gaps
- No primary OpenAI statement on whether ChatGPT uses Bing's index, or what share of results comes from it.

## 6. Claude (Anthropic) web search — which index?

### Takeaway
Claude's web search uses Brave Search. Anthropic lists Brave as a web-search subprocessor, and Simon Willison's testing found Claude's citations matched Brave's results exactly. Anthropic has no merchant or product-feed program for Claude, so the way in is to be indexed by Brave (and to allow Anthropic's crawlers).

### Cited Findings
- Anthropic added Brave Search to its subprocessor list (19 Mar 2025). The Trust Center lists "Brave Search", "All products", purpose "Web Search" — [TechCrunch 2025-03-21](https://techcrunch.com/2025/03/21/anthropic-appears-to-be-using-brave-to-power-web-searches-for-its-claude-chatbot/); [Simon Willison](https://simonwillison.net/2025/Mar/21/anthropic-use-brave/)
- Willison found Claude's ten citations matched a Brave search exactly, and found a `BraveSearchParams` parameter in the tool definition — [Simon Willison](https://simonwillison.net/2025/Mar/21/anthropic-use-brave/)
- Claude for Government's web search connector calls the Brave Search API — [bloggersideas](https://www.bloggersideas.com/what-search-engine-does-claude-use/) (secondary)

### Inferences
- Brave runs its own index. Brave is not listed as an IndexNow participant in the sources I found, so ordinary crawlability plus sitemaps is what gets a site into Brave. Make sure robots.txt does not block Brave's crawler or Anthropic's bots (ClaudeBot, Claude-SearchBot, Claude-User). I did not verify these bot names in this pass.

### Gaps
- Anthropic's product pages don't name the provider, and Anthropic has not said whether Brave is the only source or whether it re-ranks results.
- I found no official Anthropic merchant or shopping program, and no evidence that one exists.
- Anthropic crawler user-agent names were not verified in this pass.
