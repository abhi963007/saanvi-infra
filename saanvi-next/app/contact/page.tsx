import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { contactData } from "@/data/pages";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact & Enquire Now",
  description:
    "Contact Saanvi Infra Properties in Kokapet, Hyderabad for floor plans, site visits, or Joint Development land partnerships.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeading
        eyebrow="Kokapet Sales Desk"
        title={contactData.heroTitle}
        subtitle={contactData.heroSubtitle}
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Form Card */}
        <div className="lg:col-span-7 rounded-2xl border border-border-subtle bg-surface-card p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-semibold text-ink">
            Schedule a Site Visit or Request Brochure
          </h2>
          <p className="mt-1.5 text-sm text-ink-muted">
            Select a residential project or switch to Land / Joint Development (JD).
          </p>
          <div className="mt-6">
            <EnquiryForm />
          </div>
        </div>

        {/* Address & Direct Contacts */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-border-subtle bg-surface-card p-6 space-y-5">
            <h2 className="font-heading text-2xl font-semibold text-ink">
              Office Address & Timings
            </h2>

            <div className="flex items-start gap-3 text-sm">
              <MapPin className="h-5 w-5 text-brass shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-ink">Kokapet Headquarters</p>
                <p className="text-ink-muted mt-0.5">{siteConfig.address.hq}</p>
                <p className="text-[11px] text-brass mt-1">
                  {siteConfig.address.addressTodo}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm">
              <Phone className="h-5 w-5 text-brass shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                {siteConfig.contacts.phones.map((ph) => (
                  <p key={ph}>
                    <a
                      href={`tel:${ph.replace(/\s+/g, "")}`}
                      className="font-semibold text-ink hover:text-brass"
                    >
                      {ph}
                    </a>
                  </p>
                ))}
                <p className="text-[11px] text-brass">
                  {siteConfig.contacts.profilePhoneTodo}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm">
              <Mail className="h-5 w-5 text-brass shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                {siteConfig.contacts.emails.map((em) => (
                  <p key={em}>
                    <a
                      href={`mailto:${em}`}
                      className="font-medium text-ink hover:text-brass"
                    >
                      {em}
                    </a>
                  </p>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm">
              <Clock className="h-5 w-5 text-brass shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-medium text-ink">
                  {siteConfig.contacts.timingsFooter}
                </p>
                <p className="text-[11px] text-brass mt-0.5">
                  {siteConfig.contacts.timingsTodo}
                </p>
              </div>
            </div>
          </div>

          {/* Keyless Map Card (Replaces exposed client Maps API key) */}
          <div className="rounded-2xl border border-border-subtle bg-navy p-6 text-alabaster">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
              Location Map
            </p>
            <h3 className="mt-2 font-heading text-xl font-semibold">
              Beside Allu Studios, Kokapet
            </h3>
            <p className="mt-2 text-sm text-alabaster/80">
              {siteConfig.address.hq}
            </p>
            <a
              href={siteConfig.address.mapSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brass px-4 py-2.5 text-sm font-semibold text-navy hover:bg-[#a6813d] transition-colors"
            >
              Open Directions in Google Maps
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
