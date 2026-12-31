import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design System Proof — 100+ Component Figma System | Niraj Kumar",
  description:
    "Figma Design System proof by Niraj Kumar (AI Product Designer): component examples, Auto Layout, color & type tokens, state variants, and usage rules.",
  alternates: {
    canonical: "/design-system",
  },
  openGraph: {
    title: "Design System Proof — 100+ Component Figma System | Niraj Kumar",
    description:
      "Figma Design System proof: buttons, inputs, cards, navigation, color & type tokens, variants, and usage rules.",
    url: "https://nirajportfolio-three.vercel.app/design-system",
    type: "website",
  },
};

export default function DesignSystemLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
