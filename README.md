# Semester Schedule — COMP204 / COMP304 / COMP314

A mobile-first schedule app for your three modules: dashboard, timetable, calendar, and settings tabs. Built with React + TypeScript + Vite, ready to deploy on Netlify.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Netlify

**Option A — drag and drop (fastest):**
1. `npm install && npm run build`
2. Go to app.netlify.com/drop
3. Drag the generated `dist` folder onto the page.

**Option B — connect the repo (auto-deploys on every push):**
1. Push this folder to a GitHub repo.
2. In Netlify: Add new site -> Import an existing project -> pick the repo.
3. Build command: `npm run build`, publish directory: `dist` (already set in `netlify.toml`).
4. Deploy.

Once live, open the Netlify URL on your phone and Add to Home Screen (Safari: Share -> Add to Home Screen; Chrome: menu -> Add to Home screen) so it opens full-screen like an app.

## Editing your schedule

All module info, class times, and test dates live in one file: `src/data/modules.ts`. Edit the `MODULES`, `TIMETABLE`, and `KEY_DATES` arrays there — everything else (dashboard, timetable, calendar) reads from it automatically.

## Settings

The Settings tab lets you hide a module from the dashboard/timetable/calendar, set a reminder lead time, and toggle compact spacing. These are saved to the phone's local storage, so they persist between visits.
