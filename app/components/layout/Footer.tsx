import Link from "next/link";
import { Container } from "./Container";

// removed unused arrays ecosystem and company

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border/10 bg-card py-12">
      <Container>
        {/* Top area */}
        <div className="grid gap-10 py-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
                <span className="text-xl font-bold tracking-tighter">A</span>
              </div>
              <div className="leading-tight">
                <div className="text-xl font-bold tracking-tighter text-foreground">
                  ACSES <span className="text-primary">University</span>
                </div>
                <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">
                  Aniq fanlar universiteti
                </div>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              Oliy o&apos;quv yurtlari talabalari uchun matematika, fizika va fundamental fanlardan onlayn akademik resurslar platformasi.
            </p>

            {/* Contact chips */}
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href="https://t.me/ACSES_SCHOLAR"
                target="_blank"
                rel="noreferrer"
                className="ac-chip"
              >
                Telegram
              </a>
              <a
                href="mailto:univ@acses.uz"
                className="ac-chip"
              >
                Email
              </a>
              <Link
                href="/contact"
                className="ac-chip"
              >
                Aloqa
              </Link>
            </div>

            {/* Optional: small note */}
            <div className="mt-6 text-xs text-muted-foreground/60">
              O&apos;zbekistonda ishlab chiqilgan • Barcha uchun ochiq
            </div>
          </div>

          {/* Links columns */}
          <div className="md:col-span-7 md:grid md:grid-cols-2 md:gap-10">
            <div>
              <div className="text-sm font-semibold text-foreground">
                Platforma
              </div>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="/classes" className="text-sm text-muted-foreground hover:text-foreground">
                    Kurslar
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground">
                    Biz haqimizda
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground">
                    Aloqa
                  </Link>
                </li>
              </ul>

              {/* Mini CTA */}
              <div className="mt-6">
                <Link
                  href="/classes"
                  className="ac-btn bg-primary text-primary-foreground hover:opacity-90 shadow-md"
                >
                  O&apos;qishni boshlash
                </Link>
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold text-foreground">
                Resurslar
              </div>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="/classes" className="text-sm text-muted-foreground hover:text-foreground">
                    Ma&apos;ruzalar
                  </Link>
                </li>
                <li>
                  <Link href="/classes" className="text-sm text-muted-foreground hover:text-foreground">
                    Nazariy Fizika
                  </Link>
                </li>
                <li>
                  <Link href="/classes" className="text-sm text-muted-foreground hover:text-foreground">
                    Oliy Matematika
                  </Link>
                </li>
              </ul>

              {/* Social row */}
              <div className="mt-6">
                <div className="text-xs text-muted-foreground/60">
                  Social
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noreferrer"
                    className="ac-badge hover:bg-muted-foreground/10"
                  >
                    YouTube
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="ac-badge hover:bg-muted-foreground/10"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="ac-badge hover:bg-muted-foreground/10"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="flex flex-col gap-3 border-t border-border/10 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <div>
            © {new Date().getFullYear()} ACSES. All rights reserved.
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/privacy"
              className="hover:text-foreground"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="hover:text-foreground"
            >
              Terms
            </Link>
            <span className="text-muted-foreground/40">
              v1.0
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
