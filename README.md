# HireTrack

HireTrack is a web app for keeping track of job and internship applications. While applying for internships I kept losing track of where I had applied, what the deadlines were and which skills each role needed, so I built this to keep everything in one place. It also uses Google Gemini to save time on the boring parts.

The idea is based on job trackers like [Huntr](https://www.producthunt.com/products/huntr) on Product Hunt. I made my own simpler version aimed at students and freshers, with a few AI features added.

## Features

- Dashboard showing how many applications are applied, in interview, offered or rejected, plus upcoming deadlines
- Add, view, edit and delete applications
- Search by company, role or skill, and filter by status
- Profile page where you add your skills
- Light and dark mode
- Works on mobile and desktop

**AI features (Google Gemini)**

- **Autofill:** paste a job description and it fills in the company, role, location, job type, deadline and required skills
- **Skill match:** compares your skills with the job and shows a match percentage, the skills you're missing and some tips
- **Interview prep:** generates technical, HR and behavioural questions for the role with hints for answering

## Built with

- Next.js (App Router) and React
- Tailwind CSS
- React Context API for shared state
- Next.js API routes with MongoDB Atlas
- Google Gemini API

## Project structure

```
app/
  page.js                     dashboard
  applications/               list, add, details and edit pages
  profile/                    profile page
  api/applications/           CRUD API
  api/ai/                     Gemini routes (extract, match, interview)
components/                   reusable UI components
context/                      ApplicationsContext and ProfileContext
lib/                          database, Gemini helper and validation
```

## Running it locally

You need Node.js 20 or later.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Then open http://localhost:3000.

On Windows you can also just double-click `start-hiretrack.bat`.

Add your keys to `.env.local`:

```
GEMINI_API_KEY=your_gemini_key
MONGODB_URI=your_mongodb_connection_string
```

- Gemini key: https://aistudio.google.com/apikey
- MongoDB: create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas), add a database user, allow access from `0.0.0.0/0` and copy the connection string

If `MONGODB_URI` is left empty the app uses temporary in-memory data, which resets when the server restarts.

## Deployment

Deployed on Vercel. Import the repo, add `GEMINI_API_KEY` and `MONGODB_URI` as environment variables, and deploy.

Live link: https://hiretrack-7brz.vercel.app

## Screenshots

_Coming soon_
