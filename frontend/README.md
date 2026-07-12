# Sathyamoorthi V — AI Engineer Portfolio

Production-ready portfolio for an **AI Engineer & Full Stack Developer** with **1.5 years** of experience. Built to communicate one message clearly:

> This engineer builds production-ready AI systems.

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS |
| Motion | Framer Motion, GSAP-ready patterns, Lenis smooth scroll |
| 3D | Three.js + React Three Fiber |
| UI | Custom glass system + Radix primitives (shadcn-style) |
| AI assistant | On-site knowledge chatbot + `/api/chat` + optional FastAPI |
| Backend (optional) | Python FastAPI |
| Data | PostgreSQL-ready architecture notes in projects |
| Deploy | Vercel (frontend) · AWS/Docker (API) |

## Features

- Full-screen hero with neural network Three.js background
- Typing roles, glass cards, 3D tilt, scroll reveal, cursor glow
- About, skills (searchable), projects, experience, certifications
- Live GitHub stats + contribution graph
- Blog, testimonials, contact form (EmailJS or mailto fallback)
- Floating AI Portfolio Assistant (voice in/out where supported)
- Command palette (`Ctrl/Cmd + K`)
- Light/dark theme toggle
- Scroll progress, SEO, sitemap, robots, PWA manifest
- Project detail pages with architecture, workflow, challenges

## Folder structure

```text
.
├── frontend/                # Next.js frontend (this app)
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── README.md
└── backend/                 # FastAPI backend (sibling folder)
    ├── app/main.py
    └── requirements.txt
```

## Quick start

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### FastAPI backend

```bash
cd ../backend
python -m venv .venv
# Windows
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## EmailJS setup

1. Create a service + template at [EmailJS](https://www.emailjs.com/)
2. Add keys to `.env.local`:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...
```

If unset, the contact form opens the user&apos;s mail client via `mailto:`.

## Deploy on Vercel

1. Push the repo and set Root Directory to `frontend` in Vercel
2. Import the GitHub repo in Vercel
3. Framework preset: **Next.js**
4. Add EmailJS env vars
5. Deploy

Custom domain / GitHub Pages note: this app is designed for **Vercel** (or any Node host). Static GitHub Pages alone cannot run the Next.js App Router + API routes without an export strategy.

### AWS API (optional)

- Containerize the root `backend/` folder with Docker
- Deploy to ECS/Fargate or App Runner
- Point the frontend assistant to the public `/chat` endpoint when you wire live LLM keys

## Content editing

Edit `src/data/site.ts` for:

- Profile, links, resume URL
- Skills, projects, experience
- Blog posts, testimonials
- AI assistant knowledge

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl/Cmd + K` | Command palette |
| `Esc` | Close overlays |

## Honest positioning

This portfolio accurately reflects **1.5 years** of experience while presenting enterprise-grade AI engineering work (RAG, document intelligence, LLM platforms). Keep project claims aligned with what you can discuss in interviews.

## License

Personal portfolio — all rights reserved to Sathyamoorthi V.
