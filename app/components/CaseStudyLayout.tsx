import Image from "next/image";
import Container from "./Container";

type CaseStudyLayoutProps = {
  category: string; // small label above the title, e.g. "Product Design"
  title: string;
  hero: { src: string; alt?: string; width: number; height: number };
  meta: { label: string; value: string | string[] }[]; // Role, Timeline, Team, Skills...
  intro: string[]; // one or two short paragraphs
  sections: { id: string; label: string }[]; // sidebar jump links, must match each section's id
  children: React.ReactNode; // the case study sections
};

export default function CaseStudyLayout({
  category,
  title,
  hero,
  meta,
  intro,
  sections,
  children,
}: CaseStudyLayoutProps) {
  return (
    <>
      {/* Hero Image - full width */}
      <Container>
        <div className="relative aspect-video bg-gray-50 border-b border-x border-gray-200 mb-8 flex items-center justify-center">
          <Image
            src={hero.src}
            alt={hero.alt ?? ""}
            width={hero.width}
            height={hero.height}
            sizes="(min-width: 1512px) 1100px, 85vw"
            className="w-[85%] h-auto"
            preload
          />
        </div>
      </Container>

      <Container>
        <div className="grid grid-cols-12 gap-4">
          {/* Sticky Sidebar - 2 column, laptop and up only */}
          <aside className="hidden lg:block lg:col-span-2 sticky top-8 self-start">
            <p className="text-xs font-medium text-gray-400 uppercase mb-2">
              {category}
            </p>
            <p className="text-sm text-gray-900 mb-12">{title}</p>

            {/* Jump links */}
            <nav className="flex flex-col gap-3">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="text-sm text-gray-400 hover:text-gray-900 transition-colors"
                >
                  {section.label}
                </a>
              ))}
            </nav>
          </aside>

          {/* Main content - 10 columns */}
          <div className="col-span-12 lg:col-span-10">
            {/* Title - only below lg, where the sidebar is hidden */}
            <div className="lg:hidden mb-10">
              <p className="text-xs font-medium text-gray-400 uppercase mb-2">
                {category}
              </p>
              <p className="text-sm text-gray-900">{title}</p>
            </div>

            {/* Meta row */}
            <section className="grid grid-cols-2 md:grid-cols-5 gap-4 pb-6 mb-10">
              {meta.map((item) => (
                <div key={item.label}>
                  <p className="text-xs text-gray-400 uppercase mb-2">
                    {item.label}
                  </p>
                  {Array.isArray(item.value) ? (
                    <ul className="flex flex-col gap-1">
                      {item.value.map((line) => (
                        <li key={line} className="text-sm text-gray-900">
                          {line}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-900">{item.value}</p>
                  )}
                </div>
              ))}
            </section>

            {/* Intro text */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-20">
              {intro.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[15px] text-gray-500 leading-normal"
                >
                  {paragraph}
                </p>
              ))}
            </section>

            {children}
          </div>
        </div>
      </Container>
    </>
  );
}
