"use client";

import { useEffect, useState } from "react";

type TestSeries = {
  _id: string;
  title: string;
  thumbnailUrl?: string;
  priceOriginal: number;
  priceSale: number;
  isFree: boolean;
  externalLink?: string;
};

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function TestSeriesPage() {
  const [items, setItems] = useState<TestSeries[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_BASE}/api/public/test-series`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load test series");
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("Invalid response");
        setItems(data);
      })
      .catch(() => { if (!controller.signal.aborted) setError(true); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [attempt]);

  const filtered = items.filter((item) => item.title.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Test Series</h1>
            <p className="mt-2 text-sm text-slate-600">Find the right test series for your preparation.</p>
          </div>
          <input type="search" aria-label="Search test series" placeholder="Search test series..." value={search} onChange={(event) => setSearch(event.target.value)} className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 sm:w-80" />
        </div>
        {loading ? <p className="py-12 text-center text-slate-600">Loading test series...</p> : error ? (
          <div className="py-12 text-center text-slate-600" role="alert">
            <p>Unable to load test series. Please try again.</p>
            <button onClick={() => { setLoading(true); setError(false); setAttempt((value) => value + 1); }} className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Try Again</button>
          </div>
        ) : filtered.length === 0 ? <p className="py-12 text-center text-slate-600">{search.trim() ? "No test series match your search." : "No test series available yet. Check back soon!"}</p> : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <article key={item._id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                {item.thumbnailUrl ? <img src={item.thumbnailUrl} alt={item.title} className="h-48 w-full object-cover" /> : <div className="flex h-48 items-center justify-center bg-blue-600 text-xl font-bold text-white">Test Series</div>}
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="mb-5 text-lg font-semibold text-slate-900">{item.title}</h2>
                  <div className="mt-auto flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-2">
                      {(item.isFree || item.priceSale > 0 || item.priceOriginal > 0) && (
                        <span className={`text-xl font-bold ${item.isFree ? "text-green-600" : "text-slate-900"}`}>
                          {item.isFree ? "FREE" : `₹${item.priceSale > 0 ? item.priceSale : item.priceOriginal}`}
                        </span>
                      )}
                      {!item.isFree && item.priceOriginal > 0 && item.priceSale > 0 && item.priceOriginal > item.priceSale && (
                        <span className="text-sm text-slate-400 line-through">₹{item.priceOriginal}</span>
                      )}
                    </div>
                    {item.externalLink?.trim() ? <a href={item.externalLink.trim()} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">View Details</a> : <span className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-500">View Details</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
