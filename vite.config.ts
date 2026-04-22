import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { SeoMeta } from "@/components/shared/SeoMeta";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MessageSquare, Clock, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "general",
    message: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const faq = [
    {
      q: "Do you accept sponsored reviews?",
      a: "We don't accept paid placements or sponsored rankings. Companies can reach out to request a review, but our rating is always independent.",
    },
    {
      q: "How can I suggest a tool for review?",
      a: "Use the contact form and select 'Tool Suggestion' as the subject. We review all suggestions and typically evaluate new tools within 30 days.",
    },
    {
      q: "Can I advertise on AISmallBiz?",
      a: "We work with select affiliate programs in the AI/SaaS space. Contact us with 'Partnership Inquiry' as the subject for more information.",
    },
    {
      q: "I found incorrect information. How do I report it?",
      a: "Please use the contact form with 'Content Correction' as the subject. We take accuracy seriously and will investigate and update the relevant page promptly.",
    },
  ];

  return (
    <Layout>
      <SeoMeta
        title="Contact AISmallBiz – Get in Touch"
        description="Have a question, suggestion, or partnership inquiry? Contact the AISmallBiz team — we'd love to hear from you."
      />

      {/* Hero */}
      <section className="bg-slate-900 pt-20 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Get in Touch</h1>
          <p className="text-xl text-slate-300">
            Have a question, found an error, or want to suggest a tool? We read every message.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="border-slate-200">
                <CardContent className="p-6">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                    <Mail className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1">Email</h3>
                  <p className="text-slate-600 text-sm">hello@aismallbiz.example.com</p>
                </CardContent>
              </Card>
              <Card className="border-slate-200">
                <CardContent className="p-6">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1">Response Time</h3>
                  <p className="text-slate-600 text-sm">We aim to respond within 1–2 business days.</p>
                </CardContent>
              </Card>
              <Card className="border-slate-200">
                <CardContent className="p-6">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                    <MessageSquare className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1">Topics We Cover</h3>
                  <ul className="text-slate-600 text-sm space-y-1 mt-2">
                    <li>• General questions</li>
                    <li>• Tool suggestions</li>
                    <li>• Content corrections</li>
                    <li>• Partnership inquiries</li>
                    <li>• Press &amp; media</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <Card className="border-emerald-200 bg-emerald-50">
                  <CardContent className="p-12 text-center">
                    <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h2>
                    <p className="text-slate-600">
                      Thanks for reaching out. We'll get back to you within 1–2 business days.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-slate-200">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Send a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name *</label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Jane Smith"
                            className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address *</label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="jane@example.com"
                            className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Subject *</label>
                        <select
                          required
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                        >
                          <option value="general">General Question</option>
                          <option value="suggestion">Tool Suggestion</option>
                          <option value="correction">Content Correction</option>
                          <option value="partnership">Partnership Inquiry</option>
                          <option value="press">Press / Media</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Message *</label>
                        <textarea
                          required
                          rows={6}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Write your message here..."
                          className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                        />
                      </div>

                      <Button type="submit" className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium">
                        Send Message
                      </Button>
                      <p className="text-xs text-slate-400 text-center">We'll never share your email with anyone else.</p>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-display font-bold text-slate-900 mb-8 text-center">Common Questions</h2>
          <div className="space-y-6">
            {faq.map((item) => (
              <Card key={item.q} className="border-slate-200">
                <CardContent className="p-6">
                  <h3 className="font-bold text-slate-900 mb-2">{item.q}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
