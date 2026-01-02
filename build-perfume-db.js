import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Parse the CSV file
function parseCSV(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  const headers = lines[0].split(';');
  
  const perfumes = [];
  
  for (let i = 1; i < lines.length && perfumes.length < 5000; i++) {
    const values = lines[i].split(';');
    if (values.length < 5 || !values[2]) continue; // Skip incomplete rows
    
    const perfume = {
      url: values[0] || '',
      name: values[1] || '',
      brand: values[2] || '',
      country: values[3] || '',
      gender: values[4] || '',
      rating: parseFloat(values[5]?.replace(',', '.')) || 0,
      ratingCount: parseInt(values[6]) || 0,
      year: parseInt(values[7]) || 0,
      notes: {
        top: values[8] || '',
        middle: values[9] || '',
        base: values[10] || ''
      },
      perfumers: [values[11] || '', values[12] || ''].filter(Boolean),
      accords: [values[13] || '', values[14] || '', values[15] || '', values[16] || '', values[17] || ''].filter(Boolean)
    };
    
    // Only include perfumes with ratings and names
    if (perfume.name && perfume.rating > 0) {
      perfumes.push(perfume);
    }
  }
  
  return perfumes;
}

const csvPath = path.join(__dirname, 'temp_fragrance_data/dataset/fra_cleaned.csv');
console.log('Parsing CSV file:', csvPath);

const perfumes = parseCSV(csvPath);

// Save to JSON
const dbPath = path.join(__dirname, 'server/perfume-db.json');
fs.writeFileSync(dbPath, JSON.stringify(perfumes, null, 2));

console.log(`✅ Database created with ${perfumes.length} perfumes at ${dbPath}`);
console.log(`Sample entries:`);
perfumes.slice(0, 3).forEach(p => {
  console.log(`  - ${p.brand} ${p.name} (${p.gender}) - Rating: ${p.rating}`);
});
