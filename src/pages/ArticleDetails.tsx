import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import Container from "../components/ui/Container";
import OptimizedImage from "../components/ui/OptimizedImage";
import { articles } from "../data/articles";

export default function ArticleDetails() {
  const { slug } = useParams();

  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-6">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
            Article unavailable
          </p>
          <h1 className="mt-4 font-display text-4xl text-[var(--foreground)]">
            We couldn't find this article.
          </h1>
          <Link
            to="/#journal"
            className="mt-8 inline-flex items-center gap-2 text-sm text-[var(--foreground)] underline underline-offset-4"
          >
            <FiArrowLeft />
            Back to journal
          </Link>
        </div>
      </main>
    );
  }

  const relatedArticles = articles.filter(
    (item) => item.slug !== article.slug,
  ).slice(0, 2);

  return (
    <main className="bg-[var(--background)] pb-24 pt-32">
      <Container>
        <Link
          to="/#journal"
          className="inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
        >
          <FiArrowLeft />
          Back to journal
        </Link>

        <article className="mx-auto mt-12 max-w-4xl">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
              {article.category}
            </p>

            <h1 className="mt-6 font-display text-4xl leading-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
              {article.title}
            </h1>

            <p className="mt-6 text-sm text-[var(--muted-foreground)]">
              {article.date} <span className="mx-2">·</span>
              {article.readTime}
            </p>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--muted-foreground)]">
              {article.excerpt}
            </p>
          </div>

          <div className="mt-12 overflow-hidden">
            <OptimizedImage
              src={article.image}
              alt={article.title}
              loading="eager"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="mx-auto mt-14 max-w-2xl">
            {article.content.map((section, index) => (
              <section key={`${section.heading}-${index}`} className="mb-12">
                <h2 className="font-display text-3xl text-[var(--foreground)]">
                  {section.heading}
                </h2>

                <div className="mt-5 space-y-5">
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      className="text-base leading-8 text-[var(--muted-foreground)]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>

        {relatedArticles.length > 0 && (
          <section className="mt-24 border-t border-[var(--border)] pt-16">
            <div className="mb-10 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                  Keep exploring
                </p>
                <h2 className="mt-3 font-display text-4xl text-[var(--foreground)]">
                  More from the journal
                </h2>
              </div>

              <Link
                to="/#journal"
                className="hidden items-center gap-2 text-sm text-[var(--foreground)] sm:inline-flex"
              >
                View all <FiArrowUpRight />
              </Link>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {relatedArticles.map((item) => (
                <Link
                  key={item.id}
                  to={`/journal/${item.slug}`}
                  className="group"
                >
                  <div className="overflow-hidden">
                    <OptimizedImage
                      src={item.image}
                      alt={item.title}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <p className="mt-5 text-xs uppercase tracking-wider text-[var(--muted-foreground)]">
                    {item.category} · {item.date}
                  </p>

                  <h3 className="mt-2 font-display text-2xl text-[var(--foreground)]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-[var(--muted-foreground)]">
                    {item.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </Container>
    </main>
  );
}