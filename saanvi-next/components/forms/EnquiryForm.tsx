"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { projects } from "@/data/projects";
import { buildWhatsAppUrl } from "@/lib/links";
import { Button } from "@/components/ui/Button";

interface EnquiryFormProps {
  defaultProject?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

export function EnquiryForm({
  defaultProject = "General Enquiry",
  compact = false,
  onSuccess,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [project, setProject] = useState(defaultProject);
  const [enquiryType, setEnquiryType] = useState<"buy" | "jd">("buy");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    setProject(defaultProject);
  }, [defaultProject]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          project,
          enquiryType,
          message,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(json.error || "Please check your details and try again.");
        return;
      }
      setStatus("success");
      setFeedback(
        json.message ||
          "Enquiry recorded. For immediate assistance, connect via WhatsApp below."
      );
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      onSuccess?.();
    } catch {
      setStatus("error");
      setFeedback("Unable to submit right now. Please use WhatsApp or call us directly.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-2 rounded-xl bg-surface-muted p-1">
        <button
          type="button"
          onClick={() => setEnquiryType("buy")}
          className={`rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            enquiryType === "buy"
              ? "bg-navy text-alabaster dark:bg-brass dark:text-navy"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          Home Buyer
        </button>
        <button
          type="button"
          onClick={() => setEnquiryType("jd")}
          className={`rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            enquiryType === "jd"
              ? "bg-navy text-alabaster dark:bg-brass dark:text-navy"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          Land / Joint Dev (JD)
        </button>
      </div>

      <div>
        <label htmlFor={`enq-name-${compact ? "d" : "p"}`} className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
          Full Name *
        </label>
        <input
          id={`enq-name-${compact ? "d" : "p"}`}
          type="text"
          required
          minLength={2}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="w-full rounded-lg border border-border-subtle bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor={`enq-phone-${compact ? "d" : "p"}`} className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
          Phone / WhatsApp Number *
        </label>
        <input
          id={`enq-phone-${compact ? "d" : "p"}`}
          type="tel"
          required
          pattern="[+]?[0-9\s\-]{10,15}"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 98XXX XXXXX"
          className="w-full rounded-lg border border-border-subtle bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
        />
      </div>

      {enquiryType === "buy" && (
        <div>
          <label htmlFor={`enq-proj-${compact ? "d" : "p"}`} className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
            Interested Project
          </label>
          <select
            id={`enq-proj-${compact ? "d" : "p"}`}
            value={project}
            onChange={(e) => setProject(e.target.value)}
            className="w-full rounded-lg border border-border-subtle bg-surface px-3.5 py-2.5 text-base text-ink focus:border-brass focus:outline-none"
          >
            <option value="General Enquiry">General Enquiry</option>
            {projects.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name} ({p.status === "ongoing" ? "Ongoing" : "Completed"})
              </option>
            ))}
          </select>
        </div>
      )}

      {!compact && (
        <div>
          <label htmlFor="enq-email-p" className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
            Email (Optional)
          </label>
          <input
            id="enq-email-p"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full rounded-lg border border-border-subtle bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
          />
        </div>
      )}

      <div>
        <label htmlFor={`enq-msg-${compact ? "d" : "p"}`} className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
          {enquiryType === "jd" ? "Land Location & Extent (Sq. Yds / Acres)" : "Notes / Preferred Visit Date (Optional)"}
        </label>
        <textarea
          id={`enq-msg-${compact ? "d" : "p"}`}
          rows={compact ? 2 : 3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            enquiryType === "jd"
              ? "Locality, plot extent, road width..."
              : "Floor plan, site visit preference, or questions..."
          }
          className="w-full rounded-lg border border-border-subtle bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
        />
      </div>

      {status === "error" && (
        <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400">
          {feedback}
        </p>
      )}

      {status === "success" && (
        <div className="rounded-lg border border-brass/40 bg-brass/10 p-3 text-sm text-ink">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-brass shrink-0 mt-0.5" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={status === "submitting"}
          className="flex-1"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Request Callback
            </>
          )}
        </Button>
        <Button
          href={buildWhatsAppUrl(enquiryType === "buy" && project !== "General Enquiry" ? project : undefined)}
          variant="outline"
          size="md"
          external
          className="flex-1"
        >
          <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          WhatsApp Sales
        </Button>
      </div>
    </form>
  );
}
