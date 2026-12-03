import Link from "next/link";
import { FileDown, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SaanviLogo } from "@/components/brand/SaanviLogo";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-navy text-alabaster pb-24 sm:pb-8">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="[&_span]:text-alabaster [&_.text-brass]:text-brass">
              <SaanviLogo />
            </div>
            <p className="text-sm text-alabaster/80 leading-relaxed">
              Specialists in low-density boutique apartments, semi-gated residences, and gated communities across West Hyderabad since {siteConfig.establishedYear}.
            </p>
            <a
              href={siteConfig.companyProfilePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-brass/50 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-brass hover:bg-brass hover:text-navy transition-colors"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              2026 Company Profile
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-heading text-base font-semibold text-brass">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-alabaster/80">
              <li>
                <Link href="/" className="hover:text-brass transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brass transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-brass transition-colors">
                  Services & Joint Development
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-brass transition-colors">
                  All Projects
                </Link>
              </li>
              <li>
                <Link href="/projects/ongoing" className="hover:text-brass transition-colors">
                  Ongoing Projects
                </Link>
              </li>
              <li>
                <Link href="/walkthroughs" className="hover:text-brass transition-colors">
                  Video Walkthroughs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-base font-semibold text-brass">
              Contact Sales
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-alabaster/80">
              {siteConfig.contacts.phones.map((phone) => (
                <li key={phone} className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-brass shrink-0" aria-hidden="true" />
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="hover:text-brass transition-colors"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              {siteConfig.contacts.emails.map((email) => (
                <li key={email} className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-brass shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${email}`}
                    className="hover:text-brass transition-colors"
                  >
                    {email}
                  </a>
                </li>
              ))}
              <li className="text-xs text-alabaster/65">
                Hours: {siteConfig.contacts.timingsFooter}
              </li>
            </ul>
          </div>

          {/* Address & Social */}
          <div>
            <h3 className="font-heading text-base font-semibold text-brass">
              Headquarters
            </h3>
            <div className="mt-4 flex items-start gap-2.5 text-sm text-alabaster/80 leading-relaxed">
              <MapPin className="h-4 w-4 text-brass shrink-0 mt-1" aria-hidden="true" />
              <p>{siteConfig.address.hq}</p>
            </div>
            <a
              href={siteConfig.address.mapSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-xs font-semibold text-brass underline underline-offset-4 hover:text-alabaster"
            >
              Open in Google Maps
            </a>
            <div className="mt-5 flex flex-wrap gap-3 text-xs text-alabaster/75">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brass"
              >
                Instagram
              </a>
              <span>•</span>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brass"
              >
                YouTube
              </a>
              <span>•</span>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brass"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-alabaster/15 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-alabaster/65">
          <p>© {new Date().getFullYear()} Saanvi Infra Properties. All rights reserved.</p>
          <p>Kokapet • West Hyderabad Residential Developments</p>
        </div>
      </div>
    </footer>
  );
}
