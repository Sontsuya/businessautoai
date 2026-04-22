import { Link } from "wouter";
import { Star, ArrowRight, ExternalLink, CheckCircle2 } from "lucide-react";
import { Tool } from "@/data/tools";

interface ToolCardProps {
  tool: Tool;
  featured?: boolean;
  rank?: number;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map(s => (
          <svg key={s} className={`w-3.5 h-3.5 ${s <= Math.floor(rating) ? "fill-amber-400 text-amber-400" : s - 0.5 <= rating ? "fill-amber-200 text-amber-300" : "fill-slate-200 text-slate-200"}`} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="text-xs font-bold text-slate-700 ml-0.5">{rating}</span>
    </div>
  );
}

export function ToolCard({ tool, featured = false, rank }: ToolCardProps) {
  return (
    <div className={`group relative flex flex-col h-full bg-white rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 overflow-hidden
      ${featured
        ? "border-blue-200 shadow-[0_0_0_2px_rgba(37,99,235,0.12),0_8px_32px_rgba(0,0,0,0.08)]"
        : "border-slate-200 shadow-[0_1px_4px_rgba(0,0,0,0.06),0_4px_16px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.10),0_8px_32px_rgba(0,0,0,0.06)]"
      }`}
    >
      {/* Gradient Banner */}
      <div className={`relative h-[108px] w-full bg-gradient-to-br ${tool.color} flex items-end px-5 pb-0`}>
        {/* Featured / Rank Badge */}
        {featured && (
          <div className="absolute top-3 right-3 bg-amber-400 text-amber-900 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
            ★ Top Pick
          </div>
        )}
        {rank && !featured && (
          <div className="absolute top-3 right-3 bg-white/20 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-sm">
            #{rank}
          </div>
        )}

        {/* Tool logo circle — floats between banner and body */}
        <div className="absolute -bottom-5 left-5 w-12 h-12 rounded-xl bg-white shadow-md border border-white flex items-center justify-center">
          <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${tool.color}`} />
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-grow px-5 pt-8 pb-5">
        {/* Name + Category + Rating */}
        <div className="mb-3">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h3 className="font-display font-bold text-lg text-slate-900 leading-tight group-hover:text-blue-700 transition-colors">
              {tool.name}
            </h3>
            <StarRating rating={tool.rating} />
          </div>
          <span className="inline-flex items-center text-[11px] font-semibold uppercase tracking-wide text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
            {tool.category}
          </span>
        </div>

        {/* Description */}
        <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-4">
          {tool.description}
        </p>

        {/* Pros */}
        <div className="space-y-1.5 mb-4">
          {tool.pros.slice(0, 2).map((pro, idx) => (
            <div key={idx} className="flex items-start gap-2 text-[13px] text-slate-600">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
              <span className="line-clamp-1">{pro}</span>
            </div>
          ))}
        </div>

        {/* Pricing chip */}
        <div className="flex items-center gap-2 pt-3 border-t border-slate-100 mb-5">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Pricing</span>
          <span className="text-sm font-semibold text-slate-800">{tool.pricing}</span>
        </div>

        {/* CTAs */}
        <div className="mt-auto space-y-2.5">
          <a
            href="#"
            rel="nofollow sponsored"
            target="_blank"
            className="flex items-center justify-center gap-2 w-full h-10 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold transition-colors shadow-sm shadow-blue-200"
          >
            Check Price <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <Link
            href={`/tools/${tool.slug}`}
            className="flex items-center justify-center gap-1 w-full h-9 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-medium transition-colors group/btn"
          >
            Read Review
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
