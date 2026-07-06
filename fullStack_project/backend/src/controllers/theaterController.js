const { db } = require('../firebaseAdmin');

exports.getAllTheaters = async (req, res) => {
    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }
        const snapshot = await db.collection('theaters')
            .orderBy('name', 'asc')
            .get();

        const theaters = [];
        snapshot.forEach(doc => {
            theaters.push({
                id: doc.id,
                ...doc.data()
            });
        });
        res.json(theaters);
    } catch (error) {
        console.error('Error fetching theaters:', error);
        res.status(500).json({ error: error.message });
    }
};

exports.getTheaterById = async (req, res) => {
    const { id } = req.params;
    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }
        const doc = await db.collection('theaters').doc(id).get();

        if (!doc.exists) {
            return res.status(404).json({ error: 'Theater not found' });
        }

        res.json({
            id: doc.id,
            ...doc.data()
        });
    } catch (error) {
        console.error('Error fetching theater:', error);
        res.status(500).json({ error: error.message });
    }
};

exports.createTheater = async (req, res) => {
    const { name, city, location, capacity } = req.body;
    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }
        const theaterData = {
            name,
            city,
            location,
            capacity: capacity ? Number(capacity) : 100,
            created_at: new Date().toISOString()
        };

        const docRef = await db.collection('theaters').add(theaterData);
        res.status(201).json({
            id: docRef.id,
            ...theaterData
        });
    } catch (error) {
        console.error('Error creating theater:', error);
        res.status(400).json({ error: error.message });
    }
};

exports.updateTheater = async (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }
        const docRef = db.collection('theaters').doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ error: 'Theater not found' });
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
        console.error('Error updating theater:', error);
        res.status(400).json({ error: error.message });
    }
};

exports.deleteTheater = async (req, res) => {
    const { id } = req.params;
    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }
        const docRef = db.collection('theaters').doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ error: 'Theater not found' });
        }

        await docRef.delete();
        res.json({ message: 'Theater deleted successfully' });
    } catch (error) {
        console.error('Error deleting theater:', error);
        res.status(500).json({ error: error.message });
    }
};

