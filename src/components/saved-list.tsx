"use client";

import Link from "next/link";
import { useSavedItems } from "@/components/saved-items-provider";
import { formatPrice } from "@/lib/mock-data";

export function SavedList() {
  const { items } = useSavedItems();

  if (items.length === 0) {
    return <p className="rounded-lg border bg-white p-6 text-slate-600">Nothing saved yet</p>;
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <article key={item.id} className="flex flex-col gap-2 rounded-lg border bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase text-indigo-600">{item.category}</p>
            <h2 className="font-semibold">{item.title}</h2>
            <p className="text-sm text-slate-600">{item.description}</p>
          </div>
          <strong>{formatPrice(item.price)}</strong>
        </article>
      ))}
      <Link href="/" className="inline-block text-sm text-indigo-700 underline">Back to listings</Link>
    </div>
  );
}