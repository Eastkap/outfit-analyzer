"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, ArrowDown } from "lucide-react";

interface HeroSectionProps {
  onCTAClick: () => void;
}

export function HeroSection({ onCTAClick }: HeroSectionProps) {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(200,168,130,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
        <Badge
          className="mb-6 inline-flex items-center gap-1.5 text-xs px-3 py-1"
          style={{
            backgroundColor: "rgba(200,168,130,0.12)",
            color: "#C8A882",
            border: "1px solid rgba(200,168,130,0.25)",
          }}
        >
          <Sparkles size={12} />
          Powered by GPT-4o Vision
        </Badge>

        <h1
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight"
          style={{ color: "#F5F0EB" }}
        >
          Dress better.{" "}
          <span style={{ color: "#C8A882" }}>Know why.</span>
        </h1>

        <p
          className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: "#8C8278" }}
        >
          Upload any outfit photo and get instant AI-powered style feedback,
          color harmony analysis, occasion scores, and curated picks to elevate
          your look.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            onClick={onCTAClick}
            className="h-12 px-8 text-base font-semibold transition-all hover:scale-105"
            style={{
              backgroundColor: "#C8A882",
              color: "#12100E",
            }}
          >
            <Sparkles size={18} className="mr-2" />
            Analyze My Outfit
          </Button>

          <Button
            size="lg"
            variant="ghost"
            onClick={onCTAClick}
            className="h-12 px-8 text-base"
            style={{ color: "#8C8278" }}
          >
            See Example
            <ArrowDown size={16} className="ml-2" />
          </Button>
        </div>

        {/* Stats row */}
        <div className="mt-16 flex flex-col sm:flex-row gap-8 justify-center items-center">
          {[
            { label: "Outfits analyzed", value: "12,400+" },
            { label: "Avg score improvement", value: "+18 pts" },
            { label: "Response time", value: "< 5 sec" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-2xl font-bold"
                style={{ color: "#C8A882" }}
              >
                {stat.value}
              </div>
              <div className="text-sm mt-1" style={{ color: "#8C8278" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
