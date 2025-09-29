import { Phone, Shield, Clock, MapPin } from "lucide-react"
import Image from "next/image"

export default function HeroSectionOpcao2() {
  return (
    <section id="hero" className="relative bg-gradient-to-br from-slate-50 to-blue-50 py-12 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Conteúdo Principal */}
          <div className="text-center lg:text-left">
            {/* Badge de Credibilidade */}
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              Mais de 25 anos de experiência
            </div>

            {/* Headline Principal */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              <span className="text-blue-600">Premium Serviços</span> –{" "}
              <span className="block lg:inline">Confiança e qualidade</span>{" "}
              <span className="block lg:inline">em cada atendimento</span>
            </h1>

            <div className="lg:hidden mb-6">
              <div className="relative h-[180px] w-[320px] mx-auto rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/images/eletricista-profissional.jpg"
                  alt="Eletricista profissional da Premium Serviços"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Descrição */}
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Com mais de 25 anos de experiência no mercado, a Premium Serviços é referência em soluções residenciais e
              prediais em São José do Rio Preto e região. Reconhecida por grandes empresas e milhares de clientes,
              entregamos segurança, agilidade e garantia em cada serviço.
            </p>

            <div className="grid grid-cols-3 gap-2 mb-8 max-w-md mx-auto lg:mx-0">
              <div className="flex flex-col items-center gap-2 bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Shield className="w-4 h-4 text-green-600" />
                </div>
                <div className="text-center">
                  <div className="text-sm font-semibold text-gray-900">Garantia</div>
                  <div className="text-xs text-gray-600">de Serviço</div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-2 bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-center">
                  <div className="text-sm font-semibold text-gray-900">Próximo</div>
                  <div className="text-xs text-gray-600">de Você</div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-2 bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                  <Clock className="w-4 h-4 text-orange-600" />
                </div>
                <div className="text-center">
                  <div className="text-sm font-semibold text-gray-900">Orçamento</div>
                  <div className="text-xs text-gray-600">Rápido</div>
                </div>
              </div>
            </div>

            {/* Botões CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="https://wa.me/5517981070175?text=Olá,%20vim%20pelo%20Google,%20tenho%20interesse%20nos%20serviços%20da%20Premium"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl animate-bounce-attention hover:animate-none"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <div className="relative flex items-center justify-center gap-3">
                  {/* Ícone WhatsApp */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300"
                  >
                    <path d="M12.04 2C6.51 2 2 6.07 2 11.07c0 1.94.57 3.73 1.55 5.25L2 22l5.89-1.55a10.1 10.1 0 004.15.89c5.53 0 10.04-4.07 10.04-9.07S17.57 2 12.04 2zm0 16.4c-1.37 0-2.71-.35-3.89-1.02l-.28-.16-3.5.92.94-3.42-.18-.28a7.39 7.39 0 01-1.15-3.92c0-4.06 3.44-7.37 7.66-7.37 2.05 0 3.97.75 5.42 2.12 1.45 1.37 2.24 3.19 2.24 5.13 0 4.05-3.44 7.38-7.66 7.38zm4.28-5.49c-.23-.12-1.36-.67-1.57-.74-.21-.08-.36-.12-.5.12-.15.23-.57.74-.7.89-.13.15-.26.17-.49.06-.23-.12-.96-.35-1.82-1.12-.67-.6-1.12-1.34-1.25-1.57-.13-.23-.01-.35.1-.47.1-.1.23-.26.34-.39.12-.13.15-.23.23-.39.08-.15.04-.29-.02-.41-.07-.12-.49-1.19-.67-1.63-.18-.44-.36-.37-.5-.37-.13 0-.29-.02-.44-.02-.15 0-.41.06-.63.29-.21.23-.83.81-.83 1.97s.85 2.29.97 2.45c.12.15 1.66 2.62 4.02 3.67.56.24 1 .38 1.34.49.56.18 1.06.15 1.45.09.44-.07 1.36-.55 1.55-1.09.19-.54.19-1.01.13-1.09-.06-.08-.21-.13-.44-.25z"/>
                  </svg>
                  ORÇAMENTO POR WHATSAPP
                </div>
              </a>
              <a
                href="tel:1732116850"
                className="bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-300 hover:border-blue-500 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <div className="flex items-center justify-center gap-3">
                  <Phone className="w-6 h-6 text-blue-600" />
                  LIGAR AGORA
                </div>
              </a>
            </div>

            {/* Informação de Localização */}
            <div className="mt-6 text-center lg:text-left">
              <p className="text-sm text-gray-500">📍 Atendemos São José do Rio Preto e Mirassol</p>
            </div>
          </div>

          {/* Imagem/Visual */}
          <div className="relative">
            {/* Visual Desktop */}
            <div className="hidden lg:block">
              <div className="relative">
                {/* Imagem Principal */}
                <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="/images/eletricista-profissional.jpg"
                    alt="Eletricista profissional da Premium Serviços"
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Cards Flutuantes */}
                <div className="absolute -top-4 -right-4 bg-white p-4 rounded-xl shadow-lg border border-gray-100">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">+25 anos</div>
                    <div className="text-sm text-gray-600">De Mercado</div>
                  </div>
                </div>

                <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg border border-gray-100">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">100%</div>
                    <div className="text-sm text-gray-600">Garantia</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Elementos Decorativos */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-blue-100 rounded-full opacity-50"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-green-100 rounded-full opacity-50"></div>
      </div>
    </section>
  )
}
