import { Navbar } from "@/components/restaurant/navbar"
import { HeroSection } from "@/components/restaurant/hero-section"
import { AboutSection } from "@/components/restaurant/about-section"
import { MenuSection } from "@/components/restaurant/menu-section"
import { FeaturedSection } from "@/components/restaurant/featured-section"
import { GallerySection } from "@/components/restaurant/gallery-section"
import { ReservationSection } from "@/components/restaurant/reservation-section"
import { TestimonialsSection } from "@/components/restaurant/testimonials-section"
import { ContactSection } from "@/components/restaurant/contact-section"
import { Footer } from "@/components/restaurant/footer"
import { FloatingCTA } from "@/components/restaurant/floating-cta"

export default function RestaurantPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <FeaturedSection />
      <GallerySection />
      <ReservationSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <FloatingCTA />
    </main>
  )
}
