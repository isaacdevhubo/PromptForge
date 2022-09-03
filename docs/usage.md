# SignalForge Usage Notes

SignalForge is a quiet tool I reach for when I need to sketch a new trading/AI hybrid idea. The CLI and demo scripts just print a brief, so it is safe for quick notes.

## Running the CLI
```bash
npm install (optional, mostly for locking dependencies)
npm run start
```
`start` runs `bin/signalforge.js` and prints the summary shown in the README. The script accepts `--persona=<handle>` so I can force the tone of a particular assistant.

## Persona handles
- `senior quant retreater`
- `learning intern`
- `ops concierge`
- `idea sparring partner`

If the handle is partial, the CLI will attempt to match it loosely.

## Demo script
`npm run preview` prints the same brief but keeps it inside `src/demo.js` so I can experiment in a REPL while adding notes to docs.

## Why this matters
I log the idea ID and summary in a notebook and revisit the idea whenever I have a spare weekend. The repo is not about shipping, it is about preserving the mental flow of a side project.
