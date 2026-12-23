# AI crawlers, robots.txt practice, and llms.txt (as of 23 Dec 2026)

Research date: 2026-12-23. Sources were fetched directly where marked "(primary)". Vendor blogs and SEO-industry posts are labelled as such.

## Q1. Which AI crawlers exist, and what does each user-agent token do?

### Takeaway
Most big AI companies now run **three kinds of bot**: (1) a **training** crawler, (2) a **search-index** crawler that decides whether you can be cited/recommended, and (3) a **user-triggered fetcher** that loads a page when a person asks the assistant about it. A store that wants AI recommendations must at least allow the search-index bots (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Bingbot, Applebot, meta-webindexer, Amzn-SearchBot, DuckAssistBot). Blocking the training bots is a separate choice that does not remove you from AI search answers, per the vendors' own docs. Google-Extended and Applebot-Extended are **robots.txt tokens only**: no bot ever sends those names in its requests.

### Cited Findings

**OpenAI** (primary: [OpenAI bots doc](https://developers.openai.com/api/docs/bots). The old platform.openai.com/docs/bots now 301-redirects there.)
- `OAI-SearchBot`: "used to surface websites in search results in ChatGPT's search features". OpenAI recommends allowing it. A robots.txt change takes "~24 hours" to apply. IP list: openai.com/searchbot.json. — [OpenAI](https://developers.openai.com/api/docs/bots)
- `GPTBot`: training. "Disallowing GPTBot indicates a site's content should not be used in training generative AI foundation models." Each bot's setting is independent. If both bots are allowed, OpenAI "may use the results of one crawl for both purposes". IP list: openai.com/gptbot.json. — [OpenAI](https://developers.openai.com/api/docs/bots)
- `ChatGPT-User`: user-initiated actions in ChatGPT and Custom GPTs. It is "not used for crawling the web in an automatic fashion", and "robots.txt rules may not apply". It is "not used to determine whether content may appear in Search". — [OpenAI](https://developers.openai.com/api/docs/bots)
- `OAI-AdsBot` (new): checks the safety of pages submitted as ChatGPT ads. Its data is not used for training. — [OpenAI](https://developers.openai.com/api/docs/bots)

**Anthropic** (primary: [Anthropic support article](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler))
- `ClaudeBot`: training ("collecting web content" for model utility and safety).
- `Claude-SearchBot`: "navigates the web to improve search result quality for users". Blocking it prevents indexing for search.
- `Claude-User`: fetches pages when Claude users ask questions. Blocking it "can reduce visibility for user-directed search".
- Anthropic says its bots "respect 'do not crawl' signals by honoring industry standard directives in robots.txt", and that statement covers all three bots. It supports the non-standard `Crawl-delay` "where appropriate", and its only example is for ClaudeBot. It advises against blocking Anthropic IPs, because then the bot cannot read robots.txt.
- **`anthropic-ai` and `Claude-Web` are not mentioned anywhere on the current page.** Treat them as legacy or deprecated. Listing them does no harm, but they no longer control anything documented.
- The page says that for training, rules naming ClaudeBot take precedence over the general AI-training preference signal. If robots.txt does not name ClaudeBot, the general signal applies. This refers to `__usage_ai-training`; see Q1 "new shared signal" below.

**Perplexity** (primary: [Perplexity bots doc](https://docs.perplexity.ai/guides/bots))
- `PerplexityBot`: "designed to surface and link websites in search results on Perplexity". It is "not used to crawl content for AI foundation models". Perplexity recommends allowing it.
- `Perplexity-User`: user actions. "Since a user requested the fetch, this fetcher generally ignores robots.txt rules."

**Google** (primary: [Google common crawlers](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers), [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features))
- `Googlebot` feeds AI Overviews and AI Mode. These features retrieve pages "from our Search index". To be eligible, "a page must be indexed and eligible to be shown in Google Search with a snippet". — [Google AI features](https://developers.google.com/search/docs/appearance/ai-features)
- `Google-Extended`: "doesn't have a separate HTTP request user agent string… the robots.txt user-agent token is used in a control capacity". In other words, it is a token only, not a crawler. — [Google](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers)
- What Google-Extended covers: Google's blog describes it as controlling use "to train our Gemini models". The blog does not say it affects AI Overviews. — [Google blog (vendor)](https://blog.google/products-and-platforms/products/search/search-ai-features-controls/). Industry reporting says Google's docs state Google-Extended is not a Search inclusion or ranking factor, and that blocking it does **not** remove a site from AI Overviews. — [SE Roundtable](https://www.seroundtable.com/google-extended-seo-36865.html), [Search Engine Journal](https://www.searchenginejournal.com/what-opting-out-of-googles-ai-search-features-means-now/). Gemini Apps grounding is also reported as tied to Google-Extended: sites that allow it stay eligible for grounding in Gemini Apps. — [SEJ](https://www.searchenginejournal.com/google-microsoft-openai-shared-ai-training-opt-out/) (secondary)
- On a separate opt-out for AI Overviews and AI Mode, sources conflict. Google's blog only says it is "exploring" one. — [Google blog](https://blog.google/products-and-platforms/products/search/search-ai-features-controls/). Google's AI-features page says a site must be "included in Search generative AI features in Search Console", which implies a Search Console setting now exists. — [Google AI features](https://developers.google.com/search/docs/appearance/ai-features). SEJ reports that this opt-out is not a ranking signal elsewhere in Search. — [SEJ](https://www.searchenginejournal.com/what-opting-out-of-googles-ai-search-features-means-now/)
- `Google-CloudVertexBot`: runs crawls that site owners request for Vertex AI Agents, with "no effect on Google Search". `GoogleOther` (plus -Image and -Video variants): generic research crawler, not tied to any product. — [Google](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers)

**Apple** (primary: [Apple support 119829](https://support.apple.com/en-us/119829))
- `Applebot`: powers search in Spotlight, Siri and Safari, and "may also be used to help train Apple foundation models". It renders pages in a browser.
- `Applebot-Extended`: "does not crawl webpages". It is "only used to determine how to use the data crawled by the Applebot user agent", i.e. as a training opt-out. "Webpages that disallow Applebot-Extended can still be included in search results." It is a token only.

**Microsoft**
- `Bingbot` is the only crawler. It feeds both Bing and Copilot, and there is no Copilot-specific crawler token. This comes from third-party directories only, e.g. [Cloudflare Radar bot directory](https://radar.cloudflare.com/bots/directory/bing). I found no Microsoft page that states it outright. **Gap**: no primary confirmation.
- Bing's AI controls are being redesigned. The old system (Sept 2023) used `NOCACHE` (Copilot may show only URL, title and snippet) and `NOARCHIVE` (no Copilot answers or training). — [Bing Webmaster blog (primary)](https://blogs.Bing.com/webmaster/september-2023/Announcing-new-options-for-webmasters-to-control-usage-of-their-content-in-Bing-Chat)
- The new system (announced Oct 2026) splits training from grounding. Training is set in robots.txt via `__usage_ai-training` or with page tags. Grounding is set per page with meta tags or headers: Allow / DisallowExtended / Disallow. Bing honors the new preferences from 1 Feb 2027, stops reading NoArchive/NoCache as AI preferences from 1 Mar 2027, and temporary Bing Webmaster Tools preferences expire 30 Sep 2027. — [SE Roundtable, 15 Dec 2026](https://www.seroundtable.com/bing-webmaster-tools-temporary-ai-preferences-42774.html), [SE Roundtable](https://seroundtable.com/microsoft-bing-ai-controls-42429.html) (secondary; I could not reach Bing's live guidelines)

**Meta** (primary: [Meta web crawlers doc](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers/))
- `meta-externalagent`: "training foundation AI models or improving products by indexing content directly".
- `meta-webindexer` (newer): "navigates the web to improve AI search result quality for users". Allowing it "helps us cite and link to your content". **This is the token to allow if you want Meta AI recommendations.**
- `meta-externalfetcher`: fetches links at a user's request for agentic features, and "may bypass robots.txt rules".
- `facebookexternalhit`: builds link previews when a page is shared. It "might bypass robots.txt" for security or integrity checks.
- `meta-externalads`: advertising and business products.

**Amazon** (primary: [Amazon developer – Amazonbot](https://developer.amazon.com/amazonbot))
- `Amazonbot`: improves products and services, and "may be used to train Amazon AI models".
- `Amzn-SearchBot`: search experiences such as Alexa. It "does not crawl content for generative AI model training". If robots.txt does not name it, it follows the rules for other search bots.
- `Amzn-User`: user-initiated, e.g. Alexa questions that need live information. It "may not follow all robots.txt directives".
- All Amazon bots may use a robots.txt copy cached for up to 30 days, do **not** support crawl-delay, and honor `noarchive`, which they read as "not used for model training".

**Others** (secondary sources only; I could not fetch the vendors' own pages)
- `DuckAssistBot` (DuckDuckGo): real-time fetches for DuckAssist answers. Reported as not used for training, with robots.txt changes applied after about 72 hours. — [depra.ai list](https://depra.ai/ai-crawlers), [nohacks.co](https://nohacks.co/blog/ai-user-agents-landscape-2026)
- Mistral reportedly documents `MistralAI-User` (user fetch) and a separate `MistralAI-Training` crawler at docs.mistral.ai/robots. — [nohacks.co](https://nohacks.co/blog/ai-user-agents-landscape-2026) (secondary)
- `CCBot` (Common Crawl): an open dataset that many AI labs train on. It does not render JS. — [Vercel](https://vercel.com/blog/the-rise-of-the-ai-crawler)
- `Bytespider` (ByteDance): disputed. Sources report it ignoring robots.txt, and official documentation is thin. — [technologychecker.io](https://technologychecker.io/blog/ai-crawler-list) (secondary)
- `cohere-ai` (Cohere): no official crawler docs found. Reportedly Cohere does not currently crawl for training. — [depra.ai](https://depra.ai/ai-crawlers) (secondary)
- xAI/Grok: no published crawler token. Tokens such as "GrokBot" or "xAI-Bot" that appear in lists are unconfirmed. — [nohacks.co](https://nohacks.co/blog/ai-user-agents-landscape-2026) (secondary)

**New shared AI-training signal `__usage_ai-training`**
- This is an IETF draft from the AI Preferences working group, dated Oct 2026 and expiring May 2027. Its author is affiliated with Anthropic. It is used as a robots.txt group: `User-agent: __usage_ai-training` followed by Allow/Disallow. It is "not a directive for crawling behavior". If no group exists, no preference has been expressed. — [IETF draft (primary)](https://datatracker.ietf.org/doc/html/draft-kelley-aipref-training-preference-signal-00)
- Google "intends to support the shared machine-readable training preference signal… in early 2027". — [Google common crawlers (primary)](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers). Google, Microsoft and OpenAI announced support on 30 Oct 2026. — [SEJ](https://www.searchenginejournal.com/google-microsoft-openai-shared-ai-training-opt-out/). One outlet says Anthropic also backs it. — [PPC Land](https://ppc.land/google-microsoft-openai-and-anthropic-back-one-ai-training-opt-out/). Anthropic's own help page refers to a "general AI-training preference signal", which supports that. — [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- Cloudflare's separate "Content Signals Policy" uses a `Content-Signal:` line (e.g. `ai-train=no`) rather than a user-agent group. — [Cloudflare blog (vendor)](https://blog.cloudflare.com/content-signals-policy)

### Inferences
- **Actual crawlers**: GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot, Googlebot, GoogleOther, Google-CloudVertexBot, Applebot, Bingbot, meta-externalagent, meta-webindexer, Amazonbot, Amzn-SearchBot, CCBot, Bytespider, DuckAssistBot.
- **User-triggered fetchers**: ChatGPT-User, Claude-User, Perplexity-User, meta-externalfetcher, Amzn-User, MistralAI-User.
- **Robots tokens only**: Google-Extended, Applebot-Extended, `__usage_ai-training`, and the legacy `anthropic-ai`.
- For a store that wants to be recommended, **allowing every search-index bot matters most.** Training bots affect what future models "know" about the brand without browsing. Allowing them is a defensible choice for a brand that wants awareness, but it is a business decision, not something AI search visibility requires.

### Gaps
- No primary Microsoft page confirms that Bingbot is the only Copilot crawler.
- I could not fetch the DuckDuckGo, Mistral, ByteDance, Cohere or xAI pages directly.
- Google's exact Search Console "generative AI features" opt-out (launch date and scope) was not confirmed from a dated primary post.

## Q2. robots.txt mechanics: grouped User-agent lines, explicit naming vs `*`, and user-triggered fetchers

### Takeaway
Several `User-agent:` lines in a row form one valid group. However, **a bot that finds a group with its own name ignores the `*` group completely**, so any Disallow rules for private paths (/admin, /api, /cart, /checkout) must be repeated inside every named group. Naming bots is not needed to *allow* them (the `*` group already does that), but it documents intent and guards against vendors that treat "not named" differently. User-triggered fetchers (ChatGPT-User, Perplexity-User, meta-externalfetcher, Amzn-User) may ignore robots.txt by their own documentation.

### Cited Findings
- You can "group together rules that apply to multiple user agents by repeating `user-agent` lines for each crawler". Crawlers use "the group with the most specific user agent that matches… Other groups are ignored". "User agent specific groups and global groups (`*`) are not combined." — [Google robots.txt spec (primary)](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt)
- For ChatGPT-User, "robots.txt rules may not apply". — [OpenAI](https://developers.openai.com/api/docs/bots)
- Perplexity-User "generally ignores robots.txt rules". — [Perplexity](https://docs.perplexity.ai/guides/bots)
- meta-externalfetcher "may bypass robots.txt rules". — [Meta](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers/)
- Amzn-User "may not follow all robots.txt directives". — [Amazon](https://developer.amazon.com/amazonbot)
- Anthropic says all its bots, Claude-User included, honor robots.txt. — [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- Amzn-SearchBot follows the rules for other search bots when it is not named. — [Amazon](https://developer.amazon.com/amazonbot)
- Robots.txt changes are not instant: about 24h for OAI-SearchBot ([OpenAI](https://developers.openai.com/api/docs/bots)), a cache of up to 30 days for Amazon bots ([Amazon](https://developer.amazon.com/amazonbot)), and a reported 72h for DuckAssistBot ([depra.ai](https://depra.ai/ai-crawlers), secondary).
- Robots rules apply per host, so each subdomain or custom domain needs its own robots.txt. — [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), [Amazon](https://developer.amazon.com/amazonbot)

### Inferences
- A common bug: writing `User-agent: *` with `Disallow: /admin`, then adding `User-agent: GPTBot` with `Allow: /`. GPTBot then ignores the `/admin` rule. Example of a correct combined group:
  ```
  User-agent: OAI-SearchBot
  User-agent: Claude-SearchBot
  User-agent: PerplexityBot
  Allow: /
  Disallow: /admin
  Disallow: /api
  Disallow: /checkout
  ```
- For a multi-tenant app, robots.txt must be generated per host. Next.js `app/robots.ts`, which reads the Host header, fits this.
- Do not rely on robots.txt to hide anything from user-triggered fetchers. Protect private pages with authentication and `noindex`.

### Gaps
- I did not fetch RFC 9309 directly. Google's doc reflects it.

## Q3. Does any AI provider actually read /llms.txt?

### Takeaway
**No major AI provider (OpenAI, Anthropic, Google, Perplexity, Microsoft) has officially said it uses llms.txt for crawling, ranking or answers.** Google says explicitly that Search does not use it, and that it neither helps nor hurts. Server-log studies show verified AI crawlers request it rarely or never, compared with hundreds or thousands of robots.txt fetches. It is cheap and harmless to serve, but it is not a visibility lever.

### Cited Findings
- Google: "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search… Google Search itself doesn't use them". Creating them "will neither harm nor help your site's visibility or rankings in Google Search". — [Google AI features (primary)](https://developers.google.com/search/docs/appearance/ai-features)
- John Mueller (Google) reportedly called llms.txt "purely speculative", said no AI service has said it uses the file, and said server logs show bots don't even check for it. He pointed site owners to WebMCP for agent readiness instead. Sources disagree on the date (Jan vs Jun 2026). — [TechWyse](https://www.techwyse.com/news/ai-search/google-john-mueller-llms-txt-speculative-webmcp-ai-agents) (secondary; original post not fetched)
- Gary Illyes reportedly said at Search Central Live (July 2025) that Google doesn't support llms.txt and has no plans to. — [LetsLaunch](https://letslaunch.today/blog/llms-txt-does-it-work-2026) (secondary)
- None of the official bot pages I fetched (OpenAI, Anthropic, Perplexity, Google, Apple, Meta, Amazon) mentions llms.txt. — pages cited in Q1
- Log studies, all small, single-site and self-published:
  - Zero llms.txt requests over 12 days, while ClaudeBot made 263 requests and GPTBot 174. — [AWRSHIFT](https://wp.awrshift.com/llms-txt-in-practice/)
  - 764 verified OpenAI, Anthropic and Perplexity requests in one week, none for /llms.txt. — [phillipstemann.com](https://phillipstemann.com/does-llms-txt-work/)
  - 151 AI crawler hits in 14 days, none for llms.txt. — [Saaslinks](https://saaslinks.net/blog/llms-txt-server-log-study)
  - DEJAN, 30 days: 4 llms.txt fetches by Google, OpenAI and Anthropic bots vs 1,150 robots.txt fetches. — [AskedAbout](https://askedabout.com/news/do-ai-crawlers-read-llms-txt-dejan-logged-4-big-three-fetches-vs-1150-for-robots-txt-our-ledger-0-vs-27)
  - 30 days: 8 fetches total (Applebot 3; Amazonbot, ClaudeBot, GPTBot, OAI-SearchBot and Meta 1 each). — [RankEcho](https://rankecho.io/research/llms-txt-crawler-logs)
  - 10 sites over 15 days: a handful of fetches (Amazonbot 4, GPTBot 3, Meta 3). — [Yarvixo](https://yarvixo.com/insights/do-ai-crawlers-read-llms-txt)
  - An Ahrefs study is cited as finding that 97% of llms.txt files got zero requests in a month. — via [Optimizely](https://www.optimizely.com/field-notes/articles/does-llms-txt-work) (tertiary; I did not see the original)
- Caveats from these studies: user-agent strings can be spoofed, and a fetch does not mean the file was used in an answer. — [Saaslinks](https://saaslinks.net/blog/llms-txt-server-log-study), [AskedAbout](https://askedabout.com/news/do-ai-crawlers-read-llms-txt-dejan-logged-4-big-three-fetches-vs-1150-for-robots-txt-our-ledger-0-vs-27)
- Chrome Lighthouse reportedly has an experimental audit that checks for llms.txt. — [search summary of secondary blogs](https://letslaunch.today/blog/llms-txt-does-it-work-2026) (unverified)
- Anthropic and others publish llms.txt files for their own docs sites. That is a publishing convention for coding tools and agents, not evidence that their crawlers use other sites' files. (Inference; Anthropic's crawler page does not mention llms.txt.)

### Inferences
- Keeping an `/llms.txt` route is fine. It costs almost nothing, and agentic and dev tools sometimes fetch it when a user points them at a site. It should not be sold to store owners as an AI-ranking feature. Effort is better spent on robots.txt, the sitemap, server-rendered HTML and structured data.
- Content type: the llmstxt.org proposal describes a Markdown file at `/llms.txt`. `text/plain; charset=utf-8` is the safest choice, because browsers display it inline and any client can parse it. `text/markdown` is valid too (registered in RFC 7763). I found no provider guidance requiring either. The `charset=utf-8` part matters for Bangla text.

### Gaps
- I did not fetch the llmstxt.org spec page this session, so the content-type advice is inference.
- I found no first-party server-log study from Vercel or Cloudflare Radar specifically about llms.txt.
- I could not verify Mueller's exact quote or date from a primary source.

## Q4. Does Cloudflare's AI-bot blocking or pay-per-crawl matter?

### Takeaway
Yes, if the stores are behind Cloudflare. Since July 2025, new Cloudflare zones are asked at setup whether to block AI crawlers, with blocking as the default. The blocking is enforced through a WAF rule that runs **before** robots.txt is ever read. A store can therefore allow OAI-SearchBot in robots.txt and still be invisible to it. Pay-per-crawl (reportedly renamed "Pay Per Use") is a closed beta and only matters if you turn it on.

### Cited Findings
- Cloudflare made AI-crawler blocking the default for new domains in July 2025 and launched pay-per-crawl in private beta. — [MIT Technology Review](https://www.technologyreview.com/2025/07/01/1119498/cloudflare-will-now-by-default-block-ai-bots-from-crawling-its-clients-websites/), [Search Engine Land](https://searchengineland.com/cloudflare-to-block-ai-crawlers-by-default-with-new-pay-per-crawl-initiative-457708)
- In AI Crawl Control, blocking a crawler "creates or updates a WAF custom rule". Pay per crawl is "currently in closed beta". — [Cloudflare docs (primary, via search snippet)](https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers/index.md)
- The Register reports pay-per-crawl is being rebranded "Pay Per Use". — [The Register](https://www.theregister.com/a/5264727) (date unclear)
- Cloudflare dropped a planned Googlebot block for sites that refuse AI training, and now lets sites disallow training without blocking Googlebot. — [PPC Land](https://ppc.land/cloudflare-drops-planned-googlebot-block-for-sites-refusing-ai-training/), [SEJ](https://www.searchenginejournal.com/cloudflare-lets-sites-disallow-ai-training-without-blocking-googlebot/) (headlines only; not fetched)
- Cloudflare's managed robots.txt / Content Signals adds `Content-Signal:` lines such as `search=yes, ai-train=no`. — [Cloudflare blog (vendor)](https://blog.cloudflare.com/content-signals-policy)

### Inferences
- Checklist for each store domain on Cloudflare:
  - Security → Bots / AI Crawl Control: set the search bots (OAI-SearchBot, Claude-SearchBot, PerplexityBot, etc.) to Allow.
  - Turn off "Block AI bots" if it is enabled.
  - Check whether Cloudflare's "managed robots.txt" is prepending rules to the app's own robots.txt.
  - Confirm with `curl -A "OAI-SearchBot" https://store/` and by checking for 403 responses. Note that verified-bot checks use IPs, so spoofing the user agent only partly tests this.
- Using a different CDN or WAF (e.g. Vercel's "Block AI Bots" rule) raises the same issue.

### Gaps
- I did not confirm the current (Dec 2026) default wording for new Cloudflare zones, or whether the default distinguishes training bots from search bots.

## Q5. Do AI crawlers render JavaScript?

### Takeaway
Mostly no. OpenAI, Anthropic, Meta, ByteDance, Perplexity and Common Crawl bots read only the raw HTML the server returns. Google's AI features (via Googlebot) and Applebot do render JS. For a Next.js store, product name, price, availability, description and JSON-LD must be in the server-rendered HTML, not fetched client-side after load.

### Cited Findings
- "None of the major AI crawlers currently render JavaScript", covering OpenAI, Anthropic, Meta, ByteDance and Perplexity. Exceptions: Gemini uses Googlebot's infrastructure and renders fully, and AppleBot renders through a browser-based crawler. CCBot doesn't render. — [Vercel + MERJ, 17 Dec 2024 (vendor study)](https://vercel.com/blog/the-rise-of-the-ai-crawler)
- ChatGPT's crawler fetched JS files in 11.50% of requests and Claude's in 23.84%, but neither executes them. 404 rates: ChatGPT 34.82%, Claude 34.16%, Googlebot 8.22%. Recommendations: server-render critical content and keep redirects and sitemaps current. — [Vercel](https://vercel.com/blog/the-rise-of-the-ai-crawler)
- Applebot "may not be able to render the content properly" if robots.txt blocks JS or CSS. — [Apple (primary)](https://support.apple.com/en-us/119829)
- Scale: GPTBot made 569M and Claude 370M requests in a month on Vercel's network, together about 28% of Googlebot's volume. — [Vercel](https://vercel.com/blog/the-rise-of-the-ai-crawler)

### Inferences
- The Vercel data is two years old (Dec 2024). Later industry posts still report no JS rendering for the OpenAI and Anthropic crawlers, e.g. [Search Engine Land](https://searchengineland.com/javascript-links-pages-invisible-ai-search-485228) (not fetched). No vendor has announced JS rendering since, but treat this as "likely still true", not freshly verified.
- The high 404 rates suggest that stable URLs, proper 301 redirects for renamed products, and an accurate sitemap.xml matter more for AI crawlers than for Googlebot.
- Do not block `/_next/static` JS or CSS in robots.txt, because Googlebot and Applebot need them to render.

### Gaps
- I found no 2026 first-party study re-testing JS rendering by GPTBot, OAI-SearchBot or ClaudeBot.
