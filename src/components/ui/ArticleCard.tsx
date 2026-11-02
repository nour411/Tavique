import { ArrowUpRight } from "lucide-react";
import type { Article } from "../../data/articles";
import OptimizedImage from "./OptimizedImage";

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="group">
      <div className="overflow-hidden">
        <OptimizedImage
          src={article.image}
          alt={article.title}
          className="aspect-[4/3] w-full object-cover"
        />
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <span className="text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
          {article.category}
        </span>

        <span className="text-xs text-[var(--foreground)]/50">
          {article.readTime}
        </span>
      </div>

      <h3 className="mt-4 font-display text-2xl leading-snug text-[var(--foreground)] md:text-3xl">
        {article.title}
      </h3>

      <p className="mt-4 text-sm leading-7 text-[var(--foreground)]/65">
        {article.excerpt}
      </p>

      <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4">
        <span className="text-xs text-[var(--foreground)]/50">
          {article.date}
        </span>

        <a
          href="#contact"
          aria-label={`Read ${article.title}`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
        >
          <ArrowUpRight size={17} />
        </a>
      </div>
    </article>
  );
}
