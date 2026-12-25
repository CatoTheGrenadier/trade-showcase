import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ApexPrecision Industrial | Global B2B Manufacturer",
  description:
    "Factory-direct precision manufacturing, OEM/ODM industrial components, ISO 9001 certified.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
