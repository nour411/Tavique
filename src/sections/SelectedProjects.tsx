import { ArrowUpRight } from "lucide-react";
import Container from "../components/ui/Container";
import ProjectCard from "../components/projects/ProjectCard";
import { projects } from "../data/projects";

export default function SelectedProjects() {
  return (
    <section id="projects" className="bg-[var(--background)] py-28 md:py-36">
      <Container>
        {/* Section heading */}
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Our Portfolio
            </p>

            <h2 className="font-display text-5xl leading-tight text-[var(--foreground)] md:text-7xl">
              Selected <span className="italic">Projects.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[var(--foreground)]/65">
            A collection of spaces shaped by thoughtful details, natural
            materials and timeless design.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.id}
              className={project.size === "large" ? "md:mt-0" : "md:mt-24"}
            >
              <div
                className={
                  project.size === "large"
                    ? "h-[480px] md:h-[560px]"
                    : "h-[380px] md:h-[440px]"
                }
              >
                <ProjectCard project={project} />
              </div>
            </div>
          ))}
        </div>

        {/* View all projects */}
        <div className="mt-20 flex justify-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 border-b border-[var(--foreground)] pb-3 text-sm text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Start a Project With Us
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </Container>
    </section>
  );
}
