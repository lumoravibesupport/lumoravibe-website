# LumoraVibe International — Corporate Website

Corporate web application for **LumoraVibe International** (`www.lumora-vibe.com`), built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons**, aligned with the November 2026 corporate brand deck.

## Local Development

Ensure [Node.js](https://nodejs.org/) (v18+) is installed, then run:

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

## Netlify Deployment & Forms

This project is pre-configured with `netlify.toml` (`publish = "dist"`, `command = "npm run build"`) and static hidden form definitions in `index.html` for Netlify Forms detection:

- `connect`: Corporate partnership inquiry form in the **Let's Connect** section.
- `waitlist`: Early-access waitlist form in the **E-Shop (Q1 2027)** view.
