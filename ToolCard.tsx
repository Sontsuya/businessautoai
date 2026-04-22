import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, ChevronRight } from "lucide-react";

export function Header() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileMenuOpen(false); }, [location]);

  const navLinks = [
    { name: "Home",         path: "/" },
    { name: "Best AI Tools", path: "/best-ai-tools" },
    { name: "Compare",      path: "/comparison" },
    { name: "Blog",         path: "/blog" },
  ];

  const isActive = (path: string) =>
    path === "/" ? location === "/" : location.startsWith(path);

  return (
    <>
      {/* Slim disclosure bar */}
      <div className="bg-slate-900 text-slate-400 text-[11px] py-2 text-center px-4 leading-tight">
        <span className="font-semibold text-slate-300">Disclosure:</span>{" "}
        This site uses affiliate links. We may earn a commission at no extra cost to you.{" "}
        <Link href="/affiliate-disclosure" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">
          Learn more
        </Link>
      </div>

      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-200/80"
            : "bg-white border-b border-slate-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[60px]">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-200">
                <span className="text-white font-black text-xs tracking-tighter leading-none select-none">AI</span>
              </div>
              <span className="font-display font-bold text-[1.1rem] text-slate-900 tracking-tight">
                SmallBiz<span className="text-blue-600">.</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                    isActive(link.path)
                      ? "text-blue-600 bg-blue-50"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {link.name}
                  {isActive(link.path) && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-blue-600 rounded-full" />
                  )}
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center">
              <Link
                href="/best-ai-tools"
                className="inline-flex items-center gap-1.5 h-9 px-5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold rounded-lg shadow-sm transition-all duration-150"
              >
                Explore Tools
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileMenuOpen(v => !v)}
              className="md:hidden p-2 -mr-1 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        <div className={`md:hidden absolute inset-x-0 top-full bg-white border-b border-slate-200 shadow-xl transition-all duration-200 origin-top ${
          mobileMenuOpen ? "scale-y-100 opacity-100" : "scale-y-95 opacity-0 pointer-events-none"
        }`}>
          <nav className="px-4 py-3 space-y-1">
            {navLinks.map(link => (
              <Link
                key={link.name}
                href={link.path}
                className={`flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-2 pb-1">
              <Link
                href="/best-ai-tools"
                className="flex items-center justify-center gap-2 w-full h-11 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors"
              >
                Explore All AI Tools <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
