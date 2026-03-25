import { Link } from "wouter";
import { CheckCircle2, ArrowRight, ExternalLink, BookOpen, GitCompareArrows } from "lucide-react";
import { SEO, Breadcrumbs, Card, Button, RatingBadge, ProsConsList } from "@/components/Shared";
import { useReview } from "@/hooks/use-site-data";
import { comparisonsData, reviewsData } from "@/lib/data";

// ─── Per-tool supplementary content ─────────────────────────────────────────
type ReviewExtra = {
  featureDescriptions: Record<string, string>;
  faqs: { q: string; a: string }[];
  alternatives: { name: string; note: string }[];
  useCasesDetail: string;
  relatedComparisons: string[];
  relatedReviews: string[];
};

const reviewExtras: Record<string, ReviewExtra> = {
  "semrush-review": {
    featureDescriptions: {
      "Keyword Magic Tool (25B+ keywords)": "The Keyword Magic Tool is one of the largest keyword databases in the industry, with over 25 billion keywords across 142 countries. Filter by intent, difficulty, and SERP features to pinpoint exactly the right keywords for your content strategy.",
      "Site Audit & Technical SEO": "Semrush's Site Audit crawls your entire website and produces a prioritized list of technical issues affecting your rankings — broken links, slow pages, duplicate content, and more. Run it monthly to stay on top of technical health.",
      "Competitor Analysis": "See exactly which keywords your competitors rank for, which pages earn the most traffic, and which backlinks are driving their authority. This intelligence is invaluable for finding gaps in your own strategy.",
      "Rank Tracking": "Monitor your keyword positions daily across desktop and mobile, in any location. Set up custom dashboards to track your most important rankings and get alerted to significant position changes.",
      "Backlink Analytics": "Analyse your backlink profile and your competitors' — see which domains are linking to them but not you, and identify high-quality link building opportunities with ease.",
      "PPC Research": "See which keywords your competitors are bidding on in Google Ads, their ad copy, and estimated spend. Use this to build more targeted and cost-effective paid campaigns."
    },
    useCasesDetail: "Semrush is the preferred platform for digital marketing teams, SEO agencies, and in-house marketing departments focused on growing organic search traffic. Small businesses use it to find low-competition, high-intent keywords that can realistically rank without a massive backlink profile. Agencies run it across multiple client accounts to produce professional SEO audits and competitor analysis reports. E-commerce brands use the PPC Research module to reverse-engineer competitor ad strategies — seeing which keywords are profitable before spending a dollar on their own campaigns. Content marketing teams use it to map out topic clusters and identify exactly what articles to write next for maximum search visibility.",
    faqs: [
      { q: "Is Semrush worth it for small businesses?", a: "If you are investing in content or paid ads, Semrush typically pays for itself quickly. Its keyword data, competitor analysis, and site audit tools give small businesses insights that previously required an agency. Start with the 7-day free trial to evaluate the data quality before committing." },
      { q: "Does Semrush offer a free plan?", a: "There is no permanent free plan, but Semrush offers a 7-day free trial of the Pro plan with no credit card required. After the trial, a free account provides limited daily searches — enough to explore the interface but not for ongoing serious use." },
      { q: "What is the difference between Semrush and Ahrefs?", a: "Both are comprehensive SEO platforms, but with different strengths. Semrush covers more channels — SEO, PPC, social media, and content marketing — while Ahrefs is considered slightly stronger for backlink analysis and content research. For small businesses that run both organic and paid campaigns, Semrush's broader feature set usually offers better overall value." },
      { q: "Can I use Semrush for local SEO?", a: "Yes — Semrush has dedicated local SEO tools including listing management, local rank tracking, and Google Business Profile monitoring. You can track your rankings for specific cities or ZIP codes and compare your visibility against local competitors." },
      { q: "How many projects can I run in Semrush?", a: "The Pro plan supports 5 projects, Guru supports 15, and Business supports 40. Each project tracks a separate website's SEO performance, keyword rankings, and site health — making it suitable for agencies managing multiple clients." },
      { q: "Is Semrush good for keyword research beginners?", a: "Semrush has a learning curve but the Keyword Magic Tool is one of the most intuitive keyword research interfaces available. Semrush Academy offers free certifications that walk through every feature. Most users feel productive within the first two weeks." },
      { q: "Does Semrush track social media performance?", a: "Yes — Semrush includes a Social Media Toolkit that lets you schedule posts, track engagement metrics, and analyse competitor social profiles. It is not as deep as a dedicated social media tool, but it is convenient to have everything in one platform." }
    ],
    alternatives: [
      { name: "Ahrefs", note: "The strongest direct alternative, with industry-leading backlink data, a powerful content explorer, and keyword research tools that rival Semrush. Best for teams that prioritize link building and content research over PPC and social features." },
      { name: "Moz Pro", note: "A more beginner-friendly SEO platform with a strong focus on link metrics and on-page optimization. The interface is easier to learn than Semrush but the feature set is narrower. Good for small teams new to SEO." },
      { name: "SpyFu", note: "A budget-friendly option focused almost entirely on competitor keyword and PPC research. Ideal if your primary need is to see what competitors are ranking for and bidding on without paying for a full SEO suite." }
    ],
    relatedComparisons: ["semrush-vs-surfer"],
    relatedReviews: ["surfer-review", "writesonic-review"]
  },

  "hostinger-ai-website-builder-review": {
    featureDescriptions: {
      "AI Site Generator from text description": "Type a 2–3 sentence description of your business and Hostinger's AI generates a complete, multi-page website in under two minutes — including copy, images, layout, and navigation. It is the fastest path from zero to a live website currently available.",
      "Free Domain & SSL": "All annual Hostinger plans include a free custom domain for the first year and a free SSL certificate. This all-in-one pricing makes the true cost significantly lower than platforms that charge separately for each item.",
      "Mobile-Optimized Templates": "Every Hostinger template is built mobile-first, ensuring your site looks professional on phones and tablets without any extra configuration. Mobile performance directly impacts Google ranking position.",
      "E-commerce Ready": "Hostinger's website builder supports basic online stores — add products, accept payments, and manage orders. Suitable for small product catalogs; larger stores benefit from a dedicated platform like Shopify.",
      "Fast Global CDN": "Hostinger runs one of the fastest shared hosting networks globally, with data centers across Europe, Asia, and the Americas. Sites load quickly for visitors regardless of their location.",
      "Built-in SEO Tools": "Hostinger includes a built-in SEO toolkit covering meta titles, descriptions, sitemaps, and Google Search Console integration — everything you need to get your site indexed and ranking."
    },
    useCasesDetail: "Hostinger AI Website Builder is ideal for small business owners, freelancers, local service providers, and first-time website builders who need a professional site live within hours. It is particularly well-suited for restaurant websites, local service business pages, portfolio sites, and simple landing pages for lead generation campaigns. The AI generation feature eliminates the need for any design experience — the platform handles layout, copywriting suggestions, and imagery selection automatically. Freelancers launching personal brands and solo founders validating a business idea find Hostinger's combination of speed, price, and quality exceptional compared to more complex alternatives.",
    faqs: [
      { q: "Can I use my existing domain with Hostinger?", a: "Yes — connect any domain you already own by updating your DNS records to point to Hostinger's servers. The process takes about 10 minutes and Hostinger provides clear, step-by-step instructions for every major domain registrar." },
      { q: "Does Hostinger include business email?", a: "Business email is available as a paid add-on through Hostinger, priced separately from your hosting plan. You can also integrate Google Workspace for professional @yourdomain.com email addresses. Basic webmail is included on some plans." },
      { q: "Is Hostinger good for e-commerce?", a: "Hostinger handles basic online stores well for small product catalogs — typically fewer than 50 products. For a serious e-commerce operation with advanced inventory management, multi-channel selling, and payment gateway flexibility, Shopify is the stronger choice." },
      { q: "How fast is Hostinger's website hosting?", a: "Hostinger consistently ranks among the fastest shared hosting providers in independent speed tests. Its LiteSpeed servers and built-in caching typically deliver load times under one second for optimized sites, which is excellent for SEO and user experience." },
      { q: "Does Hostinger offer a money-back guarantee?", a: "Yes — Hostinger offers a 30-day money-back guarantee on most hosting plans. If you are not satisfied within the first 30 days, you can request a full refund through their support team." },
      { q: "Can Hostinger host WordPress sites?", a: "Yes — Hostinger is one of the best-value WordPress hosting providers available. Their Business and Cloud plans include managed WordPress features, automatic updates, and a one-click WordPress installer that has your site running in minutes." }
    ],
    alternatives: [
      { name: "Wix", note: "Offers significantly more design flexibility and the largest app marketplace among website builders. Better for businesses that need a custom, feature-rich website. Starts higher in price than Hostinger." },
      { name: "Squarespace", note: "Produces some of the most visually polished websites of any builder, with award-winning templates. Better suited for photographers, designers, and creative professionals than service businesses." },
      { name: "GoDaddy Website Builder", note: "A simple, quick-launch alternative with solid local business marketing tools. Less AI-powered than Hostinger but backed by strong phone support and a familiar brand." }
    ],
    relatedComparisons: ["hostinger-ai-vs-wix-ai"],
    relatedReviews: ["wix-ai-website-builder-review", "shopify-review"]
  },

  "wix-ai-website-builder-review": {
    featureDescriptions: {
      "Drag-and-Drop Editor": "Wix's editor gives you pixel-level control over your website layout — move any element anywhere on the page, resize it precisely, and layer content freely. It offers more design freedom than any other mainstream website builder.",
      "Wix ADI (AI Design Intelligence)": "Wix ADI generates a complete, personalized website based on your answers to a few questions. It is faster than the manual editor and an excellent starting point that you can then customize in full.",
      "500+ App Marketplace": "Wix's app marketplace has over 500 integrations covering booking systems, CRMs, event management, social feeds, and more. It is the largest app ecosystem among mainstream website builders.",
      "Wix Bookings & Payments": "Wix has a built-in booking system for service businesses — schedule appointments, collect payments, send automated reminders, and manage staff calendars without a third-party plugin.",
      "SEO Wiz Tool": "Wix's SEO Wiz creates a personalized SEO action plan based on your business and target keywords. It guides you through every on-page optimization step in plain language, making SEO accessible to non-experts.",
      "Mobile App Builder": "The Wix Owner mobile app lets you manage your website, respond to inquiries, view analytics, and update content directly from your smartphone — useful for business owners who are rarely at a desk."
    },
    useCasesDetail: "Wix serves an exceptionally broad range of use cases, from simple personal websites to complex multi-function business platforms. Restaurants use it for menus, gallery pages, and reservation forms. Service businesses use Wix Bookings for appointment scheduling and payment collection. Creative professionals and photographers use it as a portfolio and client inquiry platform. Small online retailers use Wix's e-commerce features for simple product catalogs. Membership-based businesses use Wix's members area for gated content and subscriber management. Event businesses use it to sell tickets and manage attendee information.",
    faqs: [
      { q: "Can I change my Wix template after publishing?", a: "Yes, but your content will not automatically transfer to the new template — you will need to recreate your pages in the new design. For this reason, it is best to choose the right template before adding significant content to your site." },
      { q: "Does Wix support custom code?", a: "Yes — Wix's Velo developer platform lets you add custom JavaScript, connect to external APIs and databases, and build more complex functionality well beyond standard website builder features." },
      { q: "How does Wix ADI differ from the standard editor?", a: "Wix ADI generates a complete site automatically from a short questionnaire — excellent for speed. The standard Wix editor gives full manual control over every element and is more powerful for customization. Most users start with ADI and then customize further." },
      { q: "Is Wix free to use?", a: "Wix has a free plan that lets you build and publish a website, but it will show a Wix subdomain (yourname.wixsite.com) and display Wix branding. Paid plans from $17/month include a custom domain, no Wix ads, and additional storage and features." },
      { q: "Can I export my Wix website to another platform?", a: "No — Wix uses a proprietary platform and does not allow you to export your website files. This is an important consideration if you think you may want to migrate to WordPress or another CMS in the future." },
      { q: "Is Wix good for blogging?", a: "Wix has a solid built-in blog with categories, tags, RSS feeds, and member comment areas. It is a capable blogging platform for small businesses, though dedicated bloggers who need granular control over SEO and content structure often prefer WordPress." },
      { q: "Does Wix help with Google ranking?", a: "Yes — Wix has significantly improved its SEO capabilities in recent years. The SEO Wiz tool, structured data support, fast CDN, and Core Web Vitals optimization make Wix a viable choice for businesses that care about organic search traffic." }
    ],
    alternatives: [
      { name: "Hostinger AI Website Builder", note: "Significantly cheaper and faster to get a basic site live, thanks to its AI generator. Less design flexibility and a smaller app ecosystem than Wix, but excellent value for simple business websites and local service pages." },
      { name: "Squarespace", note: "Produces more visually refined, template-constrained websites. Better for photographers, designers, and lifestyle brands than the broad use cases Wix serves. Less customizable but easier to keep looking polished." },
      { name: "Webflow", note: "Significantly more powerful for custom design and animation. Aimed at professional web designers who need complete CSS-level control. Steep learning curve — not suitable for non-technical users." }
    ],
    relatedComparisons: ["hostinger-ai-vs-wix-ai", "shopify-vs-wix"],
    relatedReviews: ["hostinger-ai-website-builder-review", "shopify-review"]
  },

  "shopify-review": {
    featureDescriptions: {
      "Complete E-commerce Engine": "Shopify is built from the ground up for selling — every feature, from product pages to checkout to post-purchase flows, is optimized for conversion and ease of management. It handles everything from a single SKU to a catalog of thousands.",
      "8,000+ App Store": "Shopify's app store has over 8,000 apps covering every aspect of e-commerce — reviews, upsells, subscriptions, loyalty programs, shipping automation, and more. Almost any functionality you need has a purpose-built app.",
      "Multi-Channel Selling (TikTok, Instagram, Amazon)": "Sell on TikTok Shop, Instagram, Facebook, Amazon, eBay, and Pinterest — all managed from one Shopify dashboard with inventory and orders synced automatically across every channel.",
      "Built-in Payment Processing": "Shopify Payments eliminates third-party transaction fees and supports all major credit cards, Apple Pay, Google Pay, and buy-now-pay-later options like Klarna and Afterpay.",
      "Inventory & Shipping Management": "Manage inventory across multiple locations, set automatic reorder points, and create complex shipping rules. Shopify integrates with UPS, FedEx, USPS, and DHL for real-time carrier rates.",
      "Shopify Analytics": "Real-time dashboards covering sales performance, customer lifetime value, conversion rates, marketing attribution, and inventory forecasting. Reports become more powerful as your store data accumulates."
    },
    useCasesDetail: "Shopify is the definitive platform for any business with physical or digital products to sell online. It handles the full range — from a solo creator selling a single digital download to a multi-location retail brand managing thousands of SKUs across multiple warehouse locations. Key use cases include: direct-to-consumer (DTC) product brands building a premium customer experience, Shopify dropshipping stores that fulfil orders directly from suppliers, local brick-and-mortar retailers adding an online channel, subscription box businesses with recurring billing, and multi-channel sellers syncing inventory across their own site, Amazon, Instagram, and TikTok. Shopify's combination of reliability, scalability, and app ecosystem makes it the default choice for serious e-commerce businesses at every stage.",
    faqs: [
      { q: "Does Shopify charge transaction fees?", a: "Only if you use a third-party payment processor. Using Shopify Payments — Shopify's built-in payment system, available in most countries — eliminates all transaction fees. Third-party processors incur fees ranging from 0.5% to 2% depending on your Shopify plan." },
      { q: "Can I sell digital products on Shopify?", a: "Yes — Shopify supports digital downloads like PDFs, software, templates, music, and video using Shopify's built-in digital downloads app. For more complex digital product delivery, apps like Sky Pilot handle file access and licensing." },
      { q: "Is there a free Shopify plan?", a: "There is no ongoing free plan, but Shopify offers a 3-day free trial with no credit card required. Shopify frequently runs a $1/month promotional offer for the first three months. The Starter plan for very simple selling starts at $5/month." },
      { q: "How many products can I list on Shopify?", a: "All Shopify plans support unlimited product listings. There are no product limits or extra charges for expanding your catalog — you only pay more as you upgrade plans for features like lower transaction fees, staff accounts, and analytics." },
      { q: "Can I use Shopify for dropshipping?", a: "Yes — Shopify is the most popular platform for dropshipping. It integrates natively with DSers for AliExpress sourcing, and the Shopify App Store has dozens of dropshipping supplier apps including Spocket, Zendrop, and AutoDS." },
      { q: "Does Shopify work for international selling?", a: "Yes — Shopify Markets lets you sell to customers in multiple countries with local currency pricing, translated storefronts, and local payment methods. Shopify supports over 175 countries and more than 130 currencies." }
    ],
    alternatives: [
      { name: "WooCommerce", note: "A free, open-source plugin for WordPress that gives you total control over your store's code and hosting. Highly customizable but requires technical knowledge to set up and maintain. Best for developers or businesses with IT support." },
      { name: "BigCommerce", note: "An enterprise-grade Shopify alternative with no transaction fees on any plan and more built-in features. Better for large catalogs and B2B selling. Less app ecosystem depth than Shopify." },
      { name: "Wix", note: "A better fit for service businesses or small retailers with simple needs. E-commerce is a secondary feature in Wix rather than its core focus, so it lacks the depth of inventory management, shipping rules, and multi-channel integration that Shopify provides." }
    ],
    relatedComparisons: ["shopify-vs-wix"],
    relatedReviews: ["wix-ai-website-builder-review", "tidio-review"]
  },

  "tidio-review": {
    featureDescriptions: {
      "Lyro AI Chatbot (resolves 70% of queries)": "Tidio's Lyro AI uses your website content and custom knowledge base to automatically resolve common customer questions without pre-built flows. Most businesses achieve a 60–80% automated resolution rate within the first month of setup.",
      "Live Chat with Visitor Tracking": "See who is on your website in real time — which pages they are visiting, how they arrived, and how long they have been browsing. Use this to proactively start conversations with high-intent visitors before they leave.",
      "Shopify & WooCommerce Integration": "Tidio's native e-commerce integrations give your chatbot access to real-time order status, product details, and cart data — so customers get shipping updates and product answers without any human involvement.",
      "Email & Messenger Integration": "Manage email inquiries and Facebook Messenger conversations alongside live chat from a single unified inbox. No more switching between platforms to keep up with customer messages.",
      "Chatbot Flow Builder": "Build visual chatbot conversation flows with a drag-and-drop builder — no coding required. Create flows for FAQs, lead generation, appointment booking, and post-purchase support.",
      "Analytics Dashboard": "Track bot resolution rate, average response time, agent performance, and customer satisfaction scores. Use these metrics to identify the highest-value improvements to your automation over time."
    },
    useCasesDetail: "Tidio is used most heavily by e-commerce businesses — particularly Shopify stores — to automate common customer support queries: order status, shipping timelines, return policies, and product questions. Service businesses use it to capture and qualify leads during off-hours so no inquiry goes unanswered. SaaS companies use Tidio to guide new users through onboarding and reduce early churn by answering product questions instantly. Marketing agencies embed Tidio on client landing pages to boost lead conversion rates. Any business that receives high volumes of repetitive questions via chat, email, or Messenger sees an immediate reduction in support workload after deploying Tidio.",
    faqs: [
      { q: "How many conversations does Tidio's free plan allow?", a: "The free plan allows up to 50 Lyro AI conversations per month, which is enough to test the automation quality. Paid plans start at $29/month and include significantly higher conversation limits alongside additional features like advanced analytics and priority support." },
      { q: "Does Tidio integrate with Shopify?", a: "Yes — Tidio has a native Shopify integration that provides your chatbot with real-time access to order status, product catalog, and cart data. It consistently ranks as one of the most effective customer support solutions specifically for Shopify merchants." },
      { q: "Can Tidio replace a full customer support team?", a: "For common, predictable questions, Tidio's AI typically handles 60–80% of conversations automatically. Complex issues and nuanced complaints still benefit from human review. Think of Tidio as multiplying the capacity of your existing team, not eliminating it." },
      { q: "Does Tidio work with email marketing tools?", a: "Yes — Tidio integrates with Mailchimp, Klaviyo, ActiveCampaign, and other major email platforms. You can automatically add chat leads to your email lists and trigger flows based on chat interactions." },
      { q: "Is there a Tidio mobile app?", a: "Yes — Tidio has a mobile app for iOS and Android that lets you respond to live chat conversations and manage your inbox from anywhere. Useful for small business owners who handle support themselves while away from their desk." },
      { q: "How does Lyro AI learn and improve?", a: "Lyro is trained on your website content and a custom Q&A knowledge base you manage. You can add, edit, and remove knowledge entries at any time. The more thorough your knowledge base, the higher Lyro's resolution rate becomes." }
    ],
    alternatives: [
      { name: "Intercom", note: "A significantly more powerful platform for mid-market and enterprise businesses, with advanced customer segmentation, lifecycle messaging, and deep product analytics. Far more expensive than Tidio — typically not cost-effective for small businesses." },
      { name: "Zendesk Chat", note: "Enterprise-grade support infrastructure with a mature ticketing system, complex routing rules, and extensive reporting. Better suited for large support teams managing thousands of tickets per week. Overkill for most small businesses." },
      { name: "LiveChat", note: "A clean, well-designed live chat solution with strong third-party integrations and reliable performance. Less AI automation than Tidio's Lyro chatbot but highly polished for businesses that prefer human-led chat with chat routing and supervision tools." }
    ],
    relatedComparisons: ["tidio-vs-intercom"],
    relatedReviews: ["shopify-review", "jasper-review"]
  },

  "jasper-review": {
    featureDescriptions: {
      "Brand Voice Training": "Jasper's Brand Voice feature trains the AI on your existing content — website copy, blog posts, brand guidelines — so it learns your specific tone, style, and terminology. Every piece of content it generates sounds like it came from your brand.",
      "Long-Form Document Editor": "Jasper's document editor handles long-form content like blog posts, white papers, and email sequences. Generate full drafts, expand specific sections, and iterate rapidly without switching between tools.",
      "50+ Content Templates": "Over 50 purpose-built templates for every marketing content type — blog intros, Facebook ads, product descriptions, email subject lines, video scripts, LinkedIn posts, and more. Each template is optimized for its format.",
      "Team Collaboration & Workflows": "Multiple team members can work on documents simultaneously, leave comments, and follow approval workflows — making Jasper particularly valuable for marketing agencies managing multiple brand accounts.",
      "Jasper Chat (AI assistant)": "Jasper Chat is a conversational AI assistant for brainstorming, research, brief writing, and quick copy tasks — similar to ChatGPT but built specifically for marketing use cases.",
      "30+ Language Support": "Generate content in over 30 languages with the same brand voice consistency as English-language output. Essential for businesses operating in multiple international markets."
    },
    useCasesDetail: "Jasper is primarily used by marketing teams, content agencies, and brand managers who need high-quality, on-brand content at scale. Content marketing teams use it to produce SEO blog posts, social media copy, and email sequences faster than hiring additional writers. Agencies use Brand Voice to maintain tonal consistency across dozens of client accounts without style drift. E-commerce businesses use Jasper to write product descriptions at scale — generating hundreds of unique, brand-consistent descriptions in hours. Social media managers batch-produce weeks of posts in a single session. Copywriters use it to overcome writer's block and generate multiple angles on a campaign concept before refining by hand.",
    faqs: [
      { q: "Does Jasper check for plagiarism?", a: "Jasper does not include a built-in plagiarism checker. Its AI-generated output is original content, but it is good practice to run any content through a tool like Copyscape before publishing — particularly for client work or academic contexts." },
      { q: "Can Jasper write in my brand's voice?", a: "Yes — this is one of Jasper's standout differentiators. The Brand Voice tool analyzes your existing content to learn your tone, vocabulary, and style preferences. Most users report a significant improvement in output quality and on-brand consistency after setting up Brand Voice properly." },
      { q: "Is Jasper better than ChatGPT for marketing content?", a: "For marketing-specific tasks, yes. Jasper has purpose-built templates, Brand Voice, team collaboration features, and a workflow designed for professional marketing output. ChatGPT is more general-purpose — it can produce marketing content but requires more prompting and lacks Jasper's brand consistency features." },
      { q: "How many words can Jasper generate per month?", a: "Jasper's Creator plan at $49/month includes unlimited word generation. Earlier word-credit limits have been replaced with unlimited generation across all current paid plans, making it easier to budget for heavy content production." },
      { q: "Does Jasper integrate with Surfer SEO?", a: "Yes — Jasper integrates with Surfer SEO for real-time content scoring while you write. This Jasper plus Surfer combination is one of the most popular workflows for producing content that is both high-quality and search-optimized simultaneously." },
      { q: "Does Jasper offer a free trial?", a: "Jasper offers a 7-day free trial with full access to Creator plan features. No credit card is required to start the trial, making it risk-free to test Brand Voice, document editing, and template quality before committing." }
    ],
    alternatives: [
      { name: "Writesonic", note: "A more affordable AI writing alternative with web-connected research through Chatsonic. Produces good content at a lower price point, though Jasper's Brand Voice and team workflow features remain more polished for agency and enterprise use." },
      { name: "Copy.ai", note: "A beginner-friendly tool with solid short-form copy templates and an easy interface. Better for simple, quick copy tasks than long-form content strategy. Lacks Jasper's Brand Voice training and team collaboration depth." },
      { name: "Rytr", note: "An extremely budget-friendly writing assistant starting at just a few dollars per month. Good for solopreneurs and freelancers with modest content needs. Output quality does not reach Jasper's standard for professional brand content." }
    ],
    relatedComparisons: ["writesonic-vs-jasper", "jasper-vs-grammarly"],
    relatedReviews: ["writesonic-review", "grammarly-review"]
  },

  "grammarly-review": {
    featureDescriptions: {
      "Real-Time Grammar & Spell Check": "Grammarly catches grammar errors, spelling mistakes, and punctuation issues as you type — across every platform you use, from Gmail and Google Docs to LinkedIn and your CRM. Corrections are instant and consistently accurate.",
      "Style & Clarity Suggestions": "Beyond grammar, Grammarly suggests ways to make your writing clearer, more concise, and more engaging. It flags wordy sentences, passive voice overuse, and confusing phrasing — the issues that make professional writing feel weak.",
      "Tone Detection": "Grammarly analyzes the tone of your writing and alerts you when it comes across differently than intended — too formal, too casual, too direct, or potentially offensive. Invaluable for important client and executive communications.",
      "Plagiarism Checker (Premium)": "Grammarly Premium includes a plagiarism checker comparing your text against billions of web pages. Useful for verifying AI-generated content is unique before publishing.",
      "Browser Extension (works everywhere)": "Grammarly's browser extension improves your writing everywhere you type online — email, social media, web forms, CRMs, and project management tools. One of the most universally useful browser extensions for any professional.",
      "Team Style Guides (Business plan)": "The Business plan lets teams create shared style guides — custom rules that enforce your brand's preferred terminology, tone, and formatting guidelines across every team member's writing automatically."
    },
    useCasesDetail: "Grammarly is used by virtually every type of professional who communicates in writing — which covers almost every knowledge worker. Sales teams polish cold emails and follow-ups before sending to increase reply rates. Customer support agents keep responses professional, clear, and on-brand across high volumes of tickets. Content marketers ensure blog posts and social copy are error-free before publication. Executives review proposals and presentations with greater confidence. Non-native English speakers use Grammarly to significantly elevate the quality of their professional communications, reducing the cognitive overhead of writing in a second language while building stronger writing skills over time.",
    faqs: [
      { q: "Does Grammarly work in Microsoft Word?", a: "Yes — Grammarly's desktop app integrates directly with Microsoft Word on both Windows and Mac, providing real-time suggestions within your document. It also works in Outlook and most other Microsoft Office applications." },
      { q: "Is Grammarly safe to use with confidential documents?", a: "Grammarly's Enterprise plan includes enhanced data privacy controls and admin-managed security policies. The standard Premium plan is appropriate for most professional use. For highly sensitive legal or medical documents, review Grammarly's data processing agreement for your jurisdiction." },
      { q: "Can Grammarly detect AI-generated text?", a: "Grammarly does not include a dedicated AI content detector. Its purpose is improving human writing quality. For AI detection specifically, use a dedicated tool such as Originality.ai, GPTZero, or Copyleaks." },
      { q: "Is Grammarly free to use?", a: "Yes — Grammarly has a generous free plan that includes basic grammar and spelling correction across all platforms. The Premium plan ($12/month billed annually) adds clarity suggestions, tone detection, full plagiarism checking, and advanced style recommendations." },
      { q: "Does Grammarly work on mobile?", a: "Yes — Grammarly has a mobile keyboard app for iOS and Android that adds writing suggestions across all apps on your phone, including email clients, messaging apps, and social media platforms." },
      { q: "Can Grammarly improve non-native English writing?", a: "Yes — Grammarly is particularly valuable for non-native English speakers. It explains the reasoning behind each correction, which helps writers understand grammatical patterns and improve their English competency over time, not just fix individual mistakes." },
      { q: "Does Grammarly offer team plans?", a: "Yes — Grammarly Business supports teams of 3 or more users with centralized billing, shared style guides, brand tone settings, and admin controls for managing writing consistency across an entire organization." }
    ],
    alternatives: [
      { name: "ProWritingAid", note: "A deeper writing analysis tool particularly popular with authors, novelists, and long-form writers. Produces more detailed style reports than Grammarly and offers lifetime pricing. Less polished for quick professional writing in browser contexts." },
      { name: "Hemingway Editor", note: "A free, simple tool focused on readability and bold, clear writing. Highlights overly complex sentences and excessive adverb use. No real-time grammar correction — best used as a standalone review step, not a live assistant." },
      { name: "LanguageTool", note: "An open-source grammar and style checker with a free tier and good multilingual support across over 30 languages. A strong free alternative for non-English languages where Grammarly's coverage is thinner." }
    ],
    relatedComparisons: ["jasper-vs-grammarly"],
    relatedReviews: ["jasper-review", "writesonic-review"]
  },

  "surfer-review": {
    featureDescriptions: {
      "Content Editor with Real-Time NLP Scoring": "Surfer's Content Editor is its flagship feature. Paste in your draft and get a real-time content score with specific recommendations — which words and phrases to include, which topics to cover, and the ideal article length based on what is already ranking on page one.",
      "SERP Analyzer": "Surfer's SERP Analyzer breaks down the top-ranking pages for any keyword — their word counts, keyword usage patterns, heading structure, and backlink profiles. Benchmark your content against winners before writing a single word.",
      "Keyword Research Tool": "Surfer's keyword research tool shows volume, difficulty, and related topics for any seed keyword. Less comprehensive than Semrush but ideal for building content clusters within a specific niche.",
      "Topical Map Builder": "The Topical Map feature identifies every subtopic and supporting article you should write to build comprehensive topical authority in your niche — the foundation of modern Google ranking strategy.",
      "Google Docs & WordPress Integration": "Write and optimize content directly in Google Docs using the Surfer plugin, or publish from within the Surfer editor to WordPress with one click. These integrations fit seamlessly into existing content production workflows.",
      "Content Audit Tool": "Surfer's Content Audit analyzes your existing published pages and shows which have the highest optimization potential relative to their current rankings. Prioritize which articles to refresh for maximum traffic impact."
    },
    useCasesDetail: "Surfer SEO is the tool of choice for content marketing teams and SEO agencies whose primary goal is ranking blog posts and informational articles in Google. A standard Surfer workflow looks like this: identify a target keyword using Semrush or Ahrefs → open Surfer's Content Editor → write or paste a draft → optimize in real time based on the NLP score → publish when the score is in the recommended range. Agencies use Surfer to deliver consistently rankable content for clients at scale, removing the guesswork from on-page optimization. In-house marketing teams use the Content Audit to identify their highest-potential existing articles to refresh and re-rank.",
    faqs: [
      { q: "How long does it take to see ranking improvements after using Surfer?", a: "SEO results typically take 6–12 weeks after publishing optimized content. Lower-difficulty keywords can rank within a few weeks; competitive terms may take several months. Combining Surfer's on-page optimization with a strong backlink strategy accelerates results significantly." },
      { q: "Does Surfer SEO write content for me?", a: "Surfer's primary function is content optimization through its scoring editor, not content generation. Surfer does have an optional AI article writer add-on, but most professional teams pair Surfer's optimization with a dedicated AI writing tool like Jasper or Writesonic for the best results." },
      { q: "Does Surfer SEO work with WordPress?", a: "Yes — Surfer has a native WordPress plugin that gives you access to the Content Editor and lets you publish optimized content directly from WordPress. The Google Docs integration is equally popular for teams that prefer writing in Docs and then publishing." },
      { q: "Can I use Surfer SEO for free?", a: "Surfer does not offer a free plan, but it provides a 7-day money-back guarantee. If you want to try before committing, contact Surfer's sales team for a demo. Some features like the SERP Analyzer have a limited free preview." },
      { q: "What languages does Surfer support?", a: "Surfer SEO supports content optimization in over 70 languages. You can analyze SERPs and optimize content for any language where Google search data is available — making it a genuine option for international content teams." },
      { q: "Does Surfer help with link building?", a: "Surfer focuses entirely on on-page optimization and content structure. For backlink analysis and link building strategy, you need a separate tool like Semrush or Ahrefs. The most effective SEO strategy uses Surfer for on-page quality and a link analysis tool for off-page authority." }
    ],
    alternatives: [
      { name: "Clearscope", note: "An NLP-based content optimization tool with a particularly clean, editorial-friendly interface. Higher price point than Surfer and popular with enterprise content teams. Less feature-rich on the SEO planning side but excellent for pure content scoring." },
      { name: "MarketMuse", note: "An AI-powered content intelligence platform for large-scale content strategy and optimization. More comprehensive than Surfer for content planning and competitive gap analysis, but significantly more expensive. Aimed at enterprise marketing teams." },
      { name: "PageOptimizer Pro", note: "A budget-friendly on-page SEO optimization tool with a data-driven approach to content scoring. Less visually polished than Surfer but effective for solopreneurs and small agencies that need strong on-page guidance at a lower price point." }
    ],
    relatedComparisons: ["semrush-vs-surfer"],
    relatedReviews: ["semrush-review", "writesonic-review"]
  },

  "writesonic-review": {
    featureDescriptions: {
      "AI Article Writer with Web Search": "Writesonic's article writer pulls real-time web data to produce factually current articles on any topic. A significant advantage over tools relying only on static training data — particularly valuable for fast-moving industries and news-adjacent topics.",
      "Chatsonic (AI Chat with real-time data)": "Chatsonic is Writesonic's AI chat assistant that can browse the web for current information — useful for research, current events, and up-to-date market analysis. Think of it as a web-connected alternative to ChatGPT.",
      "50+ Writing Templates": "Over 50 templates for every major marketing format — blog posts, Facebook ads, product descriptions, cold emails, landing pages, YouTube scripts, and more. Each template is tuned for its specific format and intended audience.",
      "Surfer SEO Integration": "Writesonic connects directly with Surfer SEO, letting you generate a first draft and then immediately optimize it for search without leaving either platform. This makes the Writesonic + Surfer workflow one of the most powerful content production pipelines available.",
      "Landing Page Builder": "Generate complete landing page copy from a product description — headline, subheadline, feature bullets, benefits, social proof, and CTA. Quickly produce multiple landing page variants for A/B testing.",
      "AI Image Generation": "Writesonic includes Photosonic, an AI image generator, in its plans. Create custom blog illustrations, social media graphics, and featured images without needing a separate image creation tool."
    },
    useCasesDetail: "Writesonic is used by solo content creators, marketing managers, and startup teams that need to produce more content without proportionally growing their budget. Common workflows include: generating first-draft blog posts that human writers edit and polish to publication standard, producing social media captions for an entire week's content calendar in a single session, creating multiple email subject line variations for A/B testing, and generating product descriptions for growing e-commerce catalogs. The Chatsonic feature is particularly useful for topics requiring current information — news commentary, trend analysis, and market updates — where static AI tools fall short.",
    faqs: [
      { q: "Is Writesonic's AI-generated content accurate?", a: "Chatsonic's web-connected mode produces more factually current content than static AI tools, but always review output for accuracy before publishing. AI tools occasionally produce incorrect or outdated information, particularly for niche topics requiring specialist knowledge." },
      { q: "Can Writesonic optimize content for SEO?", a: "Yes — Writesonic integrates directly with Surfer SEO for real-time content scoring. You can also improve SEO by including target keywords in your prompts and using Writesonic's keyword-focused templates to guide the AI toward more naturally optimized output." },
      { q: "How does Writesonic compare to ChatGPT?", a: "Writesonic is purpose-built for marketing content, with templates, tone controls, Surfer SEO integration, and brand prompting. ChatGPT is more general-purpose. For producing polished, publication-ready marketing content without extensive manual prompting, Writesonic delivers better results with less effort." },
      { q: "Does Writesonic have a free plan?", a: "Yes — Writesonic offers a free plan with limited word credits per month, enough to evaluate output quality and test templates. Paid plans start at $16/month (billed annually) for more generous word limits and access to GPT-4-powered models." },
      { q: "Can Writesonic write in multiple languages?", a: "Yes — Writesonic supports content generation in over 25 languages. Output quality is strongest in English but generally acceptable for major European and Asian languages. Chatsonic's web search works across all supported languages." },
      { q: "What is the difference between Writesonic and Chatsonic?", a: "Writesonic refers to the broader platform — the article writer, templates, and landing page tools. Chatsonic is the AI chat interface within Writesonic that can browse the web in real time, similar to ChatGPT with web access. Both are included in paid Writesonic plans." }
    ],
    alternatives: [
      { name: "Jasper", note: "More premium output quality with industry-leading Brand Voice training and polished team collaboration features. Better suited for agencies and enterprise marketing teams managing multiple brands. Starts at a higher price point than Writesonic." },
      { name: "Copy.ai", note: "A beginner-friendly alternative with a clean interface and a solid library of short-form copy templates. Better for quick, simple copy tasks. Less powerful than Writesonic for long-form article writing and research-backed content." },
      { name: "Rytr", note: "An extremely budget-friendly AI writing assistant starting at just a few dollars per month. A reasonable option for solopreneurs with light content needs. Output quality is noticeably below Writesonic's standard for professional marketing content." }
    ],
    relatedComparisons: ["writesonic-vs-jasper"],
    relatedReviews: ["jasper-review", "surfer-review"]
  },

  "pictory-review": {
    featureDescriptions: {
      "Script to Video (AI-powered)": "Paste any script into Pictory and it automatically selects matching stock footage, adds text overlays, and assembles a complete branded video. The entire process — from pasted script to finished video — takes under 15 minutes.",
      "Article to Video Converter": "Pictory converts any blog post URL or article into a video automatically. One of the fastest ways to repurpose your existing content library into video format for social media and YouTube.",
      "Automatic Captioning": "Pictory generates captions from your script or audio automatically. Captions are critical — 85% of social media video is watched without sound. Pictory's captions are accurate and fully editable before export.",
      "Brand Templates & Logo": "Upload your logo, set your brand colors, and save custom intros and outros. Pictory applies these automatically to every video you create, ensuring brand consistency across your entire video output.",
      "Stock Video Library (Millions of clips)": "Access to millions of royalty-free stock video clips and images. The AI selects relevant footage based on your script keywords — manually replace any clip that does not fit your message.",
      "Multi-Format Export (Square, Vertical, Widescreen)": "Export in any format with one click: widescreen (16:9) for YouTube and LinkedIn, square (1:1) for Instagram, or vertical (9:16) for Reels, TikTok, and YouTube Shorts. One creation session produces assets for every platform."
    },
    useCasesDetail: "Pictory is used primarily by content marketers, coaches, online educators, and YouTube creators who want to add video to their content mix without filming, editing software skills, or a production team. The most popular use case is converting existing blog posts into YouTube videos or LinkedIn video posts to squeeze additional reach from content that already exists. Online course creators use Pictory to produce module intro videos and social media promotional clips. Marketing teams turn webinar recordings into short highlight clips for promotion. Social media managers use it to maintain a consistent stream of video content across Reels, TikTok, and YouTube Shorts without a video production workflow.",
    faqs: [
      { q: "Do I need video editing skills to use Pictory?", a: "No — Pictory is designed specifically for users with zero video editing experience. The interface is entirely drag-and-drop, and the AI handles stock footage selection, timing, and caption generation automatically. Most users produce their first completed video within an hour of signing up." },
      { q: "What video formats does Pictory export?", a: "Pictory exports MP4 files in full HD (1080p) in three aspect ratios: widescreen (16:9) for YouTube and LinkedIn, square (1:1) for Instagram and Facebook, and vertical (9:16) for Reels, TikTok, and YouTube Shorts." },
      { q: "Can I use my own footage in Pictory?", a: "Yes — in addition to Pictory's stock library, you can upload your own photos and video clips. Custom footage makes your videos more distinctive and authentic, and Pictory integrates it alongside stock assets seamlessly." },
      { q: "How long can videos be in Pictory?", a: "Pictory supports videos up to 3 hours on higher-tier plans. The Standard plan supports up to 10 minutes per video. For most social media and marketing use cases — clips, explainers, webinar highlights — the Standard plan is sufficient." },
      { q: "Does Pictory add watermarks to videos?", a: "Free trial videos include a Pictory watermark. All paid plans remove the watermark and include full HD export without branding. The Starter plan at $19/month is the entry-level paid plan with watermark-free exports." },
      { q: "Can I add voiceover narration in Pictory?", a: "Yes — Pictory supports text-to-speech voiceover in multiple AI voice options, including various accents and speaking styles. You can also upload your own recorded audio as a custom voiceover for a more personal touch." }
    ],
    alternatives: [
      { name: "Lumen5", note: "A similar blog-to-video platform with a slightly different AI approach to footage selection and text overlay styling. A solid alternative if you prefer Lumen5's template aesthetic. Generally comparable in price to Pictory." },
      { name: "InVideo", note: "Offers more template variety and a more capable manual editor than Pictory, giving you more control over the final output. Slightly higher learning curve but better for users who want to customize their videos beyond automated suggestions." },
      { name: "Synthesia", note: "An AI avatar video platform that lets you create videos featuring a virtual AI presenter — no camera required. Premium pricing but impressive for businesses that want on-camera content without filming. A very different format from Pictory's footage-based approach." }
    ],
    relatedComparisons: [],
    relatedReviews: ["writesonic-review", "jasper-review"]
  }
};

// ─── Template ────────────────────────────────────────────────────────────────
export default function ReviewTemplate({ slug }: { slug: string }) {
  const { data: review, isLoading, error } = useReview(slug);

  if (isLoading) return <div className="p-24 text-center">Loading...</div>;
  if (error || !review) return <div className="p-24 text-center">Review not found.</div>;

  const extras = reviewExtras[slug];

  const relatedComps = (extras?.relatedComparisons ?? [])
    .map(s => comparisonsData[s]).filter(Boolean);
  const relatedRevs = (extras?.relatedReviews ?? [])
    .map(s => reviewsData[s]).filter(Boolean);

  return (
    <div className="pb-24 bg-white">
      <SEO title={`${review.name} Review 2026: Pricing, Features, Pros & Cons`} description={review.verdict} />

      {/* ── HERO ── */}
      <div className="bg-slate-900 text-white pt-16 pb-24 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs paths={[{ name: "Reviews", url: "/reviews" }, { name: `${review.name} Review` }]} />
          <div className="mt-8 flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-grow">
              <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                {review.name} Review (2026)
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed max-w-2xl mb-8">{review.verdict}</p>
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <RatingBadge rating={review.rating} />
                <span className="text-slate-400">|</span>
                <span className="text-slate-300 font-medium">Setup: {review.difficulty}</span>
                <span className="text-slate-400">|</span>
                <span className="text-slate-300 font-medium">{review.pricing}</span>
              </div>
              <Button as="a" href={review.affiliateUrl} target="_blank" rel="noopener noreferrer" variant="primary">
                Visit {review.name} Website <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* ── MAIN CONTENT ── */}
          <div className="lg:col-span-2 space-y-12">

            {/* Quick Verdict */}
            <Card className="p-8 shadow-lg">
              <h2 className="text-2xl font-bold mb-4">Quick Verdict</h2>
              <p className="text-slate-700 leading-relaxed text-lg mb-6">
                {review.verdict} Best suited for {review.bestFor.toLowerCase()}, it delivers strong ROI when properly integrated into your workflow.
              </p>
              <h3 className="font-bold text-slate-900 mb-3">Best Business Use Cases:</h3>
              <ul className="flex flex-wrap gap-2 mb-5">
                {review.useCases.map((uc, i) => (
                  <li key={i} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">{uc}</li>
                ))}
              </ul>
              {extras?.useCasesDetail && (
                <p className="text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-5">
                  {extras.useCasesDetail}
                </p>
              )}
            </Card>

            {/* CTA 1 — After Quick Verdict */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-primary/5 border border-primary/20 rounded-2xl px-6 py-5">
              <div>
                <p className="font-bold text-slate-900 text-lg">Ready to try {review.name}?</p>
                <p className="text-sm text-slate-500 mt-0.5">{review.pricing} · {review.difficulty} setup</p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <a href={review.affiliateUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-5 py-2.5 rounded-xl shadow-md shadow-primary/20 hover:bg-primary/90 hover:-translate-y-0.5 transition-all text-sm">
                  Start Free Trial <ArrowRight className="w-4 h-4" />
                </a>
                <a href={review.affiliateUrl} target="_blank" rel="noopener noreferrer"
                  className="text-sm font-medium text-primary hover:underline whitespace-nowrap">
                  Visit Official Site
                </a>
              </div>
            </div>

            {/* Product Screenshot Section */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Product Screenshots</h2>
                <a href={review.affiliateUrl} target="_blank" rel="noopener noreferrer"
                  className="text-sm text-primary flex items-center gap-1 hover:underline font-medium">
                  View Live <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <p className="text-slate-500 text-sm mb-5">
                A visual overview of the {review.name} interface, core features, and real workflow output.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="bg-slate-800 px-3.5 py-2.5 flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" /><div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" /><div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                    <span className="text-xs text-slate-400 ml-2 font-medium truncate">{review.name} — Dashboard</span>
                  </div>
                  <div className="bg-slate-50 p-4 h-44 flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-2 flex-shrink-0">
                      <div className="bg-primary/10 rounded-lg p-2.5"><div className="w-8 h-1.5 bg-primary/30 rounded mb-1.5" /><div className="text-primary font-bold text-base">4,921</div></div>
                      <div className="bg-green-50 border border-green-100 rounded-lg p-2.5"><div className="w-8 h-1.5 bg-green-300/50 rounded mb-1.5" /><div className="text-green-700 font-bold text-base">↑ 24%</div></div>
                    </div>
                    <div className="flex-grow bg-white rounded-lg border border-slate-200 p-2.5 flex items-end gap-1">
                      {[38, 62, 47, 78, 55, 88, 68, 74].map((h, i) => (<div key={i} className="flex-1 bg-primary/25 rounded-t" style={{ height: `${h}%` }} />))}
                    </div>
                  </div>
                  <div className="px-4 py-2.5 bg-white border-t border-slate-100 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-400" /><p className="text-xs font-medium text-slate-500">Dashboard Screenshot</p></div>
                </div>
                <div className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="bg-slate-800 px-3.5 py-2.5 flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" /><div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" /><div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                    <span className="text-xs text-slate-400 ml-2 font-medium truncate">{review.name} — Features</span>
                  </div>
                  <div className="bg-slate-50 p-3 h-44 flex gap-2.5">
                    <div className="w-20 bg-white rounded-lg border border-slate-200 p-2 flex flex-col gap-1 flex-shrink-0">
                      {["Home", "Tools", "Reports", "Settings"].map((item, i) => (<div key={item} className={`text-xs px-1.5 py-1 rounded font-medium ${i === 1 ? "bg-primary text-white" : "text-slate-400"}`}>{item}</div>))}
                    </div>
                    <div className="flex-grow bg-white rounded-lg border border-slate-200 p-2.5 flex flex-col gap-2 overflow-hidden">
                      <div className="h-1 w-20 bg-slate-200 rounded-full" />
                      {[85, 60, 75, 50, 90].map((w, i) => (<div key={i} className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-primary/40 flex-shrink-0" /><div className="h-1.5 bg-slate-100 rounded-full" style={{ width: `${w}%` }} /></div>))}
                      <div className="mt-auto bg-primary/10 rounded p-1.5 text-center"><div className="text-xs text-primary font-semibold">Active ✓</div></div>
                    </div>
                  </div>
                  <div className="px-4 py-2.5 bg-white border-t border-slate-100 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-400" /><p className="text-xs font-medium text-slate-500">Feature Interface</p></div>
                </div>
                <div className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="bg-slate-800 px-3.5 py-2.5 flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" /><div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" /><div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                    <span className="text-xs text-slate-400 ml-2 font-medium truncate">{review.name} — Output</span>
                  </div>
                  <div className="bg-slate-50 p-3 h-44 flex flex-col gap-2">
                    <div className="bg-white rounded-lg border border-slate-200 p-3 flex-grow flex flex-col gap-2">
                      <div className="flex items-center gap-2 mb-0.5"><div className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0"><div className="w-1.5 h-1.5 rounded-full bg-primary" /></div><div className="h-1.5 w-20 bg-slate-200 rounded-full" /></div>
                      {[100, 85, 92, 70, 78].map((w, i) => (<div key={i} className="h-1.5 bg-slate-100 rounded-full" style={{ width: `${w}%` }} />))}
                    </div>
                    <div className="bg-green-50 border border-green-100 rounded-xl p-2.5 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <div><div className="text-xs font-semibold text-green-800">Result Generated</div><div className="text-xs text-green-600">Output ready in 12s</div></div>
                    </div>
                  </div>
                  <div className="px-4 py-2.5 bg-white border-t border-slate-100 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-400" /><p className="text-xs font-medium text-slate-500">Example Use Case</p></div>
                </div>
              </div>
            </div>

            {/* Pros and Cons */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Pros and Cons</h2>
              <ProsConsList pros={review.pros} cons={review.cons} />
            </div>

            {/* Key Features */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Key Features Breakdown</h2>
              <div className="space-y-4">
                {review.features.map((feature, idx) => {
                  const description = extras?.featureDescriptions[feature]
                    ?? `${review.name}'s ${feature} is a core capability that helps businesses work more efficiently and effectively. This feature is well-implemented and consistently praised by users for its reliability in day-to-day operations.`;
                  return (
                    <div key={idx} className="flex items-start bg-slate-50 p-6 rounded-xl border border-border">
                      <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mr-4 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-lg mb-2">{feature}</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA 2 — Mid-page after Features */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-blue-700 p-8 text-white">
              <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-2">Limited-Time Offer</p>
                  <h3 className="text-2xl font-extrabold mb-1">Seen enough? Try {review.name} today.</h3>
                  <p className="text-blue-100 text-sm">{review.pricing} · No long-term commitment required</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                  <a href={review.affiliateUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-white text-primary font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors shadow-lg text-sm">
                    Try {review.name} Now <ArrowRight className="w-4 h-4" />
                  </a>
                  <a href={review.affiliateUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white font-semibold px-6 py-3 rounded-xl hover:border-white hover:bg-white/10 transition-all text-sm">
                    Visit Official Website
                  </a>
                </div>
              </div>
              <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/5 pointer-events-none" />
              <div className="absolute -right-4 -bottom-12 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
            </div>

            {/* Alternatives */}
            {extras?.alternatives && extras.alternatives.length > 0 && (
              <div>
                <h2 className="text-3xl font-bold mb-3">Alternatives to Consider</h2>
                <p className="text-slate-600 mb-6">
                  {review.name} is a strong choice for most businesses, but here are the best alternatives if it is not the right fit for your specific situation or budget:
                </p>
                <div className="space-y-4">
                  {extras.alternatives.map((alt, i) => (
                    <div key={i} className="flex items-start gap-4 p-5 bg-slate-50 rounded-xl border border-border">
                      <div className="w-10 h-10 bg-slate-200 rounded-xl flex items-center justify-center font-bold text-slate-600 flex-shrink-0">
                        {alt.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 mb-1">{alt.name}</p>
                        <p className="text-sm text-slate-600 leading-relaxed">{alt.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Resources — Internal Links */}
            {(relatedComps.length > 0 || relatedRevs.length > 0) && (
              <div>
                <h2 className="text-3xl font-bold mb-3">Related Resources</h2>
                <p className="text-slate-600 mb-6">
                  Explore comparisons and related tool reviews that can help you make a more informed decision.
                </p>

                {relatedComps.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Head-to-Head Comparisons</h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {relatedComps.map(comp => (
                        <Link key={comp.slug} href={`/${comp.slug}`}
                          className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-200 rounded-xl hover:border-primary/40 hover:bg-primary/5 transition-all group">
                          <GitCompareArrows className="w-4 h-4 text-primary flex-shrink-0" />
                          <div className="flex-grow min-w-0">
                            <p className="font-semibold text-slate-900 text-sm group-hover:text-primary transition-colors truncate">
                              {comp.toolA} vs {comp.toolB}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">Winner: {comp.winner}</p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary flex-shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {relatedRevs.length > 0 && (
                  <div>
                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Related Tool Reviews</h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {relatedRevs.map(rev => (
                        <Link key={rev.slug} href={`/${rev.slug}`}
                          className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-200 rounded-xl hover:border-primary/40 hover:bg-primary/5 transition-all group">
                          <BookOpen className="w-4 h-4 text-primary flex-shrink-0" />
                          <div className="flex-grow min-w-0">
                            <p className="font-semibold text-slate-900 text-sm group-hover:text-primary transition-colors truncate">
                              {rev.name} Review
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">⭐ {rev.rating}/5 · {rev.pricing}</p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary flex-shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* FAQ */}
            {extras?.faqs && extras.faqs.length > 0 && (
              <div>
                <h2 className="text-3xl font-bold mb-2">Frequently Asked Questions</h2>
                <p className="text-slate-600 mb-6">
                  Common questions about {review.name} answered by our editorial team.
                </p>
                <div className="space-y-3">
                  {extras.faqs.map((faq, i) => (
                    <details key={i} className="bg-slate-50 border border-slate-200 rounded-xl group overflow-hidden">
                      <summary className="font-semibold px-6 py-4 cursor-pointer hover:bg-slate-100 list-none flex justify-between items-center gap-4">
                        <span>{faq.q}</span>
                        <span className="text-slate-400 group-open:rotate-180 transition-transform text-xs flex-shrink-0">▼</span>
                      </summary>
                      <div className="px-6 pb-5 pt-3 text-slate-600 border-t border-slate-200 leading-relaxed text-sm">
                        {faq.a}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            )}

            {/* CTA 3 — Bottom */}
            <div className="rounded-2xl bg-slate-900 overflow-hidden">
              <div className="p-10 text-center">
                <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 uppercase tracking-wider">
                  Our Verdict: {review.rating}/5 — Recommended
                </div>
                <h2 className="text-3xl font-extrabold text-white mb-3">Start using {review.name} today</h2>
                <p className="text-slate-400 mb-2 max-w-lg mx-auto">
                  Visit the official site to see current pricing, claim a free trial, and explore every feature covered in this review.
                </p>
                <p className="text-slate-500 text-sm mb-8">{review.pricing}</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a href={review.affiliateUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-primary text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-primary/30 hover:bg-primary/90 hover:-translate-y-0.5 transition-all">
                    Try {review.name} Now <ArrowRight className="w-4 h-4" />
                  </a>
                  <a href={review.affiliateUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-white/10 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-white/15 border border-white/20 transition-all">
                    Visit Official Website
                  </a>
                </div>
                <p className="text-xs text-slate-600 mt-5">
                  Affiliate disclosure — we may earn a commission at no extra cost to you.
                </p>
              </div>
            </div>

          </div>

          {/* ── SIDEBAR ── */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="p-6 sticky top-28">
              <h3 className="font-bold text-lg mb-4">Bottom Line</h3>
              <div className="text-5xl font-extrabold text-slate-900 mb-1">{review.rating}</div>
              <div className="text-slate-500 text-sm mb-4">out of 5 — Editor Score</div>
              <div className="space-y-3 mb-6 border-t border-border pt-4">
                <div><p className="text-xs text-slate-500 mb-0.5">Best For</p><p className="text-sm font-semibold text-slate-900">{review.bestFor}</p></div>
                <div><p className="text-xs text-slate-500 mb-0.5">Starting Price</p><p className="text-sm font-semibold text-slate-900">{review.pricing}</p></div>
                <div><p className="text-xs text-slate-500 mb-0.5">Setup Difficulty</p><p className="text-sm font-semibold text-slate-900">{review.difficulty}</p></div>
              </div>
              <Button as="a" href={review.affiliateUrl} target="_blank" rel="noopener noreferrer" variant="primary" className="w-full mb-3">
                Get Started
              </Button>
              <Button as={Link} href="/comparisons" variant="outline" className="w-full text-sm">
                Compare Alternatives
              </Button>
            </Card>

            <Card className="p-5">
              <h4 className="font-bold mb-3 text-sm text-slate-700">Why We Recommend It</h4>
              <ul className="space-y-2">
                {review.pros.map((pro, i) => (
                  <li key={i} className="flex items-start text-xs text-slate-600 gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-green-500 flex-shrink-0 mt-0.5" />{pro}
                  </li>
                ))}
              </ul>
            </Card>

            {relatedRevs.length > 0 && (
              <Card className="p-5">
                <h4 className="font-bold mb-3 text-sm text-slate-700">Related Reviews</h4>
                <div className="space-y-2">
                  {relatedRevs.map(rev => (
                    <Link key={rev.slug} href={`/${rev.slug}`}
                      className="flex items-center justify-between text-sm py-2 border-b border-slate-100 last:border-0 hover:text-primary transition-colors group">
                      <span className="font-medium group-hover:text-primary">{rev.name}</span>
                      <span className="text-slate-400 text-xs">⭐ {rev.rating}</span>
                    </Link>
                  ))}
                </div>
              </Card>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
