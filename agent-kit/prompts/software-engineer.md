# Prompt: Software & Systems Engineer Portfolio

Build a fast, static-first portfolio website for a software engineer using Portfolio Builder.

## Agent Instructions
1. Call `recommend_portfolio_stack` with `brief: "software engineer distributed systems cli portfolio"` and inspect at least two matching HTML templates via `get_template_code`.
2. Apply Design Skill `dark-precision` (`#09090b` ground, `#111116` surface, `#e7b86b` or `#34d399` accent, tabular monospace figures).
3. Include these sections in order:
   - Single-row sticky header (`Name`, `Projects`, `Writing`, `Architecture`, `Contact`, primary CTA `Download Resume`).
   - Direct hero: clear engineering specialty, 1 sentence on concrete outcomes, 2 actions (`Inspect projects`, `GitHub profile`).
   - Filterable 3-4 selected engineering systems (stack badge, throughput/latency outcome, repo + live links).
   - Experience timeline (`Timelines & How It Works` style) showing company, tenure, and shipped impact.
   - Open-source command/architecture block (`Interactive Tools` or terminal snippet).
   - Clean contact footer with `mailto:` and social links.
4. Keep every asset reference relative (`./style.css`, `./app.js`) so the site deploys cleanly under any subpath shard.
