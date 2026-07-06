# ShowSphere Backend

Node.js Backend for ShowSphere application using Express and Supabase.

## Setup

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Environment Variables**
    Create a `.env` file in the root directory (copy from `.env.example`) and add your Supabase credentials:
    ```
    SUPABASE_URL=your_supabase_url
    SUPABASE_KEY=your_supabase_anon_key
    PORT=5000
    ```

3.  **Database Setup**
    Run the SQL commands in `schema.sql` in your Supabase SQL Editor to create the necessary tables.

4.  **Run Server**
    - Development: `npm run dev`
    - Production: `npm start`

## API Endpoints

### Auth
- `POST /api/auth/signup`
- `POST /api/auth/signin`
- `GET /api/auth/profile` (Protected)

### Movies
- `GET /api/movies`
- `GET /api/movies/:id`
- `POST /api/movies` (Protected)

### Theaters
- `GET /api/theaters`
- `POST /api/theaters` (Protected)

### Shows
- `GET /api/shows?movie_id=...&theater_id=...`
- `POST /api/shows` (Protected)

### Bookings
- `POST /api/bookings` (Protected)
- `GET /api/bookings` (Protected)
