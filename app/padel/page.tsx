import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import LocationSection from "@/components/sections/LocationSection";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Pádel",
  description:
    "Canchas de pádel premium en Mendoza. Superficie Mondo homologada WPT, iluminación LED profesional y climatización integral.",
};

const ArrowRight = () => (
  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

const specs = [
  {
    title: "Cantidad de canchas",
    detail: "4 canchas profesionales",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />,
  },
  {
    title: "Superficie",
    detail: "Césped sintético Mondo · Homologado WPT",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />,
  },
  {
    title: "Paredes",
    detail: "Cristal templado 12mm · Visión total",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />,
  },
  {
    title: "Iluminación",
    detail: "LED profesional · 500 lux · Sin sombras",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />,
  },
  {
    title: "Indoor / Outdoor",
    detail: "2 canchas techadas · 2 canchas al aire libre",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />,
  },
  {
    title: "Climatización",
    detail: "Canchas techadas climatizadas · Todo el año",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />,
  },
  {
    title: "Vestuarios",
    detail: "Vestuarios separados · Duchas · Lockers",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />,
  },
];

const faqs = [
  {
    q: "¿Cuál es la diferencia entre canchas techadas y al aire libre?",
    a: "Las techadas están climatizadas y permiten jugar con cualquier clima. Misma superficie Mondo, misma iluminación. Las al aire libre tienen vista directa a la cordillera y son ideales para días de buen tiempo.",
  },
  {
    q: "¿Puedo alquilar paletas y pelotas?",
    a: "Sí. Tenemos paletas de alta gama disponibles para alquiler (Bullpadel, Head, Adidas). Las pelotas se venden en recepción.",
  },
  {
    q: "¿Hay clases o entrenamientos disponibles?",
    a: "Próximamente lanzaremos clínicas técnicas y entrenamientos grupales. Anotate a la lista de espera en la sección Membresías.",
  },
  {
    q: "¿Cuánto dura un turno?",
    a: "Los turnos son de 90 minutos. Podés reservar turnos consecutivos si querés jugar más tiempo.",
  },
  {
    q: "¿Qué incluye la reserva?",
    a: "Cancha por 90 minutos, iluminación, vestuarios con duchas, estacionamiento y acceso a zonas comunes. Sauna y recovery room se contratan por separado.",
  },
];

export default function PadelPage() {
  return (
    <>
      <ScrollReveal />

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-oliva-profundo via-patina-clara to-arena-calida">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-blanco-lino/40 text-xs font-sans px-8">
              Video/Foto: cancha profesional iluminada, vista desde arriba
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 py-24 text-center">
          <div className="eyebrow text-blanco-lino/70 mb-6">PÁDEL</div>
          <h1 className="text-[56px] md:text-[72px] font-serif text-blanco-lino mb-8 leading-[0.95] tracking-[-0.02em]">
            Canchas premium.<br />Sin excusas.
          </h1>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={SITE_CONFIG.reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary bg-blanco-lino text-oliva-profundo px-7 py-4 rounded text-[14px] font-medium tracking-wide inline-flex items-center justify-center hover:bg-arena-calida transition-colors"
            >
              Reservar cancha
              <ArrowRight />
            </a>
            <a
              href="#galeria"
              className="bg-transparent border border-blanco-lino text-blanco-lino px-7 py-4 rounded text-[14px] font-medium tracking-wide inline-flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              Ver galería
            </a>
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-16">
            <div className="eyebrow text-carbon-olivado/60 mb-3">ESPECIFICACIONES</div>
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Los datos técnicos.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specs.map((s) => (
              <div key={s.title} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-arena-calida flex items-center justify-center">
                  <svg className="w-6 h-6 text-carbon-olivado" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {s.icon}
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-[22px] text-carbon-olivado mb-2">{s.title}</h3>
                  <p className="text-sm text-carbon-olivado/80">{s.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="galeria" className="py-20 md:py-32 bg-arena-calida fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-12">
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">Las canchas.</h2>
          </div>

          <div className="hidden md:block masonry-grid">
            {[
              { aspect: "aspect-[4/3]", grad: "from-oliva-profundo to-patina-clara", light: true, label: "Vista aérea cancha 1" },
              { aspect: "aspect-[3/4]", grad: "from-patina-clara to-arena-calida", light: false, label: "Detalle superficie Mondo" },
              { aspect: "aspect-square", grad: "from-arena-calida to-bronce-dorado", light: false, label: "Cancha iluminada noche" },
              { aspect: "aspect-[4/3]", grad: "from-patina-clara to-oliva-profundo", light: true, label: "Vista desde la cancha" },
              { aspect: "aspect-[3/4]", grad: "from-bronce-dorado to-arena-calida", light: false, label: "Partido en acción" },
              { aspect: "aspect-[4/3]", grad: "from-arena-calida to-patina-clara", light: false, label: "Vestuarios" },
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

          <div className="md:hidden overflow-x-auto">
            <div className="flex gap-4 pb-4" style={{ scrollSnapType: "x mandatory" }}>
              {["Vista cancha", "Detalle superficie", "Iluminación"].map((label, i) => (
                <div
                  key={i}
                  className="flex-none w-[85vw] aspect-[4/3] bg-gradient-to-br from-oliva-profundo to-patina-clara rounded-lg"
                  style={{ scrollSnapAlign: "start" }}
                >
                  <div className="w-full h-full flex items-center justify-center p-4">
                    <div className="text-center text-blanco-lino/40 text-xs font-sans">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How to reserve */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight mb-4">
              Cómo reservar.
            </h2>
            <p className="text-[16px] text-carbon-olivado/80 max-w-2xl mx-auto">
              Tres pasos. Sin complicaciones.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { n: "1", title: "Elegí", desc: "Horario, cancha (techada o al aire libre), y duración de tu turno." },
              { n: "2", title: "Reservá", desc: "A través de ATC Sports o por WhatsApp. Confirmación inmediata." },
              { n: "3", title: "Vení a jugar", desc: "Llegá 10 minutos antes. Estacionamiento incluido. Todo listo para tu partido." },
            ].map((step) => (
              <div key={step.n} className="text-center">
                <div className="w-16 h-16 rounded-full bg-oliva-profundo text-blanco-lino flex items-center justify-center font-serif text-[22px] mx-auto mb-6">
                  {step.n}
                </div>
                <h3 className="font-serif text-[22px] text-carbon-olivado mb-3">{step.title}</h3>
                <p className="text-sm leading-relaxed text-carbon-olivado/80">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href={SITE_CONFIG.reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary bg-oliva-profundo text-blanco-lino px-10 py-5 rounded text-[15px] font-medium tracking-wide inline-flex items-center justify-center"
            >
              Reservar ahora
              <ArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 md:py-32 bg-arena-calida fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-12">
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Preguntas frecuentes.
            </h2>
          </div>

          <div className="max-w-3xl space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="bg-blanco-lino rounded-lg p-6 group">
                <summary className="flex items-center justify-between cursor-pointer">
                  <h3 className="font-serif text-[22px] text-carbon-olivado pr-4">{faq.q}</h3>
                  <svg className="faq-arrow w-5 h-5 text-carbon-olivado flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-carbon-olivado/80">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <LocationSection />
    </>
  );
}
