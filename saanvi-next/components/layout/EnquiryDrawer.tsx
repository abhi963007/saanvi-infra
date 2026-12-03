"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, Phone, Sparkles, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/links";
import { useEnquiry } from "@/components/layout/EnquiryContext";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export function EnquiryDrawer() {
  const { isOpen, selectedProject, openDrawer, closeDrawer } = useEnquiry();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) closeDrawer();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeDrawer]);

  return (
    <>
      {/* Desktop Floating Action Pill */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex items-center gap-2.5">
        <a
          href={buildWhatsAppUrl(selectedProject !== "General Enquiry" ? selectedProject : undefined)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-emerald-600 px-4 text-sm font-semibold text-white shadow-lg hover:bg-emerald-700 transition-colors"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => openDrawer(selectedProject)}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-brass px-5 text-sm font-semibold text-navy shadow-lg hover:bg-[#a6813d] transition-colors cursor-pointer"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Quick Enquiry
        </button>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-border-subtle bg-surface-card/95 backdrop-blur-md sm:hidden">
        <a
          href={`tel:${siteConfig.contacts.phones[0].replace(/\s+/g, "")}`}
          className="flex items-center justify-center gap-1.5 py-3 text-xs font-semibold text-ink border-r border-border-subtle"
        >
          <Phone className="h-4 w-4 text-brass" aria-hidden="true" />
          Call
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400 border-r border-border-subtle"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => openDrawer("General Enquiry")}
          className="flex items-center justify-center gap-1.5 bg-brass py-3 text-xs font-semibold text-navy cursor-pointer"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Enquire
        </button>
      </div>

      {/* Slide-over Enquiry Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDrawer}
              className="fixed inset-0 bg-navy/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="relative z-10 flex h-full w-full max-w-md flex-col overflow-y-auto bg-surface-card p-6 shadow-2xl border-l border-border-subtle"
            >
              <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                    Saanvi Properties Desk
                  </p>
                  <h2 id="drawer-title" className="font-heading text-2xl font-semibold text-ink mt-1">
                    Request Callback & Floor Plans
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close enquiry drawer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle text-ink hover:border-brass cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 flex-1">
                <EnquiryForm defaultProject={selectedProject} compact />
              </div>

              <div className="mt-6 border-t border-border-subtle pt-4 text-xs text-ink-muted space-y-1">
                <p className="font-semibold text-ink">Kokapet Sales Office</p>
                <p>{siteConfig.address.hq}</p>
                <p>{siteConfig.contacts.phones.join(" • ")}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
