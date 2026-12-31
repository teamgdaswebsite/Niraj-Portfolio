import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nirajportfolio-three.vercel.app"),
  title: "Niraj Kumar — AI Product Designer, Bengaluru",
  description:
    "Niraj Kumar — AI Product Designer (3.5+ years, Bengaluru, Immediate Joiner). Senior UI/UX Designer at ICEM Infonet (Jun 2023 – Sep 2026): 4 UX case studies, 3 AI product prototypes, 9 live websites, and 100+ component Design System.",
  alternates: {
    canonical: "https://nirajportfolio-three.vercel.app",
  },
  openGraph: {
    title: "Niraj Kumar — AI Product Designer, Bengaluru",
    description:
      "AI Product Designer (3.5+ years, Bengaluru, Immediate Joiner) — 4 UX case studies, 3 AI product prototypes, 9 live shipped websites, and 100+ component Design System.",
    url: "https://nirajportfolio-three.vercel.app",
    siteName: "Niraj Kumar Portfolio",
    images: ["/behance/di-health/cover.webp"],
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('nk-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
