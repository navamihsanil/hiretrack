# HireTrack — AI Job & Internship Tracker

A full-stack Next.js app that helps students track job and internship applications, with three Google Gemini AI features.

**Problem:** Students apply to many jobs and internships across LinkedIn, Naukri and company sites. They lose track of deadlines and statuses, and don't know which skills they are missing for each role.
**Target users:** College students and freshers looking for internships and jobs.
**Inspiration:** Job-tracker products on Product Hunt (e.g. Huntr, Teal). HireTrack is my own simplified build with AI features focused on freshers.

## Features
- Dashboard with stats (Total / Applied / Interview / Offer / Rejected) and upcoming deadlines
- Add, view, edit and delete applications (full CRUD through REST API routes)
- Search by company, role or skill, and filter by status
- Profile page with your skills (saved in the browser)
- Light / dark mode
- Responsive on mobile and desktop

### AI features (Google Gemini)
1. **AI Autofill:** paste a job description and Gemini fills in company, role, location, job type, deadline and skills.
2. **AI Skill Match:** compares your profile skills with the job and gives a match %, the skills you have, the skills you're missing, and tips.
3. **AI Interview Prep:** generates Technical, HR and Behavioural questions for the role, with answer hints.

## Tech stack
Next.js (App Router) · React 19 · Tailwind CSS v4 · React Context API · Next.js API routes · MongoDB Atlas · Google Gemini API

## Assignment requirement checklist
| Requirement | Where |
|---|---|
| Functional components, JSX, props destructuring | all files in `components/` |
| Reusable components | `Button`, `Card`, `StatusBadge`, `SkillTags`, `Loader`, `ErrorMessage`, `EmptyState`, `StatsCard`, `ApplicationCard`, `ApplicationForm`, `FilterBar` |
| Conditional + list rendering | `app/page.js`, `app/applications/page.js` |
| Routing & navigation | `app/` folders, `components/Navbar.js`, dynamic route `[id]` |
| useState / useEffect | `context/*`, `components/ApplicationForm.js` |
| Objects & arrays in state | form object, applications array, skills array |
| Event handling, controlled forms, validation | `components/ApplicationForm.js`, `app/profile/page.js`, `lib/validate.js` |
| Component communication | `FilterBar` → parent via callback props |
| Context API (createContext, Provider, useContext) | `context/ApplicationsContext.js`, `context/ProfileContext.js` |
| Tailwind, Flexbox, Grid, responsive | everywhere (`sm:`, `md:`, `lg:` classes) |
| REST API + Fetch + CRUD | `app/api/applications/*`, `context/ApplicationsContext.js` |
| Loading & error handling | `Loader`, `ErrorMessage`, try/catch in context and pages |
| AI integration | `app/api/ai/*`, `lib/gemini.js` |
| API keys hidden | `.env.local` (git-ignored), Gemini is only called from the server |

## Folder structure
```
app/
  page.js                     Dashboard
  applications/page.js        List + search + filter
  applications/new/page.js    Add (with AI autofill)
  applications/[id]/page.js   Details + AI match + AI interview prep
  applications/[id]/edit/     Edit
  profile/page.js             Skills profile
  api/applications/           REST CRUD (GET, POST, PUT, DELETE)
  api/ai/                     extract, match, interview (Gemini)
components/                   Reusable UI
context/                      ApplicationsContext, ProfileContext
lib/                          db.js (MongoDB), gemini.js, validate.js
```

## Run locally
1. Install Node.js 20 or later.
2. In this folder, run:
   ```bash
   npm install
   cp .env.example .env.local     # on Windows: copy .env.example .env.local
   ```
3. Open `.env.local` and paste your `GEMINI_API_KEY` and `MONGODB_URI` (see below).
4. Run `npm run dev` and open http://localhost:3000

> If `MONGODB_URI` is empty, the app uses a temporary in-memory store so you can still try it. That data resets when the server restarts, so set up MongoDB before you deploy.

## Get the keys
**Gemini API key**
1. Go to https://aistudio.google.com/apikey and sign in with Google.
2. Click **Create API key** and copy it into `GEMINI_API_KEY`.

**MongoDB Atlas (free)**
1. Sign up at https://www.mongodb.com/cloud/atlas and create a free **M0** cluster.
2. Go to **Database Access** and add a user with a username and password.
3. Go to **Network Access** and add the IP `0.0.0.0/0` (allow from anywhere, which Vercel needs).
4. Go to **Database > Connect > Drivers** and copy the connection string. Replace `<password>` with your password and paste it into `MONGODB_URI`.

## Deploy on Vercel
1. Push this folder to a new GitHub repository. `.env.local` is ignored automatically, so your keys stay private.
2. Go to https://vercel.com, sign in with GitHub, click **Add New > Project** and import the repo.
3. Under **Environment Variables**, add `GEMINI_API_KEY` and `MONGODB_URI`.
4. Click **Deploy**. You get a live link like `https://hiretrack-yourname.vercel.app`.

## Screenshots
Add screenshots of the Dashboard, Add (AI Autofill), Details (AI Match + Interview Prep) and the mobile view here.
