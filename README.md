# AI Fundamentals — Ozark Chamber 2026

Companion site for Spencer Harris's talk *"AI Fundamentals: How AI can Think, Work, and Serve with You"* at the Ozark Chamber of Commerce Luncheon, Springfield, MO (May 2026).

## What's here

Static one-page site with interactive demos that walk visitors through the core ideas from the talk:

- **Token predictor** — illustrates how a language model picks the next token from a probability distribution
- **Prompt builder** — toggle prompting elements (Role, Task, Information, Format, Constraints, Examples, Questions) to see a live prompt assemble itself
- **Podcast embed** — full session audio (`audio/ozark-chamber-ai-session.m4a`)
- **Sections 01–08** — Primer, where to use it, prompting, iteration, watch-outs, custom instructions, other tools, and takeaways

Built by [Mostly Serious](https://mostlyserious.io) for [Habitat](https://teamhabitat.com).

## Stack

Plain HTML / CSS / vanilla JS. No build step. Deploys cleanly to Vercel as a static site.

## Local preview

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## Files

- `index.html` — page markup
- `styles.css` — all visual styling
- `app.js` — interactive demos (token predictor, prompt builder, etc.)
- `audio/` — podcast session
- `logos/` — tool logos for the "Other tools" section

## Contact

[spencer@teamhabitat.com](mailto:spencer@teamhabitat.com)
