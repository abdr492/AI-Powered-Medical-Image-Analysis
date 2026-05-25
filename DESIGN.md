---
name: Clinical Precision
colors:
  surface: '#18181b'
  surface-dim: '#0d1516'
  surface-bright: '#333a3c'
  surface-container-lowest: '#080f11'
  surface-container-low: '#151d1e'
  surface-container: '#192122'
  surface-container-high: '#242b2d'
  surface-container-highest: '#2e3638'
  on-surface: '#dce4e5'
  on-surface-variant: '#bac9cc'
  inverse-surface: '#dce4e5'
  inverse-on-surface: '#2a3233'
  outline: '#849396'
  outline-variant: '#3b494c'
  surface-tint: '#00daf3'
  primary: '#c3f5ff'
  on-primary: '#00363d'
  primary-container: '#00e5ff'
  on-primary-container: '#00626e'
  inverse-primary: '#006875'
  secondary: '#4edea3'
  on-secondary: '#003824'
  secondary-container: '#00a572'
  on-secondary-container: '#00311f'
  tertiary: '#ffeac0'
  on-tertiary: '#3e2e00'
  tertiary-container: '#fec931'
  on-tertiary-container: '#6f5500'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#9cf0ff'
  primary-fixed-dim: '#00daf3'
  on-primary-fixed: '#001f24'
  on-primary-fixed-variant: '#004f58'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffdf96'
  tertiary-fixed-dim: '#f3bf26'
  on-tertiary-fixed: '#251a00'
  on-tertiary-fixed-variant: '#594400'
  background: '#09090b'
  on-background: '#dce4e5'
  surface-variant: '#2e3638'
  status-cyan: '#00E5FF'
  status-emerald: '#10B981'
  status-crimson: '#EF4444'
  zinc-950: '#09090b'
  zinc-900: '#18181b'
typography:
  headline-xl:
    fontFamily: Geist
    fontSize: 40px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  data-lg:
    fontFamily: JetBrains Mono
    fontSize: 18px
    fontWeight: '500'
    lineHeight: '1.4'
  data-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  margin-page: 2rem
  gutter-grid: 1.5rem
  padding-tile: 1.5rem
  stack-sm: 0.5rem
  stack-md: 1rem
---

# UI/UX Engineering Skills & Directives (Medical AI V2)
This document encodes the master UI/UX philosophy for the Medical AI Analysis dashboard. It synthesizes principles from **Emil Kowalski's Design Engineering**, **High-Agency Frontend Taste**, and **Impeccable Contextual Design**. Both the AI agent and Stitch MUST adhere to these strict directives when generating any frontend code or UI.
## 1. Core Scene & Theming
* **Scene Context:** "A radiologist or AI researcher in a dimly lit diagnostic room, needing high-contrast, non-straining visuals to assess critical X-ray data."
* **Color Strategy (OKLCH):** 
  * The "AI Purple/Blue" aesthetic is **STRICTLY BANNED**. 
  * Use deep, tinted absolute neutrals (Charcoal/Zinc-950) with high-contrast, singular functional accents (e.g., Electric Cyan for processing, Deep Emerald for "Normal", Crimson for "Pneumonia"). 
  * Never use pure `#000000` or `#FFFFFF`.
## 2. Typography & Hierarchy
* **Banned Fonts:** `Inter` and generic serif fonts.
* **Allowed Fonts:** `Geist`, `Satoshi`, `Outfit`, or `Cabinet Grotesk`. Use `Geist Mono` or `JetBrains Mono` strictly for numbers/data metrics.
* **Hierarchy:** No oversized, screaming `H1`s. Establish hierarchy through weight and color contrast. Cap body line length at 65–75ch for readability.
## 3. Layout & Structure (Anti-AI Biases)
* **No Centered Cliché:** Centered Hero/H1 sections are strictly banned. Force asymmetric layouts, split screens (50/50), or left-aligned content with a right-aligned functional asset.
* **The Bento Grid Paradigm:** Use asymmetric, tile-based grouping for dashboard elements rather than lazy "identical 3-column card layouts."
* **Viewport Stability:** NEVER use `h-screen`. ALWAYS use `min-h-[100dvh]` to prevent layout jumping on mobile.
* **Materiality:** Generic cards are banned unless elevation functionally communicates hierarchy. If glassmorphism is used, it MUST be "Liquid Glass" (add a `1px` inner white/10 border and a subtle `inset` shadow for realistic physical edge refraction).
## 4. The Animation Decision Framework
* **Easing:** `ease-in` is BANNED for UI elements (it feels sluggish). Use strong `ease-out` or custom `cubic-bezier` curves for all entrances.
* **Interruptible UI:** Use CSS transitions over keyframes for rapidly triggered UI. 
* **Spring Physics:** Use springs for natural momentum. Standard config: `{ type: "spring", stiffness: 100, damping: 20 }`.
* **Component Responsiveness:** EVERY clickable button/card MUST have an `:active` state with `transform: scale(0.97)` to simulate a physical push.
* **Never scale from 0:** Elements appearing should start from `scale(0.95)` with `opacity: 0`, never `scale(0)`.
## 5. Perpetual Micro-Interactions
* The interface should feel "alive" but not distracting. 
* Implement continuous, subtle micro-animations: "breathing" status indicators, a smooth infinite carousel for processing logs, or a shimmering loading gradient on the AI prediction state.
* **Performance:** Ensure animations exclusively target `transform` and `opacity` to remain hardware-accelerated. Never animate layout properties (`width`, `height`, `padding`).
## 6. Absolute Design Bans (The "AI Slop" Test)
If the output contains any of the following, it fails immediately:
1. **Emojis:** NEVER use emojis in code, markup, or text. Use premium SVG icons (Phosphor or Radix).
2. **Side-stripe borders:** `border-left` thicker than 1px as an accent on a card.
3. **Gradient Text:** `background-clip: text` combined with a gradient background is banned.
4. **Generic Copy:** No "John Doe" or "Acme". No cliché filler words like "Unleash", "Elevate", "Seamless".
5. **Default shadcn/ui:** If used, radii, colors, and shadows MUST be heavily customized to fit this specific high-end aesthetic.
## Execution Directives for Stitch
When Stitch generates the React/Vite/Tailwind code for this Medical AI app:
1. Adhere to the "Motion-Engine Bento Paradigm" for the dashboard.
2. The Drag-and-Drop upload zone should have magnetic interactions and subtle refraction.
3. Use a deterministic skeleton loader when the AI model is analyzing the image.
4. Results must be presented cleanly without boxing everything into identical cards.