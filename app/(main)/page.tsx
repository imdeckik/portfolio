import Container from "@/app/components/Container";
import ProjectCard from "@/app/components/ProjectCard";
import { projects } from "@/app/data/projects";

const facts = [
  { label: "Graduated", value: "Digital Design, RMIT" },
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
            <span className="text-small text-text-body font-medium tracking-tight">
              Open to junior product design & design engineering roles
            </span>
          </div>
          {/* Headline */}
          <h1 className="text-4xl md:text-6xl font-medium leading-tight tracking-tight text-gray-900">
            I’m Declan. I design products, then I{" "}
            <span className="font-abalone text-accent">build them </span>
          </h1>
          <p className="mt-6 text-text-body">
            Product designer and front-end tinkerer in Melbourne. I take ideas
            from rough problem to prototype to working code, in Figma, SwiftUI
            and Next.js.
          </p>
        </div>

        {/* Quick facts - 2 columns on phones, 4 from tablet up */}
        <dl className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6 bg-white rounded-2xl border border-gray-100 p-8">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="uppercase text-[13px] font-medium text-gray-400 mb-1">
                {fact.label}
              </dt>
              <dd className="text-small font-medium text-gray-900 tracking-tight">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="min-h-screen flex flex-col justify-start pt-16 md:pt-24">
        <span className="uppercase text-[13px] font-medium text-gray-400 mb-4">
          Projects
        </span>
        <div className="flex flex-col gap-6">
          {/* Cards come from app/data/projects.ts */}
          {projects
            .filter((project) => !project.hidden)
            .map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
        </div>
      </section>
    </Container>
  );
}
