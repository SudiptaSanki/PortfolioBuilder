# Cyberpunk Portfolio

A standalone sci-fi developer portfolio built with React 19, Vite 8, Tailwind CSS 4, Framer Motion, and Three.js. Features a terminal boot sequence, command center profile, interactive 3D Earth globe, 3D project galaxy with hover-preview grid view, contact panel, and an alien tour guide (`ZYX-404`) with optional Cloudflare Workers AI support.

An extra terminal screen component is also included at `src/components/QuantumTerminal.jsx`.

## Features

- Animated terminal boot sequence
- Command Center with bio, skill grid, system metrics, and toggleable 3D Earth globe (click to expand fullscreen)
- Project Hub switching between a 3D star map (`ProjectGalaxy`) and a live hover-preview grid (`ProjectGrid`)
- Contact panel (`SignalSidePanel`) powered by EmailJS and Cloudflare Turnstile
- Interactive alien guide (`AlienGuide`) with guided tour and chat (`AlienChat`)
- Optional Cloudflare Worker (`src/worker.js`) providing `/api/chat` via Workers AI

## Requirements

- [Node.js](https://nodejs.org/) 18 or newer (includes `npm`)
- Optional: EmailJS account and Cloudflare Turnstile site key for the contact form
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

To enable the contact form, copy `.env.example` to `.env` and fill in your values:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
VITE_CONTACT_TO_EMAIL=hello@example.com
VITE_TURNSTILE_SITE_KEY=your_turnstile_site_key_here
```

Never commit your `.env` file. It is already listed in `.gitignore`.

Note: Running locally with Vite uses local keyword replies for the chat guide; the `/api/chat` Workers AI endpoint runs when deployed with Wrangler.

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
cyberpunk-portfolio/
├── public/                 # Favicon and static icons
├── src/
│   ├── components/
│   │   ├── AlienChat.jsx       # Chat interface and local knowledge base
│   │   ├── AlienGuide.jsx      # Guided page tour
│   │   ├── AlienShip.jsx       # Animated guide sprite
│   │   ├── BootScreen.jsx      # Initial boot sequence
│   │   ├── CommandCenter.jsx   # Home profile and skills
│   │   ├── Globe.jsx           # Interactive 3D Earth globe
│   │   ├── MainLayout.jsx      # Header navigation and view switching
│   │   ├── ProjectGalaxy.jsx   # 3D Three.js project map
│   │   ├── ProjectGrid.jsx     # Grid view with live hover previews
│   │   ├── ProjectHub.jsx      # Toggle between galaxy and grid views
│   │   ├── QuantumTerminal.jsx # Extra standalone terminal screen
│   │   ├── SignalSidePanel.jsx # Contact form and social links
│   │   └── TurnstileWidget.jsx # Cloudflare Turnstile wrapper
│   ├── data/
│   │   ├── contact.js          # Placeholder social links
│   │   └── projects.js         # Sample projects list
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── worker.js               # Cloudflare Worker static + AI chat handler
├── .env.example
├── emailjs_template.html       # Ready-to-use EmailJS HTML template
├── index.html
├── package.json
├── run.bat                     # Windows one-click launcher
└── wrangler.toml
```

## How to customize

- **Identity and SEO:** Edit `index.html`, `src/components/CommandCenter.jsx`, `src/components/AlienChat.jsx`, `src/components/AlienGuide.jsx`, and `src/worker.js`.
- **Projects:** Edit `src/data/projects.js` (set `isFake: false` for projects you want shown in the grid).
- **Social links and email:** Update `src/data/contact.js`, `src/components/SignalSidePanel.jsx`, and `.env`.

## License

Free to use, customize, and publish as your own portfolio.
