const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const BASE_URL = 'http://localhost:5000/api';

async function testEndpoint(method, endpoint, data = null, token = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json',
        },
    };

    if (token) {
        options.headers['Authorization'] = `Bearer ${token}`;
    }

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(`${BASE_URL}${endpoint}`, options);
        const result = await response.json();
        return { status: response.status, data: result };
    } catch (error) {
        return { status: 'ERROR', error: error.message };
    }
}

async function runTests() {
    console.log('🧪 Starting API Endpoint Tests...\n');

    // Test 1: Get all movies
    console.log('1️⃣ Testing GET /api/movies');
    const moviesResult = await testEndpoint('GET', '/movies');
    console.log(`   Status: ${moviesResult.status}`);
    console.log(`   Response:`, moviesResult.data);
    console.log('');

    // Test 2: Get all theaters
    console.log('2️⃣ Testing GET /api/theaters');
    const theatersResult = await testEndpoint('GET', '/theaters');
    console.log(`   Status: ${theatersResult.status}`);
    console.log(`   Response:`, theatersResult.data);
    console.log('');

    // Test 3: Get all shows
    console.log('3️⃣ Testing GET /api/shows');
    const showsResult = await testEndpoint('GET', '/shows');
    console.log(`   Status: ${showsResult.status}`);
    console.log(`   Response:`, showsResult.data);
    console.log('');

    // Test 4: Test signup (will fail if user exists, that's ok)
    console.log('4️⃣ Testing POST /api/auth/signup');
    const signupData = {
        email: 'test@showsphere.com',
        password: 'testpass123',
        full_name: 'Test User',
        phone_number: '1234567890'
    };
    const signupResult = await testEndpoint('POST', '/auth/signup', signupData);
    console.log(`   Status: ${signupResult.status}`);
    console.log(`   Response:`, signupResult.data);
    console.log('');

    // Test 5: Test signin
    console.log('5️⃣ Testing POST /api/auth/signin');
    const signinData = {
        email: 'test@showsphere.com',
        password: 'testpass123'
    };
    const signinResult = await testEndpoint('POST', '/auth/signin', signinData);
    console.log(`   Status: ${signinResult.status}`);
    console.log(`   Response:`, signinResult.data);
    console.log('');

    console.log('✅ API Testing Complete!\n');
}

runTests();
