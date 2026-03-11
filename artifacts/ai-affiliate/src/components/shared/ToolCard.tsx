import { Link } from "wouter";
import { Star, ArrowRight, ExternalLink, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Tool } from "@/data/tools";
import { Badge } from "@/components/ui/badge";

interface ToolCardProps {
  tool: Tool;
  featured?: boolean;
}

export function ToolCard({ tool, featured = false }: ToolCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden hover-elevate border-slate-200">
      {/* Image Placeholder Gradient */}
      <div className={`h-40 w-full bg-gradient-to-br ${tool.color} relative p-6 flex flex-col justify-end`}>
        {featured && (
          <Badge className="absolute top-4 right-4 bg-white/90 text-slate-900 hover:bg-white border-none shadow-sm font-semibold backdrop-blur-sm">
            Top Pick
          </Badge>
        )}
        <h3 className="text-white text-3xl font-display font-bold drop-shadow-md">{tool.name}</h3>
      </div>

      <CardContent className="p-6 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <Badge variant="secondary" className="bg-slate-100 text-slate-600 hover:bg-slate-100">
            {tool.category}
          </Badge>
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-bold text-slate-700">{tool.rating}</span>
          </div>
        </div>
        
        <p className="text-slate-600 text-sm mb-6 flex-grow">
          {tool.description}
        </p>

        <div className="space-y-2 mb-6">
          {tool.pros.slice(0, 2).map((pro, idx) => (
            <div key={idx} className="flex items-start gap-2 text-sm text-slate-600">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
              <span>{pro}</span>
            </div>
          ))}
        </div>
        
        <div className="text-sm font-medium text-slate-900 bg-slate-50 p-3 rounded-lg border border-slate-100 mb-2">
          Pricing: <span className="font-normal text-slate-600">{tool.pricing}</span>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0 flex flex-col gap-3">
        <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 text-white group">
          <a href="#" rel="nofollow sponsored" target="_blank">
            Check Price 
            <ExternalLink className="w-4 h-4 ml-2 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </Button>
        <Button asChild variant="outline" className="w-full border-slate-200 text-slate-700 hover:bg-slate-50 group">
          <Link href={`/tools/${tool.slug}`}>
            Read Full Review
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
        <p className="text-[10px] text-slate-400 text-center w-full mt-1">
          Contains affiliate links
        </p>
      </CardFooter>
    </Card>
  );
}
