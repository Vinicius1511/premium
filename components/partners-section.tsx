import Image from "next/image"

export default function PartnersSection() {
  const partners = [
    { name: "Liberty Seguros", logo: "/images/partners/liberty-seguros.png" },
    { name: "Tempo", logo: "/images/partners/tempo.png" },
    { name: "Tokio Marine", logo: "/images/partners/tokio-marine.png" },
    { name: "Mapfre Assistance", logo: "/images/partners/mapfre.png" },
    { name: "HDI Seguros", logo: "/images/partners/hdi-seguros.png" },
    { name: "Europ Assistance", logo: "/images/partners/europ-assistance.png" },
    { name: "Porto Seguro", logo: "/images/partners/porto-seguro.png" },
    { name: "Allianz Seguros", logo: "/images/partners/allianz.png" },
    { name: "Bradesco Seguros", logo: "/images/partners/bradesco.png" },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            GRANDES EMPRESAS CONFIAM NA PREMIUM SERVIÇOS
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Empresas de referência já escolheram a Premium Serviços pela qualidade e confiança no atendimento.
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div className="flex w-max gap-12 items-center animate-marquee pause-on-hover will-change-transform transform-gpu motion-reduce:animate-none [--marquee-duration:32s] md:[--marquee-duration:45s]">
              {/* 1ª cópia */}
              {partners.map((partner) => (
                <div key={`a-${partner.name}`} className="flex-shrink-0 flex items-center justify-center">
                  <Image
                    src={partner.logo || "/placeholder.svg"}
                    alt={`Logo ${partner.name}`}
                    width={160}
                    height={60}
                    className="max-w-[160px] max-h-[60px] object-contain transition-all duration-300"
                  />
                </div>
              ))}

              {/* 2ª cópia (idêntica) */}
              {partners.map((partner) => (
                <div key={`b-${partner.name}`} aria-hidden className="flex-shrink-0 flex items-center justify-center">
                  <Image
                    src={partner.logo || "/placeholder.svg"}
                    alt=""
                    width={160}
                    height={60}
                    className="max-w-[160px] max-h-[60px] object-contain transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Gradientes laterais */}
          <div className="absolute top-0 left-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent pointer-events-none z-10"></div>
          <div className="absolute top-0 right-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent pointer-events-none z-10"></div>
        </div>
      </div>
    </section>
  )
}