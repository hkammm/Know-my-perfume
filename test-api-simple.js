import fetch from 'node-fetch';

const prefs = {
  gender: "women",
  timeOfDay: "daytime",
  occasion: "casual",
  scentNotes: ["floral"],
  intensity: "light",
  season: "spring"
};

console.log('Testing API endpoint...\n');

fetch('http://localhost:5174/api/recommendations', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(prefs)
})
  .then(r => {
    console.log(`Response status: ${r.status}`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  })
  .then(data => {
    console.log('✅ Success! Received recommendations:\n');
    data.forEach((p, i) => {
      console.log(`${i + 1}. ${p.brand.toUpperCase()} - ${p.name}`);
      console.log(`   Rating: ${p.rating} | Year: ${p.year}`);
      console.log(`   Image: ${p.imageUrl.substring(0, 60)}...`);
      console.log(`   Image type: ${p.imageUrl.includes('.png') ? 'PNG' : 'JPG/Other'}\n`);
    });
  })
  .catch(e => {
    console.error('❌ Error:', e.message);
    console.error('Stack:', e.stack);
  });
