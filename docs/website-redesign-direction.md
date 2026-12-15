# Wanky Corporate Website Redesign

Status: approved design direction; implementation pending local Next.js documentation review and asset transfer.

## Design direction

Use a Stripe-inspired corporate information architecture with ElevenLabs-inspired visual storytelling, expressed through Wanky's own visual identity. Stripe is a reference for clarity, navigation, whitespace, editorial hierarchy, and conversion. ElevenLabs is a reference for expressive product visuals and immersive storytelling. Do not reproduce either company's branding or layouts verbatim.

Brand foundations:
- Preserve the Wanky standalone mark and existing wordmark treatment.
- Use the established Wanky Spectrum palette: pastel pink, coral, sky blue, mint, and lavender.
- Use white/light surfaces, charcoal typography, generous whitespace, and occasional deep/dark visual moments.
- Treat gradients as accents and visual atmosphere, not as a substitute for product identity.

## Hero direction

Use the founder-supplied Africa connectivity image as the primary hero visual candidate:
- Source asset supplied in the conversation as `wanky web new hero image.webp` (1254 × 1254).
- Prepare a wide landscape crop/composition for desktop while preserving the recognizable African continent and the illuminated network connections.
- Retain the image's dark teal and warm gold photographic tones. Add restrained Wanky Spectrum accents in the surrounding composition rather than recolouring the entire photograph.
- Place the headline and CTAs in a separate readable text area or controlled overlay. Do not obscure the main map/network focal point.
- Proposed headline: “Building technology without borders.”
- Proposed supporting copy: “Wanky Technologies builds software, intelligent systems and digital infrastructure connecting ideas to possibilities.”
- Primary CTA: “Explore our ecosystem”. Secondary CTA: “About Wanky”.
- The image expresses the company's African foundation and global ambition; it must not imply an existing global operating footprint.

The supplied blue global-network/earth image is a secondary visual candidate for a later “Connected to a world of possibilities” or infrastructure/vision section. It is not the preferred primary hero because it is more generic and portrait-oriented.

## Homepage information architecture

1. Corporate hero with Africa connectivity visual and clear CTAs.
2. Wanky ecosystem strip using Wanky's own product identities only: ERS, Wanky Cloud, Wanky Protect, Wanky AI, and other approved products when appropriate. Do not imply customer or partner relationships.
3. “Engineering what comes next” / company capabilities introduction.
4. Product storytelling cards/carousel using Wanky's own product narratives. Clearly label operational, in-development, planned, and concept-stage products accurately.
5. Optional company/engineering principles section, linked to existing relevant pages.
6. “What's happening at Wanky” editorial feature: one lead story plus smaller updates. Use only approved announcements, engineering updates, releases, and articles. Existing blog drafts must remain clearly unpublished until approved.
7. “Book of the Week” or “Wanky Reading Room”: begin with a monthly editorial feature, not a weekly publishing promise.
8. Conversion CTA.
9. Corporate footer.

## Footer direction

Adapt the supplied Stripe footer references into a structured multi-column Wanky directory:
- Products: ERS, Wanky Cloud, Wanky Protect, Wanky AI, and approved products.
- Solutions: software engineering, cloud infrastructure, AI engineering, and other capabilities that can be accurately represented.
- Developers: documentation, APIs, GitHub, and developer resources only when the destinations exist.
- Resources: What's happening, Blog, Reading Room, and approved guides.
- Company: About, Principles, Careers (only if a real destination/process exists), and Contact.
- Keep the existing working newsletter subscription flow and consent language; do not replace it with a mailto-only imitation or imply subscriptions are stored if the backend does not support them.
- Add social links, legal links, copyright, and a locale selector only when multiple supported locales exist.
- Audit all footer destinations. Do not leave placeholder links such as `#` or route links that lead to unrelated pages.

## Deferred visual modules

Do not publish dashboard previews, product analytics, customer logos, case studies, API throughput, uptime, user counts, transaction volumes, or other performance claims without verified source data and approval.

Reserve the following for a later release:
- Dashboard/product-interface showcase, activated only when a real functioning dashboard and approved screenshots are available.
- Operational metrics, activated only when sourced from production systems and approved for public disclosure.
- Customer and partner stories/logos, activated only with genuine relationships and permission.
- Developer integrations and architecture diagrams, activated when the relevant product capabilities and documentation exist.

Important current-state finding: the existing homepage imports `DemoPanel` in both a modal and a dashboard preview. The component currently simulates changing job, runner, and revenue metrics with a timer and labels the interface “System Operational”. Remove the demo modal and dashboard preview from the corporate homepage; do not migrate simulated metrics into the new design. Check for other references before deleting the component itself.

## Existing functionality to preserve

- Existing routes and page content unless separately approved for change.
- Existing navigation destinations and working CTAs.
- Existing newsletter API integration and consent flow.
- Existing social links, logo component, metadata, and responsive behaviour.
- Existing brand tokens in `src/app/globals.css`.

## Implementation sequence

1. Review the exact Next.js 16.4.5 documentation from the local installed package, as required by the repository's `AGENTS.md`.
2. Transfer and optimize the founder-supplied hero image into `public/images/`; confirm its crop and focal point at desktop and mobile sizes.
3. Audit current routes, footer links, newsletter API, blog publication status, and all `DemoPanel` references.
4. Implement the responsive navigation and hero.
5. Implement ecosystem strip and product storytelling.
6. Implement the editorial “What's happening” and Reading Room sections with honest draft/empty states until approved content exists.
7. Rebuild the footer using existing valid destinations and the working newsletter component.
8. Keep dashboard/metrics/customer-story modules deferred behind no public rendering until their data and assets are ready.
9. Run `npm run lint`, `npx tsc --noEmit`, `npm run build`, and `git diff --check`; review desktop and mobile previews before merge.

## Acceptance criteria

- No simulated dashboard, fake live metrics, or misleading operational claims on the corporate homepage.
- The Africa connectivity image is the primary hero visual and remains recognizable at common breakpoints.
- Wanky branding remains distinctive; no copied Stripe or ElevenLabs brand elements.
- Product readiness is accurately represented.
- Footer navigation contains only real, relevant destinations.
- Newsletter continues using the existing consent-aware API flow.
- Existing pages and integrations remain intact.
- Deferred dashboard, metrics, and customer-proof sections are not shown until substantiated.
