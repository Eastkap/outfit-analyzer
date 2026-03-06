import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Footer } from "@/components/Footer";
import { Shirt, ArrowLeft, Calendar, Clock } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Outfit Analyzer",
  description: "How I built this in one night — a dev blog about shipping an AI fashion tool.",
};

const articles = [
  {
    slug: "the-outfit-ai",
    title: "I Built an AI Outfit Analyzer in One Night (and It Roasted My Wardrobe)",
    description:
      "How I shipped a fashion AI tool overnight using Next.js, Tailwind v4, and the OpenAI vision API — color analysis, occasion scoring, and shopping picks from a single photo.",
    date: "March 6, 2026",
    readTime: "5 min read",
    tags: ["webdev", "javascript", "typescript", "productivity"],
  },
];

export default function BlogPage() {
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
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm transition-colors"
            style={{ color: "#8C8278" }}
          >
            <ArrowLeft size={14} />
            Back to app
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-16">
        <div className="mb-12">
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "#F5F0EB" }}
          >
            Blog
          </h1>
          <p style={{ color: "#8C8278" }}>
            Build notes, lessons learned, and the honest story behind Outfit Analyzer.
          </p>
        </div>

        <div className="space-y-6">
          {articles.map((article) => (
            <Link key={article.slug} href={`/blog/${article.slug}`}>
              <Card
                className="border transition-all duration-300 hover:border-sand/30 cursor-pointer group"
                style={{
                  backgroundColor: "#1E1B18",
                  borderColor: "rgba(200,168,130,0.12)",
                }}
              >
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {article.tags.map((tag) => (
                      <Badge
                        key={tag}
                        className="text-xs"
                        style={{
                          backgroundColor: "rgba(200,168,130,0.1)",
                          color: "#8C8278",
                          border: "none",
                        }}
                      >
                        #{tag}
                      </Badge>
                    ))}
                  </div>

                  <h2
                    className="text-xl font-bold mb-2 group-hover:text-primary transition-colors"
                    style={{ color: "#F5F0EB" }}
                  >
                    {article.title}
                  </h2>

                  <p className="text-sm leading-relaxed mb-4" style={{ color: "#8C8278" }}>
                    {article.description}
                  </p>

                  <div
                    className="flex items-center gap-4 text-xs"
                    style={{ color: "#8C8278" }}
                  >
                    <span className="flex items-center gap-1.5">
                      <Calendar size={12} />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={12} />
                      {article.readTime}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
