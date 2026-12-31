import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import CommandPalette from "@/components/CommandPalette";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import WorkSection from "@/components/WorkSection";
import DesignSystemSection from "@/components/DesignSystemSection";
import WritingActivitySection from "@/components/WritingActivitySection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--fg)] flex flex-col relative">
      <SmoothScroll />
      <CommandPalette />
      <Navbar />

      <main className="w-full flex flex-col">
        <HeroSection />
        <div className="spacer" />
        <AboutSection />
        <div className="spacer" />
        <WorkSection />
        <div className="spacer" />
        <DesignSystemSection />
        <WritingActivitySection />
      </main>

      <Footer />
    </div>
  );
}
