const { createClient } = require('@supabase/supabase-js');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const moviesToSync = [
    {
        title: "The Summit",
        description: "A thrilling adventure or drama about a challenging climb.", // Placeholder as user didn't provide description
        rating: 8.2,
        duration: 135, // 2h 15m
        language: "English",
        genre: ["Adventure", "Drama"],
        poster_url: "https://tse2.mm.bing.net/th/id/OIP.v5ocK0CB2Dc8aVt38eDLTAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
        backdrop_url: "https://tse2.mm.bing.net/th/id/OIP.v5ocK0CB2Dc8aVt38eDLTAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3", // Using poster as backdrop fallback
        release_date: new Date().toISOString()
    },
    {
        title: "SatyaPrem Ki Katha",
        description: "A heartwarming love story that explores the complexities of relationships, trust, and the power of unconditional love.",
        rating: 7.8,
        duration: 145, // 2h 25m
        language: "Hindi",
        genre: ["Romance", "Comedy"],
        poster_url: "https://images-na.ssl-images-amazon.com/images/S/pv-target-images/7e6e23120dffa1b0525a886ebb06c6b4b39e13bb4ea37d6b36254b70fef55141._RI_TTW_.jpg",
        backdrop_url: "https://images-na.ssl-images-amazon.com/images/S/pv-target-images/7e6e23120dffa1b0525a886ebb06c6b4b39e13bb4ea37d6b36254b70fef55141._RI_TTW_.jpg", // Verified exists
        release_date: '2023-06-29'
    },
    {
        title: "Predator:Badlands",
        description: "An action-packed thriller featuring the iconic Predator.",
        rating: 8.7,
        duration: 107, // 1h 47m
        language: "English", // User said English, Hindi - picking primary
        genre: ["Action", "Thriller"],
        poster_url: "https://tse1.mm.bing.net/th/id/OIP.iTvtyXlh8hw8Pn8YnksFSAHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3",
        backdrop_url: "https://tse1.mm.bing.net/th/id/OIP.iTvtyXlh8hw8Pn8YnksFSAHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3",
        release_date: new Date().toISOString() // Now showing
    },
    {
        title: "Love OTP",
        description: "A romantic comedy about modern relationships.",
        rating: 9.8,
        duration: 140, // 2h 20m
        language: "Kannada", // User said Kannada, Telugu
        genre: ["Comedy", "Romantic"],
        poster_url: "https://media.newindianexpress.com/newindianexpress/2025-02-17/eiwa50h1/will-be-shot.jpg?w=1200&ar=40:21&auto=format%2Ccompress&ogImage=true&mode=crop&enlarge=true&overlay=false&overlay_position=bottom&overlay_width=100",
        backdrop_url: "https://media.newindianexpress.com/newindianexpress/2025-02-17/eiwa50h1/will-be-shot.jpg?w=1200&ar=40:21&auto=format%2Ccompress&ogImage=true&mode=crop&enlarge=true&overlay=false&overlay_position=bottom&overlay_width=100",
        release_date: new Date().toISOString()
    },
    {
        title: "The Running Man",
        description: "A high-stakes thriller involving a deadly game.",
        rating: 7.7,
        duration: 134, // 2h 14m
        language: "English",
        genre: ["Action", "Thriller"],
        poster_url: "https://posterspy.com/wp-content/uploads/2023/08/THERUNNINGMAN.jpg",
        backdrop_url: "https://posterspy.com/wp-content/uploads/2023/08/THERUNNINGMAN.jpg",
        release_date: new Date().toISOString()
    },
    {
        title: "Kaantha",
        description: "An intense action thriller following a vigilante's quest for justice.",
        rating: 8.2,
        duration: 163, // 2h 43m
        language: "Tamil", // User said Tamil, Telugu
        genre: ["Drama", "Thriller"],
        poster_url: "https://m.media-amazon.com/images/M/MV5BNmYxM2Q2YTktNDE4OC00MTNhLWI2NDUtZjQxZjk1ZTQzNGFhXkEyXkFqcGc@._V1_.jpg",
        backdrop_url: "https://m.media-amazon.com/images/M/MV5BNmYxM2Q2YTktNDE4OC00MTNhLWI2NDUtZjQxZjk1ZTQzNGFhXkEyXkFqcGc@._V1_.jpg",
        release_date: '2024-11-22'
    },
    {
        title: "Kantara Chapter-1",
        description: "A prequel to the blockbuster Kantara, exploring the origins of the mystical Bhoota Kola tradition.",
        rating: 9.3,
        duration: 168, // 2h 48m
        language: "Kannada",
        genre: ["Adventure", "Drama", "Thriller"],
        poster_url: "https://cdn.gulte.com/wp-content/uploads/2023/11/WhatsApp-Image-2023-11-27-at-12.44.10-PM.jpeg",
        backdrop_url: "https://cdn.gulte.com/wp-content/uploads/2023/11/WhatsApp-Image-2023-11-27-at-12.44.10-PM.jpeg",
        release_date: '2025-02-15'
    }
];

async function syncMovies() {
    console.log('🔄 Syncing Specific Movies...\n');

    try {
        // 1. Remove duplicates for these titles
        for (const movie of moviesToSync) {
            const { data: existing } = await supabase
                .from('movies')
                .select('id')
                .eq('title', movie.title);

            if (existing && existing.length > 0) {
                console.log(`Found ${existing.length} existing entries for ${movie.title}. Removing all to re-insert clean.`);
                const idsToRemove = existing.map(e => e.id);

                // First remove shows for these movies to avoid constraint violations
                await supabase.from('shows').delete().in('movie_id', idsToRemove);

                // Then remove the movies
                await supabase.from('movies').delete().in('id', idsToRemove);
            }
        }

        // 2. Insert fresh movie data
        const { data: insertedMovies, error: insertError } = await supabase
            .from('movies')
            .insert(moviesToSync)
            .select();

        if (insertError) throw insertError;
        console.log(`✅ Inserted ${insertedMovies.length} movies with updated details.\n`);

        // 3. Add shows for these new movies
        console.log('📅 Adding shows for these movies...');

        // Get theaters
        const { data: theaters } = await supabase.from('theaters').select('*').limit(4);
        const shows = [];
        const today = new Date();

        // Create shows for next 5 days
        for (let day = 0; day < 5; day++) {
            const showDate = new Date(today);
            showDate.setDate(today.getDate() + day);

            // For each movie
            for (let i = 0; i < insertedMovies.length; i++) {
                // For each theater (use 2 theaters per movie)
                for (let j = 0; j < Math.min(theaters.length, 2); j++) {
                    // Morning show
                    const morningShow = new Date(showDate);
                    morningShow.setHours(10, 30, 0, 0);
                    shows.push({
                        movie_id: insertedMovies[i].id,
                        theater_id: theaters[j].id,
                        start_time: morningShow.toISOString(),
                        price: 250,
                        language: insertedMovies[i].language
                    });

                    // Evening show
                    const eveningShow = new Date(showDate);
                    eveningShow.setHours(19, 0, 0, 0);
                    shows.push({
                        movie_id: insertedMovies[i].id,
                        theater_id: theaters[j].id,
                        start_time: eveningShow.toISOString(),
                        price: 350,
                        language: insertedMovies[i].language
                    });
                }
            }
        }

        const { error: showsError } = await supabase.from('shows').insert(shows);
        if (showsError) throw showsError;
        console.log(`✅ Added ${shows.length} shows for the synced movies.`);

    } catch (error) {
        console.error('❌ Error syncing movies:', error.message);
        console.error(error);
    }
}

syncMovies();
