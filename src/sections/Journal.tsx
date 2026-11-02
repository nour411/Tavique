import { ArrowUpRight } from "lucide-react";
import Container from "../components/ui/Container";
import ArticleCard from "../components/ui/ArticleCard";
import { articles } from "../data/articles";
import { Link } from "react-router-dom";

export default function Journal() {
  return (
    <section id="journal" className="bg-[var(--muted)] py-28 md:py-36">
      <Container>
        {/* Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Notes & Inspiration
            </p>

            <h2 className="font-display text-5xl leading-tight text-[var(--foreground)] md:text-7xl">
              The <span className="italic">Journal.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-8 text-[var(--foreground)]/65">
            Thoughts, inspirations and perspectives on creating spaces that feel
            meaningful and timeless.
          </p>
        </div>

        {/* Articles */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
          <Link
            key={article.id}
            to={`/journal/${article.slug}`}
            className="block"
          >
            <ArticleCard article={article} />
          </Link>
        ))}
        </div>

        {/* View all */}
        <div className="mt-16 flex justify-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 border-b border-[var(--foreground)] pb-3 text-sm text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Explore Our Journal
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
