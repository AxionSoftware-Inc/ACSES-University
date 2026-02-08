"use client";

import { Container } from "../layout/Container";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
    {
        question: "Kurslar qaysi tilda olib boriladi?",
        answer: "Hozirgi kunda barcha akademik ma'ruzalar o'zbek tilida olib boriladi. Kelajakda ingliz va rus tillaridagi kurslarni ham qo'shish rejalashtirilgan."
    },
    {
        question: "Kurslar uchun to'lov bormi?",
        answer: "ACSES University platformasidagi ko'plab fundamental kurslar bepul va ochiq hisoblanadi. Maxsus ixtisoslashtirilgan kurslar uchun ramziy to'lovlar bo'lishi mumkin."
    },
    {
        question: "Sertifikat beriladimi?",
        answer: "Ha, har bir kursni muvaffaqiyatli topshirgan talabalarga ACSES University tomonidan tasdiqlangan raqamli sertifikat taqdim etiladi."
    },
    {
        question: "Ma'ruzalarni qayta ko'rish mumkinmi?",
        answer: "Albatta, siz kursga yozilgandan so'ng barcha materiallardan cheksiz muddat foydalanish huquqiga ega bo'lasiz."
    }
];

export function CourseFAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24">
            <Container>
                <div className="grid gap-16 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <div className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-1 text-xs font-bold text-primary mb-4">
                            KO&apos;P SO&apos;RALADIGAN SAVOLLAR
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Sizda savollar bormi?</h2>
                        <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
                            Agar sizda platforma yoki kurslar haqida boshqa savollar bo&apos;lsa, biz bilan bog&apos;lanishingiz mumkin.
                        </p>
                        <div className="mt-8">
                            <button className="ac-btn bg-primary text-primary-foreground">Yana savollar &rarr;</button>
                        </div>
                    </div>

                    <div className="lg:col-span-7 space-y-4">
                        {FAQS.map((faq, i) => (
                            <div
                                key={i}
                                className={`overflow-hidden rounded-[1.5rem] border transition-all duration-300 ${openIndex === i ? 'border-primary bg-primary/5 shadow-md shadow-primary/5' : 'border-border/40 bg-card hover:bg-muted/50'}`}
                            >
                                <button
                                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                    className="flex w-full items-center justify-between p-6 text-left"
                                >
                                    <span className={`text-lg font-bold ${openIndex === i ? 'text-primary' : 'text-foreground'}`}>{faq.question}</span>
                                    {openIndex === i ? <Minus className="text-primary" size={20} /> : <Plus className="text-muted-foreground" size={20} />}
                                </button>
                                <div
                                    className={`px-6 pb-6 text-muted-foreground transition-all duration-300 ${openIndex === i ? 'block opacity-100' : 'hidden opacity-0'}`}
                                >
                                    <p className="leading-relaxed">{faq.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
