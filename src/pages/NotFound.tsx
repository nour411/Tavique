import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import Container from "../components/ui/Container";

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] items-center bg-[var(--background)] py-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--muted-foreground)]">
            Error 404
          </p>

          <h1 className="mt-6 font-display text-6xl text-[var(--foreground)] sm:text-8xl">
            Lost in space.
          </h1>

          <p className="mx-auto mt-6 max-w-md text-base leading-8 text-[var(--muted-foreground)]">
            It seems the page you're looking for doesn't exist or has been
            moved. Let's find our way back.
          </p>

          <Link
            to="/"
            className="mt-10 inline-flex items-center gap-3 bg-[var(--primary)] px-7 py-4 text-sm text-[var(--background)] transition-opacity hover:opacity-80"
          >
            <FiArrowLeft />
            Back to homepage
          </Link>
        </div>
      </Container>
    </main>
  );
}