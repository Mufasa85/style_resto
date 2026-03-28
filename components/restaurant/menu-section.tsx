"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

const menuCategories = [
  {
    id: "starters",
    name: "Starters",
    items: [
      {
        name: "Garden Fresh Salad",
        description: "Mixed organic greens, cherry tomatoes, cucumber, avocado with citrus vinaigrette",
        price: "$14",
        image: "/images/dish-1.jpg",
        tags: ["Vegan", "Gluten-Free"],
      },
      {
        name: "Heirloom Tomato Bruschetta",
        description: "Grilled sourdough, fresh basil, aged balsamic, extra virgin olive oil",
        price: "$12",
        image: "/images/dish-3.jpg",
        tags: ["Vegetarian"],
      },
      {
        name: "Seasonal Soup",
        description: "Chef's daily creation using the freshest seasonal vegetables",
        price: "$10",
        image: "/images/dish-2.jpg",
        tags: ["Vegan"],
      },
    ],
  },
  {
    id: "mains",
    name: "Main Courses",
    items: [
      {
        name: "Pan-Seared Wild Salmon",
        description: "Sustainably caught salmon, quinoa pilaf, roasted vegetables, lemon herb sauce",
        price: "$32",
        image: "/images/dish-1.jpg",
        tags: ["Gluten-Free", "Signature"],
      },
      {
        name: "Organic Mushroom Risotto",
        description: "Arborio rice, wild mushroom medley, truffle oil, aged parmesan",
        price: "$26",
        image: "/images/dish-2.jpg",
        tags: ["Vegetarian"],
      },
      {
        name: "Grass-Fed Beef Tenderloin",
        description: "8oz tenderloin, roasted root vegetables, red wine reduction",
        price: "$42",
        image: "/images/dish-3.jpg",
        tags: ["Signature"],
      },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    items: [
      {
        name: "Chocolate Fondant",
        description: "Warm chocolate cake with molten center, vanilla bean ice cream, fresh berries",
        price: "$14",
        image: "/images/dish-4.jpg",
        tags: ["Signature"],
      },
      {
        name: "Seasonal Fruit Tart",
        description: "Buttery pastry, vanilla custard, fresh seasonal fruits, apricot glaze",
        price: "$12",
        image: "/images/dish-2.jpg",
        tags: ["Vegetarian"],
      },
      {
        name: "Coconut Panna Cotta",
        description: "Creamy coconut dessert, passion fruit coulis, toasted coconut flakes",
        price: "$11",
        image: "/images/dish-1.jpg",
        tags: ["Vegan", "Gluten-Free"],
      },
    ],
  },
  {
    id: "drinks",
    name: "Drinks",
    items: [
      {
        name: "Fresh Pressed Juices",
        description: "Daily selection of organic cold-pressed juices",
        price: "$8",
        image: "/images/gallery-5.jpg",
        tags: ["Organic"],
      },
      {
        name: "Signature Herbal Tea",
        description: "House blend of chamomile, lavender, and mint",
        price: "$6",
        image: "/images/gallery-2.jpg",
        tags: ["Organic"],
      },
      {
        name: "Organic Wine Selection",
        description: "Curated selection of organic and biodynamic wines",
        price: "$12+",
        image: "/images/gallery-4.jpg",
        tags: ["Organic"],
      },
    ],
  },
]

export function MenuSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-secondary/30"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-12 lg:mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="inline-block px-4 py-1 bg-secondary text-primary rounded-full text-sm font-medium mb-4">
            Our Menu
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Discover Our <span className="text-primary">Culinary</span> Delights
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Each dish is crafted with passion using the finest organic ingredients,
            bringing you a symphony of flavors that celebrate nature&apos;s bounty.
          </p>
        </div>

        {/* Menu Tabs */}
        <Tabs defaultValue="starters" className="w-full">
          <TabsList
            className={`flex flex-wrap justify-center gap-2 bg-transparent mb-10 transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            {menuCategories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="px-6 py-3 rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground bg-card text-foreground border border-border hover:border-primary transition-all"
              >
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {menuCategories.map((category) => (
            <TabsContent key={category.id} value={category.id}>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item, index) => (
                  <div
                    key={item.name}
                    className={`group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1 ${
                      isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-10"
                    }`}
                    style={{ transitionDelay: `${index * 100 + 300}ms` }}
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
                      {/* Tags */}
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                        {item.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant={tag === "Signature" ? "default" : "secondary"}
                            className={`text-xs ${
                              tag === "Signature"
                                ? "bg-accent text-accent-foreground"
                                : "bg-secondary/90 text-secondary-foreground"
                            }`}
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                          {item.name}
                        </h3>
                        <span className="text-xl font-bold text-primary whitespace-nowrap">
                          {item.price}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
