# SignalForge

SignalForge is a solo-crafted prompt and project idea generator for trading + AI helpers.
It is designed to mimic the kind of side hustle I might sketch in a notebook before starting a real build.
Every run surfaces a fresh hypothesis, stack choices, and deployment notes so I can keep brainstorming without wasting time.

## Why SignalForge Exists
- personal projects are quick, messy, and selfish, so this repo documents that backlog voice.
- I alternate between web2 and web3 inspirations to keep both sides sharp.
- each output is meant to feel like a live brainstorming jot, not a polished product roadmap.

## Highlights
- opinionated theme picker that blends trading signals with AI agents.
- modular stacks so I can swap a serverless bot for a full web app depending on the idea.
- CLI + docs for capturing the “what if I built this tonight” energy.

## How It Works
1. Configure a set of contexts (trading type, AI persona, project tempo).
2. Run the generator to get a distinctive project brief, wireframes, and a bare deployment plan.
3. Tweak seeds or lock a persona to keep iterating on what feels fun.

## Roadmap
- [ ] Add more signal archetypes and personas
- [ ] Build a small web interface to keep the CLI output handy
- [ ] Document the learning diary for each idea so the backlog stays alive

## Idea Journal
`docs/notes.md` records the runs I do on off-hours. That file keeps the persona picks, stacks, and deployment decisions tied to weekends and late-night experiments instead of letting them disappear in chat threads.

## Tests
`npm run test` exercises the core idea factory so I can make sure every iteration still prints a `Brief:` line and stack info.\n

## Architecture Notes
- `/src` holds the idea factory and helpers that format the narrative.
- `/bin` will expose a minimal CLI wrapper for quick seeds.
- `/docs` will capture walkthroughs, sample outputs, and notes on how I keep the workflow honest.
- `.gitignore` includes everything I want to keep out of this sandboxed log.
