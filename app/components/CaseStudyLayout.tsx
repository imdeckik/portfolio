import Image from "next/image";
import Container from "./Container";
import CaseStudyNav from "./CaseStudyNav";

type CaseStudyLayoutProps = {
  category: string; // small label above the title, e.g. "Product Design"
  title: string;
  // fill: true = the image covers the whole hero (for finished compositions with their own background)
  hero: {
    src: string;
    alt?: string;
    width: number;
    height: number;
    fill?: boolean;
  };
  meta: { label: string; value: string | string[] }[]; // Role, Timeline, Team, Skills...
  tldr?: { label: string; text: string }[]; // optional 10-second summary, e.g. Problem / My role / Outcome
  intro?: string[]; // optional, one or two short paragraphs
  sections: { id: string; label: string }[]; // sidebar jump links, must match each section's id
  children: React.ReactNode; // the case study sections
};

export default function CaseStudyLayout({
  category,
  title,
  hero,
  meta,
  tldr,
  intro,
  sections,
  children,
}: CaseStudyLayoutProps) {
  return (
    <>
      {/* Hero Image - full width */}
      <Container>
        <div className="relative aspect-video rounded-b-2xl bg-surface mb-8 flex items-center justify-center overflow-hidden">
          <Image
            src={hero.src}
            alt={hero.alt ?? ""}
            width={hero.width}
            height={hero.height}
            sizes={
              hero.fill
                ? "(min-width: 1512px) 1272px, 100vw"
                : "(min-width: 1512px) 1100px, 85vw"
            }
            className={
              hero.fill ? "w-full h-full object-cover" : "w-[85%] h-auto"
            }
            preload
          />
        </div>
      </Container>

      <Container>
        <div className="grid grid-cols-12 gap-4">
          {/* Sticky Sidebar - 2 column, laptop and up only */}
          <aside className="hidden lg:block lg:col-span-2 sticky top-8 self-start">
            <p className="text-label font-medium text-gray-400 uppercase mb-2">
              {category}
            </p>
            <p className="text-small text-gray-900 mb-12">{title}</p>

            {/* Jump links - highlights the section on screen (see CaseStudyNav.tsx) */}
            <CaseStudyNav sections={sections} />
          </aside>

          {/* Main content - 10 columns */}
          <div className="col-span-12 lg:col-span-10">
            {/* Title - only below lg, where the sidebar is hidden */}
            <div className="lg:hidden mb-10">
              <p className="text-label font-medium text-gray-400 uppercase mb-2">
                {category}
              </p>
              <p className="text-small text-gray-900">{title}</p>
            </div>

            {/* Meta row */}
            <section className="grid grid-cols-2 md:grid-cols-5 gap-4 pb-6 mb-10">
              {meta.map((item) => (
                <div key={item.label}>
                  <p className="text-label text-gray-400 uppercase mb-2">
                    {item.label}
                  </p>
                  {Array.isArray(item.value) ? (
                    <ul className="flex flex-col gap-1">
                      {item.value.map((line) => (
                        <li key={line} className="text-small text-gray-900">
                          {line}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-small text-gray-900">{item.value}</p>
                  )}
                </div>
              ))}
            </section>

            {/* TL;DR - the 10-second version for skim readers */}
            {tldr && (
              <section className="grid grid-cols-1 md:grid-cols-3 gap-6 rounded-2xl bg-white border border-gray-100 p-6 md:p-8 mb-20">
                {tldr.map((item) => (
                  <div key={item.label} className="flex flex-col gap-2">
                    <p className="text-label font-semibold text-accent uppercase">
                      {item.label}
                    </p>
                    <p className="text-body text-gray-900">{item.text}</p>
                  </div>
                ))}
              </section>
            )}

            {/* Intro text (optional) */}
            {intro && intro.length > 0 && (
              <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-20">
                {intro.map((paragraph) => (
                  <p key={paragraph} className="text-body text-text-body">
                    {paragraph}
                  </p>
                ))}
              </section>
            )}

            {children}
          </div>
        </div>
      </Container>
    </>
  );
}
