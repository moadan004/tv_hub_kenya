# TV Shop - Full Stack E-Commerce Application

A modern e-commerce platform for buying televisions, built with **Next.js 16** (frontend) and **FastAPI** (backend).

## 📁 Project Structure

```
tv-shop/
├── frontend/
│   ├── app/                    # Next.js app directory
│   │   ├── layout.tsx         # Root layout with navigation
│   │   ├── page.tsx           # Home page
│   │   ├── globals.css        # Global styles
│   │   ├── products/          # Products pages
│   │   ├── cart/              # Shopping cart
│   │   ├── orders/            # Order history
│   │   └── profile/           # User profile
│   ├── components/            # React components
│   ├── lib/                   # Utilities and API client
│   ├── package.json
│   └── tsconfig.json
│
└── backend/
    ├── app/                   # FastAPI application
    │   ├── main.py           # App entry point
    │   ├── core/             # Configuration
    │   ├── db/               # Database setup
    │   ├── models/           # SQLAlchemy ORM models
    │   ├── schemas/          # Pydantic validation schemas
    │   ├── services/         # Business logic
    │   └── routes/           # API endpoints
    ├── requirements.txt      # Python dependencies
    ├── .env                  # Environment variables
    └── .env.example          # Example environment file
```

## 🚀 Quick Start

### Prerequisites
- Python 3.9+
- Node.js 18+
- npm or yarn

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the server
python app/main.py
```

The backend will be available at `http://localhost:8000`
- **API Docs**: http://localhost:8000/docs
- **Alternative Docs**: http://localhost:8000/redoc

### Frontend Setup

```bash
# From project root
npm install
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 📊 Database Models

### Category
- Store TV product categories
- Relationships: Many TVs per category

### TV (Product)
- Television product details
- Attributes: name, brand, model, price, screen_size, resolution, refresh_rate, stock
- Relationships: Belongs to Category, Multiple OrderItems

### User
- Customer information
- Attributes: email, full_name, phone, address, city, postal_code
- Relationships: Multiple Orders

### Order
- Customer orders
- Attributes: total_amount, status, delivery_address, notes
- Status: pending, confirmed, shipped, delivered, cancelled
- Relationships: Belongs to User, Multiple OrderItems

### OrderItem
- Line items in orders
- Attributes: quantity, price_at_purchase, subtotal
- Relationships: Belongs to Order and TV

## 🔌 API Endpoints

### Categories
- `POST /api/categories` - Create category
- `GET /api/categories` - List categories
- `GET /api/categories/{id}` - Get category
- `PUT /api/categories/{id}` - Update category
- `DELETE /api/categories/{id}` - Delete category

### Products
- `POST /api/products` - Create product
- `GET /api/products` - List products
- `GET /api/products/search?q=...` - Search products
- `GET /api/products/{id}` - Get product details
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product (soft)
- `POST /api/products/{id}/update-stock` - Update stock
- `GET /api/products/status/low-stock` - Low stock products

### Users
- `POST /api/users` - Create user
- `GET /api/users` - List users
- `GET /api/users/{id}` - Get user
- `GET /api/users/email/{email}` - Get user by email
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user (soft)
- `GET /api/users/{id}/stats` - User statistics

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - List orders
- `GET /api/orders/{id}` - Get order
- `GET /api/orders/user/{user_id}` - Get user orders
- `PUT /api/orders/{id}` - Update order
- `POST /api/orders/{id}/cancel` - Cancel order
- `POST /api/orders/{id}/status/{status}` - Update status
- `GET /api/orders/status/pending` - Pending orders
- `GET /api/orders/stats/summary` - Order statistics

## 🎨 Frontend Features

### Pages
- **Home** (`/`) - Landing page with hero section and features
- **Products** (`/products`) - Browse all products with category filter and search
- **Product Detail** (`/products/[id]`) - View product details, add to cart
- **Cart** (`/cart`) - Shopping cart management and checkout
- **Orders** (`/orders`) - View order history with status filtering
- **Profile** (`/profile`) - User account management

### Features
- ✅ Product browsing and search
- ✅ Category filtering
- ✅ Shopping cart (localStorage)
- ✅ Order placement
- ✅ User account management
- ✅ Order history tracking
- ✅ Responsive design
- ✅ Tailwind CSS styling

## 🔧 Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend (backend/.env)
```
DATABASE_URL=sqlite:///./tv_shop.db
DEBUG=True
```

For PostgreSQL:
```
DATABASE_URL=postgresql://user:password@localhost/tv_shop_db
```

## 🗄️ Database

- **Default**: SQLite (file-based, no setup needed)
- **Production**: PostgreSQL recommended

Database tables are auto-created on first run.

## 📝 Development Notes

### Adding New Products
Use the `/api/products` endpoint to create products:
```bash
curl -X POST http://localhost:8000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "55\" 4K Smart TV",
    "brand": "Samsung",
    "model": "QN55Q80C",
    "price": 1299.99,
    "screen_size": "55 inches",
    "resolution": "4K",
    "refresh_rate": 120,
    "category_id": 1,
    "stock": 10
  }'
```

### Debugging
- Backend: Enable/disable debug mode in `backend/.env`
- Frontend: Check browser console and Network tab
- API: Use Swagger UI at http://localhost:8000/docs

## 🚀 Production Deployment

### Backend (Heroku/AWS/DigitalOcean)
```bash
gunicorn app.main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker
```

### Frontend (Vercel/Netlify)
```bash
npm run build
npm start
```

## 📦 Tech Stack

**Frontend:**
- Next.js 16.2.4
- React 19.2.4
- TypeScript 5
- Tailwind CSS 4

**Backend:**
- FastAPI 0.104.1
- SQLAlchemy 2.0.23
- Pydantic 2.5.0
- Uvicorn 0.24.0
- PostgreSQL/SQLite

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For issues or questions:
- Check the API documentation at `http://localhost:8000/docs`
- Review error messages in console/logs
- Check browser developer tools

---

Happy shopping! 🛒📺
