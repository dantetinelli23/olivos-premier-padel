import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import LocationSection from "@/components/sections/LocationSection";
import ScrollIndicator from "@/components/ui/ScrollIndicator";

export const metadata: Metadata = {
  title: "Amenities",
  description:
    "Servicios complementarios en Olivo's Premier Padel: estacionamiento privado, vestuarios completos y alquiler de paletas de pádel.",
};

const ArrowRight = () => (
  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

const amenities = [
  {
    label: "ESTACIONAMIENTO",
    title: "Estacionamiento privado.",
    desc: "El complejo cuenta con estacionamiento privado para socios y visitantes. Sin costo adicional, con acceso directo al ingreso principal.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"
      />
    ),
  },
  {
    label: "VESTUARIOS",
    title: "Vestuarios completos.",
    desc: "Vestuarios separados para hombres y mujeres. Baños individuales, duchas con agua caliente y lockers para guardar equipamiento durante la sesión.",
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
    label: "ALQUILER DE PALETAS",
    title: "Alquilamos paletas de pádel.",
    desc: "Contamos con paletas de pádel disponibles para alquilar en recepción. Pelotas disponibles para compra en el local.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
];

export default function AmenitiesPage() {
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
          <div className="eyebrow text-carbon-olivado/70 mb-6">AMENITIES</div>
          <h1 className="text-[56px] md:text-[72px] font-serif text-carbon-olivado mb-6 leading-[0.95] tracking-[-0.02em]">
            Todo lo que necesitás.
          </h1>
          <p className="text-[16px] md:text-xl text-carbon-olivado/80 max-w-2xl mx-auto leading-relaxed">
            Servicios complementarios pensados para que tu experiencia en Olivo&apos;s sea completa.
          </p>
        </div>
        <ScrollIndicator />
      </section>

      {/* Amenities Grid */}
      <section className="py-20 md:py-32 bg-blanco-lino fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="mb-16">
            <div className="eyebrow text-carbon-olivado/60 mb-3">INCLUIDO EN EL COMPLEJO</div>
            <h2 className="font-serif text-[48px] text-carbon-olivado tracking-tight">
              Servicios disponibles hoy.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {amenities.map((item) => (
              <div
                key={item.label}
                className="bg-arena-calida rounded-lg p-8 md:p-10 flex items-start gap-6"
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-blanco-lino flex items-center justify-center">
                  <svg className="w-7 h-7 text-oliva-profundo" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {item.icon}
                  </svg>
                </div>
                <div>
                  <div className="eyebrow text-carbon-olivado/60 mb-2">{item.label}</div>
                  <h3 className="font-serif text-[24px] text-carbon-olivado mb-3 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-carbon-olivado/80">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coming more */}
      <section className="py-20 md:py-32 bg-oliva-profundo fade-in-up">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 text-center">
          <div className="eyebrow text-blanco-lino/60 mb-4">EN EXPANSIÓN</div>
          <h2 className="font-serif text-[48px] text-blanco-lino tracking-tight mb-6">
            Y mucho más en camino.
          </h2>
          <p className="text-[16px] text-blanco-lino/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            Los amenities del complejo seguirán creciendo. Recovery Room, bar gastronómico y sistema de membresías son parte del plan de expansión de Olivo&apos;s.
          </p>
          <Link
            href="/proximamente"
            className="btn-primary bg-blanco-lino text-oliva-profundo px-8 py-4 rounded text-[14px] font-medium tracking-wide inline-flex items-center justify-center hover:bg-arena-calida transition-colors"
          >
            Ver lo que se viene
            <ArrowRight />
          </Link>
        </div>
      </section>

      <LocationSection />
    </>
  );
}
