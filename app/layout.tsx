import type { Metadata } from "next";
import "./globals.css";
import { instrumentSerif, inter } from "@/lib/fonts";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: {
    default: "Olivo's Premier Padel — Pádel Premium en Mendoza",
    template: "%s — Olivo's Premier Padel",
  },
  description:
    "Complejo de pádel premium al pie de los Andes. Canchas de competencia, sauna finlandés y recovery room en Luján de Cuyo, Mendoza.",
  openGraph: {
    title: "Olivo's Premier Padel",
    description:
      "Pádel de competencia, sauna y recovery room al pie de los Andes.",
    siteName: SITE_CONFIG.name,
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es-AR"
      className={`${instrumentSerif.variable} ${inter.variable}`}
    >
      <body className="font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
