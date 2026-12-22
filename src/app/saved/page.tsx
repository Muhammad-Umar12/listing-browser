import { SavedList } from "@/components/saved-list";

export default function SavedPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-3xl font-bold text-indigo-700">Saved items</h1>
        <p className="mt-1 text-sm text-slate-600">Your favourites from CampusMart.</p>
      </div>
      <SavedList />
    </main>
  );
}