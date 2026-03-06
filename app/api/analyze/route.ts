import { NextRequest, NextResponse } from "next/server";
import { DEMO_ANALYSIS } from "@/lib/demo-data";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { image } = body;

    if (!image) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;

    // If no API key, return mock demo response
    if (!apiKey) {
      await new Promise((r) => setTimeout(r, 1800)); // simulate latency
      return NextResponse.json(DEMO_ANALYSIS);
    }

    const base64Image = image.includes(",") ? image.split(",")[1] : image;
    const mimeType = image.startsWith("data:image/png") ? "image/png" : "image/jpeg";

    const openaiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o",
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: `You are a professional fashion stylist with a direct, honest voice. Analyze the outfit in the image. Respond with valid JSON only — no markdown, no explanations outside the JSON.

Return exactly this structure:
{
  "overallScore": number (0-100, be honest),
  "feedback": "2-3 sentences of direct, specific feedback on fit, proportion, and cohesion",
  "colorAnalysis": {
    "palette": [
      { "hex": "#XXXXXX", "name": "color name" }
    ],
    "harmony": "brief description of the color relationship",
    "suggestion": "one specific actionable color suggestion"
  },
  "occasionScores": {
    "work": number,
    "dateNight": number,
    "casual": number,
    "formal": number
  },
  "shopPicks": [
    { "item": "specific item name", "reason": "why it would elevate the look", "priceRange": "$XX–$XX" }
  ]
}

Rules:
- overallScore: be honest. A basic hoodie + jeans is ~60. A well-composed outfit is ~80+. 90+ is rare.
- palette: 4-5 colors actually visible in the image
- shopPicks: exactly 3 items, specific (not "a belt" — "a slim cognac leather belt")`,
          },
          {
            role: "user",
            content: [
              {
                type: "image_url",
                image_url: {
                  url: `data:${mimeType};base64,${base64Image}`,
                  detail: "high",
                },
              },
              {
                type: "text",
                text: "Analyze this outfit and respond with the JSON structure.",
              },
            ],
          },
        ],
        max_tokens: 1000,
      }),
    });

    if (!openaiResponse.ok) {
      const error = await openaiResponse.text();
      console.error("OpenAI error:", error);
      // Fallback to demo data on error
      return NextResponse.json(DEMO_ANALYSIS);
    }

    const data = await openaiResponse.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return NextResponse.json(DEMO_ANALYSIS);
    }

    const analysis = JSON.parse(content);
    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Analyze route error:", error);
    return NextResponse.json(DEMO_ANALYSIS);
  }
}
