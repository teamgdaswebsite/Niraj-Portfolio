import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import WorkSection from "@/components/WorkSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen w-full bg-white text-[#0E0E0E] flex flex-col">
      <SmoothScroll />
      <Navbar />
      <main className="w-full flex flex-col">
        <HeroSection />
        <AboutSection />
        <WorkSection />
      </main>
      <Footer />
    </div>
  );
}
