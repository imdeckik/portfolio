import CaseStudyLayout from "@/app/components/CaseStudyLayout";
import CaseStudySection from "@/app/components/CaseStudySection";
import IconCard from "@/app/components/IconCard";
import ScreenshotFrame from "@/app/components/ScreenshotFrame";
import Pill from "@/app/components/Pill";
import IterationTabs from "@/app/components/IterationTabs";
import type { Metadata } from "next";

const description =
  "Case study: turning a pre-assigned design into a working SwiftUI wellbeing app for couples, with live data, HealthKit and a shared progress animation.";

export const metadata: Metadata = {
  title: "Kintra case study",
  description,
  openGraph: {
    title: "Kintra case study — Declan Kikyanto",
    description,
    url: "/work/kintra",
    images: "/opengraph-image", // page-level openGraph replaces the layout one, so repeat the image
  },
};

// "My role" cards. Icons are Lucide icons (lucide.dev) copied in as SVG paths
const roleCards = [
  {
    lead: "Built the progress rings",
    rest: "for the Personal and Partner summary screens, in SwiftUI",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </>
    ), // target
  },
  {
    lead: "Connected one source of truth",
    rest: "for water, steps and mood, so every screen updates from the same data",
    icon: (
      <>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5V19A9 3 0 0 0 21 19V5" />
        <path d="M3 12A9 3 0 0 0 21 12" />
      </>
    ), // database
  },
  {
    lead: "Redesigned the summary and Account screens,",
    rest: "adding labels, scales and clearer settings to the original design",
    icon: (
      <>
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <path d="M12 18h.01" />
      </>
    ), // smartphone
  },
  {
    lead: "Led front-end refinement,",
    rest: "fixing tap targets and spacing to meet Apple's Human Interface Guidelines",
    icon: (
      <>
        <path d="m18 16 4-4-4-4" />
        <path d="m6 8-4 4 4 4" />
        <path d="m14.5 4-5 16" />
      </>
    ), // code-xml
  },
];

export default function Kintra() {
  return (
    <CaseStudyLayout
      category="SwiftUI development"
      title="Kintra"
      hero={{
        src: "/images/kintra/kintra-thumbnail.png",
        alt: "Kintra, a health-focused app for couples: two iPhone screens and its SwiftUI code in Xcode",
        width: 3840,
        height: 2160,
        fill: true,
      }}
      meta={[
        { label: "Role", value: "Designer & iOS developer" },
        { label: "Timeline", value: "Sep - Oct 2025 (6 weeks)" },
        { label: "Team", value: "2 people" },
        {
          label: "Skills",
          value: ["SwiftUI", "MVVM architecture", "HealthKit", "UI design"],
        },
      ]}
      tldr={[
        {
          label: "Problem",
          text: "Our course handed us a finished design for a couples' wellbeing app. We had to make it real: live data, Apple Health, and an animation that reacts when both partners hit their goals.",
        },
        {
          label: "My role",
          text: "One of two developers. I built the progress rings, connected all the data to one source of truth, and redesigned the screens peer reviewers found confusing.",
        },
        {
          label: "Delivered",
          text: "A working iOS app running on our own phones, a development report, and a final presentation to industry reviewers.",
        },
      ]}
      sections={[
        { id: "role", label: "My role" },
        { id: "context", label: "Context" },
        { id: "users", label: "Target audience" },
        { id: "how_it_works", label: "How it works" },
        { id: "iteration", label: "Iteration" },
        { id: "final_design", label: "Final app" },
        { id: "outcome", label: "Outcome" },
        { id: "learnings", label: "Learnings" },
      ]}
    >
      {/* My role - icon cards, 2×2 from tablet up, stacked on phones */}
      <CaseStudySection
        id="role"
        label="My role"
        title="Building the data layer, refining the front end"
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
        <p className="text-small text-gray-400 leading-normal">
          Team: Tasneem Abikar led the HealthKit integration and built the orb
          sync logic and animation. We pair-programmed, taking turns on the
          codebase through GitHub.
        </p>
      </CaseStudySection>

      <CaseStudySection
        id="context"
        label="Context"
        title="A finished design, and six weeks to make it work"
        description="In RMIT's iOS development course, each team inherits a design and turns it into a working SwiftUI app. Ours was Kintra: a wellbeing app where two partners log water, steps and mood, and two orbs drift together as they both hit their goals."
      >
        <p className="text-body text-text-body">
          The design looked finished, but it came with little context about how
          the data should behave. Our first prototype matched the screens, but
          the orbs synced manually and the data on each screen was disconnected.
          These were the screens we were given:
        </p>
        <ScreenshotFrame
          src="/images/kintra/kintra-preassigned.png"
          alt="The pre-assigned Kintra design: two home screens with orbs, a summary screen with rings, and a steps chart"
          width={2667}
          height={1245}
        />
        <ScreenshotFrame
          src="/images/kintra/kintra-first-prototype.png"
          alt="Our first SwiftUI prototype: three home screen states and a summary screen"
          width={2667}
          height={1245}
        />
      </CaseStudySection>

      <CaseStudySection
        id="users"
        label="Target audience"
        title="Built for couples who want to understand their health together"
        description="Kintra is for couples who want to be more aware of their everyday health and spot patterns over time, as a pair rather than on their own."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <IconCard
            title="Who they are"
            description="Couples who care about their health and want a simple, shared way to keep track of it."
          />
          <IconCard
            title="Why they use Kintra"
            description="Seeing their water, steps and mood side by side makes their habits visible, and makes it easy to notice patterns."
          />
          <IconCard
            title="Their goal"
            description="Build healthier routines together, with each partner keeping the other aware and motivated."
          />
        </div>
      </CaseStudySection>

      <CaseStudySection
        id="how_it_works"
        label="How it works"
        title="One source of truth, three ways to see it"
        description="Steps come from Apple Health, water can come from either Health or the app, and mood is logged by hand. All three flow into one shared data model, so the summary rings and the couple orbs always show the same numbers."
      >
        <ScreenshotFrame
          src="/images/kintra/one-source-of-truth.png"
          alt="Diagram: HealthKit and user input feed a HealthStoreManager, which updates steps, water and mood, which drive the data visualisation and the couple orbs"
          width={3840}
          height={2160}
          framed
        />
        <p className="text-body text-text-body">
          Before this, logging water on the home screen didn&apos;t update the
          summary rings. I moved every value into a single model that each
          screen reads from, so one tap now updates the rings, the cards and the
          orbs together, whether the data came from the user or from Health.
        </p>
        <p className="text-body text-text-body">
          The orbs sync when both partners meet all three goals. Each metric
          gets its own check, and the celebration only plays when all three are
          true.
        </p>
        <ScreenshotFrame
          src="/images/kintra/orb-sync-logic.png"
          alt="Sync logic: stepsAligned, waterAligned and moodAligned must all be true for isSynced, which merges the orbs"
          width={2267}
          height={1335}
          framed
        />
      </CaseStudySection>

      <CaseStudySection
        id="iteration"
        label="Iteration"
        title="Peer review found three problems. Here's how we fixed each one."
        description="Halfway through, another team reviewed our build and code. Their feedback shaped the second half of the project."
      >
        <IterationTabs
          items={[
            {
              tab: "File structure",
              feedback:
                "Files didn’t follow MVVM. Views and logic were mixed in the same folders, and some names were unclear.",
              change:
                "We refactored the whole project into Models, ViewModels and Views, and renamed files by what they do. Bugs got easier to trace, and we stopped overwriting each other’s work.",
              before: {
                src: "/images/kintra/kintra-fb1-before.png",
                width: 507,
                height: 900,
                alt: "Original Xcode file structure with views and logic mixed together",
              },
              after: {
                src: "/images/kintra/kintra-fb1-after.png",
                width: 507,
                height: 930,
                alt: "Refactored file structure grouped into Models and Features, each with a View and ViewModel",
              },
            },
            {
              tab: "Summary page",
              feedback:
                "The summary page looked unfinished. Without labels or scales, the rings were hard to read.",
              change:
                "I redesigned the Personal and Partner summaries with labelled rings, current-versus-goal numbers for steps and water, and a mood indicator, then connected them to live data.",
              before: {
                src: "/images/kintra/kintra-fb2-before.png",
                width: 533,
                height: 900,
                alt: "Early partner summary with a single unlabelled ring",
              },
              after: {
                src: "/images/kintra/kintra-fb2-after.png",
                width: 1040,
                height: 885,
                alt: "Redesigned summaries with labelled rings and steps and water progress against goals",
              },
            },
            {
              tab: "Tap targets",
              feedback:
                "Some buttons, like the + on the water card, were smaller than Apple’s 44 × 44 pt minimum.",
              change:
                "We rebuilt the buttons as one reusable PillButton component that always meets the 44 pt minimum, and added padding and spacing so taps don’t land on the wrong control.",
              before: {
                src: "/images/kintra/kintra-fb3-before.png",
                width: 1147,
                height: 690,
                alt: "Water card with a small plus button flagged as an accessibility warning",
              },
              after: {
                src: "/images/kintra/kintra-fb3-after.png",
                width: 1066,
                height: 900,
                alt: "Water card with full-size 200 ml and 400 ml buttons and a goal complete message",
              },
            },
          ]}
        />
      </CaseStudySection>

      <CaseStudySection
        id="final_design"
        label="Final app"
        title="The app as it ships"
        description="Home, summary and Account, running on our own iPhones with live Apple Health data."
      >
        <ScreenshotFrame
          src="/images/kintra/kintra-final-screens.png"
          alt="Final Kintra screens: home before and after syncing, the summary with progress rings, and the Account screen"
          width={2613}
          height={1275}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <IconCard
            title="Home"
            description="Two orbs, one for each partner, drift closer as goals are met and merge when you’re both done for the day."
          />
          <IconCard
            title="Summary"
            description="Rings for steps, water and mood, with the numbers behind them, for you and your partner."
          />
          <IconCard
            title="Account"
            description="Profile, partner connection and settings, laid out with standard iOS navigation."
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Pill>SwiftUI</Pill>
          <Pill>MVVM</Pill>
          <Pill>HealthKit</Pill>
          <Pill>Apple HIG</Pill>
          <Pill>GitHub pair programming</Pill>
        </div>
      </CaseStudySection>

      <CaseStudySection
        id="outcome"
        label="Outcome"
        title="What industry reviewers said"
        description="We presented the final build to industry professionals. They singled out the swaying orb animation as the right choice for a calm, connected wellness app, and suggested adding small micro-interactions to make the app feel more responsive. The next team to take over Kintra now has three clear priorities from our handoff: nudges between partners, a full Settings screen, and a light/dark mode."
      />

      <CaseStudySection
        id="learnings"
        label="Learnings"
        title="What this project taught me"
        description="Three things I'd carry into every project from here:"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <IconCard
            title="A design isn't finished until the data works"
            description="The screens looked done on day one. The real work was deciding where each number comes from and how a change in one place shows up everywhere else."
          />
          <IconCard
            title="Structure is a team decision"
            description="Our MVVM refactor was painful mid-project, but afterwards two people could work in the same codebase without breaking each other's work. Next time I'd set it up on day one."
          />
          <IconCard
            title="Learn your tools beyond the buttons"
            description="When Xcode's Git tools couldn't fix a merge conflict, the command line could. Knowing what's under the interface saved our final build."
          />
        </div>
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
