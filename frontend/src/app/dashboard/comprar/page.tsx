"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { SkeletonServiceGrid } from "@/components/Skeletons";
import { api, Service, Platform } from "@/lib/api";
import { getServiceContent } from "@/data/service-content";
import BuyModal from "@/components/BuyModal";

// ─── Helpers de inferência ───────────────────────────────────────────

/** Sanitiza descrição para exibição ao cliente */
function cleanDescription(slug: string, apiDesc: string | null): string | null {
  const sc = getServiceContent(slug);
  if (sc?.description) return sc.description;
  if (!apiDesc) return null;
  if (apiDesc.includes("ID ProvedorOficial") || apiDesc.includes("ProvedorOficial")) return null;
  return apiDesc;
}

function inferQueda(svc: Service): string {
  const desc = (svc.description || "").toLowerCase();
  const slug = (svc as any).slug?.toLowerCase?.() || "";
  const guarantee = (svc as any).guarantee?.toLowerCase?.() || "";
  if (guarantee.includes("365") || slug.includes("hq") || slug.includes("qualidade")) return "Mínima";
  if (guarantee.includes("30") || desc.includes("refill") || desc.includes("r30")) return "Baixa";
  if (slug.includes("mundial") || slug.includes("barato") || slug.includes("free")) return "Alta";
  if ((svc as any).guarantee) return "Baixa";
  return "Moderada";
}

function inferQualidade(svc: Service): string {
  const slug = (svc as any).slug?.toLowerCase?.() || "";
  if (slug.includes("hq") || slug.includes("real") || slug.includes("autêntico")) return "Premium";
  if ((svc as any).guarantee) return "Com garantia";
  return "Padrão";
}

function inferVelocidade(svc: Service): string {
  const desc = (svc.description || "").toLowerCase();
  const slug = (svc as any).slug?.toLowerCase?.() || "";
  if (slug.includes("instant") || slug.includes("ultrafast") || slug.includes("100k")) return "Instantânea";
  if (desc.includes("rápido") || desc.includes("rapido") || desc.includes("⚡")) return "Rápida";
  if (slug.includes("suggested") || slug.includes("vitalício")) return "Lenta";
  return "Normal";
}

function fmtBRL(v: number): string {
  return `R$ ${v.toFixed(2).replace(".", ",")}`;
}

// ─── Styled <select> ──────────────────────────────────────────────────

function ClouSelect({
  icon,
  value,
  options,
  placeholder,
  onChange,
  disabled,
}: {
  icon: string;
  value: string;
  options: { value: string; label: string }[];
  placeholder: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}) {
  return (
    <div className="relative flex-1 min-w-[140px]">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm pointer-events-none z-10">
        {icon}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full appearance-none pl-9 pr-8 py-2.5 rounded-xl bg-[#191a1b] text-sm text-[#f7f8f8] border border-slate-700/50 focus:outline-none focus:border-[#5e6ad2]/50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
      >
        <option value="" className="bg-[#191a1b] text-slate-500">
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-[#191a1b]">
            {opt.label}
          </option>
        ))}
      </select>
      <svg
        className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none"
        fill="none" stroke="currentColor" viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────

export default function ComprarPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState<Service | null>(null);
  const [token, setToken] = useState("");
  const [search, setSearch] = useState("");
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [activePlatformId, setActivePlatformId] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("");
  const [activeServiceSelect, setActiveServiceSelect] = useState("");
  const router = useRouter();

  // Load data
  useEffect(() => {
    const t = localStorage.getItem("clou_token");
    if (!t) { router.push("/login"); return; }
    setToken(t);
    const base = process.env.NEXT_PUBLIC_API_URL || "/api";
    Promise.all([
      fetch(`${base}/services`).then((r) => r.json()),
      fetch(`${base}/platforms`).then((r) => r.json()),
    ]).then(([s, p]) => {
      setServices(s);
      setPlatforms(p);
      if (p.length > 0 && !activePlatformId) setActivePlatformId(p[0].id);
    }).finally(() => setLoading(false));
  }, [router]);

  // Current platform object
  const activePlatform = useMemo(() => {
    if (!activePlatformId) return platforms[0] || null;
    return platforms.find((p) => p.id === activePlatformId) || null;
  }, [activePlatformId, platforms]);

  // Categories for active platform
  const categories = useMemo(() => {
    if (!activePlatform) return [];
    const cats = new Map<string, { name: string; count: number }>();
    services
      .filter((s) => s.platform_id === activePlatform.id)
      .forEach((s) => {
        const catName = (s as any).category?.name || "Outros";
        if (!cats.has(catName)) {
          cats.set(catName, { name: catName, count: 0 });
        }
        cats.get(catName)!.count++;
      });
    return Array.from(cats.values());
  }, [activePlatform, services]);

  // Filtered services
  const filteredServices = useMemo(() => {
    let result = activePlatform
      ? services.filter((s) => s.platform_id === activePlatform.id)
      : services;
    if (activeCategory) {
      result = result.filter((s) => ((s as any).category?.name || "Outros") === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (s) => s.name.toLowerCase().includes(q) ||
          (s.description && s.description.toLowerCase().includes(q))
      );
    }
    return result;
  }, [activePlatform, activeCategory, search, services]);

  // Service select options
  const serviceSelectOptions = useMemo(() => {
    return filteredServices.map((s) => ({
      value: String(s.id),
      label: `${s.name} — ${fmtBRL(s.price)}/mil`,
    }));
  }, [filteredServices]);

  // Selected service
  const selectedServiceData = useMemo(() => {
    if (!selectedService) return null;
    return services.find((s) => s.id === selectedService) || null;
  }, [selectedService, services]);

  // ── Handlers ────────────────────────────────────────────────────────

  const handlePlatformChange = useCallback((id: number) => {
    setSelectedService(null);
    setSearch("");
    setActiveCategory("");
    setActiveServiceSelect("");
    setActivePlatformId(id);
  }, []);

  const handleCategoryChange = useCallback((catName: string) => {
    setActiveCategory(catName);
    setSelectedService(null);
    setActiveServiceSelect("");
  }, []);

  const handleServiceSelectChange = useCallback((val: string) => {
    setActiveServiceSelect(val);
    setSelectedService(val ? parseInt(val, 10) : null);
  }, []);

  const handleCardClick = useCallback((id: number | null) => {
    setSelectedService(id);
    setActiveServiceSelect(id ? String(id) : "");
  }, []);

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Comprar Serviços</h1>
        <p className="text-slate-500 text-sm mt-1">Escolha o serviço ideal para impulsionar suas redes</p>
      </div>

      {/* Platform Grid */}
      <div className="flex flex-wrap gap-3 justify-center mb-6">
        {platforms.map((p) => (
          <button
            key={p.id}
            onClick={() => handlePlatformChange(p.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activePlatform?.id === p.id
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                : "bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:border-slate-600"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      {/* Filters Row */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Buscar serviço..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              handleCardClick(null);
            }}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#191a1b] text-sm text-[#f7f8f8] border border-slate-700/50 placeholder-slate-600 focus:outline-none focus:border-[#5e6ad2]/50 transition-colors"
          />
        </div>

        <ClouSelect
          icon="📂"
          value={activeCategory}
          options={categories.map((c) => ({ value: c.name, label: `${c.name} (${c.count})` }))}
          placeholder="Todas as categorias"
          onChange={handleCategoryChange}
          disabled={loading || !activePlatform}
        />

        <ClouSelect
          icon="🔍"
          value={activeServiceSelect}
          options={serviceSelectOptions}
          placeholder="Todos os serviços"
          onChange={handleServiceSelectChange}
          disabled={loading || !activePlatform}
        />
      </div>

      {/* Content: Service List + Description Panel */}
      {loading ? (
        <SkeletonServiceGrid count={8} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Service List */}
          <div className="lg:col-span-3">
            {filteredServices.length === 0 ? (
              <div className="text-center py-12 text-slate-600 col-span-full">
                <p className="text-sm">Nenhum serviço encontrado.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[600px] overflow-y-auto pr-2 scrollbar-thin">
                {filteredServices.map((s) => {
                  const isSelected = selectedService === s.id;
                  const cat = (s as any).category;
                  return (
                    <button
                      key={s.id}
                      onClick={() => handleCardClick(isSelected ? null : s.id)}
                      className={`text-left p-4 rounded-xl transition-all duration-200 ${
                        isSelected
                          ? "bg-[#5e6ad2]/10 border border-[#5e6ad2]/30"
                          : "bg-[#191a1b]/50 border border-slate-800/50 hover:border-slate-700/50"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="text-sm font-medium text-[#f7f8f8] truncate">{s.name}</h4>
                          {cat && (
                            <span className="text-[10px] text-slate-500 uppercase tracking-wider">{cat.name}</span>
                          )}
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs text-slate-500 block">a partir de</span>
                          <span className="text-base font-bold text-white">{fmtBRL(s.price)}</span>
                          <span className="text-[10px] text-slate-500">/mil</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] text-slate-600 bg-slate-800/50 px-1.5 py-0.5 rounded">
                          {s.min_amount}-{s.max_amount}
                        </span>
                        <span className="text-[10px] text-slate-600">⏱ {s.avg_time}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Description Panel */}
          <div className="lg:col-span-2">
            {selectedServiceData ? (
              <div className="sticky top-4 surface-elevated p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-semibold text-[#f7f8f8]">{selectedServiceData.name}</h3>
                  <button
                    onClick={() => handleCardClick(null)}
                    className="text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Price big */}
                <div className="mb-6 text-center">
                  <span className="text-xs text-slate-500 block">Preço por 1.000</span>
                  <span className="text-3xl font-bold text-white">{fmtBRL(selectedServiceData.price)}</span>
                </div>

                {/* Meta grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {([
                    { label: "Início", value: selectedServiceData.avg_time || "0-24h", icon: "⏱" },
                    { label: "Velocidade", value: inferVelocidade(selectedServiceData), icon: "⚡" },
                    { label: "Qualidade", value: inferQualidade(selectedServiceData), icon: "💎" },
                    { label: "Garantia", value: (selectedServiceData as any).guarantee || "30 dias", icon: "🛡️" },
                    { label: "Queda", value: inferQueda(selectedServiceData), icon: "📉" },
                    { label: "Quantidade", value: `${selectedServiceData.min_amount} — ${selectedServiceData.max_amount}`, icon: "📦" },
                  ] as const).map((item) => (
                    <div key={item.label} className="bg-[#191a1b]/50 rounded-lg p-3">
                      <span className="text-[10px] text-slate-500 uppercase tracking-wider flex items-center gap-1 mb-1">
                        {item.icon} {item.label}
                      </span>
                      <span className="text-sm text-[#f7f8f8] font-medium">{item.value}</span>
                    </div>
                  ))}
                </div>

                {/* Aviso de estimativa */}
                <div className="mb-5 px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-400/80 leading-relaxed flex items-start gap-2">
                  <span className="shrink-0 mt-0.5">⏱</span>
                  <span>A estimativa é baseada em pedidos recentes e pode variar conforme a demanda do provedor.</span>
                </div>

                {/* Description */}
                {(() => {
                  const desc = cleanDescription((selectedServiceData as any).slug || "", selectedServiceData.description);
                  if (!desc) return null;
                  return (
                    <div className="mb-6">
                      <span className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 block">📋 Descrição</span>
                      <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
                    </div>
                  );
                })()}

                {/* CTA — abre o modal de compra */}
                <button
                  onClick={() => setBuying(selectedServiceData)}
                  className="btn-accent text-sm !py-2.5 !px-6 w-full text-center block"
                >
                  Comprar este serviço
                </button>
              </div>
            ) : (
              <div className="surface-card p-6 rounded-xl text-center">
                <div className="text-4xl mb-3">👆</div>
                <p className="text-sm text-slate-500">Selecione um serviço para ver os detalhes</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Buy Modal */}
      <BuyModal
        service={buying}
        isOpen={!!buying}
        onClose={() => setBuying(null)}
        token={token}
      />
    </>
  );
}
