const { db } = require('../firebaseAdmin');

exports.getAllShows = async (req, res) => {
    const { movie_id, theater_id, date } = req.query;

    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }

        let query = db.collection('shows');

        if (movie_id) {
            query = query.where('movie_id', '==', movie_id);
        }
        if (theater_id) {
            query = query.where('theater_id', '==', theater_id);
        }

        // Get shows (sort in-memory to avoid requiring Firestore composite indexes)
        const snapshot = await query.get();
        
        const shows = [];
        snapshot.forEach(doc => {
            shows.push({
                id: doc.id,
                ...doc.data()
            });
        });

        // Sort by start_time ascending
        shows.sort((a, b) => new Date(a.start_time) - new Date(b.start_time));

        res.json(shows);
    } catch (error) {
        console.error('Error fetching shows:', error);
        res.status(500).json({ error: error.message });
    }
};

exports.getShowById = async (req, res) => {
    const { id } = req.params;
    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }
        const doc = await db.collection('shows').doc(id).get();

        if (!doc.exists) {
            return res.status(404).json({ error: 'Show not found' });
        }
        res.json({
            id: doc.id,
            ...doc.data()
        });
    } catch (error) {
        console.error('Error fetching show:', error);
        res.status(500).json({ error: error.message });
    }
};

exports.createShow = async (req, res) => {
    const { movie_id, theater_id, start_time, price } = req.body;
    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }

        // Fetch movie details to denormalize
        const movieDoc = await db.collection('movies').doc(movie_id).get();
        if (!movieDoc.exists) {
            return res.status(404).json({ error: 'Movie not found' });
        }
        const movieData = movieDoc.data();

        // Fetch theater details to denormalize
        const theaterDoc = await db.collection('theaters').doc(theater_id).get();
        if (!theaterDoc.exists) {
            return res.status(404).json({ error: 'Theater not found' });
        }
        const theaterData = theaterDoc.data();

        const showData = {
            movie_id,
            theater_id,
            start_time,
            price: Number(price),
            created_at: new Date().toISOString(),
            movies: {
                title: movieData.title,
                language: movieData.language,
                duration: movieData.duration
            },
            theaters: {
                name: theaterData.name,
                city: theaterData.city,
                location: theaterData.location
            }
        };

        const docRef = await db.collection('shows').add(showData);
        res.status(201).json({
            id: docRef.id,
            ...showData
        });
    } catch (error) {
        console.error('Error creating show:', error);
        res.status(400).json({ error: error.message });
    }
};

exports.deleteShow = async (req, res) => {
    const { id } = req.params;
    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }
        const docRef = db.collection('shows').doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ error: 'Show not found' });
        }

        await docRef.delete();
        res.json({ message: 'Show deleted successfully' });
    } catch (error) {
        console.error('Error deleting show:', error);
        res.status(500).json({ error: error.message });
    }
};

