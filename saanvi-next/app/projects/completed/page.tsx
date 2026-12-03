import type { Metadata } from "next";
import { completedProjects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { JointDevBanner } from "@/components/sections/JointDevBanner";

export const metadata: Metadata = {
  title: "Completed Projects",
  description:
    "Delivered 2 BHK and 3 BHK residential projects by Saanvi Infra Properties across Narsingi, Manikonda, Alkapur Township, Puppalguda, and Kokapet.",
};

export default function CompletedProjectsPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          eyebrow="Delivered Track Record"
          title="Completed Communities"
          subtitle="Residential projects categorized under Completed on saanviproperties.com (pending client reconciliation noted on Ambience & Ayla)."
        />
        <div className="mt-10">
          <ProjectsExplorer items={completedProjects} initialStatus="completed" hideStatusTabs />
        </div>
      </section>
      <JointDevBanner />
    </>
  );
}
