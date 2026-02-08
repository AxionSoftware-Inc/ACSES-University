import { Container } from "../layout/Container";
import { BookOpen, GraduationCap, Video, Users } from "lucide-react";

const STEPS = [
    {
        title: "Kursni tanlang",
        desc: "O'z yo'nalishingizga mos keladigan kursni katalogimizdan tanlab oling.",
        icon: BookOpen,
        color: "bg-blue-500/10 text-blue-500"
    },
    {
        title: "Ma'ruzalarni ko'ring",
        desc: "Har bir mavzu uchun tayyorlangan video ma'ruzalarni istalgan vaqtda ko'ring.",
        icon: Video,
        color: "bg-purple-500/10 text-purple-500"
    },
    {
        title: "Bilimingizni sinang",
        desc: "Mavzu oxiridagi topshiriqlar orqali o'zlashtirish darajangizni tekshiring.",
        icon: Users,
        color: "bg-orange-500/10 text-orange-500"
    },
    {
        title: "Sertifikat oling",
        desc: "Kursni muvaffaqiyatli yakunlab, xalqaro darajadagi sertifikatga ega bo'ling.",
        icon: GraduationCap,
        color: "bg-green-500/10 text-green-500"
    }
];

export function HowItWorks() {
    return (
        <section className="py-24 bg-muted/20 border-y border-border/10">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Qanday boshlash kerak?</h2>
                    <p className="mt-4 text-muted-foreground text-lg">
                        Ta&apos;lim jarayoni juda oddiy va qulay tarzda tashkil etilgan.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {STEPS.map((step, i) => (
                        <div key={i} className="relative group">
                            {i < STEPS.length - 1 && (
                                <div className="hidden lg:block absolute top-10 left-full w-full h-[2px] bg-border/40 z-0 -ml-10" />
                            )}
                            <div className="relative z-10 flex flex-col items-center text-center">
                                <div className={`h-20 w-20 rounded-[2rem] ${step.color} flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-500`}>
                                    <step.icon size={32} />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {step.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
