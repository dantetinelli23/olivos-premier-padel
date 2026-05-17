import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site-config";

export default function Footer() {
  return (
    <footer className="bg-oliva-profundo text-blanco-lino py-16 md:py-20">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
        {/* Top: Logo + Nav Grid */}
        <div className="mb-12 pb-12 border-b border-blanco-lino/20">
          <div className="flex items-start justify-between flex-col md:flex-row gap-8">
            {/* Logo + Tagline */}
            <div className="max-w-xs">
              <Link href="/" className="mb-4 inline-block">
                <Image
                  src="/logo.png"
                  alt="Olivo's Premier Padel"
                  width={56}
                  height={56}
                  className="w-[56px] h-[56px] object-contain"
                  style={{ filter: "brightness(0) invert(1)" }}
                />
              </Link>
              <p className="text-blanco-lino/70 text-sm leading-relaxed">
                {SITE_CONFIG.tagline}
              </p>
            </div>

            {/* Nav columns */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 flex-1">
              <div>
                <h4 className="eyebrow text-blanco-lino/60 mb-3">SERVICIOS</h4>
                <ul className="space-y-2 text-sm">
                  {[
                    { href: "/padel", label: "Pádel" },
                    { href: "/sauna", label: "Sauna" },
                    { href: "/recovery", label: "Recovery Room" },
                    { href: "/membresias", label: "Membresías" },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-blanco-lino/80 hover:text-blanco-lino transition-opacity"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="eyebrow text-blanco-lino/60 mb-3">INFORMACIÓN</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link
                      href="/nosotros"
                      className="text-blanco-lino/80 hover:text-blanco-lino transition-opacity"
                    >
                      Nosotros
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contacto"
                      className="text-blanco-lino/80 hover:text-blanco-lino transition-opacity"
                    >
                      Contacto
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="eyebrow text-blanco-lino/60 mb-3">RESERVAR</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      href={SITE_CONFIG.reservationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blanco-lino/80 hover:text-blanco-lino transition-opacity"
                    >
                      ATC Sports
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_CONFIG.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blanco-lino/80 hover:text-blanco-lino transition-opacity"
                    >
                      WhatsApp
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="eyebrow text-blanco-lino/60 mb-3">HORARIOS</h4>
                <ul className="space-y-1 text-sm text-blanco-lino/80">
                  <li>{SITE_CONFIG.hoursWeekdays}</li>
                  <li>{SITE_CONFIG.hoursWeekends}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Contact row */}
        <div className="mb-10 pb-10 border-b border-blanco-lino/20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="eyebrow text-blanco-lino/60 mb-2">DIRECCIÓN</h4>
              <p className="text-blanco-lino/80 text-sm whitespace-pre-line">
                {SITE_CONFIG.addressShort}
              </p>
            </div>
            <div>
              <h4 className="eyebrow text-blanco-lino/60 mb-2">TELÉFONO</h4>
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
                className="text-blanco-lino/80 text-sm hover:text-blanco-lino transition-opacity"
              >
                {SITE_CONFIG.phone}
              </a>
            </div>
            <div>
              <h4 className="eyebrow text-blanco-lino/60 mb-2">EMAIL</h4>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-blanco-lino/80 text-sm hover:text-blanco-lino transition-opacity"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
            <div>
              <h4 className="eyebrow text-blanco-lino/60 mb-2">REDES</h4>
              <div className="flex gap-3">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-blanco-lino/30 flex items-center justify-center hover:bg-blanco-lino/10 transition-all"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom legal */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[14px] text-blanco-lino/60">
          <p>© 2025 Olivo&apos;s Premier Padel. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-blanco-lino transition-opacity">
              Términos y condiciones
            </a>
            <a href="#" className="hover:text-blanco-lino transition-opacity">
              Privacidad
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
