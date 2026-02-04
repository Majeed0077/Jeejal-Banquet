import Header from "../components/Header";
import Hero from "../components/Hero";
import InfoBar from "../components/InfoBar";
import Gallery from "../components/Gallery";
import Packages from "../components/Packages";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import StickyBottomBar from "../components/StickyBottomBar";

export default function HomePage() {
  return (
    <main className="relative overflow-x-hidden bg-ivory">
      {/* ===== Watermark Pair 1 (Gallery/Packages area) ===== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-340px] top-[400px] h-[680px] w-[680px] opacity-[0.55] z-0 watermark-rotate"
        style={{
          backgroundImage: "url(/patterns/ajrak-watermark-circle.svg)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
          backgroundPosition: "center",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-340px] top-[400px] h-[680px] w-[680px] opacity-[0.55] z-0 watermark-rotate"
        style={{
          backgroundImage: "url(/patterns/ajrak-watermark-circle.svg)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
          backgroundPosition: "center",
        }}
      />

      {/* ===== Watermark Pair 2 (Get in Touch area) ===== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-340px] top-[1500px] h-[680px] w-[680px] opacity-[0.55] z-0 watermark-rotate"
        style={{
          backgroundImage: "url(/patterns/ajrak-watermark-circle.svg)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
          backgroundPosition: "center",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-340px] top-[1500px] h-[680px] w-[680px] opacity-[0.55] z-0 watermark-rotate"
        style={{
          backgroundImage: "url(/patterns/ajrak-watermark-circle.svg)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
          backgroundPosition: "center",
        }}
      />

      {/* Content above watermarks */}
      <div className="relative z-10">
        <Header />
        <Hero />
        <InfoBar />
        <Gallery />
        <Packages />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
