# Forme design notes

## Landing page direction

The resume is the proof of the product. The landing page uses Forme's existing pine, sage, paper, ink, and AI highlighter colors, with the existing `f` mark. Its editorial story uses oversized type, open space, outlined pastel panels, and playful shapes around the real resume renderer. Keep the page calm enough to read and bold enough to make the resume preview the focal point. Do not add a new logo, stock imagery, unsupported testimonials, or invented product claims.

## Color and surfaces

- Use the shared `--desk`, `--paper`, `--ink`, `--slate`, and `--primary` tokens for page surfaces and text.
- In light mode, use cream for the majority of the canvas and deep muted forest green for prominent story bands and primary actions.
- Use pale sage and sand/butter cream panels with near-black outlines and dark ink text. Avoid blue and pink landing panels.
- Use cream for landing-page controls, navigation, export panels, and footer surfaces. Keep the actual resume sheets white.
- In dark mode, use a deep green page canvas with sand/butter cream panels. Use a cream CTA with dark green text for contrast.
- Use light green for hovered and expanded buttons in both themes.
- Reserve the yellow highlighter treatment for AI suggestions. Label original and suggested writing clearly.
- Keep A4 and template resume paper white with its current design in both themes, as it represents the exported document.

## Composition and type

- Let the live `ResumePreview` carry the visual story. Keep example data labeled as an example.
- Use oversized headlines and a spacious, asymmetrical editorial rhythm. Let section backgrounds and pastel panels make the scroll story; avoid repeated equal feature-card grids.
- Use a single primary action, “Build my resume,” linking to `/builder`.
- Show real product templates and accurate export prices and trial terms. Do not imply unsupported features.
- Keep app copy in the existing interface type stack; keep resume template typography controlled by the resume renderer.

## Responsive and accessible behavior

- Stack hero copy before the resume preview on narrow screens; preserve legibility of the example paper.
- Keep navigation and links keyboard reachable with visible focus.
- Respect `prefers-reduced-motion`; hover movement must not carry meaning.
- Maintain readable contrast in both light and dark themes.
