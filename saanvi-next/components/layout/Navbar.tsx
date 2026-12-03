"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  FileDown,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { SaanviLogo } from "@/components/brand/SaanviLogo";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useEnquiry } from "@/components/layout/EnquiryContext";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { openDrawer } = useEnquiry();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Saanvi Infra Properties Home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass rounded-md"
        >
          <SaanviLogo />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {siteConfig.navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(item.href + "/");

            if (item.children) {
              return (
                <div key={item.href} className="relative group">
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 py-2 text-sm font-semibold transition-colors ${
                      isActive ? "text-brass" : "text-ink hover:text-brass"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" aria-hidden="true" />
                  </Link>
                  <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full pt-2 w-56">
                    <div className="rounded-xl border border-border-subtle bg-surface-card p-2 shadow-xl">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-ink hover:bg-surface-muted hover:text-brass transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`py-2 text-sm font-semibold transition-colors ${
                  isActive ? "text-brass" : "text-ink hover:text-brass"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "day" ? "Switch to Night mode" : "Switch to Day mode"}
            title={theme === "day" ? "Night mode" : "Day mode"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface-card text-ink hover:border-brass hover:text-brass transition-colors cursor-pointer"
          >
            {theme === "day" ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4 text-brass" aria-hidden="true" />
            )}
          </button>

          <div className="hidden xl:block">
            <Button
              href={siteConfig.companyProfilePdf}
              variant="outline"
              size="sm"
              external
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Profile PDF
            </Button>
          </div>

          <div className="hidden sm:block">
            <Button
              variant="primary"
              size="sm"
              onClick={() => openDrawer("General Enquiry")}
            >
              Enquire Now
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface-card text-ink lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-border-subtle bg-surface-card lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col p-4 space-y-1">
              {siteConfig.navigation.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-base font-semibold ${
                      pathname === item.href
                        ? "bg-surface-muted text-brass"
                        : "text-ink hover:bg-surface-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 mt-1 space-y-1 border-l border-border-subtle pl-3">
                      {item.children.slice(1).map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-md px-3 py-2 text-sm text-ink-muted hover:text-brass"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <div className="pt-3 mt-2 border-t border-border-subtle grid grid-cols-2 gap-2">
                <Button
                  href={`tel:${siteConfig.contacts.phones[0].replace(/\s+/g, "")}`}
                  variant="outline"
                  size="md"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Sales
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => {
                    setMobileOpen(false);
                    openDrawer("General Enquiry");
                  }}
                >
                  Enquire Now
                </Button>
              </div>
              <Button
                href={siteConfig.companyProfilePdf}
                variant="ghost"
                size="md"
                external
                className="w-full"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                Download 2026 Company Profile PDF
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
