# Ranim Neji Portfolio — Implementation Plan

## Direction

- **Signal-board editorial** (0.06): a dark technical portfolio with oversized typography, luminous data-like accents, and asymmetrical editorial pacing.
- **Soft brutalist resume** (0.04): high-contrast panels, hard rules, and strict monochrome hierarchy.
- **Aurora glass studio** (0.03): atmospheric gradients, floating cards, and a more centered presentation.

### Chosen direction: Signal-board editorial

**Design movement:** contemporary editorial UI fused with developer-tool visual language.

**Core principles:**
1. Lead with evidence and clarity: projects, skills, and availability stay visible above the fold.
2. Use contrast as a navigation system: plum space, warm coral accents, and bright yellow markers guide the eye.
3. Make interactions feel like revealing a layer of the work, not opening generic UI chrome.
4. Keep motion restrained and purposeful, with reduced-motion support throughout.

**Color philosophy:** Deep plum creates a confident, nocturnal workspace; magenta signals software energy; coral adds human warmth; yellow is reserved for availability and key action markers.

**Layout paradigm:** A split-screen hero and offset section blocks create a rhythm closer to a printed editorial spread than a centered marketing template. Wide whitespace and short labels make each section scan-friendly.

**Signature elements:** RN monogram with a bracket motif; numbered section markers; a floating code-orbit visual built from CSS and SVG-like geometry.

**Interaction philosophy:** Hover reveals a second layer of context, project cards open into focused detail modals, and the language/theme controls preserve the visitor’s place rather than resetting the page.

**Animation:** Use soft entrance transitions, drifting background geometry, and short hover lifts. Disable continuous motion under `prefers-reduced-motion: reduce`.

**Typography system:** System sans for readable, modern copy; a monospace companion for labels, metadata, and technical cues. Headlines use tight leading and a fluid clamp scale.

**Brand essence:** A junior software developer portfolio for IT recruiters and PFE supervisors, distinguished by a clear bridge between software engineering, information systems, and AI curiosity. Personality: precise, curious, composed.

**Brand voice:** Direct, warm, and evidence-led. Example lines: “Building digital solutions through code & creativity.” and “Let’s turn a useful idea into a working system.”

**Wordmark & logo:** RN inside a thin rounded-square bracket, paired with a small status dot — a compact mark that feels like both a personal monogram and an interface token.

**Signature brand color:** `#C91C7A` — a vivid magenta used sparingly for the most ownable visual cue.

## Implementation approach

- Static HTML5/CSS3/JavaScript so the portfolio is easy to run locally, host on GitHub Pages, and maintain without a dependency-heavy stack.
- A small translation dictionary powers English, French, and Arabic text. The selected language and theme are stored in `localStorage`; Arabic updates `dir="rtl"` and layout alignment.
- Project content is data-driven in `script.js`, rendered into cards and accessible dialog modals. Preview artwork is deliberately abstract and labeled as a visual system, not a real screenshot.
- Contact submission uses a real `mailto:` fallback that opens a prefilled email draft; it never pretends a message was sent.
- The CV download is generated only from the verified facts in the source brief.

## Project structure

- `index.html` — semantic page structure, navigation, sections, dialog/lightbox shells, SEO metadata.
- `styles.css` — design tokens, dark/light themes, responsive layout, focus states, reduced motion.
- `script.js` — translations, project rendering, interactions, theme/language persistence, contact fallback.
- `public/assets/` — abstract project visual SVGs and favicon.
- `public/manus-routes.json` — managed route manifest for the single-page site.
- `public/Ranim-Neji-CV.pdf` — concise CV generated from supplied facts only.
- `README.md` — local run and static deployment instructions.
