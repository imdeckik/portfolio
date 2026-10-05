import Container from "@/app/components/Container";
import ProjectCard from "@/app/components/ProjectCard";
import { projects } from "@/app/data/projects";

export default function Home() {
  return (
    <Container>
      {/* Hero */}
      <section
        className="pb-24 flex flex-col justify-center"
        style={{ minHeight: "calc(100vh - 76px)" }}
      >
        <div className="max-w-2xl">
          {/* Open to opportunities indicator */}
          <div className="flex items-center gap-2 mb-3 px-2.5 py-1 border border-gray-200 rounded-full w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span>
            <span className="text-[13px] text-gray-500 font-medium tracking-tight">
              Open to new opportunities
            </span>
          </div>
          {/* Headline */}
          <h1 className="text-4xl font-medium leading-tight tracking-tight text-gray-900">
            I'm Declan, a product designer focused on building{" "}
            <span className="font-abalone text-accent">intuitive</span> and{" "}
            <span className="font-abalone text-accent">useful products.</span>
          </h1>
        </div>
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
