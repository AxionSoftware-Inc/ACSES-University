import { Container } from "../layout/Container";
import Link from "next/link";

const NEWS = [
    {
        date: "8 Fev, 2026",
        title: "Yangi matematika markazi ochildi",
        category: "AKADEMIK",
        image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&q=80"
    },
    {
        date: "5 Fev, 2026",
        title: "Xalqaro olimpiada natijalari",
        category: "TADBIRLAR",
        image: "https://images.unsplash.com/photo-1523240715639-9941198a006c?auto=format&fit=crop&w=800&q=80"
    },
    {
        date: "1 Fev, 2026",
        title: "Tadqiqotlar uchun grantlar",
        category: "ILMIY",
        image: "https://images.unsplash.com/photo-1517245385169-459178622101?auto=format&fit=crop&w=800&q=80"
    }
];

export function News() {
    return (
        <section className="py-24 bg-muted/20" id="news">
            <Container>
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">So&apos;nggi Yangiliklar</h2>
                        <p className="mt-4 text-muted-foreground text-lg">
                            Universitet hayotidagi eng muhim voqealar va yangiliklardan xabardor bo&apos;ling.
                        </p>
                    </div>
                    <Link href="/news" className="text-primary font-bold hover:underline flex items-center gap-2">
                        Barcha yangiliklar <span className="text-xl">→</span>
                    </Link>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {NEWS.map((item, i) => (
                        <div key={i} className="group cursor-pointer">
                            <div className="overflow-hidden rounded-3xl aspect-[16/10] mb-6">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="flex items-center gap-3 mb-3">
                                <span className="text-[10px] font-bold tracking-widest bg-primary/10 text-primary px-2 py-0.5 rounded shadow-sm">
                                    {item.category}
                                </span>
                                <span className="text-xs text-muted-foreground font-medium">{item.date}</span>
                            </div>
                            <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
                                {item.title}
                            </h3>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
