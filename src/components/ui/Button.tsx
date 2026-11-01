// import type { ReactNode } from "react";
// import { ArrowUpRight } from "lucide-react";

// interface ButtonProps {
//   children: ReactNode;
//   href?: string;
//   variant?: "primary" | "secondary" | "outline";
//   showArrow?: boolean;
//   className?: string;
// }

// export default function Button({
//   children,
//   href,
//   variant = "primary",
//   showArrow = false,
//   className = "",
// }: ButtonProps) {
//   const baseStyles =
//     "inline-flex items-center justify-center gap-3 px-6 py-3 text-sm font-medium transition-all duration-300";

//   const variants = {
//     primary: "bg-forest text-parchment hover:bg-terracotta hover:text-white",

//     secondary: "bg-terracotta text-white hover:bg-forest",

//     outline:
//       "border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--primary)] hover:text-[var(--background)]",
//   };

//   const styles = `${baseStyles} ${variants[variant]} ${className}`;

//   const content = (
//     <>
//       {children}
//       {showArrow && <ArrowUpRight size={17} />}
//     </>
//   );

//   if (href) {
//     return (
//       <a href={href} className={styles}>
//         {content}
//       </a>
//     );
//   }

//   return (
//     <button type="button" className={styles}>
//       {content}
//     </button>
//   );
// }
