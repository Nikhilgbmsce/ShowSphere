const { db } = require('../src/firebaseAdmin');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

async function insertSampleData() {
    console.log('🎬 Inserting Sample Data to Firebase Firestore...\n');

    if (!db) {
        console.error('❌ Firebase is not initialized. Please configure credentials first.');
        process.exit(1);
    }

    try {
        // Clear existing collections to avoid duplicates
        console.log('🗑️ Cleaning up existing shows, movies, and theaters...');
        
        const deleteCollection = async (collectionName) => {
            const snapshot = await db.collection(collectionName).get();
            const batch = db.batch();
            snapshot.docs.forEach(doc => {
                batch.delete(doc.ref);
            });
            await batch.commit();
        };

        await deleteCollection('shows');
        await deleteCollection('movies');
        await deleteCollection('theaters');
        console.log('   ✅ Cleanup complete.\n');

        // 1. Insert Movies
        console.log('1️⃣ Inserting Movies...');
        const moviesData = [
            {
                title: 'Thamma',
                description: 'A gripping horror thriller that follows a family\'s terrifying encounter with supernatural forces in their ancestral home.',
                genre: ['Horror', 'Thriller', 'Mystery'],
                language: 'Hindi',
                duration: 142,
                release_date: '2024-12-20',
                poster_url: 'https://upload.wikimedia.org/wikipedia/en/4/4e/Thamma_film_poster.jpg',
                backdrop_url: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1200',
                trailer_id: 'KVnheXywIbY',
                rating: 8.4,
                created_at: new Date().toISOString()
            },
            {
                title: 'Kantara Chapter-1',
                description: 'A prequel to the blockbuster Kantara, exploring the origins of the mystical Bhoota Kola tradition and ancient folklore.',
                genre: ['Action', 'Drama', 'Thriller'],
                language: 'Kannada',
                duration: 158,
                release_date: '2025-02-15',
                poster_url: 'https://upload.wikimedia.org/wikipedia/en/6/69/Kantara-_Chapter_1_poster.jpg',
                backdrop_url: 'https://images.unsplash.com/photo-1542224566-6e85f2e6772f?q=80&w=1200',
                trailer_id: 'nb_fFj_0rq8',
                rating: 9.2,
                created_at: new Date().toISOString()
            },
            {
                title: 'SatyaPrem Ki Katha',
                description: 'A heartwarming love story that explores the complexities of relationships, trust, and the power of unconditional love.',
                genre: ['Romance', 'Drama'],
                language: 'Hindi',
                duration: 147,
                release_date: '2023-06-29',
                poster_url: 'https://upload.wikimedia.org/wikipedia/en/9/90/Satyaprem_Ki_Katha_poster.jpg',
                backdrop_url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1200',
                trailer_id: 'd9SQtE1d0Qc',
                rating: 7.2,
                created_at: new Date().toISOString()
            },
            {
                title: 'Kaantha',
                description: 'An intense action thriller following a vigilante\'s quest for justice in the dark underbelly of the city.',
                genre: ['Action', 'Thriller', 'Crime'],
                language: 'Telugu',
                duration: 152,
                release_date: '2024-11-22',
                poster_url: 'https://m.media-amazon.com/images/M/MV5BNmYxM2Q2YTktNDE4OC00MTNhLWI2NDUtZjQxZjk1ZTQzNGFhXkEyXkFqcGc@._V1_.jpg',
                backdrop_url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1200',
                trailer_id: '3n5u-zWC4mY',
                rating: 8.1,
                created_at: new Date().toISOString()
            },
            {
                title: 'Pushpa 2: The Rule',
                description: 'The continuation of Pushpa\'s journey as he rises to become a powerful smuggler while facing new enemies and challenges.',
                genre: ['Action', 'Drama', 'Thriller'],
                language: 'Telugu',
                duration: 165,
                release_date: '2024-12-06',
                poster_url: 'https://upload.wikimedia.org/wikipedia/en/9/91/Pushpa_2_The_Rule_poster.jpg',
                backdrop_url: 'https://images.unsplash.com/photo-1533928298208-27ff66555d8d?q=80&w=1200',
                trailer_id: '1kVK0MZlbI4',
                rating: 9.4,
                created_at: new Date().toISOString()
            },
            {
                title: 'Stree 2',
                description: 'The horror-comedy sequel returns with more scares and laughs as the mysterious Stree haunts the town once again.',
                genre: ['Horror', 'Comedy'],
                language: 'Hindi',
                duration: 149,
                release_date: '2024-08-15',
                poster_url: 'https://upload.wikimedia.org/wikipedia/en/a/a1/Stree_2.jpg',
                backdrop_url: 'https://images.unsplash.com/photo-1601513525393-8393e5518edd?q=80&w=1200',
                trailer_id: 'fdpbvFAC7hA',
                rating: 8.8,
                created_at: new Date().toISOString()
            },
            {
                title: 'Kalki 2898 AD',
                description: 'A futuristic sci-fi epic set in a dystopian world, blending mythology with advanced technology.',
                genre: ['Sci-Fi', 'Action', 'Drama'],
                language: 'Telugu',
                duration: 181,
                release_date: '2024-06-27',
                poster_url: 'https://upload.wikimedia.org/wikipedia/en/4/4c/Kalki_2898_AD.jpg',
                backdrop_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200',
                trailer_id: 'y1-w1kQ-Yp0',
                rating: 8.8,
                created_at: new Date().toISOString()
            },
            {
                title: 'Devara',
                description: 'An action-packed drama about a fearless warrior protecting his coastal village from ruthless forces.',
                genre: ['Action', 'Drama'],
                language: 'Telugu',
                duration: 175,
                release_date: '2024-09-27',
                poster_url: 'https://upload.wikimedia.org/wikipedia/en/f/f0/Devara_Part_1.jpg',
                backdrop_url: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=1200',
                trailer_id: 'J3x92T20csw',
                rating: 7.9,
                created_at: new Date().toISOString()
            }
        ];

        const movies = [];
        for (const movie of moviesData) {
            const docRef = await db.collection('movies').add(movie);
            movies.push({ id: docRef.id, ...movie });
        }
        console.log(`   ✅ Inserted ${movies.length} movies\n`);

        // 2. Insert Theaters
        console.log('2️⃣ Inserting Theaters...');
        const theatersData = [
            {
                name: 'PVR Cinemas',
                city: 'Mumbai',
                location: 'Phoenix Marketcity, Kurla West',
                capacity: 250,
                created_at: new Date().toISOString()
            },
            {
                name: 'INOX Megaplex',
                city: 'Mumbai',
                location: 'Inorbit Mall, Malad',
                capacity: 300,
                created_at: new Date().toISOString()
            },
            {
                name: 'Cinepolis',
                city: 'Delhi',
                location: 'DLF Place, Saket',
                capacity: 200,
                created_at: new Date().toISOString()
            },
            {
                name: 'Carnival Cinemas',
                city: 'Bangalore',
                location: 'Orion Mall, Brigade Gateway',
                capacity: 280,
                created_at: new Date().toISOString()
            }
        ];

        const theaters = [];
        for (const theater of theatersData) {
            const docRef = await db.collection('theaters').add(theater);
            theaters.push({ id: docRef.id, ...theater });
        }
        console.log(`   ✅ Inserted ${theaters.length} theaters\n`);

        // 3. Insert Shows
        console.log('3️⃣ Inserting Shows...');
        const shows = [];
        const today = new Date();
        const batch = db.batch();

        // Create shows for next 7 days
        for (let day = 0; day < 7; day++) {
            const showDate = new Date(today);
            showDate.setDate(today.getDate() + day);

            // For each movie
            for (let i = 0; i < movies.length; i++) {
                // For each theater (use up to 2 theaters per movie to distribute shows)
                for (let j = 0; j < Math.min(theaters.length, 2); j++) {
                    const addShowToBatch = (hours, minutes, priceOffset) => {
                        const showTime = new Date(showDate);
                        showTime.setHours(hours, minutes, 0, 0);

                        const showVal = {
                            movie_id: movies[i].id,
                            theater_id: theaters[j].id,
                            start_time: showTime.toISOString(),
                            price: priceOffset + (j * 50),
                            created_at: new Date().toISOString(),
                            movies: {
                                title: movies[i].title,
                                language: movies[i].language,
                                duration: movies[i].duration
                            },
                            theaters: {
                                name: theaters[j].name,
                                city: theaters[j].city,
                                location: theaters[j].location
                            }
                        };
                        const docRef = db.collection('shows').doc();
                        batch.set(docRef, showVal);
                        shows.push({ id: docRef.id, ...showVal });
                    };

                    // Morning show
                    addShowToBatch(10, 30, 200);
                    // Afternoon show
                    addShowToBatch(14, 0, 250);
                    // Evening show
                    addShowToBatch(18, 30, 300);
                    // Night show
                    addShowToBatch(21, 45, 250);
                }
            }
        }

        console.log(`   ⏳ Committing batch of ${shows.length} shows...`);
        await batch.commit();
        console.log(`   ✅ Inserted ${shows.length} shows\n`);

        console.log('✅ Firebase Sample Data Insertion Complete!\n');
        console.log('Summary:');
        console.log(`  - Movies: ${movies.length}`);
        console.log(`  - Theaters: ${theaters.length}`);
        console.log(`  - Shows: ${shows.length}`);
        process.exit(0);

    } catch (error) {
        console.error('❌ Error inserting sample data:', error.message);
        console.error(error);
        process.exit(1);
    }
}

insertSampleData();
