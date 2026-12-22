"use client";

import { useSavedItems } from "@/components/saved-items-provider";
import { formatPrice } from "@/lib/mock-data";

export function SavedCount() {
  const { items, clear } = useSavedItems();
  const total = items.reduce((sum, i) => sum + i.price, 0);

  return (
    <p className="text-sm text-slate-700">
      ❤️ {items.length} saved · {formatPrice(total)}{" "}
      {items.length > 0 && (
        <button type="button" onClick={clear} className="underline">
          clear
        </button>
      )}
    </p>
  );
}