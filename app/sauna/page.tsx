import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import LocationSection from "@/components/sections/LocationSection";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Sauna",
  description:
    "Sauna finlandés de calor seco para recuperación muscular. Temperatura 80-90°C, capacidad 6 personas, madera de pino nórdico.",
};

const ArrowRight = () => (
  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

const benefits = [
  {
    title: "Recuperación muscular",
    desc: "El calor seco (80-90°C) aumenta la circulación sanguínea, acelera la eliminación de ácido láctico y reduce el dolor muscular post-partido.",
  },
  {
    title: "Mejora del sueño",
    desc: "Una sesión de 15-20 minutos después del entrenamiento regula el sistema nervioso y mejora la calidad del descanso nocturno.",
  },
  {
    title: "Detoxificación",
    desc: "La sudoración profunda elimina toxinas acumuladas durante el esfuerzo físico intenso.",
  },
  {
    title: "Resistencia cardiovascular",
    desc: "El uso regular fortalece el sistema cardiovascular, aumentando la resistencia en partidos largos.",
  },
  {
    title: "Concentración mental",
    desc: "El calor induce un estado de relajación profunda que mejora la claridad mental y reduce el estrés competitivo.",
  },
];

export default function SaunaPage() {
  return (
    <>
      <ScrollReveal />

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-bronce-dorado via-arena-calida to-patina-clara">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-carbon-olivado/30 text-xs font-sans px-8">
              Foto: interior sauna, madera natural, iluminación cálida
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 py-24 text-center">
          <div className="eyebrow text-carbon-olivado/70 mb-6">SAUNA</div>
          <h1 className="text-[56px] md:text-[72px] font-serif text-carbon-olivado mb-8 leading-[0.95] tracking-[-0.02em]">
            Calor seco.<br />Mente limpia.
          </h1>
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary bg-oliva-profundo text-blanco-lino px-7 py-4 rounded text-[14px] font-medium tracking-wide inline-flex items-center justify-center"
          >
            Reservar por WhatsApp
            <ArrowRight />
          </a>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-12">
            <div className="eyebrow text-carbon-olivado/60 mb-3">BENEFICIOS</div>
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Para jugadores serios.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((b, i) => (
              <div key={b.title} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-arena-calida flex items-center justify-center">
                  <svg className="w-5 h-5 text-carbon-olivado" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {i === 0 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />}
                    {i === 1 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />}
                    {i === 2 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />}
                    {i === 3 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />}
                    {i === 4 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />}
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-xl text-carbon-olivado mb-1">{b.title}</h3>
                  <p className="text-base leading-relaxed text-carbon-olivado/80">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="py-20 md:py-32 bg-arena-calida fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-12">
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Especificaciones.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: "80-90°C", label: "TEMPERATURA" },
              { value: "6 personas", label: "CAPACIDAD" },
              { value: "15-20 min", label: "DURACIÓN RECOMENDADA" },
              { value: "Finlandés", label: "TIPO" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-4xl font-serif text-carbon-olivado mb-2">{s.value}</div>
                <p className="eyebrow text-carbon-olivado/60">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 max-w-2xl mx-auto">
            <p className="text-center text-sm leading-relaxed text-carbon-olivado/80">
              Madera de pino nórdico · Estufa eléctrica profesional · Iluminación LED regulable ·
              Sistema de ventilación controlado · Ducha fría externa
            </p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { grad: "from-bronce-dorado to-arena-calida", label: "Interior sauna" },
              { grad: "from-arena-calida to-patina-clara", label: "Detalle madera" },
              { grad: "from-patina-clara to-bronce-dorado", label: "Zona ducha" },
            ].map((item) => (
              <div
                key={item.label}
                className={`aspect-square bg-gradient-to-br ${item.grad} rounded-lg overflow-hidden`}
              >
                <div className="w-full h-full flex items-center justify-center p-8">
                  <div className="text-center text-carbon-olivado/30 text-xs font-sans">
                    {item.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to reserve */}
      <section className="py-20 md:py-32 bg-arena-calida fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 text-center">
          <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight mb-6">
            Cómo reservar.
          </h2>
          <p className="text-[16px] text-carbon-olivado/80 mb-8 max-w-2xl mx-auto">
            Las sesiones de sauna se reservan exclusivamente por WhatsApp. Turnos de 30 minutos.
            Disponible después de tu partido o como servicio independiente.
          </p>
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
      </section>

      <LocationSection />
    </>
  );
}
