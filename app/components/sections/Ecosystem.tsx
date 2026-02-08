import { Container } from "../layout/Container";
import { CheckCircle2 } from "lucide-react";

const benefits = [
    {
        title: "Akademik Sifat",
        description: "Barcha ma'ruzalar ilmiy asoslangan va xalqaro universitet standartlariga mos keladi.",
    },
    {
        title: "Fundamental Bizlik",
        description: "Aniq fanlarning chuqur nazariy va amaliy jihatlariga e'tibor qaratamiz.",
    },
    {
        title: "Ochiq Resurslar",
        description: "Ilmiy materiallar va ma'ruza matnlari barcha talabalar uchun ochiq.",
    },
];

export function Ecosystem() {
    return (
        <section className="py-24 relative overflow-hidden" id="about">
            <Container>
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2">
                        <div className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-1 text-xs font-bold text-primary mb-4">
                            BIZNING AFZALLIKLARIMIZ
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight md:text-5xl leading-tight">
                            Fundamental fanlar <br />
                            <span className="text-primary italic">oshayotgan</span> imkoniyatlar.
                        </h2>
                        <p className="mt-6 text-lg text-muted-foreground/80 leading-relaxed max-w-xl">
                            ACSES University nafaqat darslar to&apos;plami, balki ilmiy jamiyat. Barcha ma&apos;ruzalar ilmiy asoslangan va xalqaro universitet standartlariga mos keladi.
                        </p>

                        <div className="mt-10 space-y-6">
                            {benefits.map((b, i) => (
                                <div key={i} className="flex gap-4 group">
                                    <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                                        <CheckCircle2 size={20} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold">{b.title}</h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {b.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:w-1/2 relative">
                        <div className="absolute -inset-10 bg-primary/10 blur-3xl rounded-full opacity-50 z-0" />
                        <div className="relative grid grid-cols-2 gap-4 z-10">
                            <div className="space-y-4 pt-8">
                                <img src="https://images.unsplash.com/photo-1524178232363-1fb28f74b671?auto=format&fit=crop&w=600&q=80" alt="Learning" className="rounded-3xl shadow-xl w-full h-[250px] object-cover" />
                                <div className="bg-primary p-8 rounded-3xl text-primary-foreground shadow-xl">
                                    <div className="text-4xl font-bold tracking-tight">100%</div>
                                    <div className="text-xs font-bold uppercase tracking-widest mt-2 opacity-80">Online Ta&apos;lim</div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="bg-card border border-border/10 p-8 rounded-3xl shadow-xl">
                                    <div className="text-4xl font-bold tracking-tight">50+</div>
                                    <div className="text-xs font-bold uppercase tracking-widest mt-2 text-primary">Fanlar</div>
                                </div>
                                <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80" alt="Research" className="rounded-3xl shadow-xl w-full h-[250px] object-cover" />
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
