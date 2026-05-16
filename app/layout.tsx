import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JG University — Excellence by Choice | Ahmedabad, Gujarat",
  description:
    "JG University is a UGC-approved, tech-driven university in Ahmedabad offering undergraduate, postgraduate, doctoral and certification programs. 60+ years of educational legacy, 95% placement rate.",
  keywords: [
    "JG University",
    "Ahmedabad university",
    "UGC approved university",
    "B.Tech",
    "MBA",
    "Gujarat university",
    "best university in Ahmedabad",
  ],
  openGraph: {
    title: "JG University — Excellence by Choice",
    description:
      "Experience industry-driven education with modern technology and world-class mentorship at Gujarat's premier tech-driven university.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
