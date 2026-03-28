"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Star } from "lucide-react"

const featuredDishes = [
  {
    name: "Herb-Crusted Salmon",
    description: "Our signature wild-caught salmon with a delicate herb crust, served on a bed of organic vegetables",
    image: "/images/dish-1.jpg",
    rating: 4.9,
    reviews: 234,
  },
  {
    name: "Truffle Mushroom Pasta",
    description: "Handmade pasta tossed with forest mushrooms, truffle oil, and aged Parmigiano-Reggiano",
    image: "/images/dish-2.jpg",
    rating: 4.8,
    reviews: 189,
  },
  {
    name: "Garden Harvest Bowl",
    description: "A vibrant bowl of seasonal vegetables, ancient grains, and our signature green goddess dressing",
    image: "/images/dish-3.jpg",
    rating: 4.9,
    reviews: 312,
  },
]

export function FeaturedSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-32 bg-background relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-12 lg:mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="inline-block px-4 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
            Chef&apos;s Favorites
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Signature <span className="text-primary">Creations</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Experience our most beloved dishes, each one a testament to our
            commitment to fresh, organic ingredients and culinary excellence.
          </p>
        </div>

        {/* Featured Dishes Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {featuredDishes.map((dish, index) => (
            <div
              key={dish.name}
              className={`group relative transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-neutral/90 via-dark-neutral/40 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1 px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{dish.rating}</span>
                    </div>
                    <span className="text-sm text-white/80">
                      ({dish.reviews} reviews)
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {dish.name}
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    {dish.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
