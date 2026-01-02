import fetch from 'node-fetch';

const prefs = {
  gender: "women",
  scentNotes: ["floral"],
  timeOfDay: "daytime",
  occasion: "casual",
  intensity: "light",
  season: "spring"
};

fetch('http://localhost:5174/api/recommendations', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(prefs)
})
  .then(r => r.json())
  .then(data => {
    console.log('✅ API Response:\n');
    data.forEach((p, i) => {
      console.log(`${i + 1}. ${p.brand} - ${p.name}`);
      console.log(`   Image URL: ${p.imageUrl}`);
      console.log('');
    });
  })
  .catch(e => console.error('❌ Error:', e.message));
