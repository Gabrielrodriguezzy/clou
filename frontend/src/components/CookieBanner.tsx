"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("clou_cookies_consent");
    if (!consent) {
      // Delay pra não competir com o conteúdo principal
      const timer = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  function accept() {
    localStorage.setItem("clou_cookies_consent", "accepted");
    setShow(false);
  }

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <div className="max-w-4xl mx-auto bg-slate-900/95 border border-slate-700/50 backdrop-blur-lg rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-2xl">
        <p className="text-xs text-slate-400 leading-relaxed flex-1">
          Usamos cookies essenciais para autenticação e funcionamento da plataforma.
          Ao continuar navegando, você concorda com nossa{" "}
          <Link href="/privacidade" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2">
            Política de Privacidade
          </Link>.
        </p>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={accept}
            className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}