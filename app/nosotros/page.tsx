import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import LocationSection from "@/components/sections/LocationSection";
import ScrollIndicator from "@/components/ui/ScrollIndicator";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "El proyecto detrás de Olivo's Premier Padel: canchas de nivel internacional, tecnología Smart Court y una visión integral del deporte en Mendoza.",
};

const ArrowRight = () => (
  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

const filosofia = [
  {
    title: "La experiencia y el detalle",
    text: "Mentalidad perfeccionista detrás de cada instalación. Cada detalle pensado para que todo funcione.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
      />
    ),
  },
  {
    title: "El espíritu de equipo",
    text: "Liderazgo enfocado en el bienestar colectivo. El éxito del club se construye cuidando a quien lo opera y a quien juega.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
      />
    ),
  },
  {
    title: "Visión integral del deporte",
    text: "No solo canchas: formación, competición, recuperación y comunidad en un solo lugar. Pensado para el jugador completo.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0l4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0l-5.571 3-5.571-3"
      />
    ),
  },
  {
    title: "Inspirados en el olivo",
    text: "Símbolo de paz, fortaleza y renovación a lo largo de la historia. La filosofía detrás del nombre guía cada decisión del club.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M11 20A7 7 0 019.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10zM2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"
      />
    ),
  },
];

const teamMembers = [
  {
    name: "Martín Olivo",
    role: "FUNDADOR",
    bio: "Jugador de pádel profesional con 15 años de experiencia. La visión detrás del proyecto.",
    grad: "from-arena-calida to-patina-clara",
    light: false,
  },
  {
    name: "Laura Sánchez",
    role: "DIRECTORA DE OPERACIONES",
    bio: "Especialista en gestión deportiva. Asegura que cada detalle funcione como debe.",
    grad: "from-patina-clara to-bronce-dorado",
    light: false,
  },
  {
    name: "Diego Fernández",
    role: "COORDINADOR TÉCNICO",
    bio: "Ingeniero con experiencia en instalaciones deportivas de alto rendimiento.",
    grad: "from-bronce-dorado to-arena-calida",
    light: false,
  },
  {
    name: "Ana Romero",
    role: "WELLNESS & RECOVERY",
    bio: "Kinesióloga deportiva especializada en recuperación muscular y sauna terapéutica.",
    grad: "from-patina-clara to-oliva-profundo",
    light: true,
  },
];

export default function NosotrosPage() {
  return (
    <>
      <ScrollReveal />

      {/* Block 1 — Hero */}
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
          <div className="eyebrow text-carbon-olivado/70 mb-6">NOSOTROS</div>
          <h1 className="text-[56px] md:text-[72px] font-serif text-carbon-olivado leading-[0.95] tracking-[-0.02em]">
            Más que un club de pádel.
          </h1>
        </div>
        <ScrollIndicator />
      </section>

      {/* Block 2 — El concepto */}
      <section className="py-16 md:py-24 bg-blanco-lino fade-in-up">
        <div className="max-w-[720px] mx-auto px-5 md:px-8 text-center">
          <div className="eyebrow text-carbon-olivado/60 mb-4">EL CONCEPTO</div>
          <h2 className="font-serif text-[40px] md:text-[48px] text-carbon-olivado tracking-tight mb-8 leading-tight">
            Donde la exigencia y el disfrute se encuentran.
          </h2>
          <p className="text-[16px] md:text-lg leading-[1.75] text-carbon-olivado/80">
            Creemos que el pádel es más que un deporte. Diseñamos un espacio donde la competencia
            exigente, el descanso y la comunidad se cruzan. Olivo&apos;s nace de una mirada
            perfeccionista: que cada cancha, cada detalle y cada decisión del complejo estén
            pensados para que el jugador encuentre lo que busca, sin compromisos.
          </p>
        </div>
      </section>

      {/* Block 3 — Nuestra Filosofía */}
      <section className="py-16 md:py-24 bg-arena-calida fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Nuestra filosofía.
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
            {filosofia.map((card) => (
              <div key={card.title} className="bg-blanco-lino rounded-lg p-6 md:p-8 text-center">
                <div className="mb-5 flex justify-center">
                  <svg className="w-10 h-10 text-oliva-profundo" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {card.icon}
                  </svg>
                </div>
                <h3 className="font-serif text-[20px] text-carbon-olivado mb-3 leading-tight">
                  {card.title}
                </h3>
                <p className="text-sm text-carbon-olivado/80 leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Block 4 — La historia */}
      <section className="py-16 md:py-24 bg-blanco-lino fade-in-up">
        <div className="max-w-[720px] mx-auto px-5 md:px-8">
          <div className="eyebrow text-carbon-olivado/60 mb-4">EL PROYECTO</div>
          <h2 className="font-serif text-[40px] md:text-[48px] text-carbon-olivado tracking-tight mb-10 leading-tight">
            Cómo nace Olivo&apos;s.
          </h2>
          <div className="space-y-6">
            <p className="text-[16px] md:text-lg leading-[1.75] text-carbon-olivado/80">
              Olivo&apos;s nace de una visión clara: que en Mendoza haga falta un complejo de pádel
              donde el nivel de las canchas, la experiencia del jugador y la estructura del negocio
              estén a la altura del deporte que se viene jugando.
            </p>
            <p className="text-[16px] md:text-lg leading-[1.75] text-carbon-olivado/80">
              Decidimos no hacer un club más. Apostamos por canchas que cumplen con estándares
              internacionales, tecnología en cada superficie, y una visión integral que va a sumar
              formación, competición y wellness a lo largo del tiempo.
            </p>
            <p className="text-[16px] md:text-lg leading-[1.75] text-carbon-olivado/80">
              Detrás del proyecto hay una administración comprometida, enfocada en construir algo que dure,
              que crezca y que esté a la altura de quienes lo eligen.
            </p>
          </div>
        </div>
      </section>

      {/* Block 5 — El símbolo del olivo */}
      <section className="py-20 md:py-28 bg-arena-calida fade-in-up">
        <div className="max-w-[760px] mx-auto px-5 md:px-8 text-center">
          <div className="eyebrow text-carbon-olivado/60 mb-4">EL NOMBRE</div>
          <h2 className="font-serif text-[40px] md:text-[48px] text-carbon-olivado tracking-tight mb-10 leading-tight">
            <em>Por qué Olivo&apos;s.</em>
          </h2>
          <div className="space-y-6">
            <p className="text-[16px] md:text-lg leading-[1.75] text-carbon-olivado/80">
              El nombre viene del apellido familiar. Pero también del árbol.
            </p>
            <p className="text-[16px] md:text-lg leading-[1.75] text-carbon-olivado/80">
              El olivo ha sido considerado durante miles de años un símbolo de paz, sabiduría y
              renovación. En la cultura mediterránea, en la Biblia, en la mitología griega, el olivo
              aparece una y otra vez como símbolo de fortaleza, conexión y bendición.
            </p>
            <p className="text-[16px] md:text-lg leading-[1.75] text-carbon-olivado font-medium">
              No es casualidad que el complejo lleve este nombre. Es una declaración de propósito.
            </p>
          </div>
        </div>
      </section>

      {/* Block 6 — Nuestro equipo */}
      <section className="py-16 md:py-24 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-16 text-center">
            <p className="eyebrow text-carbon-olivado/60 mb-4">EQUIPO</p>
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Nuestro equipo.
            </h2>
          </div>

          {/* Desktop: 4 cols */}
          <div className="hidden md:grid md:grid-cols-4 gap-8">
            {teamMembers.map((m) => (
              <div key={m.name}>
                <div className={`aspect-[3/4] bg-gradient-to-br ${m.grad} rounded-lg mb-4 overflow-hidden`}>
                  <div className="w-full h-full flex items-center justify-center p-8">
                    <div className={`text-center text-xs font-sans ${m.light ? "text-blanco-lino/40" : "text-carbon-olivado/40"}`}>
                      Foto profesional vertical
                    </div>
                  </div>
                </div>
                <h3 className="font-serif text-[20px] text-carbon-olivado mb-1">{m.name}</h3>
                <p className="text-[12px] font-medium tracking-[0.18em] text-oliva-profundo mb-3 uppercase">
                  {m.role}
                </p>
                <p className="text-[15px] text-carbon-olivado/80 leading-[1.6]">{m.bio}</p>
              </div>
            ))}
          </div>

          {/* Mobile: horizontal scroll */}
          <div
            className="md:hidden overflow-x-auto -mx-5 px-5"
            style={{ scrollSnapType: "x mandatory", scrollbarWidth: "none" }}
          >
            <div className="flex gap-6 pb-4">
              {teamMembers.map((m) => (
                <div
                  key={m.name}
                  className="flex-none w-[280px]"
                  style={{ scrollSnapAlign: "start" }}
                >
                  <div className={`aspect-[3/4] bg-gradient-to-br ${m.grad} rounded-lg mb-4 overflow-hidden`}>
                    <div className="w-full h-full flex items-center justify-center p-8">
                      <div className={`text-center text-xs font-sans ${m.light ? "text-blanco-lino/40" : "text-carbon-olivado/40"}`}>
                        Foto profesional vertical
                      </div>
                    </div>
                  </div>
                  <h3 className="font-serif text-[20px] text-carbon-olivado mb-1">{m.name}</h3>
                  <p className="text-[12px] font-medium tracking-[0.18em] text-oliva-profundo mb-3 uppercase">
                    {m.role}
                  </p>
                  <p className="text-[15px] text-carbon-olivado/80 leading-[1.6]">{m.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Block 7 — Location + CTA */}
      <LocationSection />

      <section className="py-16 md:py-20 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 text-center">
          <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight mb-8">
            Vení a conocerlo.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={SITE_CONFIG.reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary bg-oliva-profundo text-blanco-lino px-7 py-4 rounded text-[14px] font-medium tracking-wide inline-flex items-center justify-center"
            >
              Reservar tu primera cancha
              <ArrowRight />
            </a>
            <Link
              href="/contacto"
              className="bg-transparent border border-carbon-olivado text-carbon-olivado px-7 py-4 rounded text-[14px] font-medium tracking-wide inline-flex items-center justify-center hover:bg-arena-calida transition-colors"
            >
              Contactarnos
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
