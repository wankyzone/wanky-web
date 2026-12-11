# Copilot task: implement Wanky Spectrum branding on the website

Work on branch `chore/add-wanky-spectrum-assets` in `wankyzone/wanky-web`. Do not merge to `main`.

## Objective

Integrate the first Wanky Spectrum brand assets into the existing Wanky Technologies website. This is a focused brand implementation, not a homepage redesign and not the Wanky Account project.

The logo artwork is a provisional, usable first interpretation. Its final geometry still requires founder approval. Keep implementation easy to refine later.

## Existing project context

- Next.js App Router project.
- Root layout: `src/app/layout.tsx`.
- Shared mark component: `src/components/WankyMark.tsx`.
- Global styles: `src/app/globals.css`.
- The current `WankyMark` component is a cloud-shaped SVG with a black-to-hot-pink gradient. Replace that mark with the supplied W symbol.
- The existing `WankyMark` component is used in the site header and footer. Preserve its export name and compatible `size` and `className` props.

## Assets

Use these supplied assets; do not redraw a different logo or invent extra gradient stops:

- `public/brand/wanky/logos/logo-mark.svg`
- `public/brand/wanky/logos/logo-wordmark-on-light.svg`
- `public/brand/wanky/logos/logo-wordmark-on-dark.svg`
- `public/brand/wanky/logos/logo-mark-mono-black.svg`
- `public/brand/wanky/logos/logo-mark-mono-white.svg`
- `public/brand/wanky/icons/favicon.svg`
- Root favicon files: `public/favicon.svg`, `public/favicon.ico`, `public/favicon-16x16.png`, `public/favicon-32x32.png`, `public/favicon-48x48.png`
- `public/brand/wanky/brand/colors.css`
- `public/brand/wanky/README.md`
- `public/brand/wanky/docs/nextjs-integration.md`

The supplied gradient sequence is mint → sky blue → purple → pink → coral:

- Mint `#91E3C0`
- Sky blue `#A8BFFF`
- Purple `#C5A9F5`
- Pink `#F5A6C8`
- Coral `#F5B8AE`

Supporting colours: white `#FFFFFF`; near-black `#121212`.

## Required implementation

1. Update `src/components/WankyMark.tsx` to render the actual W path from `logo-mark.svg`. Preserve the public component API so the header and footer continue to work. Respect the supplied 200×120 viewBox aspect ratio; do not distort the W. Use an accessible label or mark it decorative where adjacent text already says “Wanky”. Avoid duplicate SVG gradient IDs when two instances render on the same page.
2. Update `src/app/layout.tsx` metadata to reference the available ICO, SVG and PNG favicon files. Preserve the existing title, description, metadata base, navigation, footer, imports and page behaviour. Do not point metadata at files that are not present.
3. Integrate the colour tokens from `public/brand/wanky/brand/colors.css` into the existing global styling in a maintainable way. Keep the site's current layout, spacing, typography and backgrounds intact. Replace legacy hot-pink brand accents only where doing so is low-risk and consistent with the new palette; do not perform a wholesale redesign.
4. Use the provided wordmark SVG variants where the website currently needs a complete logo lockup. The existing header/footer currently render the mark alongside live “Wanky” text; avoid rendering a duplicated wordmark.
5. Check responsive header and footer rendering at desktop and mobile widths. Confirm the W remains legible and correctly proportioned.
6. Check browser metadata and favicon references against actual files in `public/`. Do not claim Apple Touch or Android/PWA icon support unless those files are present and correctly referenced.

## Scope boundaries

- Do not implement Wanky Account registration, sign-in, authentication, Supabase changes, user profiles or security flows in this task.
- Do not redesign the homepage or any page sections.
- Do not remove, rename or restructure existing routes, navigation items, footer links, forms, APIs or business logic.
- Do not change the ERS project or any other repository.
- Do not replace the Wanky Spectrum colours with the old hot-pink-only treatment.
- Do not claim the provisional W mark is the final company-wide master logo.

## Verification

Run the repository's available lint, type-check and production build scripts (inspect `package.json` first; use only scripts that exist). Fix regressions caused by this work. Report:

- Files changed.
- The exact favicon and logo assets referenced.
- Lint/type-check/build outcomes.
- Any remaining icon formats or visual checks that could not be verified.

Keep changes on this branch. Do not commit or merge unless asked.
