"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { SITE_CONFIG } from "@/data/site-config";

const navLinks = [
  { href: "/padel", label: "Pádel" },
  { href: "/formacion", label: "Formación y Competición" },
  { href: "/amenities", label: "Amenities" },
  { href: "/proximamente", label: "Próximamente" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header
        id="header"
        className="sticky top-0 z-50 bg-blanco-lino border-b border-arena-calida transition-all duration-300"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 h-[72px] md:h-[80px] flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Olivo's Premier Padel"
              width={64}
              height={64}
              className="w-[52px] h-[52px] md:w-[64px] md:h-[64px] object-contain"
              priority
            />
            <span style={{ fontFamily: "var(--font-instrument-serif)", fontSize: "17px", color: "#3D4A2A", letterSpacing: "0.06em" }}>
              OLIVO&apos;S PREMIER PADEL
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8 text-[14px] font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-carbon-olivado hover:text-oliva-profundo transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <a
            href={SITE_CONFIG.reservationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden lg:inline-block bg-oliva-profundo text-blanco-lino px-6 py-3 rounded text-[13px] font-medium tracking-wide"
          >
            Reservar
          </a>

          {/* Hamburger */}
          <button
            className="lg:hidden p-1"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menú"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-blanco-lino z-40 transform transition-transform duration-300 lg:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-8">
          <button
            onClick={() => setMenuOpen(false)}
            className="self-end mb-12"
            aria-label="Cerrar menú"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <nav className="flex flex-col space-y-8 text-2xl font-serif">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-carbon-olivado"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <a
            href={SITE_CONFIG.reservationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-10 bg-oliva-profundo text-blanco-lino px-6 py-4 rounded text-[14px] font-medium tracking-wide text-center"
            onClick={() => setMenuOpen(false)}
          >
            Reservar
          </a>
        </div>
      </div>
    </>
  );
}
