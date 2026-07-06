const { createClient } = require('@supabase/supabase-js');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkShows() {
    console.log('🔍 Checking Movies and Shows...\n');

    try {
        // 1. Get all movies
        const { data: movies, error: moviesError } = await supabase
            .from('movies')
            .select('id, title');

        if (moviesError) throw moviesError;

        console.log(`🎬 Total Movies: ${movies.length}`);

        for (const movie of movies) {
            console.log(`\nMovie: ${movie.title} (${movie.id})`);

            // 2. Get shows for this movie
            const { data: shows, error: showsError } = await supabase
                .from('shows')
                .select(`
            id,
            start_time,
            theaters (name, city)
        `)
                .eq('movie_id', movie.id)
                .order('start_time', { ascending: true });

            if (showsError) throw showsError;

            if (shows.length === 0) {
                console.log('   ❌ No shows found for this movie.');
            } else {
                console.log(`   ✅ Found ${shows.length} shows:`);
                shows.forEach(show => {
                    const date = new Date(show.start_time);
                    const now = new Date();
                    const isFuture = date > now;
                    console.log(`      - ${show.theaters.name} (${show.theaters.city}): ${date.toLocaleString()} [${isFuture ? 'FUTURE' : 'PAST'}]`);
                });
            }
        }

    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

checkShows();
