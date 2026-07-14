# Connecting your data (Google Sheet)

The dashboard reads everything from one published Google Sheet. This is on
purpose: anyone on your team who can edit a spreadsheet can keep the dashboard
up to date — no code, no developer.

## The easy way: copy the template

The dashboard expects specific tab names and columns. The simplest way to get
them exactly right is to duplicate our template — the internal tab IDs are
preserved when you copy, so everything just works.

1. Open the template sheet:
   **[Bitcoin Indonesia — Dashboard Template](https://docs.google.com/spreadsheets)**
   > 🛠️ *Maintainer note:* replace this link with a “Make a copy”-friendly,
   > view-only share link to your own template sheet.
2. **File ▸ Make a copy** — now it's yours.
3. Fill in your own numbers (delete our sample rows).
4. **File ▸ Share ▸ Publish to web ▸ Entire document ▸ Publish.**
5. Copy the id from the published link — the long `2PACX-1v…` part of
   `https://docs.google.com/spreadsheets/d/e/2PACX-1v…/pubhtml`.
6. Set it as `VITE_SHEET_PUBLISH_ID` in Vercel (or `.env.local`) and redeploy.

That's it. Leave `VITE_SHEET_PUBLISH_ID` empty any time to fall back to the
built-in demo data.

## The tabs

| Tab | What it holds |
|---|---|
| **Dashboard** | The headline stat cards (one label row, one value row). |
| **MFB** | "My First Bitcoin" education stats. |
| **MFBMap** | Locations of education cohorts (for the map). |
| **Map** | Meetups & chapters (for the main map). |
| **Community** | Member counts over time (the growth chart). |
| **Monthly_KPIs** | Per-month numbers + highlights for the reports page. |
| **Reporting** | Links/notes for monthly reports. |

### Dashboard tab

Row 1 is a title you can ignore, **row 2 is the labels**, **row 3 is the
values**. Use these exact labels (leave a cell blank to show 0):

```
Total Meetups · Total Workshops/Community Events · People reached ·
Lives Saved · Github Projects opensourced · MFB Cohorts · MFB Graduates ·
MFB Trained Educators · MFB Alumni Events · Graduate Businesses/Projects ·
Books printed total · Total Merchants · Bitcoin Jobs created ·
Projects created out of BI · Community Hashrate ·
School/University Cooperations · Hosted Conferences · Active Community Members
```

### Monthly_KPIs tab

One row per month. Recognised columns:

```
Date (YYYY-MM-DD) · Telegram Community · Website Visits · Social Media Follower ·
Meetups (shown in a Map) · Workshops/Community Events · MFB Chapters Tought ·
BH Visitors · Books Printed · Social Media Posts · Community Hashrate ·
Highlight 1 of the Month (+ … Description) · Highlight 2 … · Highlight 3 … · Link
```

### Map / MFBMap tabs

One row per location with a city/area name and a type (e.g. `meetup`, `mfb`,
`cohort`). City coordinates are looked up automatically; add new ones in
[`src/data/cityCoordinates.ts`](../src/data/cityCoordinates.ts) if a place is
missing.

### Community tab

One row per month with a member count — this draws the growth chart.

---

Curious about the exact parsing? It all lives in one readable file:
[`src/hooks/useDashboardData.ts`](../src/hooks/useDashboardData.ts).
