import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SaaS Benefits",
  description: "Premium SaaS deals for startups and indie founders"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-neutral-950 text-neutral-100 antialiased">
        <main className="max-w-7xl mx-auto px-6">
          {children}
        </main>
      </body>
    </html>
  );
}
