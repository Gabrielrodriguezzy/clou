"use client";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5511964989003?text=Olá! Vim pelo Clou e quero saber mais sobre os serviços."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25d366] text-white shadow-lg hover:scale-110 transition-all duration-200 group"
      style={{ boxShadow: "0 4px 24px rgba(37, 211, 102, 0.3)" }}
    >
      <span className="flex items-center justify-center w-12 h-12 rounded-full bg-[#25d366] text-xl leading-none">
        💬
      </span>
      <span className="bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        Fale no WhatsApp
      </span>
    </a>
  );
}