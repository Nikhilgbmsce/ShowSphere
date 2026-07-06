const { initializeApp, cert } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const { getAuth } = require('firebase-admin/auth');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const serviceAccountPath = path.join(__dirname, '../firebase-service-account.json');
let app = null;
let initialized = false;

try {
    if (fs.existsSync(serviceAccountPath)) {
        console.log('🔥 Initializing Firebase Admin using service account file...');
        const serviceAccount = require(serviceAccountPath);
        app = initializeApp({
            credential: cert(serviceAccount)
        });
        initialized = true;
    } else if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) {
        console.log('🔥 Initializing Firebase Admin using environment variables...');
        app = initializeApp({
            credential: cert({
                projectId: process.env.FIREBASE_PROJECT_ID,
                clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
                privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
            })
        });
        initialized = true;
    } else {
        console.warn('⚠️ Firebase configuration is missing. Please provide firebase-service-account.json or set FIREBASE_* environment variables.');
    }
} catch (error) {
    console.error('❌ Error initializing Firebase Admin:', error);
}

const db = initialized ? getFirestore(app) : null;
const auth = initialized ? getAuth(app) : null;

module.exports = { admin: app, db, auth };
