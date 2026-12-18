# @gittrax/web

React + TypeScript frontend for the GitTrax research prototype, built with Vite.

GitTrax helps an individual developer understand what their historical GitHub activity
suggests about their engineering practices. Each developer sees only their own analysis;
there are no rankings, comparisons or employer views.

> **Demonstration data.** The prototype uses fictional sample data for one developer
> (Alex Morgan, `alexmorgan-dev`). Values are not research findings or validated model
> predictions. The GitHub connection is simulated and no GitHub API requests are made.

## Pages

| Page                  | Route              | Purpose                                                        |
|-----------------------|--------------------|----------------------------------------------------------------|
| Overview              | `/`                | Profile, analysis scope and the five assessment areas          |
| Engineering Practices | `/practices/:area` | What each area assesses, metrics, observations and limitations |
| Historical Trends     | `/trends`          | Monthly charts with date-range selection                       |
| Evidence Explorer     | `/evidence`        | Searchable, filterable evidence with a detail drawer           |
| Recommendations       | `/recommendations` | Suggested actions linked to observations and evidence          |
| Settings              | `/settings`        | Simulated GitHub connection, analysis scope and privacy        |

The Evidence Explorer reads `?area=<area-id>` and `?record=<evidence-id>` from the URL, so
other pages can link to filtered evidence or a specific record.

## Stack

React 19, TypeScript, Material UI, Recharts, Lucide icons and React Router. The UI uses a dark
theme modelled on GitHub's dark colour palette.

## Source layout

```
src/
├── api/          # Client for the local GitTrax API (health check)
├── components/   # Shared UI: page header, notices, assessment, chart and evidence components
├── context/      # Simulated GitHub connection state
├── data/         # Demonstration data (profile, assessments, trends, evidence, recommendations)
├── layout/       # App shell, sidebar navigation and logo
├── pages/        # One component per route
├── utils/        # Formatting helpers
└── theme.ts      # MUI theme (GitHub dark palette) and chart colours
```

## Scripts

| Command           | Description                         |
|-------------------|-------------------------------------|
| `npm run dev`     | Start the dev server (port 5173)    |
| `npm run build`   | Type-check and build for production |
| `npm run lint`    | Lint with oxlint                    |
| `npm run preview` | Preview the production build        |
