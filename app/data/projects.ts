/* Every project shown on the home page. To add a project, add an entry here.
   Leave out `href` until the case study page exists — the card shows "Coming soon". */

export type Project = {
  title: string;
  category: string;
  year: string;
  href?: string; // e.g. "/work/search-sensei"
  thumbnail?: string; // image in /public, e.g. "/images/my-project.png"
  wide?: boolean; // true = full-width card, false = half-width
};

export const projects: Project[] = [
  {
    title: "Building an AI-powered search engine",
    category: "Product design",
    year: "2026",
    href: "/work/search-sensei",
    thumbnail: "/images/ss-traditional-mode-results.png",
  },
  {
    title: "Kintra: design to development",
    category: "SwiftUI development",
    year: "2025",
  },
  {
    title: "Spender",
    category: "Mobile design",
    year: "2026",
    wide: true,
  },
];
