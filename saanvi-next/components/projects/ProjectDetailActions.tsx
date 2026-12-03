"use client";

import { FileDown, MessageCircle, Sparkles } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/links";
import { Button } from "@/components/ui/Button";
import { useEnquiry } from "@/components/layout/EnquiryContext";

export function ProjectDetailActions({
  projectName,
  brochures,
}: {
  projectName: string;
  brochures: { label: string; path: string }[];
}) {
  const { openDrawer } = useEnquiry();

  return (
    <div className="flex flex-wrap gap-3">
      <Button
        variant="primary"
        size="lg"
        onClick={() => openDrawer(projectName)}
      >
        <Sparkles className="h-4 w-4" aria-hidden="true" />
        Enquire for {projectName}
      </Button>

      <Button
        href={buildWhatsAppUrl(projectName)}
        variant="outline"
        size="lg"
        external
      >
        <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
        WhatsApp Floor Plans
      </Button>

      {brochures.map((b) => (
        <Button
          key={b.path}
          href={b.path}
          variant="secondary"
          size="lg"
          external
        >
          <FileDown className="h-4 w-4" aria-hidden="true" />
          {b.label}
        </Button>
      ))}
    </div>
  );
}
