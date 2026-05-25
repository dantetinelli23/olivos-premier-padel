import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import LocationSection from "@/components/sections/LocationSection";
import ScrollIndicator from "@/components/ui/ScrollIndicator";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Olivo's Premier Padel — Pádel de alto nivel en Mendoza",
  description:
    "Tres canchas premium con tecnología Smart Court, iluminación profesional de 1.500 lux y un complejo pensado para jugadores apasionados. Vistalba, Mendoza.",
};

const ArrowRight = () => (
  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

export default function HomePage() {
  return (
    <>
      <ScrollReveal />

      {/* Hero */}
      <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden">
        <Image
          src="/logo-hero-2.png"
          alt="Olivo's Premier Padel - canchas de pádel con vista a la cordillera de los Andes"
          fill
          priority
          className="object-cover -z-10"
          style={{ objectPosition: "center 65%" }}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-blanco-lino/30 -z-10" aria-hidden="true" />

        {/* Content */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 w-full">
          <div className="max-w-3xl">
            <div className="inline-block bg-blanco-lino/90 px-4 py-2 rounded mb-6">
              <span className="eyebrow text-carbon-olivado">{SITE_CONFIG.name.toUpperCase()}</span>
            </div>

            <h1 className="text-[56px] md:text-[72px] font-serif text-carbon-olivado mb-6 leading-[0.95] tracking-[-0.025em]">
              Pádel de alto nivel<br />en Mendoza.
            </h1>

            <p className="text-[16px] md:text-xl text-carbon-olivado mb-8 max-w-2xl leading-relaxed">
              Tres canchas premium con tecnología Smart Court, iluminación profesional y un complejo pensado para jugadores apasionados.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={SITE_CONFIG.reservationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary bg-oliva-profundo text-blanco-lino px-7 py-4 rounded text-[14px] font-medium tracking-wide flex items-center justify-center"
              >
                Reservar cancha
                <ArrowRight />
              </a>
              <a
                href="#intro"
                className="bg-transparent border border-carbon-olivado text-carbon-olivado px-7 py-4 rounded text-[14px] font-medium tracking-wide flex items-center justify-center hover:bg-arena-calida transition-colors"
              >
                Conocer el complejo
              </a>
            </div>
          </div>
        </div>

        <ScrollIndicator />
      </section>

      {/* Data Strip */}
      <section className="border-t border-b border-carbon-olivado/20 bg-blanco-lino">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 py-6">
          <div className="grid grid-cols-3 gap-0 divide-x divide-carbon-olivado/20">
            {[
              { label: "CANCHAS", value: "Full Panorámicas 360°" },
              { label: "ILUMINACIÓN", value: "Profesional (1.500 lux)" },
              { label: "TECNOLOGÍA", value: "Smart Court" },
            ].map((item) => (
              <div key={item.label} className="px-4 md:px-8 text-center">
                <div className="eyebrow text-carbon-olivado/60 mb-2">{item.label}</div>
                <div className="font-serif text-[22px] md:text-3xl text-carbon-olivado">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section id="intro" className="py-12 md:py-16 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-center">
            <div className="md:col-span-3">
              <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight mb-8 leading-[1.05]">
                Un lugar pensado para jugar mejor.
              </h2>
              <p className="text-[16px] leading-[1.65] text-carbon-olivado mb-4">
                Olivo&apos;s es un complejo de pádel premium con canchas de nivel internacional, tecnología integrada y una visión que combina deporte, comunidad y bienestar.
              </p>
              <Link
                href="/nosotros"
                className="inline-flex items-center text-carbon-olivado font-medium hover:text-oliva-profundo transition-colors"
              >
                Conocer más
                <ArrowRight />
              </Link>
            </div>

            <div className="md:col-span-2">
              <div className="aspect-[4/5] bg-gradient-to-br from-arena-calida to-patina-clara rounded-lg overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <div className="text-center text-carbon-olivado/40 text-xs font-sans">
                    Foto vertical del complejo con vista a la precordillera
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-12 md:py-16 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-12 md:mb-16">
            <div className="eyebrow text-carbon-olivado/60 mb-3">SERVICIOS</div>
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Pádel, formación<br />y mucho más.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                href: "/padel",
                label: "PÁDEL",
                title: "Tres canchas de nivel internacional.",
                gradient: "from-patina-clara to-oliva-profundo",
                lightText: true,
                placeholder: "Foto de cancha panorámica iluminada",
              },
              {
                href: "/formacion",
                label: "FORMACIÓN",
                title: "Academia, clínicas y torneos.",
                gradient: "from-arena-calida to-bronce-dorado",
                lightText: false,
                placeholder: "Foto de entrenamiento en cancha",
              },
              {
                href: "/amenities",
                label: "AMENITIES",
                title: "Todo lo que necesitás para jugar bien.",
                gradient: "from-arena-calida to-patina-clara",
                lightText: false,
                placeholder: "Foto de vestuarios y estacionamiento",
              },
            ].map((card) => (
              <div key={card.href} className="card-hover group cursor-pointer">
                <div className="bg-arena-calida rounded-lg overflow-hidden border-b-2 border-carbon-olivado/10">
                  <div
                    className={`aspect-[4/5] bg-gradient-to-br ${card.gradient} relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 flex items-center justify-center p-8">
                      <div
                        className={`text-center text-xs font-sans ${
                          card.lightText ? "text-blanco-lino/60" : "text-carbon-olivado/40"
                        }`}
                      >
                        {card.placeholder}
                      </div>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="eyebrow text-carbon-olivado/60 mb-2">{card.label}</div>
                    <h3 className="font-serif text-[22px] text-carbon-olivado mb-3">
                      {card.title}
                    </h3>
                    <Link
                      href={card.href}
                      className="inline-flex items-center text-carbon-olivado font-medium text-sm hover:text-oliva-profundo transition-colors"
                    >
                      Ver más
                      <ArrowRight />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Olivo's */}
      <section className="py-12 md:py-16 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-16">
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Por qué Olivo&apos;s es distinto.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {[
              {
                title: "Canchas de nivel internacional",
                desc: "1.500 lux de iluminación, césped DTX9600 profesional, diseño panorámico 360° y vidrios templados de 12mm.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                ),
              },
              {
                title: "Tecnología Smart Court",
                desc: "Cámaras inteligentes y automatización en cada cancha. Grabación automática, marcadores digitales y análisis de partido.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2"
                  />
                ),
              },
              {
                title: "Ubicación privilegiada",
                desc: "Al pie de la cordillera de los Andes, en Vistalba. Entorno natural único que no encontrás en ningún otro club de Mendoza.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                ),
              },
              {
                title: "Visión integral del deporte",
                desc: "Pádel, formación técnica, competición y wellness en un solo lugar. Un club pensado para jugadores apasionados por su deporte.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                ),
              },
            ].map((pillar) => (
              <div key={pillar.title}>
                <div className="mb-4">
                  <svg className="w-10 h-10 text-carbon-olivado" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {pillar.icon}
                  </svg>
                </div>
                <h3 className="font-serif text-[22px] md:text-2xl text-carbon-olivado mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm md:text-[16px] leading-[1.65] text-carbon-olivado/80">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coming Soon */}
      <section className="py-16 md:py-20 bg-arena-calida fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-12">
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Lo que se viene.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-10">
            {[
              {
                title: "Recovery Room",
                desc: "Sauna seco, crioterapia e hidromasajes. Recuperación profesional post-partido.",
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />,
              },
              {
                title: "Bar gastronómico",
                desc: "Reconocido bar gastronómico de Mendoza, con buen nivel y patio cervecero. El cierre ideal para cada partido.",
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />,
              },
              {
                title: "Sistema de membresías",
                desc: "Planes individuales, familiares y empresariales. Descuentos en todos los servicios del complejo.",
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />,
              },
              {
                title: "Nuevos servicios wellness",
                desc: "El complejo seguirá expandiéndose con servicios pensados para el bienestar integral de los jugadores.",
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />,
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blanco-lino flex items-center justify-center">
                  <svg className="w-6 h-6 text-carbon-olivado" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {item.icon}
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-[22px] text-carbon-olivado mb-1">{item.title}</h3>
                  <p className="text-sm text-carbon-olivado/80 leading-relaxed mb-1">{item.desc}</p>
                  <span className="eyebrow text-carbon-olivado/50" style={{ fontSize: "10px" }}>PRÓXIMAMENTE</span>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/proximamente"
            className="inline-flex items-center text-carbon-olivado font-medium hover:text-oliva-profundo transition-colors"
          >
            Ver todo el plan de expansión
            <ArrowRight />
          </Link>
        </div>
      </section>

      {/* Instagram */}
      <section className="py-16 md:py-20 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight mb-4">
              Seguinos.
            </h2>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-carbon-olivado font-medium hover:text-oliva-profundo transition-colors"
            >
              {SITE_CONFIG.instagram}
              <svg className="ml-2 w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              "from-patina-clara to-arena-calida",
              "from-arena-calida to-bronce-dorado",
              "from-oliva-profundo to-patina-clara",
            ].map((grad, i) => (
              <a
                key={i}
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`aspect-square bg-gradient-to-br ${grad} rounded overflow-hidden hover:opacity-90 transition-opacity`}
              >
                <div className="w-full h-full flex items-center justify-center p-4">
                  <div className={`text-center text-xs font-sans ${i === 2 ? "text-blanco-lino/40" : "text-carbon-olivado/40"}`}>
                    Post {i + 1}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <LocationSection />
    </>
  );
}
