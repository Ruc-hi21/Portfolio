# staaarohi: Aarohi Ruchita's portfolio

A whimsical, pastel portfolio built on the MERN stack:

- **React + Vite** frontend with a **Three.js** sky (`@react-three/fiber`): puffy clouds, a ringed planet, sparkles, and a night mode with stars.
- **Express** API (`api/index.js`) that saves contact-form messages to **MongoDB**.
- A loading screen where a bunny hops across the clouds.

## Run locally

```bash
npm install
cp .env.example .env   # add your MongoDB Atlas connection string
npm run dev            # site on http://localhost:5173, API on http://localhost:5000
```

Without `MONGODB_URI`, the site still works. The contact form then asks visitors to email you directly.

## Deploy on Vercel

1. Push this repo to GitHub and import it in Vercel. The Vite preset is detected automatically.
2. In **Settings → Environment Variables**, add `MONGODB_URI` (and `MONGODB_DB` if you want a database name other than `portfolio`).
3. In MongoDB Atlas, allow network access from Vercel (`0.0.0.0/0`, or use the Vercel integration).

`api/index.js` runs as a serverless function. `vercel.json` sends every `/api/*` request to it.

## Edit content

All text about projects, skills, education and links lives in `src/data.js`. The resume served by the download button is `public/Aarohi_Ruchita_Resume.pdf`.
