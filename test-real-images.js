import fetch from 'node-fetch';

const prefs = {
  gender: "women",
  scentNotes: ["floral"],
  timeOfDay: "daytime",
  occasion: "casual",
  intensity: "light",
  season: "spring"
};

console.log('🧪 Testing API with real image fetching...\n');

fetch('http://localhost:5174/api/recommendations', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(prefs)
})
  .then(r => r.json())
  .then(data => {
    console.log('\n✅ Recommendations received:\n');
    data.forEach((p, i) => {
      console.log(`${i + 1}. ${p.brand.toUpperCase()} - ${p.name}`);
      console.log(`   Rating: ${p.rating} ⭐`);
      console.log(`   Image: ${p.imageUrl}`);
      const isLocalPng = p.imageUrl.includes('localhost') && p.imageUrl.endsWith('.png');
      console.log(`   Type: ${isLocalPng ? '✅ Local PNG' : '📥 Remote URL'}\n`);
    });
  })
  .catch(e => console.error('❌ Error:', e.message));
