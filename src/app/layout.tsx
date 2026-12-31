import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nirajportfolio-three.vercel.app"),
  title: "Niraj Kumar — AI Product Designer, Bengaluru",
  description:
    "AI Product Designer — I design, vibe-code and ship live products. 3.5+ years, 10 live products, Figma design systems with 100+ components. Immediate Joiner in Bengaluru.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Niraj Kumar — AI Product Designer, Bengaluru",
    description:
      "AI Product Designer — 3.5+ years, 10 live products, Figma design systems with 100+ components. Immediate Joiner.",
    url: "https://nirajportfolio-three.vercel.app",
    siteName: "Niraj Kumar Portfolio",
    type: "website",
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
