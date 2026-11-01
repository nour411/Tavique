interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignment = {
    left: "text-left",
    center: "text-center mx-auto",
  };

  return (
    <div className={`max-w-2xl ${alignment[align]} ${className}`}>
      {eyebrow && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          {eyebrow}
        </p>
      )}

      <h2 className="font-display text-4xl leading-tight text-[var(--foreground)] md:text-5xl lg:text-6xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--foreground)]/70 md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
