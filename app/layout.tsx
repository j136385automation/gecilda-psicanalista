import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gecilda-psicologia.j136385.chatgpt.site"),
  title: "Gecilda Santos | Psicanálise em Campinas e online",
  description:
    "Psicanálise para adultos com Gecilda Santos. Atendimento presencial em Campinas/SP e online no Brasil e exterior.",
  keywords: [
    "psicanalista em Campinas",
    "psicanálise online",
    "atendimento psicanalítico",
    "ansiedade",
    "autoconhecimento",
  ],
  authors: [{ name: "Gecilda Santos" }],
  openGraph: {
    title: "Gecilda Santos | Psicanálise em Campinas e online",
    description:
      "Está se sentindo mal e precisa conversar? Um espaço de escuta cuidadosa, presencial em Campinas e online.",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/gecilda-santos-retrato.webp", width: 640, height: 640, alt: "Gecilda Santos, psicanalista" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gecilda Santos | Psicanálise em Campinas e online",
    description:
      "Escuta psicanalítica presencial em Campinas e online para adultos.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: "Gecilda Santos — Psicanálise",
      description:
        "Escuta psicanalítica para adultos, presencial em Campinas/SP e online.",
      areaServed: ["Campinas", "Brasil"],
      telephone: "+55 19 99446-3479",
      email: "gecildass172345@gmail.com",
      sameAs: ["https://instagram.com/gecildapsicanalise"],
      employee: {
        "@type": "Person",
        name: "Gecilda Santos",
        jobTitle: "Psicanalista",
        image: "/gecilda-santos-retrato.webp",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Campinas",
        addressRegion: "SP",
        addressCountry: "BR",
      },
    },
    {
      "@type": "WebSite",
      name: "Gecilda Santos — Psicanálise",
      inLanguage: "pt-BR",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${display.variable} ${sans.variable}`}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
