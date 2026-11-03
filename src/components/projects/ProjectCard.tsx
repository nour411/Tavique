
import { FiArrowUpRight } from "react-icons/fi";
import type { Project } from "../../data/projects";
import OptimizedImage from "../ui/OptimizedImage";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col">

      {/* Project Image */}
      <div className="relative overflow-hidden bg-[var(--muted)]">

        <OptimizedImage
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

        {/* Arrow Indicator */}
        <span
          aria-hidden="true"
          className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-[var(--background)] text-[var(--foreground)] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:bottom-5 sm:right-5 sm:h-11 sm:w-11"
        >
          <FiArrowUpRight size={19} />
        </span>

      </div>

      {/* Project Information */}
      <div className="mt-4 flex flex-1 items-start justify-between gap-3 sm:mt-5 sm:gap-4">

        <div className="min-w-0">
          <h3 className="font-display text-xl leading-snug text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-2xl lg:text-3xl">
            {project.title}
          </h3>

          <p className="mt-2 text-[11px] leading-5 tracking-wide text-[var(--muted-foreground)] sm:text-xs">
            {project.category}
            <span className="mx-1.5">·</span>
            {project.location}
          </p>
        </div>

        <span className="shrink-0 pt-1 text-xs tabular-nums text-[var(--muted-foreground)]">
          {project.year}
        </span>

      </div>
    </article>
  );
}
