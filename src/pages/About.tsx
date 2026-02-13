import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import aboutImg from "@/assets/kinkon-about.jpg";
import { NavLink } from "react-router-dom";

export default function AboutPage() {
  return (
    <div className="container py-10 md:py-14">
      <Reveal>
        <header className="max-w-3xl">
          <h1 className="kinkon-display text-4xl md:text-5xl">Sobre nós</h1>
          <p className="mt-4 text-muted-foreground">
            Uma narrativa curta, sem excessos — tradição, técnica e o tempo certo do fogo.
          </p>
        </header>
      </Reveal>

      <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-start">
        <div className="md:col-span-6">
          <Reveal delay={0.05}>
            <div className="overflow-hidden rounded-[1.5rem] border bg-card shadow-soft">
              <img
                src={aboutImg}
                alt="Preparação artesanal de dumplings no KinKon"
                loading="lazy"
                className="h-[420px] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-6">
          <Reveal delay={0.08}>
            <h2 className="kinkon-display text-2xl md:text-3xl">O começo</h2>
            <p className="mt-3 text-muted-foreground">
              O KinKon nasceu de uma obsessão por simplicidade: caldos claros, vapor preciso e um wok que respeita
              ingredientes sazonais. O objetivo sempre foi o mesmo: servir um sabor limpo, profundo e memorável.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <h2 className="kinkon-display mt-8 text-2xl md:text-3xl">Tradição sem ruído</h2>
            <p className="mt-3 text-muted-foreground">
              Nossa casa honra técnicas clássicas, mas evita clichês. Aqui, os detalhes aparecem no que você sente —
              textura, temperatura e equilíbrio — e não em decoração excessiva.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="hero">
                <NavLink to="/cardapio">Explorar o cardápio</NavLink>
              </Button>
              <Button asChild variant="outline">
                <NavLink to="/contato">Entrar em contato</NavLink>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal>
        <section className="mt-14 rounded-xl border bg-secondary/40 p-6 md:p-10">
          <h3 className="kinkon-display text-2xl">Três pilares</h3>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div>
              <p className="text-sm font-medium">Ingrediente</p>
              <p className="mt-2 text-sm text-muted-foreground">Sazonalidade e origem clara.</p>
            </div>
            <div>
              <p className="text-sm font-medium">Técnica</p>
              <p className="mt-2 text-sm text-muted-foreground">Vapor e wok no tempo certo.</p>
            </div>
            <div>
              <p className="text-sm font-medium">Atmosfera</p>
              <p className="mt-2 text-sm text-muted-foreground">Minimalismo e silêncio confortável.</p>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
