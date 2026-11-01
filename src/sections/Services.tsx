import { FiHome, FiBriefcase, FiTool, FiArrowUpRight } from "react-icons/fi";

import { LuArmchair } from "react-icons/lu";

import Container from "../components/ui/Container";

const services = [
  {
    id: "01",
    title: "Residential",
    subtitle: "Interiors",
    icon: FiHome,
  },
  {
    id: "02",
    title: "Commercial",
    subtitle: "Interiors",
    icon: FiBriefcase,
  },
  {
    id: "03",
    title: "Space",
    subtitle: "Planning",
    icon: LuArmchair,
  },
  {
    id: "04",
    title: "Renovation &",
    subtitle: "Styling",
    icon: FiTool,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-forest py-12 text-parchment md:py-14"
    >
      {/* Decorative background detail */}
      <div className="pointer-events-none absolute -left-16 -top-24 h-80 w-80 rounded-full bg-white/[0.03] blur-3xl" />

      <Container>
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.25fr_3fr] lg:gap-12">
          {/* Section heading */}
          <div className="lg:pr-8">
            <div className="mb-5 flex items-center gap-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-parchment/80">
                Our Services
              </p>

              <span className="h-px w-14 bg-parchment/40" />
            </div>

            <h2 className="font-display text-4xl leading-[1.05] md:text-5xl">
              Tailored design
              <span className="block">for every space.</span>
            </h2>

            <a
              href="#contact"
              className="group mt-5 inline-flex items-center gap-2 text-sm text-parchment/80 transition-colors hover:text-terracotta"
            >
              Learn more
              <FiArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          {/* Services */}
          <div className="grid grid-cols-2 md:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <a
                  key={service.id}
                  href="#contact"
                  className={`group flex min-h-36 flex-col items-center justify-center gap-4 px-3 py-5 text-center transition-colors hover:text-terracotta md:min-h-24 md:py-3 ${
                    index % 2 !== 0 ? "border-l border-parchment/25" : ""
                  } ${
                    index >= 2
                      ? "border-t border-parchment/25 md:border-t-0"
                      : ""
                  } ${index > 0 ? "md:border-l md:border-parchment/25" : ""}`}
                >
                  <Icon
                    size={34}
                    strokeWidth={1.15}
                    className="transition-transform duration-300 group-hover:-translate-y-1"
                  />

                  <span className="text-sm leading-5 text-parchment/90 transition-colors group-hover:text-terracotta">
                    {service.title}
                    <span className="block">{service.subtitle}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

// import { ArrowUpRight } from "lucide-react";
// import Container from "../components/ui/Container";
// import { services } from "../data/services";

// export default function Services() {
//   return (
//     <section id="services" className="bg-[var(--muted)] py-28 md:py-36">
//       <Container>
//         {/* Heading */}
//         <div className="grid gap-8 border-b border-[var(--border)] pb-14 md:grid-cols-2 md:items-end">
//           <div>
//             <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
//               What We Do
//             </p>

//             <h2 className="font-display text-5xl leading-tight text-[var(--foreground)] md:text-7xl">
//               Thoughtful design.
//               <span className="block italic">Meaningful spaces.</span>
//             </h2>
//           </div>

//           <p className="max-w-md text-sm leading-8 text-[var(--foreground)]/70 md:justify-self-end">
//             From the first idea to the final detail, we create interiors that
//             bring together beauty, functionality and the way you live.
//           </p>
//         </div>

//         {/* Services */}
//         <div className="grid md:grid-cols-2">
//           {services.map((service, index) => (
//             <article
//               key={service.id}
//               className={`group border-b border-[var(--border)] py-10 md:py-14 ${
//                 index % 2 === 0 ? "md:pr-12" : "md:pl-12 md:border-l"
//               }`}
//             >
//               <div className="mb-8 flex items-center justify-between">
//                 <span className="text-xs tracking-widest text-[var(--accent)]">
//                   {service.number}
//                 </span>

//                 <ArrowUpRight
//                   size={20}
//                   className="text-[var(--foreground)]/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--accent)]"
//                 />
//               </div>

//               <h3 className="font-display text-3xl text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--accent)] md:text-4xl">
//                 {service.title}
//               </h3>

//               <p className="mt-5 max-w-md text-sm leading-7 text-[var(--foreground)]/70">
//                 {service.description}
//               </p>

//               <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
//                 {service.details.map((detail) => (
//                   <span
//                     key={detail}
//                     className="text-xs tracking-wide text-[var(--foreground)]/55"
//                   >
//                     {detail}
//                   </span>
//                 ))}
//               </div>
//             </article>
//           ))}
//         </div>

//         {/* CTA */}
//         <div className="mt-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
//           <p className="font-display text-2xl italic text-[var(--foreground)]">
//             Have a space in mind?
//           </p>

//           <a
//             href="#contact"
//             className="group inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm text-parchment transition-colors duration-300 hover:bg-terracotta"
//           >
//             Let's Discuss Your Project
//             <ArrowUpRight
//               size={17}
//               className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
//             />
//           </a>
//         </div>
//       </Container>
//     </section>
//   );
// }
