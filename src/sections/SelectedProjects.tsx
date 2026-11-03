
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
    <section
      id="projects"
      className="bg-[var(--background)] py-16 sm:py-20 md:py-24 lg:py-28"
    >
      <Container>

        {/* Section Heading */}
        <div className="mb-10 flex flex-col gap-6 sm:mb-12 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">

          <div>
            <span className="mb-4 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] sm:text-xs">
              Our Portfolio
            </span>

            <h2 className="font-display text-4xl leading-[1.1] text-[var(--foreground)] sm:text-5xl md:text-6xl">
              Selected Projects
              <span className="text-[var(--accent)]">.</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-[var(--muted-foreground)] sm:text-base sm:leading-8">
              A collection of spaces shaped by thoughtful design,
              natural materials and timeless details.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex w-fit items-center gap-2 border-b border-transparent pb-1 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:text-sm"
          >
            Start a project

            <FiArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>

        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-col gap-5 border-b border-[var(--border)] pb-5 sm:mb-10 sm:flex-row sm:items-center sm:justify-between">

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-3.5 py-2 text-[11px] transition-all duration-300 sm:px-4 sm:text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    isActive
                      ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                      : "border-[var(--border)] text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <p
            className="text-xs text-[var(--muted-foreground)]"
            aria-live="polite"
          >
            Showing {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
          </p>

        </div>

        {/* Project Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 lg:gap-8 xl:gap-10">
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="group block min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                <ProjectCard project={project} />
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex min-h-[250px] flex-col items-center justify-center py-16 text-center">
            <p className="font-display text-2xl text-[var(--foreground)] sm:text-3xl">
              No projects found.
            </p>

            <p className="mt-3 text-sm text-[var(--muted-foreground)]">
              Try exploring another category.
            </p>

            <button
              type="button"
              onClick={() => setActiveFilter("All")}
              className="mt-6 border-b border-[var(--accent)] pb-1 text-sm text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
            >
              View all projects
            </button>
          </div>
        )}

      </Container>
    </section>
  );
}
