import Image from "next/image";
import CaseStudyLayout from "@/app/components/CaseStudyLayout";
import CaseStudySection from "@/app/components/CaseStudySection";
import SplitView from "@/app/components/SplitView";
import ComparePanel from "@/app/components/ComparePanel";
import IconCard from "@/app/components/IconCard";
import ScreenshotFrame from "@/app/components/ScreenshotFrame";
import Pill from "@/app/components/Pill";
import IterationTabs from "@/app/components/IterationTabs";
import type { Metadata } from "next";

const description =
  "Case study: designing an AI-powered search experience for enterprise websites, from research and wireframes to developer handoff.";

export const metadata: Metadata = {
  title: "Search Sensei case study",
  description,
  openGraph: {
    title: "Search Sensei case study — Declan Kikyanto",
    description,
    url: "/work/search-sensei",
    images: "/opengraph-image", // page-level openGraph replaces the layout one, so repeat the image
  },
};

// "My role" cards. Icons are Lucide icons (lucide.dev) copied in as SVG paths
const roleCards = [
  {
    lead: "Designed ~90%",
    rest: "of the results page, including layout, cards, filtering and UX flow",
    icon: (
      <>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </>
    ), // panels-top-left
  },
  {
    lead: "Introduced the confidence tag,",
    rest: "so people know how far to trust each AI answer",
    icon: (
      <>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ), // shield-check
  },
  {
    lead: "Designed the pop-up view,",
    rest: "a detail view based on a pattern I found on Mobbin",
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M10 4v4" />
        <path d="M2 8h20" />
        <path d="M6 4v4" />
      </>
    ), // app-window
  },
  {
    lead: "Built a coded prototype",
    rest: "for the final demo, on top of the Figma prototype",
    icon: (
      <>
        <path d="m18 16 4-4-4-4" />
        <path d="m6 8-4 4 4 4" />
        <path d="m14.5 4-5 16" />
      </>
    ), // code-xml
  },
];

export default function SearchSensei() {
  return (
    <CaseStudyLayout
      category="Product Design"
      title="Search Sensei"
      hero={{ src: "/images/ss-ai-mode.png", width: 2880, height: 1640 }}
      meta={[
        { label: "Role", value: "UX Lead" },
        { label: "Timeline", value: "March - June 2026" },
        { label: "Team", value: "3 people" },
        {
          label: "Skills",
          value: ["UI and UX design", "Product design", "Prototyping"],
        },
      ]}
      tldr={[
        {
          label: "Problem",
          text: "Search Sensei had an enterprise AI search platform but no interface, and people need to know when they can trust an AI answer.",
        },
        {
          label: "My role",
          text: "UX Lead in a team of three. I set the design direction, ran the client meetings and designed about 90% of the results page.",
        },
        {
          label: "Delivered",
          text: "A Figma prototype, a developer handoff document, and a coded prototype I built for the final demo.",
        },
      ]}
      sections={[
        { id: "role", label: "My role" },
        { id: "context", label: "Context" },
        { id: "problem", label: "Problem" },
        { id: "objectives", label: "Objectives" },
        { id: "design_process", label: "Design Process" },
        { id: "iteration", label: "Iteration" },
        { id: "final_design", label: "Final Design" },
        { id: "mode", label: "AI vs Traditional mode" },
        { id: "information_hierarchy", label: "Information Hierarchy" },
        { id: "learnings", label: "Learnings" },
      ]}
    >
      {/* My role - icon cards, 2×2 from tablet up, stacked on phones.
          lead = the blue start of the sentence, rest = the grey remainder */}
      <CaseStudySection
        id="role"
        label="My role"
        title="Setting the direction, owning the results page"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {roleCards.map((card) => (
            <div
              key={card.lead}
              className="flex flex-col gap-8 rounded-2xl bg-white border border-gray-100 p-6"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6 text-positive"
                aria-hidden="true"
              >
                {card.icon}
              </svg>
              <p className="text-small md:text-base text-gray-400 font-medium leading-normal tracking-tight">
                <span className="text-gray-700 font-medium">{card.lead}</span>{" "}
                {card.rest}
              </p>
            </div>
          ))}
        </div>
        {/* <p className="text-small text-gray-400 leading-normal">
          Team: Elsa adapted my desktop designs for mobile, and Ilyas led the
          handoff documentation.
        </p> */}
      </CaseStudySection>

      <CaseStudySection
        id="context"
        label="Context"
        title="What is Search Sensei: think smarter search, built for organisations"
        description="Search Sensei is a knowledge-discovery platform built for organisations that need to locate, understand, and reuse information at scale. It sits at the intersection of search, AI, and agentic capabilities, designed to surface the right answer confidently, not just a list of links."
      >
        <ScreenshotFrame
          src="/images/search-sensei-landing-page.png"
          alt="Search Sensei product overview"
          width={1600}
          height={900}
        />
      </CaseStudySection>

      <CaseStudySection
        id="problem"
        label="Problem"
        title="Search has gotten smarter. The experience hasn't kept up."
        description="AI can now answer questions directly, but most interfaces leave users with more questions than answers. Three friction points kept surfacing across existing products:"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <IconCard
            title="Trust and transparency"
            description="AI gives a direct answer, but its reliability is uncertain"
          />
          <IconCard
            title="Query formation"
            description="Not all users know how to phrase questions effectively"
          />
          <IconCard
            title="Information overload"
            description="Without smart filtering, results pages become filled with noise"
          />
        </div>
      </CaseStudySection>

      <CaseStudySection
        id="objectives"
        label="Objectives"
        title="A clear brief, with real constraints"
        description="Search Sensei needed a production-ready search experience that any website could plug in, generic enough to work across industries, sophisticated enough to handle AI responses with confidence."
      >
        <p className="text-body text-text-body">
          Our job was to design it end-to-end and hand it off to developers in a
          format they could build from directly
        </p>
        <div className="border border-gray-100 rounded-2xl overflow-hidden bg-white mb-10">
          <table className="w-full text-small">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="text-left font-medium text-gray-900 p-4">
                  In scope
                </th>
                <th className="text-left font-medium text-gray-900 p-4">
                  Out of scope
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="p-4 text-text-body">
                  Public-facing AI search experience
                </td>
                <td className="p-4 text-text-body">Admin UI</td>
              </tr>
              <tr>
                <td className="p-4 text-text-body">AI mode</td>
                <td className="p-4 text-text-body">Backend infrastructure</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-body text-text-body">
          These were the final deliverables
        </p>
        <div className="flex flex-wrap gap-2">
          <Pill>Full functioning prototype</Pill>
          <Pill>Engineering handoff document</Pill>
          <Pill>Coded demo prototype</Pill>
        </div>
      </CaseStudySection>

      <CaseStudySection
        label="Starting Point"
        title="Search Sensei was already live. But it wasn't enough."
        description="Search Sensei powered NAB's existing search, but it was purely traditional, no AI involved. That's exactly the gap we were designing to close."
      >
        <ScreenshotFrame
          src="/images/NAB-default-search.png"
          alt="Search Sensei product overview"
          width={1600}
          height={900}
        />
      </CaseStudySection>

      <CaseStudySection
        id="design_process"
        label="Design Process"
        title="Research first, design second"
        description="We followed a Design Thinking approach, starting with understanding the space before touching any screens. Every decision from here was grounded in what we observed, not what we assumed."
      ></CaseStudySection>

      <CaseStudySection
        title="Understanding the space: before designing anything, we studied what already existed"
        description="We started by analysing three products: Google, Bing, and NAB, because they represent different ends of the search spectrum: consumer-scale AI search and a real-world example of enterprise website search. For each, we mapped out every element and interaction in FigJam, screenshotted and annotated key UI patterns, then sorted them into what worked, what didn't, and what was worth adapting."
      >
        <Image
          src="/images/Figjam-research-2x.png"
          alt="Competitor research"
          width={2600}
          height={1415}
          className="w-full rounded-2xl border border-gray-100"
        />
        <p className="text-body text-text-body">
          What we decided to carry into our design:
        </p>
        <div className="flex flex-wrap gap-2">
          <Pill>Predictive search</Pill>
          <Pill>Category tags</Pill>
          <Pill>Filters</Pill>
          <Pill>Cards and lists</Pill>
        </div>
      </CaseStudySection>

      <CaseStudySection
        title="Building the wireframes"
        description="With our research locked in, we moved into wireframing: working out layout, hierarchy, and screen flow before touching any visuals. We covered the full search journey: the opening state, predictive suggestions, the loading state, search results with AI and traditional views, and the sources and citations detail screen."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-gray-100 bg-white">
            <Image
              src="/images/search-sensei-wireframe-default-state.png"
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain object-center"
            ></Image>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-gray-100 bg-white">
            <Image
              src="/images/search-sensei-wireframe-loading-state.png"
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain object-center"
            ></Image>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-gray-100 bg-white">
            <Image
              src="/images/search-sensei-wireframe-predictive-search.png"
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain object-center"
            ></Image>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-gray-100 bg-white">
            <Image
              src="/images/search-sensei-wireframe-result-display.png"
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain object-center"
            ></Image>
          </div>
        </div>
      </CaseStudySection>

      <CaseStudySection
        title="Our first attempt at the design"
        description="We moved into mid-fidelity to start making real design decisions, translating wireframe structure into something you could actually react to, with real content replacing placeholders to get a true feel for the experience"
      >
        <ScreenshotFrame
          src="/images/search-sensei-initial_concept-search-screen.png"
          alt="Search Sensei product overview"
          width={1600}
          height={900}
        />
        <ScreenshotFrame
          src="/images/search-sensei-initial_concept-result-display.png"
          alt="Search Sensei product overview"
          width={1600}
          height={900}
        />
      </CaseStudySection>

      {/* Feedback → changes. DRAFT copy based on the mid-fi vs final screens - check and rewrite */}
      <CaseStudySection
        id="iteration"
        label="Iteration"
        title="Good feedback doesn’t just point at problems, it points at better decisions."
        description="After sharing our initial concept with our client and lecturer, four things came back consistently. Here’s how each one changed the design."
      >
        <IterationTabs
          items={[
            {
              tab: "AI toggle",
              feedback:
                "The AI mode toggle wasn’t distinct enough. Users couldn’t tell it was doing anything different.",
              change:
                "We replaced the on/off button pair with a single labelled switch in the top bar, and made turning it on visibly change the page: an AI summary card now appears above the results, so the effect is impossible to miss.",
              before: {
                src: "/images/search-sensei-initial_concept-search-screen.png",
                width: 2400,
                height: 1344,
                alt: "Mid-fidelity search screen with an AI mode on and AI mode off button pair",
              },
              after: {
                src: "/images/ss-ai-mode.png",
                width: 2880,
                height: 1640,
                alt: "Final results with the AI mode switch on and an AI summary card at the top",
              },
            },
            {
              tab: "Information",
              feedback:
                "Results felt overwhelming, with too much text and information competing for attention.",
              change:
                "We broke the single list of long text blocks into levels: one primary card with an image and a clear action, a row of three shorter cards, then compact rows. Descriptions were trimmed so each result can be scanned at a glance.",
              before: {
                src: "/images/search-sensei-initial_concept-result-display.png",
                width: 2400,
                height: 1344,
                alt: "Mid-fidelity results page where every result is a long block of text",
              },
              after: {
                src: "/images/ss-traditional-mode-results.png",
                width: 2880,
                height: 1640,
                alt: "Final results page with a primary card, a row of three cards and compact list rows",
              },
            },
            {
              tab: "Hierarchy",
              feedback:
                "There was no clear visual hierarchy between AI-generated and traditional results.",
              change:
                "We dropped the coloured dots that marked results as AI-generated or top results. They had been there since the first iteration, but late in the project I decided to remove them. AI content now lives in its own card with an AI summary badge and a confidence tag, and everything below it reads as a regular search result.",
              before: {
                src: "/images/search-sensei-initial_concept-result-display.png",
                width: 2400,
                height: 1344,
                alt: "Mid-fidelity results with coloured dots and a legend to tell AI and top results apart",
              },
              after: {
                src: "/images/ss-ai_summary_card.png",
                width: 1600,
                height: 750,
                alt: "Final AI summary card with an AI summary badge and a High confidence tag",
              },
            },
            {
              tab: "Branding",
              feedback:
                "It needed NAB branding to ground the prototype in a real context.",
              change:
                "We applied NAB’s red to actions and links and added real product imagery to the primary card, so the client could picture it running on their own site.",
              before: {
                src: "/images/search-sensei-initial_concept-result-display.png",
                width: 2400,
                height: 1344,
                alt: "Mid-fidelity results in neutral grey and purple, with no imagery",
              },
              after: {
                src: "/images/ss-ai-mode.png",
                width: 2880,
                height: 1640,
                alt: "Final results page in NAB branding, with red actions and links and a product photo on the primary card",
              },
            },
          ]}
        />
      </CaseStudySection>

      <CaseStudySection
        id="final_design"
        label="Final Design"
        title="Search, reimagined"
        description="Here's how the final experience comes together, screen by screen."
      >
        <SplitView
          title="The default state"
          description="The first thing users see when they open search. Trending searches for those who aren't sure what to ask, recent searches and favourites in the sidebar for those who are."
          src="/images/ss-default-screen.png"
          width={2880}
          height={1640}
          sizes="(min-width: 768px) 40vw, 100vw"
        />
        <SplitView
          title="Search results"
          description="Results are organised by relevance, not recency. The most useful answer surfaces first, followed by a primary card and supporting results below. Every result is tagged by category so users can orient themselves at a glance."
          src="/images/ss-traditional-mode-results.png"
          width={2880}
          height={1640}
          sizes="(min-width: 768px) 40vw, 100vw"
        />
        <SplitView
          title="AI Chatbot"
          description="When a search result isn't enough, users can keep going. The chatbot lets users ask follow-up questions and dig deeper, without losing the context of where they started. A &ldquo;Back to search results&rdquo; link keeps them oriented the whole time."
          src="/images/ss-chatbot.png"
          width={2880}
          height={1640}
          sizes="(min-width: 768px) 40vw, 100vw"
        />
      </CaseStudySection>

      <CaseStudySection
        id="mode"
        label="AI vs Traditional Mode"
        title="Users choose how they want to search."
        description="The same search query, two completely different experiences. Here's what changes when you choose between:"
      >
        <ComparePanel
          views={[
            {
              label: "Traditional",
              shot: {
                src: "/images/ss-traditional-mode-results.png",
                width: 2880,
                height: 1640,
                alt: "Traditional mode results: a primary card, a row of three cards and a list",
              },
              caption:
                "Clean, familiar results. A primary card surfaces the most relevant content at the top, followed by supporting cards and a list of additional results below. No AI involved, just the most relevant content, clearly organised.",
            },
            {
              label: "AI mode",
              shot: {
                src: "/images/ss-ai-mode.png",
                width: 2880,
                height: 1640,
                alt: "AI mode results with an AI summary card tagged High confidence above the results",
              },
              caption:
                "With AI on, a summary card appears at the top, tagged with either High or Low confidence so users always know how much to trust it. Related question suggestions and a follow-up chat input let users keep exploring without starting a new search.",
            },
          ]}
        />
      </CaseStudySection>

      <CaseStudySection
        id="information_hierarchy"
        label="Information Hierarchy"
        title="Designed for relevance, not recency."
        description="Results are ranked by relevance and rendered into four distinct levels, each designed to match how much detail that result deserves."
      >
        <SplitView
          title="AI summary card"
          description="Only appears when AI mode is on. Generates a synthesised response with a confidence tag, sources, and suggested follow-up questions."
          src="/images/ss-ai_summary_card.png"
          width={1600}
          height={750}
          sizes="(min-width: 768px) 40vw, 100vw"
        />
        <SplitView
          title="Primary card"
          description="The highest-relevance result. Full-width with an image, title, and a CTA button. Always the first thing users see when AI mode is off."
          src="/images/ss-primary_card.png"
          width={1600}
          height={320}
          sizes="(min-width: 768px) 40vw, 100vw"
        />
        <SplitView
          title="Normal card"
          description="The next tier, displayed as a three-column card row with title, description, and category tag."
          src="/images/ss-normal_card.png"
          width={880}
          height={272}
          sizes="(min-width: 768px) 40vw, 100vw"
        />
        <SplitView
          title="Lists"
          description="Remaining results as compact rows for quick scanning."
          src="/images/ss-list.png"
          width={1600}
          height={492}
          sizes="(min-width: 768px) 40vw, 100vw"
        />
      </CaseStudySection>

      <CaseStudySection
        id="learnings"
        label="Learnings"
        title="What this project taught me"
        description="Three things I'd carry into every project from here:"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <IconCard
            title="Clarity comes from conversation, not the brief"
            description="Starting from a brief alone wasn't enough. Real clarity only came after several meetings with the client"
          />
          <IconCard
            title="Familiar patterns exist for a reason"
            description="What we designed isn't radically different from existing search, the fundamentals are the same, just executed more intentionally"
          />
          <IconCard
            title="Know your tool's limits before you hit them"
            description="Figma couldn't execute every interaction I had in mind. Moving to code helped, but came with its own learning curve."
          />
        </div>
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
