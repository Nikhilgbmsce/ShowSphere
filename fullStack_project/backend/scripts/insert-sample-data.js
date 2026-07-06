const { createClient } = require('@supabase/supabase-js');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function insertSampleData() {
    console.log('🎬 Inserting Sample Data...\n');

    try {
        // 1. Insert Movies
        console.log('1️⃣ Inserting Movies...');
        const { data: movies, error: moviesError } = await supabase
            .from('movies')
            .insert([
                {
                    title: 'Inception',
                    description: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.',
                    genre: ['Action', 'Sci-Fi', 'Thriller'],
                    language: 'English',
                    duration: 148,
                    release_date: '2010-07-16',
                    poster_url: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
                    backdrop_url: 'https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg',
                    rating: 8.8
                },
                {
                    title: 'The Dark Knight',
                    description: 'When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest tests.',
                    genre: ['Action', 'Crime', 'Drama'],
                    language: 'English',
                    duration: 152,
                    release_date: '2008-07-18',
                    poster_url: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
                    backdrop_url: 'https://image.tmdb.org/t/p/original/hkBaDkMWbLaf8B1lsWsKX7Ew3Xq.jpg',
                    rating: 9.0
                },
                {
                    title: 'Interstellar',
                    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
                    genre: ['Adventure', 'Drama', 'Sci-Fi'],
                    language: 'English',
                    duration: 169,
                    release_date: '2014-11-07',
                    poster_url: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
                    backdrop_url: 'https://image.tmdb.org/t/p/original/xu9zaAevzQ5nnrsXN6JcahLnG4i.jpg',
                    rating: 8.6
                },
                {
                    title: 'Avengers: Endgame',
                    description: 'After the devastating events, the Avengers assemble once more to reverse Thanos\' actions.',
                    genre: ['Action', 'Adventure', 'Sci-Fi'],
                    language: 'English',
                    duration: 181,
                    release_date: '2019-04-26',
                    poster_url: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
                    backdrop_url: 'https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg',
                    rating: 8.4
                },
                {
                    title: 'Parasite',
                    description: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
                    genre: ['Comedy', 'Drama', 'Thriller'],
                    language: 'Korean',
                    duration: 132,
                    release_date: '2019-05-30',
                    poster_url: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
                    backdrop_url: 'https://image.tmdb.org/t/p/original/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg',
                    rating: 8.5
                }
            ])
            .select();

        if (moviesError) throw moviesError;
        console.log(`   ✅ Inserted ${movies.length} movies\n`);

        // 2. Insert Theaters
        console.log('2️⃣ Inserting Theaters...');
        const { data: theaters, error: theatersError } = await supabase
            .from('theaters')
            .insert([
                {
                    name: 'PVR Cinemas',
                    city: 'Mumbai',
                    location: 'Phoenix Marketcity, Kurla West',
                    capacity: 250
                },
                {
                    name: 'INOX Megaplex',
                    city: 'Mumbai',
                    location: 'Inorbit Mall, Malad',
                    capacity: 300
                },
                {
                    name: 'Cinepolis',
                    city: 'Delhi',
                    location: 'DLF Place, Saket',
                    capacity: 200
                },
                {
                    name: 'Carnival Cinemas',
                    city: 'Bangalore',
                    location: 'Orion Mall, Brigade Gateway',
                    capacity: 280
                }
            ])
            .select();

        if (theatersError) throw theatersError;
        console.log(`   ✅ Inserted ${theaters.length} theaters\n`);

        // 3. Insert Shows
        console.log('3️⃣ Inserting Shows...');
        const shows = [];
        const today = new Date();

        // Create shows for next 3 days
        for (let day = 0; day < 3; day++) {
            const showDate = new Date(today);
            showDate.setDate(today.getDate() + day);

            // For each movie and theater combination
            for (let i = 0; i < Math.min(movies.length, 3); i++) {
                for (let j = 0; j < Math.min(theaters.length, 2); j++) {
                    // Morning show
                    const morningShow = new Date(showDate);
                    morningShow.setHours(10, 30, 0, 0);
                    shows.push({
                        movie_id: movies[i].id,
                        theater_id: theaters[j].id,
                        start_time: morningShow.toISOString(),
                        price: 200 + (j * 50)
                    });

                    // Afternoon show
                    const afternoonShow = new Date(showDate);
                    afternoonShow.setHours(14, 0, 0, 0);
                    shows.push({
                        movie_id: movies[i].id,
                        theater_id: theaters[j].id,
                        start_time: afternoonShow.toISOString(),
                        price: 250 + (j * 50)
                    });

                    // Evening show
                    const eveningShow = new Date(showDate);
                    eveningShow.setHours(18, 30, 0, 0);
                    shows.push({
                        movie_id: movies[i].id,
                        theater_id: theaters[j].id,
                        start_time: eveningShow.toISOString(),
                        price: 300 + (j * 50)
                    });

                    // Night show
                    const nightShow = new Date(showDate);
                    nightShow.setHours(21, 45, 0, 0);
                    shows.push({
                        movie_id: movies[i].id,
                        theater_id: theaters[j].id,
                        start_time: nightShow.toISOString(),
                        price: 250 + (j * 50)
                    });
                }
            }
        }

        const { data: insertedShows, error: showsError } = await supabase
            .from('shows')
            .insert(shows)
            .select();

        if (showsError) throw showsError;
        console.log(`   ✅ Inserted ${insertedShows.length} shows\n`);

        console.log('✅ Sample Data Insertion Complete!\n');
        console.log('Summary:');
        console.log(`  - Movies: ${movies.length}`);
        console.log(`  - Theaters: ${theaters.length}`);
        console.log(`  - Shows: ${insertedShows.length}`);

    } catch (error) {
        console.error('❌ Error inserting sample data:', error.message);
        console.error(error);
    }
}

insertSampleData();
