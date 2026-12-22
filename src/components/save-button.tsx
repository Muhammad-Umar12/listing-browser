"use client";

import { useSavedItems } from "@/components/saved-items-provider";
import type { Listing } from "@/lib/mock-data";

export function SaveButton({ listing }: { listing: Listing }) {
  const { isSaved, toggle } = useSavedItems();
  const saved = isSaved(listing.id);

  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => toggle(listing)}
      className="text-sm font-medium underline"
    >
      {saved ? "❤️ Saved" : "🤍 Save"}
    </button>
  );
}