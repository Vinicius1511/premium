import { Users, Calendar, Award, Wrench } from "lucide-react"

export default function AboutSection() {
  return (
    <section id="about" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">SOBRE A PREMIUM SERVIÇOS</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="prose prose-lg">
              <p className="text-gray-700 leading-relaxed">
                Nossa trajetória começou em <strong>1998</strong> no mercado segurador com vistorias automotivas. Em{" "}
                <strong>2006</strong>, expandimos para assistência 24 horas, iniciando de forma exclusiva e evoluindo
                rapidamente para atender todas as seguradoras do mercado.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Com <strong>mais de 25 anos de experiência</strong>, acompanhamos a evolução tecnológica do setor,
                utilizando ferramentas modernas para otimizar nossos processos e garantir a melhor experiência aos
                nossos clientes.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">+25</div>
                <div className="text-sm text-gray-600">Anos</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <Award className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">24h</div>
                <div className="text-sm text-gray-600">Atendimento</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <Wrench className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">7</div>
                <div className="text-sm text-gray-600">Especialidades</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">100%</div>
                <div className="text-sm text-gray-600">Satisfação</div>
              </div>
            </div>
          </div>

          {/* Founders Photo */}
          <div className="text-center">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="w-full h-80 bg-gray-200 rounded-xl mb-4 flex items-center justify-center overflow-hidden">
                <img
                  src="/placeholder.svg?height=320&width=400"
                  alt="Fundadores da Premium Serviços"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Nossos Fundadores</h3>
              <p className="text-gray-600">Liderança experiente com visão de futuro</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
