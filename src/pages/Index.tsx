import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/motion/Reveal";
import heroWide from "@/assets/kinkon-hero-wide.jpg";
import heroDetail from "@/assets/kinkon-hero.jpg";
import portrait1 from "@/assets/home-portrait-1.jpg";
import portrait2 from "@/assets/home-portrait-2.jpg";
import portrait3 from "@/assets/home-portrait-3.jpg";
import dishDimSum from "@/assets/menu-dimsum.jpg";
import dishMapo from "@/assets/menu-mapo.jpg";
import dishOolong from "@/assets/menu-oolong.jpg";
import { ArrowRight, Sparkles } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-gsap='card']");
      if (cards.length) {
        gsap.set(cards, { y: 18, opacity: 0, scale: 0.99 });
        gsap.to(cards, {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: "[data-gsap='cards-wrap']",
            start: "top 75%",
          },
        });

        // micro-parallax nas imagens (bem sutil)
        cards.forEach((el) => {
          const img = el.querySelector("img");
          if (!img) return;
          gsap.fromTo(
            img,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.4,
              },
            },
          );
        });
      }
    });

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <div>
      {/* HERO 100vh + composição igual à referência */}
      <section className="relative">
        <div className="relative h-screen overflow-hidden">
          <img
            src={heroWide}
            alt="Salão minimalista do KinKon, com iluminação quente e sofisticada"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-foreground/45" />

          {/* Headline central (como na referência) */}
          <div className="container relative flex h-full flex-col">
            <div className="flex-1" />

            <div className="pb-10 md:pb-14">
              <div className="grid gap-10 md:grid-cols-12 md:items-end">
                <div className="md:col-span-8">
                  <Reveal>
                    <h1 className="kinkon-display text-5xl leading-[1.0] tracking-tight text-primary-foreground md:text-7xl">
                      Descubra
                      <br />
                      a calma do sabor.
                    </h1>
                  </Reveal>
                </div>

                <div className="md:col-span-4 md:justify-self-end">
                  <Reveal delay={0.08}>
                    <div className="max-w-sm">
                      <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-background/10 px-3 py-1 text-xs text-primary-foreground/80 backdrop-blur">
                        <Sparkles className="h-3.5 w-3.5 text-primary" />
                        KinKon • Cozinha chinesa contemporânea
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-primary-foreground/75">
                        Técnica, vapor e wok no tempo certo — em um salão minimalista onde o silêncio realça cada detalhe.
                      </p>
                      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                        <Button asChild variant="hero" size="lg">
                          <NavLink to="/cardapio">
                            Ver cardápio <ArrowRight className="ml-1" />
                          </NavLink>
                        </Button>
                        <Button asChild variant="outline" size="lg">
                          <NavLink to="/contato">Contato</NavLink>
                        </Button>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção editorial: texto + colagem (como na referência) */}
      <section className="bg-background">
        <div className="container py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <Reveal>
                <h2 className="kinkon-display text-3xl md:text-4xl">Bem-vindo ao KinKon</h2>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="mt-4 text-muted-foreground">
                  Um cardápio enxuto e preciso — com ingredientes sazonais, caldos limpos e finalizações discretas. O luxo
                  aqui é o tempo: de cocção, de serviço e de pausa.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-7 flex items-center gap-3">
                  <Button asChild variant="accent">
                    <NavLink to="/sobre">Nossa história</NavLink>
                  </Button>
                  <Button asChild variant="link">
                    <NavLink to="/cardapio">Explorar categorias</NavLink>
                  </Button>
                </div>
              </Reveal>
            </div>

            <div className="md:col-span-7">
              <div className="grid gap-6 md:grid-cols-12">
                <Reveal className="md:col-span-7">
                  <div className="overflow-hidden rounded-[1.5rem] border bg-card shadow-elevated">
                    <img
                      src={heroDetail}
                      alt="Mesa posta com porcelana e vapor, assinatura do KinKon"
                      className="h-[360px] w-full object-cover md:h-[460px]"
                      loading="lazy"
                    />
                  </div>
                </Reveal>

                <Reveal delay={0.06} className="md:col-span-5">
                  <div className="space-y-6">
                    <div className="overflow-hidden rounded-[1.5rem] border bg-card shadow-soft">
                      <img
                        src={portrait2}
                        alt="Chá servido com precisão, detalhe do ritual KinKon"
                        className="h-[220px] w-full object-cover md:h-[250px]"
                        loading="lazy"
                      />
                    </div>
                    <div className="overflow-hidden rounded-[1.5rem] border bg-card shadow-soft">
                      <img
                        src={portrait1}
                        alt="Canto do salão minimalista do KinKon"
                        className="h-[220px] w-full object-cover md:h-[250px]"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid de destaques com fotos (cards) + GSAP */}
      <section className="border-t bg-secondary/30">
        <div className="container py-16 md:py-22">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="kinkon-display text-3xl md:text-4xl">Explore o cardápio</h2>
                <p className="mt-2 max-w-2xl text-muted-foreground">
                  Entradas, principais e bebidas — com visual limpo e foco em sabor.
                </p>
              </div>
              <Button asChild variant="link" className="hidden md:inline-flex">
                <NavLink to="/cardapio">Ver completo</NavLink>
              </Button>
            </div>
          </Reveal>

          <div data-gsap="cards-wrap" className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { title: "Entradas", img: dishDimSum, desc: "Vapor, crocância e equilíbrio.", to: "/cardapio" },
              { title: "Principais", img: dishMapo, desc: "Wok, caldos limpos e calor preciso.", to: "/cardapio" },
              { title: "Bebidas", img: dishOolong, desc: "Chás e coquetelaria minimalista.", to: "/cardapio" },
            ].map((c) => (
              <Card
                key={c.title}
                data-gsap="card"
                className="group overflow-hidden hover:-translate-y-1 hover:shadow-elevated"
              >
                <div className="relative">
                  <img src={c.img} alt={`Foto de ${c.title} do KinKon`} className="h-56 w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-foreground/10" />
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="kinkon-display text-2xl">{c.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground">{c.desc}</p>
                  <Button asChild variant="link" className="mt-3 px-0">
                    <NavLink to={c.to}>Abrir</NavLink>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Reservas / info (mantém) */}
      <section>
        <div className="container py-14 md:py-18">
          <Reveal>
            <div id="reservas" className="grid gap-3 rounded-xl border bg-secondary/50 p-6 md:grid-cols-3 md:items-center">
              <div>
                <p className="text-xs text-muted-foreground">Horário</p>
                <p className="mt-1 text-sm">Ter–Dom • 19h–23h</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Telefone</p>
                <p className="mt-1 text-sm">(11) 0000-0000</p>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Local</p>
                  <p className="mt-1 text-sm">Centro, SP</p>
                </div>
                <Button asChild variant="hero">
                  <a href="https://wa.me/5500000000000" target="_blank" rel="noreferrer">
                    Reservar
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Foto final */}
      <section className="border-t bg-background">
        <div className="container py-16 md:py-22">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <Reveal>
                <h2 className="kinkon-display text-3xl md:text-4xl">Atmosfera</h2>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="mt-4 text-muted-foreground">
                  Um espaço com luz quente, materiais honestos e conforto silencioso — para você perceber o essencial.
                </p>
              </Reveal>
            </div>
            <div className="md:col-span-7">
              <Reveal delay={0.06}>
                <div className="overflow-hidden rounded-[1.75rem] border bg-card shadow-elevated">
                  <img
                    src={portrait3}
                    alt="Prato em detalhe com vapor, sugerindo calor e precisão"
                    className="h-[420px] w-full object-cover md:h-[520px]"
                    loading="lazy"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;

