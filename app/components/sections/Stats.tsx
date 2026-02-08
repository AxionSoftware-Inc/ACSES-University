import { Container } from "../layout/Container";

const STATS = [
    { label: "Talabalar", value: "2,000+", suffix: "faol" },
    { label: "O'qituvchilar", value: "50+", suffix: "akademik" },
    { label: "Kurslar", value: "120+", suffix: "chuqurlashtirilgan" },
    { label: "Bitiruvchilar", value: "500+", suffix: "muvaffaqiyatli" },
];

export function Stats() {
    return (
        <section className="py-20 border-y border-border/10 bg-muted/30">
            <Container>
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                    {STATS.map((stat, i) => (
                        <div key={i} className="text-center group">
                            <div className="text-4xl font-bold tracking-tighter text-foreground md:text-5xl group-hover:text-primary transition-colors">
                                {stat.value}
                            </div>
                            <div className="mt-2 text-sm font-bold uppercase tracking-widest text-primary/80">
                                {stat.label}
                            </div>
                            <div className="mt-1 text-xs text-muted-foreground">
                                {stat.suffix}
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
