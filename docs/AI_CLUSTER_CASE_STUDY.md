# AI Cluster case study

The portfolio presents Bryan's AI and backend engineering through the chat backend work on HU Utrecht's AI Infrastructure Cluster.

## Content and ownership

The public page is `/engineering/ai-cluster`. Its source is `src/app/engineering/ai-cluster/page.tsx`, with responsive styles in `case-study.css` beside it. Home and Engineering link to the page, and `src/app/sitemap.ts` includes its canonical URL.

The page explains the chat request lifecycle, Bryan's contributions, engineering tradeoffs, automated verification and the project's current state. It preserves the site's existing editorial visual style. The architecture figure uses semantic HTML so the request flow remains readable on small screens and with assistive technology.

The implementation and commit history were inspected on December 2, 2026. Bryan's contributions include conversation storage, SSE chat, conversation APIs, context budgeting, model request limits and timeout handling. The package refactor, frontend and wider infrastructure remain team contributions.

## Claim boundaries

- The cluster is intended to support model inference and training. This case study describes the chat backend and does not claim a completed training pipeline.
- Code and automated tests do not establish deployment on university hardware.
- Deployment configuration, shared-token access and shutdown handling were inspected on a development branch. They are presented as deployment preparation.
- Conversations use process-local memory. They do not survive restart or synchronize across replicas.
- Context budgeting uses a conservative estimate. It is not exact tokenization.
- The concurrency limit applies per backend process.
- Shared-token access does not provide per-user conversation isolation.
- No measured performance improvements, production user counts or cluster utilisation figures are claimed.

## Updating the page

Recheck the code and deployment evidence before changing the status section. When durable storage, user isolation or target-cluster verification is complete, update the corresponding limitation and the visible status date.

The page has its own title, description, canonical URL and social descriptions. Site-wide positioning lives in `src/lib/site.ts`. The GitHub profile README is maintained in the separate `BryanRoubos/BryanRoubos` repository.
