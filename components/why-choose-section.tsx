import { Shield, Clock, Award, FileText, Users } from "lucide-react"

export default function WhyChooseSection() {
  const benefits = [
    {
      icon: Shield,
      title: "Transparência",
      description: "Orçamento fechado antes do serviço",
    },
    {
      icon: Clock,
      title: "Agilidade",
      description: "Janelas de atendimento no mesmo dia",
    },
    {
      icon: Award,
      title: "Qualidade",
      description: "Equipe treinada, EPIs, materiais de primeira, +25 anos de mercado",
    },
    {
      icon: FileText,
      title: "Garantia e NF",
      description: "Serviço com garantia formal + emissão de NF",
    },
    {
      icon: Users,
      title: "Atendimento Humano",
      description: "Do diagnóstico do problema à solução",
    },
  ]

  return (
    <section id="why-choose" className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            POR QUE ESCOLHER A <span className="text-blue-600">PREMIUM SERVIÇOS</span>?
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <IconComponent className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-lg text-gray-700 mb-6">
            Mais de <span className="font-bold text-blue-600">25 anos</span> oferecendo soluções elétricas com
            excelência
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5517981070175?text=Ol%C3%A1%2C%20vim%20pelo%20Google%2C%20preciso%20de%20um%20eletricista."
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
            >
              💬 Falar no WhatsApp
            </a>
            <a
              href="tel:1732116850"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
            >
              📞 Ligar Agora
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
