"use client"

import { Star, ChevronLeft, ChevronRight, Quote, Phone } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    name: "Pedro Maldonado",
    image: "/images/testimonials/pedro-maldonado.jpg",
    text: "Excelente atendimento! O eletricista chegou no horário combinado e resolveu o problema da minha instalação elétrica rapidamente. Muito profissional e preço justo.",
    rating: 5,
  },
  {
    name: "Maria Teresa Di Mauro",
    image: "/images/testimonials/maria-teresa.jpg",
    text: "Precisei de um encanador urgente e a Premium Serviços me atendeu no mesmo dia. Serviço de qualidade e com garantia. Super recomendo!",
    rating: 5,
  },
  {
    name: "Victoria Becker",
    image: "/images/testimonials/victoria-becker.jpg",
    text: "Contratei para instalação do ar-condicionado e fiquei muito satisfeita. Equipe pontual, educada e deixou tudo limpo após o serviço.",
    rating: 5,
  },
  {
    name: "Isabella Mansor",
    image: "/images/testimonials/isabella-mansor.jpg",
    text: "Atendimento humanizado desde o primeiro contato. O técnico explicou todo o processo e o orçamento foi transparente. Voltarei a contratar!",
    rating: 5,
  },
  {
    name: "Natalia Lima",
    image: "/images/testimonials/natalia-lima.jpg",
    text: "Serviço impecável! Resolveram o problema do meu chuveiro elétrico com muita agilidade. Preço honesto e profissionais capacitados.",
    rating: 5,
  },
  {
    name: "Italo Feitosa",
    image: "/images/testimonials/italo-feitosa.jpg",
    text: "Empresa séria e confiável. Já utilizei os serviços várias vezes e sempre com excelência. Recomendo de olhos fechados!",
    rating: 5,
  },
  {
    name: "João Storari",
    image: "/images/testimonials/joao-storari.jpg",
    text: "Profissionais extremamente qualificados! Resolveram um problema complexo na minha rede elétrica com total segurança. Trabalho impecável!",
    rating: 5,
  },
  {
    name: "Lelia Marta Rossetini",
    image: "/images/testimonials/lelia-rossetini.jpg",
    text: "Atendimento excepcional do início ao fim. Orçamento justo, prazo cumprido e resultado perfeito. Indico para todos os meus conhecidos!",
    rating: 5,
  },
  {
    name: "Higor Sanches",
    image: "/images/testimonials/higor-sanches.jpg",
    text: "Equipe muito profissional e pontual. Fizeram a manutenção do meu ar-condicionado com excelência. Preço competitivo e serviço de primeira!",
    rating: 5,
  },
]

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768)
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const nextTestimonial = () => {
    const increment = isDesktop ? 3 : 1
    const maxIndex = isDesktop ? Math.max(0, testimonials.length - 3) : testimonials.length - 1
    setCurrentIndex((prev) => Math.min(prev + increment, maxIndex))
  }

  const prevTestimonial = () => {
    const decrement = isDesktop ? 3 : 1
    setCurrentIndex((prev) => Math.max(prev - decrement, 0))
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-blue-50 via-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
            <Quote className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            O QUE NOSSOS <span className="text-primary">CLIENTES DIZEM</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Atendimentos reais, avaliações verdadeiras. Confira a experiência de quem já contou com a Premium Serviços.
          </p>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-20 bg-white hover:bg-blue-50 rounded-full p-4 shadow-xl border border-gray-100 transition-all duration-300 hover:scale-110 hover:shadow-2xl group"
            aria-label="Depoimento anterior"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600 group-hover:text-blue-600 transition-colors" />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-20 bg-white hover:bg-blue-50 rounded-full p-4 shadow-xl border border-gray-100 transition-all duration-300 hover:scale-110 hover:shadow-2xl group"
            aria-label="Próximo depoimento"
          >
            <ChevronRight className="w-6 h-6 text-gray-600 group-hover:text-blue-600 transition-colors" />
          </button>

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / (isDesktop ? 3 : 1))}%)`,
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full md:w-1/3 flex-shrink-0 px-3 md:px-4">
                  <div className="bg-white rounded-xl p-6 h-full border border-gray-100 hover:border-blue-200 group">
                    <div className="flex justify-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400 mx-0.5" />
                      ))}
                    </div>

                    <p className="text-gray-700 mb-6 leading-relaxed text-center text-sm md:text-base">
                      "{testimonial.text}"
                    </p>

                    <div className="flex items-center justify-center">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden mr-3 ring-2 ring-blue-50">
                        <Image
                          src={testimonial.image || "/placeholder.svg"}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm">{testimonial.name}</h4>
                        <p className="text-xs text-blue-600">Cliente Premium</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center mt-12 space-x-3">
            {Array.from({ length: Math.ceil(testimonials.length / (isDesktop ? 3 : 1)) }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index * (isDesktop ? 3 : 1))}
                className={`transition-all duration-300 rounded-full ${
                  Math.floor(currentIndex / (isDesktop ? 3 : 1)) === index
                    ? "w-8 h-3 bg-blue-600"
                    : "w-3 h-3 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Ir para grupo ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-12 bg-white rounded-xl p-6 border border-gray-100 max-w-3xl mx-auto">
          <h3 className="text-xl font-bold text-gray-900 mb-3">Faça parte dos nossos clientes satisfeitos!</h3>
          <p className="text-base text-gray-600 mb-6">Entre em contato agora e receba seu orçamento gratuito</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] relative overflow-hidden group animate-bounce-attention"
            >
              <a
                href="https://wa.me/5517981070175?text=Olá,%20vim%20pelo%20Google,%20tenho%20interesse%20nos%20serviços%20da%20Premium"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <svg
                  className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform duration-300"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                </svg>
                ORÇAMENTO WHATSAPP
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-foreground text-foreground hover:bg-foreground hover:text-background font-bold py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300 bg-transparent"
            >
              <a href="tel:+551732116850">
                <Phone className="w-5 h-5 mr-3" />
                LIGAR AGORA
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
