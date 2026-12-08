export const telegramContent = {
  hero: {
    title: "Impulsione seu Telegram",
    subtitle:
      "Membros e visualizações para seus grupos e canais. Pagamento via Pix, entrega rápida.",
    stats: [
      { value: "✈️", label: "Serviços Telegram", suffix: "" },
      { value: "R$ 0,XX", label: "Preço inicial", suffix: "/mil" },
      { value: "0-24h", label: "Entrega em", suffix: " horas" },
      { value: "💚", label: "Pagamento", suffix: " Pix" },
    ],
  },
  triggers: [
    {
      icon: "📈",
      title: "Mais membros = mais autoridade",
      desc: "Canais e grupos com mais membros passam mais credibilidade e aparecem mais nas pesquisas do Telegram. Atraia inscrições orgânicas naturalmente.",
    },
    {
      icon: "👀",
      title: "Visualizações dão credibilidade",
      desc: "Posts com muitas visualizações passam a impressão de conteúdo relevante. Aumente o alcance das suas mensagens em grupos e canais.",
    },
    {
      icon: "🚀",
      title: "Crescimento acelerado",
      desc: "Combine membros e visualizações para dar um impulso completo ao seu projeto no Telegram. Resultados consistentes em poucas horas.",
    },
    {
      icon: "🛡️",
      title: "Compra segura com garantia",
      desc: "Serviços com garantia de reposição. Sua compra protegida, seu canal seguro. Sem senha — só o link do grupo ou canal.",
    },
  ],
  guide: [
    {
      icon: "👥",
      title: "Quer mais membros?",
      desc: "Membros de qualidade",
      items: [
        "Membros Telegram c/ Refill (garantia 30d)",
        "Aumenta a credibilidade do grupo/canal",
        "Melhora a posição em pesquisas",
        "Atrai membros orgânicos naturalmente",
      ],
      cta: "Ver Serviços de Membros",
      anchor: "membros-telegram-refill",
    },
    {
      icon: "👀",
      title: "Quer mais visualizações?",
      desc: "Views em posts",
      items: [
        "Visualizações para posts do Telegram (50K/dia)",
        "Visualizações econômicas para alta frequência",
        "Aumenta o alcance de cada mensagem",
        "Perfeito para canais de conteúdo",
      ],
      cta: "Ver Serviços de Visualizações",
      anchor: "visualizacoes-telegram-posts",
    },
    {
      icon: "💪",
      title: "Quer resultados completos?",
      desc: "Combine serviços",
      items: [
        "Membros + Visualizações = crescimento completo",
        "Entrega gradual e natural",
        "Suporte humano para acompanhamento",
        "Garantia refill nos serviços compatíveis",
      ],
      cta: "Ver Todos os Serviços",
      anchor: "membros-telegram-refill",
    },
  ],
  faq: [
    {
      q: "Funciona em grupos e canais do Telegram?",
      a: "Sim. Funciona tanto em grupos quanto em canais. Basta informar o link do grupo, canal ou post específico.",
    },
    {
      q: "Os membros são contas reais?",
      a: "Sim, são membros de contas reais do Telegram que entram no seu grupo ou canal.",
    },
    {
      q: "Preciso dar acesso ao meu grupo?",
      a: "Não. Você só informa o link do seu grupo ou canal do Telegram. Nunca pedimos sua senha.",
    },
    {
      q: "Os membros interagem no grupo?",
      a: "São membros para volume. Se precisa de interação, combine com nosso serviço de visualizações de posts.",
    },
    {
      q: "E se os membros caírem?",
      a: "Oferecemos garantia refill nos serviços compatíveis. Se cair dentro do período de garantia, a gente repõe sem custo.",
    },
    {
      q: "Qual a diferença entre os serviços de visualizações?",
      a: "O serviço de 50K/dia é mais rápido. O econômico é mais barato mas a entrega é mais lenta — ideal para alta frequência de posts.",
    },
  ],
};

export const telegramServiceTags: Record<string, { badge: string; variant: "popular" | "best-value" | "fast" | "guarantee" }> = {
  "visualizacoes-telegram-posts": { badge: "⚡ 50K/dia", variant: "fast" },
  "visualizacoes-telegram-barato": { badge: "💰 Menor Preço", variant: "best-value" },
  "membros-telegram-refill": { badge: "🛡️ Refill 30d", variant: "guarantee" },
};
