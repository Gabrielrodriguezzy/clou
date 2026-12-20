import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import { faqSchema, productSchemas } from "@/components/JsonLd";
import ThemeProvider from "@/components/ThemeProvider";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import WhatsAppButton from "@/components/WhatsAppButton";
import CookieBanner from "@/components/CookieBanner";

// ─── Site URL (hardcoded — não usar env var pra não quebrar canonical) ───
const siteUrl = "https://cloustore.online";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});


export const metadata: Metadata = {
  title: {
    default: "Comprar Seguidores, Curtidas e Visualizações com Pix | Clou",
    template: "%s | Clou",
  },
  description:
    "Compre seguidores no Instagram com Pix, entrega em minutos. Seguidores brasileiros, curtidas, visualizações para TikTok, YouTube e mais. Painel SMM com melhor preço.",
  keywords: "comprar seguidores, comprar curtidas, comprar visualizações, seguidores instagram, painel smm, pix",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "Comprar Seguidores, Curtidas e Visualizações com Pix | Clou",
    description:
      "Compre seguidores no Instagram com Pix, entrega em minutos. Seguidores brasileiros, curtidas, visualizações para TikTok, YouTube e mais. Painel SMM com melhor preço.",
    type: "website",
    locale: "pt_BR",
    siteName: "Clou",
  },
  twitter: {
    card: "summary_large_image",
    title: "Comprar Seguidores, Curtidas e Visualizações com Pix | Clou",
    description:
      "Compre seguidores no Instagram com Pix, entrega em minutos. Seguidores brasileiros, curtidas, visualizações para TikTok, YouTube e mais.",
  },
  icons: {
    icon: [{ url: "/logo-clou.png", type: "image/png", sizes: "1024x1024" }],
    apple: [{ url: "/logo-clou.png", sizes: "1024x1024" }],
    shortcut: "/logo-clou.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Clou",
  url: siteUrl,
  description:
    "Plataforma de impulsionamento digital. Compre seguidores, curtidas e visualizações para Instagram, TikTok, YouTube e Telegram.",
  foundingDate: "2026",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Franco da Rocha",
    addressRegion: "SP",
    addressCountry: "BR",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={inter.variable}>
      <head>
        <link rel="dns-prefetch" href="https://clou-backend.onrender.com" />
                <link rel="preconnect" href="https://clou-backend.onrender.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <meta name="google-site-verification" content="ErbeQPJdU6exlWUO5K-dj5htDYmt1wnxyxCUnkmOC8c" />
      </head>
      <body className="antialiased min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-gray-200 transition-colors" style={{ fontFamily: "var(--font-inter), system-ui, -apple-system, sans-serif" }}>
        <ThemeProvider>
          <GoogleAnalytics />
          <JsonLd data={organizationSchema} />
          <JsonLd data={faqSchema} />
          {productSchemas.map((s, i) => <JsonLd key={i} data={s} />)}
          <WhatsAppButton />
          <CookieBanner />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
