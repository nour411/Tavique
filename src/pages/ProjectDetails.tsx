
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";

import Container from "../components/ui/Container";
import OptimizedImage from "../components/ui/OptimizedImage";
import ProjectCard from "../components/projects/ProjectCard";
import { projects } from "../data/projects";

export default function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="flex min-h-[70vh] items-center bg-[var(--background)] py-20">
        <Container>
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Portfolio
            </p>

            <h1 className="mt-5 font-display text-3xl leading-tight text-[var(--foreground)] sm:text-4xl">
              Project not found.
            </h1>

            <Link
              to="/#projects"
              className="mt-7 inline-flex items-center gap-2 text-sm text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
            >
              <FiArrowLeft size={16} />
              Back to projects
            </Link>
          </div>
        </Container>
      </main>
    );
  }

  const otherProjects = projects
    .filter((item) => item.id !== project.id)
    .slice(0, 2);

  return (
    <main className="bg-[var(--background)]">

      {/* Project Introduction */}
      <section className="pb-12 pt-24 sm:pb-16 sm:pt-28 lg:pb-20 lg:pt-36">
        <Container>

          <Link
            to="/#projects"
            className="mb-10 inline-flex items-center gap-2 text-xs text-[var(--muted-foreground)] transition-colors hover:text-[var(--accent)] sm:mb-12 sm:text-sm"
          >
            <FiArrowLeft size={16} />
            Back to projects
          </Link>

          <div className="mb-6 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] sm:text-xs">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <h1 className="max-w-5xl font-display text-4xl leading-[1.08] text-[var(--foreground)] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
            {project.title}
            <span className="text-[var(--accent)]">.</span>
          </h1>

          {/* Project Information */}
          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[var(--border)] pt-6 sm:grid-cols-3 sm:gap-8 lg:mt-10 lg:pt-8">

            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--muted-foreground)] sm:text-xs">
                Location
              </p>
              <p className="text-sm text-[var(--foreground)]">
                {project.location}
              </p>
            </div>

            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--muted-foreground)] sm:text-xs">
                Category
              </p>
              <p className="text-sm text-[var(--foreground)]">
                {project.category}
              </p>
            </div>

            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--muted-foreground)] sm:text-xs">
                Year
              </p>
              <p className="text-sm text-[var(--foreground)]">
                {project.year}
              </p>
            </div>

          </div>
        </Container>
      </section>

      {/* Featured Project Image */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1600px] overflow-hidden">
          <OptimizedImage
            src={project.image}
            alt={project.title}
            loading="eager"
            className="aspect-[4/3] w-full object-cover sm:aspect-[16/9] lg:aspect-[16/7]"
          />
        </div>
      </section>

      {/* Project Description */}
      <section className="py-16 sm:py-20 lg:py-28">
        <Container>

          <div className="grid gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-20">

            <div>
              <span className="mb-4 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] sm:text-xs">
                About the project
              </span>

              <h2 className="font-display text-3xl leading-[1.15] text-[var(--foreground)] sm:text-4xl lg:text-5xl">
                Thoughtful design.
                <span className="block italic">
                  Meaningful spaces.
                </span>
              </h2>
            </div>

            <p className="text-sm leading-7 text-[var(--muted-foreground)] sm:text-base sm:leading-8 lg:pt-6">
              {project.description}
            </p>

          </div>

          {/* Challenge & Approach */}
          <div className="mt-12 grid gap-9 border-t border-[var(--border)] pt-8 sm:mt-16 sm:gap-10 sm:pt-10 md:grid-cols-2 lg:mt-20 lg:gap-20">

            <div>
              <h3 className="font-display text-2xl text-[var(--foreground)] sm:text-3xl">
                The Challenge
              </h3>

              <p className="mt-4 text-sm leading-7 text-[var(--muted-foreground)] sm:leading-8">
                {project.challenge}
              </p>
            </div>

            <div>
              <h3 className="font-display text-2xl text-[var(--foreground)] sm:text-3xl">
                Our Approach
              </h3>

              <p className="mt-4 text-sm leading-7 text-[var(--muted-foreground)] sm:leading-8">
                {project.approach}
              </p>
            </div>

          </div>
        </Container>
      </section>

      {/* Project Gallery */}
      {project.gallery.length > 0 && (
        <section className="pb-16 sm:pb-20 lg:pb-28">
          <Container>

            <div className="mb-8 sm:mb-10">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] sm:text-xs">
                Visual story
              </span>

              <h2 className="mt-3 font-display text-3xl text-[var(--foreground)] sm:text-4xl lg:text-5xl">
                A closer look
                <span className="text-[var(--accent)]">.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">

              {project.gallery.map((image, index) => (
                <div
                  key={`${project.slug}-${index}`}
                  className={index === 0 ? "md:col-span-2" : ""}
                >
                  <div className="overflow-hidden">
                    <OptimizedImage
                      src={image}
                      alt={`${project.title} – view ${index + 1}`}
                      loading="lazy"
                      className={`w-full object-cover transition-transform duration-700 hover:scale-[1.02] ${
                        index === 0
                          ? "aspect-[4/3] md:aspect-[16/7]"
                          : "aspect-[4/3]"
                      }`}
                    />
                  </div>
                </div>
              ))}

            </div>
          </Container>
        </section>
      )}

      {/* Other Projects */}
      {otherProjects.length > 0 && (
        <section className="border-t border-[var(--border)] py-16 sm:py-20 lg:py-28">
          <Container>

            <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">

              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] sm:text-xs">
                  Keep exploring
                </span>

                <h2 className="mt-3 font-display text-3xl text-[var(--foreground)] sm:text-4xl lg:text-5xl">
                  More projects.
                </h2>
              </div>

              <Link
                to="/#projects"
                className="hidden items-center gap-2 text-sm text-[var(--foreground)] transition-colors hover:text-[var(--accent)] sm:inline-flex"
              >
                View all
                <FiArrowUpRight size={16} />
              </Link>

            </div>

            <div className="grid gap-9 sm:gap-10 md:grid-cols-2 lg:gap-12">
              {otherProjects.map((item) => (
                <Link
                  key={item.id}
                  to={`/projects/${item.slug}`}
                  className="group block min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  <ProjectCard project={item} />
                </Link>
              ))}
            </div>

            <Link
              to="/#projects"
              className="mt-8 inline-flex items-center gap-2 text-xs text-[var(--foreground)] transition-colors hover:text-[var(--accent)] sm:hidden"
            >
              Explore all projects
              <FiArrowUpRight size={16} />
            </Link>

          </Container>
        </section>
      )}

      {/* Contact CTA */}
      <section className="bg-[var(--surface)] py-16 text-center sm:py-20 lg:py-28">
        <Container>

          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] sm:text-xs">
            Have a project in mind?
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl font-display text-3xl leading-[1.15] text-[var(--foreground)] sm:text-4xl md:text-5xl lg:text-6xl">
            Let's create something meaningful.
          </h2>

          <Link
            to="/#contact"
            className="group mt-8 inline-flex items-center gap-3 border-b border-[var(--accent)] pb-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:text-[var(--accent)] sm:text-sm"
          >
            Get in touch

            <FiArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>

        </Container>
      </section>

    </main>
  );
}
