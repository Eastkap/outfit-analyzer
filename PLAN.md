# Outfit Analyzer — Implementation Plan

## Stack
- Next.js 15 (App Router)
- Tailwind v4
- shadcn/ui
- TypeScript
- lucide-react
- OpenAI gpt-4o vision API (via server-side API route — key never on client)

## Color Tokens (from DESIGN.md)
```css
--color-primary: #C8A882;      /* warm sand */
--color-accent: #E07A5F;       /* terracotta */
--color-bg: #12100E;           /* near-black espresso */
--color-surface: #1E1B18;      /* dark warm brown */
--color-text: #F5F0EB;         /* warm off-white */
--color-muted: #8C8278;        /* warm gray */
```

## File Structure
```
app/
  layout.tsx          ← dark class on <html>, Inter font, global CSS vars
  page.tsx            ← Main page: Hero + Features + Analyzer + Recent Looks
  globals.css         ← Custom color vars, dot-texture background
  blog/
    page.tsx          ← Blog listing (one article)
    [slug]/
      page.tsx        ← Full article renderer (reads BLOG content)
  api/
    analyze/
      route.ts        ← POST: base64 image → OpenAI vision → JSON response
components/
  HeroSection.tsx     ← Full-width, headline + subheadline + CTA + badge
  FeaturesGrid.tsx    ← 3-col responsive, shadcn Card, lucide icons
  OutfitUploader.tsx  ← Drop zone with polaroid styling + drag-over state
  AnalysisResult.tsx  ← Score ring + feedback + color palette + occasion bars + shop picks
  RecentLooks.tsx     ← Demo data feed, cards with score badge
  BlogCard.tsx        ← Single article preview card
  Footer.tsx          ← Brand + tagline + Made by Jacobo + /blog link
lib/
  demo-data.ts        ← Pre-loaded "Recent Looks" from DESIGN.md
  types.ts            ← OutfitAnalysis, RecentLook types
```

## Sections

### 1. Hero Section (py-24)
- Full-width, centered
- Headline: "Dress better. Know why." — large, white, serif-ish weight
- Subheadline: 1 sentence value prop
- Two buttons: "Analyze My Outfit" (primary, sand) + "See Example" (ghost)
- Subtle badge: "Powered by GPT-4o Vision"
- Background: dot-texture on espresso

### 2. Features Grid (py-16)
- 3 columns desktop, 1 column mobile
- Cards: shadcn Card, surface background
- Icons: Sparkles, Palette, CalendarCheck, ShoppingBag (lucide)
- Sand icon color, terracotta hover glow

### 3. Analyzer Section (py-16)
The core interactive tool:

**Upload State:**
- Polaroid-style dashed drop zone
- Shirt icon + "Drop your fit here" + file size hint
- Supports drag-and-drop + click-to-browse
- Preview thumbnail once file selected

**Loading State:**
- Skeleton shimmer cards
- "Reading your outfit…" animated text

**Results State:**
- Score ring (circular progress, terracotta fill) with big number
- Feedback paragraph
- Color palette: 5 colored swatches + labels
- Occasion scores: horizontal bars (work / date night / casual / formal)
- Shop picks: 3 cards with item name + reason + price range

### 4. Recent Looks Feed (py-12)
- Horizontal scroll on mobile, 4-col grid on desktop
- Demo data from DESIGN.md pre-loaded
- Each card: look name, score badge (color-coded), one-line feedback excerpt
- "Analyze yours →" CTA below

### 5. Blog Section (/blog)
- `/blog` route: listing page with one article card (BlogCard)
- `/blog/[slug]` route: full article with frontmatter title, tags, prose body
- BLOG.md content rendered via `next-mdx-remote` or inline string

### 6. Footer
- Product name + tagline
- "Made by Jacobo with love ❤️"
- Links: Home, Blog, Analyze
- Subtle divider line

## API Route: /api/analyze

```typescript
POST /api/analyze
Body: { image: string }  // base64 data URL

Response: {
  overallScore: number,
  feedback: string,
  colorAnalysis: { palette: string[], harmony: string, suggestion: string },
  occasionScores: { work: number, dateNight: number, casual: number, formal: number },
  shopPicks: Array<{ item: string, reason: string, priceRange: string }>
}
```

If OPENAI_API_KEY not set → return mock demo response so app still works.

## Demo Data (from DESIGN.md)

Pre-populated "Recent Looks":
1. Weekend Streetwear | Score: 84 | "Add one warm accent to avoid looking washed out."
2. Business Casual | Score: 71 | "Analogous palette reads safe — elevate with a darker belt."
3. Night Out | Score: 91 | "Excellent silhouette. One silver accessory softens the severity."
4. Festival | Score: 78 | "Olive and faded black are natural companions."

## Design Bar: Linear/Vercel/Lemon Squeezy
- py-24 hero, py-16 sections
- max-w-6xl mx-auto px-4
- Real typography scale (text-5xl hero, text-xl sub)
- Smooth transitions on hover/load
- Score ring SVG animation on load
- Dark mode only (no toggle needed)
