# Bryan Roubos - Personal Portfolio and Creative Work

Official website: https://bryanroubos.com

**Software Engineering Student @ HU Utrecht | AI Engineer & Backend Developer (Python, Go, Kubernetes)**

A portfolio of AI engineering and backend development, with an integrated public home for the original fantasy novel **Where the Light Falls**.

## About

Through Tandem-IT, Bryan contributes to HU Utrecht's AI Infrastructure Cluster. His backend work includes Go services for Ollama integration, streaming chat, conversation storage, cancellation, context budgeting and model request limits. The AI Cluster case study explains his contributions and engineering decisions, with a clear distinction between implemented behavior and deployment milestones.

The portfolio also includes original storytelling developed through prose, visual worldbuilding, 3D models, cinematics, and small interactive experiments.

## Pages

- `/` - Introduction, Engineering and Where the Light Falls
- `/engineering` - AI engineering direction, AI Infrastructure Cluster work, and selected experience
- `/engineering/ai-cluster` - Technical case study of Bryan's chat backend contributions, architecture, tradeoffs, verification and project status
- `/where-the-light-falls` - Story overview and creative process
- `/where-the-light-falls/world` - Illustrated canyon city atlas
- `/where-the-light-falls/characters` - All five publicly introduced characters
- `/where-the-light-falls/lore` - Browse the approved public lore archive
- `/where-the-light-falls/lore/[slug]` - Individual public lore entries
- `/where-the-light-falls/chapter-one` - Complete approved Chapter One and original illustrations

## Public canon and artwork

The source of truth for public `Where the Light Falls` content is [the original reader website repository](https://github.com/BryanRoubos/where-the-light-falls-site):

- `app.js` contains the approved lore entries.
- `chapters/chapter-one.md` contains the approved Chapter One manuscript.
- `data/approved-images.json` and `assets/images` identify approved published art.
- Original author-only notes and unreleased plot information must remain private.

The personal hero image is `public/hero.jpg`, and the selected work photo is `public/selected-work.png`.

## Development

```bash
npm ci
npm run dev
npm run lint
npm run build:vinext
```

This site uses Next.js App Router, React and vinext for Cloudflare. GitHub Actions run lint/build and visual review workflows.

## Completion and QA

See [the portfolio completion plan](docs/PORTFOLIO_COMPLETION_PLAN.md). A passing build does not establish that production was deployed or that responsive layouts have passed manual visual testing.

Contact: [roubos@proton.me](mailto:roubos@proton.me).
