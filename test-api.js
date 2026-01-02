const prefs = {
  gender: "women",
  timeOfDay: "daytime",
  occasion: "casual",
  scentNotes: ["floral", "citrus"],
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
    console.log('✅ Recommendations received:\n');
    data.forEach((p, i) => {
      console.log(`${i + 1}. ${p.brand} - ${p.name}`);
      console.log(`   Rating: ${p.rating} | Year: ${p.year}`);
      console.log(`   Notes: ${p.notes.join(', ')}`);
      console.log(`   Image: ${p.imageUrl}\n`);
    });
  })
  .catch(e => console.error('Error:', e.message));
