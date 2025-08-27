import { MapPin, Clock, Shield, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function HeroSection() {
  const whatsappUrl =
    "https://wa.me/5517981070175?text=Ol%C3%A1%2C%20vim%20pelo%20Google%2C%20preciso%20de%20um%20eletricista"
  const phoneNumber = "tel:+551732116850"

  return (
    <section id="hero" className="bg-gradient-to-br from-blue-50 to-white py-12 px-4 md:py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <div className="relative">
                <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                <div className="absolute top-0 left-0 h-2 w-2 bg-green-500 rounded-full animate-ping"></div>
              </div>
              Online Agora
            </div>

            {/* Main Headline - Enhanced with better spacing and emphasis */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 leading-tight">
              ELETRICISTA
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-2">ATENDIMENTO</p>
            <p className="text-xl md:text-2xl mb-8">
              <span className="text-primary font-bold">RESIDENCIAL</span> E{" "}
              <span className="text-primary font-bold">COMERCIAL</span>
            </p>

            <div className="lg:hidden flex justify-center mb-6">
              <div className="relative h-[180px] w-[320px] rounded-lg overflow-hidden shadow-md">
                <img
                  src="/images/eletricista-profissional.jpg"
                  alt="Eletricista Profissional - Premium Serviços"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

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

            {/* Enhanced Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <Button
                asChild
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] relative overflow-hidden group animate-bounce-attention"
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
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
                <a href={phoneNumber}>
                  <Phone className="w-5 h-5 mr-3" />
                  LIGAR AGORA
                </a>
              </Button>
            </div>

            {/* Location Info */}
            <div className="text-center lg:text-left text-sm text-muted-foreground">
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>
                  Atendimento em <strong className="text-primary">São José do Rio Preto</strong> e{" "}
                  <strong className="text-primary">Mirassol</strong>
                </span>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            {/* Main Service Image */}
            <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 shadow-2xl">
              <div className="aspect-square bg-white rounded-xl shadow-lg overflow-hidden mb-6">
                <img
                  src="/images/eletricista-profissional.jpg"
                  alt="Eletricista Profissional - Premium Serviços"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-2 gap-3">
                <Card className="p-3 text-center bg-white/90 backdrop-blur-sm">
                  <div className="text-2xl font-bold text-primary">Suporte</div>
                  <div className="text-xs text-muted-foreground leading-tight">Humanizado</div>
                </Card>
                <Card className="p-3 text-center bg-white/90 backdrop-blur-sm">
                  <div className="text-2xl font-bold text-accent">100%</div>
                  <div className="text-xs text-muted-foreground leading-tight">Garantia</div>
                </Card>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-bold shadow-lg">
              + de 25 Anos no Mercado
            </div>
            <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-bold shadow-lg">
              Orçamento Grátis
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
