export interface Tool {
  id: string;
  slug: string;
  name: string;
  category: string;
  rating: number;
  pricing: string;
  bestFor: string;
  pros: string[];
  cons: string[];
  description: string;
  overview: string;
  keyFeatures: string[];
  verdict: string;
  faq: { question: string; answer: string }[];
  color: string;
}

export const tools: Tool[] = [
  // ─── AI WEBSITE BUILDERS ─────────────────────────────────────────────────
  {
    id: "t1",
    slug: "durable-ai",
    name: "Durable AI",
    category: "AI Website Builders",
    rating: 4.5,
    pricing: "From $12/mo",
    bestFor: "Solopreneurs, local businesses",
    pros: ["Builds a full site in 30 seconds", "AI copy & images included", "Built-in CRM & invoicing", "Very beginner friendly"],
    cons: ["Limited design customization", "Not ideal for complex sites"],
    description: "AI website builder that generates a complete business website in under 30 seconds — no coding required.",
    overview: "Durable AI is the fastest website builder on the market. You enter your business name and category, and within 30 seconds you have a complete website with AI-written copy, placeholder images, and a contact form. It is designed specifically for service businesses and local trades.",
    keyFeatures: ["30-second website generation", "AI copywriting & image generation", "Built-in CRM", "Invoice & estimate tools", "Google Maps integration"],
    verdict: "If you need a professional online presence fast and don't care about deep customization, Durable is unmatched. Perfect for freelancers and local service businesses.",
    faq: [
      { question: "Can I use my own domain with Durable?", answer: "Yes, Durable supports custom domains on all paid plans." },
      { question: "Does Durable write the content for me?", answer: "Yes, it uses AI to generate business-specific copy automatically during setup." },
      { question: "Can I edit the AI-generated site?", answer: "Yes, you can edit all text, images, colors, and layout after generation." },
      { question: "Does it include e-commerce?", answer: "Durable has basic product listings; for a full store, Shopify is better." },
      { question: "Is there a free plan?", answer: "Durable offers a free trial with limited publishing capabilities." }
    ],
    color: "from-violet-500 to-purple-600"
  },
  {
    id: "t2",
    slug: "wix",
    name: "Wix",
    category: "AI Website Builders",
    rating: 4.6,
    pricing: "Free + paid from $17/mo",
    bestFor: "Small businesses, creatives, bloggers",
    pros: ["AI site builder (Wix ADI)", "Massive app marketplace", "500+ templates", "Free plan available"],
    cons: ["Free plan shows Wix ads", "Can't switch templates after publish"],
    description: "All-in-one website builder with AI design tools, hundreds of templates, and a huge app ecosystem.",
    overview: "Wix is one of the most popular website builders in the world, trusted by over 230 million users. Its AI-powered ADI (Artificial Design Intelligence) tool can build you a personalized website after asking a few questions. With hundreds of apps, you can add booking systems, online stores, memberships, and more.",
    keyFeatures: ["Wix ADI AI builder", "500+ designer-made templates", "Wix App Market (300+ apps)", "Built-in SEO tools", "E-commerce capabilities"],
    verdict: "Wix is the best all-rounder for small businesses that want design flexibility and a large ecosystem without hiring a developer.",
    faq: [
      { question: "Is Wix good for SEO?", answer: "Yes, Wix has significantly improved its SEO capabilities and includes tools like SEO Wiz to guide you." },
      { question: "Can I build an online store with Wix?", answer: "Yes, Wix has full e-commerce features available on Business plans." },
      { question: "Is Wix free forever?", answer: "Wix has a free plan but it shows ads and uses a Wix subdomain. Paid plans start at $17/mo." },
      { question: "Can I use Wix for a blog?", answer: "Yes, Wix has a robust blogging platform with comments, categories, and RSS." },
      { question: "What is Wix ADI?", answer: "Wix ADI is an AI tool that builds a customized website for you based on your answers to a few questions." }
    ],
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: "t3",
    slug: "squarespace",
    name: "Squarespace",
    category: "AI Website Builders",
    rating: 4.5,
    pricing: "From $16/mo",
    bestFor: "Creatives, portfolios, small e-commerce",
    pros: ["Best-in-class design quality", "All-in-one (hosting included)", "Good built-in SEO", "Excellent templates"],
    cons: ["Less flexible than Wix", "No free plan (only trial)", "Learning curve for beginners"],
    description: "Premium website builder known for stunning designs, ideal for creatives and brand-conscious businesses.",
    overview: "Squarespace is the go-to platform for anyone who wants a beautiful, polished website without needing a designer. Its templates are renowned for their quality, and recent AI tools including Blueprint AI and AI copywriting make it even easier to get started.",
    keyFeatures: ["Blueprint AI setup wizard", "AI text & image generation", "Award-winning templates", "Integrated e-commerce", "Squarespace Email Campaigns"],
    verdict: "If brand image is critical to your business — photographers, designers, restaurants, boutiques — Squarespace is the best choice for a premium online presence.",
    faq: [
      { question: "Is Squarespace better than Wix?", answer: "Squarespace wins on design quality; Wix wins on flexibility and price. Both are excellent." },
      { question: "Does Squarespace have a free plan?", answer: "No free plan, but there is a 14-day free trial." },
      { question: "Can I sell products on Squarespace?", answer: "Yes, all Squarespace plans include some e-commerce features. Commerce plans unlock full store functionality." },
      { question: "Is Squarespace good for blogging?", answer: "Yes, Squarespace has a capable blogging platform with scheduling, categories, and tags." },
      { question: "Does Squarespace include hosting?", answer: "Yes, hosting is included in every plan." }
    ],
    color: "from-slate-700 to-slate-900"
  },

  // ─── AI WRITING & CONTENT ────────────────────────────────────────────────
  {
    id: "t4",
    slug: "jasper",
    name: "Jasper",
    category: "AI Writing & Content",
    rating: 4.8,
    pricing: "From $39/mo",
    bestFor: "Marketing teams, content creators",
    pros: ["50+ proven templates", "Brand Voice training", "SEO mode with Surfer integration", "Team collaboration"],
    cons: ["Expensive for solopreneurs", "Outputs still need human editing"],
    description: "Premium AI writing assistant built specifically for marketing teams to produce high-converting copy at scale.",
    overview: "Jasper is the industry-leading AI writing tool for marketing professionals. Unlike general-purpose AI chatbots, Jasper is trained on best-performing marketing copy and offers specialized templates for ads, emails, landing pages, product descriptions, and blog posts.",
    keyFeatures: ["Brand Voice training", "50+ content templates", "Jasper Chat", "Browser extension", "Surfer SEO integration"],
    verdict: "For marketing teams or agencies producing high volumes of content, Jasper is worth every penny. For casual individual users, cheaper alternatives may suffice.",
    faq: [
      { question: "Is Jasper better than ChatGPT for marketing?", answer: "For marketing copy specifically, yes. Jasper's templates and Brand Voice produce more consistent, on-brand results." },
      { question: "Can Jasper write in multiple languages?", answer: "Yes, Jasper supports 30+ languages." },
      { question: "Is there a free trial?", answer: "Jasper offers a 7-day free trial." },
      { question: "Does Jasper integrate with WordPress?", answer: "Yes, via its browser extension." },
      { question: "What is Brand Voice in Jasper?", answer: "It analyzes your existing content and trains Jasper to match your unique tone and style." }
    ],
    color: "from-purple-500 to-indigo-600"
  },
  {
    id: "t5",
    slug: "copy-ai",
    name: "Copy.ai",
    category: "AI Writing & Content",
    rating: 4.5,
    pricing: "Free plan + paid from $36/mo",
    bestFor: "Startups, solo marketers, e-commerce",
    pros: ["Generous free plan", "80+ copywriting tools", "Workflow automation", "Multi-language support"],
    cons: ["Less refined than Jasper", "Long-form content can be inconsistent"],
    description: "AI copywriting tool with 80+ templates and a generous free plan — great for social media and short-form copy.",
    overview: "Copy.ai started as a pure copywriting tool and has evolved into a full Go-To-Market AI platform. It's particularly strong for generating social media captions, product descriptions, email subject lines, and ad copy in seconds.",
    keyFeatures: ["80+ copywriting tools", "Workflow automation", "Brand voice", "Chat mode", "Team workspaces"],
    verdict: "Copy.ai's generous free plan makes it the best entry point for small businesses dipping their toes into AI copywriting without financial commitment.",
    faq: [
      { question: "How many words can I generate for free?", answer: "Copy.ai's free plan includes 2,000 words per month." },
      { question: "Is Copy.ai good for long-form content?", answer: "It works for blogs but Jasper or Writesonic tend to produce better long-form outputs." },
      { question: "Does Copy.ai support e-commerce?", answer: "Yes, it has dedicated templates for product descriptions, Amazon listings, and Shopify copy." },
      { question: "Can I try Copy.ai without a credit card?", answer: "Yes, you can sign up and use the free plan without a credit card." },
      { question: "Does it do SEO content?", answer: "Copy.ai has SEO-focused templates but doesn't have native keyword research." }
    ],
    color: "from-pink-500 to-rose-500"
  },
  {
    id: "t6",
    slug: "writesonic",
    name: "Writesonic",
    category: "AI Writing & Content",
    rating: 4.4,
    pricing: "Free plan + paid from $16/mo",
    bestFor: "Bloggers, SEO writers, freelancers",
    pros: ["Affordable pricing", "Article Writer for long-form", "Botsonic AI chatbot included", "Factual content with citations"],
    cons: ["Quality varies by template", "UI can feel cluttered"],
    description: "Budget-friendly AI writing tool with a powerful long-form article generator and built-in AI chatbot builder.",
    overview: "Writesonic offers an impressive range of features at a competitive price point. Its Article Writer 6.0 is designed to produce factual, SEO-optimized long-form content with real-time Google data. It also includes Botsonic for building custom AI chatbots.",
    keyFeatures: ["Article Writer 6.0", "Botsonic AI chatbot", "SEO checker", "Photosonic image generation", "100+ writing templates"],
    verdict: "Writesonic is the best value AI writing tool on the market for freelancers and bloggers who need affordable pricing and solid long-form content quality.",
    faq: [
      { question: "How does Writesonic compare to Jasper?", answer: "Writesonic is significantly cheaper and good for long-form; Jasper is better for marketing copy quality." },
      { question: "What is Botsonic?", answer: "Botsonic is Writesonic's AI chatbot builder that lets you create a custom GPT-4 chatbot for your website." },
      { question: "Does Writesonic have a free plan?", answer: "Yes, there is a limited free plan available." },
      { question: "Can Writesonic write factual articles?", answer: "Yes, Article Writer 6.0 uses real-time Google data to ensure factual accuracy." },
      { question: "Is Writesonic good for e-commerce?", answer: "Yes, it has templates for Amazon listings, product descriptions, and ad copy." }
    ],
    color: "from-orange-500 to-amber-500"
  },

  // ─── AI VIDEO TOOLS ──────────────────────────────────────────────────────
  {
    id: "t7",
    slug: "runway",
    name: "Runway",
    category: "AI Video Tools",
    rating: 4.5,
    pricing: "Free plan + paid from $12/mo",
    bestFor: "Content creators, video editors, marketers",
    pros: ["Cutting-edge text-to-video (Gen-3)", "Video editing AI tools", "No powerful hardware needed", "Commercial rights on paid plans"],
    cons: ["Short generation limits", "Outputs still need refinement"],
    description: "Applied AI research company building next-generation video creation tools including text-to-video and motion brush.",
    overview: "Runway is at the bleeding edge of AI video generation. With Gen-3 Alpha, you can generate cinematic video clips from text prompts, animate still images, remove backgrounds in real-time, and perform advanced video editing tasks that previously required expensive software and hardware.",
    keyFeatures: ["Gen-3 Alpha text-to-video", "Motion Brush", "Background removal", "Inpainting & outpainting", "Video-to-video generation"],
    verdict: "Runway is a must-have for content creators who want access to the most advanced AI video generation tools without needing a powerful GPU.",
    faq: [
      { question: "How long can generated videos be?", answer: "Currently up to 10 seconds per generation with Gen-3, extendable with editing." },
      { question: "Do I need a powerful computer?", answer: "No — all processing happens in Runway's cloud." },
      { question: "Can I use Runway videos commercially?", answer: "Yes, paid plans include commercial usage rights." },
      { question: "Does Runway do audio?", answer: "Runway focuses on video; you'll need separate tools for AI audio generation." },
      { question: "Is Gen-3 better than Sora?", answer: "Runway Gen-3 is currently publicly available and highly competitive." }
    ],
    color: "from-indigo-500 to-blue-500"
  },
  {
    id: "t8",
    slug: "pictory",
    name: "Pictory",
    category: "AI Video Tools",
    rating: 4.4,
    pricing: "From $19/mo",
    bestFor: "Bloggers, marketers, YouTubers",
    pros: ["Converts articles/scripts to video automatically", "Huge stock footage library", "Auto captions & highlights", "Repurpose long videos into shorts"],
    cons: ["Less creative control than Runway", "Stock footage can look generic"],
    description: "AI video generator that turns blog posts, scripts, or long videos into polished, shareable content automatically.",
    overview: "Pictory is the best tool for converting existing content into video. Paste in a blog post URL and it will automatically select relevant stock footage, generate captions, and produce a complete video ready for YouTube or social media. It is ideal for content repurposing at scale.",
    keyFeatures: ["Article-to-video conversion", "Script-to-video", "Long video to shorts", "Auto captions & highlights", "3M+ stock media library"],
    verdict: "Pictory is the most efficient tool for small businesses looking to repurpose their written content into video without any video editing skills whatsoever.",
    faq: [
      { question: "Can Pictory use my own footage?", answer: "Yes, you can upload your own videos, images, and voiceovers." },
      { question: "Does Pictory add captions automatically?", answer: "Yes, it generates accurate AI captions automatically." },
      { question: "Can I make YouTube Shorts with Pictory?", answer: "Yes, Pictory has a dedicated feature to extract highlights from long videos." },
      { question: "What formats does Pictory export?", answer: "MP4 is the primary export format, suitable for all major platforms." },
      { question: "Is Pictory good for faceless YouTube channels?", answer: "Yes, it's one of the most popular tools for faceless YouTube channels using stock footage." }
    ],
    color: "from-teal-500 to-emerald-500"
  },
  {
    id: "t9",
    slug: "synthesia",
    name: "Synthesia",
    category: "AI Video Tools",
    rating: 4.6,
    pricing: "From $22/mo",
    bestFor: "Training videos, explainers, corporate comms",
    pros: ["Realistic AI video avatars", "160+ languages", "No camera or studio needed", "Fast production"],
    cons: ["AI avatars not yet perfect", "Not suitable for storytelling/entertainment"],
    description: "AI video platform that creates professional videos with realistic AI avatars — no camera, crew, or studio required.",
    overview: "Synthesia allows businesses to create professional-quality training and marketing videos using AI avatars. Simply type your script, choose an avatar, and Synthesia renders a polished talking-head video in your chosen language. Trusted by Google, BBC, and Heineken.",
    keyFeatures: ["160+ AI avatars", "120+ languages & accents", "Screen recorder integration", "Custom AI avatar creation", "Brand kit"],
    verdict: "Synthesia is the premier choice for businesses producing training materials, product demos, or internal communications at scale without video production costs.",
    faq: [
      { question: "Can I create my own AI avatar?", answer: "Yes, paid plans allow you to create a custom avatar that looks like you." },
      { question: "How many languages does Synthesia support?", answer: "120+ languages and accents." },
      { question: "Can I use Synthesia for marketing videos?", answer: "Absolutely — it's widely used for product demos, ads, and explainer videos." },
      { question: "Are Synthesia videos detectable as AI?", answer: "Experienced viewers may notice, but quality is improving rapidly." },
      { question: "Is there a free plan?", answer: "Synthesia offers a free trial with limited generations." }
    ],
    color: "from-cyan-500 to-sky-600"
  },

  // ─── AUTOMATION ──────────────────────────────────────────────────────────
  {
    id: "t10",
    slug: "n8n",
    name: "n8n",
    category: "Automation",
    rating: 4.4,
    pricing: "Free self-hosted + cloud from $20/mo",
    bestFor: "Tech-savvy businesses, developers",
    pros: ["Open-source & self-hostable", "400+ integrations", "AI workflow nodes built-in", "No per-task limits on self-hosted"],
    cons: ["Requires technical knowledge", "UI less polished than Zapier"],
    description: "Powerful open-source workflow automation tool that connects hundreds of apps with visual logic and AI capabilities.",
    overview: "n8n is a code-optional workflow automation platform that gives developers and technical business owners complete flexibility. Unlike SaaS-only tools, n8n can be self-hosted on your own server, giving you full control over your data and unlimited automations at no additional cost per task.",
    keyFeatures: ["400+ integrations", "Self-hostable (Docker)", "AI Agent nodes", "Custom code nodes (JavaScript)", "Workflow sharing"],
    verdict: "If you have technical skills or a developer on your team, n8n offers unmatched power and cost efficiency compared to Zapier or Make for complex automations.",
    faq: [
      { question: "Is n8n really free?", answer: "The self-hosted version is free forever with no task limits. The cloud version has paid plans." },
      { question: "How hard is n8n to learn?", answer: "Intermediate difficulty. Basic automations are easy; complex logic requires some technical understanding." },
      { question: "What are AI nodes in n8n?", answer: "Built-in nodes for OpenAI, Anthropic, and other AI services to build AI agents within your workflows." },
      { question: "Does n8n have fewer integrations than Zapier?", answer: "Yes, but it's closing the gap fast, and custom nodes can connect to any REST API." },
      { question: "Can n8n replace Zapier?", answer: "For many use cases, yes — especially when you need complex logic or unlimited task runs." }
    ],
    color: "from-red-500 to-rose-600"
  },
  {
    id: "t11",
    slug: "zapier",
    name: "Zapier",
    category: "Automation",
    rating: 4.6,
    pricing: "Free plan + paid from $19.99/mo",
    bestFor: "Non-technical users, small teams",
    pros: ["6,000+ app integrations", "No-code setup", "Very reliable", "AI features (Zapier AI)"],
    cons: ["Gets expensive at scale", "Complex logic limited on lower plans"],
    description: "The world's most popular no-code automation platform connecting 6,000+ apps to automate repetitive business workflows.",
    overview: "Zapier is the gold standard for no-code automation. It connects thousands of apps through simple trigger-action workflows called Zaps. From automatically saving email attachments to Dropbox, to posting Slack messages when a form is submitted, Zapier makes automation accessible to non-technical business owners.",
    keyFeatures: ["6,000+ app integrations", "Multi-step Zaps", "Zapier AI", "Tables & interfaces", "Paths (conditional logic)"],
    verdict: "For non-technical small business owners, Zapier is the most accessible and reliable automation tool. Start with the free plan and upgrade as your needs grow.",
    faq: [
      { question: "What is a 'Zap'?", answer: "A Zap is an automated workflow that connects two or more apps with a trigger and one or more actions." },
      { question: "How many tasks can I automate for free?", answer: "Zapier's free plan allows 100 tasks per month with single-step Zaps." },
      { question: "Is Zapier safe for sensitive data?", answer: "Zapier uses enterprise-grade security including SOC 2 Type II compliance." },
      { question: "Can I automate AI tasks with Zapier?", answer: "Yes, Zapier integrates with OpenAI, ChatGPT, and has its own Zapier AI feature." },
      { question: "What's the difference between Zapier and Make?", answer: "Zapier is simpler and more reliable; Make offers more powerful visual logic at a lower cost." }
    ],
    color: "from-orange-500 to-orange-600"
  },
  {
    id: "t12",
    slug: "make",
    name: "Make",
    category: "Automation",
    rating: 4.5,
    pricing: "Free plan + paid from $9/mo",
    bestFor: "Power users, agencies, complex workflows",
    pros: ["Visual workflow builder", "Very affordable", "1,500+ integrations", "Advanced data transformation"],
    cons: ["Steeper learning curve than Zapier", "Less polished UI"],
    description: "Visual automation platform (formerly Integromat) offering powerful workflow logic at a fraction of Zapier's price.",
    overview: "Make (formerly Integromat) is the visual automation platform of choice for power users and agencies. Its flowchart-style builder lets you see exactly how data moves between apps, and its pricing model makes it dramatically cheaper than Zapier for high-volume workflows.",
    keyFeatures: ["Visual scenario builder", "1,500+ integrations", "Data transformation tools", "Webhooks & APIs", "Error handling & retries"],
    verdict: "Make is the best value automation platform for businesses with complex workflow requirements. The learning curve is worth the savings and power you gain.",
    faq: [
      { question: "What happened to Integromat?", answer: "Integromat was rebranded as Make.com in 2022 with all functionality improved." },
      { question: "How is Make priced compared to Zapier?", answer: "Make uses 'operations' instead of tasks, which is generally much cheaper for complex workflows." },
      { question: "Does Make have AI features?", answer: "Yes, Make integrates with OpenAI, Claude, and other AI services natively." },
      { question: "Is Make better for agencies?", answer: "Yes — Make's organization features and pricing make it popular among agencies." },
      { question: "Can I migrate Zapier workflows to Make?", answer: "Make has migration guides, though the process requires rebuilding scenarios manually." }
    ],
    color: "from-violet-600 to-purple-700"
  },

  // ─── DESIGN ──────────────────────────────────────────────────────────────
  {
    id: "t13",
    slug: "canva",
    name: "Canva",
    category: "Design",
    rating: 4.9,
    pricing: "Free + Pro from $12.99/mo",
    bestFor: "Non-designers, solopreneurs, social media managers",
    pros: ["Extremely easy to use", "Huge template library", "Magic AI design features", "Presentations, videos, docs"],
    cons: ["Pro needed for best features", "Limited vs Photoshop for advanced edits"],
    description: "The world's leading AI-powered visual design platform — create anything from social posts to presentations in minutes.",
    overview: "Canva has transformed visual design for non-designers. With over 250 million monthly users, it offers a drag-and-drop editor with millions of templates, photos, fonts, and elements. Its AI features include Magic Design, Magic Eraser, text-to-image generation, and one-click background removal.",
    keyFeatures: ["Magic Design AI", "Background Remover", "Text to Image", "Brand Kit", "Magic Resize for every format"],
    verdict: "Canva is non-negotiable for small businesses. Even the free plan delivers enormous value, and Pro is worth it for teams that need brand consistency and advanced AI features.",
    faq: [
      { question: "Is Canva really free?", answer: "Yes, the free plan is genuinely powerful. Canva Pro unlocks premium templates, AI features, and brand kits." },
      { question: "Can multiple people collaborate on Canva?", answer: "Yes, Canva supports real-time collaboration on all plans." },
      { question: "Can I create videos in Canva?", answer: "Yes, Canva has a capable video editor for social media and presentation videos." },
      { question: "Does Canva have AI tools?", answer: "Yes — Magic Design, Magic Write, AI image generation, Magic Eraser, and more." },
      { question: "Is Canva good for print materials?", answer: "Yes, Canva supports high-resolution PDF export suitable for professional printing." }
    ],
    color: "from-cyan-400 to-blue-500"
  },
  {
    id: "t14",
    slug: "adobe-express",
    name: "Adobe Express",
    category: "Design",
    rating: 4.4,
    pricing: "Free + premium from $9.99/mo",
    bestFor: "Adobe users, brand-conscious SMBs",
    pros: ["Adobe Firefly AI image generation", "Integrates with Adobe Suite", "Thousands of templates", "Generative AI backgrounds & effects"],
    cons: ["Less templates than Canva", "Requires Adobe account", "Premium features locked"],
    description: "Adobe's simplified design platform powered by Firefly AI — perfect for creating on-brand visual content quickly.",
    overview: "Adobe Express (formerly Adobe Spark) brings the power of Adobe's creative suite into an accessible, beginner-friendly tool. Powered by Adobe Firefly (one of the best AI image generators), it lets you create social media graphics, flyers, videos, and web pages with professional AI-assisted tools.",
    keyFeatures: ["Adobe Firefly AI generation", "Template library", "Brand kit", "Animate & video tools", "Remove background"],
    verdict: "Adobe Express is ideal for businesses already in the Adobe ecosystem or those who prioritize AI image quality via Firefly over sheer template quantity.",
    faq: [
      { question: "Is Adobe Express free?", answer: "Yes, there's a generous free plan. Premium unlocks advanced AI features and more storage." },
      { question: "What is Adobe Firefly?", answer: "Firefly is Adobe's family of generative AI models that generates safe, commercially licensed images." },
      { question: "How does Adobe Express compare to Canva?", answer: "Canva has more templates and is easier for beginners; Adobe Express has better AI image generation." },
      { question: "Can I use Adobe Express for video?", answer: "Yes, it supports short video creation and animation." },
      { question: "Is content from Adobe Express copyright-free?", answer: "Yes, Firefly-generated content is commercially licensed and copyright-safe." }
    ],
    color: "from-red-500 to-pink-500"
  },

  // ─── CHATBOTS & SUPPORT ──────────────────────────────────────────────────
  {
    id: "t15",
    slug: "tidio",
    name: "Tidio",
    category: "Chatbots & Support",
    rating: 4.6,
    pricing: "Free plan + paid from $29/mo",
    bestFor: "E-commerce, lead generation, customer support",
    pros: ["Easy to install & set up", "AI Lyro chatbot", "Live chat + chatbots combined", "Shopify & WordPress integration"],
    cons: ["AI features locked behind paid plans", "Lyro conversation limits on free plan"],
    description: "AI-powered live chat and chatbot platform designed to help small businesses capture leads and automate customer support.",
    overview: "Tidio combines live chat, AI chatbots, and email marketing into a single customer communication platform. Its Lyro AI chatbot is powered by Claude and can handle up to 70% of customer queries automatically, available 24/7 without human intervention.",
    keyFeatures: ["Lyro AI chatbot (powered by Claude)", "Live chat", "Chatbot builder", "E-commerce integrations", "Analytics dashboard"],
    verdict: "Tidio is the best value chatbot platform for small e-commerce businesses. The free plan is generous, and Lyro AI significantly reduces support workload.",
    faq: [
      { question: "What is Lyro AI?", answer: "Lyro is Tidio's AI chatbot powered by Claude that automatically answers customer questions based on your website content." },
      { question: "Can Tidio handle live chat too?", answer: "Yes, Tidio combines AI chatbots with live human chat seamlessly." },
      { question: "Does Tidio integrate with Shopify?", answer: "Yes, Tidio has a native Shopify integration for order tracking and product recommendations." },
      { question: "How many conversations on the free plan?", answer: "The free plan supports 50 live chat conversations and limited Lyro AI conversations per month." },
      { question: "Can I build custom chatbot flows?", answer: "Yes, Tidio has a visual chatbot builder for custom conversation flows." }
    ],
    color: "from-blue-500 to-indigo-500"
  },
  {
    id: "t16",
    slug: "manychat",
    name: "ManyChat",
    category: "Chatbots & Support",
    rating: 4.5,
    pricing: "Free plan + paid from $15/mo",
    bestFor: "Instagram, Facebook, WhatsApp marketing",
    pros: ["Best-in-class social media DM automation", "Easy flow builder", "Strong e-commerce integrations", "Affordable pricing"],
    cons: ["Primarily for social channel automation", "Limited to Facebook, Instagram, WhatsApp, SMS"],
    description: "Social media chatbot platform that automates Instagram DMs, Facebook Messenger, and WhatsApp conversations to drive sales.",
    overview: "ManyChat is the #1 platform for automating social media conversations. It lets businesses create automated response flows for Instagram DMs, Facebook Messenger, and WhatsApp — capturing leads, answering FAQs, and driving sales on autopilot.",
    keyFeatures: ["Instagram DM automation", "Facebook Messenger bots", "WhatsApp business automation", "Flow builder", "Keyword triggers"],
    verdict: "If your business drives significant traffic through Instagram or Facebook, ManyChat is an essential tool for automating conversations and converting followers into customers.",
    faq: [
      { question: "What channels does ManyChat support?", answer: "Instagram, Facebook Messenger, WhatsApp, SMS, and email." },
      { question: "Is ManyChat good for Instagram?", answer: "Yes — ManyChat is widely considered the best tool for Instagram DM automation." },
      { question: "Can ManyChat help with e-commerce?", answer: "Yes, it integrates with Shopify to automate abandoned cart recovery and order notifications." },
      { question: "Is there a free plan?", answer: "Yes, the free plan supports up to 1,000 contacts with limited features." },
      { question: "Does ManyChat use AI?", answer: "ManyChat has AI features for generating responses and handling unknown queries." }
    ],
    color: "from-blue-600 to-blue-800"
  },
  {
    id: "t17",
    slug: "chatbot-com",
    name: "ChatBot.com",
    category: "Chatbots & Support",
    rating: 4.3,
    pricing: "From $52/mo",
    bestFor: "Lead generation, website support automation",
    pros: ["Easy drag-and-drop builder", "Integrates with LiveChat & Slack", "AI-powered responses", "Omnichannel support"],
    cons: ["More expensive than Tidio", "No permanent free plan"],
    description: "AI chatbot builder for websites that automates customer interactions, qualifies leads, and provides 24/7 support.",
    overview: "ChatBot.com (by Text Inc.) is an enterprise-oriented chatbot builder that lets you create sophisticated conversation flows without coding. It uses AI to understand user intent and provide relevant responses across your website, Facebook, Slack, and other channels.",
    keyFeatures: ["Visual chatbot builder", "AI intent recognition", "Multi-channel deployment", "LiveChat integration", "Analytics & reporting"],
    verdict: "ChatBot.com is a solid choice for businesses prioritizing support automation, though Tidio offers better value at the entry level for most small businesses.",
    faq: [
      { question: "How does ChatBot.com differ from Tidio?", answer: "ChatBot.com is stronger for complex enterprise support workflows; Tidio is better value for small businesses." },
      { question: "Does ChatBot.com use AI?", answer: "Yes, it uses NLP to understand user messages and trigger appropriate responses." },
      { question: "Can I deploy on multiple channels?", answer: "Yes — website, Facebook Messenger, Slack, and more." },
      { question: "Is there a free plan?", answer: "There's a 14-day free trial but no permanent free plan." },
      { question: "Does it integrate with CRM tools?", answer: "Yes, it integrates with HubSpot, Salesforce, and many other CRM platforms." }
    ],
    color: "from-emerald-500 to-teal-600"
  },

  // ─── MARKETING & SEO ─────────────────────────────────────────────────────
  {
    id: "t18",
    slug: "hubspot",
    name: "HubSpot",
    category: "Marketing & SEO",
    rating: 4.6,
    pricing: "Free CRM + paid from $15/mo",
    bestFor: "Growing businesses, sales teams",
    pros: ["Best free CRM in the market", "All-in-one marketing suite", "Excellent onboarding & support", "AI-powered features"],
    cons: ["Paid features get expensive", "Complex for very small teams"],
    description: "All-in-one CRM, marketing automation, and sales platform with an industry-leading free tier and AI-powered tools.",
    overview: "HubSpot is the most complete CRM and inbound marketing platform for growing businesses. The free CRM is genuinely powerful, including contact management, deal pipelines, email tracking, and meeting scheduling. Paid hubs add marketing automation, advanced SEO, and AI content tools.",
    keyFeatures: ["Free CRM", "Marketing Hub", "Sales Hub", "HubSpot AI (content, emails)", "Landing pages & forms"],
    verdict: "Start with HubSpot's free plan — it provides more value than many paid CRMs. Upgrade to paid hubs as your team grows.",
    faq: [
      { question: "Is HubSpot's free plan really free forever?", answer: "Yes, HubSpot Free CRM is free forever with unlimited users and contacts." },
      { question: "When should I upgrade to paid HubSpot?", answer: "When you need marketing automation, A/B testing, advanced reporting, or custom pipelines." },
      { question: "Does HubSpot have AI features?", answer: "Yes — AI for email drafting, blog writing, SEO recommendations, and sales forecasting." },
      { question: "Can HubSpot replace Mailchimp?", answer: "Yes, HubSpot Marketing Hub covers email marketing and much more." },
      { question: "Does HubSpot integrate with Shopify?", answer: "Yes, there's a native Shopify integration in the HubSpot marketplace." }
    ],
    color: "from-orange-500 to-red-500"
  },
  {
    id: "t19",
    slug: "semrush",
    name: "Semrush",
    category: "Marketing & SEO",
    rating: 4.7,
    pricing: "From $119.95/mo",
    bestFor: "SEO professionals, digital marketers, agencies",
    pros: ["Industry-leading keyword data", "Competitor analysis", "Site audit & backlink tools", "Content marketing toolkit"],
    cons: ["Expensive for small budgets", "Steep learning curve"],
    description: "The most comprehensive SEO and digital marketing toolkit used by over 10 million professionals worldwide.",
    overview: "Semrush is the Swiss Army knife of digital marketing. It provides keyword research, competitor analysis, backlink auditing, content planning, rank tracking, paid advertising insights, and social media management — all in one platform.",
    keyFeatures: ["Keyword Magic Tool", "Competitor analysis", "Site Audit", "Backlink analytics", "Content Marketing Toolkit"],
    verdict: "If SEO is a major growth channel for your business, Semrush is worth the investment. If you're just starting, try Google Search Console first and upgrade when ready.",
    faq: [
      { question: "Is Semrush worth the price?", answer: "For businesses that rely on organic traffic, absolutely. It pays for itself with the insights it provides." },
      { question: "Can Semrush help with paid ads?", answer: "Yes, Semrush has a full Advertising toolkit for Google Ads research and optimization." },
      { question: "Does Semrush offer a free trial?", answer: "Yes, Semrush offers a 7-day free trial of Pro or Guru plans." },
      { question: "Is Semrush better than Ahrefs?", answer: "Both are excellent. Semrush is often preferred for broader marketing features; Ahrefs for pure SEO data." },
      { question: "Can I use Semrush for content marketing?", answer: "Yes, the Content Marketing Toolkit includes topic research, SEO writing assistant, and content audit tools." }
    ],
    color: "from-orange-400 to-orange-600"
  },
  {
    id: "t20",
    slug: "activecampaign",
    name: "ActiveCampaign",
    category: "Marketing & SEO",
    rating: 4.6,
    pricing: "From $15/mo",
    bestFor: "E-commerce, service businesses, email marketers",
    pros: ["Powerful email automation", "Excellent CRM integration", "Predictive AI features", "Great deliverability"],
    cons: ["Steeper learning curve", "UI can feel overwhelming at first"],
    description: "Advanced email marketing and customer experience automation platform with best-in-class automation builder.",
    overview: "ActiveCampaign is the most powerful email automation platform for businesses that take their email marketing seriously. Its automation builder is unmatched in complexity, allowing you to create sophisticated, behavior-triggered sequences based on contact actions, purchase history, and more.",
    keyFeatures: ["Drag-and-drop automation builder", "CRM with deal pipelines", "Predictive sending AI", "Site & event tracking", "Split automation testing"],
    verdict: "ActiveCampaign is the email automation platform for businesses ready to move beyond basic email blasts into sophisticated, personalized customer journeys.",
    faq: [
      { question: "How does ActiveCampaign compare to Mailchimp?", answer: "ActiveCampaign is significantly more powerful for automation and CRM. Mailchimp is simpler for beginners." },
      { question: "Is there a free plan?", answer: "No, but there's a 14-day free trial." },
      { question: "Can ActiveCampaign do SMS marketing?", answer: "Yes, SMS marketing is available as an add-on." },
      { question: "Does it work with e-commerce platforms?", answer: "Yes — integrates with Shopify, WooCommerce, and BigCommerce natively." },
      { question: "What is 'predictive sending'?", answer: "AI that determines the optimal time to send each email to each individual contact based on their past behavior." }
    ],
    color: "from-blue-600 to-indigo-700"
  },
  {
    id: "t21",
    slug: "systeme-io",
    name: "Systeme.io",
    category: "Marketing & SEO",
    rating: 4.4,
    pricing: "Free plan + paid from $27/mo",
    bestFor: "Solopreneurs, online course creators, coaches",
    pros: ["All-in-one platform (funnels, email, courses)", "Very generous free plan", "Simple to use", "Built-in affiliate management"],
    cons: ["Less powerful than specialized tools", "Limited design customization"],
    description: "All-in-one online business platform covering sales funnels, email marketing, online courses, and affiliate management.",
    overview: "Systeme.io is the most affordable all-in-one business platform on the market. It replaces ClickFunnels, ConvertKit, Teachable, and affiliate software with a single, simpler solution. The free plan allows up to 2,000 contacts and 3 sales funnels.",
    keyFeatures: ["Sales funnel builder", "Email marketing", "Online course platform", "Affiliate program management", "Blog"],
    verdict: "Systeme.io is the best starting platform for online entrepreneurs who want a complete system without the complexity or cost of stitching multiple tools together.",
    faq: [
      { question: "How generous is the free plan?", answer: "Very — 2,000 contacts, 3 sales funnels, 1 course, unlimited emails. One of the best free plans in the market." },
      { question: "Can Systeme.io replace ClickFunnels?", answer: "For most solopreneurs, yes. ClickFunnels is more powerful but Systeme.io costs a fraction of the price." },
      { question: "Does Systeme.io support online courses?", answer: "Yes, you can build and sell online courses directly within Systeme.io." },
      { question: "Can I run an affiliate program with Systeme.io?", answer: "Yes, affiliate management is built into all plans including free." },
      { question: "Is Systeme.io good for beginners?", answer: "Yes — it's designed specifically for simplicity without sacrificing capability." }
    ],
    color: "from-yellow-500 to-amber-600"
  },
  {
    id: "t22",
    slug: "convertkit",
    name: "ConvertKit",
    category: "Marketing & SEO",
    rating: 4.5,
    pricing: "Free up to 10,000 subscribers + paid plans",
    bestFor: "Creators, bloggers, coaches, podcasters",
    pros: ["Creator-focused feature set", "Excellent automation", "Newsletter & subscriber tools", "Commerce (sell digital products)"],
    cons: ["Fewer email templates than competitors", "Less powerful CRM features"],
    description: "Email marketing platform built specifically for content creators, with powerful automation and a generous free subscriber tier.",
    overview: "ConvertKit (now rebranding as Kit) is the email platform of choice for online creators. Unlike generic email tools, ConvertKit is designed around how creators build audiences — through tagging, segmentation, automations based on content interests, and a growing commerce layer for selling digital products.",
    keyFeatures: ["Creator-focused email automations", "Visual automation builder", "Subscriber tagging & segmentation", "Landing pages", "ConvertKit Commerce"],
    verdict: "If you're a creator, blogger, or coach building an audience, ConvertKit's creator-first design and generous free plan make it the ideal email platform to grow with.",
    faq: [
      { question: "How many subscribers can I have for free?", answer: "ConvertKit's free plan allows up to 10,000 subscribers — one of the most generous in the industry." },
      { question: "Can I sell products through ConvertKit?", answer: "Yes, ConvertKit Commerce lets you sell digital products and subscriptions directly." },
      { question: "Is ConvertKit good for newsletters?", answer: "Yes — it's specifically optimized for newsletter growth and monetization." },
      { question: "How does ConvertKit compare to Mailchimp?", answer: "ConvertKit is better for creators and has better automation. Mailchimp is more feature-rich for e-commerce." },
      { question: "Does ConvertKit have landing pages?", answer: "Yes, there's a built-in landing page builder with templates." }
    ],
    color: "from-pink-500 to-rose-600"
  },
  {
    id: "t23",
    slug: "clickfunnels",
    name: "ClickFunnels",
    category: "Marketing & SEO",
    rating: 4.3,
    pricing: "From $97/mo",
    bestFor: "Sales funnel builders, online businesses",
    pros: ["Best dedicated funnel builder", "A/B split testing", "Membership sites", "Strong community & training"],
    cons: ["Expensive", "Dated UI vs newer alternatives", "Overkill for simple websites"],
    description: "The original and most powerful sales funnel builder for businesses serious about optimizing their online sales process.",
    overview: "ClickFunnels pioneered the concept of the sales funnel builder and remains the most feature-rich option. It lets you build complete sales processes including opt-in pages, order forms, upsells, downsells, and thank-you pages — all optimized for conversions.",
    keyFeatures: ["Funnel builder", "A/B split testing", "Order forms & one-click upsells", "Membership site builder", "FunnelFlix training"],
    verdict: "ClickFunnels is powerful but expensive. Consider Systeme.io as a budget alternative, or upgrade to ClickFunnels if your business generates significant online revenue.",
    faq: [
      { question: "Is ClickFunnels worth the price?", answer: "If you're running high-ticket offers or complex e-commerce funnels, yes. For simple sites, there are cheaper options." },
      { question: "What is a 'funnel'?", answer: "A sequence of pages designed to guide visitors toward a specific action, like buying a product or joining a list." },
      { question: "Does ClickFunnels have a free trial?", answer: "Yes, ClickFunnels offers a 14-day free trial." },
      { question: "Can ClickFunnels replace my website?", answer: "For many businesses, yes — especially if your primary goal is selling products or capturing leads." },
      { question: "How does ClickFunnels 2.0 differ from 1.0?", answer: "ClickFunnels 2.0 adds a full website builder, CRM, and e-commerce features alongside the funnel builder." }
    ],
    color: "from-gray-700 to-gray-900"
  },

  // ─── BUSINESS & PLATFORMS ────────────────────────────────────────────────
  {
    id: "t24",
    slug: "shopify",
    name: "Shopify",
    category: "Business & Platforms",
    rating: 4.8,
    pricing: "From $29/mo",
    bestFor: "E-commerce businesses, product sellers",
    pros: ["Best e-commerce platform available", "Huge app ecosystem", "Shopify AI features", "Excellent payment processing"],
    cons: ["Monthly fees + transaction fees", "Customization requires Liquid knowledge"],
    description: "The world's leading e-commerce platform, powering over 4 million online stores with AI-powered selling tools.",
    overview: "Shopify is the undisputed leader in e-commerce. Whether you're selling one product or 10,000 SKUs, Shopify provides the infrastructure, payment processing, inventory management, and marketing tools to scale. Its AI features include Shopify Magic for product descriptions and email campaigns.",
    keyFeatures: ["Shopify Magic AI", "Point of Sale (POS)", "8,000+ apps", "Built-in payment processing", "Multi-channel selling"],
    verdict: "If you sell physical or digital products online, Shopify is the benchmark. Its ecosystem and reliability justify the monthly cost for any serious e-commerce business.",
    faq: [
      { question: "Does Shopify charge transaction fees?", answer: "Only if you don't use Shopify Payments. Using Shopify Payments eliminates third-party transaction fees." },
      { question: "Can I sell digital products on Shopify?", answer: "Yes, digital products and downloads are supported via apps." },
      { question: "Is Shopify good for beginners?", answer: "Very — Shopify is designed to be beginner-friendly while scaling to enterprise needs." },
      { question: "What is Shopify Magic?", answer: "Shopify's AI feature that generates product descriptions, email campaigns, and blog posts." },
      { question: "Can I use my own domain with Shopify?", answer: "Yes, custom domains are supported on all paid plans." }
    ],
    color: "from-green-500 to-emerald-600"
  },
  {
    id: "t25",
    slug: "kinsta",
    name: "Kinsta",
    category: "Business & Platforms",
    rating: 4.7,
    pricing: "From $35/mo",
    bestFor: "WordPress sites, agencies, growing businesses",
    pros: ["Premium managed WordPress hosting", "Google Cloud infrastructure", "Free migrations", "Excellent performance & uptime"],
    cons: ["More expensive than shared hosting", "WordPress focused"],
    description: "Premium managed WordPress hosting powered by Google Cloud Platform, offering outstanding speed, security, and uptime.",
    overview: "Kinsta is the hosting provider of choice for serious WordPress websites. Built on Google Cloud Platform's premium infrastructure with Nginx and PHP 8.x, Kinsta delivers exceptional loading speeds, 99.9% uptime guarantee, free SSL, daily backups, and world-class 24/7 support.",
    keyFeatures: ["Google Cloud infrastructure", "Free CDN & SSL", "Daily automated backups", "Staging environments", "24/7 expert support"],
    verdict: "If your business depends on a WordPress website, Kinsta is an investment in peace of mind. The performance and support quality far exceed shared hosting.",
    faq: [
      { question: "Is Kinsta only for WordPress?", answer: "Kinsta also offers Application Hosting and Database Hosting beyond WordPress." },
      { question: "How does Kinsta compare to WP Engine?", answer: "Both are premium WordPress hosts. Kinsta is generally faster; WP Engine has more legacy features." },
      { question: "Does Kinsta include free migrations?", answer: "Yes, one free migration is included with every plan." },
      { question: "What CDN does Kinsta use?", answer: "Kinsta uses Cloudflare's enterprise CDN at no extra cost." },
      { question: "Is there a free trial?", answer: "Kinsta offers a 30-day money-back guarantee but no traditional free trial." }
    ],
    color: "from-blue-500 to-cyan-600"
  },
  {
    id: "t26",
    slug: "digitalocean",
    name: "DigitalOcean",
    category: "Business & Platforms",
    rating: 4.5,
    pricing: "From $4/mo (Droplets)",
    bestFor: "Developers, SaaS businesses, tech-savvy SMBs",
    pros: ["Affordable cloud infrastructure", "Simple developer-friendly UI", "Managed databases", "App Platform (PaaS)"],
    cons: ["Requires technical knowledge", "No phone support on lower plans"],
    description: "Developer-friendly cloud platform offering affordable VPS, managed databases, and serverless functions for growing businesses.",
    overview: "DigitalOcean simplifies cloud computing for developers and small businesses. Its Droplets (virtual machines) start at $4/month, making it one of the most affordable ways to get dedicated cloud hosting. The App Platform allows deploying apps directly from GitHub without managing servers.",
    keyFeatures: ["Droplet VPS from $4/mo", "App Platform (PaaS)", "Managed PostgreSQL/MySQL", "Kubernetes support", "Spaces object storage"],
    verdict: "For tech-savvy small businesses building custom apps or needing affordable infrastructure, DigitalOcean is the best balance of price, simplicity, and capability.",
    faq: [
      { question: "What is a 'Droplet'?", answer: "A Droplet is DigitalOcean's term for a cloud virtual machine (VPS) — a private server in the cloud." },
      { question: "Do I need to know Linux to use DigitalOcean?", answer: "For basic Droplets, yes. The App Platform is simpler and doesn't require Linux knowledge." },
      { question: "How does DigitalOcean compare to AWS?", answer: "DigitalOcean is simpler and cheaper for standard use cases. AWS has more services but a steeper learning curve." },
      { question: "Can I host WordPress on DigitalOcean?", answer: "Yes, there are one-click WordPress installations available." },
      { question: "Is DigitalOcean good for staging environments?", answer: "Yes — Droplet snapshots and the App Platform make staging environments easy to manage." }
    ],
    color: "from-blue-400 to-blue-600"
  },
  {
    id: "t27",
    slug: "fiverr",
    name: "Fiverr",
    category: "Business & Platforms",
    rating: 4.4,
    pricing: "Free to post + per-project fees",
    bestFor: "Businesses outsourcing tasks to freelancers",
    pros: ["Access to global talent pool", "Fixed-price gigs", "Fiverr Pro for vetted experts", "Wide range of AI & tech services"],
    cons: ["Quality varies widely", "Platform fees on both sides", "Communication can be slow"],
    description: "The world's largest freelance marketplace — hire vetted AI specialists, designers, writers, and developers on demand.",
    overview: "Fiverr connects small businesses with over 500,000 freelancers offering services in design, development, writing, marketing, video, AI consulting, and more. With Fiverr Pro, you get access to manually vetted top-tier professionals for higher-stakes projects.",
    keyFeatures: ["500K+ freelancers", "Fiverr Pro (vetted experts)", "AI service category", "Fixed-price & custom offers", "Buyer protection"],
    verdict: "Fiverr is an invaluable resource for small businesses that need specialized skills on demand without the commitment of a full-time hire. Use Pro for mission-critical work.",
    faq: [
      { question: "What is the difference between Fiverr and Fiverr Pro?", answer: "Fiverr Pro features manually vetted, top-tier freelancers. Standard Fiverr is open to all sellers." },
      { question: "Are there AI services on Fiverr?", answer: "Yes — AI prompt engineering, chatbot setup, AI consulting, and AI content creation are popular categories." },
      { question: "What fees does Fiverr charge?", answer: "Buyers pay a service fee on top of the gig price; sellers pay a 20% commission on earnings." },
      { question: "Is Fiverr safe to use?", answer: "Yes, Fiverr holds payment in escrow and has a buyer protection policy." },
      { question: "Can I get a refund if unsatisfied?", answer: "Fiverr has a resolution process for disputes, and refunds are possible if the seller fails to deliver." }
    ],
    color: "from-green-400 to-teal-500"
  },
  {
    id: "t28",
    slug: "leonardo-ai",
    name: "Leonardo AI",
    category: "Business & Platforms",
    rating: 4.5,
    pricing: "Free plan + paid from $10/mo",
    bestFor: "Designers, marketers, game devs, content creators",
    pros: ["Powerful AI image generation", "Fine-tuned models for consistency", "Generous free plan (150 tokens/day)", "3D texture generation"],
    cons: ["Not for non-visual tasks", "Commercial rights only on paid plans"],
    description: "Advanced AI image generation platform with fine-tuned models, real-time canvas, and 3D texture tools for creative businesses.",
    overview: "Leonardo AI is one of the most capable AI image generation platforms available, competing directly with Midjourney and DALL-E. It offers specialized fine-tuned models for consistent character generation, product photography, concept art, and game assets — plus a real-time canvas for editing.",
    keyFeatures: ["Flux & Phoenix AI models", "Custom fine-tuned models", "Real-time canvas", "3D texture generation", "AI image upscaling"],
    verdict: "Leonardo AI offers the best combination of image quality, model variety, and price. The generous free plan makes it the easiest entry point for exploring AI image generation.",
    faq: [
      { question: "Is Leonardo AI better than Midjourney?", answer: "Different strengths: Midjourney excels for artistic imagery; Leonardo excels for consistent characters and product images." },
      { question: "Can I use Leonardo images commercially?", answer: "Commercial use requires a paid plan (Apprentice or above)." },
      { question: "What is the free plan like?", answer: "150 daily tokens (resets daily) — enough for 10-15 standard images per day. Very generous." },
      { question: "Does Leonardo AI do video?", answer: "Yes, Leonardo has AI video generation capabilities on paid plans." },
      { question: "What are 'fine-tuned models'?", answer: "Specialized models trained on specific visual styles, allowing consistent output for characters, products, or artistic styles." }
    ],
    color: "from-amber-500 to-yellow-600"
  },
];

export const getToolBySlug = (slug: string) => tools.find(t => t.slug === slug);

export const getToolsByCategory = (category: string) =>
  tools.filter(t => t.category === category);

export const categories = [
  "AI Website Builders",
  "AI Writing & Content",
  "AI Video Tools",
  "Automation",
  "Design",
  "Chatbots & Support",
  "Marketing & SEO",
  "Business & Platforms",
];
