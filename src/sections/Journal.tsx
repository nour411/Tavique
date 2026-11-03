
import { FiArrowUpRight } from "react-icons/fi";
import Container from "../components/ui/Container";
import ArticleCard from "../components/ui/ArticleCard";
import { articles } from "../data/articles";
import { Link } from "react-router-dom";

export default function Journal() {
  return (
    <section
      id="journal"
      className="bg-[var(--muted)] py-16 sm:py-20 md:py-24 lg:py-28"
    >
      <Container>
        {/* Heading */}
        <div className="mb-10 flex flex-col gap-6 sm:mb-12 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">

          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] sm:mb-5 sm:text-xs">
              Notes & Inspiration
            </p>

            <h2 className="font-display text-4xl leading-[1.1] text-[var(--foreground)] sm:text-5xl md:text-6xl lg:text-7xl">
              The <span className="italic">Journal.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[var(--foreground)]/65 sm:text-base sm:leading-8 lg:pb-1">
            Thoughts, inspirations and perspectives on creating
            spaces that feel meaningful and timeless.
          </p>
        </div>

        {/* Articles */}
        <div className="grid grid-cols-1 gap-9 sm:gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-8 xl:gap-10">
            {articles.map((article) => (
            <Link
              key={article.id}
              to={`/journal/${article.slug}`}
              className="group block h-full min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <ArticleCard article={article} />
            </Link>
          ))}
        </div>

        {/* View all */}
        <div className="mt-10 flex justify-center sm:mt-14 lg:mt-16">
          <Link
            to="/journal"
            className="group inline-flex items-center gap-3 border-b border-[var(--foreground)] pb-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:text-sm"
          >
            Explore Our Journal

            <FiArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
