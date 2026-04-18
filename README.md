# Cloud Dashboard

A true-to-life recreation of the Cloud dashboard built with Vite, React, TypeScript, Tailwind CSS, shadcn/ui primitives, Recharts, and Lucide icons. It mirrors the screenshot styling — soft blue KPI cards, a floating pill navigation that collapses its filters into the header on scroll, a smooth revenue area chart, a multi-line venue trend, a heatmap, leaderboards with gradient progress bars, and a light/dark mode toggle.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — typecheck and build for production
- `npm run preview` — preview the production build

## Stack

- Vite 6 + React 18 + TypeScript
- Tailwind CSS 3 with `tailwindcss-animate`
- shadcn/ui-style primitives on top of Radix UI (`card`, `button`, `badge`, `table`, `tabs`, `select`, `dropdown-menu`)
- Recharts for area, line, and bar charts
- Lucide React icon set
- DM Sans from Google Fonts

## Features

- Floating pill top navigation that morphs on scroll — the nav items fade while the filter selects slide in beside the avatar.
- KPI row with icon chips, subtext, and delta coloring.
- Revenue trend area chart with gradient fill.
- Venue performance table with per-row delta badges and totals row.
- Multi-line venue trend comparison chart.
- Daily bar chart with alternating blue shades.
- 7x24 revenue heatmap with a gradient legend.
- Leaderboards inside rounded tabs, with gradient-filled progress bars.
- Quick insights row with icon chips.
- Light/dark mode toggle in the avatar dropdown, with radial blue glow backdrop in dark mode.
