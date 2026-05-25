import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import LocationSection from "@/components/sections/LocationSection";
import ScrollIndicator from "@/components/ui/ScrollIndicator";
import { SITE_CONFIG } from "@/data/site-config";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "Formación y Competición",
  description:
    "Academia de pádel en Mendoza. Programas para todos los niveles: clases individuales, clínicas grupales, torneos americanos e interclubes.",
};

const ArrowRight = () => (
  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

const programs = [
  {
    label: "ACADEMIA",
    title: "Formación integral para todos los niveles.",
    desc: "Nuestros programas académicos son dictados por profesionales del deporte con experiencia competitiva. Contamos con grupos diferenciados para mujeres, niños, adolescentes y adultos. Cada programa está diseñado para desarrollar técnica, táctica y mentalidad competitiva.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
      />
    ),
  },
  {
    label: "CLASES INDIVIDUALES",
    title: "Entrenamiento uno a uno.",
    desc: "Sesiones personalizadas con un coach dedicado exclusivamente a tu desarrollo. Ideal para jugadores que buscan mejorar aspectos técnicos específicos o acelerar su progresión competitiva.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    ),
  },
  {
    label: "CLÍNICAS",
    title: "Perfeccionamiento técnico en grupo.",
    desc: "Clases grupales de alta intensidad enfocadas en el perfeccionamiento de aspectos técnicos y tácticos. Las clínicas permiten aprender en un ambiente competitivo con otros jugadores de nivel similar.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
      />
    ),
  },
  {
    label: "TORNEOS AMERICANOS",
    title: "Competencia amateur y profesional.",
    desc: "Organizamos torneos americanos de nivel amateur y profesional. Nuestras canchas están certificadas para torneos internacionales: iluminación de 1.500 lux, superficie DTX9600 y tecnología Smart Court. El nivel del entorno es el nivel de la competencia.",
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
    label: "INTERCLUBES",
    title: "Competencias entre clubes.",
    desc: "Participamos activamente en el circuito de interclubes de Mendoza. Nuestros equipos compiten en distintas categorías, desde iniciación hasta nivel avanzado. Una forma concreta de medir el progreso y representar al club.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
];

export default function FormacionPage() {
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
          <div className="eyebrow text-carbon-olivado/70 mb-6">FORMACIÓN Y COMPETICIÓN</div>
          <h1 className="text-[56px] md:text-[72px] font-serif text-carbon-olivado mb-6 leading-[0.95] tracking-[-0.02em]">
            Formación técnica.<br />Competencia real.
          </h1>
          <p className="text-[16px] md:text-xl text-carbon-olivado/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            El rol pedagógico y competitivo del club. Programas profesionales para jugadores de todos los niveles, con foco en el desarrollo técnico y la participación en torneos.
          </p>
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary bg-oliva-profundo text-blanco-lino px-7 py-4 rounded text-[14px] font-medium tracking-wide inline-flex items-center justify-center hover:bg-carbon-olivado transition-colors"
          >
            Consultar programa
            <ArrowRight />
          </a>
        </div>
        <ScrollIndicator />
      </section>

      {/* Programs */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-16">
            <div className="eyebrow text-carbon-olivado/60 mb-3">PROGRAMAS</div>
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Cinco formas de entrenar y competir.
            </h2>
          </div>

          <div className="space-y-16 md:space-y-24">
            {programs.map((p, i) => (
              <div
                key={p.label}
                className={`grid md:grid-cols-2 gap-10 md:gap-16 items-start ${
                  i % 2 === 1 ? "md:grid-flow-dense" : ""
                }`}
              >
                <div className={i % 2 === 1 ? "md:col-start-2" : ""}>
                  <div className="eyebrow text-carbon-olivado/60 mb-3">{p.label}</div>
                  <h3 className="font-serif text-[32px] text-carbon-olivado mb-4 leading-tight tracking-tight">
                    {p.title}
                  </h3>
                  <p className="text-[16px] leading-[1.65] text-carbon-olivado/80">{p.desc}</p>
                </div>
                <div className={`flex items-center justify-center ${i % 2 === 1 ? "md:col-start-1 md:row-start-1" : ""}`}>
                  <div className="w-32 h-32 rounded-full bg-arena-calida flex items-center justify-center">
                    <svg className="w-16 h-16 text-oliva-profundo" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {p.icon}
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-32 bg-arena-calida fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-16">
            <div className="eyebrow text-carbon-olivado/60 mb-3">STAFF PROFESIONAL</div>
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Los profesionales del club.
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {team.map((member) => (
              <div key={member.name} className="bg-blanco-lino rounded-lg p-6 card-hover">
                {/* Avatar */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-arena-calida to-patina-clara mx-auto mb-4" />
                <h3 className="font-serif text-[18px] text-carbon-olivado text-center mb-1 leading-tight">
                  {member.name}
                </h3>
                <p className="eyebrow text-oliva-profundo text-center mb-3" style={{ fontSize: "11px" }}>
                  {member.role.toUpperCase()}
                </p>
                <p className="text-sm text-carbon-olivado/70 text-center leading-relaxed line-clamp-3">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 text-center">
          <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight mb-6">
            Empezá a entrenar.
          </h2>
          <p className="text-[16px] text-carbon-olivado/80 max-w-xl mx-auto mb-10 leading-relaxed">
            Consultanos por WhatsApp para conocer los programas disponibles, horarios y precios.
          </p>
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary bg-oliva-profundo text-blanco-lino px-10 py-5 rounded text-[15px] font-medium tracking-wide inline-flex items-center justify-center"
          >
            Hablar con el equipo
            <ArrowRight />
          </a>
        </div>
      </section>

      <LocationSection />
    </>
  );
}
