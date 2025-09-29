import Image from "next/image"
import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo e Informações da Empresa */}
          <div className="space-y-4">
            <Image
              src="/images/premium-logo-full-white.png"
              alt="Premium Serviços"
              width={200}
              height={60}
              className="h-12 w-auto brightness-0 invert"
            />
            <div className="space-y-2 text-gray-300">
              <p className="text-sm">
                <strong>CNPJ:</strong> 22.263.060/0001-30
              </p>
              <p className="text-sm">Prestação de serviços elétricos, hidráulicos e assistência técnica</p>
            </div>
          </div>

          {/* Contato */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-blue-400" />
                <a href="tel:1732116850" className="text-gray-300 hover:text-white transition-colors text-sm">
                  (17) 3211-6850
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-blue-400" />
                <a
                  href="mailto:contato@premiumservicos.com.br"
                  className="text-gray-300 hover:text-white transition-colors text-sm"
                >
                  contato@premiumservicos.com.br
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300 text-sm">São José do Rio Preto e Mirassol</span>
              </div>
            </div>
          </div>

          {/* Links Úteis */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Links Úteis</h3>
            <div className="space-y-2">
              <Link
                href="/politicas-privacidade"
                className="block text-gray-300 hover:text-white transition-colors text-sm"
              >
                Políticas de Privacidade
              </Link>
              <a
                href="https://wa.me/5517981070175?text=Olá,%20vim%20pelo%20Google,%20tenho%20interesse%20nos%20serviços%20da%20Premium"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-300 hover:text-white transition-colors text-sm"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Linha divisória e copyright */}
        <div className="border-t border-gray-700 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© 2025 Premium Serviços. Todos os direitos reservados.</p>
            <div className="flex items-center gap-2">
              <span className="text-gray-400 text-sm">Desenvolvido por:</span>
              <a
                href="https://www.pitangastudio.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src="/images/pitanga-studio-logo.png"
                  alt="Pitanga Studio"
                  width={100}
                  height={30}
                  className="h-6 w-auto"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
