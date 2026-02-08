import { Container } from "../layout/Container";
import Link from "next/link";
import scholarData from "@/app/content/university.json";

export function Services() {
  return (
    <section id="classes" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-20 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />

      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-1 text-xs font-bold text-primary mb-4">
              AKADEMIK DASTUR
            </div>
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Barcha yo&apos;nalishlar</h2>
            <p className="mt-4 text-lg text-muted-foreground/80 leading-relaxed">
              Oliy ta&apos;lim muassasalari talabalari uchun chuqurlashtirilgan,
              akademik standartlarga to&apos;liq javob beradigan fan dasturlari.
            </p>
          </div>
          <div className="flex gap-4">
            {/* Filter placeholder or extra info */}
            <div className="text-right hidden md:block">
              <div className="text-sm font-bold">12+ Yo&apos;nalish</div>
              <div className="text-xs text-muted-foreground">Doimiy yangilanadi</div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {scholarData.classes.map((s, i) => (
            <Link
              href={`/classes/${s.id}`}
              key={s.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-border/10 bg-card p-8 transition-all hover:border-primary/50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:-translate-y-2 cursor-pointer"
            >
              <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-primary/5 transition-transform group-hover:scale-150" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-sm group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-500">
                  <span className="text-2xl font-bold">{i + 1}</span>
                </div>

                <h3 className="mt-8 text-2xl font-bold leading-tight group-hover:text-primary transition-colors">
                  {s.title}
                </h3>

                <div className="mt-6 flex flex-wrap gap-2">
                  {s.subjects.slice(0, 3).map((sub, idx) => (
                    <span key={idx} className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60 border border-border/40 px-2 py-0.5 rounded">
                      {sub.title.split(' ')[0]}
                    </span>
                  ))}
                  {s.subjects.length > 3 && (
                    <span className="text-[10px] font-bold text-primary">+{s.subjects.length - 3} yana</span>
                  )}
                </div>
              </div>

              <div className="mt-12 flex items-center justify-between">
                <div className="text-xs font-bold text-muted-foreground group-hover:text-foreground transition-colors">
                  {s.subjects.length} ta fan
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border/40 group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition-all">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
