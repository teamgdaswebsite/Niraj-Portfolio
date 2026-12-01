import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Niraj Kumar — UI/UX Designer",
  description:
    "Typography-led portfolio for Niraj Kumar, Senior UI/UX Product Designer in Bengaluru: selected work, case studies, design systems, and contact.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#0E0E0E] antialiased selection:bg-[#FF4D17] selection:text-white overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
