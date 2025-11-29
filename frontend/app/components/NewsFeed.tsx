"use client";

import { NewsCard } from "./NewsCard";

export default function NewsFeed({ initialNews }: { initialNews: any[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {initialNews.map((news: any, idx: number) => (
        <NewsCard
          key={idx}
          title={news.title}
          source={news.source}
          summary={news.summary}
          sentiment={news.sentiment || "Neutral"}
          time={news.published_at}
          url={news.url}
        />
      ))}
    </div>
  );
}
