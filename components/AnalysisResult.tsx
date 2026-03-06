"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Palette, CalendarCheck, Star } from "lucide-react";
import { OutfitAnalysis } from "@/lib/types";

interface AnalysisResultProps {
  analysis: OutfitAnalysis;
  imageUrl: string;
}

function ScoreRing({ score }: { score: number }) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? "#C8A882" : score >= 60 ? "#E07A5F" : "#8C8278";

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="120" height="120" className="-rotate-90">
        {/* Track */}
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="rgba(200,168,130,0.1)"
          strokeWidth="8"
        />
        {/* Fill */}
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.2s ease-out" }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-3xl font-bold" style={{ color: "#F5F0EB" }}>
          {score}
        </div>
        <div className="text-xs" style={{ color: "#8C8278" }}>
          / 100
        </div>
      </div>
    </div>
  );
}

function OccasionBar({ label, score }: { label: string; score: number }) {
  const color = score >= 80 ? "#C8A882" : score >= 60 ? "#E07A5F" : "#8C8278";
  return (
    <div className="flex items-center gap-3">
      <span
        className="text-sm w-24 shrink-0 capitalize"
        style={{ color: "#8C8278" }}
      >
        {label === "dateNight" ? "Date night" : label.charAt(0).toUpperCase() + label.slice(1)}
      </span>
      <div
        className="flex-1 h-1.5 rounded-full overflow-hidden"
        style={{ backgroundColor: "rgba(200,168,130,0.1)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{ width: `${score}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-sm w-8 text-right font-medium" style={{ color: "#F5F0EB" }}>
        {score}
      </span>
    </div>
  );
}

export function AnalysisResult({ analysis, imageUrl }: AnalysisResultProps) {
  return (
    <div className="space-y-6">
      {/* Top row: image + score + feedback */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Outfit image */}
        <Card
          style={{ backgroundColor: "#1E1B18", borderColor: "rgba(200,168,130,0.12)" }}
        >
          <CardContent className="p-3">
            <img
              src={imageUrl}
              alt="Your outfit"
              className="w-full rounded-lg object-cover"
              style={{ maxHeight: "300px", objectFit: "cover" }}
            />
          </CardContent>
        </Card>

        {/* Score + feedback */}
        <Card
          className="md:col-span-2"
          style={{ backgroundColor: "#1E1B18", borderColor: "rgba(200,168,130,0.12)" }}
        >
          <CardContent className="p-6 flex flex-col justify-between h-full gap-4">
            <div className="flex items-start gap-6">
              <ScoreRing score={analysis.overallScore} />
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Star size={14} style={{ color: "#C8A882" }} />
                  <span className="text-sm font-medium" style={{ color: "#C8A882" }}>
                    Style Score
                  </span>
                </div>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#F5F0EB" }}
                >
                  {analysis.feedback}
                </p>
              </div>
            </div>

            {/* Occasion scores */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <CalendarCheck size={14} style={{ color: "#C8A882" }} />
                <span className="text-sm font-medium" style={{ color: "#C8A882" }}>
                  Occasion Scores
                </span>
              </div>
              <div className="space-y-2.5">
                {Object.entries(analysis.occasionScores).map(([occ, score]) => (
                  <OccasionBar key={occ} label={occ} score={score} />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Color analysis */}
      <Card style={{ backgroundColor: "#1E1B18", borderColor: "rgba(200,168,130,0.12)" }}>
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Palette size={16} style={{ color: "#C8A882" }} />
            <span className="font-semibold" style={{ color: "#F5F0EB" }}>
              Color Analysis
            </span>
          </div>
          <div className="flex flex-wrap gap-3 mb-4">
            {analysis.colorAnalysis.palette.map((color) => (
              <div key={color.hex} className="flex flex-col items-center gap-1.5">
                <div
                  className="w-10 h-10 rounded-lg border"
                  style={{
                    backgroundColor: color.hex,
                    borderColor: "rgba(200,168,130,0.2)",
                  }}
                />
                <span className="text-xs" style={{ color: "#8C8278" }}>
                  {color.name}
                </span>
              </div>
            ))}
          </div>
          <div className="space-y-1">
            <p className="text-sm" style={{ color: "#F5F0EB" }}>
              <span style={{ color: "#8C8278" }}>Harmony: </span>
              {analysis.colorAnalysis.harmony}
            </p>
            <p className="text-sm" style={{ color: "#F5F0EB" }}>
              <span style={{ color: "#8C8278" }}>Tip: </span>
              {analysis.colorAnalysis.suggestion}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Shop picks */}
      <Card style={{ backgroundColor: "#1E1B18", borderColor: "rgba(200,168,130,0.12)" }}>
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <ShoppingBag size={16} style={{ color: "#C8A882" }} />
            <span className="font-semibold" style={{ color: "#F5F0EB" }}>
              Complete the Look
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {analysis.shopPicks.map((pick, i) => (
              <div
                key={i}
                className="p-4 rounded-lg"
                style={{
                  backgroundColor: "rgba(200,168,130,0.06)",
                  border: "1px solid rgba(200,168,130,0.12)",
                }}
              >
                <div
                  className="font-medium text-sm mb-1"
                  style={{ color: "#F5F0EB" }}
                >
                  {pick.item}
                </div>
                <div className="text-xs mb-2" style={{ color: "#8C8278" }}>
                  {pick.reason}
                </div>
                <Badge
                  className="text-xs"
                  style={{
                    backgroundColor: "rgba(224,122,95,0.15)",
                    color: "#E07A5F",
                    border: "none",
                  }}
                >
                  {pick.priceRange}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
