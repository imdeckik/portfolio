/* Every project shown on the home page. To add a project, add an entry here.
   Set `hidden: true` to keep a project out of the home page until it's ready. */

export type Project = {
  title: string; // project name, shown small above the headline
  category: string;
  year: string;
  headline: string; // big line on the cover, sell the outcome, not the name
  summary: string; // one or two sentences, bottom-left of the cover
  href?: string; // case study page, e.g. "/work/search-sensei". Leave out = not clickable
  // Cover art - use ONE of these:
  cover?: { src: string; width: number; height: number }; // a web screenshot, shown tilted in a frame
  phones?: { src: string; width: number; height: number }[]; // 2 phone mockups (frame included), shown side by side
  // Optional card colours. Leave out = light grey card with dark text
  theme?: {
    background: string; // any CSS background, e.g. a colour or gradient
    textColor?: string; // e.g. "#0f2a44". Headline uses it as is, smaller text slightly faded
  };
  hidden?: boolean;
};

export const projects: Project[] = [
  {
    title: "Search Sensei",
    category: "Product Design",
    year: "2026",
    headline: "Search that tells you how much to trust the answer",
    summary:
      "An AI-powered search experience for enterprise websites. Users switch between AI and traditional results, and every AI answer comes with a confidence tag.",
    href: "/work/search-sensei",
    cover: {
      src: "/images/ss-traditional-mode-results.png",
      width: 2880,
      height: 1640,
    },
  },
  {
    title: "Kintra",
    category: "SwiftUI development",
    year: "2025",
    // DRAFT copy, guessed from the screens - rewrite in your own words
    headline: "Healthy habits are better together",
    summary:
      "A SwiftUI wellbeing app for partners. Log water, steps and mood, then check in on how your partner's day is going.",
    phones: [
      { src: "/images/kintra/kintra-cover-1.png", width: 785, height: 1605 },
      { src: "/images/kintra/kintra-cover-2.png", width: 785, height: 1605 },
    ],
    // Sky blue, matching the Kintra brand. Delete `theme` to go back to the grey card
    theme: {
      background:
        "radial-gradient(circle at 70% 25%, #c6e4f5 0%, transparent 60%), linear-gradient(180deg, #5b9bd5 0%, #8dc0e6 100%)",
      textColor: "#ffffff", // white
    },
  },
  {
    title: "Spender",
    category: "Mobile design",
    year: "2026",
    headline: "Spender",
    summary: "",
    hidden: true,
  },
];
