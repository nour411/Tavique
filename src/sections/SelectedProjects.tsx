
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";

import Container from "../components/ui/Container";
import ProjectCard from "../components/projects/ProjectCard";
import {
  projects,
  type ProjectCategory,
} from "../data/projects";

type FilterCategory = "All" | ProjectCategory;

const filters: FilterCategory[] = [
  "All",
  "Residential",
  "Commercial",
  "Living Spaces",
];

export default function SelectedProjects() {
  const [activeFilter, setActiveFilter] =
    useState<FilterCategory>("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter,
        );

  return (
    <section id="projects" className="py-20 md:py-28">
      <Container>
        {/* Section heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div>
            <span className="mb-4 block text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
              Our Portfolio
            </span>

            <h2 className="font-display text-4xl leading-tight text-[var(--foreground)] md:text-5xl lg:text-6xl">
              Selected Projects<span className="text-[var(--accent)]">.</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-[var(--muted-foreground)]">
              A collection of spaces shaped by thoughtful design,
              natural materials and timeless details.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
          >
            Start a project
            <FiArrowUpRight size={17} />
          </a>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-col gap-5 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-4 py-2 text-xs transition-all duration-300 ${
                    isActive
                      ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--background)]"
                      : "border-[var(--border)] text-[var(--foreground)] hover:border-[var(--accent)]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[var(--muted-foreground)]">
            Showing {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
          </p>
        </div>

       
           {/* Project grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="block cursor-pointer"
              >
                <ProjectCard project={project} />
              </Link>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="font-display text-2xl text-[var(--foreground)]">
              No projects found.
            </p>
            <p className="mt-2 text-sm text-[var(--muted-foreground)]">
              Try selecting another category.
            </p>
          </div>
        )}
     </Container>
    </section>
  );
}
