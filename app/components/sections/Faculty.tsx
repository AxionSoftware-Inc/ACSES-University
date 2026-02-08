import { Container } from "../layout/Container";

const FACULTY = [
    {
        name: "Prof. Ahmadjon Olimov",
        role: "Nazariy fizika kafedrasi mudiri",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
        description: "Kvant mexanikasi va nisbiylik nazariyasi bo'yicha 20 yillik tajriba."
    },
    {
        name: "Dr. Malika Rahmonova",
        role: "Oliy matematika professori",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
        description: "Differensial tenglamalar va matematik tahlil mutaxassisi."
    },
    {
        name: "Dr. Sergey Ivanov",
        role: "Amaliy matematika dotsenti",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
        description: "Ma'lumotlar fani va algoritmlash bo'yicha xalqaro ekspert."
    }
];

export function Faculty() {
    return (
        <section className="py-24" id="faculty">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Bizning Professorlar</h2>
                    <p className="mt-4 text-muted-foreground text-lg">
                        O&apos;z sohasining eng yetuk mutaxassislari va olimlaridan ta&apos;lim oling.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {FACULTY.map((member, i) => (
                        <div key={i} className="group relative overflow-hidden rounded-[2rem] border border-border/10 bg-card p-4 transition-all hover:shadow-2xl hover:-translate-y-2">
                            <div className="overflow-hidden rounded-2xl aspect-[4/5]">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div className="mt-6 p-2">
                                <h3 className="text-xl font-bold">{member.name}</h3>
                                <div className="text-sm font-medium text-primary mt-1">{member.role}</div>
                                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                                    {member.description}
                                </p>
                            </div>

                            <div className="absolute top-8 right-8 h-10 w-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
