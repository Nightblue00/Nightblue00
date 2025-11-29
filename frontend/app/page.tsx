import { fetchNews } from "./lib/utils";
import NewsFeed from "./components/NewsFeed";
import { MarketTicker } from "./components/MarketTicker";

export default async function Home() {
  const news = await fetchNews("general");

  return (
    <main className="min-h-screen bg-black text-gray-100 font-sans selection:bg-blue-500/30">
      <MarketTicker />

      <div className="container mx-auto px-4 py-8">
        <header className="mb-10 flex flex-col md:flex-row justify-between items-end border-b border-gray-800 pb-6">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
              MarketPulse AI
            </h1>
            <p className="text-gray-400">
              Aggregatore di notizie finanziarie potenziato dall'Intelligenza Artificiale.
            </p>
          </div>
          <div className="mt-4 md:mt-0">
             <span className="text-xs font-mono text-green-500 border border-green-500/30 bg-green-500/10 px-2 py-1 rounded">
                ● LIVE FEED
             </span>
          </div>
        </header>

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              Ultime Notizie
            </h2>
          </div>

          <NewsFeed initialNews={news} />
        </section>
      </div>
    </main>
  );
}
