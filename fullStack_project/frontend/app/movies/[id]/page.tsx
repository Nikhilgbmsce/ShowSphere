"use client"

import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Play, Share2, ThumbsUp, Loader2, User } from 'lucide-react'
import { TrailerModal } from '@/components/trailer-modal'
import { useState, useEffect } from 'react'
import { Footer } from '@/components/footer'
import { moviesApi } from '@/lib/api'

// Cast Data Store
const castDatabase: Record<string, { name: string; role: string; image: string }[]> = {
    "1": [ // Kalki
        { name: "Prabhas", role: "Bhairava", image: "https://assets-in.bmscdn.com/iedb/artist/images/website/poster/large/prabhas-1708-1686915417.jpg" },
        { name: "Deepika Padukone", role: "Sum-80", image: "https://assets-in.bmscdn.com/iedb/artist/images/website/poster/large/deepika-padukone-2822-12-09-2017-06-31-43.jpg" },
        { name: "Amitabh Bachchan", role: "Ashwatthama", image: "https://assets-in.bmscdn.com/iedb/artist/images/website/poster/large/amitabh-bachchan-138-12-09-2017-02-17-38.jpg" },
        { name: "Kamal Haasan", role: "Supreme Yaskin", image: "https://assets-in.bmscdn.com/iedb/artist/images/website/poster/large/kamal-haasan-2886-24-03-2017-17-54-38.jpg" },
        { name: "Disha Patani", role: "Roxie", image: "https://assets-in.bmscdn.com/iedb/artist/images/website/poster/large/disha-patani-1061408-1714379022.jpg" }
    ],
    "2": [ // Oppenheimer
        { name: "Cillian Murphy", role: "J. Robert Oppenheimer", image: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Cillian_Murphy_Press_Conference_The_Party_Berlinale_2017_02cr.jpg" },
        { name: "Emily Blunt", role: "Katherine Oppenheimer", image: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Emily_Blunt_SAG_Awards_2019.png" },
        { name: "Matt Damon", role: "Leslie Groves", image: "https://upload.wikimedia.org/wikipedia/commons/8/82/Damon_Matt_2009_Venice_Film_Festival.jpg" },
        { name: "Robert Downey Jr.", role: "Lewis Strauss", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Robert_Downey_Jr_2014_Comic_Con_%28cropped%29.jpg/800px-Robert_Downey_Jr_2014_Comic_Con_%28cropped%29.jpg" }
    ],
    "3": [ // Jawan
        { name: "Shah Rukh Khan", role: "Vikram Rathore / Azad", image: "https://assets-in.bmscdn.com/iedb/artist/images/website/poster/large/shah-rukh-khan-2092-12-09-2017-02-10-43.jpg" },
        { name: "Nayanthara", role: "Narmada Rai", image: "https://assets-in.bmscdn.com/iedb/artist/images/website/poster/large/nayanthara-5254-19-09-2017-04-12-32.jpg" },
        { name: "Vijay Sethupathi", role: "Kaalie Gaikwad", image: "https://assets-in.bmscdn.com/iedb/artist/images/website/poster/large/vijay-sethupathi-32355-16-09-2017-05-37-37.jpg" }
    ]
}

// Fallback Mock Data for Demo items
const movieDatabase: any = {
    "1": {
        id: "1",
        title: "Kalki 2898 AD",
        backgroundImage: "https://assets-in.bmscdn.com/promotions/cms/creatives/1717054668508_kalki2898adweb.jpg",
        posterImage: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/kalki-2898-ad-et00352941-1718275859.jpg",
        rating: "8.8/10",
        voteCount: "675.3K Votes",
        interestCount: "1.4M+ are interested",
        duration: "3h 1m",
        genre: ["Action", "Sci-Fi", "Thriller"],
        certification: "UA",
        releaseDate: "27 Jun, 2024",
        language: ["Telugu", "Hindi", "Tamil", "Kannada", "Malayalam"],
        formats: ["2D", "3D", "IMAX 3D"],
        description: "A modern-day avatar of Vishnu, a Hindu god, who is believed to have descended to earth to protect the world from evil forces.",
        trailerId: "kQz-7l35F1I"
    },
    "2": {
        id: "2",
        title: "Oppenheimer",
        backgroundImage: "https://assets-in.bmscdn.com/promotions/cms/creatives/1690628905918_web.jpg",
        posterImage: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/oppenheimer-et00347867-1690628905.jpg",
        rating: "9.1/10",
        voteCount: "450K Votes",
        interestCount: "900K+ are interested",
        duration: "3h 0m",
        genre: ["Biography", "Drama", "History"],
        certification: "A",
        releaseDate: "21 Jul, 2023",
        language: ["English", "Hindi"],
        formats: ["2D", "IMAX 2D"],
        description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
        trailerId: "uYPbbksJxIg"
    },
    "3": {
        id: "3",
        title: "Jawan",
        backgroundImage: "https://assets-in.bmscdn.com/promotions/cms/creatives/1692875161616_jawan1240x300.jpg",
        posterImage: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/jawan-et00330424-1693892482.jpg",
        rating: "8.5/10",
        voteCount: "1M+ Votes",
        interestCount: "2M+ are interested",
        duration: "2h 49m",
        genre: ["Action", "Thriller"],
        certification: "UA",
        releaseDate: "7 Sep, 2023",
        language: ["Hindi", "Telugu", "Tamil"],
        formats: ["2D", "IMAX 2D"],
        description: "A high-octane action thriller which outlines the emotional journey of a man who is set to rectify the wrongs in the society.",
        trailerId: "COv52Qyctws"
    },
    "4": {
        id: "4",
        title: "Throwback 2025",
        backgroundImage: "https://assets-in.bmscdn.com/promotions/cms/creatives/1702976873541_throwback2023web.jpg",
        posterImage: "https://assets-in.bmscdn.com/promotions/cms/creatives/1702976873541_throwback2023web.jpg",
        rating: "N/A",
        voteCount: "N/A",
        interestCount: "N/A",
        duration: "N/A",
        genre: ["Event"],
        certification: "U",
        releaseDate: "2025",
        language: ["English"],
        formats: ["2D"],
        description: "Throwback 2025 Event.",
        trailerId: ""
    }
}

export default function MovieDetailsPage() {
    const params = useParams()
    const router = useRouter()
    const id = params.id as string
    const [isTrailerOpen, setIsTrailerOpen] = useState(false)
    const [movie, setMovie] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    // Determine cast: Use specific cast if available, else null (or generic placeholder later)
    const specificCast = castDatabase[id]

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                if (movieDatabase[id]) {
                    setMovie(movieDatabase[id])
                    setLoading(false)
                    return
                }

                const data = await moviesApi.getById(id)
                setMovie({
                    id: data.id,
                    title: data.title,
                    backgroundImage: data.backdrop_url || data.poster_url,
                    posterImage: data.poster_url,
                    rating: (data.rating || 0) + "/10",
                    voteCount: "1K+ Votes",
                    interestCount: "5K+ are interested",
                    duration: (data.duration ? `${Math.floor(data.duration / 60)}h ${data.duration % 60}m` : "N/A"),
                    genre: Array.isArray(data.genre) ? data.genre : [data.genre || "Drama"],
                    certification: "UA",
                    releaseDate: data.release_date || "Coming Soon",
                    language: [data.language || "English"],
                    formats: ["2D"],
                    description: data.description || "No description available.",
                    trailerId: data.trailer_id || ""
                })
            } catch (error) {
                console.error("Failed to fetch movie", error)
                if (id === '0' || !id) {
                    setMovie({
                        id: "0",
                        title: "Avatar: Fire and Ash",
                        backgroundImage: "https://assets-in.bmscdn.com/promotions/cms/creatives/1693561351496_motogp_desktop.jpg",
                        posterImage: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/avatar-the-way-of-water-et00037264-1670850720.jpg",
                        rating: "8/10",
                        interestCount: "1.4M+ are interested",
                        duration: "3h 17m",
                        genre: ["Action", "Adventure"],
                        certification: "UA16+",
                        releaseDate: "19 Dec, 2025",
                        language: ["English"],
                        formats: ["2D", "3D"],
                        description: "The biggest film in the world...",
                        trailerId: ""
                    })
                }
            } finally {
                setLoading(false)
            }
        }

        fetchMovie()
    }, [id])


    if (loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
            </div>
        )
    }

    if (!movie) {
        return <div className="min-h-screen bg-background flex items-center justify-center text-white">Movie not found</div>
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section / Backdrop */}
            <div
                className="relative w-full h-[480px] md:h-[550px]"
                style={{
                    backgroundImage: `linear-gradient(90deg, #1A1A1A 24.97%, #1A1A1A 38.3%, rgba(26, 26, 26, 0.0409746) 97.47%, #1A1A1A 100%), url('${movie.backgroundImage}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center right',
                }}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
                    <div className="flex flex-col md:flex-row gap-8 items-start w-full mt-8 md:mt-0">
                        {/* Poster Image */}
                        <div className="relative shrink-0 w-[260px] md:w-[280px] rounded-lg overflow-hidden shadow-2xl z-10">
                            <img src={movie.posterImage} alt={movie.title} className="w-full h-auto object-cover" />
                            {movie.trailerId && (
                                <div
                                    className="absolute bottom-0 w-full bg-black/60 backdrop-blur-sm py-2 text-center cursor-pointer hover:bg-black/80 transition-colors flex items-center justify-center gap-2 text-white font-medium text-sm"
                                    onClick={() => setIsTrailerOpen(true)}
                                >
                                    <Play className="w-4 h-4 fill-white" /> Trailers
                                </div>
                            )}
                        </div>

                        {/* Movie Details */}
                        <div className="flex-1 text-white z-10 pt-4">
                            <h1 className="text-3xl md:text-5xl font-bold mb-4">{movie.title}</h1>

                            {/* Interest / Rating Block */}
                            <div className="flex items-center gap-4 mb-6 bg-secondary/20 p-4 rounded-xl backdrop-blur-sm border border-white/10 max-w-xl">
                                <div className="flex items-center gap-3">
                                    <ThumbsUp className="w-6 h-6 text-green-500 fill-green-500" />
                                    <div>
                                        <div className="font-bold text-lg leading-tight">{movie.interestCount}</div>
                                        <div className="text-xs text-gray-300">Are you interested in watching this movie?</div>
                                    </div>
                                </div>
                                <Button variant="secondary" size="sm" className="ml-auto bg-white text-black hover:bg-gray-200">
                                    I&apos;m interested
                                </Button>
                            </div>

                            {/* Metadata */}
                            <div className="flex flex-wrap items-center gap-2 mb-4">
                                <Badge variant="outline" className="text-foreground bg-white/20 border-0 hover:bg-white/30 text-xs px-2 py-0.5">{movie.formats.join(", ")}</Badge>
                                <Badge variant="outline" className="text-foreground bg-white/20 border-0 hover:bg-white/30 text-xs px-2 py-0.5">{movie.language.join(", ")}</Badge>
                            </div>

                            <div className="text-base font-medium mb-8 text-gray-200">
                                {movie.duration} • {movie.genre.join(", ")} • {movie.certification} • {movie.releaseDate}
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex items-center gap-4">
                                <Button
                                    className="bg-red-500 hover:bg-red-600 text-white font-bold px-10 py-6 text-lg rounded-lg shadow-lg shadow-red-500/20"
                                    onClick={() => router.push(`/booking?movie_id=${movie.id}`)}
                                >
                                    Book tickets
                                </Button>
                                <Button variant="ghost" className="text-white hover:bg-white/10 gap-2 h-14 px-6 text-lg font-medium border border-white/20 rounded-lg">
                                    <Share2 className="w-5 h-5" /> Share
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* About Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h2 className="text-2xl font-bold text-foreground mb-4">About the movie</h2>
                <p className="text-muted-foreground leading-relaxed text-lg max-w-4xl">
                    {movie.description}
                </p>

                <div className="my-8 border-t border-border"></div>

                <h2 className="text-2xl font-bold text-foreground mb-4">Cast</h2>
                {specificCast ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {specificCast.map((actor, index) => (
                            <div key={index} className="text-center">
                                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-2 shadow-md hover:scale-105 transition-transform">
                                    <img src={actor.image} alt={actor.name} className="w-full h-full object-cover" />
                                </div>
                                <h3 className="font-semibold text-foreground text-sm">{actor.name}</h3>
                                <p className="text-xs text-muted-foreground">as {actor.role}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 opacity-70">
                        {/* Generic Placeholder for unknown movies */}
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="text-center">
                                <div className="w-24 h-24 mx-auto rounded-full bg-secondary/30 flex items-center justify-center mb-2">
                                    <User className="w-10 h-10 text-muted-foreground" />
                                </div>
                                <h3 className="font-semibold text-foreground text-sm">Artist {i}</h3>
                                <p className="text-xs text-muted-foreground">Cast Member</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <TrailerModal
                isOpen={isTrailerOpen}
                onClose={() => setIsTrailerOpen(false)}
                movieTitle={movie.title}
                youtubeVideoId={movie.trailerId}
            />

            <Footer />
        </div>
    )
}
