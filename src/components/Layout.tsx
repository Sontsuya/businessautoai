import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { cn } from "./Shared";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Best AI Tools", url: "/best-ai-tools" },
    { name: "Reviews", url: "/reviews" },
    { name: "Comparisons", url: "/comparisons" },
    { name: "Guides", url: "/guides" },
    { name: "About", url: "/about" },
    { name: "Contact", url: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="font-display font-extrabold text-2xl tracking-tight text-primary">
                BusinessAutoAI
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.url}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    location === link.url ? "text-primary" : "text-slate-600"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-md text-slate-600 hover:bg-slate-100 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-border shadow-xl py-4 px-4 flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.url}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-slate-700 hover:text-primary px-2 py-1"
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-grow flex flex-col">
        {children}
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-300 py-16 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <span className="font-display font-extrabold text-2xl tracking-tight text-white mb-4 block">
                BusinessAutoAI
              </span>
              <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
                Smart AI Tools for Modern Businesses. We help startups, agencies, and solopreneurs navigate the complex world of business software to find exactly what they need to scale.
              </p>
              <a href="mailto:sainonsree@gmail.com" className="text-primary-foreground hover:text-white transition-colors">
                sainonsree@gmail.com
              </a>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Explore</h4>
              <ul className="space-y-3">
                <li><Link href="/best-ai-tools" className="hover:text-white transition-colors">Best AI Tools</Link></li>
                <li><Link href="/reviews" className="hover:text-white transition-colors">Software Reviews</Link></li>
                <li><Link href="/comparisons" className="hover:text-white transition-colors">Comparisons</Link></li>
                <li><Link href="/guides" className="hover:text-white transition-colors">Workflow Guides</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-3">
                <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms-of-use" className="hover:text-white transition-colors">Terms of Use</Link></li>
                <li><Link href="/affiliate-disclosure" className="hover:text-white transition-colors">Affiliate Disclosure</Link></li>
                <li><Link href="/editorial-policy" className="hover:text-white transition-colors">Editorial Policy</Link></li>
                <li><Link href="/how-we-test" className="hover:text-white transition-colors">How We Test</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>Copyright © 2026 BusinessAutoAI. All rights reserved.</p>
            {/* Social links — replace href values with real profile URLs before launch */}
            <div className="flex space-x-6">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">X / Twitter</a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">YouTube</a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">TikTok</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
