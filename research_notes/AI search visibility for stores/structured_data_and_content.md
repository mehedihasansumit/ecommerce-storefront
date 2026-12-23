# Structured data and on-page content for AI search visibility (e-commerce, as of Dec 2026)

Source-type labels: **[Official]** = Google, Microsoft or OpenAI's own docs and statements. **[Trade press]** = reporting by Search Engine Land, Search Engine Journal (SEJ), Search Engine Roundtable (SER), TechCrunch and similar. **[Vendor study]** = research by a company that sells SEO or GEO tools or services. **[Academic]** = a peer-reviewed or arXiv paper.

## Q1. Is FAQPage markup still useful for AI Overviews, Bing Copilot or ChatGPT?

### Takeaway
FAQ rich results are fully gone from Google Search as of **May 7, 2026**. This finished the phase-out that began in Aug 2023, when Google limited them to government and health sites, so the "gov/health only" description is now **outdated**. No official source says FAQPage schema helps with AI answers. Google says no special markup is needed. The best controlled study found that adding JSON-LD in general gives no citation lift. FAQPage markup is roughly **neutral**: harmless to keep, and not worth adding just for AI visibility. A *visible* Q&A section written in HTML text is a different matter. Microsoft recommends that format for Copilot, and it is the part that matters.

### Cited Findings
- **[Official, via trade press]** Google added a notice to its FAQ structured-data documentation: FAQ rich results stopped appearing in Search on May 7, 2026. There was no blog post. The Search Console FAQ report, the search-appearance filter and Rich Results Test support were removed in June 2026, and Search Console API support ended in August 2026. Sites can keep or remove the markup "without affecting search visibility", and other engines may still process it. — [Search Engine Roundtable](https://www.seroundtable.com/google-drops-faq-rich-results-41298.html); [Search Engine Land](https://searchengineland.com/google-to-no-longer-support-faq-rich-results-476957); [TechWyse](https://www.techwyse.com/news/ai-search/google-faq-rich-results-deprecated-2026)
- **[Official]** Google's "AI features" doc says: "Structured data isn't required for generative AI search". It also says you "don't need to create new machine readable files, AI text files, markup, or Markdown" to appear in Search. — [Google Search Central: AI features](https://developers.google.com/search/docs/appearance/ai-features)
- **[Official, secondhand]** At SMX Munich in March 2025, Fabrice Canel (Bing) reportedly confirmed that "schema markup helps Microsoft's LLMs understand your content". That wording is David Mihm's LinkedIn paraphrase, not a direct quote; Canel replied "Thanks" without correcting it. In the same talk he said "Gen AIs value fresh content in particular" and recommended IndexNow. — [Search Engine Roundtable, Mar 20 2025](https://www.seroundtable.com/schema-llms-copilot-bing-microsoft-39093.html); [Search Engine Land](https://searchengineland.com/microsoft-bing-copilot-use-schema-for-its-llms-453455)
- **[Official]** Microsoft's Oct 8, 2025 guidance (Krishna Madhavan, Bing) names FAQ in passing: "Schema can label your content as a product, review, FAQ, or event". It gives no FAQ-specific detail. Its stronger advice is about *visible* Q&A pairs, "direct questions with clear, short answers", which assistants "can often lift … directly into responses". — [Microsoft Advertising blog](https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers)
- **[Vendor study, the most rigorous one found]** Ahrefs (May 11, 2026) compared 1,885 pages that added JSON-LD between Aug 2025 and Mar 2026 against about 4,000 matched control pages, using a difference-in-differences design (a before/after comparison against similar pages that didn't change). Results: Google AI Overviews −4.6% (statistically significant, but the cause can't be attributed), AI Mode +2.4% (not significant), ChatGPT +2.2% (not significant). Perplexity and Copilot were not tested. Schema types were pooled together, with no FAQPage-specific result. Every page in the sample already had 100+ AI Overview citations, so the study can't show whether schema helps pages that aren't cited yet. — [Ahrefs](https://ahrefs.com/blog/schema-ai-citations/)
- **[Vendor experiment, reported by Ahrefs]** A searchVIU test found that five AI systems (including ChatGPT, Perplexity and AI Mode) ignored JSON-LD during real-time page retrieval. — [Ahrefs](https://ahrefs.com/blog/schema-ai-citations/)
- **[Vendor study, correlational]** Seer Interactive (2026) looked at first-citation slots in AI Overviews. Its finding: sites investing heavily in "author bios, FAQ schema, 5,000-word ultimate guides" were losing to sites doing none of that. — [Seer Interactive](https://www.seerinteractive.com/insights/what-it-takes-to-rank-in-googles-ai-overviews-in-2026-is-not-what-you-think)
- **[Vendor claim, weak]** A widely repeated "Relixir" figure says FAQPage pages get a 41% AI citation rate versus 15% without. It is correlational, may suffer from selection bias, and I couldn't verify the original. — [SEJ summary](https://www.searchenginejournal.com/serp-faq-removal-new-data-challenge-schemas-ai-search-value/574993/); [dev.to](https://dev.to/watsonfoglift/faq-schema-gets-you-27x-more-ai-citations-but-not-for-the-reason-you-think-5a04)
- **[Vendor study, older]** A December 2024 Search/Atlas study found no correlation between schema coverage and citation rates. — [summarised in search results citing Search Engine Land](https://searchengineland.com/schema-markup-ai-search-no-hype-472339). The page itself returned 403, so this is unverified.

### Inferences
- A storefront FAQ page should be judged on its **visible text**: clear question headings, short self-contained answers, and real store facts such as delivery times, COD, size exchange and fabric care. That is what Bing's guidance rewards, and it is what any crawler sees. FAQPage JSON-LD on that page costs nothing and is harmless. Bing or others may still read it, but nobody should expect a Google benefit.
- Claims that "FAQ schema gets 2.7x / 41% more AI citations" are hype-grade correlational evidence. They should not be the reason to build a feature.

### Gaps
- No platform-specific data (Perplexity, Copilot) on FAQPage markup after 2025.
- I couldn't open Google's own FAQ docs notice; the May 7, 2026 date comes from several trade-press reports that agree with each other.

## Q2. Which schema types matter for e-commerce in AI answers? Any new 2025–2026 types or requirements?

### Takeaway
Google's own line is that structured data helps it *understand and verify* product facts. That data feeds its indexed entity and Shopping Graph systems, which AI Overviews and AI Mode then draw from. AI Mode does **not** read raw JSON-LD at query time. The types that matter most for a store are these:
- Product (or ProductGroup for variants), with an Offer carrying price, currency and availability
- Shipping and return policy, now preferably declared **once at Organization/OnlineStore level**
- Review/AggregateRating, but only for real reviews
- BreadcrumbList
- Organization with sameAs

The bigger 2026 lever for AI shopping surfaces is **feeds and protocols**, not page markup. On Google that means Merchant Center, its new conversational attributes and UCP; on OpenAI it means ChatGPT merchant product feeds.

### Cited Findings
- **[Official, Dec 4 2026]** At Search Central Live Zurich, Google slides called "AI Mode reads raw page JSON-LD directly at query time" a **myth**. Markup goes through cleaning and filtering into indexed entities, and AI Overviews and AI Mode use those. Another slide said "Good SEO is still good GEO", with "high-quality, accurate structured data" as the base for both classic Search and AI Mode. Slides also showed exact sale prices, currencies and promo end dates as benefits of markup. They said repeating shipping and returns HTML on every product page wastes crawl and parse time. Cross-page `@id` references from Product to an Organization-level return policy were marked "Coming Soon", and Google's docs did not mention `@id` as of Dec 4. — [Search Engine Journal](https://www.searchenginejournal.com/google-shows-how-structured-data-reaches-ai-mode-answers/600308/)
- **[Official]** Google recommends providing **both** Product structured data and Merchant Center data, so it can cross-verify page and feed. The AI features doc also names Merchant Center and Business Profile as the routes for product and local visibility. — [Google: AI features](https://developers.google.com/search/docs/appearance/ai-features); search summary of [Google Product structured data docs](https://developers.google.com/search/docs/appearance/structured-data/product)
- **[Official, June 2024]** Google supports an **organization-level MerchantReturnPolicy**. It recommends the `OnlineStore` (or LocalBusiness) subtype of Organization. A product-level policy overrides the org-level one. — [Google Search Central blog, Jun 2024](https://developers.google.com/search/blog/2024/06/structured-data-return-policies)
- **[Official, Nov 2025]** Google added **`ShippingService`** nested under Organization via `hasShippingService`, recommended on the shipping-policy page. Sites that Google identifies as online merchants can also set shipping and returns in **Search Console**, and those settings take precedence over on-site structured data. Product-level shipping still overrides the org-level policy. — [Google Search Central blog, Nov 2025](https://developers.google.com/search/blog/2025/11/more-ways-to-share-shipping?hl=en); [Shipping policy docs](https://developers.google.com/search/docs/appearance/structured-data/shipping-policy)
- **[Trade press / secondary]** Merchant-listing docs added `priceValidUntil`, `validFrom`/`validThrough`, and a category-code property for Google Product Category in on-page markup. These come from search-result summaries; I did not verify them against the live docs. — [SEJ](https://www.searchenginejournal.com/googls-new-merchant-listing-structured-data-improves-seo/581879/); [SER](https://www.seroundtable.com/google-products-34084.html)
- **[Official + trade press, 2026]** Google introduced Merchant Center **conversational attributes** for AI Mode, Gemini and Business Agent. They are optional feed fields covering customer Q&A, product documentation, related products and variant details, and can be sent via a supplemental feed or the Merchant API. In a lululemon test, brand-supplied conversational attributes were used in about 50% of relevant AI Mode recommendations; that figure is from Google and partner messaging relayed by trade and vendor sources. One vendor says they went global in May 2026. — [Productsup (vendor)](https://www.productsup.com/blog/google-introduces-six-conversational-attributes-in-merchant-center-here-what-you-need-to-know/); [Search Engine Land](https://searchengineland.com/google-merchant-center-conversational-attributes-explained-497702) (403, not read directly)
- **[Official]** Google launched the **Universal Commerce Protocol (UCP)** on Jan 11, 2026. It is an open protocol that lets AI agents discover, recommend and buy products, with UCP-powered checkout configured in Merchant Center. Merchant Center also has AI Performance / share-of-voice reports, generally available by around Sept 2026. — [Google Merchant Center help: UCP](https://support.google.com/merchants/answer/16837055?hl=en); [TechCrunch](https://www.techcrunch.com/2026/01/11/google-announces-a-new-protocol-to-facilitate-commerce-using-ai-agents/); [SER](https://www.seroundtable.com/google-merchant-center-ai-updates-42095.html)
- **[Official, OpenAI]** ChatGPT shopping results are "selected independently", are not ads, and rely on "structured metadata from first-party and third-party providers (e.g., price, product description)" plus third-party content. Merchants are ranked by availability, price, quality, and whether they are the maker or primary seller. Merchants can apply to send a direct product feed, and Shopify stores are already included via Shopify Catalog. — [OpenAI Help: Shopping in ChatGPT](https://help.openai.com/en/articles/11128490)
- **[Official, Microsoft]** Microsoft's guidance lists product, review, FAQ and event as schema examples. It does not rank any type as more important than the others. — [Microsoft Advertising blog](https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers)

### Inferences
- For a clothing store, the priority order based on this evidence:
  1. Accurate Product/ProductGroup + Offer markup that matches the visible price and stock
  2. Org-level `OnlineStore` with `hasMerchantReturnPolicy` + `hasShippingService` on the policy page
  3. BreadcrumbList
  4. Organization `sameAs` to the store's social profiles
  5. AggregateRating/Review only where real reviews exist
- Outside the codebase: a Merchant Center feed (and later conversational attributes) is probably a bigger lever for Google AI shopping than more on-page schema. For ChatGPT it would be an OpenAI merchant feed application.
- Accuracy and consistency between page, markup and feed matters more than how many schema types a page has.

### Gaps
- I couldn't retrieve the exact names of the six conversational attributes (SEL returned 403).
- No public evidence isolates the effect of a specific type (Product vs AggregateRating) on AI citations.
- Whether a store in Bangladesh is eligible for Merchant Center free listings, UCP or the ChatGPT merchant program was not checked.

## Q3. What does Google officially say about optimizing for AI Overviews and AI Mode?

### Takeaway
Google says it is the same SEO: core ranking systems, indexable pages that are eligible for a snippet, and unique, helpful, up-to-date content. Google also states it **ignores llms.txt**, and that no special files or markup are needed. Its 2026 messaging ("Good SEO is still good GEO") repeats this.

### Cited Findings
- **[Official]** AI features are "rooted in our core Search ranking and quality systems"; "optimizing for generative AI search is optimizing for the search experience". — [Google: AI features](https://developers.google.com/search/docs/appearance/ai-features)
- **[Official]** Requirements: the page must be indexed and "eligible to be shown in Google Search with a snippet". There are no extra technical requirements. — [Google: AI features](https://developers.google.com/search/docs/appearance/ai-features)
- **[Official]** "You don't need to create new machine readable files, AI text files, markup, or Markdown". Google Search ignores `llms.txt`. — [Google: AI features](https://developers.google.com/search/docs/appearance/ai-features)
- **[Official]** Best practices Google lists:
  - unique, non-commodity content with first-hand perspective
  - accurate, up-to-date information
  - clear headings and good images and video
  - no scaled content abuse
  - good page experience and less duplication
  - Merchant Center and Business Profile for products and local businesses
  - measuring with Search Console's generative-AI reports

  The doc also explains "query fan-out" (the AI runs several related searches at once). — [Google: AI features](https://developers.google.com/search/docs/appearance/ai-features)
- **[Official, Dec 2026]** "Good SEO is still good GEO". AI Mode does not read raw JSON-LD at query time. — [SEJ, Search Central Live Zurich](https://www.searchenginejournal.com/google-shows-how-structured-data-reaches-ai-mode-answers/600308/)
- **[Official, Microsoft]** Bing launched an **AI Performance** report in Bing Webmaster Tools (public preview Feb 2026). It shows citations in Copilot and Bing AI summaries, plus the grounding queries behind them. The June 2026 update added intents, topics and citation share. Bing guidance also stresses freshness and IndexNow, and warns that duplicate content weakens AI signals. Microsoft has rewritten the Bing Webmaster Guidelines to cover Copilot answers. — [Bing blog, Feb 2026](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview); [Bing blog, Jun 2026](https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare); [SEJ on Bing guidelines](https://www.searchenginejournal.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/) (from search snippets only)

### Inferences
- An `/llms.txt` route has **no effect on Google** by Google's own statement. Other AI crawlers have made no public commitment to use it either; I found nothing official from OpenAI, Microsoft or Perplexity saying they read it. It is cheap and harmless, but it should not count as a visibility feature.
- Submitting the site to Bing Webmaster Tools, plus IndexNow, gives the store a way to measure Copilot citations. That is concrete and supported by official sources.

### Gaps
- The Google AI features page shows no last-updated date, so I can't pin when the llms.txt line was added.

## Q4. Content practices: evidence vs hype

### Takeaway
The GEO paper (KDD 2024) is real but **lab-scale**. It used a GPT-3.5 engine plus a 200-query Perplexity test. In that setting, adding quotations, statistics and cited sources raised visibility by roughly 30–40%, and keyword stuffing hurt. Official guidance from Microsoft and Google agrees on:
- clear headings
- short, self-contained answers
- facts in HTML text, not in images, tabs or PDFs
- freshness
- unique, first-hand information

Claims like "do X for N× more citations" from vendors are mostly correlational.

### Cited Findings
- **[Academic]** Aggarwal et al., "GEO: Generative Engine Optimization", KDD 2024, tested on GEO-bench with a GPT-3.5 engine. Baseline PAWC (Position-Adjusted Word Count, roughly how much of the AI answer comes from your page and how early) was 19.5. Results: Quotation Addition 27.8 (≈+41–43%), Statistics Addition 25.9 (≈+33%), Fluency 25.1, Cite Sources 24.9. **Keyword stuffing 17.8 (≈−9%)**. On Perplexity.ai (200 queries), the best gains were +22% PAWC (quotations) and +37% subjective impression (statistics). Stated limitations: engines evolve, query drift, only two engines, a small real-world sample, and effects that vary by domain. — [arXiv 2311.09735](https://arxiv.org/abs/2311.09735); [full HTML](https://arxiv.org/html/2311.09735v3)
- **[Official, Microsoft, Oct 2025]** Microsoft's advice:
  - align the title and H1
  - use specific H2s/H3s instead of "Learn More"
  - write Q&A pairs with short answers
  - use lists and tables for comparisons
  - write self-contained sentences that make sense when lifted out

  Mistakes it warns against:
  - walls of text
  - key answers hidden in tabs or accordions that AI may not render
  - core info only in PDFs or images
  - decorative symbols
  - vague claims like "cutting-edge"

  — [Microsoft Advertising blog](https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers)
- **[Official, Microsoft]** Freshness: "Gen AIs value fresh content in particular" (Canel, reported). Bing ties accurate, up-to-date content to citation likelihood and recommends IndexNow. — [SER](https://www.seroundtable.com/schema-llms-copilot-bing-microsoft-39093.html); [Bing Webmaster blog](https://blogs.bing.com/webmaster)
- **[Official, Google]** Unique, non-commodity, first-hand content; accurate and current; clear headings; quality images. — [Google: AI features](https://developers.google.com/search/docs/appearance/ai-features)
- **[Vendor, correlational]** Seer: pages with "ultimate guide" length, author bios and FAQ schema did not win first AI Overview citations; Article schema plus breadcrumbs were "enough". — [Seer Interactive](https://www.seerinteractive.com/insights/what-it-takes-to-rank-in-googles-ai-overviews-in-2026-is-not-what-you-think)

### Inferences
- What this means for clothing product pages:
  - state concrete facts in text: fabric and GSM, measurements per size, fit, care, delivery time and cost, return window
  - add a size table in HTML, not as an image
  - put real numbers in descriptions, e.g. "100% cotton, 180 GSM, chest 42 in for size L"
  - avoid keyword stuffing
- Don't hide size guides or shipping info inside client-only tabs or accordions. Microsoft explicitly warns that AI may not render them. Server-rendered content inside a `<details>` element is likely fine, but this is not confirmed.

### Gaps
- No controlled study specific to e-commerce product pages and AI citations.
- The "answer-first" formatting claims are supported by official advice, but I found no controlled experiment.

## Q5. Do reviews, third-party mentions and brand mentions matter? Which sources get cited for shopping?

### Takeaway
For shopping queries, AI engines lean heavily on **third-party sources**. YouTube, Reddit and Quora are prominent in Google AI Overviews, while ChatGPT leans toward big retailers. Which sources get cited differs a lot by engine and study. OpenAI officially lists third-party content and merchant quality as inputs. All the quantitative figures are vendor studies.

### Cited Findings
- **[Official, OpenAI]** ChatGPT shopping uses structured metadata plus "other third-party content". Merchants are ranked on availability, price, quality, and whether they are the maker or primary seller. — [OpenAI Help](https://help.openai.com/en/articles/11128490)
- **[Vendor study]** BrightEdge: YouTube accounts for about 6.9% of e-commerce AI Overview citations, nearly 3× any other non-brand domain. In AI Overviews the top sources for shopping queries were YouTube, then Reddit, then Quora. AI Overviews cite retailers only about 4% of the time, while ChatGPT's top shopping sources are retailers such as Amazon, Target and Walmart. — [BrightEdge](https://www.brightedge.com/resources/weekly-ai-search-insights/who-does-ai-trust-google-vs-chatgpt-citation-patterns)
- **[Vendor study]** Semrush (holiday shopping): AI Overviews cited Reddit in 35.2% of answers and YouTube in 29.3%; for Christmas gift prompts, Reddit reached 53.2%. This comes from a search summary; I did not open the original. — [Search Engine Land roundup](https://searchengineland.com/black-friday-llms-ecommerce-466072)
- **[Vendor study]** Peec AI (30M sources): Reddit is the most-cited source overall across ChatGPT, AI Mode, Gemini, Perplexity and AI Overviews, but most of that comes from Gemini, AI Overviews and Perplexity. — [Search Engine Land](https://searchengineland.com/ai-search-engines-cite-reddit-youtube-and-linkedin-most-study-473138)
- **[Community post, weak]** In one author's count of 207,297 shopping-prompt citations, ChatGPT cited Reddit 0 times. YouTube was the top community source on every engine, beating Reddit by about 2:1. — [Shopify Community](https://community.shopify.com/t/i-counted-207-297-ai-citations-from-shopping-prompts-chatgpt-cited-reddit-zero-times/662209)
- **[Trade press]** "No universal top source": results vary by engine, category and query type. — [Search Engine Land](https://searchengineland.com/ai-citation-data-no-universal-top-source-brands-471285)

### Inferences
- For a small Bangladeshi clothing brand, off-site presence probably moves AI recommendations more than on-site schema does: YouTube or Facebook videos, mentions in local blogs, news and marketplaces, and real customer reviews. That presence should be linked via Organization `sameAs`.
- Review markup only helps if the reviews are genuine and visible on the page; fabricated reviews breach Google's policies.

### Gaps
- No study specific to Bangladesh or South Asia on shopping citation sources.
- No study isolates on-site review count or rating and AI citation.

## Q6. Multilingual (Bangla) content and hreflang

### Takeaway
Google AI Mode has supported **Bengali** since Oct 8, 2025, so Bangla pages can be retrieved for Bangla queries. Vendor data suggests AI citations mostly match the query's language. Having translations only helps when the topic is actually covered in that language. I found no official statement that hreflang affects AI answers. It still helps normal Google and Bing pick the right language URL, and AI assistants are inconsistent at this.

### Cited Findings
- **[Official]** AI Mode added Bengali, Kannada, Malayalam, Marathi, Tamil, Telugu and Urdu (Oct 2025). Google says its custom Gemini model handles local-language nuance. — [Google India blog](https://blog.google/intl/en-in/products/supercharging-search-for-india-new-languages-in-ai-mode-search-live-debuts/); [TechCrunch, Oct 8 2025](https://techcrunch.com/2025/10/08/googles-search-live-comes-to-india-ai-mode-gets-more-languages)
- **[Official]** Search Live has expanded to all languages and locations where AI Mode is available. — [Google India blog](https://blog.google/intl/en-in/products/explore-communicate/search-live-comes-to-more-indian-languages/)
- **[Vendor study, Weglot, a translation vendor]** 1,136,972 citations across AI Overviews, ChatGPT and Claude. Citations matched the query language 94.5% of the time for Spanish and 76.9% for English. A multilingual site alone showed **no overall advantage** unless the topic was covered in both languages. An earlier Weglot study found translated sites got 24% more citations per prompt. — [SEJ](https://www.searchenginejournal.com/international-ai-search-visibility-weglot-spa/599795/); [SEJ earlier](https://www.searchenginejournal.com/translated-sites-boost-ai-visibility-weglot-spa/559900/)
- **[Practitioner test, small]** Glenn Gabe: Google and Bing usually route to the correct language version, but several AI assistants (Perplexity, Claude in tests) returned English URLs instead. — [GSQi](https://www.gsqi.com/marketing-blog/ai-search-hreflang-multilingual-queries/)
- **[Academic]** In a multilingual audit (health queries), non-English queries surfaced fewer sources than English ones. — [arXiv 2609.00319](https://arxiv.org/pdf/2609.00319)

### Inferences
- Real Bangla content on `/bn` (product descriptions, FAQ, policies), not just a translated UI, is likely what earns Bangla citations. hreflang plus a canonical per language stays the correct signal for Google and Bing, which also ground Copilot. AI assistants that ignore hreflang are a reason to keep each language version fully self-contained.

### Gaps
- No official Google or Bing statement on hreflang's role in AI Overviews, AI Mode or Copilot.
- I couldn't confirm whether **AI Overviews** (as opposed to AI Mode) are served in Bengali or in Bangladesh.
