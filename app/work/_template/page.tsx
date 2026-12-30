/*
  CASE STUDY TEMPLATE — this folder starts with "_", so it is NOT a page on the site.

  To add a new case study:
  1. Copy this folder and rename it, e.g. app/work/_template → app/work/kintra
     (the folder name becomes the URL: /work/kintra)
  2. Rename the function below, e.g. Template → Kintra
  3. Fill in the props and sections, and put your images in /public/images
  4. In app/data/projects.ts, add href: "/work/kintra" (and a thumbnail) to the project
*/

import CaseStudyLayout from "@/app/components/CaseStudyLayout";
import CaseStudySection from "@/app/components/CaseStudySection";
import SplitView from "@/app/components/SplitView";
import TabSwitcher from "@/app/components/TabSwitcher";
import IconCard from "@/app/components/IconCard";
import ScreenshotFrame from "@/app/components/ScreenshotFrame";
import Pill from "@/app/components/Pill";
import type { Metadata } from "next";

// Browser tab title + link preview text. Title becomes "Project name case study — Declan Kikyanto"
const description = "One sentence on what the project is and what you did.";

export const metadata: Metadata = {
  title: "Project name case study",
  description,
  openGraph: {
    title: "Project name case study — Declan Kikyanto",
    description,
    url: "/work/project-folder-name",
    images: "/opengraph-image", // keep this, or the preview loses its image
  },
};

export default function Template() {
  return (
    <CaseStudyLayout
      category="Product Design"
      title="Project name"
      hero={{ src: "/images/hero.png", width: 2880, height: 1640 }}
      meta={[
        { label: "Role", value: "Product Designer" },
        { label: "Timeline", value: "Jan - Mar 2026" },
        { label: "Team", value: "Solo" },
        { label: "Skills", value: ["UI design", "Prototyping"] }, // a list = one per line
      ]}
      intro={["First intro paragraph.", "Second intro paragraph."]}
      // Sidebar links — each id must match a CaseStudySection id below
      sections={[
        { id: "context", label: "Context" },
        { id: "problem", label: "Problem" },
        { id: "final_design", label: "Final Design" },
        { id: "learnings", label: "Learnings" },
      ]}
    >
      {/* Section with a full-width screenshot */}
      <CaseStudySection
        id="context"
        label="Context"
        title="Section title"
        description="Section text."
      >
        <ScreenshotFrame
          src="/images/screenshot.png"
          alt="Describe the screenshot"
          width={1600}
          height={900}
        />
      </CaseStudySection>

      {/* Section with three boxed points */}
      <CaseStudySection
        id="problem"
        label="Problem"
        title="Section title"
        description="Section text."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <IconCard title="Point one" description="Short explanation" />
          <IconCard title="Point two" description="Short explanation" />
          <IconCard title="Point three" description="Short explanation" />
        </div>
        <div className="flex flex-wrap gap-2">
          <Pill>Tag one</Pill>
          <Pill>Tag two</Pill>
        </div>
      </CaseStudySection>

      {/* Section with image + text rows, and tabs */}
      <CaseStudySection
        id="final_design"
        label="Final Design"
        title="Section title"
      >
        <SplitView
          title="Screen name"
          description="What this screen does and why."
          src="/images/screen.png"
          width={2880}
          height={1640}
          sizes="(min-width: 768px) 40vw, 100vw"
        />
        <TabSwitcher
          tabs={[
            { label: "Option A", content: <p>Content for A</p> },
            { label: "Option B", content: <p>Content for B</p> },
          ]}
        />
      </CaseStudySection>

      <CaseStudySection
        id="learnings"
        label="Learnings"
        title="What this project taught me"
        description="Section text."
      />
    </CaseStudyLayout>
  );
}
