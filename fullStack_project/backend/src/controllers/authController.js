const { auth, db } = require('../firebaseAdmin');

exports.signUp = async (req, res) => {
    const { email, password, full_name, phone_number } = req.body;
    try {
        if (!auth || !db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }

        // 1. Sign up with Firebase Auth
        const userRecord = await auth.createUser({
            email,
            password,
            displayName: full_name,
        });

        // 2. Create entry in public.profiles (Firestore)
        const profile = {
            id: userRecord.uid,
            email: email,
            full_name: full_name,
            phone_number: phone_number || null,
            avatar_url: null,
            updated_at: new Date().toISOString()
        };

        await db.collection('profiles').doc(userRecord.uid).set(profile);

        res.status(201).json({ 
            message: 'User registered successfully', 
            user: {
                id: userRecord.uid,
                email: userRecord.email,
                full_name,
                phone_number
            } 
        });
    } catch (error) {
        console.error('Sign up error:', error);
        res.status(400).json({ error: error.message });
    }
};

exports.signIn = async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!auth || !db) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }

        const apiKey = process.env.FIREBASE_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ error: 'Firebase API key (FIREBASE_API_KEY) is missing in environment variables.' });
        }

        // Use Firebase Identity Toolkit REST API to verify email/password
        const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${apiKey}`;
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, returnSecureToken: true })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error?.message || 'Authentication failed');
        }

        // Fetch profile details from Firestore
        const profileDoc = await db.collection('profiles').doc(data.localId).get();
        const profileData = profileDoc.exists ? profileDoc.data() : {};

        res.json({
            message: 'Login successful',
            session: {
                access_token: data.idToken,
                refresh_token: data.refreshToken,
                expires_in: parseInt(data.expiresIn, 10),
                token_type: 'bearer',
                user: {
                    id: data.localId,
                    email: data.email
                }
            },
            user: {
                id: data.localId,
                email: data.email,
                full_name: profileData.full_name || data.displayName,
                phone_number: profileData.phone_number
            }
        });
    } catch (error) {
        console.error('Sign in error:', error);
        res.status(400).json({ error: error.message });
    }
};

exports.signOut = async (req, res) => {
    // Statless API, clients clear their local tokens
    res.json({ message: 'Signed out successfully' });
};

exports.getProfile = async (req, res) => {
    const userId = req.user.id; // populated by requireAuth middleware
    try {
        if (!db) {
            return res.status(500).json({ error: 'Firebase Firestore is not initialized' });
        }

        const profileDoc = await db.collection('profiles').doc(userId).get();
        if (!profileDoc.exists) {
            return res.status(404).json({ error: 'Profile not found' });
        }

        res.json(profileDoc.data());
    } catch (error) {
        console.error('Get profile error:', error);
        res.status(400).json({ error: error.message });
    }
};

exports.updateProfile = async (req, res) => {
    const userId = req.user.id;
    const { full_name, phone_number } = req.body;
    try {
        if (!db || !auth) {
            return res.status(500).json({ error: 'Firebase is not initialized' });
        }

        // 1. Update in Firebase Auth (for displayName)
        if (full_name) {
            await auth.updateUser(userId, {
                displayName: full_name
            });
        }

        // 2. Update profile document in Firestore
        const profileRef = db.collection('profiles').doc(userId);
        const updateData = {
            updated_at: new Date().toISOString()
        };
        if (full_name !== undefined) updateData.full_name = full_name;
        if (phone_number !== undefined) updateData.phone_number = phone_number || null;

        await profileRef.set(updateData, { merge: true });

        // Retrieve full profile
        const updatedDoc = await profileRef.get();

        res.json({
            message: 'Profile updated successfully',
            user: updatedDoc.data()
        });
    } catch (error) {
        console.error('Update profile error:', error);
        res.status(400).json({ error: error.message });
    }
};

