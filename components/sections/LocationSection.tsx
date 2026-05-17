import { SITE_CONFIG } from "@/data/site-config";

export default function LocationSection() {
  return (
    <section className="bg-arena-calida py-20 md:py-20">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Info */}
          <div>
            <p className="eyebrow text-carbon-olivado/60 mb-4">CÓMO LLEGAR</p>
            <h2 className="font-serif text-4xl md:text-5xl text-carbon-olivado mb-6">
              Encontranos.
            </h2>
            <div className="space-y-4 text-carbon-olivado">
              <p className="text-[16px] opacity-80 whitespace-pre-line">
                {SITE_CONFIG.addressShort}
              </p>
              <div className="pt-2">
                <p className="text-[14px] opacity-60 mb-1 eyebrow">HORARIOS</p>
                <p className="opacity-80">{SITE_CONFIG.hoursWeekdays}</p>
                <p className="opacity-80">{SITE_CONFIG.hoursWeekends}</p>
              </div>
              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-oliva-profundo font-medium text-sm mt-6 hover:opacity-70 transition-opacity"
              >
                Ver en Google Maps
                <svg
                  className="ml-2 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="h-[280px] md:h-[380px]">
            <iframe
              src={SITE_CONFIG.mapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: 8 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Olivo's Premier Padel"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
