import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Shirt, ArrowLeft, Calendar, Clock } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "I Built an AI Outfit Analyzer in One Night — Outfit Analyzer Blog",
  description:
    "How I shipped a fashion AI tool overnight using Next.js, Tailwind v4, and the OpenAI vision API.",
};

export default function BlogArticle() {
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
            href="/blog"
            className="flex items-center gap-1.5 text-sm transition-colors"
            style={{ color: "#8C8278" }}
          >
            <ArrowLeft size={14} />
            All posts
          </Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 py-16">
        {/* Article header */}
        <div className="mb-10">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {["webdev", "javascript", "typescript", "productivity"].map((tag) => (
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

          <h1
            className="text-3xl md:text-4xl font-bold mb-4 leading-tight"
            style={{ color: "#F5F0EB" }}
          >
            I Built an AI Outfit Analyzer in One Night (and It Roasted My Wardrobe)
          </h1>

          <div
            className="flex items-center gap-4 text-sm"
            style={{ color: "#8C8278" }}
          >
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              March 6, 2026
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} />
              5 min read
            </span>
            <span>by Jacobo</span>
          </div>
        </div>

        {/* Article body */}
        <article
          className="prose prose-invert max-w-none space-y-6"
          style={{ color: "#F5F0EB" }}
        >
          <p style={{ color: "#C0B8B0", lineHeight: "1.8" }}>
            I dress like a developer. Meaning: I think I&apos;m fine until someone takes a photo of me at an event and I look like I raided a lost-and-found bin.
          </p>
          <p style={{ color: "#C0B8B0", lineHeight: "1.8" }}>
            The real problem isn&apos;t that I don&apos;t care — it&apos;s that I don&apos;t have a framework for <em>why</em> something works or doesn&apos;t. I can&apos;t look at an outfit and tell you the color theory. I don&apos;t know what &ldquo;occasion fit&rdquo; means for a business casual dinner vs. a casual Friday. I just grab what seems okay and hope.
          </p>
          <p style={{ color: "#C0B8B0", lineHeight: "1.8" }}>
            So I built the tool I actually needed: upload a photo, get brutally honest AI feedback.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4" style={{ color: "#F5F0EB" }}>
            The Core Insight
          </h2>
          <p style={{ color: "#C0B8B0", lineHeight: "1.8" }}>
            Fashion advice on the internet is mostly vibes. YouTube videos 12 minutes long. Reddit posts where the consensus is &ldquo;it depends.&rdquo; What I wanted was structured output: a score, a reason, and a specific next purchase.
          </p>
          <p style={{ color: "#C0B8B0", lineHeight: "1.8" }}>
            The insight was treating outfit analysis like a <strong style={{ color: "#F5F0EB" }}>rubric</strong>, not a conversation. Instead of &ldquo;what do you think of this outfit?&rdquo;, you ask &ldquo;score this on four dimensions and return JSON.&rdquo; That&apos;s the difference between a chatbot and a tool.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4" style={{ color: "#F5F0EB" }}>
            Technical Decisions
          </h2>
          <p style={{ color: "#C0B8B0", lineHeight: "1.8" }}>
            <strong style={{ color: "#F5F0EB" }}>Stack:</strong> Next.js 15 + Tailwind v4 + shadcn/ui + TypeScript. This is my default now. Zero regrets, builds fast, looks professional.
          </p>
          <p style={{ color: "#C0B8B0", lineHeight: "1.8" }}>
            <strong style={{ color: "#F5F0EB" }}>Vision API:</strong> OpenAI&apos;s gpt-4o with a structured prompt and JSON response mode. The trick is giving it explicit scoring criteria:
          </p>

          <div
            className="rounded-xl overflow-hidden my-6"
            style={{ backgroundColor: "#1E1B18", border: "1px solid rgba(200,168,130,0.15)" }}
          >
            <div
              className="px-4 py-2 text-xs font-mono"
              style={{
                backgroundColor: "rgba(200,168,130,0.06)",
                borderBottom: "1px solid rgba(200,168,130,0.1)",
                color: "#8C8278",
              }}
            >
              app/api/analyze/route.ts
            </div>
            <pre
              className="p-4 text-sm overflow-x-auto leading-relaxed font-mono"
              style={{ color: "#C8A882" }}
            >
{`const systemPrompt = \`You are a professional fashion stylist.
Analyze the outfit and respond with valid JSON only:
{
  "overallScore": number (0-100),
  "feedback": "2-3 sentences of direct, specific feedback",
  "colorAnalysis": {
    "palette": [{"hex": "#XXXXXX", "name": "..."}],
    "harmony": string,
    "suggestion": string
  },
  "occasionScores": { "work": number, "dateNight": number,
    "casual": number, "formal": number },
  "shopPicks": [{ "item": string, "reason": string, "priceRange": string }]
}\`;`}
            </pre>
          </div>

          <p style={{ color: "#C0B8B0", lineHeight: "1.8" }}>
            Structured output mode means I never have to parse freeform text. It either returns valid JSON or throws — which I handle gracefully with a fallback to demo data.
          </p>

          <p style={{ color: "#C0B8B0", lineHeight: "1.8" }}>
            <strong style={{ color: "#F5F0EB" }}>The upload flow</strong> was the messiest part. I went through three approaches before landing on a simple FileReader → base64 → API route pattern. Server-side handles the OpenAI call so the key never touches the client.
          </p>

          <div
            className="rounded-xl overflow-hidden my-6"
            style={{ backgroundColor: "#1E1B18", border: "1px solid rgba(200,168,130,0.15)" }}
          >
            <div
              className="px-4 py-2 text-xs font-mono"
              style={{
                backgroundColor: "rgba(200,168,130,0.06)",
                borderBottom: "1px solid rgba(200,168,130,0.1)",
                color: "#8C8278",
              }}
            >
              API call
            </div>
            <pre
              className="p-4 text-sm overflow-x-auto leading-relaxed font-mono"
              style={{ color: "#C8A882" }}
            >
{`const base64Image = body.image.split(',')[1];
const response = await openai.chat.completions.create({
  model: 'gpt-4o',
  messages: [{
    role: 'user',
    content: [
      { type: 'image_url',
        image_url: { url: \`data:image/jpeg;base64,\${base64Image}\` } },
      { type: 'text', text: 'Analyze this outfit.' }
    ]
  }],
  response_format: { type: 'json_object' }
});`}
            </pre>
          </div>

          <p style={{ color: "#C0B8B0", lineHeight: "1.8" }}>
            <strong style={{ color: "#F5F0EB" }}>Demo data:</strong> I pre-loaded four &ldquo;Recent Looks&rdquo; with real scores, feedback, and shopping picks. The app never looks empty. This is non-negotiable — empty states kill conversion and make it feel unfinished.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4" style={{ color: "#F5F0EB" }}>
            What Surprised Me
          </h2>
          <p style={{ color: "#C0B8B0", lineHeight: "1.8" }}>
            How good the color analysis actually is. I expected vague responses like &ldquo;the colors clash.&rdquo; Instead it correctly identified that two greens in the same look were analogous (good) but both desaturated (problem), and suggested a warm accent to break the monotony. That&apos;s actual fashion knowledge.
          </p>
          <p style={{ color: "#C0B8B0", lineHeight: "1.8" }}>
            The <strong style={{ color: "#F5F0EB" }}>occasion scoring</strong> was also more nuanced than expected. It picked up on things like &ldquo;this works for casual but the silhouette reads too relaxed for a business dinner.&rdquo; It&apos;s not just vibes — it&apos;s reading context.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4" style={{ color: "#F5F0EB" }}>
            What I&apos;d Do Next
          </h2>
          <ol className="space-y-3" style={{ color: "#C0B8B0" }}>
            {[
              "Real shopping links — right now picks are descriptive, not purchasable. Plugging in an affiliate API (ASOS, Nordstrom) would make this monetizable overnight.",
              "Wardrobe history — log your looks over time, see your style evolving, spot patterns.",
              "Before/after mode — upload two outfits, compare scores, see which lands better.",
              "Mobile-first sharing — the real use case is 'I'm about to leave, is this okay?' needs to be a 10-second flow.",
            ].map((item, i) => (
              <li key={i} className="flex gap-3" style={{ lineHeight: "1.8" }}>
                <span
                  className="shrink-0 w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold mt-0.5"
                  style={{
                    backgroundColor: "rgba(200,168,130,0.12)",
                    color: "#C8A882",
                  }}
                >
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ol>

          <div
            className="mt-12 p-6 rounded-xl"
            style={{
              backgroundColor: "rgba(200,168,130,0.06)",
              border: "1px solid rgba(200,168,130,0.2)",
            }}
          >
            <p className="font-semibold mb-2" style={{ color: "#F5F0EB" }}>
              Try it yourself
            </p>
            <p style={{ color: "#C0B8B0", lineHeight: "1.8" }}>
              The app is live. Upload anything — gym clothes, a suit, your most chaotic festival outfit. It handles it all.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 mt-4 font-semibold transition-colors"
              style={{ color: "#C8A882" }}
            >
              👉 outfit-analyzer.vercel.app →
            </Link>
            <p className="mt-3 text-sm" style={{ color: "#8C8278" }}>
              Fair warning: it doesn&apos;t sugarcoat. If your belt doesn&apos;t match, it will tell you. That&apos;s the point.
            </p>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
