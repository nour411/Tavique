
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";

import Container from "../components/ui/Container";
import { projects } from "../data/projects";

export default function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="min-h-[70vh] py-32">
        <Container>
          <h1 className="font-display text-4xl text-[var(--foreground)]">
            Project not found.
          </h1>
          <Link
            to="/#projects"
            className="mt-6 inline-flex items-center gap-2 text-sm text-[var(--accent)]"
          >
            <FiArrowLeft />
            Back to projects
          </Link>
        </Container>
      </section>
    );
  }

  const otherProjects = projects.filter(
    (item) => item.id !== project.id,
  ).slice(0, 2);

  return (
    <>
      {/* Project introduction */}
      <section className="pb-16 pt-32 md:pb-20 md:pt-40">
        <Container>
          <Link
            to="/#projects"
            className="mb-10 inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] transition-colors hover:text-[var(--accent)]"
          >
            <FiArrowLeft size={16} />
            Back to projects
          </Link>

          <div className="mb-8 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            <span>{project.category}</span>
            <span>•</span>
            <span>{project.year}</span>
          </div>

          <h1 className="max-w-5xl font-display text-5xl leading-[1.05] text-(--foreground) sm:text-6xl lg:text-8xl">
            {project.title}
            <span className="text-(--accent)">.</span>
          </h1>

          <div className="mt-8 flex flex-wrap gap-x-12 gap-y-4 border-t border-(--border) pt-6 text-sm">
            <div>
              <p className="mb-1 text-xs uppercase tracking-widest text-(--muted-foreground)">
                Location
              </p>
              <p className="text-(--foreground)">{project.location}</p>
            </div>

            <div>
              <p className="mb-1 text-xs uppercase tracking-widest text-(--muted-foreground)">
                Category
              </p>
              <p className="text-(--foreground)">{project.category}</p>
            </div>

            <div>
              <p className="mb-1 text-xs uppercase tracking-widest text-(--muted-foreground)">
                Year
              </p>
              <p className="text-(--foreground)">{project.year}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Main project image */}
      <section className="px-4 md:px-8">
        <div className="mx-auto max-w-[1600px]">
          <img
            src={project.image}
            alt={project.title}
            className="aspect-[4/3] w-full rounded-sm object-cover md:aspect-[16/8]"
          />
        </div>
      </section>

      {/* Project description */}
      <section className="py-20 md:py-32">
        <Container>
          <div className="grid gap-12 md:grid-cols-2 md:gap-20">
            <div>
              <span className="mb-5 block text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
                About the project
              </span>

              <h2 className="font-display text-4xl leading-tight text-[var(--foreground)] md:text-5xl">
                Thoughtful design.
                <br />
                Meaningful spaces.
              </h2>
            </div>

            <p className="text-base leading-8 text-[var(--muted-foreground)] md:text-lg">
              {project.description}
            </p>
          </div>

          <div className="mt-20 grid gap-12 border-t border-[var(--border)] pt-10 md:grid-cols-2 md:gap-20">
            <div>
              <h3 className="mb-4 font-display text-2xl text-[var(--foreground)]">
                The Challenge
              </h3>
              <p className="text-sm leading-7 text-[var(--muted-foreground)]">
                {project.challenge}
              </p>
            </div>

            <div>
              <h3 className="mb-4 font-display text-2xl text-[var(--foreground)]">
                Our Approach
              </h3>
              <p className="text-sm leading-7 text-[var(--muted-foreground)]">
                {project.approach}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Project gallery */}
      <section className="pb-24 md:pb-32">
        <Container>
          <div className="mb-10">
            <span className="text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
              Visual story
            </span>
            <h2 className="mt-3 font-display text-4xl text-[var(--foreground)] md:text-5xl">
              A closer look<span className="text-[var(--accent)]">.</span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {project.gallery.map((image, index) => (
              <img
                key={`${project.slug}-${index}`}
                src={image}
                alt={`${project.title} – view ${index + 1}`}
                loading="lazy"
                className={`w-full rounded-sm object-cover ${
                  index === 0
                    ? "aspect-[4/3] md:col-span-2 md:aspect-[16/7]"
                    : "aspect-[4/3]"
                }`}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Other projects */}
      <section className="border-t border-[var(--border)] py-20 md:py-28">
        <Container>
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
                Keep exploring
              </span>
              <h2 className="mt-3 font-display text-4xl text-[var(--foreground)] md:text-5xl">
                More projects.
              </h2>
            </div>

            <Link
              to="/#projects"
              className="hidden items-center gap-2 text-sm text-[var(--foreground)] hover:text-[var(--accent)] sm:inline-flex"
            >
              View all <FiArrowUpRight />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {otherProjects.map((item) => (
              <Link
                key={item.id}
                to={`/projects/${item.slug}`}
                className="group"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-2xl text-[var(--foreground)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                      {item.category} · {item.location}
                    </p>
                  </div>

                  <FiArrowUpRight
                    className="text-[var(--foreground)] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    size={20}
                  />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact CTA */}
      <section className="bg-[var(--surface)] py-20 text-center md:py-28">
        <Container>
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
            Have a project in mind?
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl leading-tight text-[var(--foreground)] md:text-6xl">
            Let's create something meaningful.
          </h2>

          <Link
            to="/#contact"
            className="mt-8 inline-flex items-center gap-3 border-b border-[var(--accent)] pb-2 text-sm text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
          >
            Get in touch
            <FiArrowUpRight />
          </Link>
        </Container>
      </section>
    </>
  );
}
