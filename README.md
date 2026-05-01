# 💰 SmartPriceCompare

A production-ready price comparison platform that fetches and compares product prices across Amazon, Flipkart, Croma, Snapdeal, and Reliance Digital.

---

## 🏗️ Architecture Overview

```
SmartPriceCompare/
├── backend/                    # Node.js + Express API
│   ├── controllers/            # Request handlers (MVC)
│   │   ├── productController.js
│   │   ├── searchController.js
│   │   └── trendingController.js
│   ├── services/               # Business logic
│   │   └── productService.js   # Core comparison engine
│   ├── models/                 # Mongoose schemas
│   │   └── index.js
│   ├── routes/                 # Express routers
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── utils/
│   │   ├── cache.js            # NodeCache wrapper
│   │   └── mockData.js         # Mock product data
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/                   # React SPA
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js              # Main component + all UI
        ├── index.js
        ├── utils/
        │   ├── api.js          # Axios API client
        │   └── helpers.js      # Formatters, hooks
        └── styles/
            └── App.css         # Dark luxury theme
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js >= 16
- MongoDB (optional — app runs without it using in-memory storage)

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your settings
npm run dev        # Development with nodemon
# or
npm start          # Production
```

The API will start on `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm start          # Starts on http://localhost:3000
```

---

## 📡 API Documentation

### Base URL: `http://localhost:5000/api`

---

### Products

#### `GET /products/search`
Search and compare products across platforms.

**Query Parameters:**
| Param | Type | Required | Description |
|-------|------|----------|-------------|
| q | string | ✅ | Product search query (min 2 chars) |
| sort | string | | `price` (default), `rating`, `discount`, `value` |
| platform | string | | `all` (default), `amazon`, `flipkart`, `snapdeal`, `croma`, `reliance` |
| minPrice | number | | Minimum price filter (₹) |
| maxPrice | number | | Maximum price filter (₹) |
| minRating | number | | Minimum rating filter (0–5) |

**Response:**
```json
{
  "query": "iphone",
  "total": 4,
  "products": [
    {
      "id": "amazon-abc123",
      "platform": "amazon",
      "name": "Apple iPhone 15 (128GB) - Black",
      "price": 79900,
      "originalPrice": 89900,
      "discount": 11,
      "rating": 4.6,
      "reviewCount": 12453,
      "image": "https://...",
      "url": "https://amazon.in/...",
      "brand": "Apple",
      "category": "Smartphones",
      "isCheapest": false,
      "isBestValue": true,
      "valueScore": 72,
      "inStock": true
    }
  ],
  "platforms": ["amazon", "flipkart", "croma", "reliance"],
  "priceRange": { "min": 77999, "max": 80000 },
  "fetchedAt": "2024-01-15T10:30:00Z",
  "fromCache": false
}
```

---

#### `GET /products/suggestions`
Get autocomplete suggestions.

**Query Parameters:**
| Param | Type | Required | Description |
|-------|------|----------|-------------|
| q | string | ✅ | Partial search query |

**Response:**
```json
{
  "suggestions": ["iPhone 15", "iPad", "iMac"]
}
```

---

### Search History

#### `POST /search/history`
Save a search to history.

**Body:**
```json
{
  "query": "iphone 15",
  "resultCount": 4,
  "sessionId": "abc123xyz"
}
```

#### `GET /search/history`
Get search history.

**Query Parameters:** `sessionId`, `limit` (default: 10)

#### `DELETE /search/history`
Clear search history. **Query Parameters:** `sessionId`

---

### Trending

#### `GET /trending`
Get trending product searches.

**Response:**
```json
{
  "trending": [
    { "query": "iPhone 15", "searchCount": 4521, "category": "Smartphones" }
  ]
}
```

---

### Health

#### `GET /health`
```json
{ "status": "OK", "timestamp": "2024-01-15T10:30:00Z" }
```

---

## 🎨 Features

| Feature | Status |
|---------|--------|
| Multi-platform price comparison | ✅ |
| Fuzzy search (Fuse.js) | ✅ |
| Autocomplete suggestions | ✅ |
| Sort by price/rating/discount/value | ✅ |
| Filter by platform/price range/rating | ✅ |
| In-memory caching (5min TTL) | ✅ |
| Rate limiting (100 req/15min) | ✅ |
| Search history (localStorage + DB) | ✅ |
| Trending products | ✅ |
| Responsive dark UI | ✅ |
| Skeleton loading states | ✅ |
| Debounced search input | ✅ |
| "Best Value" scoring algorithm | ✅ |
| MongoDB support (optional) | ✅ |

---

## 🔧 Environment Variables

### Backend (`.env`)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smartpricecompare
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
CACHE_TTL=300
```

### Frontend (`.env`)
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🛠️ Adding Real APIs

To replace mock data with real API calls, edit `backend/services/productService.js`:

```js
// Replace fetchFromPlatform() with real HTTP calls:
const fetchFromAmazon = async (query) => {
  const res = await axios.get('https://api.amazon.com/paapi5/searchitems', {
    headers: { 'X-API-Key': process.env.AMAZON_API_KEY },
    params: { Keywords: query, ... }
  });
  return normalizeAmazonResponse(res.data);
};
```

---

## 📦 Tech Stack

- **Frontend:** React 18, CSS3 (custom dark theme), Syne + DM Sans fonts
- **Backend:** Node.js, Express, Fuse.js (fuzzy search), NodeCache
- **Database:** MongoDB (Mongoose) with in-memory fallback
- **Security:** CORS, express-rate-limit
