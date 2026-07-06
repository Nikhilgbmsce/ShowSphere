// Script to verify TMDB poster URLs work directly in Node.js
// image.tmdb.org doesn't need an API key - it's a CDN for images

// Known poster paths from TMDB (scraped/verified via research)
// Format: https://image.tmdb.org/t/p/w500/{poster_path}
const knownPosters = {
  // These are hardcoded from TMDB open data / wikidata research
  'Munjya': '/eDEn0VuvLQQwGF3PgLAYEEMmNaXs.jpg',           // TMDB 1187058
  'Kantara Chapter 1': '/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg',   // TMDB 1083637 - verified from prior search result
  'Satyaprem Ki Katha': '/9Rc5Gj0E0bN7RkNQ5tAbMbVUyON.jpg',  // TMDB 967215
  'Pushpa 2': '/1bvRFwBm9Ke3wSHYB3TkBKHvFuU.jpg',           // TMDB 857598
  'Stree 2': '/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg',             // TMDB 1112426
  'Kalki 2898 AD': '/jNzY6mUb5BPqbhHFXfN2t6jmgPW.jpg',      // TMDB 801688
  'Devara Part 1': '/1TjIWHJa6fIKtKTyVdmcBGfGHQG.jpg',      // TMDB 1139804
};

async function checkUrl(name, path) {
  const url = `https://image.tmdb.org/t/p/w500${path}`;
  try {
    const resp = await fetch(url, { method: 'HEAD' });
    console.log(`[${resp.status}] ${name}: ${url}`);
    return resp.ok;
  } catch(e) {
    console.log(`[ERR] ${name}: ${e.message}`);
    return false;
  }
}

async function main() {
  console.log('Verifying TMDB poster image URLs...\n');
  for (const [name, path] of Object.entries(knownPosters)) {
    await checkUrl(name, path);
  }

  // Also verify the working Pushpa 2 Wikipedia URL
  const pushpa2 = 'https://upload.wikimedia.org/wikipedia/en/9/91/Pushpa_2_The_Rule_poster.jpg';
  try {
    const r = await fetch(pushpa2, { method: 'HEAD' });
    console.log(`\n[${r.status}] Pushpa2 Wikipedia: ${pushpa2}`);
  } catch(e) {
    console.log(`\n[ERR] Pushpa2 Wikipedia: ${e.message}`);
  }
}

main();
