const movies = [
  { key: 'Thamma', title: 'Munjya_(film)' },
  { key: 'Kantara', title: 'Kantara_(film)' },
  { key: 'Satyaprem', title: 'Satyaprem_Ki_Katha' },
  { key: 'Kaantha', title: 'Jawan_(film)' },
  { key: 'Pushpa2', title: 'Pushpa_2:_The_Rule' },
  { key: 'Stree2', title: 'Stree_2' },
  { key: 'Kalki', title: 'Kalki_2898_AD' },
  { key: 'Devara', title: 'Devara:_Part_1' }
];

async function getWikipediaImages() {
  console.log('Fetching Wikipedia Images...\n');
  for (const movie of movies) {
    try {
      const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(movie.title)}&prop=pageimages&format=json&pithumbsize=500`;
      const res = await fetch(url);
      const data = await res.json();
      const pages = data.query.pages;
      const pageId = Object.keys(pages)[0];
      const thumbnail = pages[pageId]?.thumbnail?.source;
      console.log(`- ${movie.key}: "${thumbnail || 'NOT FOUND'}"`);
    } catch (err) {
      console.error(`- ${movie.key}: ERROR - ${err.message}`);
    }
  }
}

getWikipediaImages();
