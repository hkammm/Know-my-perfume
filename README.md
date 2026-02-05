
# Know My Perfume

Discover your next signature scent with real data and AI-powered recommendations.

---

## Overview

Know My Perfume is a luxury fragrance discovery platform. It uses a database of 5,000+ real perfumes and an intelligent matching algorithm to recommend fragrances based on your preferences (gender, scent notes, season, etc.).

---

## Quick Start

**Prerequisites:** Node.js (v18+ recommended)

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Build the perfume database:**
   ```bash
   node build-perfume-db.js
   ```
   This parses the CSV dataset and creates `server/perfume-db.json`.
3. **Start the backend server:**
   ```bash
   npm run server:dev
   ```
   Backend runs on: http://localhost:5174
4. **Start the frontend dev server (in another terminal):**
   ```bash
   npm run dev
   ```
   Frontend runs on: http://localhost:3000 (or next available port)

---

## API Usage

### POST `/api/recommendations`
Returns 3 real perfume recommendations based on user preferences.

**Example request:**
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

---

## Project Structure

```
server/
  index.js           # Express backend (real perfume matching)
  perfume-db.json    # 5,000+ real fragrances (generated)
  uploads/           # Cached images
build-perfume-db.js  # CSV → JSON converter script
components/          # React UI components
services/            # Frontend API logic
vite.config.ts       # Vite config with API proxy
```

---

## Environment Variables

- Set your Gemini API key in `.env.local` as `GEMINI_API_KEY` for AI features.

---

## Credits

- Perfume data: [dcopia/Predicting-Commercial-Success-of-Fragrances](https://github.com/dcopia/Predicting-Commercial-Success-of-Fragrances)

---

**Not affiliated with Google AI Studio. This project is fully open-source and self-hosted.**
