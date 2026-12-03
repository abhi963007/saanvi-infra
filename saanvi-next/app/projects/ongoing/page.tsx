import type { Metadata } from "next";
import { ongoingProjects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { JointDevBanner } from "@/components/sections/JointDevBanner";

export const metadata: Metadata = {
  title: "Ongoing Projects",
  description:
    "Explore ongoing luxury 3 BHK gated and boutique apartments by Saanvi Infra Properties in Kokapet, Manchirevula, Narsingi, and Appa Junction.",
};

export default function OngoingProjectsPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          eyebrow="Active Developments"
          title="Ongoing Projects"
          subtitle="Current flagship gated and boutique residential developments across Kokapet, Manchirevula, Narsingi, and Peeramcheru."
        />
        <div className="mt-10">
          <ProjectsExplorer items={ongoingProjects} initialStatus="ongoing" hideStatusTabs />
        </div>
      </section>
      <JointDevBanner />
    </>
  );
}
