import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { JointDevBanner } from "@/components/sections/JointDevBanner";

export const metadata: Metadata = {
  title: "All Projects",
  description:
    "Explore ongoing and completed residential communities by Saanvi Infra Properties across Kokapet, Narsingi, Manchirevula, Puppalguda, and Manikonda.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio Hub"
          title="All Residential Communities"
          subtitle="Filter by status, BHK configuration, or West Hyderabad micro-market. Verified TG-RERA IDs are shown where available."
        />
        <div className="mt-10">
          <ProjectsExplorer items={projects} initialStatus="all" />
        </div>
      </section>
      <JointDevBanner />
    </>
  );
}
