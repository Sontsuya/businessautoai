import React, { useEffect } from "react";
import { Link } from "wouter";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ChevronRight, Star, CheckCircle2, XCircle, LayoutDashboard } from "lucide-react";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function SEO({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} | BusinessAutoAI`;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);
  }, [title, description]);
  return null;
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, any>(
  ({ variant = "primary", className, as = "button", ...props }, ref) => {
    const base = "inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold transition-all duration-200 ease-out active:scale-95";
    const variants = {
      primary: "bg-primary text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5",
      secondary: "bg-white text-foreground border border-border shadow-sm hover:border-primary/30 hover:shadow-md",
      outline: "border-2 border-primary text-primary hover:bg-primary/5",
    };
    
    const Component = as;
    return <Component ref={ref} className={cn(base, variants[variant as keyof typeof variants], className)} {...props} />;
  }
);
Button.displayName = "Button";

const cardBase = "bg-card rounded-2xl border border-border shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden";

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn(cardBase, className)}>
      {children}
    </div>
  );
}

export function CardLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={cn(cardBase, "block cursor-pointer group", className)}>
      {children}
    </Link>
  );
}

export function Breadcrumbs({ paths }: { paths: { name: string; url?: string }[] }) {
  return (
    <nav className="flex items-center text-sm text-muted-foreground mb-6 overflow-x-auto whitespace-nowrap pb-2">
      <Link href="/" className="hover:text-primary transition-colors">Home</Link>
      {paths.map((path, i) => (
        <React.Fragment key={i}>
          <ChevronRight className="w-4 h-4 mx-2 flex-shrink-0" />
          {path.url ? (
            <Link href={path.url} className="hover:text-primary transition-colors">{path.name}</Link>
          ) : (
            <span className="text-foreground font-medium">{path.name}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}

export function ToolScreenshotPlaceholder({ className }: { className?: string }) {
  return (
    <div className={cn("bg-gradient-to-br from-slate-100 to-slate-50 flex items-center justify-center border-b border-border text-slate-400", className)}>
      <div className="text-center">
        <LayoutDashboard className="w-10 h-10 mx-auto mb-2 text-slate-300" />
        <span className="text-xs font-medium text-slate-400">Product Interface Preview</span>
      </div>
    </div>
  );
}

export function RatingBadge({ rating }: { rating: number }) {
  return (
    <div className="flex items-center bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-bold text-sm">
      <Star className="w-4 h-4 mr-1 fill-current" />
      {rating.toFixed(1)} / 5
    </div>
  );
}

export function ProsConsList({ pros, cons }: { pros: string[]; cons: string[] }) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-green-50/50 rounded-xl p-6 border border-green-100">
        <h4 className="font-bold text-green-800 mb-4 flex items-center">
          <CheckCircle2 className="w-5 h-5 mr-2" /> Pros
        </h4>
        <ul className="space-y-3">
          {pros.map((p, i) => (
            <li key={i} className="flex items-start text-sm text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-red-50/50 rounded-xl p-6 border border-red-100">
        <h4 className="font-bold text-red-800 mb-4 flex items-center">
          <XCircle className="w-5 h-5 mr-2" /> Cons
        </h4>
        <ul className="space-y-3">
          {cons.map((c, i) => (
            <li key={i} className="flex items-start text-sm text-slate-700">
              <XCircle className="w-4 h-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
