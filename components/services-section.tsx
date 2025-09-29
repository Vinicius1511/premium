import { Zap, Wrench, Wind, Key, Refrigerator, Bug, Hammer, Phone, SaveOff, CameraIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import path from "path"

export default function ServicesSection() {
  const services = [
    {
      category: "ELÉTRICA",
      icon: Zap,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      services: [
        "Manutenção elétrica",
        "Instalações elétricas",
        "Troca de disjuntores e tomadas",
        "Reparos em curto-circuito",
      ],
    },
    {
      category: "HIDRÁULICA",
      icon: Wrench,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      services: [
        "Encanador / Desentupimento",
        "Caça vazamentos (não destrutivo)",
        "Caixa d'água – reparo e limpeza",
        "Caixa de gordura – limpeza e manutenção",
        "Calhas e telhados – reparo e manutenção",
        "desentupimento a hidrojateamento",
      ],
    },
    {
      category: "AR-CONDICIONADO",
      icon: Wind,
      color: "text-cyan-600",
      bgColor: "bg-cyan-50",
      services: [
        "Instalação de ar-condicionado",
        "Manutenção preventiva e corretiva",
        "Higienização e limpeza",
        "Recarga de gás",
      ],
    },
    {
      category: "CHAVEIRO",
      icon: Key,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
      services: ["Instalação de fechaduras digitais", "Troca e reparo de fechaduras tradicionais"],
    },
    {
      category: "ELETRODOMÉSTICOS",
      icon: Refrigerator,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      services: [
        "Conserto de máquina de lavar",
        "Conserto de lava e seca",
        "Conserto de lava-louça",
        "Conserto de geladeira",
        "Conserto de micro-ondas",
      ],
    },
    {
      category: "CONTROLE DE PRAGAS",
      icon: Bug,
      color: "text-green-600",
      bgColor: "bg-green-50",
      services: ["Dedetização contra baratas, formigas, ratos e insetos em geral"],
    },
    {
      category: "MARCENARIA",
      icon: Hammer,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      services: ["Reparos em móveis", "Projetos sob medida"],
    },
    {
      category: "SEGURANÇA",
      icon: CameraIcon,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      services: ["Instalação de câmeras de segurança", "Instalação de cerca elétrica"],
    },
  ]

  return (
    <section id="services" className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">NOSSAS SOLUÇÕES</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Oferecemos serviços completos para sua casa ou empresa com qualidade e garantia
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 rounded-lg ${service.bgColor}`}>
                    <IconComponent className={`w-6 h-6 ${service.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{service.category}</h3>
                </div>

                {/* Services List */}
                <ul className="space-y-2">
                  {service.services.map((item, serviceIndex) => (
                    <li key={serviceIndex} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-gray-700 text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <p className="text-lg text-gray-700 mb-6">Precisa de algum desses serviços? Entre em contato agora!</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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