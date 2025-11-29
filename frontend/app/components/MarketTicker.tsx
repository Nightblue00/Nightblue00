"use client";

import { useEffect, useState } from "react";
import { fetchMarketData } from "../lib/utils";
import { ArrowUp, ArrowDown } from "lucide-react";

export function MarketTicker() {
  const [data, setData] = useState<any[]>([]);
  const symbols = ["AAPL", "BTC", "EURUSD", "NVDA"];

  useEffect(() => {
    const loadData = async () => {
        const promises = symbols.map(s => fetchMarketData(s));
        const results = await Promise.all(promises);
        setData(results.filter(r => r !== null));
    };
    loadData();
    // Refresh every 10s
    const interval = setInterval(loadData, 10000);
    return () => clearInterval(interval);
  }, []);

  if (data.length === 0) return <div className="h-12 bg-gray-900 animate-pulse border-b border-gray-800"></div>;

  return (
    <div className="w-full bg-gray-950 border-b border-gray-800 overflow-hidden whitespace-nowrap py-2 flex items-center">
      <div className="animate-ticker flex gap-8 px-4">
        {data.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 font-mono text-sm">
                <span className="font-bold text-gray-300">{item.symbol}</span>
                <span className="text-white">{item.price}</span>
                <span className={`flex items-center ${item.change_percent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {item.change_percent >= 0 ? <ArrowUp className="w-3 h-3"/> : <ArrowDown className="w-3 h-3"/>}
                    {Math.abs(item.change_percent)}%
                </span>
            </div>
        ))}
      </div>
    </div>
  );
}
