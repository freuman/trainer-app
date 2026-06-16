# Trainer App — Complete Setup Guide

## Step 1: GitHub Repository

```bash
cd /Users/freuman/trainer-app
git init
git add .
git commit -m "Initial commit: trainer app scaffold"
git branch -M main
git remote add origin https://github.com/yourusername/trainer-app.git
git push -u origin main
```

## Step 2: Supabase Project

1. Go to https://supabase.com and sign up
2. Create a new project (choose region close to you)
3. Wait for project to initialize (2-3 min)
4. Navigate to **Project Settings → API** (left sidebar)
5. Copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon public** key → `VITE_SUPABASE_ANON_KEY`

## Step 3: Create Database Schema

In your Supabase project:

1. Go to **SQL Editor** (left sidebar)
2. Click **New Query**
3. Copy-paste the entire contents of `../supabase-schema.sql`
4. Click **Run**
5. Go back to **SQL Editor**, click **New Query** again
6. Copy-paste the entire contents of `../exercise-library-seed.sql`
7. Click **Run**
8. Verify: Go to **Table Editor** and you should see 5 tables:
   - `clients`
   - `exercise_library`
   - `fitness_sessions`
   - `exercise_log_entries`
   - `fitness_goals`
9. Verify: Expand `exercise_library` and check you have ~100 exercises

## Step 4: Local Development

```bash
# Create .env file
cp .env.example .env

# Edit .env with your Supabase credentials
nano .env
# Paste your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY

# Install dependencies
npm install

# Start dev server
npm run dev
```

Visit http://localhost:5173 in your browser. You should see the app with 4 tabs (Sessions, Clients, Log, History).

**Test on iPhone:**
- Get your machine's IP: `ifconfig | grep "inet " | grep -v 127.0.0.1`
- Visit http://{your-ip}:5173 from iPhone Safari
- Check that the UI is mobile-optimized

## Step 5: Vercel Deployment

1. Go to https://vercel.com and sign up with GitHub
2. Click **Add New... → Project**
3. Select your `trainer-app` GitHub repo
4. Under **Environment Variables**, add:
   - Name: `VITE_SUPABASE_URL` → Value: (paste from Supabase)
   - Name: `VITE_SUPABASE_ANON_KEY` → Value: (paste from Supabase)
5. Click **Deploy**
6. Wait for build to complete
7. Your app is now live at `https://your-project-name.vercel.app`

**Access on iPhone:**
- Open Safari
- Visit your Vercel domain
- Bookmark it
- Test all screens: Sessions, Clients, Log (Exercise Picker), History

## Step 6: Test Data (Optional)

To add sample clients and sessions for testing:

```sql
-- In Supabase SQL Editor, run:
INSERT INTO clients (first_name, last_name, start_date, height_inches, starting_weight_lbs, active)
VALUES
  ('Alex', 'Chen', '2026-01-01', 70, 185, true),
  ('Jordan', 'Smith', '2026-02-15', 68, 210, true),
  ('Morgan', 'Lee', '2026-03-01', 66, 145, true);
```

## Troubleshooting

### "Missing Supabase environment variables"
- Check `.env` file exists and has correct values
- Restart dev server: `Ctrl+C`, then `npm run dev`

### Blank page on iPhone
- Check browser console for errors (DevTools → Console)
- Verify Supabase URL and key are correct
- Check Supabase project is active (not paused)

### Can't see exercises
- Verify exercise_library table has data
- Run the seed SQL again
- Check Supabase SQL Editor results

### Vercel build fails
- Check GitHub Actions logs
- Verify environment variables are set in Vercel
- Run `npm run build` locally to check for errors

## What's Next?

The app is now scaffolded and ready to build features:

1. **Connect screens to real data:**
   - Session creation and management
   - Exercise logging with Supabase
   - Goal creation and tracking

2. **Add authentication:**
   - Supabase Auth for trainer login
   - Role-based access (single trainer)

3. **Enhance mobile UX:**
   - Swipe gestures (change clients, delete sets)
   - Haptic feedback (set confirmation)
   - Dark mode

4. **Analytics:**
   - Weight trend chart (Victory Native → Recharts for web)
   - PR history graph
   - Session frequency dashboard

See `README.md` for project structure and `../effortless-rulebook.json` for data model reference.
