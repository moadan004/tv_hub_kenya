# TV Shop — Full Stack E-Commerce Application

A modern e-commerce platform for buying televisions, built with **Next.js 16** (frontend) and **FastAPI** (backend).

## Project structure

```
tv_hub_kenya/
├── frontend/                  # Next.js app (port 3000)
│   ├── app/                 # App Router pages
│   ├── components/          # React components
│   ├── lib/                 # API client, auth, cart
│   ├── public/
│   ├── package.json
│   └── .env.example
│
├── backend/                 # FastAPI app (port 8000)
│   ├── app/
│   │   ├── main.py
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── routes/
│   ├── requirements.txt
│   ├── seed_db.py
│   └── .env.example
│
└── docker-compose.yml
```

## Quick start

### Prerequisites

- Python 3.9+
- Node.js 18+
- npm

### Backend setup

```bash
cd backend

python -m venv venv
source venv/bin/activate       # Windows: venv\Scripts\activate

pip install -r requirements.txt
cp .env.example .env

python seed_db.py                # optional sample data
uvicorn app.main:app --reload
```

- API: http://localhost:8000
- Swagger: http://localhost:8000/docs

### Frontend setup

```bash
cd frontend

npm install
cp .env.example .env.local

npm run dev
```

- App: http://localhost:3000

### Docker (all services)

```bash
# from project root
cp .env.example .env
docker-compose up --build
```

## Database models

- **Category** — TV product categories
- **TV** — Products (brand, price, specs, stock)
- **User** — Customers with JWT auth
- **Order** / **OrderItem** — Purchases with stock deduction
- **Review** — Product ratings (API only; UI not wired yet)

## API endpoints

| Prefix | Description |
|--------|-------------|
| `/api/auth` | Register, login, change password |
| `/api/categories` | Category CRUD |
| `/api/products` | Product list, search, CRUD (admin) |
| `/api/users` | Profile (`/me`), update |
| `/api/orders` | Create order, list own orders |
| `/api/reviews` | Product reviews |
| `/api/admin` | Dashboard, reports (admin only) |

Full list: http://localhost:8000/docs

## Frontend pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with deals and categories |
| `/products` | Browse and filter TVs |
| `/products/[id]` | Product detail |
| `/cart` | Cart and checkout |
| `/login` | Sign in / register |
| `/orders` | Order history |
| `/profile` | Account settings |

## Environment variables

### Frontend (`frontend/.env.local`)

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend (`backend/.env`)

```
DATABASE_URL=sqlite:///./tv_shop.db
DEBUG=True
SECRET_KEY=your-secret-key-change-in-production
```

For PostgreSQL:

```
DATABASE_URL=postgresql://user:password@localhost/tv_shop_db
```

## Tech stack

**Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, shadcn/ui

**Backend:** FastAPI, SQLAlchemy 2, Pydantic, Uvicorn, SQLite/PostgreSQL
