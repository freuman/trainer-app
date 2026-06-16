# Trainer App — Mobile Web

A mobile-first web app for personal trainers to log fitness sessions and track client progress. Built with React, Supabase, and Tailwind CSS.

## Features

- **Multi-client session hub** — Manage multiple clients simultaneously on the gym floor
- **Exercise logging** — Log sets, weight, and reps with optimized mobile UX (spinners, quick rep buttons)
- **Exercise library** — 100+ pre-loaded exercises grouped by muscle group; add custom exercises
- **Progress tracking** — View last session and all-time max for each exercise
- **Fitness goals** — Set and track client fitness milestones
- **Session persistence** — Session state survives app reload and phone lock
- **Works in Safari & Chrome** — No app store required; runs in iPhone browser

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, TypeScript, Vite |
| **Styling** | Tailwind CSS (mobile-optimized) |
| **Backend** | Supabase (PostgreSQL) |
| **State** | Zustand + browser localStorage |
| **Icons** | Lucide React |

## Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/trainer-app.git
cd trainer-app
npm install
```

### 2. Set Up Supabase

- Create a Supabase project at https://supabase.com
- Copy `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from Project Settings → API
- Create `.env` file:

```bash
cp .env.example .env
```

Edit `.env`:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. Create Database Schema

In Supabase SQL editor, run the schema from `../supabase-schema.sql`:

```bash
cat ../supabase-schema.sql | # copy and paste into Supabase SQL editor
```

Then seed the exercise library:

```bash
# In Supabase SQL editor, run:
# (contents of ../exercise-library-seed.sql)
```

### 4. Run Locally

```bash
npm run dev
```

Opens http://localhost:5173. Test on iPhone by:
- Visiting http://{your-machine-ip}:5173 from iPhone Safari
- Or using iOS Simulator in Xcode

## Project Structure

```
src/
  pages/
    Sessions.tsx       ← Multi-client hub
    Clients.tsx        ← Client list
    ExercisePicker.tsx ← Exercise selection
    SetEntry.tsx       ← Weight + reps logging
    History.tsx        ← Past sessions
  
  components/
    Button.tsx         ← Reusable button
    Card.tsx           ← Reusable card container
    ClientCard.tsx     ← Client summary card
    SessionCard.tsx    ← Session summary card
    ExerciseCard.tsx   ← Exercise + last/max stats
    WeightInput.tsx    ← Spinny weight picker
    RepButtons.tsx     ← [10] [12] [15] quick buttons
    BottomNav.tsx      ← Tab bar navigation
  
  hooks/
    useClients.ts      ← Fetch & manage clients
    useExercises.ts    ← Fetch exercise library
    useSessions.ts     ← Fetch & manage sessions
    useGoals.ts        ← Fetch & manage goals
  
  utils/
    supabase.ts        ← Supabase client init
  
  types/
    index.ts           ← TypeScript interfaces
```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Sign up at https://vercel.com
3. Import your GitHub repo
4. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Deploy — auto-deploys on push to `main`

**Access:** `https://your-app.vercel.app` → Open on iPhone Safari

### Netlify (Alternative)

1. Connect GitHub repo at https://netlify.com
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables same as Vercel
5. Deploy

## Mobile UX Features

- **Touch-friendly**: 48px minimum tap targets (accessible to large fingers)
- **Offline-ready**: Session state cached in browser (future: full offline mode)
- **Fast**: Vite fast refresh, optimized Tailwind builds
- **Dark mode ready**: CSS variables for easy theming
- **iPhone safe areas**: Accounts for notch, home indicator via `env(safe-area-inset-*)`

## Development

```bash
npm run dev      # Start dev server with HMR
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build locally
```

## Environment Variables

| Variable | Example | Required |
|----------|---------|----------|
| `VITE_SUPABASE_URL` | `https://xyz.supabase.co` | Yes |
| `VITE_SUPABASE_ANON_KEY` | `eyJh...` | Yes |

## API Endpoints

All API calls go through Supabase:

- `GET /rest/v1/clients` — Fetch active clients
- `GET /rest/v1/exercise_library` — Fetch exercises
- `GET /rest/v1/fitness_sessions` — Fetch active sessions
- `POST /rest/v1/exercise_log_entries` — Log exercise
- `GET /rest/v1/fitness_goals` — Fetch goals

See `src/hooks/*` for implementation.

## Future Enhancements

- **Phase 2:** Wellness module (weight tracking, food logs, check-ins)
- **Phase 3:** Analytics (weight trends, PR history, session frequency)
- **Phase 4:** Bridge fitness & wellness into unified client profiles
- **Offline mode:** Full offline session logging with cloud sync
- **Notifications:** Appointment reminders, goal celebrations
- **Dark mode:** Toggle dark theme

## Troubleshooting

**Can't connect to Supabase?**
- Verify `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env`
- Check Supabase project is active in console
- Look for CORS errors in browser console

**Pages not loading?**
- Run `npm run build` to check for TS errors
- Check Network tab in browser DevTools
- Verify Supabase tables exist (see schema setup)

**Mobile not responsive?**
- Open DevTools → Toggle Device Toolbar (iPhone dimensions)
- Test in actual Safari on iPhone

## Support

For questions or issues, check the [effortless-rulebook.json](../effortless-rulebook.json) for schema reference.
