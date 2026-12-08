export const youtubeContent = {
  hero: {
    title: "Impulsione seu YouTube",
    subtitle:
      "Inscritos e visualizações para seu canal decolar. Pagamento via Pix, entrega rápida.",
    stats: [
      { value: "▶️", label: "Serviços YouTube", suffix: "" },
      { value: "R$ 0,XX", label: "Preço inicial", suffix: "/mil" },
      { value: "0-24h", label: "Entrega em", suffix: " horas" },
      { value: "💚", label: "Pagamento", suffix: " Pix" },
    ],
  },
  triggers: [
    {
      icon: "📈",
      title: "Mais inscritos = mais autoridade",
      desc: "Canais com mais inscritos têm maior chance de serem recomendados pelo YouTube. Nosso serviço aumenta sua base de forma gradual e natural.",
    },
    {
      icon: "🎯",
      title: "Visualizações ajudam no ranqueamento",
      desc: "O YouTube prioriza vídeos com alto número de visualizações nas primeiras 48 horas. Vídeos impulsionados aparecem mais nas sugestões relacionadas.",
    },
    {
      icon: "🇧🇷",
      title: "Serviços brasileiros disponíveis",
      desc: "Oferecemos visualizações exclusivamente brasileiras (RAV — Real Active Views) para canais que precisam de público local qualificado.",
    },
    {
      icon: "🛡️",
      title: "Compra segura com garantia",
      desc: "Todos os serviços têm garantia de reposição. Sua compra protegida, seu canal seguro. Sem senha — só o link do canal ou vídeo.",
    },
  ],
  guide: [
    {
      icon: "👥",
      title: "Quer mais inscritos?",
      desc: "Inscritos de qualidade",
      items: [
        "Inscritos YouTube c/ Refill (garantia 30d)",
        "Inscritos mundiais — melhor custo-benefício",
        "Aumenta a credibilidade do seu canal",
        "Ajuda o algoritmo a recomendar seu conteúdo",
      ],
      cta: "Ver Serviços de Inscritos",
      anchor: "inscritos-youtube-refill",
    },
    {
      icon: "👀",
      title: "Quer mais visualizações?",
      desc: "Views para seus vídeos",
      items: [
        "Visualizações Suggested — vitalícias",
        "Visualizações 50K/dia — entrega rápida",
        "Visualizações Brasil (RAV) — público local",
        "Ajuda o YouTube a sugerir seu vídeo",
      ],
      cta: "Ver Serviços de Visualizações",
      anchor: "visualizacoes-youtube-suggested",
    },
    {
      icon: "🚀",
      title: "Quer resultados rápidos?",
      desc: "Entrega acelerada",
      items: [
        "Visualizações 50K/dia — resultados em horas",
        "Visualizações Suggested — permanentes",
        "Suporte prioritário para acompanhamento",
        "Garantia refill nos serviços compatíveis",
      ],
      cta: "Ver Serviços Rápidos",
      anchor: "visualizacoes-youtube-50k",
    },
  ],
  faq: [
    {
      q: "Comprar inscritos YouTube é seguro?",
      a: "Sim. O Clou faz entregas graduais que parecem naturais, reduzindo riscos para seu canal. Trabalhamos com métodos discretos e confiáveis.",
    },
    {
      q: "Os inscritos são contas reais?",
      a: "Temos opções de inscritos com perfis reais. Verifique a descrição de cada serviço no catálogo para escolher a opção ideal para seu canal.",
    },
    {
      q: "Preciso dar acesso ao meu canal?",
      a: "Não. Você só informa o link do seu canal ou vídeo. Nunca pedimos sua senha ou acesso à sua conta do Google.",
    },
    {
      q: "E se os inscritos caírem?",
      a: "Oferecemos garantia refill nos serviços compatíveis. Se cair dentro do período de garantia, a gente repõe sem custo adicional.",
    },
    {
      q: "Funciona para canais novos?",
      a: "Sim! Canais novos se beneficiam ainda mais, pois o impulso inicial ajuda a atrair inscritos orgânicos e melhora o ranqueamento.",
    },
    {
      q: "Quanto tempo leva para começar a entrega?",
      a: "A entrega começa em poucas horas após a confirmação do pagamento. Visualizações Suggested são vitalícias e entregues gradualmente.",
    },
  ],
};

export const youtubeServiceTags: Record<string, { badge: string; variant: "popular" | "best-value" | "fast" | "guarantee" }> = {
  "visualizacoes-youtube-suggested": { badge: "♾️ Vitalício", variant: "popular" },
  "visualizacoes-youtube-50k": { badge: "⚡ 50K/dia", variant: "fast" },
  "visualizacoes-youtube-brasil": { badge: "🇧🇷 RAV Brasil", variant: "guarantee" },
  "inscritos-youtube-refill": { badge: "🛡️ Refill 30d", variant: "guarantee" },
};
