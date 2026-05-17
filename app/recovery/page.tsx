import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import LocationSection from "@/components/sections/LocationSection";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Recovery Room",
  description:
    "Recovery Room profesional con electroestimulación, masaje percusivo, compresión neumática y crioterapia. Recuperá tu cuerpo después del partido.",
};

const ArrowRight = () => (
  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

const equipment = [
  {
    title: "Electroestimulación",
    detail: "Compex · Programas de recuperación muscular",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />,
  },
  {
    title: "Masaje percusivo",
    detail: "Theragun · Liberación miofascial profunda",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
  },
  {
    title: "Compresión neumática",
    detail: "Normatec · Botas de recuperación circulatoria",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />,
  },
  {
    title: "Crioterapia localizada",
    detail: "Aplicación de frío controlado en zonas específicas",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />,
  },
  {
    title: "Foam rollers",
    detail: "Diferentes densidades · Liberación activa",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />,
  },
  {
    title: "Estiramiento asistido",
    detail: "Equipamiento para movilidad y flexibilidad",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />,
  },
];

const steps = [
  { n: "1", title: "Reservá", desc: "Por WhatsApp. Sesiones de 30-45 minutos." },
  { n: "2", title: "Consultá", desc: "Un profesional te orienta sobre qué usar según tus necesidades." },
  { n: "3", title: "Aplicá", desc: "Uso libre del equipamiento o sesión asistida." },
  { n: "4", title: "Recuperá", desc: "Volvé al día siguiente sin molestias." },
];

export default function RecoveryPage() {
  return (
    <>
      <ScrollReveal />

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-patina-clara via-arena-calida to-blanco-lino">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-carbon-olivado/30 text-xs font-sans px-8">
              Foto: recovery room, equipamiento profesional
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 py-24 text-center">
          <div className="eyebrow text-carbon-olivado/70 mb-6">RECOVERY ROOM</div>
          <h1 className="text-[56px] md:text-[72px] font-serif text-carbon-olivado mb-8 leading-[0.95] tracking-[-0.02em]">
            Tu cuerpo también<br />juega después.
          </h1>
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary bg-oliva-profundo text-blanco-lino px-7 py-4 rounded text-[14px] font-medium tracking-wide inline-flex items-center justify-center"
          >
            Consultar disponibilidad
            <ArrowRight />
          </a>
        </div>
      </section>

      {/* Equipment */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-16">
            <div className="eyebrow text-carbon-olivado/60 mb-3">EQUIPAMIENTO</div>
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">Qué incluye.</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {equipment.map((e) => (
              <div key={e.title} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-arena-calida flex items-center justify-center">
                  <svg className="w-6 h-6 text-carbon-olivado" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {e.icon}
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-[22px] text-carbon-olivado mb-2">{e.title}</h3>
                  <p className="text-sm text-carbon-olivado/80">{e.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For whom */}
      <section className="py-20 md:py-32 bg-arena-calida fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-12">
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">Para quién.</h2>
          </div>

          <div className="max-w-3xl space-y-6">
            {[
              { bold: "Jugadores competitivos", rest: " que entrenan varias veces por semana y necesitan acelerar la recuperación entre partidos." },
              { bold: "Post-lesión", rest: " o en rehabilitación. El equipamiento permite trabajar zonas específicas sin sobrecarga." },
              { bold: "Prevención", rest: " para jugadores que buscan mantener el cuerpo en estado óptimo y reducir el riesgo de lesiones crónicas." },
              { bold: "Mantenimiento general", rest: " después de un partido intenso, incluso si no tenés molestias específicas." },
            ].map((item) => (
              <p key={item.bold} className="text-[16px] leading-relaxed text-carbon-olivado">
                <strong className="font-semibold">{item.bold}</strong>{item.rest}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">Cómo funciona.</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {steps.map((s) => (
              <div key={s.n} className="text-center">
                <div className="w-16 h-16 rounded-full bg-oliva-profundo text-blanco-lino flex items-center justify-center font-serif text-[22px] mx-auto mb-6">
                  {s.n}
                </div>
                <h3 className="font-serif text-[22px] text-carbon-olivado mb-3">{s.title}</h3>
                <p className="text-sm leading-relaxed text-carbon-olivado/80">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery + CTA */}
      <section className="py-20 md:py-32 bg-arena-calida fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { grad: "from-patina-clara to-arena-calida", label: "Equipamiento Compex" },
              { grad: "from-arena-calida to-bronce-dorado", label: "Botas Normatec" },
              { grad: "from-bronce-dorado to-patina-clara", label: "Sesión recovery" },
            ].map((item) => (
              <div
                key={item.label}
                className={`aspect-[4/3] bg-gradient-to-br ${item.grad} rounded-lg overflow-hidden`}
              >
                <div className="w-full h-full flex items-center justify-center p-8">
                  <div className="text-center text-carbon-olivado/30 text-xs font-sans">{item.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary bg-oliva-profundo text-blanco-lino px-10 py-5 rounded text-[15px] font-medium tracking-wide inline-flex items-center justify-center"
            >
              Consultar disponibilidad
              <ArrowRight />
            </a>
          </div>
        </div>
      </section>

      <LocationSection />
    </>
  );
}
