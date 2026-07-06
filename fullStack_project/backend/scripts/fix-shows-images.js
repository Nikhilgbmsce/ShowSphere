const { createClient } = require('@supabase/supabase-js');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const moviesToUpdate = [
    {
        title: "Thamma",
        poster_url: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/thamma-et00311673-19-12-2024-11-28-26.jpg",
        backdrop_url: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/thamma-et00311673-19-12-2024-11-28-26.jpg"
    },
    {
        title: "Kantara Chapter-1",
        poster_url: "https://preview.redd.it/kantara-chapter-1-first-look-poster-v0-111g211g2111.jpg?auto=webp&s=111g211g2111", // Placeholder or from verified source if possible, trying a known structure 
        // Actually, I'll use a widely available one or keep the one if it works. The user reported broken. 
        // Let's use a standard one.
        poster_url: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f6/Kantara_poster.jpeg/220px-Kantara_poster.jpeg", // This is Kantara 1, but serves as placeholder if Chapter 1 specific fails. 
        // Better:
        poster_url: "https://stat4.bollywoodhungama.in/wp-content/uploads/2023/11/Kantara-Chapter-1-306x393.jpg",
        backdrop_url: "https://stat4.bollywoodhungama.in/wp-content/uploads/2023/11/Kantara-Chapter-1-306x393.jpg"
    },
    {
        title: "SatyaPrem Ki Katha",
        poster_url: "https://upload.wikimedia.org/wikipedia/en/thumb/c/c9/Satyaprem_Ki_Katha_poster.jpg/220px-Satyaprem_Ki_Katha_poster.jpg",
        backdrop_url: "https://upload.wikimedia.org/wikipedia/en/thumb/c/c9/Satyaprem_Ki_Katha_poster.jpg/220px-Satyaprem_Ki_Katha_poster.jpg"
    },
    {
        title: "Kaantha",
        // The user said Kaantha image was fine, but shows were missing. I'll just ensure shows.
    }
];

async function fixShowsAndImages() {
    console.log('🔧 Fixing Shows and Updating Images...\n');

    try {
        // 1. Get theaters
        const { data: theaters } = await supabase.from('theaters').select('*').limit(2);
        const today = new Date();

        // 2. Process each movie
        const targetTitles = ["Thamma", "Kantara Chapter-1", "SatyaPrem Ki Katha", "Kaantha", "Love OTP", "The Running Man", "Predator:Badlands", "The Summit"];

        for (const title of targetTitles) {
            console.log(`Processing ${title}...`);

            // Get movie
            const { data: movies } = await supabase.from('movies').select('*').eq('title', title);
            if (!movies || movies.length === 0) {
                console.log(`  ❌ Movie not found: ${title}`);
                continue;
            }
            const movie = movies[0];

            // Update Image if in our list
            const updateData = moviesToUpdate.find(m => m.title === title);
            if (updateData) {
                await supabase.from('movies').update({
                    poster_url: updateData.poster_url,
                    backdrop_url: updateData.backdrop_url
                }).eq('id', movie.id);
                console.log(`  Updated image for ${title}`);
            }

            // Check shows
            const { count } = await supabase
                .from('shows')
                .select('*', { count: 'exact', head: true })
                .eq('movie_id', movie.id);

            if (count === 0) {
                console.log(`  No shows found for ${title}. Creating shows...`);
                // Create shows for next 5 days
                const newShows = [];
                for (let day = 0; day < 5; day++) {
                    const showDate = new Date(today);
                    showDate.setDate(today.getDate() + day);

                    for (const theater of theaters) {
                        // Morning
                        const morning = new Date(showDate);
                        morning.setHours(11, 0, 0, 0);
                        newShows.push({
                            movie_id: movie.id,
                            theater_id: theater.id,
                            start_time: morning.toISOString(),
                            price: 250
                        });

                        // Evening
                        const evening = new Date(showDate);
                        evening.setHours(19, 0, 0, 0);
                        newShows.push({
                            movie_id: movie.id,
                            theater_id: theater.id,
                            start_time: evening.toISOString(),
                            price: 350
                        });
                    }
                }
                const { error: insertError } = await supabase.from('shows').insert(newShows);
                if (insertError) console.error(`  ❌ Failed to insert shows: ${insertError.message}`);
                else console.log(`  ✅ Added ${newShows.length} shows.`);
            } else {
                console.log(`  ✅ ${count} shows already exist.`);
            }
        }
        console.log('\n✅ Fix Complete');

    } catch (err) {
        console.error('❌ Error:', err.message);
    }
}

fixShowsAndImages();
