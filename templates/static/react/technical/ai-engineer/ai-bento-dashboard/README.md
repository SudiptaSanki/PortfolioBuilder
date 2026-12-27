# AI Bento Dashboard

A dark Bento grid portfolio template designed for AI/ML engineers and backend developers, built with React, Vite, styled-components, and Framer Motion over an animated neural network canvas.

## Features

- Animated HTML5 canvas particle network background
- Responsive 12-column Bento grid layout (adapts cleanly to tablet and mobile)
- Profile identity card with availability status and social links
- Technical skill cards with progress bars and tool tags
- Project showcase cards with external links

## Requirements

- [Node.js](https://nodejs.org/) 18 or newer (includes `npm`)

## Quick start

### Windows

Double-click `run.bat` inside this folder. It installs dependencies automatically on first run and opens the app in your default browser.

### Terminal (Windows, macOS, Linux)

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

The production bundle is output to `dist/` and can be deployed to any static host (Cloudflare Pages, Vercel, Netlify, or GitHub Pages).

## Project structure

```text
ai-bento-dashboard/
├── src/
│   ├── components/
│   │   ├── AIGlassCard.jsx       # Reusable glass card component
│   │   ├── Dashboard.jsx         # Main Bento layout, skills, and projects
│   │   ├── MachineCard.jsx       # Framed telemetry-style card
│   │   └── NeuralBackground.jsx  # Animated canvas background
│   ├── App.jsx                   # Page shell and footer
│   ├── index.css                 # Color tokens and grid styles
│   └── main.jsx                  # App entry point
├── index.html                    # Page title and root mount
├── package.json
└── run.bat                       # Windows one-click launcher
```

## How to customize

- **Page title:** Edit `<title>` in `index.html`.
- **Name, role, location, skills, and projects:** Edit `src/components/Dashboard.jsx`.
- **Social links:** Replace `yourusername`, `yourprofile`, and `hello@example.com` in `src/components/Dashboard.jsx`.
- **Footer text:** Update `src/App.jsx`.
- **Theme colors:** Adjust `--bg-dark`, `--accent-cyan`, and `--accent-blue` in `src/index.css`.

## License

Free to use, customize, and publish as your own portfolio.
