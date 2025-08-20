import { Zap, Wrench, Wind, Key, Refrigerator, Bug, Hammer, Phone, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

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
      services: ["Instalação e manutenção de fechaduras digitais", "Troca e reparo de fechaduras tradicionais"],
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
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <a
                href="https://wa.me/5517981070175?text=Ol%C3%A1%2C%20vim%20pelo%20Google%2C%20preciso%20de%20um%20or%C3%A7amento."
                className="flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                ORÇAMENTO WHATSAPP
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 bg-transparent"
            >
              <a href="tel:1732116850" className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                LIGAR AGORA
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
