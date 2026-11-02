import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../data/projects";
import OptimizedImage from "../ui/OptimizedImage";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group">
      <div className="relative overflow-hidden bg-[var(--muted)]">
        <OptimizedImage
          src={project.image}
          alt={project.title}
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

        <span className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--background)] text-[var(--foreground)] opacity-0 transition-all duration-300 group-hover:opacity-100">
          <ArrowUpRight size={19} />
        </span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl text-[var(--foreground)] md:text-3xl">
            {project.title}
          </h3>

          <p className="mt-2 text-xs tracking-wide text-[var(--foreground)]/60">
            {project.category} · {project.location}
          </p>
        </div>

        <span className="pt-2 text-xs text-[var(--foreground)]/50">
          {project.year}
        </span>
      </div>
    </article>
  );
}
