const { db } = require('../firebaseAdmin');

// Get all movies
exports.getAllMovies = async (req, res) => {
    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }
        const snapshot = await db.collection('movies')
            .orderBy('created_at', 'desc')
            .get();

        const movies = [];
        snapshot.forEach(doc => {
            movies.push({
                id: doc.id,
                ...doc.data()
            });
        });
        res.json(movies);
    } catch (error) {
        console.error('Error fetching movies:', error);
        res.status(500).json({ error: error.message });
    }
};

// Get single movie by ID
exports.getMovieById = async (req, res) => {
    const { id } = req.params;
    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }
        const doc = await db.collection('movies').doc(id).get();

        if (!doc.exists) {
            return res.status(404).json({ error: 'Movie not found' });
        }

        res.json({
            id: doc.id,
            ...doc.data()
        });
    } catch (error) {
        console.error('Error fetching movie:', error);
        res.status(500).json({ error: error.message });
    }
};

// Create a new movie
exports.createMovie = async (req, res) => {
    const { title, description, genre, language, duration, release_date, poster_url, backdrop_url, rating } = req.body;
    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }
        const movieData = {
            title,
            description,
            genre: genre || [],
            language,
            duration: duration ? Number(duration) : null,
            release_date,
            poster_url,
            backdrop_url,
            rating: rating ? Number(rating) : 0,
            created_at: new Date().toISOString()
        };

        const docRef = await db.collection('movies').add(movieData);
        res.status(201).json({
            id: docRef.id,
            ...movieData
        });
    } catch (error) {
        console.error('Error creating movie:', error);
        res.status(400).json({ error: error.message });
    }
};

// Update movie
exports.updateMovie = async (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }
        const docRef = db.collection('movies').doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ error: 'Movie not found' });
        }

        const cleanUpdates = {};
        for (const key in updates) {
            if (updates[key] !== undefined) {
                cleanUpdates[key] = updates[key];
            }
        }

        await docRef.update(cleanUpdates);
        const updatedDoc = await docRef.get();
        res.json({
            id: updatedDoc.id,
            ...updatedDoc.data()
        });
    } catch (error) {
        console.error('Error updating movie:', error);
        res.status(400).json({ error: error.message });
    }
};

// Delete movie
exports.deleteMovie = async (req, res) => {
    const { id } = req.params;
    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }
        const docRef = db.collection('movies').doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ error: 'Movie not found' });
        }

        await docRef.delete();
        res.json({ message: 'Movie deleted successfully' });
    } catch (error) {
        console.error('Error deleting movie:', error);
        res.status(500).json({ error: error.message });
    }
};

