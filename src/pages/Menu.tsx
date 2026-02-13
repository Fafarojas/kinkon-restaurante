import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";
import { ChevronDown, Search, SlidersHorizontal, Star } from "lucide-react";

import { useMemo, useState } from "react";

import imgDimSum from "@/assets/menu-dimsum.jpg";
import imgSpringRoll from "@/assets/menu-springroll.jpg";
import imgMapo from "@/assets/menu-mapo.jpg";
import imgChowMein from "@/assets/menu-chowmein.jpg";
import imgDuck from "@/assets/menu-duck.jpg";
import imgOolong from "@/assets/menu-oolong.jpg";
import imgLychee from "@/assets/menu-lychee.jpg";

type Tag = "Novo" | "Clássico" | "Leve" | "Chef";

type MenuItem = {
  id: string;
  category: "Entradas" | "Pratos Principais" | "Bebidas";
  name: string;
  description: string;
  price: number;
  tag?: Tag;
  image: string;
};

const items: MenuItem[] = [
  // Entradas
  {
    id: "har-gow",
    category: "Entradas",
    name: "Har Gow",
    description: "Dumplings de camarão, massa fina e translúcida.",
    price: 34,
    tag: "Clássico",
    image: imgDimSum,
  },
  {
    id: "xiao-long-bao",
    category: "Entradas",
    name: "Xiao Long Bao",
    description: "Bolinho de caldo no vapor, gengibre fresco.",
    price: 38,
    tag: "Chef",
    image: imgDimSum,
  },
  {
    id: "rolinho",
    category: "Entradas",
    name: "Rolinho crocante",
    description: "Legumes, gengibre e molho agridoce leve.",
    price: 26,
    image: imgSpringRoll,
  },
  {
    id: "pepino",
    category: "Entradas",
    name: "Pepino em conserva",
    description: "Alho, óleo de gergelim e pimenta suave.",
    price: 22,
    tag: "Leve",
    image: imgSpringRoll,
  },

  // Principais
  {
    id: "mapo",
    category: "Pratos Principais",
    name: "Mapo Tofu",
    description: "Tofu sedoso, doubanjiang e toque de Sichuan.",
    price: 58,
    tag: "Novo",
    image: imgMapo,
  },
  {
    id: "chow-mein",
    category: "Pratos Principais",
    name: "Chow Mein",
    description: "Macarrão salteado, legumes e proteína a escolher.",
    price: 62,
    image: imgChowMein,
  },
  {
    id: "duck",
    category: "Pratos Principais",
    name: "Pato laqueado (fatia)",
    description: "Panquecas, pepino e hoisin.",
    price: 84,
    tag: "Clássico",
    image: imgDuck,
  },
  {
    id: "arroz-wok",
    category: "Pratos Principais",
    name: "Arroz frito (wok)",
    description: "Ovo, cebolinha e wok no ponto.",
    price: 46,
    tag: "Leve",
    image: imgChowMein,
  },

  // Bebidas
  {
    id: "oolong",
    category: "Bebidas",
    name: "Chá Oolong gelado",
    description: "Infusão longa, cítrico sutil.",
    price: 16,
    tag: "Leve",
    image: imgOolong,
  },
  {
    id: "lychee",
    category: "Bebidas",
    name: "Highball de lichia",
    description: "Destilado leve, soda e lichia.",
    price: 32,
    tag: "Novo",
    image: imgLychee,
  },
  {
    id: "agua",
    category: "Bebidas",
    name: "Água com gás",
    description: "Garrafa 310ml.",
    price: 9,
    image: imgOolong,
  },
  {
    id: "black-tea",
    category: "Bebidas",
    name: "Chá preto com especiarias",
    description: "Quente, com canela e casca cítrica.",
    price: 14,
    tag: "Chef",
    image: imgOolong,
  },
];

const categoryOptions = ["Todos", "Entradas", "Pratos Principais", "Bebidas"] as const;

type CategoryFilter = (typeof categoryOptions)[number];

type Sort = "Destaques" | "Menor preço" | "Maior preço";

function formatBRL(v: number) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function TagBadge({ tag }: { tag: Tag }) {
  const variantClass =
    tag === "Novo"
      ? "bg-accent text-accent-foreground"
      : tag === "Chef"
        ? "bg-primary text-primary-foreground"
        : tag === "Leve"
          ? "bg-secondary text-secondary-foreground"
          : "bg-muted text-foreground";

  return <Badge className={cn("border-0", variantClass)}>{tag}</Badge>;
}

function MenuRow({ item }: { item: MenuItem }) {
  return (
    <div className="group overflow-hidden rounded-lg border bg-card shadow-soft transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-elevated">
      <div className="flex gap-3 p-3 md:gap-4">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border bg-card sm:h-16 sm:w-16 md:h-20 md:w-20">
          <img
            src={item.image}
            alt={`Foto de ${item.name} do KinKon`}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-foreground/5" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="kinkon-display truncate text-base leading-tight sm:text-lg md:text-xl">{item.name}</p>
              <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{item.description}</p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-2">
              {item.tag ? <TagBadge tag={item.tag} /> : null}
              <p className="text-sm font-medium">{formatBRL(item.price)}</p>
            </div>
          </div>

          <p className="mt-2 text-xs text-muted-foreground">Sugestão de harmonização sob consulta.</p>
        </div>
      </div>
    </div>
  );
}

export default function MenuPage() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("Todos");
  const [tags, setTags] = useState<Tag[]>([]);
  const [sort, setSort] = useState<Sort>("Destaques");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();

    let arr = items.filter((it) => {
      const matchesQuery = !query || `${it.name} ${it.description}`.toLowerCase().includes(query);
      const matchesCategory = category === "Todos" || it.category === category;
      const matchesTags = tags.length === 0 || (it.tag && tags.includes(it.tag));
      return matchesQuery && matchesCategory && matchesTags;
    });

    if (sort === "Menor preço") arr = [...arr].sort((a, b) => a.price - b.price);
    if (sort === "Maior preço") arr = [...arr].sort((a, b) => b.price - a.price);

    // Destaques: mantém ordem do array (curadoria)
    return arr;
  }, [q, category, tags, sort]);

  const grouped = useMemo(() => {
    const map: Record<MenuItem["category"], MenuItem[]> = {
      Entradas: [],
      "Pratos Principais": [],
      Bebidas: [],
    };
    filtered.forEach((it) => map[it.category].push(it));
    return map;
  }, [filtered]);

  const visibleCategories = useMemo(() => {
    if (category !== "Todos") return [category] as MenuItem["category"][];
    return ["Entradas", "Pratos Principais", "Bebidas"] as MenuItem["category"][];
  }, [category]);

  return (
    <div className="min-h-screen flex flex-col pb-20">
      <Reveal>
        <div className="container pt-10 pb-6 md:pt-14 md:pb-10">
          <header className="max-w-3xl">
            <h1 className="kinkon-display text-4xl md:text-5xl">Cardápio</h1>
            <p className="mt-4 text-muted-foreground">
              Busque e filtre os pratos do KinKon!
            </p>
          </header>
        </div>
      </Reveal>

      {/* Barra fixa de filtros (Full Width Background) */}
      <div className="sticky top-16 z-40 w-full border-y bg-background/80 backdrop-blur-md shadow-sm transition-all supports-[backdrop-filter]:bg-background/60">
        <div className="container py-3 md:py-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
            {/* Busca */}
            <div className="relative group w-full md:w-auto md:min-w-[280px] lg:min-w-[320px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Buscar em KinKon..."
                className="h-10 rounded-xl border-transparent bg-secondary/50 pl-10 text-sm shadow-none transition-all hover:bg-secondary/80 focus-visible:bg-background focus-visible:border-primary/20 focus-visible:ring-4 focus-visible:ring-primary/10 md:h-11"
              />
            </div>

            {/* Categorias */}
            <div className="flex-1 overflow-hidden -mx-4 px-4 md:mx-0 md:px-0">
              <ScrollArea className="w-full">
                <div className="flex w-max gap-2 pb-1 text-sm font-medium">
                  {categoryOptions.map((c) => {
                    const active = category === c;
                    return (
                      <button
                        key={c}
                        onClick={() => setCategory(c)}
                        className={cn(
                          "relative inline-flex h-9 items-center rounded-full border px-4 transition-all active:scale-95 whitespace-nowrap",
                          active
                            ? "border-primary/20 bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                            : "border-transparent bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
                        )}
                      >
                        {active && (
                          <span className="mr-1.5 flex h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                        )}
                        {c}
                      </button>
                    );
                  })}
                </div>
              </ScrollArea>
            </div>

            {/* Filtros Desktop (Hidden Mobile) */}
            <div className="hidden md:flex items-center gap-3 border-l pl-4">
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                  className="appearance-none h-9 rounded-lg border bg-secondary/30 pl-3 pr-8 text-xs font-medium text-foreground transition-colors hover:bg-secondary/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                  aria-label="Ordenação"
                >
                  {(["Destaques", "Menor preço", "Maior preço"] as Sort[]).map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 opacity-50 pointer-events-none" />
              </div>

              <ToggleGroup type="multiple" value={tags} onValueChange={(v) => setTags(v as Tag[])} className="gap-1">
                {(["Novo", "Chef"] as Tag[]).map((t) => (
                  <ToggleGroupItem
                    key={t}
                    value={t}
                    title={t}
                    className="h-9 w-9 rounded-full border border-dashed p-0 data-[state=on]:border-solid data-[state=on]:border-primary data-[state=on]:bg-primary/10 data-[state=on]:text-primary"
                  >
                    <Star className={cn("h-4 w-4", tags.includes(t) && "fill-current")} />
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </div>
        </div>
      </div>

      <div className="container mt-8 space-y-12">
        {visibleCategories.map((cat, catIdx) => (
          <section key={cat} aria-label={cat} className="scroll-mt-40">
            <Reveal delay={0.03 * catIdx}>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-5">
                <div>
                  <h2 className="kinkon-display text-2xl md:text-3xl">{cat}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {cat === "Entradas"
                      ? "Para começar com precisão."
                      : cat === "Pratos Principais"
                        ? "Wok e vapor no ponto."
                        : "Chás e coquetelaria minimalista."}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">{grouped[cat].length} itens</p>
              </div>
            </Reveal>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
              {grouped[cat].length === 0 ? (
                <p className="text-sm text-muted-foreground col-span-full py-8 text-center italic">
                  Nenhum item nesta categoria com os filtros atuais.
                </p>
              ) : (
                grouped[cat].map((it, idx) => (
                  <Reveal key={it.id} delay={Math.min(0.18, 0.02 * idx)}>
                    <MenuRow item={it} />
                  </Reveal>
                ))
              )}
            </div>
          </section>
        ))}

        {filtered.length === 0 ? (
          <div className="rounded-xl border bg-secondary/40 p-10 text-center">
            <Search className="mx-auto h-10 w-10 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-medium">Nenhum prato encontrado</h3>
            <p className="text-sm text-muted-foreground mt-2">
              Tente buscar por outro termo ou limpar os filtros.
            </p>
            <button
              onClick={() => { setQ(""); setCategory("Todos"); setTags([]); }}
              className="mt-6 text-primary hover:underline text-sm font-medium"
            >
              Limpar todos os filtros
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
