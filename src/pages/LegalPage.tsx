import { SEO, Breadcrumbs } from "@/components/Shared";

const LEGAL_CONTENT = {
  "privacy-policy": {
    title: "Privacy Policy",
    content: (
      <>
        <p>Last updated: January 2026</p>
        <p>This Privacy Policy describes how BusinessAutoAI ("we", "us", or "our") collects, uses, and discloses your information when you use our website. We prioritize the protection of your personal information.</p>
        <h3>Information We Collect</h3>
        <p>We collect information you provide directly to us, such as when you subscribe to our newsletter or contact us. We also collect automated analytics data including IP addresses, browser types, and cookies to improve site performance and affiliate tracking.</p>
        <h3>Use of Cookies</h3>
        <p>Our website uses cookies to enhance user experience, track affiliate link clicks securely, and analyze traffic patterns via third-party analytics providers. You may disable cookies through your browser settings.</p>
      </>
    )
  },
  "terms-of-use": {
    title: "Terms of Use",
    content: (
      <>
        <p>By accessing BusinessAutoAI, you agree to be bound by these Terms of Use and all applicable laws.</p>
        <h3>Content Usage</h3>
        <p>All editorial content, reviews, and guides are for informational purposes only. While we strive for accuracy, we do not warrant that all software pricing and features are perfectly up to date as companies change their offerings frequently.</p>
        <h3>Limitation of Liability</h3>
        <p>BusinessAutoAI shall not be held liable for any damages arising out of the use or inability to use the software platforms we recommend. Business decisions remain the sole responsibility of the user.</p>
      </>
    )
  },
  "affiliate-disclosure": {
    title: "Affiliate Disclosure",
    content: (
      <>
        <p>BusinessAutoAI believes in full transparency with our readers.</p>
        <h3>How We Make Money</h3>
        <p>Some of the links on this website are affiliate links. This means that if you click on the link and purchase the software, we may receive a commission at no extra cost to you. This compensation helps fund our rigorous testing and editorial operations.</p>
        <p>Our participation in affiliate programs does not influence our reviews. If a tool is bad, we will say so. We only recommend software that we believe provides genuine business value.</p>
      </>
    )
  },
  "editorial-policy": {
    title: "Editorial Policy",
    content: (
      <>
        <p>Our editorial integrity is our most valuable asset.</p>
        <h3>Independence</h3>
        <p>Our writers and reviewers operate independently from our revenue teams. Software companies cannot pay for higher ratings or favorable reviews. All evaluations are based strictly on our standardized testing rubric.</p>
        <h3>Accuracy</h3>
        <p>We commit to correcting any factual errors promptly. If you spot an outdated pricing tier or feature list, please contact us.</p>
      </>
    )
  },
  "how-we-test": {
    title: "How We Test AI Tools",
    content: (
      <>
        <p>We take software testing seriously. We do not just rewrite marketing copy from a tool's homepage.</p>
        <h3>Our Methodology</h3>
        <ol>
          <li><strong>Signup & Setup:</strong> We create accounts (often paid) to experience the actual onboarding process.</li>
          <li><strong>Real-world Scenarios:</strong> We run the tool through standard business tasks (e.g., generating 10 blog posts, building a landing page, automating a 5-step email sequence).</li>
          <li><strong>Evaluation Matrix:</strong> We score the tool across Usability, Feature Depth, Pricing/Value, Integrations, and Customer Support.</li>
          <li><strong>Market Comparison:</strong> We benchmark the tool against its direct competitors to determine its true standing.</li>
        </ol>
      </>
    )
  }
};

export default function LegalPage({ type }: { type: keyof typeof LEGAL_CONTENT }) {
  const data = LEGAL_CONTENT[type];
  
  if (!data) return <div>Page not found</div>;

  return (
    <div className="py-16 md:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <SEO title={`${data.title} | BusinessAutoAI`} description={`Read the ${data.title} for BusinessAutoAI.`} />
      <Breadcrumbs paths={[{name: data.title}]} />
      
      <h1 className="text-4xl font-extrabold text-slate-900 mb-8">{data.title}</h1>
      
      <div className="prose prose-lg prose-slate max-w-none">
        {data.content}
      </div>
    </div>
  );
}
