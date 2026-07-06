const { auth } = require('../firebaseAdmin');

exports.requireAuth = async (req, res, next) => {
    // Get token from header: "Authorization: Bearer <token>"
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ error: 'Authorization header missing' });
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Token missing' });
    }

    try {
        if (!auth) {
            return res.status(500).json({ error: 'Firebase Auth is not initialized' });
        }
        const decodedToken = await auth.verifyIdToken(token);

        if (!decodedToken) {
            return res.status(401).json({ error: 'Invalid or expired token' });
        }

        // Attach user to request object (matching Supabase structure: id and email)
        req.user = {
            id: decodedToken.uid,
            email: decodedToken.email
        };
        next();
    } catch (error) {
        console.error('Auth middleware token verification error:', error);
        res.status(401).json({ error: 'Not authorized' });
    }
};

