import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import LocationSection from "@/components/sections/LocationSection";
import ScrollIndicator from "@/components/ui/ScrollIndicator";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Pádel",
  description:
    "3 canchas de pádel premium en Mendoza. Superficie DTX9600 12mm, iluminación 1.500 lux LED 200W, tecnología Smart Court y diseño panorámico 360°.",
};

const ArrowRight = () => (
  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

const specs = [
  {
    title: "Canchas",
    detail: "3 canchas premium",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />,
  },
  {
    title: "Duración del turno",
    detail: "90 minutos por turno",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />,
  },
  {
    title: "Iluminación",
    detail: "Proyectores LED 200W IP66 IK10 · Jie Iluminación · 1.500 lux efectivos",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />,
  },
  {
    title: "Césped",
    detail: "DTX9600 texturizado 12mm · Padel Turf Professional",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />,
  },
  {
    title: "Vidrios",
    detail: "Cristal templado 12mm",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />,
  },
  {
    title: "Diseño",
    detail: "Canchas full panorámicas 360°",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />,
  },
  {
    title: "Tecnología",
    detail: "Smart Courts · Cámaras · Marcadores digitales · Automatización",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2" />,
  },
  {
    title: "Alquiler de paletas",
    detail: "Disponible en recepción",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />,
  },
];

const lightingLevels = [
  { label: "Juego recreativo / entrenamiento", lux: "200–300 lux" },
  { label: "Competición local", lux: "400–500 lux" },
  { label: "Transmisión TV profesional (World Padel Tour)", lux: "750–1.000 lux" },
  { label: "Olivo's Premier Padel", lux: "1.500 lux", highlight: true },
];

const faqs = [
  {
    q: "¿Cuánto dura un turno?",
    a: "Los turnos son de 90 minutos. Podés reservar turnos consecutivos si querés jugar más tiempo.",
  },
  {
    q: "¿Puedo alquilar paletas y pelotas?",
    a: "Sí. Contamos con paletas de pádel disponibles para alquilar en recepción. Las pelotas se venden en recepción.",
  },
  {
    q: "¿Qué incluye la reserva?",
    a: "Cancha por 90 minutos, iluminación profesional, vestuarios con duchas y estacionamiento.",
  },
  {
    q: "¿Las canchas tienen cámara?",
    a: "Sí. Cada cancha cuenta con tecnología Smart Court: cámaras inteligentes que generan recortes automáticos de los mejores puntos del partido.",
  },
  {
    q: "¿Hay clases o entrenamientos disponibles?",
    a: "Sí. Contamos con programas de academia, clases individuales y clínicas. Visitá la sección Formación y Competición para conocer todos los programas.",
  },
];

export default function PadelPage() {
  return (
    <>
      <ScrollReveal />

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <Image
          src="/logo-hero-2.png"
          alt="Olivo's Premier Padel - vista del complejo con la cordillera de los Andes"
          fill
          priority
          className="object-cover -z-10"
          style={{ objectPosition: "center 30%" }}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-blanco-lino/40 -z-10" aria-hidden="true" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 py-24 text-center">
          <div className="eyebrow text-carbon-olivado/70 mb-6">PÁDEL</div>
          <h1 className="text-[56px] md:text-[72px] font-serif text-carbon-olivado mb-8 leading-[0.95] tracking-[-0.02em]">
            Canchas de nivel<br />internacional.
          </h1>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={SITE_CONFIG.reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary bg-oliva-profundo text-blanco-lino px-7 py-4 rounded text-[14px] font-medium tracking-wide inline-flex items-center justify-center hover:bg-carbon-olivado transition-colors"
            >
              Reservar cancha
              <ArrowRight />
            </a>
            <a
              href="#galeria"
              className="bg-transparent border border-carbon-olivado/70 text-carbon-olivado px-7 py-4 rounded text-[14px] font-medium tracking-wide inline-flex items-center justify-center hover:bg-arena-calida/50 transition-colors"
            >
              Ver galería
            </a>
          </div>
        </div>
        <ScrollIndicator />
      </section>

      {/* Specs */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-16">
            <div className="eyebrow text-carbon-olivado/60 mb-3">ESPECIFICACIONES TÉCNICAS</div>
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Los datos que importan.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {specs.map((s) => (
              <div key={s.title} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-arena-calida flex items-center justify-center">
                  <svg className="w-6 h-6 text-carbon-olivado" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {s.icon}
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-[20px] text-carbon-olivado mb-1">{s.title}</h3>
                  <p className="text-sm text-carbon-olivado/80 leading-relaxed">{s.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Lighting callout */}
          <div className="bg-carbon-olivado rounded-lg p-8 md:p-10 mb-8">
            <div className="eyebrow text-blanco-lino/60 mb-3">ILUMINACIÓN</div>
            <h3 className="font-serif text-[28px] text-blanco-lino mb-4 leading-tight">
              1.500 lux. Por encima de cualquier estándar profesional.
            </h3>
            <p className="text-blanco-lino/80 text-sm mb-8 leading-relaxed">
              Nuestros proyectores LED de estadio superan ampliamente los requisitos de torneos internacionales y transmisiones televisivas.
            </p>
            <div className="space-y-3">
              {lightingLevels.map((level) => (
                <div
                  key={level.label}
                  className={`flex items-center justify-between rounded p-3 ${
                    level.highlight
                      ? "bg-blanco-lino text-carbon-olivado"
                      : "bg-blanco-lino/10 text-blanco-lino/80"
                  }`}
                >
                  <span className="text-sm">{level.label}</span>
                  <span className={`font-medium text-sm ${level.highlight ? "text-oliva-profundo" : ""}`}>
                    {level.lux}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Smart Courts callout */}
          <div className="bg-arena-calida rounded-lg p-8 md:p-10">
            <div className="eyebrow text-carbon-olivado/60 mb-3">SMART COURTS</div>
            <h3 className="font-serif text-[28px] text-carbon-olivado mb-4 leading-tight">
              Tecnología que mejora tu juego.
            </h3>
            <p className="text-[16px] text-carbon-olivado/80 mb-6 leading-relaxed">
              Cada cancha cuenta con cámaras inteligentes y automatización completa. La tecnología Smart Court trabaja para vos:
            </p>
            <ul className="space-y-3">
              {[
                "Recortes automáticos de los mejores puntos del partido",
                "Grabación de torneos y clases para análisis técnico",
                "Marcadores digitales visibles desde todos los ángulos",
                "Contenido listo para compartir en redes sociales",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-carbon-olivado/80">
                  <svg className="w-4 h-4 text-oliva-profundo flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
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
              { aspect: "aspect-[3/4]", grad: "from-patina-clara to-arena-calida", light: false, label: "Detalle superficie DTX9600" },
              { aspect: "aspect-square", grad: "from-arena-calida to-bronce-dorado", light: false, label: "Cancha iluminada 1.500 lux" },
              { aspect: "aspect-[4/3]", grad: "from-patina-clara to-oliva-profundo", light: true, label: "Vista panorámica 360°" },
              { aspect: "aspect-[3/4]", grad: "from-bronce-dorado to-arena-calida", light: false, label: "Smart Court en acción" },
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
              {["Vista cancha", "Superficie DTX9600", "Iluminación 1.500 lux"].map((label, i) => (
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
              { n: "1", title: "Elegí", desc: "Horario, cancha y duración de tu turno." },
              { n: "2", title: "Reservá", desc: "A través de ATC Sports o por WhatsApp. Confirmación inmediata." },
              { n: "3", title: "Vení a jugar", desc: "Llegá 10 minutos antes. Estacionamiento incluido. Todo listo." },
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
              <details key={faq.q} className="bg-blanco-lino rounded-lg p-6">
                <summary className="flex items-center justify-between cursor-pointer">
                  <h3 className="font-serif text-[20px] text-carbon-olivado pr-4">{faq.q}</h3>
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
