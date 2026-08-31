Krypton Dev Digital Solutions Inc. — Team Portfolio
React + TypeScript Implementation Plan

This plan re-scopes the sketch/black-and-white team portfolio for a React + TypeScript build. It assumes Vite as the build tool, Tailwind for layout/utility styling, Framer Motion for the interactive moments (hero draw-in, card-deck gallery), and Rough.js for the hand-drawn sketch rendering. Everything content-wise (team bios, CVs, logo, gallery images) stays placeholder until real assets exist.

---

1. Tech stack

| Layer | Choice | Why |
|---|---|---|
| Build tool | Vite | Fast dev server, native TS support, matches your existing Next.js/React habits without SSR overhead this project doesn't need |
| Framework | React 18 + TypeScript | Requested |
| Styling | Tailwind CSS + a small set of custom CSS variables for the sketch theme tokens | Utility-first for layout, custom tokens for the design system (ink/paper colors, fonts) |
| Sketch rendering | `roughjs` | Same hand-drawn rectangle/circle/line technique from the HTML version, wrapped in a reusable `<SketchBox>` component |
| Animation | `framer-motion` | Card-deck "deal" animation, hero draw-in, scroll reveals, counters |
| Icons | `lucide-react` | Lightweight line icons that match the sketch aesthetic (stroke-based) |
| Fonts | Space Grotesk, Caveat, Inter, JetBrains Mono via `@fontsource` packages (self-hosted, no runtime Google Fonts dependency) | Matches the four-role type system from the HTML version |
| Deployment | Vercel | Matches your existing workflow (portfolio site, Roppets) |

Install:
```bash
npm create vite@latest krypton-portfolio -- --template react-ts
cd krypton-portfolio
npm install roughjs framer-motion lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install @fontsource/space-grotesk @fontsource/caveat @fontsource/inter @fontsource/jetbrains-mono
```

---

2. Folder structure

```
src/
├── main.tsx
├── App.tsx
├── index.css                    # tailwind base + CSS variables (design tokens)
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx            # nav + logo placeholder + mobile burger
│   │   └── Footer.tsx
│   │
│   ├── ui/
│   │   ├── SketchBox.tsx         # rough.js wrapper: box | fill | circle | line variants
│   │   ├── Chip.tsx              # tech stack tag
│   │   ├── Button.tsx            # sketch-bordered button (solid | outline)
│   │   ├── Counter.tsx           # animated count-up, IntersectionObserver-driven
│   │   └── SectionHeading.tsx    # eyebrow + h2 + supporting copy, reused per section
│   │
│   └── sections/
│       ├── Hero.tsx              # animated SVG line-draw brand mark + CTAs + stat counters
│       ├── About.tsx             # mission + 4-step process pillars
│       ├── TechStack.tsx         # grouped chip lists, data-driven
│       ├── Team.tsx              # team grid + CV download
│       ├── GitContributions.tsx  # placeholder heatmap + tooltips
│       ├── CaseStudies.tsx       # STAR-format accordion list
│       ├── Gallery.tsx           # card-deck component (see §5)
│       ├── Results.tsx           # metric cards with counters
│       ├── Testimonials.tsx      # rotating quote carousel
│       └── Contact.tsx           # placeholder form (no real submit handler yet)
│
├── data/
│   ├── techStack.ts
│   ├── team.ts
│   ├── caseStudies.ts
│   ├── galleryItems.ts
│   ├── results.ts
│   └── testimonials.ts
│
├── hooks/
│   ├── useSketch.ts              # returns a ref + redraws rough.js shape on resize
│   ├── useInView.ts              # thin wrapper around IntersectionObserver
│   └── useCardDeck.ts            # deck order state + next()/prev() logic
│
├── utils/
│   └── downloadPlaceholderCV.ts  # generates a Blob and triggers download
│
├── types/
│   └── index.ts                  # TeamMember, CaseStudy, GalleryItem, TechGroup, Testimonial, Metric
│
└── assets/
    └── placeholders/
        ├── logo-placeholder.svg
        ├── avatar-placeholder.svg
        └── gallery-placeholder.svg
```

This mirrors the HTML build's sections 1:1, so nothing from the approved design gets lost in translation — it's just componentized.

---

3. Core types (`types/index.ts`)

```ts
export interface TeamMember {
  id: string;
  name: string;          // "[Placeholder Name]" until real
  role: string;
  bio: string;
  skills: string[];
  avatarUrl?: string;    // undefined -> render sketch placeholder avatar
  cvUrl?: string;        // undefined -> generate placeholder CV client-side
}

export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  situation: string;
  task: string;
  action: string;
  result: string;
  metrics: { value: string; label: string }[];
}

export interface GalleryItem {
  id: string;
  label: string;
  tag: string;
  imageUrl?: string;     // undefined -> sketch placeholder illustration
}

export interface TechGroup {
  id: string;
  title: string;
  note: string;          // e.g. "// what users touch"
  items: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  clientRole: string;
}

export interface Metric {
  id: string;
  value: number;
  suffix: string;
  label: string;
}
```

Populate `data/*.ts` with the same placeholder content already drafted in the HTML version (team roles, the three STAR case studies, 6 gallery items, 5 tech groups, results, testimonials) — just typed against these interfaces instead of inline objects.

---

4. The sketch rendering system (`SketchBox` + `useSketch`)

This is the piece that carries the whole visual identity, so it gets its own contract.

`useSketch.ts`
```ts
import { useRef, useEffect } from "react";
import rough from "roughjs";

type SketchVariant = "line" | "fill" | "circle" | "logo";

export function useSketch(variant: SketchVariant, seed = 1) {
  const containerRef = useRef(null);
  const svgRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const draw = () => {
      if (svgRef.current) svgRef.current.remove();
      const { width, height } = el.getBoundingClientRect();
      if (width < 2 || height < 2) return;

      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      svg.classList.add("sketch-svg");
      el.prepend(svg);
      svgRef.current = svg;

      const rc = rough.svg(svg);
      const opts = { stroke: "#161616", strokeWidth: 1.6, roughness: 1.6, bowing: 1.2, seed };

      if (variant === "fill") {
        svg.appendChild(rc.rectangle(2, 2, width - 4, height - 4, { ...opts, fill: "#161616", fillStyle: "solid" }));
      } else if (variant === "circle") {
        svg.appendChild(rc.circle(width / 2, height / 2, Math.min(width, height) - 6, opts));
      } else {
        svg.appendChild(rc.rectangle(2, 2, width - 4, height - 4, opts));
      }
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => ro.disconnect();
  }, [variant, seed]);

  return containerRef;
}
```

`SketchBox.tsx` wraps this into a drop-in component:
```tsx
interface SketchBoxProps extends React.HTMLAttributes {
  variant?: "line" | "fill" | "circle" | "logo";
  seed?: number;
}

export function SketchBox({ variant = "line", seed = 1, className, children, ...rest }: SketchBoxProps) {
  const ref = useSketch(variant, seed);
  return (
    


      {children}
    


  );
}
```

Using `ResizeObserver` instead of a global `window resize` listener (as the HTML version did) is the one real upgrade here — it redraws only the boxes that actually changed size, which matters more in React where layout shifts happen per-component.

Every bordered element from the HTML version (nav logo, buttons, pillars, chips, team cards, case study rows, gallery cards, result cards, testimonial card) becomes `...`.

---

5. Gallery card-deck component

This is the most stateful piece, so it's worth planning explicitly.

`useCardDeck.ts`
```ts
export function useCardDeck(itemCount: number) {
  const [order, setOrder] = useState(() => Array.from({ length: itemCount }, (_, i) => i));
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const next = () => {
    setDirection("next");
    setOrder((prev) => [...prev.slice(1), prev[0]]);
  };
  const prev = () => {
    setDirection("prev");
    setOrder((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
  };

  return { order, direction, next, prev };
}
```

`Gallery.tsx` renders the top 4 items of `order` as a stack (`AnimatePresence` + `motion.div` from Framer Motion), with per-position `transform` (rotation, y-offset, scale) identical to the HTML version's math. On `next()`, the front card exits with a `x: -160, rotate: -18, opacity: 0` animation (dealt off to the left); on `prev()`, the incoming card enters from the right with the mirrored motion. Framer Motion's `layout` prop handles the reflow of the remaining stack automatically, which is cleaner than the manual `setTimeout` re-render used in the HTML version.

Image slots: `GalleryItem.imageUrl` is optional. While undefined, render the same hand-drawn placeholder illustration (mountain/sun sketch icon) used in the HTML version, via an inline SVG component (``).

---

## 6. CV download placeholder

`utils/downloadPlaceholderCV.ts`
```ts
export function downloadPlaceholderCV(name: string, role: string) {
  const content = `KRYPTON DEV DIGITAL SOLUTIONS INC.
PLACEHOLDER CURRICULUM VITAE

Name: ${name}
Role: ${role}

This is a placeholder CV file.
Replace with the team member's real PDF resume before publishing.
`;
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${name.replace(/[^a-z0-9]/gi, "_")}_CV_placeholder.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
```
Swap this for a real `cvUrl` per team member (linked PDF in `public/cvs/`) once actual resumes exist — the `Team.tsx` component should prefer `member.cvUrl` and fall back to this generator.

---

## 7. Section-by-section notes

| Section | Key interaction | Data source |
|---|---|---|
| `Hero` | SVG stroke-dashoffset draw-in animated with Framer Motion `pathLength`, triggered once on mount | static |
| `About` | 4 pillars, scroll-reveal via `useInView` | static |
| `TechStack` | none, static grouped chips | `data/techStack.ts` |
| `Team` | CV download button per card | `data/team.ts` |
| `GitContributions` | hover tooltip per cell, seeded pseudo-random placeholder values (keep the same seeded-random function so the graph looks the same every load, not random per render) | generated in-component |
| `CaseStudies` | accordion expand/collapse, `AnimatePresence` height animation | `data/caseStudies.ts` |
| `Gallery` | card-deck deal animation (§5) | `data/galleryItems.ts` |
| `Results` | count-up on scroll into view | `data/results.ts` |
| `Testimonials` | dot navigation + 6s auto-rotate interval (clear on unmount) | `data/testimonials.ts` |
| `Contact` | form calls `onSubmit={e => e.preventDefault()}` and shows a toast/alert placeholder; wire to a real handler (e.g. Resend, like the personal portfolio site) when ready | static |

---

## 8. Build roadmap

Suggested order — each phase produces something visibly working, so you can sanity-check against the original HTML mockup as you go:

1. **Scaffold** — Vite + TS + Tailwind + fonts installed, `index.css` tokens ported from the HTML `:root` variables, base layout (`Header`, `Footer`, `App.tsx` section shell) in place with no styling polish yet.
2. **Sketch system** — `useSketch` + `SketchBox` built and proven on one element (e.g. the logo box) before touching anything else. Get this right first since every other section depends on it.
3. **Static sections** — `Hero` (without the draw-in animation yet), `About`, `TechStack`, `Results`, `Testimonials` — these are mostly layout + data, no complex state.
4. **Team + CV download** — `Team.tsx` + `downloadPlaceholderCV`.
5. **Git contributions heatmap** — seeded placeholder data + tooltips.
6. **Case studies accordion** — state per item (`openId` in parent, or local `useState` per card).
7. **Gallery card deck** — the most involved piece; build `useCardDeck` and the stack positioning first with instant transitions, then layer in the Framer Motion deal animation last.
8. **Contact form** — placeholder submit handler.
9. **Motion pass** — hero SVG draw-in, scroll-reveal on remaining sections, count-up counters.
10. **Responsive + accessibility pass** — mobile nav, keyboard focus states on `SketchBox`-wrapped buttons (rough.js SVGs are decorative/`aria-hidden`, so make sure the real interactive element underneath still gets a visible focus ring), `prefers-reduced-motion` handling for all Framer Motion animations.
11. **Placeholder asset swap points documented** — a short `README.md` (or a `PLACEHOLDERS.md`) listing every place a placeholder needs replacing: logo SVG, avatar images, gallery images, CV PDFs, contact form endpoint, testimonial quotes/client names, case study client names, git heatmap real data source (GitHub API or static export).
12. **Deploy** — Vercel, same as your other projects.

---

## 9. Open questions before starting

- Single-page scroll (matches the HTML version) or multi-route with React Router (e.g. `/`, `/case-studies/:id`, `/team/:id`)? The plan above assumes single-page to match what was approved, but flag if you want deep-linkable case study pages.
- Do you want the git contributions section wired to the real GitHub API later, or does it stay a styled placeholder indefinitely?
- Contact form: keep it a visual placeholder, or should this phase also wire up a real backend (Resend, like your personal site) so it's not throwaway work?