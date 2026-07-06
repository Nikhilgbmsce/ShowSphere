const { createClient } = require('@supabase/supabase-js');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

console.log('Testing connection to:', supabaseUrl);

if (!supabaseUrl || !supabaseKey) {
    console.error('Error: SUPABASE_URL or SUPABASE_KEY is missing in .env');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
    try {
        // Try to fetch one row from a likely empty or existing table, or just use a system query if possible.
        // 'movies' is a table we defined. Even if empty, it should not error if connection is good.
        // If table doesn't exist, we'll know schema isn't run.
        const { data, error } = await supabase.from('movies').select('count', { count: 'exact', head: true });

        if (error) {
            console.error('Connection failed or query error:', error.message);
            console.error('Details:', error);
        } else {
            console.log('✅ Connection Successful!');
            console.log('Successfully connected to Supabase and accessed the "movies" table.');
        }
    } catch (err) {
        console.error('Unexpected error:', err.message);
    }
}

testConnection();
