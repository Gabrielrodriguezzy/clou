import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-slate-950">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold text-emerald-500/20 mb-4 select-none">404</div>
        <h1 className="text-2xl font-bold text-[#f7f8f8] mb-2">
          Página não encontrada
        </h1>
        <p className="text-sm text-[#8a8f98] mb-8 leading-relaxed">
          O link que você acessou não existe ou foi removido.
          Verifique o endereço ou volte para a página inicial.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="btn-primary text-sm !py-2.5 !px-6"
          >
            ← Página Inicial
          </Link>
          <Link
            href="/contato"
            className="text-sm text-[#8a8f98] hover:text-[#f7f8f8] transition-colors underline underline-offset-2"
          >
            Fale Conosco
          </Link>
        </div>
      </div>
    </div>
  );
}