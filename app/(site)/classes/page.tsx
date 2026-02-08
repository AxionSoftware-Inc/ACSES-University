import { Container } from "@/app/components/layout/Container";
import scholarData from "@/app/content/university.json";
import Link from "next/link";
import { HowItWorks } from "@/app/components/sections/HowItWorks";
import { CourseFAQ } from "@/app/components/sections/CourseFAQ";
import { CTA } from "@/app/components/sections/CTA";

export const metadata = {
    title: "Kurslar | ACSES University",
    description: "Barcha mavjud akademik kurslar va fanlar ro'yxati.",
};

const CATEGORIES = ["Barchasi", "Matematika", "Fizika", "Muhandislik", "IT", "Iqtisodiyot"];

export default function ClassesPage() {
    return (
        <main className="min-h-screen pt-24">
            {/* Hero Section of Classes Page */}
            <section className="relative overflow-hidden pb-16">
                <div className="absolute top-0 left-1/2 -ml-[500px] h-[600px] w-[1000px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
                <Container>
                    <div className="max-w-4xl">
                        <div className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-1 text-xs font-bold text-primary mb-4">
                            AKADEMIK KATALOG
                        </div>
                        <h1 className="text-5xl font-bold tracking-tight md:text-7xl mb-6 leading-[1.1]">
                            O&apos;quv katalogimizni <br />
                            <span className="text-primary underline decoration-primary/20 underline-offset-8">o&apos;rganing.</span>
                        </h1>
                        <p className="text-xl text-muted-foreground/80 leading-relaxed max-w-2xl">
                            Har bir kurs jahon andozalari asosida tayyorlangan. Tanlangan yo&apos;nalish bo&apos;yicha
                            chuqurlashtirilgan bilim oling va ilmiy salohiyatingizni oshiring.
                        </p>
                    </div>

                    {/* Quick Filters / Search Placeholder */}
                    <div className="mt-12 flex flex-wrap gap-3 overflow-x-auto pb-4 custom-scrollbar">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                className={`px-6 py-2.5 rounded-full text-sm font-bold border transition-all ${cat === "Barchasi" ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20' : 'bg-card border-border/40 text-muted-foreground hover:border-primary/50 hover:text-primary'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Course Grid */}
                    <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {scholarData.classes.map((s, i) => (
                            <Link
                                href={`/classes/${s.id}`}
                                key={s.id}
                                className="group relative flex flex-col justify-between overflow-hidden rounded-[2.5rem] border border-border/10 bg-card p-10 transition-all hover:border-primary/50 hover:shadow-[0_40px_80px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_40px_80px_rgba(0,0,0,0.3)] hover:-translate-y-3 cursor-pointer"
                            >
                                <div className="absolute top-0 right-0 -mt-8 -mr-8 h-40 w-40 rounded-full bg-primary/5 transition-transform duration-700 group-hover:scale-150" />

                                <div className="relative">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-sm group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 transform group-hover:rotate-[10deg]">
                                        <span className="text-3xl font-bold">{i + 1}</span>
                                    </div>

                                    <h3 className="mt-10 text-3xl font-bold leading-tight group-hover:text-primary transition-colors">
                                        {s.title}
                                    </h3>

                                    <div className="mt-8 flex flex-wrap gap-2">
                                        {s.subjects.map((sub, idx) => (
                                            <span key={idx} className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/50 border border-border/20 px-3 py-1.5 rounded-xl bg-muted/30">
                                                {sub.title}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-16 flex items-center justify-between border-t border-border/10 pt-8">
                                    <div>
                                        <div className="text-sm font-bold text-foreground">
                                            {s.subjects.length} ta fan
                                        </div>
                                        <div className="text-xs text-muted-foreground mt-0.5">Akademik yo&apos;nalish</div>
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted border border-border/50 group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition-all duration-300">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </Container>
            </section>

            <HowItWorks />

            <CourseFAQ />

            <section className="pb-24">
                <CTA />
            </section>
        </main>
    );
}
