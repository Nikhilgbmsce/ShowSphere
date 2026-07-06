const { createClient } = require('@supabase/supabase-js');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const API_URL = 'http://localhost:5000/api';

async function createTestBooking() {
    console.log('🎫 Creating Test Booking...\n');

    try {
        // Step 1: Sign up a test user
        console.log('1️⃣ Creating test user...');
        const signupResponse = await fetch(`${API_URL}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'testuser@showsphere.com',
                password: 'testpass123',
                full_name: 'Test User',
                phone_number: '9876543210'
            })
        });

        let signupData;
        try {
            signupData = await signupResponse.json();
        } catch (e) {
            console.log('   ⚠️ User might already exist, trying to sign in...');
        }

        // Step 2: Sign in to get token
        console.log('2️⃣ Signing in...');
        const signinResponse = await fetch(`${API_URL}/auth/signin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'testuser@showsphere.com',
                password: 'testpass123'
            })
        });

        const signinData = await signinResponse.json();

        if (signinData.error) {
            console.log('   ⚠️ Sign in error:', signinData.error);
            console.log('   💡 If email not confirmed, you need to confirm it in Supabase or disable email confirmation.');
            console.log('   💡 Alternatively, I can create a booking directly via Supabase client...\n');

            // Fallback: Create booking directly via Supabase
            console.log('3️⃣ Creating booking via Supabase client (bypassing auth)...');
            const supabaseUrl = process.env.SUPABASE_URL;
            const supabaseKey = process.env.SUPABASE_KEY;
            const supabase = createClient(supabaseUrl, supabaseKey);

            // Get first user from auth
            const { data: { users }, error: usersError } = await supabase.auth.admin.listUsers();
            if (usersError) throw usersError;

            if (users.length === 0) {
                console.log('   ❌ No users found in database');
                return;
            }

            const userId = users[0].id;
            console.log(`   Using user ID: ${userId}`);

            // Get first show
            const { data: shows, error: showsError } = await supabase
                .from('shows')
                .select('*')
                .limit(1);

            if (showsError) throw showsError;
            if (shows.length === 0) {
                console.log('   ❌ No shows found');
                return;
            }

            const show = shows[0];
            console.log(`   Using show ID: ${show.id}`);

            // Create booking
            const { data: booking, error: bookingError } = await supabase
                .from('bookings')
                .insert([{
                    user_id: userId,
                    show_id: show.id,
                    seat_numbers: ['A1', 'A2', 'A3'],
                    total_price: show.price * 3,
                    status: 'confirmed'
                }])
                .select();

            if (bookingError) throw bookingError;

            console.log('   ✅ Booking created successfully!');
            console.log('   Booking details:', booking[0]);
            return;
        }

        const token = signinData.session?.access_token;
        if (!token) {
            console.log('   ❌ No access token received');
            return;
        }
        console.log('   ✅ Signed in successfully');

        // Step 3: Get first available show
        console.log('3️⃣ Fetching available shows...');
        const showsResponse = await fetch(`${API_URL}/shows`);
        const shows = await showsResponse.json();

        if (shows.length === 0) {
            console.log('   ❌ No shows available');
            return;
        }

        const show = shows[0];
        console.log(`   ✅ Found show: ${show.id}`);

        // Step 4: Create booking
        console.log('4️⃣ Creating booking...');
        const bookingResponse = await fetch(`${API_URL}/bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                show_id: show.id,
                seat_numbers: ['B1', 'B2', 'B3'],
                total_price: show.price * 3
            })
        });

        const booking = await bookingResponse.json();

        if (booking.error) {
            console.log('   ❌ Booking error:', booking.error);
            return;
        }

        console.log('   ✅ Booking created successfully!');
        console.log('\n📋 Booking Details:');
        console.log('   Booking ID:', booking.id);
        console.log('   Show ID:', booking.show_id);
        console.log('   Seats:', booking.seat_numbers.join(', '));
        console.log('   Total Price: ₹' + booking.total_price);
        console.log('   Status:', booking.status);

    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

createTestBooking();
