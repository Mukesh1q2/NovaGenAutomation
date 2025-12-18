import HeroCarousel from '@/components/sections/HeroCarousel'
import ServicesSection from '@/components/sections/ServicesSection'
import AboutSection from '@/components/sections/AboutSection'
import ServiceCardsSection from '@/components/sections/ServiceCardsSection'
import TeamSection from '@/components/sections/TeamSection'
import VisionSection from '@/components/sections/VisionSection'
import BlogSection from '@/components/sections/BlogSection'
import ErrorBoundary from '@/components/ErrorBoundary'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Marquee Section */}
      <div className="bg-gradient-to-r from-primary via-primary/90 to-primary text-primary-foreground py-3 overflow-hidden shadow-md">
        <div className="animate-marquee whitespace-nowrap">
          <span className="text-sm font-semibold tracking-wide">
            ✨ Authorised channel partner of M/s Danfoss Industries & M/s Siemens ltd. 🏆
          </span>
        </div>
      </div>

      {/* Hero Carousel */}
      <div className="animate-fade-in">
        <ErrorBoundary>
          <HeroCarousel />
        </ErrorBoundary>
      </div>

      {/* Services Section */}
      <div className="animate-fade-in-up">
        <ErrorBoundary>
          <ServicesSection />
        </ErrorBoundary>
      </div>

      {/* About Section */}
      <div className="animate-fade-in-up animation-delay-200">
        <ErrorBoundary>
          <AboutSection />
        </ErrorBoundary>
      </div>

      {/* Service Cards Section */}
      <div className="animate-fade-in-up animation-delay-400">
        <ErrorBoundary>
          <ServiceCardsSection />
        </ErrorBoundary>
      </div>

      {/* Team Section */}
      <div className="animate-fade-in-up animation-delay-200">
        <ErrorBoundary>
          <TeamSection />
        </ErrorBoundary>
      </div>

      {/* Vision & Mission Section */}
      <div className="animate-fade-in-up animation-delay-400">
        <ErrorBoundary>
          <VisionSection />
        </ErrorBoundary>
      </div>

      {/* Blog Section */}
      <div className="animate-fade-in-up animation-delay-600">
        <ErrorBoundary>
          <BlogSection />
        </ErrorBoundary>
      </div>
    </div>
  )
}
