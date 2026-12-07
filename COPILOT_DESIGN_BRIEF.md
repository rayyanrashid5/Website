# Copilot Design & Implementation Brief

## Project
Create a premium, cinematic portfolio for WebsitesByRayyan. The site presents six concept websites to international prospective clients. The supplied code is the working base; refine it rather than replacing it.

## Visual identity
Oxblood × Dusty Mauve:
- Black Cherry `#12090D`
- Oxblood `#260F19`
- Deep Wine `#401827`
- Muted Berry `#76505F`
- Dusty Mauve `#AC899A`
- Rose Mist `#F0E7EB`

Use Satoshi (licensed, self-hosted) when font files are supplied. Keep the circular emblem and the existing logo source assets. The overall direction is editorial, restrained, tactile and cinematic—not generic SaaS.

## Experience
- Startup: brief animated emblem reveal, studio identity, technical metadata, progress detail and a visible skip control. Do not block access for long.
- Hero: centered, oversized type; balanced logo graphic; short introduction and clear CTA. At 380×825 avoid the previously identified oversized empty gap between metadata and introduction.
- Selected work: six individual screen-scale cards. Each later card must rise from below and cover the previous one. The current implementation uses native sticky stacking; refine it without converting it into a carousel or grid. Desktop and mobile must both work with ordinary vertical scrolling.
- Individual project preview effects: preserve the per-project clip/tilt/slide/curtain/morph/magnetic preview effects. They are not the card-stack effect.
- Services: five numbered service rows; sample links scroll to the relevant project and highlight it.
- Stack/tools: clear, restrained list of tools.
- About: factual personal introduction and portrait placeholder until real content is provided.
- Contact: large closing statement, availability indicator, copy-email action with accessible feedback, and external social links. No contact form.
- Footer: brand, role, short tagline, back-to-top and local clock. Keep the timezone configurable.

## Responsive QA viewports
Mobile: 320×700, 360×800, 375×812, 380×825, 390×844, 430×932.
Tablet: 768×1024, 820×1180.
Desktop: 1280×800, 1366×768, 1440×900, 1920×1080.

Check visual balance, content clipping, horizontal overflow, touch targets, project stack overlap, keyboard access, reduced motion and animation cleanup. Do not claim tests that were not performed.

## Technical constraints
Next.js App Router, TypeScript, Tailwind CSS, GSAP + ScrollTrigger and Lenis. Keep native scrolling usable. Prefer transforms and opacity. Respect reduced motion. Do not add backend/data storage, analytics, tracking, cookies, auth or forms. Do not invent personal or client details.

## Inspiration
Use https://diegogomes.nl/ as interaction and presentation inspiration only. Do not copy its branding, text, projects or assets.
