-- Create profiles table to extend auth.users
create table public.profiles (
  id uuid references auth.users not null,
  email text,
  full_name text,
  avatar_url text,
  phone_number text,
  updated_at timestamp with time zone,
  primary key (id)
);

-- Access policies for profiles
alter table public.profiles enable row level security;
create policy "Public profiles are viewable by everyone." on public.profiles for select using ( true );
create policy "Users can insert their own profile." on public.profiles for insert with check ( auth.uid() = id );
create policy "Users can update own profile." on public.profiles for update using ( auth.uid() = id );

-- Create movies table
create table public.movies (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  genre text[], -- Array of strings e.g. ['Action', 'Sci-Fi']
  language text,
  duration integer, -- in minutes
  release_date date,
  poster_url text,
  backdrop_url text,
  rating numeric default 0,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Create theaters table
create table public.theaters (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  city text not null,
  location text, -- Address
  capacity integer default 100,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Create shows table (Linking Movie + Theater + Time)
create table public.shows (
  id uuid default gen_random_uuid() primary key,
  movie_id uuid references public.movies not null,
  theater_id uuid references public.theaters not null,
  start_time timestamp with time zone not null,
  price numeric not null,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Create bookings table
create table public.bookings (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  show_id uuid references public.shows not null,
  seat_numbers text[], -- Array of seat labels e.g. ['A1', 'A2']
  total_price numeric not null,
  status text default 'confirmed', -- confirmed, cancelled
  booking_date timestamp with time zone default timezone('utc'::text, now())
);

-- RLS Policies (Basic examples)
alter table public.bookings enable row level security;
create policy "Users can view own bookings" on public.bookings for select using ( auth.uid() = user_id );
create policy "Users can create bookings" on public.bookings for insert with check ( auth.uid() = user_id );
