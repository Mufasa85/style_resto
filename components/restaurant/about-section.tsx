"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Leaf, Heart, Award, Users } from "lucide-react"

const stats = [
  { icon: Leaf, value: "100%", label: "Organic Ingredients" },
  { icon: Heart, value: "15+", label: "Years of Passion" },
  { icon: Award, value: "50+", label: "Awards Won" },
  { icon: Users, value: "10K+", label: "Happy Guests" },
]

export function AboutSection() {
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
      id="about"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-background"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/chef.jpg"
                alt="Our Executive Chef"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-secondary rounded-2xl -z-10" />
            
            {/* Chef Card */}
            <div className="absolute bottom-6 left-6 right-6 bg-card/95 backdrop-blur-md rounded-xl p-4 shadow-xl">
              <p className="font-serif text-lg font-semibold text-foreground">
                Chef Marcus Green
              </p>
              <p className="text-sm text-muted-foreground">
                Executive Chef & Founder
              </p>
            </div>
          </div>

          {/* Content Side */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            <span className="inline-block px-4 py-1 bg-secondary text-primary rounded-full text-sm font-medium mb-4">
              Our Story
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              A Passion for{" "}
              <span className="text-primary">Fresh & Organic</span> Cuisine
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Founded in 2009, Verde Kitchen began with a simple vision: to
              create a dining experience that celebrates the pure, unadulterated
              flavors of nature. Our commitment to organic, locally-sourced
              ingredients has remained unwavering since day one.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Every dish that leaves our kitchen tells a story of sustainable
              farming, artisanal craftsmanship, and culinary innovation. We
              believe that great food should not only taste exceptional but also
              contribute positively to our planet and community.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`text-center p-4 rounded-xl bg-secondary/50 transition-all duration-500 hover:bg-secondary hover:scale-105`}
                  style={{ transitionDelay: `${index * 100 + 400}ms` }}
                >
                  <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="font-serif text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
