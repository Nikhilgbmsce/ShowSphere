"use client"

import Image from "next/image"
import { ChevronRight, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useCity } from "@/context/city-context"
import { useMemo } from "react"

const allActivities = [
  // Delhi
  {
    id: 1,
    title: "E-O-D Adventure Park",
    image: "https://delhisnap.com/wp-content/uploads/2023/03/E-O-D-Adventure-Park-DelhiSnap-1024x576.jpg",
    category: "Adventure",
    price: "₹399",
    discount: "20% off",
    visitors: "5000+",
    location: "Delhi",
  },
  {
    id: 7,
    title: "Delhi Gliding Club Flight",
    image: "https://tse1.mm.bing.net/th/id/OIP.oA7Q15eJ9jG5B4Bq7v1_oAHaE8?rs=1&pid=ImgDetMain",
    category: "Sports",
    price: "₹1,999",
    discount: "10% off",
    visitors: "1200+",
    location: "Delhi",
  },
  {
    id: 8,
    title: "National Gallery of Modern Art Tour",
    image: "https://tse3.mm.bing.net/th/id/OIP.U3H92797v997gW-3qg6eEgHaE8?rs=1&pid=ImgDetMain",
    category: "Arts",
    price: "₹150",
    discount: "15% off",
    visitors: "8000+",
    location: "Delhi",
  },

  // Mumbai
  {
    id: 3,
    title: "Museum of Illusions Powai",
    image: "https://moijoburg.co.za/wp-content/uploads/2024/07/image-press-release-post-joburg-SA-museum-of-illusions-opens-in-johannesburg-2080x1170-1.jpg",
    category: "Arts",
    price: "₹649",
    discount: "20% off",
    visitors: "4100+",
    location: "Mumbai",
  },
  {
    id: 9,
    title: "Hakone Go Karting Powai",
    image: "https://tse2.mm.bing.net/th/id/OIP._yY7W7i5q7G6W8-qg6eEgHaE7?rs=1&pid=ImgDetMain",
    category: "Sports",
    price: "₹450",
    discount: "15% off",
    visitors: "6200+",
    location: "Mumbai",
  },

  // Bangalore
  {
    id: 4,
    title: "Boulderbox Climbing Indoor Arena",
    image: "https://assets-global.website-files.com/5af93e3da9b84e47adb89ae6/5d0f15d463d73b0a429d17d1_BB-ClimbingDramatic1_PC-NishantShukla.jpg",
    category: "Adventure",
    price: "₹800",
    discount: "20% off",
    visitors: "2800+",
    location: "Bangalore",
  },
  {
    id: 11,
    title: "Play Arena Sports Center Sarjapur",
    image: "https://tse4.mm.bing.net/th/id/OIP.LLy0_MH9IGCi1IyTtzwZOQHaFH?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "Sports",
    price: "₹300",
    discount: "15% off",
    visitors: "7500+",
    location: "Bangalore",
  },

  // Goa
  {
    id: 2,
    title: "Turbo Track Go Karting Anjuna",
    image: "https://tse3.mm.bing.net/th/id/OIP.U60Fk6imPjRhHS2vMxndSwHaE6?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "Sports",
    price: "₹699",
    discount: "20% off",
    visitors: "3200+",
    location: "Goa",
  },
  {
    id: 13,
    title: "Grand Island Scuba Diving & Snorkeling",
    image: "https://tse1.mm.bing.net/th/id/OIP.oA7Q15eJ9jG5B4Bq7v1_oAHaE8?rs=1&pid=ImgDetMain",
    category: "Adventure",
    price: "₹1,799",
    discount: "30% off",
    visitors: "4800+",
    location: "Goa",
  },

  // Gurugram
  {
    id: 15,
    title: "SkyJumper Trampoline Park Gurgaon",
    image: "https://delhisnap.com/wp-content/uploads/2023/03/E-O-D-Adventure-Park-DelhiSnap-1024x576.jpg",
    category: "Adventure",
    price: "₹600",
    discount: "15% off",
    visitors: "5400+",
    location: "Gurugram",
  },
  {
    id: 16,
    title: "iSKATE Ice Skating & Cafe Ambience",
    image: "https://tse3.mm.bing.net/th/id/OIP.U60Fk6imPjRhHS2vMxndSwHaE6?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "Sports",
    price: "₹700",
    discount: "10% off",
    visitors: "4200+",
    location: "Gurugram",
  }
]

export function UpcomingEvents() {
  const { selectedCity } = useCity()

  const filteredActivities = useMemo(() => {
    return allActivities.filter((act) => act.location === selectedCity).slice(0, 4)
  }, [selectedCity])

  if (filteredActivities.length === 0) {
    return null; // Don't show the section if no activities for the city
  }

  return (
    <section className="py-16 bg-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Offers on Activities in {selectedCity}</h2>
          <Link href="/activities" className="text-accent hover:text-accent/80 font-semibold flex items-center gap-1">
            View All <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredActivities.map((event) => (
            <div
              key={event.id}
              className="group rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-56 w-full overflow-hidden bg-muted">
                <Image
                  src={event.image || "/placeholder.svg"}
                  alt={event.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Discount Badge */}
                <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                  <Zap className="w-4 h-4" />
                  {event.discount}
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <p className="text-xs text-accent font-bold mb-2">{event.category}</p>
                <h3 className="font-bold text-foreground text-lg mb-2 line-clamp-2">{event.title}</h3>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-muted-foreground">{event.visitors} visitors</span>
                  <span className="font-bold text-accent">{event.price}</span>
                </div>
                <Link href="/activities" className="w-full">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg">
                    Book Now
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
