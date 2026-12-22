"use client";

import { useState } from "react";
import { listings, categories, formatPrice } from "@/lib/mock-data";
import { SearchBox } from "@/components/search-box";
import { SaveButton } from "@/components/save-button";
import { SavedCount } from "@/components/saved-count";
import { useDebounce } from "@/hooks/use-debounce";
import { useLocalStorage } from "@/hooks/use-local-storage";

export function ListingBrowser() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const [category, setCategory] = useLocalStorage("campusmart:category", "All");

  const filtered = listings.filter((listing) => {
    const matchesQuery = listing.title.toLowerCase().includes(debouncedQuery.toLowerCase());
    const matchesCategory = category === "All" || listing.category === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Browse campus listings</h2>
          <p className="text-sm text-slate-600">Find books, electronics and accessories.</p>
        </div>
        <SavedCount />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchBox value={query} onChange={setQuery} />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
          className="rounded-md border border-slate-300 bg-white px-3 py-2"
        >
          {categories.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>

      {query !== debouncedQuery && (
        <p className="text-sm text-indigo-600" aria-live="polite">Searching…</p>
      )}

      {filtered.length === 0 ? (
        <p className="rounded-lg border bg-white p-6 text-slate-600">No listings found.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((listing) => (
            <article key={listing.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">{listing.category}</p>
              <h3 className="mt-2 font-semibold">{listing.title}</h3>
              <p className="mt-2 min-h-12 text-sm text-slate-600">{listing.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <strong>{formatPrice(listing.price)}</strong>
                <SaveButton listing={listing} />
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}