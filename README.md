# Sathyamoorthi V — Portfolio

```text
.
├── frontend/   # Next.js app
├── backend/    # FastAPI app
└── README.md
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

See [`frontend/README.md`](./frontend/README.md) for EmailJS, SEO, and Vercel deploy notes.

## Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Deploy frontend from the `frontend` directory on Vercel (Root Directory = `frontend`).
