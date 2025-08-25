import Header from "@/components/header"
import HeroSection from "@/components/hero-section-opcao2"
import WhyChooseSection from "@/components/why-choose-section"
import ServicesSection from "@/components/services-section"
import AboutSection from "@/components/about-section"
import PartnersSection from "@/components/partners-section"
import TestimonialsSection from "@/components/testimonials-section"
import Footer from "@/components/footer"
import FloatingButton from "@/components/floating-button"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <WhyChooseSection />
      <ServicesSection />
      <AboutSection />
      <PartnersSection />
      <TestimonialsSection />
      <Footer />
      <FloatingButton/>
    </main>
  )
}
