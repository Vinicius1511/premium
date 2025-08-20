"use client"

import Image from "next/image"
import { Phone, MapPin, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  return (
    <header className="bg-white shadow-lg border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo Centralizada */}
          <div className="flex items-center justify-between w-full md:w-auto">
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Menu"
            >
              {isMenuOpen ? <X className="h-6 w-6 text-gray-600" /> : <Menu className="h-6 w-6 text-gray-600" />}
            </button>

            <div className="flex items-center justify-center flex-1 md:justify-start">
              <Image
                src="/images/premium-logo-full-white.png"
                alt="Premium Serviços"
                width={200}
                height={60}
                className="h-12 w-auto md:h-14"
              />
            </div>
          </div>

          {isMenuOpen && (
            <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-200 md:hidden">
              <nav className="py-4">
                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => scrollToSection("hero")}
                      className="block w-full text-left px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                    >
                      Início
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => scrollToSection("why-choose")}
                      className="block w-full text-left px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                    >
                      Por que escolher
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => scrollToSection("services")}
                      className="block w-full text-left px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                    >
                      Nossos Serviços
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => scrollToSection("about")}
                      className="block w-full text-left px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                    >
                      Sobre Nós
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => scrollToSection("testimonials")}
                      className="block w-full text-left px-6 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                    >
                      Depoimentos
                    </button>
                  </li>
                  <li className="px-6 py-2">
                    <Button
                      asChild
                      size="sm"
                      className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                    >
                      <a href="tel:+5517981070175">Ligar Agora</a>
                    </Button>
                  </li>
                </ul>
              </nav>
            </div>
          )}

          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>São José do Rio Preto • Mirassol</span>
              </div>
              <div className="flex items-center gap-2 text-foreground font-medium">
                <Phone className="h-4 w-4 text-primary" />
                <span>(17) 98107-0175</span>
              </div>
            </div>
            <Button asChild size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
              <a href="tel:+5517981070175">Ligar Agora</a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
