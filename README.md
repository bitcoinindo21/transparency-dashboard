<p align="center">
  <img src="docs/banner.svg" alt="The Transparency Dashboard — show your impact, openly" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-f7931a" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/built%20with-Vite%20%2B%20React-646cff" alt="Vite + React">
  <img src="https://img.shields.io/badge/data-Google%20Sheets-0f9d58" alt="Google Sheets">
  <img src="https://img.shields.io/badge/deploy-Vercel%20in%201%20click-000" alt="Deploy to Vercel">
</p>

<h3 align="center">A beautiful, open dashboard for Bitcoin communities to show their real-world impact — meetups, education, merchants, and people reached — all in one public place.</h3>

<p align="center">
  We built this for <a href="https://bitcoinindonesia.xyz">Bitcoin Indonesia</a>, and we're sharing it so <b>your</b> community can have one too. 🧡
</p>

<p align="center">
  <a href="https://vercel.com/new/clone?repository-url=https://github.com/bitcoinindo21/transparency-dashboard&project-name=transparency-dashboard&repository-name=transparency-dashboard">
    <img src="https://vercel.com/button" alt="Deploy with Vercel" height="40">
  </a>
</p>

<p align="center">
  <img src="docs/screenshot.png" alt="The transparency dashboard showing key metrics, education stats and a live map" width="92%">
</p>

---

## Why we made this

Grants and donations come with a responsibility: to show, honestly and openly, what actually happened with the support we received. Spreadsheets in a drawer don't build trust — a living, public dashboard does.

So we built one. It pulls our numbers straight from a Google Sheet and turns them into something anyone — grant givers, partners, or a curious person on the internet — can look at any time. No logins, no gatekeeping, just the truth about the work.

Now it's yours too. If you run a Bitcoin community, a meetup, an education program, or a circular economy anywhere in the world — **please take this, make it your own, and show the world what you're building.** 🌍

## What it shows

- 📊 **Key metrics** — meetups, workshops, people reached, merchants, lives touched — the numbers that matter, as bold stat cards.
- 🎓 **Education tracking** — a dedicated page for programs like *My First Bitcoin*: cohorts, graduates, trained educators.
- 🛒 **Circular economy** — highlight the merchants and businesses accepting Bitcoin in your region.
- 🗺️ **Live map** — plot your meetups and chapters across your country.
- 📈 **Community growth** — a clean chart of your members over time.
- 📝 **Monthly reports** — share detailed updates, optionally behind a simple password for your grant partners.
- 🌗 **Light & dark mode**, fully responsive, works great on a phone.

## The best part: you edit a spreadsheet, not code

Your data lives in a **Google Sheet** you control. Change a number in the sheet, and the dashboard updates itself. Anyone on your team who can use a spreadsheet can keep it current — no developer needed.

## Get your own in ~15 minutes

**1. Deploy the site** — click the **Deploy with Vercel** button above. It copies this project into your own GitHub and puts it live at a free `*.vercel.app` address. (It works immediately with built-in demo data, so you'll see it running right away.)

**2. Copy the data template** — follow the short **[data setup guide](docs/google-sheet.md)**: make your own copy of our template Google Sheet, fill in your numbers, and **Publish to web**.

**3. Connect your data & branding** — in your Vercel project ▸ *Settings ▸ Environment Variables*, add:

| Variable | What it is |
|---|---|
| `VITE_SHEET_PUBLISH_ID` | the `2PACX-1v…` id from your published sheet link |
| `VITE_COMMUNITY_NAME` | your community's name |
| `VITE_TAGLINE` | one line under the title |
| `VITE_REGION_LABEL` | your country, e.g. `Kenya` |
| `VITE_REPORTS_PASSWORD` | *(optional)* password for the private reports tab |

Hit **Redeploy**, and it's live with your data. That's it. ✨

> Prefer to run it locally or on your own server? See [Local development](#local-development) below — it's the standard Vite flow.

## Make it yours

Everything you'd want to change lives in one friendly file: [`src/config.ts`](src/config.ts). Swap the logos by dropping your images into [`src/assets/`](src/assets), tweak colors in [`src/index.css`](src/index.css), and you're done. No secrets live in the code.

## Local development

```bash
git clone https://github.com/bitcoinindo21/transparency-dashboard.git
cd transparency-dashboard
npm install
cp .env.example .env.local   # optional: add your sheet id / branding
npm run dev                  # http://localhost:8080
```

Build for production with `npm run build` (output in `dist/`).

## A note on privacy & data

- The dashboard is **read-only** and shows only what you choose to put in your sheet. Don't put anything private in it.
- The optional reports password is a light gate for convenience, not hard security — set it via an environment variable, never commit it.
- This project keeps **no secrets in the repo**. Your data stays in your Google Sheet; your branding is yours.

## Built with

[Vite](https://vitejs.dev) · [React](https://react.dev) · [TypeScript](https://www.typescriptlang.org) · [Tailwind CSS](https://tailwindcss.com) · [shadcn/ui](https://ui.shadcn.com) · [Recharts](https://recharts.org) · [Mapbox GL](https://www.mapbox.com)

## Contributing

Ideas and pull requests are warmly welcome — especially from other communities adapting it. If you deploy one for your community, we'd love to see it: open an issue and say hi. 👋

## License

[MIT](LICENSE) — free to use, change, and share. If it helps your community, that's the whole point.

<p align="center"><sub>Made with 🧡 by the Bitcoin Indonesia team — and now maintained by all of us.</sub></p>
