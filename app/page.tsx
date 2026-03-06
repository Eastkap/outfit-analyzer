"use client";

import { useRef } from "react";
import { HeroSection } from "@/components/HeroSection";
import { FeaturesGrid } from "@/components/FeaturesGrid";
import { OutfitUploader } from "@/components/OutfitUploader";
import { RecentLooks } from "@/components/RecentLooks";
import { Footer } from "@/components/Footer";
import { Shirt } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const analyzerRef = useRef<HTMLDivElement>(null);

  const scrollToAnalyzer = () => {
    analyzerRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav
        className="sticky top-0 z-50 border-b"
        style={{
          backgroundColor: "rgba(18,16,14,0.9)",
          backdropFilter: "blur(12px)",
          borderColor: "rgba(200,168,130,0.1)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-md flex items-center justify-center"
              style={{ backgroundColor: "rgba(200,168,130,0.12)" }}
            >
              <Shirt size={14} style={{ color: "#C8A882" }} />
            </div>
            <span className="font-semibold text-sm" style={{ color: "#F5F0EB" }}>
              Outfit Analyzer
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/blog"
              className="text-sm transition-colors hover:text-primary"
              style={{ color: "#8C8278" }}
            >
              Blog
            </Link>
          </div>
        </div>
      </nav>

      {/* Main */}
      <main>
        <HeroSection onCTAClick={scrollToAnalyzer} />
        <FeaturesGrid />

        {/* Analyzer section */}
        <section ref={analyzerRef} className="py-16" id="analyze">
          <div className="max-w-3xl mx-auto px-4">
            <div className="text-center mb-10">
              <h2
                className="text-3xl md:text-4xl font-bold mb-4"
                style={{ color: "#F5F0EB" }}
              >
                Your wardrobe, honestly reviewed.
              </h2>
              <p className="text-lg" style={{ color: "#8C8278" }}>
                Drop an outfit photo. Get real feedback in seconds.
              </p>
            </div>
            <OutfitUploader />
          </div>
        </section>

        <RecentLooks />
      </main>

      <Footer />
    </div>
  );
}
