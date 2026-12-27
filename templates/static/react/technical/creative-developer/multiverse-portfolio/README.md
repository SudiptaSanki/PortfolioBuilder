# Multiverse Portfolio

A combined multi-dimensional developer portfolio built with React 19, Vite 8, Tailwind CSS 4, Framer Motion, Three.js, and Lenis. Visitors start at a Neural Nexus gateway where they can scroll down for a clean, standard portfolio (with an interactive 3D Earth globe) or enter either the full Cyberpunk or Fantasy world.

## Features

- Boot screen leading into the Neural Nexus gateway
- Scrollable clean portfolio view (`SimplePortfolio`) with fluid cursor effect, tech logo loop, embedded interactive 3D Earth globe (click to open fullscreen), live hover-preview project list, and EmailJS + Turnstile contact form
- Full **Cyberpunk** world (`CommandCenter`, 3D `ProjectGalaxy`, `ProjectGrid`, `SignalSidePanel`, and `AlienGuide`)
- Full **Fantasy** world (`KingdomHome`, 3D `DragonSky`, `DragonLair`, side-by-side `GiantGrove`, and `FairyGuide`)
- Smooth scrolling on the gateway view with Lenis (unmounted inside 3D worlds so nested scroll works cleanly)
- Optional Cloudflare Worker (`src/worker.js`) serving static assets and `/api/chat` via Workers AI

## Requirements

- [Node.js](https://nodejs.org/) 18 or newer (includes `npm`)
- Optional: EmailJS account and Cloudflare Turnstile site key for the contact forms
- Optional: Cloudflare account with Wrangler for Workers deployment and AI chat

## Quick start

### Windows

Double-click `run.bat` inside this folder. It installs dependencies automatically on first run and opens the app in your default browser.

### Terminal (Windows, macOS, Linux)

```bash
npm install
npm run dev
```

## Environment variables (optional)

To enable the contact forms, copy `.env.example` to `.env` and fill in your values:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
VITE_CONTACT_TO_EMAIL=hello@example.com
VITE_TURNSTILE_SITE_KEY=your_turnstile_site_key_here
```

Never commit your `.env` file. It is already listed in `.gitignore`.

Note: Running locally with Vite uses local keyword replies for the chat guides; the `/api/chat` Workers AI endpoint runs when deployed with Wrangler.

## Build and deploy (Cloudflare Workers)

1. Build locally to test:
   ```bash
   npm run build
   npm run preview
   ```
2. To deploy with Cloudflare Workers, uncomment and set `account_id` in `wrangler.toml` (or set `CLOUDFLARE_ACCOUNT_ID` in your environment), then run:
   ```bash
   npm run deploy
   ```

## Project structure

```text
multiverse-portfolio/
├── functions/api/chat.js   # Optional Cloudflare Pages Function for AI chat
├── public/                 # Favicon and static icons
├── src/
│   ├── components/
│   │   ├── Cyberpunk/      # Sci-fi world components and alien guide
│   │   ├── Fantasy/        # Fantasy world components and fairy guide
│   │   ├── Gateway/        # BootScreen, NeuralNexus, SimplePortfolio, effects
│   │   └── Shared/         # TurnstileWidget
│   ├── data/
│   │   ├── contact.js      # Placeholder social links
│   │   └── projects.js     # Sample projects list
│   ├── App.jsx             # Dimension routing and Lenis wrapper
│   ├── index.css           # Tailwind theme and shared animations
│   ├── main.jsx            # App entry point with ErrorBoundary
│   └── worker.js           # Cloudflare Worker static + AI chat handler
├── .env.example
├── emailjs_template.html   # Ready-to-use EmailJS HTML template
├── index.html
├── package.json
├── run.bat                 # Windows one-click launcher
└── wrangler.toml
```

## How to customize

- **Identity and SEO:** Edit `index.html`, `src/components/Gateway/NeuralNexus.jsx`, `src/components/Gateway/SimplePortfolio.jsx`, `src/worker.js`, and `functions/api/chat.js`.
- **Projects:** Edit `src/data/projects.js` and the `<ShowcaseProject />` entries in `src/components/Gateway/SimplePortfolio.jsx`.
- **Social links and email:** Update `src/data/contact.js`, `SimplePortfolio.jsx`, `Cyberpunk/SignalSidePanel.jsx`, `Fantasy/GiantGrove.jsx`, and `.env`.
- **Guide scripts:** Edit `AlienChat.jsx`, `AlienGuide.jsx`, `FairyChat.jsx`, and `FairyGuide.jsx`.

## License

Free to use, customize, and publish as your own portfolio.
