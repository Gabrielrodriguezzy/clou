"use client";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5511964989003?text=Olá! Vim pelo Clou e quero saber mais sobre os serviços."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 rounded-full bg-[#25d366] text-white shadow-lg hover:scale-110 transition-all duration-200 group"
      style={{ boxShadow: "0 4px 24px rgba(37, 211, 102, 0.3)" }}
    >
      <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20 text-lg leading-none shrink-0">
        💬
      </span>
      <span className="text-sm font-semibold whitespace-nowrap">
        Entre em contato
      </span>
    </a>
  );
}