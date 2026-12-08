export const tiktokContent = {
  hero: {
    title: "Impulsione seu TikTok",
    subtitle:
      "Seguidores, curtidas e visualizações para fazer seu perfil decolar. Pagamento via Pix, entrega em minutos.",
    stats: [
      { value: "🎵", label: "Serviços TikTok", suffix: "" },
      { value: "R$ 0,12", label: "Preço inicial", suffix: "/mil" },
      { value: "0-5", label: "Entrega em", suffix: " min" },
      { value: "💚", label: "Pagamento", suffix: " Pix" },
    ],
  },
  triggers: [
    {
      icon: "🚀",
      title: "O algoritmo favorece engajamento rápido",
      desc: "O TikTok prioriza vídeos com alto engajamento nas primeiras horas. Nosso serviço entrega visualizações e curtidas em minutos — seu conteúdo ganha tração orgânica naturalmente.",
    },
    {
      icon: "🎯",
      title: "Viralize mais rápido no For You Page",
      desc: "Vídeos com muitas visualizações nas primeiras 2 horas são impulsionados pelo algoritmo para milhares de pessoas no FYP. Dê aquele empurrão inicial que seu conteúdo merece.",
    },
    {
      icon: "🇧🇷",
      title: "Público brasileiro de qualidade",
      desc: "Oferecemos seguidores e curtidas brasileiras para perfis que precisam de público local. Maior credibilidade e engajamento orgânico.",
    },
    {
      icon: "🛡️",
      title: "Compra segura com garantia refill",
      desc: "Todos os serviços têm garantia de reposição. Sua compra protegida, seu perfil seguro. Sem senha — só o link do perfil ou vídeo.",
    },
  ],
  guide: [
    {
      icon: "🔥",
      title: "Quer viralizar?",
      desc: "Visualizações e curtidas",
      items: [
        "Visualizações TikTok Ultrafast — resultados em minutos",
        "Visualizações Free Ilimitadas — entrega contínua",
        "Visualizações 500K/hora — alto volume",
        "Curtidas TikTok c/ Refill (R$0,XX/mil)",
      ],
      cta: "Ver Serviços de Engajamento",
      anchor: "visualizacoes-tiktok-ultrafast",
    },
    {
      icon: "👑",
      title: "Quer autoridade?",
      desc: "Seguidores de qualidade",
      items: [
        "Seguidores TikTok c/ Refill (garantia 30d)",
        "Seguidores TikTok Alta Qualidade (100K/dia)",
        "Seguidores TikTok — perfis completos",
        "Crescimento natural e crível",
      ],
      cta: "Ver Serviços de Seguidores",
      anchor: "seguidores-tiktok-refill",
    },
    {
      icon: "💪",
      title: "Quer resultados sustentáveis?",
      desc: "Entrega contínua",
      items: [
        "Visualizações Free Ilimitadas — pague uma vez",
        "Garantia Refill nos serviços compatíveis",
        "Suporte humano para acompanhamento",
        "Resultados consistentes dia após dia",
      ],
      cta: "Ver Serviços Contínuos",
      anchor: "visualizacoes-tiktok-free",
    },
  ],
  faq: [
    {
      q: "Comprar seguidores TikTok é seguro?",
      a: "Sim. O Clou oferece entrega gradual e garantia de reposição, minimizando qualquer risco para seu perfil. Trabalhamos com métodos discretos e naturais.",
    },
    {
      q: "Quanto tempo leva para os seguidores chegarem?",
      a: "A entrega começa em poucas horas após a confirmação do pedido. O volume total é entregue gradualmente para parecer natural.",
    },
    {
      q: "Vocês vendem seguidores brasileiros?",
      a: "Temos seguidores brasileiros e mundiais. Você escolhe no momento da compra qual se adequa melhor ao seu perfil.",
    },
    {
      q: "E se os seguidores caírem?",
      a: "Oferecemos garantia refill nos serviços compatíveis. Se cair dentro do período de garantia, a gente repõe sem custo.",
    },
    {
      q: "Preciso dar minha senha do TikTok?",
      a: "Não. Nunca pedimos sua senha. Você só informa o link do seu perfil ou vídeo — nada mais.",
    },
    {
      q: "Funciona para qualquer tipo de conta?",
      a: "Sim. Perfis pessoais, criadores, marcas, lojas — todos podem usar. Basta ter um perfil público ou link de vídeo válido.",
    },
  ],
};

export const tiktokServiceTags: Record<string, { badge: string; variant: "popular" | "best-value" | "fast" | "guarantee" }> = {
  "visualizacoes-tiktok-ultrafast": { badge: "⚡ Ultra Fast", variant: "fast" },
  "visualizacoes-tiktok-free": { badge: "💰 Free Ilimitado", variant: "best-value" },
  "visualizacoes-tiktok-500k": { badge: "🚀 500K/hora", variant: "fast" },
  "curtidas-tiktok-refill": { badge: "🛡️ Refill 30d", variant: "guarantee" },
  "curtidas-tiktok-25k": { badge: "⚡ 25K/dia", variant: "fast" },
  "seguidores-tiktok-refill": { badge: "🛡️ Refill 30d", variant: "guarantee" },
  "seguidores-tiktok-hq": { badge: "💎 Alta Qualidade", variant: "popular" },
};
