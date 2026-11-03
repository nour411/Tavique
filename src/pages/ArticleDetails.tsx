
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import Container from "../components/ui/Container";
import OptimizedImage from "../components/ui/OptimizedImage";
import ArticleCard from "../components/ui/ArticleCard";
import { articles } from "../data/articles";

export default function ArticleDetails() {
  const { slug } = useParams();

  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[var(--background)] px-6">
        <div className="max-w-lg text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Article unavailable
          </p>

          <h1 className="mt-4 font-display text-3xl leading-tight text-[var(--foreground)] sm:text-4xl">
            We couldn't find this article.
          </h1>

          <Link
            to="/#journal"
            className="mt-8 inline-flex items-center gap-2 text-sm text-[var(--foreground)] underline underline-offset-4 transition-colors hover:text-[var(--accent)]"
          >
            <FiArrowLeft />
            Back to journal
          </Link>
        </div>
      </main>
    );
  }

  const relatedArticles = articles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 2);

  return (
    <main className="bg-[var(--background)] pb-16 pt-24 sm:pb-20 sm:pt-28 lg:pb-24 lg:pt-32">
      <Container>

        {/* Back Navigation */}
        <Link
          to="/#journal"
          className="inline-flex items-center gap-2 text-xs text-[var(--muted-foreground)] transition-colors hover:text-[var(--accent)] sm:text-sm"
        >
          <FiArrowLeft size={16} />
          Back to journal
        </Link>

        {/* Article */}
        <article className="mx-auto mt-10 max-w-5xl sm:mt-14">

          {/* Article Header */}
          <header className="mx-auto max-w-3xl text-center">

            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] sm:text-xs">
              {article.category}
            </p>

            <h1 className="mt-5 font-display text-3xl leading-[1.15] text-[var(--foreground)] sm:mt-6 sm:text-4xl md:text-5xl lg:text-6xl">
              {article.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-[var(--muted-foreground)] sm:mt-6 sm:text-sm">
              <span>{article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[var(--muted-foreground)] sm:mt-8 sm:text-base sm:leading-8">
              {article.excerpt}
            </p>

          </header>

          {/* Featured Image */}
          <div className="mt-10 overflow-hidden sm:mt-14 lg:mt-16">
            <OptimizedImage
              src={article.image}
              alt={article.title}
              loading="eager"
              className="aspect-[4/3] w-full object-cover sm:aspect-[16/9]"
            />
          </div>

          {/* Article Content */}
          <div className="mx-auto mt-10 max-w-2xl sm:mt-14 lg:mt-16">

            {article.content.map((section, index) => (
              <section
                key={`${section.heading}-${index}`}
                className="mb-10 sm:mb-12"
              >
                <h2 className="font-display text-2xl leading-snug text-[var(--foreground)] sm:text-3xl">
                  {section.heading}
                </h2>

                <div className="mt-4 space-y-5 sm:mt-5">
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      className="text-sm leading-7 text-[var(--muted-foreground)] sm:text-base sm:leading-8"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}

          </div>
        </article>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="mt-16 border-t border-[var(--border)] pt-12 sm:mt-20 sm:pt-16 lg:mt-24">

            <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)] sm:text-xs">
                  Keep exploring
                </p>

                <h2 className="mt-3 font-display text-3xl leading-tight text-[var(--foreground)] sm:text-4xl">
                  More from the journal
                </h2>
              </div>

              <Link
                to="/#journal"
                className="hidden items-center gap-2 text-sm text-[var(--foreground)] transition-colors hover:text-[var(--accent)] sm:inline-flex"
              >
                View all
                <FiArrowUpRight size={16} />
              </Link>

            </div>

            <div className="grid gap-9 sm:gap-10 md:grid-cols-2 lg:gap-12">
              {relatedArticles.map((item) => (
                <Link
                  key={item.id}
                  to={`/journal/${item.slug}`}
                  className="group block h-full min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  <ArticleCard article={item} />
                </Link>
              ))}
            </div>

            <Link
              to="/#journal"
              className="mt-8 inline-flex items-center gap-2 text-xs text-[var(--foreground)] transition-colors hover:text-[var(--accent)] sm:hidden"
            >
              Explore all articles
              <FiArrowUpRight size={16} />
            </Link>

          </section>
        )}

      </Container>
    </main>
  );
}
