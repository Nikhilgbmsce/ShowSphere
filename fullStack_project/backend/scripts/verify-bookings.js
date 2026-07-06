const { createClient } = require('@supabase/supabase-js');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function verifyBookings() {
    console.log('🔍 Verifying Bookings in Database...\n');

    try {
        const { data: bookings, error } = await supabase
            .from('bookings')
            .select(`
        *,
        shows (
          start_time,
          price,
          movies (title),
          theaters (name, city)
        )
      `)
            .order('booking_date', { ascending: false });

        if (error) throw error;

        console.log(`📊 Total Bookings: ${bookings.length}\n`);

        if (bookings.length === 0) {
            console.log('No bookings found.');
            return;
        }

        bookings.forEach((booking, index) => {
            console.log(`Booking #${index + 1}:`);
            console.log(`  ID: ${booking.id}`);
            console.log(`  Movie: ${booking.shows.movies.title}`);
            console.log(`  Theater: ${booking.shows.theaters.name}, ${booking.shows.theaters.city}`);
            console.log(`  Show Time: ${new Date(booking.shows.start_time).toLocaleString()}`);
            console.log(`  Seats: ${booking.seat_numbers.join(', ')}`);
            console.log(`  Total Price: ₹${booking.total_price}`);
            console.log(`  Status: ${booking.status}`);
            console.log(`  Booked On: ${new Date(booking.booking_date).toLocaleString()}`);
            console.log('');
        });

    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

verifyBookings();
