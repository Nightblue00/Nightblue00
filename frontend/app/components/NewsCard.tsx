"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "../lib/utils";

interface NewsCardProps {
  title: string;
  source: string;
  summary: string;
  sentiment: string;
  time: string;
  url: string;
}

export function NewsCard({ title, source, summary, sentiment, time, url }: NewsCardProps) {
  const getSentimentColor = (s: string) => {
    const sl = s.toLowerCase();
    if (sl === "positive") return "bg-green-500/10 text-green-500 border-green-500/20";
    if (sl === "negative") return "bg-red-500/10 text-red-500 border-red-500/20";
    return "bg-gray-500/10 text-gray-500 border-gray-500/20";
  };

  const getIcon = (s: string) => {
    const sl = s.toLowerCase();
    if (sl === "positive") return <TrendingUp className="w-4 h-4" />;
    if (sl === "negative") return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  }

  return (
    <div className="p-4 rounded-xl border border-gray-800 bg-gray-900/50 hover:bg-gray-900 transition-colors">
      <div className="flex justify-between items-start mb-2">
        <span className="text-xs font-mono text-gray-400">{source} • {new Date(time).toLocaleTimeString()}</span>
        <div className={cn("flex items-center gap-1 text-xs px-2 py-1 rounded-full border", getSentimentColor(sentiment))}>
          {getIcon(sentiment)}
          <span className="uppercase font-bold">{sentiment}</span>
        </div>
      </div>
      <h3 className="text-lg font-bold text-gray-100 mb-2 leading-tight">
        <a href={url} target="_blank" rel="noreferrer" className="hover:underline decoration-blue-500 underline-offset-4">
            {title}
        </a>
      </h3>
      <p className="text-sm text-gray-400 line-clamp-2">{summary}</p>
    </div>
  );
}
