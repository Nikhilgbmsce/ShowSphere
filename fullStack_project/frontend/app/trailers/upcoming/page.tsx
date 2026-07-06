"use client"

import { Footer } from "@/components/footer"
import Image from "next/image"
import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Play, Calendar, Bell } from 'lucide-react'
import { TrailerModal } from "@/components/trailer-modal"

const upcomingMovies = [
  {
    id: 1,
    title: "Kantara Chapter-1",
    image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-MS4xTSBMaWtlcw%3D%3D,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00354858-ybdqvpgqmh-portrait.jpg",
    releaseDate: "2025-02-15",
    youtubeVideoId: "nb_fFj_0rq8",
    director: "Rishab Shetty",
    cast: "Rishab Shetty",
  },
  {
    id: 2,
    title: "Pushpa 2: The Rule",
    image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS42LzEwICA0NjBLIFZvdGVz,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00356724-fkjwbqcnbp-portrait.jpg",
    releaseDate: "2024-12-06",
    youtubeVideoId: "1kVK0MZlbI4",
    director: "Sukumar",
    cast: "Allu Arjun, Rashmika Mandanna, Fahadh Faasil",
  },
  {
    id: 3,
    title: "Thamma",
    image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC40LzEwICA1Ni41SyBWb3RlcyxlLWNyaXNwLWxvZ28ucG5nLGx4LTI0LGx5LTYxNSx3LTI5LGwtZW5kOmwtdGV4dCxpZS04LjQvMTAgIDU2LjVLIFZvdGVz,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00311673-pjuqvjhxzg-portrait.jpg",
    releaseDate: "2024-12-20",
    youtubeVideoId: "KVnheXywIbY",
    director: "Aditya Sarpotdar",
    cast: "Ayushmann Khurrana, Rashmika Mandanna",
  },
  {
    id: 4,
    title: "Kaantha",
    image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@like_202006280402.png,lx-24,ly-617,w-29,l-end:l-text,ie-MTMuOEsgTGlrZXM%3D,co-FFFFFF,ff-Roboto,fs-29,lx-70,ly-644,pa-8_0_0_0,l-end/et00409886-kfqgdmhcfr-portrait.jpg",
    releaseDate: "2025-11-22",
    youtubeVideoId: "3n5u-zWC4mY",
    director: "Selvaraghavan",
    cast: "Dulquer Salmaan",
  },
]

export default function UpcomingTrailersPage() {
  const [selectedTrailer, setSelectedTrailer] = useState<(typeof upcomingMovies)[0] | null>(null)
  const [notifiedMovies, setNotifiedMovies] = useState<number[]>([])

  const daysUntilRelease = (releaseDate: string) => {
    const release = new Date(releaseDate)
    const today = new Date()
    const diff = release.getTime() - today.getTime()
    return Math.ceil(diff / (1000 * 60 * 60 * 24))
  }

  const handleNotifyMe = (movieId: number) => {
    setNotifiedMovies([...notifiedMovies, movieId])
    setTimeout(() => {
      setNotifiedMovies(notifiedMovies.filter(id => id !== movieId))
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-background">

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary/20 to-accent/20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Upcoming Movie Trailers</h1>
          <p className="text-lg text-muted-foreground">
            Watch the latest trailers for upcoming blockbuster releases and don't miss any major premiere.
          </p>
        </div>
      </div>

      {/* Trailers Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {upcomingMovies.map((movie) => {
            const days = daysUntilRelease(movie.releaseDate)
            const isNotified = notifiedMovies.includes(movie.id)

            return (
              <div key={movie.id} className="bg-card rounded-xl overflow-hidden border border-border hover:border-accent transition-all duration-300 shadow-lg hover:shadow-xl">
                {/* Poster Image */}
                <div className="relative h-80 overflow-hidden bg-muted group cursor-pointer">
                  <Image
                    src={movie.image || "/placeholder.svg"}
                    alt={movie.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all flex items-center justify-center">
                    <button
                      onClick={() => setSelectedTrailer(movie)}
                      className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center hover:bg-accent/90 transition-colors transform group-hover:scale-110"
                    >
                      <Play className="w-8 h-8 fill-current" />
                    </button>
                  </div>

                  {/* Release Countdown Badge */}
                  <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-2 rounded-lg font-bold text-sm">
                    {days} days
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{movie.title}</h3>
                    <p className="text-sm text-muted-foreground mb-1">
                      <span className="font-semibold">Director:</span> {movie.director}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-semibold">Cast:</span> {movie.cast}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Calendar className="w-4 h-4" />
                    {new Date(movie.releaseDate).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button
                      onClick={() => setSelectedTrailer(movie)}
                      className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-bold"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Watch Trailer
                    </Button>
                    <Button
                      onClick={() => handleNotifyMe(movie.id)}
                      variant="outline"
                      className="flex-1"
                      disabled={isNotified}
                    >
                      <Bell className="w-4 h-4 mr-2" />
                      {isNotified ? "Notified!" : "Notify Me"}
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Trailer Modal */}
      {selectedTrailer && (
        <TrailerModal
          isOpen={!!selectedTrailer}
          onClose={() => setSelectedTrailer(null)}
          movieTitle={selectedTrailer.title}
          youtubeVideoId={selectedTrailer.youtubeVideoId}
        />
      )}

      <Footer />
    </div>
  )
}
