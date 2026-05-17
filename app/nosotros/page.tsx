import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import LocationSection from "@/components/sections/LocationSection";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conocé la historia de Olivo's Premier Padel: un complejo deportivo-wellness al pie de los Andes, pensado para jugadores que entienden la diferencia entre cantidad y calidad.",
};

const ArrowRight = () => (
  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

const pillars = [
  {
    title: "Naturaleza",
    desc: "Al pie de la cordillera, rodeados de aire puro. La montaña no es decorado, es parte de la experiencia.",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
  },
  {
    title: "Deporte",
    desc: "Canchas premium, iluminación profesional, superficie de competencia. Esto es para jugar en serio.",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />,
  },
  {
    title: "Bienestar",
    desc: "Sauna, recovery room, espacios de descanso. El entrenamiento empieza cuando termina el partido.",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />,
  },
  {
    title: "Comunidad",
    desc: "Un espacio exclusivo sin ser elitista. Para quienes valoran el respeto, el nivel y el silencio.",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />,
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

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-patina-clara via-arena-calida to-bronce-dorado">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-carbon-olivado/30 text-xs font-sans px-8">
              Foto: cordillera al amanecer con complejo en primer plano
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 py-24 text-center">
          <div className="eyebrow text-carbon-olivado/70 mb-6">NOSOTROS</div>
          <h1 className="text-[56px] md:text-[72px] font-serif text-carbon-olivado leading-[0.95] tracking-[-0.02em]">
            Un lugar para volver<br />a uno mismo.
          </h1>
        </div>
      </section>

      {/* Historia / Manifiesto */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="max-w-[860px] mx-auto">
            <p className="text-lg leading-[1.8] text-carbon-olivado mb-8">
              El apellido viene de familia. La visión, de entender que el pádel ya no es solo un
              deporte social. Es competencia, técnica, entrenamiento serio. Y el cuerpo que entrena
              serio necesita recuperarse serio.
            </p>

            <div className="w-full max-w-2xl mx-auto aspect-video bg-gradient-to-br from-arena-calida to-patina-clara rounded-lg my-12 overflow-hidden">
              <div className="w-full h-full flex items-center justify-center p-8">
                <div className="text-center text-carbon-olivado/30 text-xs font-sans">
                  Foto: vista aérea del complejo con la cordillera
                </div>
              </div>
            </div>

            <p className="text-lg leading-[1.8] text-carbon-olivado mb-8">
              Elegimos esta ubicación porque queríamos alejarnos del ruido de la ciudad sin perder
              cercanía. Al pie de los Andes, entre barrios privados, con vista directa a la
              precordillera. Un lugar donde el aire es distinto y la montaña te recuerda que hay
              ritmos más lentos.
            </p>

            <p className="text-lg leading-[1.8] text-carbon-olivado mb-8">
              Olivo&apos;s no es un club masivo. Es un espacio pensado para quienes entienden la
              diferencia entre cantidad y calidad. Entre gritar y susurrar. Entre llenar canchas y
              cuidar cada detalle.
            </p>

            <p className="text-lg leading-[1.8] text-carbon-olivado">
              Acá no prometemos relax tipo spa. Prometemos rendimiento, recuperación y respeto por
              el juego. Elegancia atlética. Espíritu de competencia. Placer del estilo.
            </p>
          </div>
        </div>
      </section>

      {/* Filosofía */}
      <section className="py-20 md:py-32 bg-arena-calida fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Nuestra filosofía.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {pillars.map((p) => (
              <div key={p.title} className="text-center">
                <div className="mb-6 flex justify-center">
                  <svg className="w-12 h-12 text-carbon-olivado" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {p.icon}
                  </svg>
                </div>
                <h3 className="font-serif text-[22px] text-carbon-olivado mb-4">{p.title}</h3>
                <p className="text-[16px] leading-[1.65] text-carbon-olivado/80">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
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

      {/* Location */}
      <LocationSection />

      {/* CTA Final */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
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
