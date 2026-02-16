# GuideDot

AI-powered demo overlay tool for Solutions Engineers. Generates invisible pulsing guide dots that overlay on live product demos, showing SEs exactly where to click and what to say.

**Tagline**: "Never Miss a Click in a Live Demo"

## SE Workflow

### Pre-Demo
1. Upload enablement docs (talk tracks, battle cards, objection handling guides) in the Enablement Hub
2. AI auto-generates demo flows with positioned dots and talk tracks
3. Select a flow from My Flows matching the prospect's persona (IT Director, CISO, Engineering Lead, VP Ops, CFO)
4. Preview the flow in the Builder to customize steps

### Demo
1. Activate GuideDot overlay on your live product
2. Pulsing blue dots appear only for you (invisible to the prospect)
3. Click each numbered dot to see:
   - What UI element to click
   - What to say (talk track)
   - Expected outcome
   - Next step
4. Follow the guided flow — every click, word, and transition is scripted

### Post-Demo
1. Review flow completion metrics
2. Adjust flows based on prospect reactions
3. Share flows with the SE team for consistency across demos

## Features
- AI-generated demo flows from enablement documents
- Pulsing overlay dots with step-by-step guidance
- Per-persona flows (IT Director, CISO, CFO, etc.)
- Enablement document hub (talk tracks, battle cards, playbooks)
- Flow builder for customizing demo sequences
- Stats dashboard (flows, steps, docs tracked)

## Tech Stack
Next.js 16 | React 19 | TypeScript | Tailwind CSS 4 | Framer Motion | Lucide React

## Setup
```bash
npm install
npm run dev
```
