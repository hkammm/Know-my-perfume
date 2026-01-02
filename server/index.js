import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5174;

app.use(cors());
app.use(express.json({ limit: '2mb' }));
// Serve uploaded images statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Load perfume database
let perfumeDatabase = [];
try {
  const dbPath = path.join(__dirname, 'perfume-db.json');
  const data = fs.readFileSync(dbPath, 'utf-8');
  perfumeDatabase = JSON.parse(data);
  console.log(`✅ Loaded ${perfumeDatabase.length} perfumes from database`);
} catch (err) {
  console.error('Failed to load perfume database:', err.message);
}

// Image cache to avoid re-downloading the same perfume images
const imageCache = {};

// Generate Unsplash image URL based on perfume characteristics
const generatePerfumeImageUrl = (brand, perfumeName, accords) => {
  const cacheKey = `${brand.toLowerCase()}-${perfumeName.toLowerCase()}`;
  
  if (imageCache[cacheKey]) {
    return imageCache[cacheKey];
  }

  // Map accords to Unsplash search keywords for better image results
  const accordKeywords = {
    'floral': 'rose',
    'fruity': 'berry',
    'citrus': 'lemon',
    'woody': 'cedar',
    'vanilla': 'vanilla',
    'musk': 'amber',
    'fresh': 'mint',
    'oriental': 'spice',
    'aquatic': 'ocean',
    'green': 'grass'
  };

  // Get keywords from accords
  let keyword = 'perfume';
  if (accords && accords.length > 0) {
    for (const accord of accords) {
      const lowerAccord = accord.toLowerCase();
      if (accordKeywords[lowerAccord]) {
        keyword = accordKeywords[lowerAccord];
        break;
      }
    }
  }

  // Use Unsplash source URLs with multiple options
  const perfumeImages = {
    'rose': 'https://images.unsplash.com/photo-1615634260174-f57ba24b42b8?w=800&h=800&fit=crop&q=80&fm=png',
    'berry': 'https://images.unsplash.com/photo-1596209899009-ed53e718a03c?w=800&h=800&fit=crop&q=80&fm=png',
    'lemon': 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64b73?w=800&h=800&fit=crop&q=80&fm=png',
    'cedar': 'https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=800&h=800&fit=crop&q=80&fm=png',
    'vanilla': 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&h=800&fit=crop&q=80&fm=png',
    'amber': 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=800&fit=crop&q=80&fm=png',
    'mint': 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=800&fit=crop&q=80&fm=png',
    'spice': 'https://images.unsplash.com/photo-1595522022207-4b100fc2235b?w=800&h=800&fit=crop&q=80&fm=png',
    'ocean': 'https://images.unsplash.com/photo-1524634126288-917ba1a37933?w=800&h=800&fit=crop&q=80&fm=png',
    'grass': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop&q=80&fm=png',
    'perfume': 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=800&fit=crop&q=80&fm=png'
  };

  const imageUrl = perfumeImages[keyword] || perfumeImages['perfume'];
  imageCache[cacheKey] = imageUrl;
  return imageUrl;
};

// Calculate match score between user preferences and perfume
const calculateMatchScore = (perfume, prefs) => {
  let score = 0;
  
  // Gender preference match
  if (perfume.gender === prefs.gender || perfume.gender === 'unisex') score += 30;
  else if (perfume.gender === 'men' && prefs.gender === 'male') score += 30;
  else if (perfume.gender === 'women' && prefs.gender === 'female') score += 30;
  
  // Accord/note matches
  const userNotes = prefs.scentNotes.map(n => n.toLowerCase());
  const perfumeAccords = perfume.accords.map(a => a.toLowerCase());
  const perfumeNotes = [
    ...perfume.notes.top.toLowerCase().split(','),
    ...perfume.notes.middle.toLowerCase().split(','),
    ...perfume.notes.base.toLowerCase().split(',')
  ].map(n => n.trim());
  
  userNotes.forEach(note => {
    // Check if user note matches any perfume accord
    if (perfumeAccords.some(a => a.includes(note) || note.includes(a))) score += 20;
    // Check if user note matches any perfume note
    if (perfumeNotes.some(n => n.includes(note) || note.includes(n))) score += 15;
  });
  
  // Rating boost
  score += Math.min(perfume.rating * 5, 20);
  
  return score;
};

// Find best matching perfumes
const findMatchingPerfumes = (prefs, count = 3) => {
  if (perfumeDatabase.length === 0) return [];
  
  const scored = perfumeDatabase
    .map(p => ({ perfume: p, score: calculateMatchScore(p, prefs) }))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, count);
  
  return scored.map(item => ({
    name: item.perfume.name.replace(/-/g, ' '),
    brand: item.perfume.brand.replace(/-/g, ' '),
    accords: (item.perfume.accords || []).map(a => a.trim()),
    notes: [
      ...item.perfume.notes.top.split(',').slice(0, 2),
      ...item.perfume.notes.middle.split(',').slice(0, 1)
    ]
      .map(n => n.trim())
      .filter(Boolean)
      .slice(0, 4),
    description: `A ${item.perfume.gender} fragrance with ${item.perfume.accords.join(', ')} accords. Released in ${item.perfume.year || 'recent'} years.`,
    whyMatches: `This matches your preferences with its ${item.perfume.accords.slice(0, 2).join(' and ')} characteristics. Rated ${(item.perfume.rating * 10).toFixed(1)}/100 by ${item.perfume.ratingCount || 'many'} fragrance enthusiasts.`,
    imageSearchTerm: `${item.perfume.brand} ${item.perfume.name} perfume bottle`,
    url: item.perfume.url || '',
    rating: item.perfume.rating,
    year: item.perfume.year
  }));
};



// Recommendations endpoint - fetch real perfume images
app.post('/api/recommendations', (req, res) => {
  const prefs = req.body || {};
  try {
    // Get matching perfumes from database
    const results = findMatchingPerfumes(prefs, 3);

    if (results.length === 0) {
      return res.status(400).json({ error: 'No matching perfumes found. Please adjust your preferences.' });
    }

    // Add real Unsplash image URLs for each perfume (use accords for better match)
    const mapped = results.map((r) => {
      const imageUrl = generatePerfumeImageUrl(r.brand, r.name, r.accords);
      return { ...r, imageUrl };
    });

    res.json(mapped);
  } catch (err) {
    console.error('Recommendations error:', err);
    res.status(500).json({ error: err.message || 'Failed to generate recommendations' });
  }
});

// Fetch image endpoint
app.post('/api/fetch-image', (req, res) => {
  const { url } = req.body || {};
  if (!url) return res.status(400).json({ error: 'url required' });
  res.json({ imageUrl: url });
});

// Health check
app.get('/', (req, res) => {
  res.json({ ok: true, message: 'Know My Perfume API', perfumes: perfumeDatabase.length });
});

// Return three curated real perfumes with images
app.get('/api/three-real', (req, res) => {
  const three = [
    {
      name: 'No.5',
      brand: 'Chanel',
      notes: ['Aldehydes', 'Rose', 'Jasmine'],
      description: 'A classic aldehydic floral, iconic and timeless.',
      whyMatches: 'A timeless classic for lovers of elegant florals.',
      imageUrl: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&h=800&fit=crop&q=80&fm=png',
      url: 'https://www.fragrantica.com/search/?q=Chanel%20No.5',
      rating: 9.5,
      year: 1921
    },
    {
      name: 'Sauvage',
      brand: 'Dior',
      notes: ['Bergamot', 'Ambroxan', 'Pepper'],
      description: 'A modern aromatic fougère with fresh and spicy highlights.',
      whyMatches: 'Vibrant and bold — great for daytime and evenings.',
      imageUrl: 'https://images.unsplash.com/photo-1575936123452-b67c3203c357?w=800&h=800&fit=crop&q=80&fm=png',
      url: 'https://www.fragrantica.com/search/?q=Dior%20Sauvage',
      rating: 9.0,
      year: 2015
    },
    {
      name: 'Aventus',
      brand: 'Creed',
      notes: ['Pineapple', 'Birch', 'Musk'],
      description: 'A fruity-woody powerhouse known for its projection and longevity.',
      whyMatches: 'A statement fragrance with a cult following.',
      imageUrl: 'https://images.unsplash.com/photo-1566832515639-9a7b8b1c0d28?w=800&h=800&fit=crop&q=80&fm=png',
      url: 'https://www.fragrantica.com/search/?q=Creed%20Aventus',
      rating: 9.6,
      year: 2010
    }
  ];

  res.json(three);
});

app.listen(PORT, () => {
  console.log(`\n🎀 Know My Perfume Backend Server`);
  console.log(`📍 Listening on http://localhost:${PORT}`);
  console.log(`📚 Database: ${perfumeDatabase.length} perfumes loaded\n`);
});
