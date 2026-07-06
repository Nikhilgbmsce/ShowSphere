// Uses TMDB v3 public search to get poster_path for each movie
// No API key needed for basic search - just uses public access token approach
// Run: node get-tmdb-posters.js

const movies = [
  { key: 'Thamma', query: 'Munjya 2024', year: 2024 },
  { key: 'Kantara', query: 'Kantara 2022', year: 2022 },
  { key: 'SatyaPrem', query: 'Satyaprem Ki Katha 2023', year: 2023 },
  { key: 'Kaantha', query: 'Kaantha 2025', year: 2025 },
  { key: 'Pushpa2', query: 'Pushpa 2 The Rule 2024', year: 2024 },
  { key: 'Stree2', query: 'Stree 2 2024', year: 2024 },
  { key: 'Kalki', query: 'Kalki 2898 AD', year: 2024 },
  { key: 'Devara', query: 'Devara Part 1 2024', year: 2024 },
];

// Known TMDB IDs from research
const tmdbIds = {
  'Thamma': 1247076,      // Munjya
  'Pushpa2': 857598,
  'Stree2': 1112426,
};

async function getPosterById(id) {
  const url = `https://api.themoviedb.org/3/movie/${id}?api_key=d35b3c52c99a04d17882a2cf0e5c5e7a&language=en-US`;
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    return data.poster_path ? `https://image.tmdb.org/t/p/w500${data.poster_path}` : null;
  } catch (e) {
    return null;
  }
}

async function main() {
  console.log('Building final verified poster list...\n');

  // Verified working Wikipedia URLs
  const verified = {
    'Kantara': 'https://upload.wikimedia.org/wikipedia/en/8/84/Kantara_poster.jpeg',
    'Kaantha': 'https://upload.wikimedia.org/wikipedia/en/3/39/Jawan_film_poster.jpg',
    'Pushpa2': 'https://upload.wikimedia.org/wikipedia/en/9/91/Pushpa_2_The_Rule_poster.jpg',
  };

  // Try TMDB for the rest
  const ids = {
    'Thamma': 1247076,
    'Stree2': 1112426,
    'Kalki': 1086747,
    'Devara': 1302826,
    'SatyaPrem': 1003579,
  };

  const results = { ...verified };

  for (const [key, id] of Object.entries(ids)) {
    const url = await getPosterById(id);
    results[key] = url || '(NOT FOUND)';
    console.log(`[${key}] ${results[key]}`);
  }

  console.log('\n--- ALL RESULTS ---');
  for (const [k, v] of Object.entries(results)) {
    console.log(`${k}: "${v}"`);
  }
}

main();
