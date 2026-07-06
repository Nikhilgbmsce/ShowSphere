const { createClient } = require('@supabase/supabase-js');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function populateShows() {
    console.log('🎟️ Populating Future Shows for ALL Movies...\n');

    try {
        // 1. Get all movies
        const { data: movies, error: moviesError } = await supabase.from('movies').select('id, title');
        if (moviesError) throw moviesError;

        // 2. Get all theaters
        const { data: theaters, error: theatersError } = await supabase.from('theaters').select('id, name');
        if (theatersError) throw theatersError;

        if (movies.length === 0 || theaters.length === 0) {
            console.log('❌ No movies or theaters found.');
            return;
        }

        const showsToInsert = [];
        const now = new Date();

        // Generate dates for next 3 days
        const dates = [];
        for (let i = 1; i <= 3; i++) {
            const date = new Date(now);
            date.setDate(now.getDate() + i);
            dates.push(date);
        }

        // Default show times
        const timeSlots = [
            { hours: 10, minutes: 30 }, // 10:30 AM
            { hours: 14, minutes: 0 },  // 2:00 PM
            { hours: 18, minutes: 30 }, // 6:30 PM
            { hours: 21, minutes: 0 }   // 9:00 PM
        ];

        // Create shows for EACH movie
        for (const movie of movies) {
            // Assign 1-2 random theaters to each movie to simulate distribution
            const shuffledTheaters = [...theaters].sort(() => 0.5 - Math.random());
            const selectedTheaters = shuffledTheaters.slice(0, 2);

            for (const theater of selectedTheaters) {
                for (const date of dates) {
                    // Select random time slots for this day
                    const selectedSlots = timeSlots.filter(() => Math.random() > 0.3); // 70% chance of show

                    for (const slot of selectedSlots) {
                        const showTime = new Date(date);
                        showTime.setHours(slot.hours, slot.minutes, 0, 0);

                        showsToInsert.push({
                            movie_id: movie.id,
                            theater_id: theater.id,
                            start_time: showTime.toISOString(),
                            price: Math.floor(Math.random() * (500 - 200) + 200) // Random price 200-500
                        });
                    }
                }
            }
            console.log(`Prepared ${showsToInsert.length} shows so far (processed ${movie.title})...`);
        }

        // 3. Insert shows
        const { error: insertError } = await supabase.from('shows').insert(showsToInsert);

        if (insertError) throw insertError;

        console.log(`\n✅ Successfully created ${showsToInsert.length} new future shows!`);
        console.log('Now every movie should have booking options.');

    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

populateShows();
