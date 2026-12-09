# Design References & Visual Architecture Notes
**Project:** Mubarak Arabian Mandi House (`@Kachiguda`, Hyderabad)  
**Target Direction:** *Royal Arabian Majlis at Night* — Warm, dark, intimate luxury Arabian fine dining.

---

## 1. Mobbin Plugin Status (Step 0 Disclosure)

Per Step 0, I invoked the installed **Mobbin MCP** server (`mobbin_mobbin:search_sections`) before writing any code. The MCP server refused the query with the following error message:

> `Mobbin MCP requires a paid plan. Upgrade at https://mobbin.com/pricing?utm_source=antigravity&utm_medium=ai-assistant&utm_source_platform=mcp to continue.`

**Policy Note:** No Mobbin references, screens, or URLs were retrieved, and **none have been fabricated**. In accordance with Step 0 item 4, this document records architectural layout, typography, spacing, menu presentation, booking flow, and motion principles drawn directly from luxury fine-dining web engineering standards and the project's explicit design brief.

---

## 2. Benchmark Architectural & UX Patterns ("Royal Arabian Majlis at Night")

### A. Visual System & Surface Hierarchy
- **Primary Canvas (`--bg-primary: #0E0B09`):** Deep espresso black creates a candlelit dining room atmosphere, letting roasted saffron rice, brass tableware, and antique gold typography glow naturally without bright screens or white-box glare.
- **Alternating Section Surface (`--bg-secondary: #14231E`):** Deep midnight heritage green separates editorial chapters (Ambiance & Heritage, Reservations, Location) from `#0E0B09` sections without harsh borders.
- **Gold & Text Contrast Tokens:**
  - `--gold: #C9A24D`, `--gold-soft: #E3C77A`, `--gold-deep: #8F6F2A`
  - `--ivory: #F4EBDD` (primary reading text, >12:1 contrast against `#0E0B09`)
  - `--sand: #B9A98F` (secondary metadata, >6:1 contrast against `#0E0B09` and `#14231E`, passing WCAG AA)
  - `--line: rgba(201, 162, 77, 0.25)` (hairline architectural rules)
- **Sacred Ornamentation (Restraint Rule):** Subtle 5–8% opacity geometric Islamic mashrabiya / 8-point Khatam star lattice SVG as an ambient backdrop and slim ornamental SVG hairline dividers replacing `"✦"`. Strictly zero neon glows, saturated party lights, or SaaS gradient blobs.

### B. Typography Pairing & Rhythm
- **Display & Dish Headings (`Cormorant Garamond`, weights 300–500):** Large, light-weight editorial serif with subtle negative tracking on hero titles (`clamp(2.5rem, 5vw, 4.5rem)`) for an understated Michelin/hotel-dining editorial feel.
- **Section Eyebrows & Labels (`Cinzel` or uppercase `Inter`):** Generous letter-spacing (`0.18em–0.24em`) at legible `13px–14px` sizing (`font-display: swap`).
- **Body, Prices & Form UI (`Inter` / `Plus Jakarta Sans`, weights 300–400):** Crisp geometric sans at `16px+` (`1rem`) minimum on mobile, using `font-variant-numeric: tabular-nums` so prices (`₹930`, `₹1,395`) align cleanly.
- **Arabic Decorative Accent (`Amiri` or `Reem Kufi`):** Used sparingly in the Hero (`مبارك · مندي`) and Footer (`بيت المندي العربي`) as `aria-hidden="true"` cultural texture.

### C. Section Layout Patterns
1. **Header (`sticky` / `fixed` overlay):** Transparent over the full-viewport Hero, smoothly transitioning on scroll (`> 48px`) to `rgba(14, 11, 9, 0.92)` with `backdrop-filter: blur(12px)` and a `1px solid var(--line)` bottom border. Single slim utility line (`4.7★ · Open 12:00 PM – 12:30 AM · +91 80968 08181`) above or integrated cleanly so mobile chrome stays compact (`<= 76px`). Logo left, 4 centered links, single gold-outline `"Book a Table"` CTA right.
2. **Full-Viewport Hero:** Dark editorial vignette scrim over `hero_mandi_banquet` with a slow, continuous `transform: scale(1 -> 1.07)` Ken Burns zoom (`18s ease-out`), generous breathing room around the `"Kachiguda · Hyderabad"` label, `h1` `"Authentic Arabian Mandi with a Modern Nizam Twist"`, one concise sentence, two buttons (`Reserve a Table` filled gold gradient, `View Menu` gold outline), and a single slim metric strip below (`4.7★ · ₹1,300 for two · Open till 12:30 AM · Direct WhatsApp booking`).
3. **Signature Preparations (Editorial Alternating Rows):** Replace the 3-card equal grid with 3 spacious asymmetrical alternating 50/50 image-and-text rows. Images sit inside **mihrab arch-shaped CSS clip-paths / border-radii** (`border-radius: 999px 999px 10px 10px`), paired with serif titles, delicate gold pricing (`₹930 · ₹1,395`), concise 1–2 line culinary notes, and a text link (`Explore Category →`) featuring a sliding gold hairline underline on hover.
4. **Ambiance & Heritage + Lightbox Gallery:** Opens with a large editorial `Cormorant Garamond` italic pull quote, concise heritage paragraph, 2-column amenities list with custom fine-line antique-gold SVGs (no `"✓"` emoji characters), and an asymmetrical 6–8 image gallery inside arch/editorial frames with keyboard-accessible (`Esc`, `←`, `→`) soft dark lightbox (covering PDR, majlis seating, Kunafa & Saudi Champagne, kebabs, seafood & mix platters).
5. **Interactive Menu (Editorial List + Slim Sticky Bar):**
   - Solves the current 360px mobile bloat (`286px` sticky bar) by collapsing the sticky controls into a compact single horizontal-scroll category tab strip (`scroll-snap-type: x mandatory`) with animated gold active underline, plus an inline search/Veg-NonVeg minimal toggle row cleanly above or compactly docked without overlapping adjacent cards.
   - Replaces heavy photo cards with refined editorial menu rows: **small arch thumbnail (optional/lazy crisp thumbnail) + Dish Name (left) + dotted hairline leader (`border-bottom: 1px dotted var(--line)`) + Gold Price (right)**, one-line description, inline `6px` green/crimson dietary dot inside a `12px` square border, subtle variant pills (`1 Pc · ₹315`, `2 Pcs · ₹565`, etc.) + `Pre-note` action, and one discreet muted footnote at the bottom for allergen disclosure.
6. **Table Reservations (Majlis Concierge Panel):**
   - Centered dark surface card (`#14231E` / `#130F0C`) with hairline gold frame and subtle inner ornament.
   - Minimal bottom-underline inputs with CSS floating labels (`:placeholder-shown` + `:focus-within`).
   - Interactive enhancements while preserving 100% of existing IDs/logic: selectable **Lunch (`12:00 PM – 4:00 PM`)** and **Dinner (`4:30 PM – 12:00 AM`)** chip groups syncing to the time value; a `- 4 +` **Party Size stepper (`1–30`)** keeping `< 1` and `> 30` validation & `#largePartyAlert` intact; 3 concise booking guidelines with line-art gold SVG icons; and rich inline confirmation state in `#bookingModalBackdrop` alongside WhatsApp handoff.
7. **Location & Footer:**
   - Location card cleanly integrates Ganeriwal Complex address, daily hours (`12:00 PM – 12:30 AM`), vector payment icons (`Visa / Mastercard / RuPay / Google Pay / Apple Pay / Cash`), valet & street parking note, custom dark-toned filtered Google Map (`filter: grayscale(35%) invert(92%) contrast(92%) hue-rotate(180deg)` or subtle dark sepia integration without breaking iframe readability), and `"Get Directions"` + `"Call Now"` CTAs.
   - Minimal 4-column Footer (`Logo + Arabic accent + tagline`, `Explore`, `Contact`, `Socials` via gold SVG icons — zero raw URLs displayed) over one unified legal block (`100% Zabiha Halal`, `FSSAI 13623011000399`, `DPDP Act 2023`, allergen & tax disclosure).
8. **Mobile Bottom Bar:** Fixed dark glassmorphism bar (`rgba(14, 11, 9, 0.90)` + `backdrop-filter: blur(14px)`), gold SVG icons, active state indicator, and `padding-bottom: env(safe-area-inset-bottom)`.

### D. Motion Discipline
- Scroll reveal via `IntersectionObserver`: subtle `opacity: 0 -> 1` and `translateY(18px) -> 0` over `700ms cubic-bezier(0.22, 1, 0.36, 1)` with gentle `60ms–80ms` staggers.
- Zero spring/bounce keyframes (`ease-out` / editorial decelerate only).
- Full `@media (prefers-reduced-motion: reduce)` override disabling hero zoom, parallax, and reveal translations.
