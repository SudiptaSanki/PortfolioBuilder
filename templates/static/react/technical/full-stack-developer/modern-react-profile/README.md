# Modern React Profile

A responsive single-page developer portfolio built with React, Vite, styled-components, and Framer Motion. Includes a fireworks intro screen, an animated day/night sky background, a dark/light mode toggle, project cards, a footer, and a floating chat assistant with a robot avatar.

## Features

- Animated fireworks intro screen with an option to skip straight to the site
- Day and night sky background with moving clouds, stars, and sun/moon toggle
- Light and dark mode backed by CSS variables and `localStorage`
- Responsive navbar with mobile menu drawer
- About, Skills, Projects, and Contact sections
- Floating chat assistant (`Nova`) with quick-question buttons and custom robot avatar (`public/bot-avatar.jpg`)
- Clean footer with navigation links, social icons, and a back-to-top button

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

The production build is written to `dist/`, which you can host on Cloudflare Pages, Vercel, Netlify, or GitHub Pages.

## Project structure

```text
modern-react-profile/
├── public/
│   └── bot-avatar.jpg        # Chatbot mascot avatar
├── src/
│   ├── components/
│   │   ├── About.jsx         # Bio section
│   │   ├── Chatbot.jsx       # Floating assistant widget and responses
│   │   ├── Contact.jsx       # Social icons and email button
│   │   ├── Footer.jsx        # Footer links and back-to-top control
│   │   ├── Hero.jsx          # Main greeting section
│   │   ├── Intro.jsx         # Fireworks entry screen
│   │   ├── Navbar.jsx        # Sticky navigation and theme toggle
│   │   ├── Projects.jsx      # Featured project cards
│   │   └── Skills.jsx        # Skill cards
│   ├── App.jsx               # Theme state and page layout
│   ├── index.css             # Theme colors and sky animations
│   └── main.jsx              # App entry point
├── index.html                # Page title and root mount
├── package.json
└── run.bat                   # Windows one-click launcher
```

## How to customize

- **Page title:** Edit `<title>` in `index.html`.
- **Name and bio:** Update `Intro.jsx`, `Navbar.jsx`, `Hero.jsx`, `About.jsx`, and `Footer.jsx`.
- **Skills:** Edit the `skillsData` array in `src/components/Skills.jsx`.
- **Projects:** Edit the `projectsData` array in `src/components/Projects.jsx` and replace the `https://example.com/...` URLs.
- **Contact and social links:** Replace `yourusername`, `yourprofile`, and `hello@example.com` in `Contact.jsx` and `Footer.jsx`.
- **Chatbot answers and avatar:** Edit `responses` in `src/components/Chatbot.jsx`, or replace `public/bot-avatar.jpg`.
- **Colors:** Adjust the CSS variables under `:root` and `[data-theme='dark']` in `src/index.css`.

## License

Free to use, customize, and publish as your own portfolio.
