const { createClient } = require('@supabase/supabase-js');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const targetMovies = [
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
];

async function seedRequestedBookings() {
    console.log('🚀 Starting Seeding for Requested Movies...\n');

    try {
        // 1. Get Theaters
        const { data: theaters, error: theatersError } = await supabase.from('theaters').select('*').limit(2);
        if (theatersError) throw theatersError;
        if (theaters.length === 0) throw new Error('No theaters found. Please add theaters first.');
        console.log(`✅ Found ${theaters.length} theaters.`);

        const showsToInsert = [];
        const today = new Date();

        for (const movieData of targetMovies) {
            // 2. Check/Insert Movie
            let movieId;
            const { data: existingMovie, error: fetchError } = await supabase
                .from('movies')
                .select('id')
                .eq('title', movieData.title)
                .maybeSingle();

            if (fetchError) throw fetchError;

            if (existingMovie) {
                console.log(`ℹ️ Movie "${movieData.title}" already exists.`);
                movieId = existingMovie.id;
            } else {
                console.log(`➕ Inserting "${movieData.title}"...`);
                const { data: newMovie, error: insertError } = await supabase
                    .from('movies')
                    .insert([movieData])
                    .select()
                    .single();

                if (insertError) throw insertError;
                movieId = newMovie.id;
            }

            // 3. Create Shows
            console.log(`  📅 scheduling shows for "${movieData.title}"...`);

            // Generate shows for next 5 days
            for (let day = 0; day < 5; day++) {
                const showDate = new Date(today);
                showDate.setDate(today.getDate() + day);

                // For each theater
                for (const theater of theaters) {
                    const times = [
                        { h: 10, m: 30, p: 250 },
                        { h: 14, m: 0, p: 300 },
                        { h: 18, m: 0, p: 400 },
                        { h: 21, m: 30, p: 350 }
                    ];

                    for (const time of times) {
                        const showTime = new Date(showDate);
                        showTime.setHours(time.h, time.m, 0, 0);

                        showsToInsert.push({
                            movie_id: movieId,
                            theater_id: theater.id,
                            start_time: showTime.toISOString(),
                            price: time.p,
                            // language: movieData.language // removed as column doesn't exist
                        });
                    }
                }
            }
        }

        // 4. Insert All Shows
        if (showsToInsert.length > 0) {
            const { error: showsError } = await supabase.from('shows').insert(showsToInsert);
            if (showsError) throw showsError;
            console.log(`\n✅ Successfully added ${showsToInsert.length} shows!`);
        } else {
            console.log('\n⚠️ No new shows to add.');
        }

    } catch (error) {
        console.error('\n❌ Error:', error.message);
    }
}

seedRequestedBookings();
