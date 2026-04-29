# Bean & Brew - Online Coffee Shop

A complete online coffee seller website with product catalog, shopping cart, order form, and payment integration.

![Bean & Brew](https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&h=400&fit=crop)

## Features

- **Product Catalog** — Browse 12+ premium coffee varieties with filtering by category, roast level, and search
- **Shopping Cart** — Add/remove items, adjust quantities, persistent cart state
- **Order Form** — Complete checkout with customer details and shipping address
- **Payment Integration** — Stripe integration (runs in demo mode without keys)
- **Order Confirmation** — Detailed order summary with tracking status
- **Responsive Design** — Beautiful UI that works on all screen sizes
- **Coffee-themed UI** — Custom Tailwind color palette with warm coffee tones

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, Tailwind CSS, React Router, Lucide Icons |
| Backend | Node.js, Express |
| Database | SQLite (via better-sqlite3) |
| Payment | Stripe (optional, demo mode available) |

## Quick Start

### Prerequisites
- Node.js 18+

### Installation

```bash
# Clone the repository
git clone https://github.com/Zx-ahsu/coffee-shop.git
cd coffee-shop

# Install all dependencies
npm install
cd backend && npm install
cd ../frontend && npm install
cd ..

# Seed the database with coffee products
npm run seed

# Start development servers
npm run dev
```

The app will be available at:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3001

### Production Build

```bash
cd frontend && npm run build
cd ../backend && npm start
```

The backend serves the built frontend at http://localhost:3001.

## Stripe Integration (Optional)

The app runs in **demo mode** by default — no Stripe keys required. To enable real payments:

1. Create a [Stripe account](https://dashboard.stripe.com/register)
2. Copy your test keys
3. Create `backend/.env`:

```env
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_key
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List products (with optional filters) |
| GET | `/api/products/:id` | Get single product |
| GET | `/api/cart/:sessionId` | Get cart contents |
| POST | `/api/cart/:sessionId/add` | Add item to cart |
| PUT | `/api/cart/:sessionId/update` | Update item quantity |
| DELETE | `/api/cart/:sessionId/remove/:productId` | Remove item |
| POST | `/api/orders` | Create an order |
| GET | `/api/orders/:id` | Get order details |
| POST | `/api/payment/create-intent` | Create payment intent |
| GET | `/api/payment/config` | Get payment config |

## Project Structure

```
coffee-shop/
├── backend/
│   ├── server.js          # Express server entry
│   ├── db.js              # SQLite database setup
│   ├── seed.js            # Database seeder
│   └── routes/
│       ├── products.js    # Product API
│       ├── cart.js         # Cart API
│       ├── orders.js       # Order API
│       └── payment.js      # Payment API
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── index.css
│       ├── components/     # Reusable UI components
│       ├── pages/          # Route pages
│       └── context/        # React context (Cart)
└── README.md
```

## License

MIT
