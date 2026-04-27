# 🛞 TireShop — Full-Stack Tire Shop Application

A fully functional tire shop web app built with React + Vite (frontend) and Node.js + Express + PostgreSQL + Sequelize (backend).

---

## 📁 Project Structure

```
tireshop/
├── package.json               ← Root (concurrently runner)
├── server/                    ← Express API
│   ├── config/
│   │   └── database.js        ← Sequelize connection
│   ├── controllers/
│   │   ├── tireController.js
│   │   └── orderController.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   ├── tireValidation.js
│   │   └── orderValidation.js
│   ├── models/
│   │   ├── index.js           ← Associations
│   │   ├── User.js
│   │   ├── Tire.js
│   │   ├── Order.js
│   │   └── OrderItem.js
│   ├── routes/
│   │   ├── tires.js
│   │   └── orders.js
│   ├── services/
│   │   ├── tireService.js
│   │   └── orderService.js
│   ├── utils/
│   │   ├── seed.js
│   │   └── response.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── client/                    ← React + Vite frontend
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── api/
        │   ├── axios.js
        │   ├── tires.js
        │   └── orders.js
        ├── components/
        │   ├── Navbar.jsx / .css
        │   ├── TireCard.jsx / .css
        │   ├── FilterPanel.jsx / .css
        │   ├── Pagination.jsx / .css
        │   └── TireFormModal.jsx / .css
        ├── hooks/
        │   ├── useFetch.js
        │   └── useDebounce.js
        ├── pages/
        │   ├── CatalogPage.jsx / .css
        │   ├── TireDetailPage.jsx / .css
        │   ├── CartPage.jsx / .css
        │   └── AdminPage.jsx / .css
        ├── store/
        │   └── CartContext.jsx
        ├── styles/
        │   └── global.css
        ├── App.jsx
        └── main.jsx
```

---

## ⚙️ Prerequisites

- **Node.js** v18+ (check with `node -v`)
- **PostgreSQL** v14+ running locally
- **npm** v9+

---

## 🚀 Setup Instructions

### 1. Clone / Download the project

```bash
cd tireshop
```

### 2. Install all dependencies

```bash
npm run install:all
```

This installs root, server, and client dependencies in one command.

### 3. Configure the database

Create a PostgreSQL database:

```sql
CREATE DATABASE tireshop;
```

Then copy the `.env.example` to `.env` in the `server/` folder:

```bash
cp server/.env.example server/.env
```

Edit `server/.env` with your PostgreSQL credentials:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=tireshop
DB_USER=postgres
DB_PASSWORD=yourpassword
NODE_ENV=development
```

### 4. Seed the database

This creates all tables and inserts 16 sample tires + 2 users:

```bash
npm run seed
```

You should see:
```
✅ Seed completed successfully!
   Users: 2
   Tires: 16
```

### 5. Run the application

```bash
npm run dev
```

This starts both frontend and backend concurrently:
- **Backend API**: http://localhost:5000
- **Frontend**: http://localhost:5173

---

## 🌐 API Endpoints

### Tires
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tires` | List tires (with filters + pagination) |
| GET | `/api/tires/filters` | Get filter options (brands, sizes, etc.) |
| GET | `/api/tires/:id` | Get tire by ID |
| POST | `/api/tires` | Create a tire |
| PUT | `/api/tires/:id` | Update a tire |
| PATCH | `/api/tires/:id/stock` | Update stock only |
| DELETE | `/api/tires/:id` | Delete a tire |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/orders` | List all orders |
| GET | `/api/orders/:id` | Get order by ID |
| POST | `/api/orders` | Create an order |
| PATCH | `/api/orders/:id/status` | Update order status |

### Query Parameters for GET /api/tires
```
brand=Michelin
width=225
height=45
diameter=17
season=summer|winter|all-season
minPrice=50
maxPrice=300
sortBy=price|brand|createdAt|stock
sortDir=asc|desc
page=1
limit=12
```

---

## 🎯 Features

### Customer
- 📋 Browse tire catalog with filters (brand, size, season, price)
- 🔍 View detailed tire page
- 🛒 Add to cart, adjust quantities
- 📦 Place orders with contact form

### Admin (at `/admin`)
- ➕ Add new tires
- ✏️ Edit existing tires
- 🗑️ Delete tires (double-click confirmation)
- 📦 Update stock inline
- 📋 View all orders with expandable details
- 🔄 Update order status

---

## 🗄️ Database Schema

```
users         → id, name, email, phone, role, createdAt, updatedAt
tires         → id, brand, model, width, height, diameter, season, price, stock, image_url, description, createdAt, updatedAt
orders        → id, user_id, customer_name, customer_email, customer_phone, status, total_amount, notes, createdAt, updatedAt
order_items   → id, order_id, tire_id, quantity, unit_price, subtotal, createdAt, updatedAt
```

### Relationships
- `User` has many `Orders`
- `Order` has many `OrderItems`
- `Tire` has many `OrderItems`

---

## 🧪 Testing the API manually

```bash
# Get all tires
curl http://localhost:5000/api/tires

# Filter tires
curl "http://localhost:5000/api/tires?season=winter&maxPrice=150"

# Get filter options
curl http://localhost:5000/api/tires/filters

# Get single tire
curl http://localhost:5000/api/tires/1

# Create a tire
curl -X POST http://localhost:5000/api/tires \
  -H "Content-Type: application/json" \
  -d '{"brand":"TestBrand","model":"TestModel","width":205,"height":55,"diameter":16,"season":"summer","price":99.99,"stock":10}'

# Create an order
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"customerName":"Jane Doe","customerEmail":"jane@example.com","items":[{"tireId":1,"quantity":2}]}'
```

---

## 🔧 Troubleshooting

**Database connection error**: Make sure PostgreSQL is running and the credentials in `.env` are correct.

**Port already in use**: Change `PORT` in `server/.env` and update `vite.config.js` proxy target accordingly.

**"relation does not exist" error**: Run `npm run seed` to create and populate tables.

**Seed drops existing data**: The seed uses `force: true` which drops and recreates tables. Only run once or if you want to reset the database.
