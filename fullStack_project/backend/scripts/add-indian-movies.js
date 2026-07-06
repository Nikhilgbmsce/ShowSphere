const { createClient } = require('@supabase/supabase-js');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function addIndianMovies() {
    console.log('🎬 Adding Indian Movies to Database...\\n');

    try {
        // Insert Indian Movies
        console.log('Adding Indian Movies...');
        const { data: movies, error: moviesError } = await supabase
            .from('movies')
            .insert([
                {
                    title: 'Thamma',
                    description: 'A gripping horror thriller that follows a family\'s terrifying encounter with supernatural forces in their ancestral home.',
                    genre: ['Horror', 'Thriller', 'Mystery'],
                    language: 'Hindi',
                    duration: 142,
                    release_date: '2024-12-20',
                    poster_url: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC40LzEwICA1Ni41SyBWb3RlcyxlLWNyaXNwLWxvZ28ucG5nLGx4LTI0LGx5LTYxNSx3LTI5LGwtZW5kOmwtdGV4dCxpZS04LjQvMTAgIDU2LjVLIFZvdGVz,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00311673-pjuqvjhxzg-portrait.jpg',
                    backdrop_url: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC40LzEwICA1Ni41SyBWb3RlcyxlLWNyaXNwLWxvZ28ucG5nLGx4LTI0LGx5LTYxNSx3LTI5LGwtZW5kOmwtdGV4dCxpZS04LjQvMTAgIDU2LjVLIFZvdGVz,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00311673-pjuqvjhxzg-portrait.jpg',
                    rating: 8.4
                },
                {
                    title: 'Kantara Chapter-1',
                    description: 'A prequel to the blockbuster Kantara, exploring the origins of the mystical Bhoota Kola tradition and ancient folklore.',
                    genre: ['Action', 'Drama', 'Thriller'],
                    language: 'Kannada',
                    duration: 158,
                    release_date: '2025-02-15',
                    poster_url: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-MS4xTSBMaWtlcw%3D%3D,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00354858-ybdqvpgqmh-portrait.jpg',
                    backdrop_url: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-MS4xTSBMaWtlcw%3D%3D,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00354858-ybdqvpgqmh-portrait.jpg',
                    rating: 9.2
                },
                {
                    title: 'SatyaPrem Ki Katha',
                    description: 'A heartwarming love story that explores the complexities of relationships, trust, and the power of unconditional love.',
                    genre: ['Romance', 'Drama'],
                    language: 'Hindi',
                    duration: 147,
                    release_date: '2023-06-29',
                    poster_url: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-Ny4yLzEwICAzNy43SyBWb3Rlcw%3D%3D,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00334583-jjrxfwxbqe-portrait.jpg',
                    backdrop_url: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-Ny4yLzEwICAzNy43SyBWb3Rlcw%3D%3D,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00334583-jjrxfwxbqe-portrait.jpg',
                    rating: 7.2
                },
                {
                    title: 'Kaantha',
                    description: 'An intense action thriller following a vigilante\'s quest for justice in the dark underbelly of the city.',
                    genre: ['Action', 'Thriller', 'Crime'],
                    language: 'Telugu',
                    duration: 152,
                    release_date: '2024-11-22',
                    poster_url: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-MTMuOEsgTGlrZXM%3D,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00409886-kfqgdmhcfr-portrait.jpg',
                    backdrop_url: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-MTMuOEsgTGlrZXM%3D,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00409886-kfqgdmhcfr-portrait.jpg',
                    rating: 8.1
                },
                // Add more popular Indian movies
                {
                    title: 'Pushpa 2: The Rule',
                    description: 'The continuation of Pushpa\'s journey as he rises to become a powerful smuggler while facing new enemies and challenges.',
                    genre: ['Action', 'Drama', 'Thriller'],
                    language: 'Telugu',
                    duration: 165,
                    release_date: '2024-12-06',
                    poster_url: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS42LzEwICA0NjBLIFZvdGVz,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00356724-fkjwbqcnbp-portrait.jpg',
                    backdrop_url: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS42LzEwICA0NjBLIFZvdGVz,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00356724-fkjwbqcnbp-portrait.jpg',
                    rating: 9.4
                },
                {
                    title: 'Stree 2',
                    description: 'The horror-comedy sequel returns with more scares and laughs as the mysterious Stree haunts the town once again.',
                    genre: ['Horror', 'Comedy'],
                    language: 'Hindi',
                    duration: 149,
                    release_date: '2024-08-15',
                    poster_url: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC44LzEwICAzNjAuOEsgVm90ZXM%3D,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00364249-qxbmfpxnvw-portrait.jpg',
                    backdrop_url: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC44LzEwICAzNjAuOEsgVm90ZXM%3D,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00364249-qxbmfpxnvw-portrait.jpg',
                    rating: 8.8
                },
                {
                    title: 'Kalki 2898 AD',
                    description: 'A futuristic sci-fi epic set in a dystopian world, blending mythology with advanced technology.',
                    genre: ['Sci-Fi', 'Action', 'Drama'],
                    language: 'Telugu',
                    duration: 181,
                    release_date: '2024-06-27',
                    poster_url: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC44LzEwICAyNzYuNksgVm90ZXM%3D,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00352941-qtdkbxanbd-portrait.jpg',
                    backdrop_url: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC44LzEwICAyNzYuNksgVm90ZXM%3D,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00352941-qtdkbxanbd-portrait.jpg',
                    rating: 8.8
                },
                {
                    title: 'Devara',
                    description: 'An action-packed drama about a fearless warrior protecting his coastal village from ruthless forces.',
                    genre: ['Action', 'Drama'],
                    language: 'Telugu',
                    duration: 175,
                    release_date: '2024-09-27',
                    poster_url: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-Ny45LzEwICAyMDEuNksgVm90ZXM%3D,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00310216-uxqbvjgmxe-portrait.jpg',
                    backdrop_url: 'https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-Ny45LzEwICAyMDEuNksgVm90ZXM%3D,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00310216-uxqbvjgmxe-portrait.jpg',
                    rating: 7.9
                }
            ])
            .select();

        if (moviesError) throw moviesError;
        console.log(`   ✅ Added ${movies.length} Indian movies\\n`);

        console.log('✅ Indian Movies Added Successfully!\\n');
        console.log('Movies added:');
        movies.forEach(movie => {
            console.log(`  - ${movie.title} (${movie.language})`);
        });

        // Now add shows for these movies
        console.log('\\n📅 Adding shows for Indian movies...');

        // Get theaters
        const { data: theaters, error: theatersError } = await supabase
            .from('theaters')
            .select('*')
            .limit(4);

        if (theatersError) throw theatersError;

        const shows = [];
        const today = new Date();

        // Create shows for next 7 days
        for (let day = 0; day < 7; day++) {
            const showDate = new Date(today);
            showDate.setDate(today.getDate() + day);

            // For each movie
            for (let i = 0; i < movies.length; i++) {
                // For each theater (use 2 theaters per movie)
                for (let j = 0; j < Math.min(theaters.length, 2); j++) {
                    // Morning show
                    const morningShow = new Date(showDate);
                    morningShow.setHours(10, 30, 0, 0);
                    shows.push({
                        movie_id: movies[i].id,
                        theater_id: theaters[j].id,
                        start_time: morningShow.toISOString(),
                        price: 200 + (j * 50),
                        language: movies[i].language
                    });

                    // Afternoon show
                    const afternoonShow = new Date(showDate);
                    afternoonShow.setHours(14, 0, 0, 0);
                    shows.push({
                        movie_id: movies[i].id,
                        theater_id: theaters[j].id,
                        start_time: afternoonShow.toISOString(),
                        price: 250 + (j * 50),
                        language: movies[i].language
                    });

                    // Evening show
                    const eveningShow = new Date(showDate);
                    eveningShow.setHours(18, 30, 0, 0);
                    shows.push({
                        movie_id: movies[i].id,
                        theater_id: theaters[j].id,
                        start_time: eveningShow.toISOString(),
                        price: 300 + (j * 50),
                        language: movies[i].language
                    });

                    // Night show
                    const nightShow = new Date(showDate);
                    nightShow.setHours(21, 45, 0, 0);
                    shows.push({
                        movie_id: movies[i].id,
                        theater_id: theaters[j].id,
                        start_time: nightShow.toISOString(),
                        price: 250 + (j * 50),
                        language: movies[i].language
                    });
                }
            }
        }

        const { data: insertedShows, error: showsError } = await supabase
            .from('shows')
            .insert(shows)
            .select();

        if (showsError) throw showsError;
        console.log(`   ✅ Added ${insertedShows.length} shows\\n`);

    } catch (error) {
        console.error('❌ Error adding Indian movies:', error.message);
        console.error(error);
    }
}

addIndianMovies();
