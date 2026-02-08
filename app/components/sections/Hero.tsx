import { Container } from "../layout/Container";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-16">
      {/* background with glass effect and gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background z-10" />
        <img
          src="https://images.unsplash.com/photo-1541339907198-e08756ebafe1?auto=format&fit=crop&w=2000&q=80"
          alt="University Campus"
          className="h-full w-full object-cover opacity-30 dark:opacity-20 transform scale-105"
        />
      </div>

      <Container>
        <div className="relative z-10 grid gap-12 py-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-bold text-primary backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              QABUL 2026/2027 DAVOM ETMOQDA
            </div>

            <h1 className="mt-8 text-5xl font-bold tracking-tight text-foreground md:text-7xl leading-[1.1]">
              Ilm-fan cho&apos;qqilarini <br />
              <span className="text-primary">birgalikda</span> zabt etamiz.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground/90">
              ACSES University — bu zamonaviy ta&apos;lim, innovatsion tadqiqotlar va
              kelajak liderlari uchun akademik muhit. Fundamental fanlarni eng yuqori
              darajada o&apos;rganing.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#classes"
                className="ac-btn bg-primary text-primary-foreground px-8 py-4 text-base font-bold shadow-xl shadow-primary/20 hover:shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all"
              >
                Kurslarni boshlash
              </Link>

              <Link
                href="#about"
                className="ac-btn border border-border/40 bg-background/50 backdrop-blur-md px-8 py-4 text-base font-bold hover:bg-muted/80 transition-all border-b-4 border-b-border/10"
              >
                Batafsil ma&apos;lumot
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-8">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-10 w-10 rounded-full border-2 border-background bg-muted overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Student" />
                  </div>
                ))}
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-background bg-primary text-[10px] font-bold text-primary-foreground">
                  +2k
                </div>
              </div>
              <div className="text-sm">
                <div className="font-bold">2,000+ Talabalar</div>
                <div className="text-muted-foreground">Bizga qo&apos;shilishdi</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full z-0 animate-pulse" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-border/10 bg-card/40 p-3 shadow-2xl backdrop-blur-md z-10">
              <div className="overflow-hidden rounded-[2rem]">
                <img
                  src="https://dwg31ai31okv0.cloudfront.net/images/Article_Images/ImageForArticle_596_17447299231508183.jpg"
                  alt="ACSES University Student"
                  className="h-[400px] w-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute bottom-10 left-10 right-10 rounded-2xl bg-background/80 p-6 backdrop-blur-xl border border-white/10 shadow-2xl">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
                  </div>
                  <div>
                    <div className="text-sm font-bold">Xalqaro Tan olingan</div>
                    <div className="text-xs text-muted-foreground text-nowrap">Diplom va Sertifikatlar</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
