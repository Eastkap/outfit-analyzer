import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RECENT_LOOKS } from "@/lib/demo-data";

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 85
      ? { bg: "rgba(200,168,130,0.15)", text: "#C8A882" }
      : score >= 70
      ? { bg: "rgba(224,122,95,0.15)", text: "#E07A5F" }
      : { bg: "rgba(140,130,120,0.15)", text: "#8C8278" };

  return (
    <span
      className="text-xs font-bold px-2 py-0.5 rounded-md"
      style={{ backgroundColor: color.bg, color: color.text }}
    >
      {score}
    </span>
  );
}

export function RecentLooks() {
  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2
              className="text-2xl font-bold"
              style={{ color: "#F5F0EB" }}
            >
              Recent Looks
            </h2>
            <p className="text-sm mt-1" style={{ color: "#8C8278" }}>
              Example analyses from real outfits
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RECENT_LOOKS.map((look) => (
            <Card
              key={look.id}
              className="overflow-hidden border transition-all duration-300 hover:border-sand/30 group"
              style={{
                backgroundColor: "#1E1B18",
                borderColor: "rgba(200,168,130,0.12)",
              }}
            >
              {/* Image placeholder */}
              <div
                className="h-44 relative"
                style={{ background: look.imagePlaceholder }}
              >
                {/* Color dots overlay */}
                <div className="absolute bottom-3 left-3 flex gap-1.5">
                  {look.colors.map((hex) => (
                    <div
                      key={hex}
                      className="w-4 h-4 rounded-full border"
                      style={{
                        backgroundColor: hex,
                        borderColor: "rgba(255,255,255,0.15)",
                      }}
                    />
                  ))}
                </div>

                {/* Score badge */}
                <div className="absolute top-3 right-3">
                  <ScoreBadge score={look.score} />
                </div>
              </div>

              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3
                    className="font-semibold text-sm"
                    style={{ color: "#F5F0EB" }}
                  >
                    {look.name}
                  </h3>
                  <Badge
                    className="text-xs shrink-0"
                    style={{
                      backgroundColor: "rgba(200,168,130,0.1)",
                      color: "#8C8278",
                      border: "none",
                    }}
                  >
                    {look.category}
                  </Badge>
                </div>

                <p
                  className="text-xs leading-relaxed mb-3"
                  style={{ color: "#8C8278" }}
                >
                  {look.feedback}
                </p>

                <div
                  className="text-xs px-3 py-2 rounded-md"
                  style={{
                    backgroundColor: "rgba(200,168,130,0.06)",
                    color: "#C8A882",
                    border: "1px solid rgba(200,168,130,0.12)",
                  }}
                >
                  🛍 {look.shopPick}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
