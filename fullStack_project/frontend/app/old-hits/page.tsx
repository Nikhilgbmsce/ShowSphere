'use client';

import { Footer } from '@/components/footer';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VoteButton } from '@/components/vote-button';
import { useMovieVotes } from '@/hooks/use-movie-votes';

// Classic/old hit movies
const oldHitMovies = [
  {
    id: 101,
    title: 'Sholay',
    rating: 'U',
    duration: '3h 20m',
    language: 'Hindi',
    genre: 'Action, Adventure, Western',
    image: 'https://upload.wikimedia.org/wikipedia/en/d/da/Sholay_Poster.jpg',
    rating_score: 9.5,
    booking_id: 'sholay-classic',
    votes: 12540,
    year: 1975,
  },
  {
    id: 102,
    title: 'Mughal-e-Azam',
    rating: 'U',
    duration: '3h 44m',
    language: 'Hindi',
    genre: 'Drama, History, Romance',
    image: 'https://upload.wikimedia.org/wikipedia/en/8/8e/Mughal_e_Azam.jpg',
    rating_score: 9.2,
    booking_id: 'mughal-e-azam',
    votes: 11230,
    year: 1960,
  },
  {
    id: 103,
    title: 'Pather Panchali',
    rating: 'U',
    duration: '2h 40m',
    language: 'Bengali',
    genre: 'Drama, Family',
    image: 'https://upload.wikimedia.org/wikipedia/en/4/4e/Pather_Panchali_%281955%29.jpg',
    rating_score: 9.1,
    booking_id: 'pather-panchali',
    votes: 9870,
    year: 1955,
  },
  {
    id: 104,
    title: 'Guide',
    rating: 'U',
    duration: '2h 34m',
    language: 'Hindi',
    genre: 'Drama, Romance',
    image: 'https://upload.wikimedia.org/wikipedia/en/c/cf/Guide_%281965%29.jpg',
    rating_score: 8.9,
    booking_id: 'guide-classic',
    votes: 8540,
    year: 1965,
  },
  {
    id: 105,
    title: 'Lagaan',
    rating: 'U',
    duration: '3h 44m',
    language: 'Hindi',
    genre: 'Drama, Sport',
    image: 'https://upload.wikimedia.org/wikipedia/en/0/0f/Lagaan_poster.jpg',
    rating_score: 8.8,
    booking_id: 'lagaan-classic',
    votes: 7650,
    year: 2001,
  },
  {
    id: 106,
    title: 'Hera Pheri',
    rating: 'UA',
    duration: '2h 26m',
    language: 'Hindi',
    genre: 'Comedy, Crime, Drama',
    image: 'https://upload.wikimedia.org/wikipedia/en/a/a1/Hera_Pheri.jpg',
    rating_score: 8.7,
    booking_id: 'hera-pheri',
    votes: 6890,
    year: 2000,
  },
];

function OldHitCard({ movie }: { movie: typeof oldHitMovies[0] }) {
  const { voteCount, userVoted, toggleVote } = useMovieVotes(movie.id);

  return (
    <div className="group rounded-xl overflow-hidden bg-card shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      {/* Image */}
      <div className="relative h-80 overflow-hidden bg-muted">
        <Image
          src={movie.image || "/placeholder.svg"}
          alt={movie.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300 animate-in fade-in duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Year Badge */}
        <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-bold">
          {movie.year}
        </div>

        {/* Votes Badge */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-accent text-accent-foreground px-3 py-2 rounded-full text-sm font-bold shadow-md">
          <Award className="w-4 h-4 fill-current" />
          <span>{voteCount} Votes</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-bold text-lg text-foreground line-clamp-2">{movie.title}</h3>
          <p className="text-xs text-muted-foreground mt-1">
            {movie.year} • {movie.language}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-bold">
            <Star className="w-3 h-3 fill-current" />
            <span>{movie.rating_score}</span>
          </div>
          <VoteButton movieId={movie.id} compact />
        </div>

        <Button
          onClick={(e) => {
            e.preventDefault();
            toggleVote();
          }}
          className={`w-full font-bold transition-all duration-350 ${
            userVoted
              ? 'bg-green-600 hover:bg-green-700 text-white hover:text-white'
              : 'bg-accent hover:bg-accent/90 text-accent-foreground'
          }`}
        >
          {userVoted ? '✓ Voted! (Click to Undo)' : 'Cast Your Vote'}
        </Button>
      </div>
    </div>
  );
}

export default function OldHitsPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <Award className="w-8 h-8 text-accent animate-pulse" />
            <h1 className="text-4xl font-bold text-foreground">Old Hits Voting Arena</h1>
          </div>
          <p className="text-muted-foreground">Vote for classic films that defined cinema history</p>
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {oldHitMovies.map((movie) => (
            <OldHitCard key={movie.id} movie={movie} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
