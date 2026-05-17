import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import LocationSection from "@/components/sections/LocationSection";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Olivo's Premier Padel — Pádel Premium en Mendoza",
  description:
    "Complejo de pádel premium al pie de los Andes. Canchas de competencia, sauna finlandés y recovery room en Luján de Cuyo, Mendoza.",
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

      {/* 1.1 Hero */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background placeholder */}
        <div className="absolute inset-0 bg-arena-calida flex items-center justify-center">
          <div className="text-center text-carbon-olivado/30 text-xs px-8 font-sans">
            FOTO / VIDEO DEL COMPLEJO — cordillera + canchas
          </div>
        </div>

        {/* Overlay */}
        <div className="hero-overlay absolute inset-0" />

        {/* Content */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 w-full">
          <div className="max-w-3xl">
            <div className="inline-block bg-blanco-lino/90 px-4 py-2 rounded mb-6">
              <span className="eyebrow text-carbon-olivado">{SITE_CONFIG.name.toUpperCase()}</span>
            </div>

            <h1 className="text-[56px] md:text-[72px] font-serif text-carbon-olivado mb-6 leading-[0.95] tracking-[-0.025em]">
              Tu <em>mejor</em> partido empieza acá.
            </h1>

            <p className="text-[16px] md:text-xl text-carbon-olivado mb-8 max-w-2xl leading-relaxed">
              Pádel de competencia, sauna y recovery room al pie de los Andes.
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

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-carbon-olivado/60">
          <svg className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* 1.2 Data Strip */}
      <section className="border-t border-b border-carbon-olivado/20 bg-blanco-lino">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 py-6">
          <div className="grid grid-cols-3 gap-0 divide-x divide-carbon-olivado/20">
            {[
              { label: "CANCHAS", value: "Premium" },
              { label: "SAUNA", value: "Disponible" },
              { label: "RECOVERY", value: "Room" },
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

      {/* 1.3 Introduction Block */}
      <section id="intro" className="py-12 md:py-16 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-center">
            <div className="md:col-span-3">
              <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight mb-8 leading-[1.05]">
                Un lugar pensado para jugar serio.
              </h2>
              <p className="text-[16px] leading-[1.65] text-carbon-olivado mb-4">
                Olivo&apos;s es un complejo de pádel premium al pie de los Andes. Alejado del ruido,
                pensado para jugadores que entienden que el descanso también es entrenamiento.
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

      {/* 1.4 Services */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-12 md:mb-16">
            <div className="eyebrow text-carbon-olivado/60 mb-3">SERVICIOS</div>
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Tres servicios.<br />Una sola experiencia.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                href: "/padel",
                label: "PÁDEL",
                title: "Canchas premium para jugadores serios.",
                gradient: "from-patina-clara to-oliva-profundo",
                lightText: true,
                placeholder: "Foto de cancha premium vista desde arriba",
              },
              {
                href: "/sauna",
                label: "SAUNA",
                title: "Calor seco para recuperar después del partido.",
                gradient: "from-bronce-dorado to-arena-calida",
                lightText: false,
                placeholder: "Interior de sauna madera natural",
              },
              {
                href: "/recovery",
                label: "RECOVERY ROOM",
                title: "Tu cuerpo también juega después.",
                gradient: "from-arena-calida to-patina-clara",
                lightText: false,
                placeholder: "Recovery room equipamiento profesional",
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

      {/* 1.5 Why Olivo's */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-16">
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Por qué Olivo&apos;s es distinto.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {[
              {
                title: "Ubicación privilegiada",
                desc: "Al pie de la precordillera de los Andes, entre barrios privados. Alejado del ruido, cerca de todo.",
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
                title: "Canchas premium",
                desc: "Las mejores superficies de Mendoza. Iluminación LED profesional. Climatización integral.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                ),
              },
              {
                title: "Filosofía wellness",
                desc: "Deporte, recuperación y naturaleza en un solo lugar. El rendimiento empieza con el descanso.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                ),
              },
              {
                title: "Espacio exclusivo",
                desc: "Ambiente reservado para quienes valoran la calidad sobre la cantidad. Sin aglomeraciones.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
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

      {/* 1.6 Memberships Preview */}
      <section className="py-20 md:py-32 bg-arena-calida fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight mb-6">
              Una membresía.<br />Todo el complejo.
            </h2>
            <p className="text-[16px] leading-relaxed text-carbon-olivado/80 mb-12">
              Acceso ilimitado a canchas, sauna y recovery room. Sistema de reservas prioritario.
              Precios preferenciales en eventos y clínicas.
            </p>

            <div className="bg-blanco-lino rounded-lg p-8 md:p-12 max-w-2xl mx-auto">
              <div className="eyebrow text-carbon-olivado/60 mb-4">PRÓXIMAMENTE</div>
              <h3 className="font-serif text-[22px] text-carbon-olivado mb-8">
                Avisame cuando lance
              </h3>

              <form className="space-y-4" action="#">
                {[
                  { label: "NOMBRE", type: "text", placeholder: "Tu nombre" },
                  { label: "EMAIL", type: "email", placeholder: "tu@email.com" },
                  { label: "WHATSAPP (OPCIONAL)", type: "tel", placeholder: "+54 9 261 123 4567" },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="eyebrow text-carbon-olivado/60 block mb-2">{f.label}</label>
                    <input
                      type={f.type}
                      placeholder={f.placeholder}
                      className="w-full px-4 py-3 border border-carbon-olivado/30 rounded bg-transparent text-carbon-olivado placeholder:text-carbon-olivado/40 focus:outline-none focus:border-oliva-profundo transition-colors"
                    />
                  </div>
                ))}
                <button
                  type="submit"
                  className="btn-primary w-full bg-oliva-profundo text-blanco-lino px-7 py-4 rounded text-[14px] font-medium tracking-wide mt-6"
                >
                  Anotarme
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 1.7 Gallery */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-12">
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              El complejo.
            </h2>
          </div>

          {/* Desktop masonry */}
          <div className="hidden md:block masonry-grid">
            {[
              { aspect: "aspect-[4/3]", grad: "from-patina-clara to-arena-calida", light: false, label: "Vista exterior del complejo" },
              { aspect: "aspect-[3/4]", grad: "from-oliva-profundo to-patina-clara", light: true, label: "Cancha iluminada al atardecer" },
              { aspect: "aspect-square", grad: "from-arena-calida to-bronce-dorado", light: false, label: "Detalle interior sauna" },
              { aspect: "aspect-[4/3]", grad: "from-patina-clara to-oliva-profundo", light: true, label: "Vista de la precordillera" },
              { aspect: "aspect-[3/4]", grad: "from-bronce-dorado to-arena-calida", light: false, label: "Recovery room equipamiento" },
              { aspect: "aspect-[4/3]", grad: "from-arena-calida to-patina-clara", light: false, label: "Estacionamiento y acceso" },
            ].map((item, i) => (
              <div key={i} className="masonry-grid-item">
                <div className={`${item.aspect} bg-gradient-to-br ${item.grad} rounded-lg overflow-hidden`}>
                  <div className="w-full h-full flex items-center justify-center p-4">
                    <div className={`text-center text-xs font-sans ${item.light ? "text-blanco-lino/40" : "text-carbon-olivado/30"}`}>
                      {item.label}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile horizontal scroll */}
          <div className="md:hidden overflow-x-auto">
            <div className="flex gap-4 pb-4" style={{ scrollSnapType: "x mandatory" }}>
              {[
                { grad: "from-patina-clara to-arena-calida", light: false, label: "Vista exterior" },
                { grad: "from-oliva-profundo to-patina-clara", light: true, label: "Cancha iluminada" },
                { grad: "from-arena-calida to-bronce-dorado", light: false, label: "Sauna interior" },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`flex-none w-[85vw] aspect-[4/3] bg-gradient-to-br ${item.grad} rounded-lg`}
                  style={{ scrollSnapAlign: "start" }}
                >
                  <div className="w-full h-full flex items-center justify-center p-4">
                    <div className={`text-center text-xs font-sans ${item.light ? "text-blanco-lino/40" : "text-carbon-olivado/30"}`}>
                      {item.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 1.8 Coming Soon */}
      <section className="py-20 md:py-32 bg-arena-calida fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-12">
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Lo que viene.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Sistema de membresías",
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />,
              },
              {
                title: "Sistema de reservas propio",
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />,
              },
              {
                title: "Clínicas y entrenamientos",
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />,
              },
              {
                title: "Servicios wellness adicionales",
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />,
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
                  <p className="eyebrow text-carbon-olivado/60">PRÓXIMAMENTE</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 1.9 Instagram */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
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

      {/* Location */}
      <LocationSection />
    </>
  );
}
