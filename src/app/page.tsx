import Link from "next/link";
import { ListingBrowser } from "@/components/listing-browser";
import { NewsletterForm } from "@/components/newsletter-form";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-8">
      <header className="flex flex-col gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-indigo-700">CampusMart</h1>
          <p className="text-sm text-slate-600">Your campus marketplace</p>
        </div>
        <Link href="/saved" className="font-medium text-indigo-700 underline">View saved items →</Link>
      </header>

      <ListingBrowser />

      <footer className="space-y-3 rounded-xl bg-indigo-50 p-6">
        <h2 className="text-xl font-semibold">Join our newsletter</h2>
        <p className="text-sm text-slate-600">Get weekly campus deals in your university inbox.</p>
        <NewsletterForm />
      </footer>
    </main>
  );
}