import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Palette, CalendarCheck, ShoppingBag } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Instant Style Feedback",
    description:
      "AI reads your outfit in seconds and gives honest, specific feedback on fit, proportion, and overall cohesion.",
  },
  {
    icon: Palette,
    title: "Color Harmony Analysis",
    description:
      "Identifies your palette, flags clashes, and explains which color combinations work — and why.",
  },
  {
    icon: CalendarCheck,
    title: "Occasion Fit Score",
    description:
      "Scores how well your outfit lands for work, date night, casual weekend, or formal events.",
  },
  {
    icon: ShoppingBag,
    title: "Complete the Look",
    description:
      "Recommends specific pieces to fill gaps and take the outfit from good to great.",
  },
];

export function FeaturesGrid() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: "#F5F0EB" }}
          >
            Everything your stylist would tell you
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#8C8278" }}>
            But without the $200/hour consultation fee.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="border transition-all duration-300 hover:border-sand/40 group"
                style={{
                  backgroundColor: "#1E1B18",
                  borderColor: "rgba(200,168,130,0.12)",
                }}
              >
                <CardContent className="p-6">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-colors group-hover:bg-terracotta/20"
                    style={{ backgroundColor: "rgba(200,168,130,0.12)" }}
                  >
                    <Icon
                      size={20}
                      style={{ color: "#C8A882" }}
                      className="transition-colors group-hover:text-accent"
                    />
                  </div>
                  <h3
                    className="font-semibold text-base mb-2"
                    style={{ color: "#F5F0EB" }}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#8C8278" }}>
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
