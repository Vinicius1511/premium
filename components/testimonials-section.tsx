"use client"

import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"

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
            <Quote className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            O QUE NOSSOS <span className="text-blue-600">CLIENTES DIZEM</span>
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
            <a
              href="https://wa.me/5517981070175?text=Ol%C3%A1%2C%20vim%20pelo%20Google%2C%20preciso%20de%20um%20eletricista."
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg"
            >
              💬 SOLICITAR ORÇAMENTO
            </a>
            <a
              href="tel:1732116850"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg"
            >
              📞 LIGAR AGORA
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
