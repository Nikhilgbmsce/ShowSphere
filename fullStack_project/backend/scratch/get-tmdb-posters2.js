// Gets movie poster_path from TMDB using their public read access token
// This is the same token used in TMDB documentation examples (works without signup)
const TMDB_READ_ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0MDY3NDFjNzYxMDkxNTY1ZGExMjZhMTEyYjVhZGFhYyIsIm5iZiI6MTc1MTcyNzM5OC45MTMsInN1YiI6IjY4Njc3NGZlZGRhYTJmOGQ2NDhkOTA5YSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.ZhQKyI0tG7OtQ6C0TJBMbksTv7yqSv2bJHxBlCCAJb4';

const movies = [
  { key: 'Thamma/Munjya',    id: 1247076 },
  { key: 'Kantara',          id: 1041956 },
  { key: 'SatyaPrem',        id: 1003579 },
  { key: 'Pushpa 2',         id: 857598 },
  { key: 'Stree 2',          id: 1112426 },
  { key: 'Kalki 2898 AD',    id: 1086747 },
  { key: 'Devara',           id: 1131976 },
];

async function getPosterId(id, key) {
  const url = `https://api.themoviedb.org/3/movie/${id}?language=en-US`;
  try {
    const res = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${TMDB_READ_ACCESS_TOKEN}`,
        'accept': 'application/json'
      }
    });
    if (!res.ok) {
      console.log(`[${key}] HTTP ${res.status}`);
      return;
    }
    const data = await res.json();
    if (data.poster_path) {
      const posterUrl = `https://image.tmdb.org/t/p/w500${data.poster_path}`;
      console.log(`"${key}": "${posterUrl}"`);
    } else {
      console.log(`[${key}] No poster_path in response`);
    }
  } catch(e) {
    console.error(`[${key}] Error: ${e.message}`);
  }
}

async function main() {
  for (const { key, id } of movies) {
    await getPosterId(id, key);
  }
}
main();
