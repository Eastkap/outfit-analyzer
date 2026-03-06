"use client";

import { useState, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Shirt, Upload, Loader2, RotateCcw } from "lucide-react";
import { OutfitAnalysis } from "@/lib/types";
import { AnalysisResult } from "./AnalysisResult";

type UploadState = "idle" | "preview" | "loading" | "result";

export function OutfitUploader() {
  const [state, setState] = useState<UploadState>("idle");
  const [imageUrl, setImageUrl] = useState<string>("");
  const [isDragOver, setIsDragOver] = useState(false);
  const [analysis, setAnalysis] = useState<OutfitAnalysis | null>(null);
  const [error, setError] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file (JPG, PNG, HEIC, WebP)");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("File too large. Max 10MB.");
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = (e) => {
      setImageUrl(e.target?.result as string);
      setState("preview");
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleAnalyze = async () => {
    if (!imageUrl) return;
    setState("loading");
    setError("");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: imageUrl }),
      });

      if (!res.ok) throw new Error("Analysis failed");
      const data = await res.json();
      setAnalysis(data);
      setState("result");
    } catch {
      setError("Something went wrong. Please try again.");
      setState("preview");
    }
  };

  const handleReset = () => {
    setState("idle");
    setImageUrl("");
    setAnalysis(null);
    setError("");
  };

  if (state === "result" && analysis) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold" style={{ color: "#F5F0EB" }}>
            Your Analysis
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            style={{ color: "#8C8278" }}
          >
            <RotateCcw size={14} className="mr-2" />
            New Outfit
          </Button>
        </div>
        <AnalysisResult analysis={analysis} imageUrl={imageUrl} />
      </div>
    );
  }

  if (state === "loading") {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-6">
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center"
          style={{ backgroundColor: "rgba(200,168,130,0.1)" }}
        >
          <Loader2 size={36} style={{ color: "#C8A882" }} className="animate-spin" />
        </div>
        <div className="text-center">
          <p className="font-medium mb-1" style={{ color: "#F5F0EB" }}>
            Reading your outfit…
          </p>
          <p className="text-sm" style={{ color: "#8C8278" }}>
            Color analysis, occasion scoring, style feedback
          </p>
        </div>
        {/* Shimmer cards */}
        <div className="grid grid-cols-3 gap-4 w-full mt-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-24 rounded-xl animate-pulse"
              style={{ backgroundColor: "rgba(200,168,130,0.06)" }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (state === "preview") {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold" style={{ color: "#F5F0EB" }}>
            Ready to analyze
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            style={{ color: "#8C8278" }}
          >
            <RotateCcw size={14} className="mr-1" />
            Change
          </Button>
        </div>
        <div
          className="rounded-xl overflow-hidden border"
          style={{ borderColor: "rgba(200,168,130,0.15)" }}
        >
          <img
            src={imageUrl}
            alt="Your outfit"
            className="w-full max-h-80 object-contain"
            style={{ backgroundColor: "#1E1B18" }}
          />
        </div>
        {error && (
          <p className="text-sm" style={{ color: "#E07A5F" }}>
            {error}
          </p>
        )}
        <Button
          size="lg"
          className="w-full h-12 font-semibold text-base"
          style={{ backgroundColor: "#C8A882", color: "#12100E" }}
          onClick={handleAnalyze}
        >
          Analyze This Outfit
        </Button>
      </div>
    );
  }

  // Idle state — drop zone
  return (
    <div>
      <div
        className={`relative rounded-2xl border-2 border-dashed p-12 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${
          isDragOver ? "scale-[1.02]" : ""
        }`}
        style={{
          borderColor: isDragOver ? "#C8A882" : "rgba(200,168,130,0.25)",
          backgroundColor: isDragOver
            ? "rgba(200,168,130,0.06)"
            : "rgba(200,168,130,0.02)",
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />

        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 drop-zone-pulse"
          style={{ backgroundColor: "rgba(200,168,130,0.1)" }}
        >
          <Shirt size={32} style={{ color: "#C8A882" }} />
        </div>

        <p className="text-lg font-semibold mb-1" style={{ color: "#F5F0EB" }}>
          Drop your fit here
        </p>
        <p className="text-sm mb-5" style={{ color: "#8C8278" }}>
          JPG, PNG, HEIC, WebP — up to 10MB
        </p>

        <Button
          size="sm"
          variant="outline"
          className="pointer-events-none"
          style={{
            borderColor: "rgba(200,168,130,0.3)",
            color: "#C8A882",
            backgroundColor: "transparent",
          }}
        >
          <Upload size={14} className="mr-2" />
          Browse Files
        </Button>
      </div>

      {error && (
        <p className="text-sm mt-3" style={{ color: "#E07A5F" }}>
          {error}
        </p>
      )}
    </div>
  );
}
