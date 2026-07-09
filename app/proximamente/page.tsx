import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import ScrollIndicator from "@/components/ui/ScrollIndicator";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Próximamente",
  description:
    "Recovery Room, bar gastronómico y sistema de membresías. El plan de expansión de Olivo's Premier Padel en Mendoza.",
};

const ArrowRight = () => (
  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

const recoveryCards = [
  {
    label: "SAUNA SECO",
    title: "Recuperación profunda con calor seco.",
    benefits: [
      "Recuperación muscular acelerada post-partido",
      "Eliminación de toxinas a través de la transpiración",
      "Mejora circulatoria y reducción de tensión",
      "Relajación profunda post-competencia",
    ],
  },
  {
    label: "CRIOTERAPIA",
    title: "Frío terapéutico para el alto rendimiento.",
    benefits: [
      "Reducción de inflamación post-partido",
      "Recuperación muscular acelerada",
      "Beneficios cardiovasculares comprobados",
      "Mejora del rendimiento en competencias consecutivas",
    ],
  },
  {
    label: "HIDROMASAJES",
    title: "Recuperación activa con agua caliente.",
    benefits: [
      "Alivio inmediato de tensión muscular",
      "Mejora del flujo sanguíneo y circulación",
      "Recuperación profunda de articulaciones",
      "Bienestar general y reducción del estrés",
    ],
  },
];

const membershipBenefits = [
  "Descuentos en canchas y torneos",
  "Prioridad en reserva de turnos",
  "Descuentos en el bar gastronómico",
  "Descuentos en Recovery Room",
  "Descuentos en alquiler de paletas",
];

export default function ProximamentePage() {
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
          <div className="eyebrow text-carbon-olivado/70 mb-6">PRÓXIMAMENTE</div>
          <h1 className="text-[56px] md:text-[72px] font-serif text-carbon-olivado mb-6 leading-[0.95] tracking-[-0.02em]">
            El complejo<br />sigue creciendo.
          </h1>
          <p className="text-[16px] md:text-xl text-carbon-olivado/80 max-w-2xl mx-auto leading-relaxed">
            Recovery Room, bar gastronómico y membresías. El plan de expansión de Olivo&apos;s está en marcha.
          </p>
        </div>
        <ScrollIndicator />
      </section>

      {/* Recovery Room */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-6">
            <div className="inline-block bg-carbon-olivado text-blanco-lino px-3 py-1 rounded text-[11px] font-medium tracking-wider uppercase mb-4">
              Próximamente
            </div>
          </div>
          <div className="mb-12">
            <div className="eyebrow text-carbon-olivado/60 mb-3">RECOVERY ROOM</div>
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight mb-4">
              Recuperación post-partido.
            </h2>
            <p className="text-[16px] text-carbon-olivado/80 max-w-2xl leading-relaxed">
              El rendimiento deportivo no termina cuando salís de la cancha. El Recovery Room de Olivo&apos;s está diseñado para jugadores que entienden que la recuperación es parte del entrenamiento.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {recoveryCards.map((card) => (
              <div key={card.label} className="bg-arena-calida rounded-lg p-8">
                <div className="eyebrow text-carbon-olivado/60 mb-3">{card.label}</div>
                <h3 className="font-serif text-[22px] text-carbon-olivado mb-5 leading-tight">
                  {card.title}
                </h3>
                <ul className="space-y-3">
                  {card.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-carbon-olivado/80 leading-relaxed">
                      <svg className="w-4 h-4 text-oliva-profundo flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bar */}
      <section className="py-20 md:py-32 bg-arena-calida fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-carbon-olivado text-blanco-lino px-3 py-1 rounded text-[11px] font-medium tracking-wider uppercase mb-4">
                Próximamente
              </div>
              <div className="eyebrow text-carbon-olivado/60 mb-3">BAR GASTRONÓMICO</div>
              <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight mb-6 leading-tight">
                El cierre ideal para el partido.
              </h2>
              <p className="text-[16px] text-carbon-olivado/80 leading-relaxed mb-4">
                Reconocido bar gastronómico de Mendoza, con buen nivel y patio cervecero.
              </p>
              <p className="text-[16px] text-carbon-olivado/80 leading-relaxed">
                El cierre ideal para cada partido.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {["/bar-1.jpeg", "/bar-2.jpeg", "/bar-3.jpeg", "/bar-4.jpeg"].map((src, i) => (
                <div key={i} className="aspect-square rounded-lg overflow-hidden relative">
                  <Image
                    src={src}
                    alt={`Bar gastronómico Olivo's - foto ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Memberships */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto">
            <div className="inline-block bg-carbon-olivado text-blanco-lino px-3 py-1 rounded text-[11px] font-medium tracking-wider uppercase mb-4">
              Próximamente
            </div>
            <div className="eyebrow text-carbon-olivado/60 mb-3">MEMBRESÍAS</div>
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight mb-4">
              Un plan para cada jugador.
            </h2>
            <p className="text-[16px] text-carbon-olivado/80 leading-relaxed mb-10">
              Sistema de afiliación mensual o anual con planes individuales, familiares y empresariales. Acceso completo al complejo con beneficios en todos los servicios.
            </p>

            <div className="bg-arena-calida rounded-lg p-8 md:p-10 mb-12">
              <h3 className="font-serif text-[22px] text-carbon-olivado mb-6">Beneficios incluidos:</h3>
              <ul className="space-y-4">
                {membershipBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-[15px] text-carbon-olivado">
                    <svg className="w-5 h-5 text-oliva-profundo flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            {/* Lead capture form */}
            <div className="bg-carbon-olivado rounded-lg p-8 md:p-10">
              <div className="eyebrow text-blanco-lino/60 mb-4">LISTA DE ESPERA</div>
              <h3 className="font-serif text-[28px] text-blanco-lino mb-2">
                Avisame cuando lance.
              </h3>
              <p className="text-sm text-blanco-lino/70 mb-8 leading-relaxed">
                Dejá tus datos y te avisamos cuando estén disponibles las membresías y el Recovery Room.
              </p>

              <form className="space-y-4" action="#">
                <div>
                  <label className="eyebrow text-blanco-lino/60 block mb-2">NOMBRE</label>
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    className="w-full px-4 py-3 border border-blanco-lino/20 rounded bg-blanco-lino/5 text-blanco-lino placeholder:text-blanco-lino/30 focus:outline-none focus:border-blanco-lino/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="eyebrow text-blanco-lino/60 block mb-2">EMAIL</label>
                  <input
                    type="email"
                    placeholder="tu@email.com"
                    className="w-full px-4 py-3 border border-blanco-lino/20 rounded bg-blanco-lino/5 text-blanco-lino placeholder:text-blanco-lino/30 focus:outline-none focus:border-blanco-lino/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="eyebrow text-blanco-lino/60 block mb-2">WHATSAPP (OPCIONAL)</label>
                  <input
                    type="tel"
                    placeholder="+54 9 261 123 4567"
                    className="w-full px-4 py-3 border border-blanco-lino/20 rounded bg-blanco-lino/5 text-blanco-lino placeholder:text-blanco-lino/30 focus:outline-none focus:border-blanco-lino/50 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-primary w-full bg-blanco-lino text-carbon-olivado px-7 py-4 rounded text-[14px] font-medium tracking-wide mt-2 hover:bg-arena-calida transition-colors"
                >
                  Anotarme
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
