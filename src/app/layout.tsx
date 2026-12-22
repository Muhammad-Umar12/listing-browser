import type { Metadata } from "next";
import "./globals.css";
import { SavedItemsProvider } from "@/components/saved-items-provider";

export const metadata: Metadata = {
  title: "CampusMart",
  description: "Campus marketplace activity for CS554 Lecture 6",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <SavedItemsProvider>{children}</SavedItemsProvider>
      </body>
    </html>
  );
}