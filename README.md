# VAVH.Studio — Full Stack Web Application

## 🏗️ Project Structure

```
vavh-studio/
├── backend/
│   ├── config/
│   │   ├── db.js              # MySQL connection pool
│   │   └── schema.sql         # Full database schema + seed data
│   ├── middleware/
│   │   └── auth.js            # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.js            # Register, Login, Profile
│   │   ├── products.js        # CRUD products + categories
│   │   └── api.js             # Orders, Wishlist, Services, Admin, Testimonials
│   ├── server.js              # Express app entry point
│   ├── .env.example           # Environment variables template
│   └── package.json
├── frontend/
│   ├── css/
│   │   └── main.css           # Full design system (white + green)
│   ├── js/
│   │   ├── app.js             # Core logic: cart, auth, wishlist, toast, API
│   │   └── components.js      # Shared navbar, cart sidebar, auth modal, footer
│   ├── index.html             # Home page
│   ├── products.html          # Products listing with filters
│   ├── services.html          # Architecture & Design services
│   ├── wishlist.html          # User wishlist
│   └── admin.html             # Admin dashboard (hidden)
└── README.md
```

---

## 🚀 Quick Setup

### Step 1 — MySQL Database

Open MySQL Workbench or terminal and run:

```sql
-- Copy and run the full content of:
backend/config/schema.sql
```

This creates the database, all tables, and seeds sample data.

---

### Step 2 — Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy and configure environment
cp .env.example .env
# Edit .env and set your MySQL password

# Start the server
npm start
# OR for development with auto-reload:
npm run dev
```

The API will run at: **http://localhost:3001/api**

---

### Step 3 — View the Website

Open your browser and go to:
**http://localhost:3001**

The server automatically serves the frontend files.

---

## 🔐 Default Admin Access

- **URL:** http://localhost:3001/admin.html
- **Email:** admin@vavh.studio
- **Password:** admin123

> Change this immediately in production!

---

## 📦 Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | HTML5, CSS3, Vanilla JavaScript     |
| Backend   | Node.js + Express.js                |
| Database  | MySQL (mysql2 driver)               |
| Auth      | JWT (jsonwebtoken) + bcryptjs       |
| Fonts     | Cormorant Garamond, DM Sans         |
| Animations| Pure CSS animations + IntersectionObserver |

---

## 🌟 Features

### Public
- ✅ Home page with hero, featured products, services preview, testimonials
- ✅ Products page with category filters, search, sort, pagination
- ✅ Services page with architecture & interior design offerings
- ✅ Smooth scroll reveal animations on all sections
- ✅ Floating hero card animations (parallax effect)
- ✅ Scrolling marquee banner

### Shopping
- ✅ Add to cart with quantity management
- ✅ Persistent cart (localStorage)
- ✅ Cart sidebar with live totals
- ✅ Free shipping above ৳3,000
- ✅ Cash on Delivery (COD) checkout
- ✅ Wishlist with heart toggle

### Auth
- ✅ User registration & login (JWT)
- ✅ Auth modal with smooth animations
- ✅ Profile in navbar after login

### Admin Panel (hidden)
- ✅ Dashboard with stats (orders, revenue, users, products)
- ✅ Product management (add/edit/delete)
- ✅ Order management with status updates
- ✅ User management
- ✅ Services overview

### UI/UX
- ✅ White + Light Green color palette
- ✅ Cormorant Garamond display font
- ✅ Toast notifications (success/error/info)
- ✅ Loading spinners
- ✅ Fully responsive (mobile + tablet + desktop)
- ✅ Micro-interactions on all interactive elements

---

## 🔧 Environment Variables (.env)

```env
PORT=3001
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=vavh_studio
JWT_SECRET=change_this_to_random_string
NODE_ENV=development
```

---

## 📱 Pages

| Page | URL | Description |
|------|-----|-------------|
| Home | `/` or `/index.html` | Hero, featured products, services, testimonials |
| Products | `/products.html` | Full product catalog with filters |
| Services | `/services.html` | Architecture & interior design |
| Wishlist | `/wishlist.html` | Saved products (login required) |
| Admin | `/admin.html` | Hidden admin dashboard |

---

## 🌐 API Endpoints

### Auth
- `POST /api/auth/register` — Create account
- `POST /api/auth/login` — Login
- `GET /api/auth/profile` — Get profile (auth required)

### Products
- `GET /api/products` — List products (filters: category, featured, search, sort, page)
- `GET /api/products/categories` — Get categories
- `GET /api/products/:slug` — Single product
- `POST /api/products` — Create (admin)
- `PUT /api/products/:id` — Update (admin)
- `DELETE /api/products/:id` — Delete (admin)

### Shop
- `POST /api/orders` — Place order (auth)
- `GET /api/orders` — My orders (auth)
- `GET /api/wishlist` — My wishlist (auth)
- `POST /api/wishlist/:productId` — Toggle wishlist (auth)

### Content
- `GET /api/services` — All services
- `GET /api/testimonials` — All testimonials

### Admin
- `GET /api/admin/stats` — Dashboard stats
- `GET /api/admin/orders` — All orders
- `PUT /api/admin/orders/:id/status` — Update order status
- `GET /api/admin/users` — All users

---

*Built with ♥ for VAVH.Studio, Dhaka, Bangladesh*
