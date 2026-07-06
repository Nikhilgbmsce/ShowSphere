const { createClient } = require('@supabase/supabase-js');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const correctImages = {
    "The Summit": "https://image.tmdb.org/t/p/original/8kSerJrhrQwltFghsDKToxM6rbe.jpg",
    "SatyaPrem Ki Katha": "https://m.media-amazon.com/images/M/MV5BMjA2MWE5NzQtODRhMy00MjYxLWE1YmMtYjI2YjMzYmEzM2Y4XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_.jpg",
    "Predator:Badlands": "https://image.tmdb.org/t/p/original/wZ7js5dyqDLroGHx9TKq480dY0b.jpg",
    "Love OTP": "https://media.newindianexpress.com/newindianexpress/2025-02-17/eiwa50h1/will-be-shot.jpg?w=1200&ar=40:21&auto=format%2Ccompress&ogImage=true&mode=crop&enlarge=true&overlay=false&overlay_position=bottom&overlay_width=100",
    "The Running Man": "https://image.tmdb.org/t/p/original/5e3lQx7d0BjgM98c0bK0T9c0i6B.jpg",
    "Kaantha": "https://m.media-amazon.com/images/M/MV5BNmYxM2Q2YTktNDE4OC00MTNhLWI2NDUtZjQxZjk1ZTQzNGFhXkEyXkFqcGc@._V1_.jpg",
    "Kantara Chapter-1": "https://m.media-amazon.com/images/M/MV5BYzJjMTYyMjQtZDI0My00ZjE2LTkyNGYtOTllM2E1NjBjZDM4XkEyXkFqcGdeQXVyMTE0MzQwMjgw._V1_.jpg",
    "Pushpa 2: The Rule": "https://image.tmdb.org/t/p/original/1QdUd5w6Q9k2Q9c8d5c7b3b3b.jpg",
    "Thamma": "https://in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/thamma-et00311673-19-12-2024-11-28-26.jpg",
    "Stree 2": "https://image.tmdb.org/t/p/original/d051L9XzNbfi3S6Jd0M5R5S3v0p.jpg",
    "Kalki 2898 AD": "https://image.tmdb.org/t/p/original/ut4c5e31c82823b1285.jpg",
    "Devara": "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/devara-part-1-et00310216-1704957697.jpg"
};

async function fixDuplicatesAndImages() {
    console.log('🧹 Deep Cleaning Duplicates and Fixing Images...\n');

    try {
        // 1. Get ALL movies
        const { data: movies, error } = await supabase.from('movies').select('*');
        if (error) throw error;

        // 2. Identify Duplicates
        const titleMap = {};
        const duplicatesToDelete = []; // Array of Movie IDs
        const moviesToUpdate = [];

        movies.forEach(movie => {
            if (!titleMap[movie.title]) {
                titleMap[movie.title] = [movie];
            } else {
                titleMap[movie.title].push(movie);
            }
        });

        // 3. Process Duplicates
        for (const title in titleMap) {
            const group = titleMap[title];
            if (group.length > 1) {
                console.log(`Found ${group.length} entries for "${title}"`);

                // Sort to keep the latest one (most recently added usually has higher ID sequence or just pick last)
                // Assuming last in list is newest if select returns insertion order
                const toKeep = group[group.length - 1];
                const toDelete = group.slice(0, group.length - 1);

                toDelete.forEach(m => duplicatesToDelete.push(m.id));
                moviesToUpdate.push(toKeep);
            } else {
                moviesToUpdate.push(group[0]);
            }
        }

        // 4. Delete Duplicates with Cascade Logic
        if (duplicatesToDelete.length > 0) {
            console.log(`Preparing to delete ${duplicatesToDelete.length} duplicate records...`);

            // a. Find all shows for these movies
            const { data: shows, error: showsFetchError } = await supabase
                .from('shows')
                .select('id')
                .in('movie_id', duplicatesToDelete);

            if (showsFetchError) throw showsFetchError;

            const showIds = shows.map(s => s.id);

            if (showIds.length > 0) {
                console.log(`Found ${showIds.length} shows associated with duplicate movies.`);

                // b. Delete bookings for these shows
                const { error: bookingsError } = await supabase
                    .from('bookings')
                    .delete()
                    .in('show_id', showIds);

                if (bookingsError) {
                    // Check if bookings table exists or issues
                    console.log('Note: Error checking bookings (might be empty or differ constraints):', bookingsError.message);
                } else {
                    console.log('Deleted associated bookings.');
                }

                // c. Delete shows
                const { error: showsDelError } = await supabase
                    .from('shows')
                    .delete()
                    .in('id', showIds);

                if (showsDelError) throw showsDelError;
                console.log('Deleted associated shows.');
            }

            // d. Delete movies
            const { error: delError } = await supabase
                .from('movies')
                .delete()
                .in('id', duplicatesToDelete);

            if (delError) throw delError;
            console.log('✅ Duplicate movies deleted.');
        } else {
            console.log('✅ No duplicates found.');
        }

        // 5. Update Images
        console.log('Updating images to reliable sources...');
        for (const movie of moviesToUpdate) {
            if (correctImages[movie.title]) {
                const { error: updateError } = await supabase
                    .from('movies')
                    .update({
                        poster_url: correctImages[movie.title],
                        backdrop_url: correctImages[movie.title]
                    })
                    .eq('id', movie.id);

                if (updateError) console.error(`Failed to update ${movie.title}:`, updateError.message);
                else console.log(`Updated images for ${movie.title}`);
            }
        }

    } catch (err) {
        console.error('❌ Error:', err.message);
        console.error(err);
    }
}

fixDuplicatesAndImages();
