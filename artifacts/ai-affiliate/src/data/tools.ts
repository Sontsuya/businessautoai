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
  {
    id: "t1",
    slug: "jasper",
    name: "Jasper",
    category: "Writing/Content",
    rating: 4.8,
    pricing: "From $39/mo",
    bestFor: "Content creators, marketers",
    pros: ["Fast content generation", "50+ templates", "Team collaboration"],
    cons: ["Can require editing", "Expensive for solopreneurs"],
    description: "AI writing assistant designed specifically for marketing copy, blogs, and ad creatives.",
    overview: "Jasper is a premium AI writing assistant designed specifically for marketing teams and content creators. Unlike generic AI chatbots, Jasper is trained on marketing best practices to generate high-converting copy for ads, emails, landing pages, and blog posts.",
    keyFeatures: ["Brand Voice training", "SEO mode integration", "Browser extension", "50+ proven templates", "Plagiarism checker"],
    verdict: "If you run a marketing agency or generate a high volume of content, Jasper is worth the premium price tag. For casual users, cheaper alternatives might suffice.",
    faq: [
      { question: "Does Jasper integrate with WordPress?", answer: "Yes, Jasper has integrations and browser extensions that make it easy to use directly inside WordPress." },
      { question: "Is Jasper better than ChatGPT?", answer: "For marketing copy specifically, Jasper often performs better out-of-the-box because of its specialized templates and Brand Voice features." },
      { question: "Can I try Jasper for free?", answer: "Jasper offers a 7-day free trial for new users." },
      { question: "Does it write in other languages?", answer: "Yes, Jasper supports over 30 languages." },
      { question: "What is Brand Voice?", answer: "It's a feature that allows Jasper to analyze your existing content and match your unique tone and style." }
    ],
    color: "from-purple-500 to-indigo-500"
  },
  {
    id: "t2",
    slug: "semrush",
    name: "Semrush",
    category: "SEO/Marketing",
    rating: 4.7,
    pricing: "From $119.95/mo",
    bestFor: "SEO professionals, agencies",
    pros: ["Comprehensive data", "Competitor analysis", "Keyword research"],
    cons: ["Steep learning curve", "High price"],
    description: "The ultimate all-in-one SEO and marketing toolkit with powerful new AI features.",
    overview: "Semrush is the industry standard for SEO and competitor analysis. Recently, they have integrated powerful AI tools to not only find the right keywords but also generate the content needed to rank for them.",
    keyFeatures: ["Keyword Magic Tool", "Site Audit", "Competitor PR tracking", "AI Writing Assistant", "Backlink Analytics"],
    verdict: "Semrush is an essential investment if organic search is a primary acquisition channel for your business. It is expensive, but it replaces multiple other tools.",
    faq: [
      { question: "Is Semrush good for beginners?", answer: "It has a steep learning curve, but the Semrush Academy offers great free courses to get you started." },
      { question: "Does Semrush have AI writing features?", answer: "Yes, they recently added an AI writing assistant to help generate SEO-optimized content." },
      { question: "How accurate is Semrush data?", answer: "It is widely considered to have one of the most accurate and largest keyword databases in the industry." },
      { question: "Can I do social media management in Semrush?", answer: "Yes, it includes a social media poster and tracker." },
      { question: "Is there a free version?", answer: "There is a very limited free account available, but you need a paid plan for serious use." }
    ],
    color: "from-orange-400 to-red-500"
  },
  {
    id: "t3",
    slug: "hubspot",
    name: "HubSpot",
    category: "CRM/Marketing",
    rating: 4.6,
    pricing: "Free plan + paid from $15/mo",
    bestFor: "Sales teams, growing businesses",
    pros: ["Free CRM", "Powerful automation", "Great support"],
    cons: ["Paid features get expensive", "Complex setup for advanced features"],
    description: "A complete CRM platform with all the marketing, sales, and customer service tools you need.",
    overview: "HubSpot combines CRM, marketing automation, sales tracking, and customer service into one unified platform. Their new ChatSpot AI assistant allows you to query your database and draft emails using natural language.",
    keyFeatures: ["Free forever CRM", "Email marketing", "Deal tracking", "ChatSpot AI assistant", "Meeting scheduling"],
    verdict: "HubSpot is the best CRM for growing small businesses. Start with the free tools and upgrade as your revenue grows, but keep an eye on the pricing tiers.",
    faq: [
      { question: "Is the CRM really free?", answer: "Yes, the core CRM features are completely free forever for unlimited users." },
      { question: "What is ChatSpot?", answer: "ChatSpot is HubSpot's conversational AI bot that helps you accomplish tasks inside HubSpot using natural language." },
      { question: "Does HubSpot integrate with Gmail?", answer: "Yes, it has excellent native integrations with both Gmail and Outlook." },
      { question: "Can I host my website on HubSpot?", answer: "Yes, they offer a CMS Hub for website hosting and building." },
      { question: "Is it hard to migrate to HubSpot?", answer: "They offer robust import tools and dedicated onboarding support for paid plans." }
    ],
    color: "from-orange-500 to-amber-500"
  },
  {
    id: "t4",
    slug: "canva",
    name: "Canva",
    category: "Design",
    rating: 4.9,
    pricing: "Free + Pro from $12.99/mo",
    bestFor: "Non-designers, solopreneurs",
    pros: ["Incredibly easy to use", "Huge template library", "AI magic features"],
    cons: ["Limited custom vector editing", "Pro needed for best features"],
    description: "AI-powered visual design platform that makes it easy for anyone to create professional graphics.",
    overview: "Canva has revolutionized graphic design for non-designers. With their new 'Magic Studio' suite of AI tools, you can generate images from text, magically resize designs, and instantly remove backgrounds.",
    keyFeatures: ["Magic Design (AI)", "Background Remover", "Brand Kit", "Social media scheduler", "Millions of stock assets"],
    verdict: "Canva Pro is a must-have tool for nearly every small business. It saves countless hours and produces results that look professionally designed.",
    faq: [
      { question: "What are Canva's AI features?", answer: "Canva Magic Studio includes AI image generation, magic write (text generation), magic animate, and magic switch (resizing)." },
      { question: "Can I use Canva designs commercially?", answer: "Yes, designs created in Canva can be used for commercial purposes." },
      { question: "Is Canva Pro worth it?", answer: "Absolutely. The background remover, brand kit, and premium templates alone are worth the monthly fee." },
      { question: "Does Canva do video editing?", answer: "Yes, Canva has added robust video editing capabilities including AI beat sync." },
      { question: "Can I collaborate with my team?", answer: "Yes, Canva Teams allows real-time collaboration and brand asset sharing." }
    ],
    color: "from-cyan-400 to-blue-500"
  },
  {
    id: "t5",
    slug: "convertkit",
    name: "ConvertKit",
    category: "Email Marketing",
    rating: 4.5,
    pricing: "Free up to 1000 subs",
    bestFor: "Bloggers, creators, coaches",
    pros: ["Creator-focused features", "Visual automations", "Landing pages"],
    cons: ["Fewer email templates", "Reporting could be deeper"],
    description: "The go-to email marketing platform tailored specifically for creators and digital entrepreneurs.",
    overview: "ConvertKit (now transitioning to 'Kit') is built around the needs of creators. It offers powerful but easy-to-use visual automations, commerce tools to sell digital products, and excellent deliverability.",
    keyFeatures: ["Visual automation builder", "Custom landing pages", "Creator network integration", "Digital product sales", "Tag-based subscriber organization"],
    verdict: "If you sell digital products, courses, or content, ConvertKit is superior to Mailchimp. Its automation builder is highly intuitive.",
    faq: [
      { question: "Is ConvertKit good for ecommerce?", answer: "It's great for digital products, but for physical ecommerce (like Shopify), Klaviyo might be a better fit." },
      { question: "Does ConvertKit have a free plan?", answer: "Yes, it's free for up to 1,000 subscribers, though some features are limited." },
      { question: "What is the Creator Network?", answer: "It's a feature that allows creators to recommend each other to their audiences, helping everyone grow faster." },
      { question: "Can I use my own domain?", answer: "Yes, you can use custom domains for your landing pages." },
      { question: "Is it easy to switch from Mailchimp?", answer: "ConvertKit provides a free migration tool that brings over your lists and tags." }
    ],
    color: "from-rose-400 to-red-500"
  },
  {
    id: "t6",
    slug: "n8n",
    name: "n8n",
    category: "Automation",
    rating: 4.4,
    pricing: "Free self-hosted + cloud",
    bestFor: "Tech-savvy businesses, developers",
    pros: ["Highly flexible", "Can be self-hosted", "Fair pricing model"],
    cons: ["Requires technical knowledge", "Steeper learning curve"],
    description: "Fair-code workflow automation tool that lets you connect anything to everything.",
    overview: "n8n is a powerful alternative to Zapier that gives you granular control over your automations. You can self-host it for free or use their cloud version which offers a much more generous pricing structure based on workflow executions.",
    keyFeatures: ["Node-based visual editor", "Self-hosting option", "Branching logic", "Custom HTTP requests", "Error handling workflows"],
    verdict: "For technical founders or businesses outgrowing Zapier's pricing, n8n is the ultimate scalable automation platform.",
    faq: [
      { question: "How does n8n compare to Zapier?", answer: "n8n has a steeper learning curve but offers much more flexibility, especially for complex branching logic, and is much cheaper at scale." },
      { question: "Is n8n really free?", answer: "The self-hosted community edition is free. The managed cloud version requires a subscription." },
      { question: "Do I need to know how to code?", answer: "You don't need to code for basic workflows, but knowing basic JavaScript helps unlock its full potential." },
      { question: "Can it integrate with any API?", answer: "Yes, the generic HTTP Request node allows you to connect to literally any API." },
      { question: "Is it secure?", answer: "Yes, and because you can self-host it, it's highly preferred by companies with strict data privacy requirements." }
    ],
    color: "from-pink-500 to-rose-500"
  },
  {
    id: "t7",
    slug: "zapier",
    name: "Zapier",
    category: "Automation",
    rating: 4.6,
    pricing: "Free plan + paid from $19.99/mo",
    bestFor: "Non-technical users, small teams",
    pros: ["6000+ integrations", "Incredibly easy setup", "Highly reliable"],
    cons: ["Can get expensive quickly", "Limited logic in free plan"],
    description: "The easiest way to automate your work across 6000+ web apps.",
    overview: "Zapier is the undisputed king of ease-of-use in the automation space. It connects almost every web app in existence and allows you to build multi-step workflows without writing a single line of code.",
    keyFeatures: ["6000+ App Integrations", "Multi-step Zaps", "Formatting and filtering tools", "Paths (branching logic)", "AI-powered Zap builder"],
    verdict: "Zapier is the best entry point into business automation. It's universally supported, making it the safest bet for non-technical small business owners.",
    faq: [
      { question: "What is a Zap?", answer: "A Zap is an automated workflow that connects your apps and services together." },
      { question: "Is the free plan enough?", answer: "The free plan is limited to 100 tasks/month and single-step Zaps. It's good for testing, but most businesses need a paid plan." },
      { question: "Does Zapier use AI?", answer: "Yes, they recently introduced an AI builder where you can describe what you want to automate, and it builds the draft for you." },
      { question: "What are Zapier Interfaces?", answer: "Interfaces is a newer product that lets you build custom forms, pages, and basic apps connected directly to your Zaps." },
      { question: "Is it reliable?", answer: "Yes, Zapier has incredible uptime and robust error reporting." }
    ],
    color: "from-orange-500 to-yellow-500"
  },
  {
    id: "t8",
    slug: "runway",
    name: "Runway",
    category: "Video/Creative",
    rating: 4.3,
    pricing: "From $12/mo",
    bestFor: "Content creators, video editors",
    pros: ["Cutting-edge AI models", "Text-to-video capabilities", "Web-based editor"],
    cons: ["Outputs still need refinement", "Limited generation time limits"],
    description: "Applied AI research company shaping the next era of art, entertainment and human creativity.",
    overview: "Runway is at the absolute bleeding edge of generative video AI. With Gen-2, you can generate video from text, manipulate existing videos, remove backgrounds instantly, and create cinematic content right in your browser.",
    keyFeatures: ["Gen-2 Text to Video", "Video to Video", "Green Screen / Rotoscoping", "Inpainting", "Super Slow-Mo"],
    verdict: "If your business relies heavily on video marketing or YouTube, Runway offers creative superpowers that were previously only available to Hollywood studios.",
    faq: [
      { question: "Can Runway generate photorealistic video?", answer: "Yes, Gen-2 produces highly realistic video, though it works best for short clips (under 16 seconds)." },
      { question: "Do I need a powerful computer?", answer: "No, all of Runway's processing happens in the cloud, so you can use it on any standard laptop." },
      { question: "How long are the generated videos?", answer: "Currently, generations are typically 4 seconds but can be extended up to 16 seconds." },
      { question: "Can I use Runway for commercial projects?", answer: "Yes, paid plans grant commercial rights to the content you generate." },
      { question: "Does it do audio?", answer: "Runway primarily focuses on video generation, though they are expanding their audio and lip-sync capabilities." }
    ],
    color: "from-indigo-500 to-blue-500"
  }
];

export const getToolBySlug = (slug: string) => tools.find(t => t.slug === slug);
