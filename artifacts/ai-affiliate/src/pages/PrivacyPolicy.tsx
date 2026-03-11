import { Layout } from "@/components/layout/Layout";
import { SeoMeta } from "@/components/shared/SeoMeta";

export default function PrivacyPolicy() {
  return (
    <Layout>
      <SeoMeta
        title="Privacy Policy – AISmallBiz"
        description="Read the AISmallBiz Privacy Policy to understand how we collect, use, and protect your personal information."
      />

      <section className="bg-slate-900 pt-20 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-display font-bold text-white mb-4">Privacy Policy</h1>
          <p className="text-slate-300">Last updated: January 1, 2025</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate max-w-none">

            <p>
              AISmallBiz ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website. Please read this policy carefully. If you disagree with its terms, please discontinue use of the site.
            </p>

            <h2>1. Information We Collect</h2>
            <h3>Information You Provide Directly</h3>
            <p>We may collect information you voluntarily provide when you:</p>
            <ul>
              <li>Subscribe to our newsletter</li>
              <li>Submit a contact form</li>
              <li>Leave a comment (if enabled)</li>
              <li>Participate in surveys or promotions</li>
            </ul>
            <p>This information may include your name, email address, and the content of your message.</p>

            <h3>Information Collected Automatically</h3>
            <p>When you visit our website, we may automatically collect certain information, including:</p>
            <ul>
              <li>Your IP address</li>
              <li>Browser type and version</li>
              <li>Operating system</li>
              <li>Pages visited and time spent on pages</li>
              <li>Referring URL</li>
              <li>Device information</li>
            </ul>

            <h2>2. Use of Cookies</h2>
            <p>We use cookies and similar tracking technologies to improve your browsing experience. Cookies are small data files stored on your device. We use the following types:</p>
            <ul>
              <li><strong>Essential Cookies:</strong> Required for the website to function properly.</li>
              <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our site (e.g., Google Analytics).</li>
              <li><strong>Advertising Cookies:</strong> Used by third-party advertisers and affiliate networks to serve relevant ads and track conversions.</li>
            </ul>
            <p>You can control cookies through your browser settings. Disabling certain cookies may affect website functionality.</p>

            <h2>3. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Provide, operate, and improve our website and content</li>
              <li>Send you our newsletter (if you have subscribed)</li>
              <li>Respond to your inquiries via the contact form</li>
              <li>Analyze website usage and traffic patterns</li>
              <li>Detect and prevent fraudulent activity</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2>4. Third-Party Services</h2>
            <p>We may share information with third parties in the following circumstances:</p>
            <ul>
              <li><strong>Analytics Providers:</strong> We use Google Analytics to analyze site traffic. Google's privacy policy governs their use of this data.</li>
              <li><strong>Email Service Providers:</strong> Your email address may be stored with our email marketing platform if you subscribe to our newsletter.</li>
              <li><strong>Affiliate Networks:</strong> When you click an affiliate link, the linked company may place cookies on your device. We encourage you to review the privacy policies of any third-party sites you visit.</li>
              <li><strong>Legal Requirements:</strong> We may disclose your information if required by law or in response to valid legal process.</li>
            </ul>
            <p>We do not sell your personal information to third parties.</p>

            <h2>5. Data Retention</h2>
            <p>
              We retain your personal information only for as long as necessary to fulfill the purposes described in this policy, unless a longer retention period is required by law. Contact form submissions are retained for up to 12 months.
            </p>

            <h2>6. Your Rights</h2>
            <p>Depending on your location, you may have the right to:</p>
            <ul>
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data ("right to be forgotten")</li>
              <li>Object to or restrict the processing of your data</li>
              <li>Request data portability</li>
              <li>Withdraw consent at any time (for newsletter subscriptions, simply use the unsubscribe link)</li>
            </ul>
            <p>
              To exercise any of these rights, please contact us at hello@aismallbiz.example.com. We will respond within 30 days.
            </p>

            <h2>7. Children's Privacy</h2>
            <p>
              Our website is not directed to children under the age of 13. We do not knowingly collect personal information from children. If you believe we have inadvertently collected such information, please contact us and we will promptly delete it.
            </p>

            <h2>8. Security</h2>
            <p>
              We implement commercially reasonable technical and organizational measures to protect your information from unauthorized access, disclosure, alteration, and destruction. However, no internet transmission is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2>9. External Links</h2>
            <p>
              Our website contains links to third-party websites. We are not responsible for the privacy practices of those sites and encourage you to review their respective privacy policies.
            </p>

            <h2>10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of significant changes by updating the "Last updated" date at the top of this page. Continued use of the site after changes constitutes your acceptance of the updated policy.
            </p>

            <h2>11. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <ul>
              <li>Email: hello@aismallbiz.example.com</li>
              <li>Website: <a href="/contact" className="text-blue-600 hover:underline">Contact Form</a></li>
            </ul>

          </div>
        </div>
      </section>
    </Layout>
  );
}
