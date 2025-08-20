import { ArrowLeft, Shield, Eye, Lock, Users, FileText, Mail } from "lucide-react"
import Link from "next/link"

export default function PoliticasPrivacidade() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao site
          </Link>
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Política de Privacidade</h1>
          </div>
          <p className="text-gray-600 mt-2">Premium Serviços do Brasil Ltda.</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          {/* Intro */}
          <div className="mb-8 p-6 bg-blue-50 rounded-lg border-l-4 border-blue-600">
            <p className="text-gray-700 leading-relaxed">
              A <strong>Premium Serviços do Brasil Ltda.</strong> ("Premium Serviços"), inscrita no CNPJ sob nº{" "}
              <strong>22.263.060/0001-30</strong>, com sede em São José do Rio Preto – SP, valoriza a transparência e a
              segurança das informações de seus clientes, usuários e visitantes.
            </p>
            <p className="text-gray-700 leading-relaxed mt-3">
              Esta Política de Privacidade explica como coletamos, utilizamos e protegemos os seus dados pessoais em
              conformidade com a<strong> Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 – LGPD)</strong>.
            </p>
          </div>

          {/* Section 1 */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Eye className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">1. Coleta de Informações</h2>
            </div>
            <div className="space-y-4 text-gray-700">
              <p>Podemos coletar informações pessoais fornecidas diretamente por você, como:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Nome, telefone, e-mail e cidade, quando preenchidos em formulários de contato.</li>
                <li>Informações adicionais enviadas voluntariamente para solicitar orçamentos ou atendimento.</li>
              </ul>
              <p>
                Também coletamos automaticamente dados de navegação por meio de cookies e tecnologias semelhantes, como:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>
                  Endereço IP, tipo de navegador, dispositivo utilizado, páginas acessadas e tempo de permanência.
                </li>
                <li>Dados de comportamento para análise de performance, obtidos via Google Analytics.</li>
                <li>
                  Informações captadas por pixels de rastreamento do Google, Meta (Facebook/Instagram) e possíveis
                  outras plataformas, para fins de marketing e personalização de anúncios.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 2 */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">2. Finalidade do Uso dos Dados</h2>
            </div>
            <div className="space-y-4 text-gray-700">
              <p>Os dados coletados poderão ser utilizados para:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Entrar em contato e responder às solicitações feitas pelo usuário.</li>
                <li>Elaborar orçamentos e prestar os serviços contratados.</li>
                <li>Melhorar a experiência de navegação em nosso site.</li>
                <li>Realizar análises estatísticas e de comportamento de usuários.</li>
                <li>Direcionar campanhas de marketing e anúncios personalizados.</li>
                <li>Cumprir obrigações legais e regulatórias.</li>
              </ul>
            </div>
          </section>

          {/* Section 3 */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">3. Compartilhamento de Informações</h2>
            </div>
            <div className="space-y-4 text-gray-700">
              <p>
                A Premium Serviços <strong>não vende nem compartilha</strong> seus dados pessoais com terceiros para
                fins comerciais.
              </p>
              <p>O compartilhamento poderá ocorrer apenas com:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>
                  Plataformas de análise e marketing (Google, Meta, entre outras) para fins de mensuração de desempenho.
                </li>
                <li>Autoridades competentes, quando houver obrigação legal.</li>
              </ul>
            </div>
          </section>

          {/* Section 4 */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">4. Armazenamento e Segurança</h2>
            </div>
            <div className="space-y-4 text-gray-700">
              <p>
                Adotamos medidas técnicas e organizacionais adequadas para proteger seus dados pessoais contra acesso
                não autorizado, perda, uso indevido ou divulgação indevida.
              </p>
              <p>
                Seus dados são armazenados apenas pelo tempo necessário para cumprir as finalidades descritas nesta
                Política ou conforme exigido por lei.
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">5. Direitos do Titular de Dados</h2>
            </div>
            <div className="space-y-4 text-gray-700">
              <p>Nos termos da LGPD, você tem direito a:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Confirmar a existência de tratamento de dados pessoais.</li>
                <li>Acessar, corrigir ou atualizar seus dados.</li>
                <li>Solicitar a exclusão dos seus dados pessoais.</li>
                <li>Revogar o consentimento dado para o uso dos dados.</li>
              </ul>
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <p className="font-medium">
                  Para exercer seus direitos, entre em contato pelo e-mail:
                  <a href="mailto:lgpd@premiumservicosriopreto.com" className="text-blue-600 hover:text-blue-700 ml-1">
                    lgpd@premiumservicosriopreto.com
                  </a>
                </p>
              </div>
            </div>
          </section>

          {/* Section 6 */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Eye className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">6. Cookies e Tecnologias Semelhantes</h2>
            </div>
            <div className="space-y-4 text-gray-700">
              <p>Nosso site utiliza cookies para melhorar a experiência de navegação e personalizar anúncios.</p>
              <p>
                Você pode configurar seu navegador para bloquear cookies, mas algumas funcionalidades do site podem ser
                afetadas.
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">7. Alterações nesta Política</h2>
            </div>
            <div className="space-y-4 text-gray-700">
              <p>
                Esta Política de Privacidade pode ser atualizada a qualquer momento para refletir mudanças em nossas
                práticas ou na legislação aplicável. Recomendamos que você a consulte periodicamente.
              </p>
            </div>
          </section>

          {/* Contact Section */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Mail className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">8. Contato</h2>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <p className="text-gray-700 mb-4">
                Caso tenha dúvidas sobre esta Política ou sobre o tratamento de seus dados pessoais, entre em contato
                conosco:
              </p>
              <div className="space-y-2 text-gray-700">
                <p>
                  <strong>Premium Serviços do Brasil Ltda.</strong>
                </p>
                <p>CNPJ: 22.263.060/0001-30</p>
                <p>São José do Rio Preto – SP</p>
                <div className="flex items-center gap-2 mt-3">
                  <Mail className="w-4 h-4 text-blue-600" />
                  <a href="mailto:lgpd@premiumservicosriopreto.com" className="text-blue-600 hover:text-blue-700">
                    lgpd@premiumservicosriopreto.com
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <div className="border-t pt-6 text-center">
            <p className="text-sm text-gray-500">Última atualização: {new Date().toLocaleDateString("pt-BR")}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
