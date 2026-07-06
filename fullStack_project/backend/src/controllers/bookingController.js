const { db } = require('../firebaseAdmin');

exports.createBooking = async (req, res) => {
    const { show_id, seat_numbers, total_price } = req.body;
    const user_id = req.user.id; // From requireAuth middleware

    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }

        // 1. Check seat availability (filter by show_id)
        const snapshot = await db.collection('bookings').where('show_id', '==', show_id).get();
        const occupiedSeats = [];
        snapshot.forEach(doc => {
            const b = doc.data();
            if (b.status !== 'cancelled') {
                occupiedSeats.push(...(b.seat_numbers || []));
            }
        });

        const isAvailable = seat_numbers.every(seat => !occupiedSeats.includes(seat));
        if (!isAvailable) {
            return res.status(409).json({ error: 'One or more selected seats are already booked.' });
        }

        // 2. Fetch show details to embed in the booking
        const showDoc = await db.collection('shows').doc(show_id).get();
        if (!showDoc.exists) {
            return res.status(404).json({ error: 'Show not found' });
        }
        const showData = showDoc.data();

        // 3. Fetch movie details to get poster URL
        const movieDoc = await db.collection('movies').doc(showData.movie_id).get();
        if (!movieDoc.exists) {
            return res.status(404).json({ error: 'Movie not found for show' });
        }
        const movieData = movieDoc.data();

        // 4. Fetch theater details
        const theaterDoc = await db.collection('theaters').doc(showData.theater_id).get();
        if (!theaterDoc.exists) {
            return res.status(404).json({ error: 'Theater not found for show' });
        }
        const theaterData = theaterDoc.data();

        // 5. Create booking document
        const bookingData = {
            user_id,
            show_id,
            seat_numbers,
            total_price: Number(total_price),
            status: 'confirmed',
            booking_date: new Date().toISOString(),
            show: {
                start_time: showData.start_time,
                movie: {
                    title: movieData.title,
                    image: movieData.poster_url, // Matches the alias 'image:poster_url' expected in frontend
                    duration: movieData.duration
                },
                theater: {
                    name: theaterData.name,
                    location: theaterData.location,
                    city: theaterData.city
                }
            }
        };

        const docRef = await db.collection('bookings').add(bookingData);
        res.status(201).json({
            id: docRef.id,
            ...bookingData
        });
    } catch (error) {
        console.error('Error creating booking:', error);
        res.status(400).json({ error: error.message });
    }
};

exports.getUserBookings = async (req, res) => {
    const user_id = req.user.id;
    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }

        const snapshot = await db.collection('bookings').where('user_id', '==', user_id).get();
        const bookings = [];
        snapshot.forEach(doc => {
            bookings.push({
                id: doc.id,
                ...doc.data()
            });
        });

        // Sort by booking_date descending
        bookings.sort((a, b) => new Date(b.booking_date) - new Date(a.booking_date));

        res.json(bookings);
    } catch (error) {
        console.error('Error fetching user bookings:', error);
        res.status(500).json({ error: error.message });
    }
};

exports.getBookingById = async (req, res) => {
    const { id } = req.params;
    const user_id = req.user.id;

    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }

        const doc = await db.collection('bookings').doc(id).get();
        if (!doc.exists) {
            return res.status(404).json({ error: 'Booking not found' });
        }

        const data = doc.data();
        if (data.user_id !== user_id) {
            return res.status(403).json({ error: 'Unauthorized to view this booking' });
        }

        res.json({
            id: doc.id,
            ...data
        });
    } catch (error) {
        console.error('Error fetching booking details:', error);
        res.status(500).json({ error: error.message });
    }
};

