# TV Hub Kenya

Full-stack TV e-commerce platform with a **Next.js** storefront and **FastAPI** API.

## Project structure

```
tv_hub_kenya/
├── frontend/          # Next.js 16 + React 19 (port 3000)
├── backend/           # FastAPI + SQLAlchemy (port 8000)
├── docker-compose.yml # Run all services with Docker
└── .env.example       # Docker Compose secrets template
```

## Quick start (local)

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # macOS/Linux
pip install -r requirements.txt
cp .env.example .env
python seed_db.py                # optional sample data
uvicorn app.main:app --reload
```

API: http://localhost:8000  
Docs: http://localhost:8000/docs

### Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

App: http://localhost:3000

## Docker

From the project root:

```bash
cp .env.example .env
docker-compose up --build
```

## Environment files

| File | Purpose |
|------|---------|
| `frontend/.env.local` | `NEXT_PUBLIC_API_URL` for the Next.js app |
| `backend/.env` | Database, JWT secret, SMTP settings |
| `.env` (root) | Secrets for `docker-compose` |

See each folder's `.env.example` for details.

## Tech stack

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS, shadcn/ui
- **Backend:** FastAPI, SQLAlchemy, Pydantic, JWT auth
- **Database:** SQLite (dev) or PostgreSQL (Docker/production)

More details in [DEVELOPMENT.md](./DEVELOPMENT.md).
