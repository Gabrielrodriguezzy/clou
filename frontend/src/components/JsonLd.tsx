interface JsonLdProps {
  data: Record<string, unknown>;
}

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// ─── FAQ Schema (para homepage) ─────────────────────────────────────

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Preciso dar minha senha?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Não! Você só precisa fornecer o link do seu perfil. Nunca pedimos sua senha.",
      },
    },
    {
      "@type": "Question",
      name: "Quanto tempo leva para entregar?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A maioria dos serviços é entregue em até 24 horas. Alguns serviços premium podem levar até 48h.",
      },
    },
    {
      "@type": "Question",
      name: "Os seguidores são reais?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Trabalhamos com perfis reais e ativos. Oferecemos garantia de reposição.",
      },
    },
    {
      "@type": "Question",
      name: "Como funciona o pagamento?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Você deposita saldo via Pix e usa esse saldo para comprar os serviços.",
      },
    },
    {
      "@type": "Question",
      name: "Tem garantia?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sim! Oferecemos garantia de 30 dias para a maioria dos serviços. Se cair, a gente repõe.",
      },
    },
  ],
};

// ─── Product Schemas (kits) ─────────────────────────────────────────

export const productSchemas = [
  {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Kit Iniciante Clou",
    description: "100 seguidores Instagram, 50 curtidas por post, 50 visualizações stories",
    offers: {
      "@type": "Offer",
      price: "19.90",
      priceCurrency: "BRL",
      availability: "https://schema.org/InStock",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Kit Profissional Clou",
    description: "500 seguidores Instagram, 200 curtidas por post, 200 visualizações stories, 100 visualizações Reels",
    offers: {
      "@type": "Offer",
      price: "49.90",
      priceCurrency: "BRL",
      availability: "https://schema.org/InStock",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Kit Business Clou",
    description: "1.000 seguidores Instagram, 500 curtidas por post, 500 visualizações stories, 300 visualizações Reels, 100 inscritos YouTube",
    offers: {
      "@type": "Offer",
      price: "99.90",
      priceCurrency: "BRL",
      availability: "https://schema.org/InStock",
    },
  },
];