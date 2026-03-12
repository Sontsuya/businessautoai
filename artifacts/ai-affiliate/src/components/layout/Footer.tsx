import { Link } from "wouter";
import { Mail, Twitter, Linkedin, Github, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/60">
      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Brand */}
          <div className="lg:col-span-1 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-sm">
                <span className="text-white font-black text-xs tracking-tighter leading-none">AI</span>
              </div>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                SmallBiz<span className="text-blue-500">.</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-[240px]">
              Helping small business owners find, compare, and implement AI tools that save time and grow revenue.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[
                { icon: Twitter,  href: "#", label: "Twitter" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Github,   href: "#", label: "GitHub" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-5">Navigation</p>
            <ul className="space-y-3">
              {[
                { label: "Home",          href: "/" },
                { label: "Best AI Tools", href: "/best-ai-tools" },
                { label: "Compare Tools", href: "/comparison" },
                { label: "Blog",          href: "/blog" },
                { label: "About Us",      href: "/about" },
                { label: "Contact",       href: "/contact" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 group">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-5">Legal</p>
            <ul className="space-y-3">
              {[
                { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
                { label: "Privacy Policy",       href: "/privacy-policy" },
                { label: "Terms of Service",     href: "#" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 group">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-5">Newsletter</p>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Weekly AI tool reviews and small business strategies — straight to your inbox.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-2.5">
              <input
                type="email"
                placeholder="your@email.com"
                required
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 h-10 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl transition-colors"
              >
                <Mail className="w-4 h-4" /> Subscribe Free
              </button>
            </form>
            <p className="text-[11px] text-slate-600 mt-2">No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-600">
            &copy; {new Date().getFullYear()} AISmallBiz. All rights reserved.
          </p>
          <p className="text-xs text-slate-600 text-center sm:text-right max-w-md">
            We may earn a commission if you purchase via our links. This does not influence our unbiased reviews.
          </p>
        </div>
      </div>
    </footer>
  );
}
