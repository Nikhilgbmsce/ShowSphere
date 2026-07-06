// Script to find poster_paths for Indian movies from TMDB
// Uses TMDB v3 public API with a read access token
// The TMDB "read access token" is NOT the same as an API key - it's used as a Bearer token
// See: https://developer.themoviedb.org/docs/authentication-application-level

const movies = [
  { title: 'Munjya', id: 1187058 },
  { title: 'Kantara Chapter-1', id: 1083637 },
  { title: 'Satyaprem Ki Katha', id: 967215 },
  { title: 'Pushpa 2: The Rule', id: 857598 },
  { title: 'Stree 2', id: 1112426 },
  { title: 'Kalki 2898 AD', id: 801688 },
  { title: 'Devara', id: 1139804 },
  { title: 'Thamma', id: 1397017 },  // approximate
];

// Using the v4 read access token (public access, no user auth needed)
// This is the "API Read Access Token" from TMDB account settings
// For testing with no auth, we can use the ?language=en-US approach
async function getMoviePoster(movie) {
  // Try the public TMDB endpoint - some work without API key
  const urls = [
    `https://api.themoviedb.org/3/movie/${movie.id}?language=en-US`,
  ];
  
  for (const url of urls) {
    try {
      const resp = await fetch(url, {
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'Mozilla/5.0'
        }
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data.poster_path) {
          return {
            title: movie.title,
            id: movie.id,
            poster_path: data.poster_path,
            poster_url: `https://image.tmdb.org/t/p/w500${data.poster_path}`,
          };
        }
      } else {
        const txt = await resp.text().catch(() => '');
        console.log(`  [${resp.status}] ${url} -> ${txt.slice(0, 100)}`);
      }
    } catch(e) {
      console.log(`  [ERR] ${url}: ${e.message}`);
    }
  }
  return { title: movie.title, id: movie.id, poster_path: null, poster_url: null };
}

// Also try fetching the TMDB page HTML and extract poster path
async function getPosterFromHtml(movie) {
  const url = `https://www.themoviedb.org/movie/${movie.id}`;
  try {
    const resp = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
      }
    });
    if (resp.ok) {
      const html = await resp.text();
      // Look for og:image or poster path in meta tags
      const ogImage = html.match(/property="og:image"\s+content="([^"]+)"/);
      if (ogImage) {
        console.log(`  [OG IMAGE] ${movie.title}: ${ogImage[1]}`);
        return ogImage[1];
      }
      // Look for image.tmdb.org URLs in the page
      const tmdbImg = html.match(/https:\/\/image\.tmdb\.org\/t\/p\/[^"'\s]+/);
      if (tmdbImg) {
        console.log(`  [TMDB IMG] ${movie.title}: ${tmdbImg[0]}`);
        return tmdbImg[0];
      }
      // Look for poster path in script/data
      const posterPath = html.match(/"poster_path":"([^"]+)"/);
      if (posterPath) {
        const path = posterPath[1].replace(/\\\//g, '/');
        console.log(`  [POSTER PATH] ${movie.title}: ${path}`);
        return `https://image.tmdb.org/t/p/w500${path}`;
      }
    }
  } catch(e) {
    console.log(`  [ERR] HTML fetch for ${movie.title}: ${e.message}`);
  }
  return null;
}

async function main() {
  console.log('Fetching movie poster URLs from TMDB...\n');
  const results = [];
  
  for (const movie of movies) {
    console.log(`\n[${movie.title}] (ID: ${movie.id})`);
    
    // First try API
    const apiResult = await getMoviePoster(movie);
    if (apiResult.poster_url) {
      console.log(`  ✅ API: ${apiResult.poster_url}`);
      results.push(apiResult);
      continue;
    }
    
    // Fallback to HTML scraping
    const htmlUrl = await getPosterFromHtml(movie);
    if (htmlUrl) {
      results.push({ ...movie, poster_url: htmlUrl });
    } else {
      results.push({ ...movie, poster_url: null });
    }
  }
  
  console.log('\n\n=== FINAL RESULTS ===');
  for (const r of results) {
    console.log(`${r.title}: "${r.poster_url || 'NOT FOUND'}"`);
  }
}

main().catch(console.error);
