"use client";

import { ArrowRight, Landmark } from "lucide-react";
import { servicesData } from "@/data/pages";
import { Button } from "@/components/ui/Button";
import { useEnquiry } from "@/components/layout/EnquiryContext";

export function JointDevBanner() {
  const { openDrawer } = useEnquiry();

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-10 text-alabaster sm:px-12 sm:py-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brass">
              <Landmark className="h-4 w-4" aria-hidden="true" />
              Joint Development (JD) Partnerships
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-alabaster">
              {servicesData.jointDevTitle}
            </h2>
            <p className="text-sm sm:text-base text-alabaster/80 leading-relaxed">
              {servicesData.jointDevDescription}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Button
              variant="primary"
              size="lg"
              onClick={() => openDrawer("Land / Joint Development (JD)")}
            >
              Discuss Land Partnership
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href="/services#joint-development"
              variant="outline"
              size="lg"
              className="!border-alabaster/30 !text-alabaster hover:!border-brass hover:!text-brass"
            >
              Our Process
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
