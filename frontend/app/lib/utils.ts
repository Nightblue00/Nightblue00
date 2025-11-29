
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// API Utilities
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export async function fetchNews(category: string = "general") {
  try {
    const res = await fetch(`${API_BASE_URL}/news?category=${category}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch news');
    return res.json();
  } catch (e) {
    console.error(e);
    return [];
  }
}

export async function fetchMarketData(symbol: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/market/${symbol}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch market data');
    return res.json();
  } catch (e) {
    console.error(e);
    return null;
  }
}
