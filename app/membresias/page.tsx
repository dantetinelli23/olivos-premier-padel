import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import LocationSection from "@/components/sections/LocationSection";

export const metadata: Metadata = {
  title: "Membresías",
  description:
    "Membresías Olivo's Premier Padel. Acceso ilimitado a canchas, sauna y recovery room. Reservas prioritarias. Próximamente disponibles.",
};

const benefits = [
  { title: "Canchas ilimitadas", desc: "Jugá todas las veces que quieras. Sin límite de horas." },
  { title: "Reservas prioritarias", desc: "Reservá con 48hs de anticipación (vs. 24hs general)." },
  { title: "Sauna incluido", desc: "Acceso ilimitado después de tus partidos." },
  { title: "Recovery 30% OFF", desc: "Descuento permanente en recovery room." },
  { title: "Clínicas y eventos", desc: "Precios preferenciales en entrenamientos y torneos." },
  { title: "Invitados", desc: "Traé amigos con 20% de descuento en su turno." },
  { title: "Locker privado", desc: "Tu espacio personal en vestuarios." },
  { title: "Sin permanencia", desc: "Cancelá cuando quieras. Sin contratos largos." },
];

const faqs = [
  {
    q: "¿Cuándo van a lanzar las membresías?",
    a: "Estimamos para 2025. Los primeros en anotarse a la lista tendrán precio de lanzamiento.",
  },
  {
    q: "¿Habrá diferentes tipos de membresía?",
    a: "Sí. Membresía individual, familiar y corporativa. Detalles completos cuando lancemos.",
  },
  {
    q: "¿Puedo compartir mi membresía?",
    a: "La membresía individual es personal e intransferible. Para compartir, existe la opción familiar.",
  },
  {
    q: "¿Hay cupos limitados?",
    a: "Sí. Para mantener la calidad del servicio y evitar saturación, limitamos la cantidad de membresías activas.",
  },
];

export default function MembresiasPage() {
  return (
    <>
      <ScrollReveal />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-oliva-profundo via-patina-clara to-arena-calida" />
        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 py-24 text-center">
          <div className="eyebrow text-blanco-lino/70 mb-6">MEMBRESÍAS</div>
          <h1 className="text-[56px] md:text-[72px] font-serif text-blanco-lino mb-6 leading-[0.95] tracking-[-0.02em]">
            Una membresía.<br />Todo el complejo.
          </h1>
          <p className="text-[16px] md:text-xl text-blanco-lino/90 max-w-2xl mx-auto">
            Acceso ilimitado a canchas, sauna y recovery room. Reservas prioritarias. Precios
            preferenciales en eventos.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight mb-4">
              Qué incluye.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {benefits.map((b) => (
              <div key={b.title} className="flex items-start gap-4">
                <svg
                  className="w-6 h-6 text-oliva-profundo flex-shrink-0 mt-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <h3 className="font-serif text-[22px] text-carbon-olivado mb-1">{b.title}</h3>
                  <p className="text-sm text-carbon-olivado/80">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead form */}
      <section className="py-20 md:py-32 bg-arena-calida fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <div className="eyebrow text-carbon-olivado/60 mb-4">PRÓXIMAMENTE</div>
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight mb-6">
              Avisame cuando lance.
            </h2>
            <p className="text-[16px] leading-relaxed text-carbon-olivado/80 mb-12">
              Estamos finalizando los detalles del sistema de membresías. Dejanos tus datos y te
              avisamos cuando esté disponible.
            </p>

            <div className="bg-blanco-lino rounded-lg p-8 md:p-12 max-w-2xl mx-auto">
              <form className="space-y-4" action="#">
                {[
                  { label: "NOMBRE", type: "text", placeholder: "Tu nombre" },
                  { label: "EMAIL", type: "email", placeholder: "tu@email.com" },
                  { label: "WHATSAPP (OPCIONAL)", type: "tel", placeholder: "+54 9 261 123 4567" },
                ].map((f) => (
                  <div key={f.label} className="text-left">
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

      {/* FAQs */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-12">
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Preguntas frecuentes.
            </h2>
          </div>

          <div className="max-w-3xl space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="bg-arena-calida rounded-lg p-6">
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
