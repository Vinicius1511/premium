"use client"

export default function FloatingButton() {
  const handleWhatsAppClick = () => {
    window.open(
      "https://wa.me/5517981070175?text=Olá,%20vim%20pelo%20Google,%20tenho%20interesse%20nos%20serviços%20da%20Premium.",
      "_blank",
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* Botão WhatsApp */}
      <button
        onClick={handleWhatsAppClick}
        className="group relative bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 animate-bounce-attention"
        aria-label="Contato via WhatsApp"
      >
        {/* Ícone oficial do WhatsApp via SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 24 24"
          className="w-6 h-6"
        >
          <path d="M12.04 2C6.51 2 2 6.07 2 11.07c0 1.94.57 3.73 1.55 5.25L2 22l5.89-1.55a10.1 10.1 0 004.15.89c5.53 0 10.04-4.07 10.04-9.07S17.57 2 12.04 2zm0 16.4c-1.37 0-2.71-.35-3.89-1.02l-.28-.16-3.5.92.94-3.42-.18-.28a7.39 7.39 0 01-1.15-3.92c0-4.06 3.44-7.37 7.66-7.37 2.05 0 3.97.75 5.42 2.12 1.45 1.37 2.24 3.19 2.24 5.13 0 4.05-3.44 7.38-7.66 7.38zm4.28-5.49c-.23-.12-1.36-.67-1.57-.74-.21-.08-.36-.12-.5.12-.15.23-.57.74-.7.89-.13.15-.26.17-.49.06-.23-.12-.96-.35-1.82-1.12-.67-.6-1.12-1.34-1.25-1.57-.13-.23-.01-.35.1-.47.1-.1.23-.26.34-.39.12-.13.15-.23.23-.39.08-.15.04-.29-.02-.41-.07-.12-.49-1.19-.67-1.63-.18-.44-.36-.37-.5-.37-.13 0-.29-.02-.44-.02-.15 0-.41.06-.63.29-.21.23-.83.81-.83 1.97s.85 2.29.97 2.45c.12.15 1.66 2.62 4.02 3.67.56.24 1 .38 1.34.49.56.18 1.06.15 1.45.09.44-.07 1.36-.55 1.55-1.09.19-.54.19-1.01.13-1.09-.06-.08-.21-.13-.44-.25z"/>
        </svg>

        {/* Tooltip */}
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          Fale conosco no WhatsApp
          <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
        </div>
      </button>

      {/* Indicador de status online */}
      <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-pulse border-2 border-white"></div>
    </div>
  )
}
