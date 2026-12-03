import Image from "next/image";
import { BadgeCheck, Building2, FileCheck2, MapPin } from "lucide-react";
import { partnerBrands, siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TrustStrip() {
  return (
    <section className="border-y border-border-subtle bg-surface-card py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Verified Trust & Compliance Strip (unconfirmed RERA IDs withheld pending client confirmation in DATA_TODO.md) */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-border-subtle bg-surface p-5">
            <BadgeCheck className="h-5 w-5 text-brass" aria-hidden="true" />
            <h3 className="mt-3 font-heading text-lg font-semibold text-ink">
              HMDA &amp; RERA Norms
            </h3>
            <p className="mt-1 text-xs text-ink-muted leading-relaxed">
              Developments planned in adherence to HMDA &amp; RERA standards. Project-wise registration certificates available at our Kokapet desk.
            </p>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-surface p-5">
            <Building2 className="h-5 w-5 text-brass" aria-hidden="true" />
            <h3 className="mt-3 font-heading text-lg font-semibold text-ink">
              Established {siteConfig.establishedYear}
            </h3>
            <p className="mt-1 text-xs text-ink-muted leading-relaxed">
              Led by {siteConfig.leadership.founderName} with architectural partners Design G &amp; Udbhava Architects.
            </p>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-surface p-5">
            <FileCheck2 className="h-5 w-5 text-brass" aria-hidden="true" />
            <h3 className="mt-3 font-heading text-lg font-semibold text-ink">
              Direct Brochures &amp; Plans
            </h3>
            <p className="mt-1 text-xs text-ink-muted leading-relaxed">
              Download official floor plans, parking layouts, and the 2026 Company Profile PDF directly on project pages.
            </p>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-surface p-5">
            <MapPin className="h-5 w-5 text-brass" aria-hidden="true" />
            <h3 className="mt-3 font-heading text-lg font-semibold text-ink">
              Kokapet Headquarters
            </h3>
            <p className="mt-1 text-xs text-ink-muted leading-relaxed">
              Flat No. 601, Saanvi Srinilayam, Beside Allu Studios, Kokapet, Hyderabad.
            </p>
          </div>
        </div>

        {/* 15 Verified Associated Material Brands */}
        <div>
          <SectionHeading
            eyebrow="Material Specifications"
            title="Associated Brands"
            subtitle="National structural, electrical, sanitaryware, and elevator partners featured on saanviproperties.com."
            align="center"
          />
          <div className="mt-8 grid grid-cols-3 gap-4 sm:grid-cols-5">
            {partnerBrands.map((brand) => (
              <div
                key={brand.name}
                className="flex flex-col items-center justify-center rounded-xl border border-border-subtle bg-white p-4 text-center"
              >
                <div className="relative h-12 w-28">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} — ${brand.category}`}
                    fill
                    sizes="112px"
                    className="object-contain"
                  />
                </div>
                <span className="mt-2 text-[11px] font-medium text-navy/70">
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
