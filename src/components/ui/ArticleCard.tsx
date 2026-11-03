
import { FiArrowUpRight } from "react-icons/fi";
import type { Article } from "../../data/articles";
import OptimizedImage from "./OptimizedImage";

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="flex h-full flex-col">

      {/* Image */}
      <div className="overflow-hidden">
        <OptimizedImage
          src={article.image}
          alt={article.title}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>

      {/* Category & Reading Time */}
      <div className="mt-5 flex items-center justify-between gap-3 sm:mt-6">
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)] sm:text-xs">
          {article.category}
        </span>

        <span className="shrink-0 text-xs text-[var(--foreground)]/50">
          {article.readTime}
        </span>
      </div>

      {/* Title */}
      <h3 className="mt-3 font-display text-xl leading-snug text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--accent)] sm:mt-4 sm:text-2xl lg:text-[26px]">
        {article.title}
      </h3>

      {/* Excerpt */}
      <p className="mt-3 line-clamp-3 text-sm leading-7 text-[var(--foreground)]/65 sm:mt-4">
        {article.excerpt}
      </p>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between border-t border-[var(--border)] pt-4 mt-6">
        <span className="text-xs text-[var(--foreground)]/50">
          {article.date}
        </span>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white"
        >
          <FiArrowUpRight size={17} />
        </span>
      </div>

    </article>
  );
}
