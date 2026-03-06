# Outfit Analyzer — Design Document

## 1. HERO

**Headline:** Dress better. Know why.

**Subheadline:** Upload any outfit photo and get instant AI-powered style feedback, color harmony analysis, and curated shopping picks to elevate your look.

**Primary CTA:** Analyze My Outfit

---

## 2. FEATURES

| Icon (lucide-react) | Feature | Description |
|---|---|---|
| `Sparkles` | Instant Style Feedback | AI reads your outfit in seconds and gives honest, specific feedback on fit, proportion, and overall cohesion. |
| `Palette` | Color Harmony Analysis | Identifies your palette, flags clashes, and explains which combinations work and why. |
| `CalendarCheck` | Occasion Fit Score | Scores how well your outfit lands for work, date night, casual weekend, or formal events. |
| `ShoppingBag` | Complete the Look | Recommends specific pieces to fill gaps and take the outfit from good to great. |

---

## 3. VISUAL

| Role | Hex | Usage |
|---|---|---|
| **Primary** | `#C8A882` | Warm sand — buttons, highlights, active states |
| **Accent** | `#E07A5F` | Terracotta — scores, badges, CTA emphasis |
| **Background** | `#12100E` | Near-black espresso — main canvas |
| **Surface** | `#1E1B18` | Dark warm brown — cards, panels |
| **Text primary** | `#F5F0EB` | Warm off-white |
| **Text muted** | `#8C8278` | Warm gray — captions, labels |

**Dark-first.** Fashion content is photo-heavy. A dark canvas makes outfit photos pop and gives the product a premium, editorial feel.

---

## 4. EMPTY STATE

- A pulsing dashed-border drop zone styled like a polaroid frame, centered on screen
- Inside: a `Shirt` lucide icon in sand with "Drop your fit here" and "JPG, PNG, HEIC — up to 10MB"
- Below: three ghost/shimmer cards fanned in an arc, hinting at what a result looks like
- Headline above: **"Your wardrobe, honestly reviewed."**
- Subtle 1px dot texture on background (3% opacity) — never a blank void

---

## 5. DEMO DATA

Pre-loaded as a "Recent Looks" feed below the upload zone:

**Look 1 — Weekend Streetwear** | Score: 84 | "Add one warm accent to avoid looking washed out." | Buy: Terracotta coach jacket

**Look 2 — Business Casual** | Score: 71 | "Analogous palette reads safe — elevate with a darker belt." | Buy: Dark cognac leather belt

**Look 3 — Night Out** | Score: 91 | "Excellent silhouette. One silver accessory softens the severity." | Buy: Thin silver chain necklace

**Look 4 — Festival** | Score: 78 | "Olive and faded black are natural companions. Wide leg balances the chunky sole." | Buy: Washed canvas crossbody bag

---

## 6. TONE

**Editorial · Warm · Direct · Tactile · Confident · Minimal-luxe**
