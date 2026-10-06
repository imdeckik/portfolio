import Container from "@/app/components/Container";
import ProjectCard from "@/app/components/ProjectCard";
import { projects } from "@/app/data/projects";

const facts = [
  { label: "Studying", value: "Digital Design, RMIT" },
  { label: "Designs in", value: "Figma, After Effects" },
  { label: "Builds with", value: "SwiftUI, Next.js, React" },
  { label: "Based in", value: "Melbourne, AU" },
];

export default function Home() {
  return (
    <Container>
      {/* Hero */}
      <section
        className="pb-10 flex flex-col"
        style={{ minHeight: "calc(100vh - 76px)" }}
      >
        {/* flex-1 takes up the spare height, which pushes the facts row to the bottom */}
        <div className="max-w-2xl flex-1 flex flex-col justify-center">
          {/* Open to opportunities indicator */}
          <div className="flex items-center gap-2 mb-3 px-2.5 py-1.5 border border-gray-200 rounded-full w-fit">
            <span className="w-2 h-2 rounded-full bg-[#c8e43a]"></span>
            <span className="text-sm text-gray-500 font-medium tracking-tight">
              Open to junior product design & design engineering roles
            </span>
          </div>
          {/* Headline */}
          <h1 className="text-6xl font-medium leading-tight tracking-tight text-gray-900">
            I'm Declan. I design products, then I{" "}
            <span className="font-abalone text-accent">build them </span>
          </h1>
          <p className="mt-6 text-gray-500">
            Product designer and front-end tinkerer in Melbourne. I take ideas
            from rough problem to tested prototype to working code, in Figma,
            SwiftUI and Next.js.
          </p>
        </div>

        {/* Quick facts - 2 columns on phones, 4 from tablet up */}
        <dl className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6 bg-bg border border-gray-100 rounded-2xl p-8">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="uppercase text-[13px] font-medium text-gray-400 mb-1">
                {fact.label}
              </dt>
              <dd className="text-sm font-medium text-gray-900 tracking-tight">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="min-h-screen flex flex-col justify-start">
        <span className="uppercase text-[13px] font-medium text-gray-400 mb-2">
          Projects
        </span>
        <div className="grid grid-cols-6 gap-6">
          {/* Cards come from app/data/projects.ts */}
          {projects.map((project) => (
            <div
              key={project.title}
              className={project.wide ? "col-span-6" : "col-span-6 md:col-span-3"}
            >
              <ProjectCard
                title={project.title}
                category={project.category}
                year={project.year}
                href={project.href}
                src={project.thumbnail}
                info={project.href ? undefined : "· Coming soon"}
              />
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}
