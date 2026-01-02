# Know My Perfume - Backend & Database Setup

## 🎀 Project Overview

Know My Perfume is a luxury fragrance discovery platform that uses AI to recommend real perfumes based on your personal preferences. The backend now features **5,000+ real perfumes** from Fragrantica, with intelligent matching algorithms and image fetching from Unsplash.

---

## 📚 Database Source

**Real Perfume Database:** [dcopia/Predicting-Commercial-Success-of-Fragrances](https://github.com/dcopia/Predicting-Commercial-Success-of-Fragrances)

- **5,000+ real fragrances** scraped from Fragrantica.com
- Includes: Brand, name, scent notes (top/middle/base), accords, ratings, release year
- Pre-processed and cleaned for immediate use

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Build the Perfume Database
```bash
node build-perfume-db.js
```
This parses the fragrance CSV dataset and creates `server/perfume-db.json`.

### 3. Start the Backend Server
```bash
node server/index.js
```
Backend runs on: **http://localhost:5174**

### 4. Start the Frontend Dev Server (in another terminal)
```bash
npm run dev
```
Frontend runs on: **http://localhost:3000**

---

## 🔗 API Endpoints

### POST `/api/recommendations`
Returns 3 real perfume recommendations based on user preferences.

**Request:**
```json
{
  "gender": "women",
  "timeOfDay": "daytime",
  "occasion": "casual",
  "scentNotes": ["floral", "citrus"],
  "intensity": "light",
  "season": "spring"
}
```

**Response:**
```json
[
  {
    "name": "il profvmo osmo scents citron sauvage",
    "brand": "il profvmo",
    "notes": ["citruses", "floral notes"],
    "description": "A women fragrance with citrus, white floral, sweet, fresh spicy, musky accords...",
    "whyMatches": "This matches your preferences with its citrus and white floral characteristics...",
    "imageSearchTerm": "il profvmo osmo scents citron sauvage perfume bottle",
    "imageUrl": "https://source.unsplash.com/featured/800x800/?...",
    "rating": 3.45,
    "year": 2020
  },
  ...
]
```

### POST `/api/fetch-image`
Download a perfume image from a URL and serve it locally.

**Request:**
```json
{
  "url": "https://example.com/perfume.jpg"
}
```

**Response:**
```json
{
  "imageUrl": "http://localhost:5174/uploads/perfume_abc123.jpg"
}
```

### GET `/`
Health check endpoint.

**Response:**
```json
{
  "ok": true,
  "message": "Know My Perfume API",
  "perfumes": 5000
}
```

---

## 🎯 How Matching Works

The backend uses a **scoring algorithm** that matches user preferences to real perfumes:

1. **Gender Match** (+30 points) - Prefers fragrance gender
2. **Scent Note Match** (+15-20 points per note) - Matches preferred notes with perfume accords
3. **Rating Boost** (up to +20 points) - Higher-rated perfumes score better

Top 3 matches are returned with:
- Real fragrance details (name, brand, notes, rating, year)
- Auto-generated descriptions based on actual data
- Unsplash image URLs for visual appeal

---

## 📸 Image Handling

Images are fetched from **Unsplash Source API**:
```
https://source.unsplash.com/featured/800x800/?{search_term}
```

The backend:
1. Constructs search term from perfume brand + name
2. Fetches image from Unsplash
3. Optionally caches locally in `server/uploads/`
4. Returns image URL to frontend

**Note:** Image downloads are best-effort. If Unsplash fails, the direct URL is returned.

---

## 📁 Project Structure

```
know-my-perfume/
├── server/
│   ├── index.js              # Express backend server
│   ├── perfume-db.json       # 5000+ real perfumes (generated)
│   └── uploads/              # Cached images
├── services/
│   └── geminiService.ts      # Frontend API integration
├── components/               # React components
├── build-perfume-db.js       # CSV → JSON converter
├── test-api.js              # API test script
├── vite.config.ts           # Vite proxy config
├── package.json             # Dependencies
└── .env                      # Environment variables
```

---

## ⚙️ Environment Variables

Create a `.env` file in the project root:

```env
# Optional: Gemini API key for AI-powered recommendations
GEMINI_API_KEY=your_key_here

# Server port (default: 5174)
PORT=5174
```

If `GEMINI_API_KEY` is not set, the backend uses the built-in perfume database with intelligent matching.

---

## 🧪 Testing

### Test via Node.js
```bash
node test-api.js
```

### Test manually
```bash
curl -X POST http://localhost:5174/api/recommendations \
  -H "Content-Type: application/json" \
  -d '{
    "gender": "women",
    "timeOfDay": "daytime",
    "occasion": "casual",
    "scentNotes": ["floral"],
    "intensity": "light",
    "season": "spring"
  }'
```

---

## 🎨 Frontend Integration

The frontend (`services/geminiService.ts`) calls `/api/recommendations` via Vite proxy:

```typescript
const resp = await fetch('/api/recommendations', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(preferences)
});
```

Vite automatically forwards this to `http://localhost:5174/api/recommendations`.

---

## 📊 Database Statistics

- **Total Perfumes:** 5,000+
- **Brands:** 500+
- **Rating Range:** 0.5 - 5.0
- **Years:** 1950s - 2024
- **Main Accords:** 50+ (floral, woody, fruity, fresh, spicy, etc.)

---

## 🔮 Future Enhancements

- [ ] Unsplash API integration for official image licensing
- [ ] User rating/voting on recommendations
- [ ] Saved preference profiles
- [ ] Fragrance notes search/filter
- [ ] Price range filtering
- [ ] Related fragrance suggestions

---

## 📝 Notes

- The perfume database is cached locally as JSON for instant lookups
- Images are fetched from Unsplash on-demand and optionally cached
- The matching algorithm prioritizes gender and scent note compatibility
- Higher-rated perfumes get a slight boost in recommendations

---

## ✅ Status

- ✅ Backend server running
- ✅ Real perfume database (5,000+)
- ✅ Intelligent matching algorithm
- ✅ Image fetching from Unsplash
- ✅ Frontend integration via Vite proxy
- ⏳ Optional Gemini API integration

**To run the complete system:**
```bash
# Terminal 1
node server/index.js

# Terminal 2
npm run dev

# Visit http://localhost:3000
```
