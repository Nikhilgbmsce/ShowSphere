const { createClient } = require('@supabase/supabase-js');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const featuredMovies = [
    {
        title: "Thamma",
        description: "An action-packed drama about courage and redemption.",
        rating: 8.5,
        language: "Hindi",
        duration: 150, // 2h 30m
        genre: ["Action", "Drama"],
        poster_url: "https://stat4.bollywoodhungama.in/wp-content/uploads/2025/09/Thamma.jpg",
        backdrop_url: "https://stat4.bollywoodhungama.in/wp-content/uploads/2025/09/Thamma.jpg",
        release_date: "2025-01-15"
    },
    {
        title: "Kantara Chapter-1",
        description: "A legend returns in this thrilling prequel to the blockbuster hit.",
        rating: 9.3,
        language: "Kannada",
        duration: 168, // 2h 48m
        genre: ["Adventure", "Drama", "Thriller"],
        poster_url: "https://cdn.gulte.com/wp-content/uploads/2023/11/WhatsApp-Image-2023-11-27-at-12.44.10-PM.jpeg",
        backdrop_url: "https://cdn.gulte.com/wp-content/uploads/2023/11/WhatsApp-Image-2023-11-27-at-12.44.10-PM.jpeg",
        release_date: "2025-02-01"
    },
    {
        title: "SatyaPrem Ki Katha",
        description: "A musical romantic drama film.",
        rating: 7.8,
        language: "Hindi",
        duration: 145, // 2h 25m
        genre: ["Romance", "Comedy"],
        poster_url: "https://images-na.ssl-images-amazon.com/images/S/pv-target-images/7e6e23120dffa1b0525a886ebb06c6b4b39e13bb4ea37d6b36254b70fef55141._RI_TTW_.jpg",
        backdrop_url: "https://images-na.ssl-images-amazon.com/images/S/pv-target-images/7e6e23120dffa1b0525a886ebb06c6b4b39e13bb4ea37d6b36254b70fef55141._RI_TTW_.jpg",
        release_date: "2023-06-29"
    },
    {
        title: "Kaantha",
        description: "A gripping drama thriller.",
        rating: 8.2,
        language: "Tamil",
        duration: 163, // 2h 43m
        genre: ["Drama", "Thriller"],
        poster_url: "https://m.media-amazon.com/images/M/MV5BNmYxM2Q2YTktNDE4OC00MTNhLWI2NDUtZjQxZjk1ZTQzNGFhXkEyXkFqcGc@._V1_.jpg",
        backdrop_url: "https://m.media-amazon.com/images/M/MV5BNmYxM2Q2YTktNDE4OC00MTNhLWI2NDUtZjQxZjk1ZTQzNGFhXkEyXkFqcGc@._V1_.jpg",
        release_date: "2024-12-01"
    }
];

const trendingMovies = [
    {
        title: "3 Idiots",
        description: "Two friends search for their long lost companion.",
        rating: 8.4,
        language: "Hindi",
        duration: 170,
        genre: ["Comedy", "Romance"],
        poster_url: "https://m.media-amazon.com/images/M/MV5BNTkyOGVjMGEtNmQzZi00NzFlLTlhOWQtODYyMDc2ZGJmYzFhXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg",
        backdrop_url: "https://m.media-amazon.com/images/M/MV5BNTkyOGVjMGEtNmQzZi00NzFlLTlhOWQtODYyMDc2ZGJmYzFhXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg",
        release_date: "2009-12-25"
    },
    {
        title: "RajaKumara",
        description: "A rich man acts like a poor man to serve society.",
        rating: 8.3,
        language: "Kannada",
        duration: 148,
        genre: ["Action", "Drama"],
        poster_url: "https://www.filmibeat.com/fanimg/rajakumara-photos-images-36415.jpg",
        backdrop_url: "https://www.filmibeat.com/fanimg/rajakumara-photos-images-36415.jpg",
        release_date: "2017-03-24"
    },
    {
        title: "Kis Kisko Pyaar Karoon",
        description: "A man marries three women and keeps them in the same building.",
        rating: 6.5, // Corrected rating
        language: "Hindi",
        duration: 133,
        genre: ["Comedy", "Romance"],
        poster_url: "https://boxofficecollection.in/wp-content/uploads/2015/09/kis-kisko-pyaar-karoon-poster-1024x614.jpg",
        backdrop_url: "https://boxofficecollection.in/wp-content/uploads/2015/09/kis-kisko-pyaar-karoon-poster-1024x614.jpg",
        release_date: "2015-09-25"
    }
];

async function insertMovies() {
    console.log('🎬 Inserting Home Page Movies...\n');

    try {
        const allMovies = [...featuredMovies, ...trendingMovies];

        // Check if movies already exist to avoid duplicates
        const { data: existingMovies } = await supabase.from('movies').select('title');
        const existingTitles = existingMovies.map(m => m.title);

        const newMovies = allMovies.filter(m => !existingTitles.includes(m.title));

        if (newMovies.length === 0) {
            console.log('✅ specific movies already exist.');
        } else {
            const { data, error } = await supabase.from('movies').insert(newMovies).select();
            if (error) throw error;
            console.log(`✅ Inserted ${newMovies.length} new movies.`);
        }

    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

insertMovies();
