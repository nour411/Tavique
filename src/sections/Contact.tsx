import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Container from "../components/ui/Container";

export default function Contact() {
  return (
    <section id="contact" className="bg-[var(--background)] py-28 md:py-36">
      <Container>
        {/* Heading */}
        <div className="mb-16">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Get In Touch
          </p>

          <h2 className="max-w-3xl font-display text-5xl leading-tight text-[var(--foreground)] md:text-7xl">
            Let's create something
            <span className="block italic">meaningful together.</span>
          </h2>
        </div>

        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Contact form */}
          <form
            onSubmit={(event) => event.preventDefault()}
            className="space-y-8"
          >
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-3 block text-xs uppercase tracking-widest text-[var(--foreground)]/60"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="w-full border-b border-[var(--border)] bg-transparent py-4 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground)]/35 focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-3 block text-xs uppercase tracking-widest text-[var(--foreground)]/60"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="w-full border-b border-[var(--border)] bg-transparent py-4 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground)]/35 focus:border-[var(--accent)]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="service"
                className="mb-3 block text-xs uppercase tracking-widest text-[var(--foreground)]/60"
              >
                Service of Interest
              </label>

              <select
                id="service"
                required
                defaultValue=""
                className="w-full border-b border-[var(--border)] bg-transparent py-4 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
              >
                <option value="" disabled>
                  Select a service
                </option>
                <option value="residential">Residential Interiors</option>
                <option value="commercial">Commercial Interiors</option>
                <option value="space-planning">Space Planning</option>
                <option value="renovation">Renovation & Styling</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-3 block text-xs uppercase tracking-widest text-[var(--foreground)]/60"
              >
                Tell Us About Your Project
              </label>

              <textarea
                id="message"
                rows={4}
                placeholder="Share a few details about your ideas..."
                required
                className="w-full resize-none border-b border-[var(--border)] bg-transparent py-4 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground)]/35 focus:border-[var(--accent)]"
              />
            </div>

            <button
              type="submit"
              className="group inline-flex items-center gap-4 rounded-full bg-forest px-8 py-4 text-sm text-parchment transition-colors duration-300 hover:bg-terracotta"
            >
              Send Inquiry
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>
          </form>

          {/* Contact information */}
          <div className="flex flex-col justify-between bg-[var(--muted)] p-8 md:p-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Contact Details
              </p>

              <h3 className="mt-6 font-display text-3xl text-[var(--foreground)] md:text-4xl">
                We'd love to hear from you.
              </h3>

              <p className="mt-5 text-sm leading-7 text-[var(--foreground)]/65">
                Have an idea, a question or a space waiting to be transformed?
                Let's start a conversation.
              </p>

              <div className="mt-12 space-y-8">
                <div className="flex items-start gap-5">
                  <Mail size={19} className="mt-1 text-[var(--accent)]" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[var(--foreground)]/50">
                      Email
                    </p>
                    <a
                      href="mailto:hello@tavique.com"
                      className="mt-2 block text-sm text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
                    >
                      hello@tavique.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <Phone size={19} className="mt-1 text-[var(--accent)]" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[var(--foreground)]/50">
                      Phone
                    </p>
                    <a
                      href="tel:+00000000000"
                      className="mt-2 block text-sm text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
                    >
                      +00 000 000 000
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <MapPin size={19} className="mt-1 text-[var(--accent)]" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[var(--foreground)]/50">
                      Studio
                    </p>
                    <p className="mt-2 text-sm text-[var(--foreground)]">
                      Available worldwide
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-16 border-t border-[var(--border)] pt-6 font-display text-xl italic text-[var(--foreground)]/70">
              Every beautiful space begins with a conversation.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
