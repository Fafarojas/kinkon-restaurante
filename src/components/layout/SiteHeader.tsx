import { NavLink as CompatNavLink } from "@/components/NavLink";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";

const navItemBase =
  "text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

const navItemHomeOverlay =
  "text-sm tracking-wide text-primary-foreground/80 hover:text-primary-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

function HeaderNavLinks({ variant }: { variant: "default" | "overlay" }) {
  const item = variant === "overlay" ? navItemHomeOverlay : navItemBase;
  const active = variant === "overlay" ? "text-primary-foreground" : "text-foreground";

  return (
    <>
      <CompatNavLink to="/" end className={item} activeClassName={active}>
        Home
      </CompatNavLink>
      <CompatNavLink to="/cardapio" className={item} activeClassName={active}>
        Cardápio
      </CompatNavLink>
      <CompatNavLink to="/sobre" className={item} activeClassName={active}>
        Sobre
      </CompatNavLink>
      <CompatNavLink to="/contato" className={item} activeClassName={active}>
        Contato
      </CompatNavLink>
    </>
  );
}

export function SiteHeader({ className }: { className?: string }) {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <header
      className={cn(
        "z-50",
        isHome ? "absolute inset-x-0 top-0" : "sticky top-0 border-b bg-background/80 backdrop-blur",
        className,
      )}
    >
      <div className="container relative flex h-16 items-center">
        {/* left */}
        <div className="flex flex-1 items-center">
          <CompatNavLink to="/" className="inline-flex items-center gap-2">
            <span className={cn("kinkon-display text-lg", isHome && "text-primary-foreground")}>KinKon</span>
            <span className={cn("text-xs hidden md:display-static", isHome ? "text-primary-foreground/70" : "text-muted-foreground")}>
              Restaurante Chinês
            </span>
          </CompatNavLink>
        </div>

        {/* center nav (como na referência) */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
          <HeaderNavLinks variant={isHome ? "overlay" : "default"} />
        </nav>

        {/* right */}
        <div className="flex flex-1 items-center justify-end gap-2">
          <Button asChild variant={isHome ? "subtle" : "hero"} size="sm">
            <a href={isHome ? "#reservas" : "/#reservas"} aria-label="Ir para reservas">
              Reservas
            </a>
          </Button>

          <motion.a
            href="https://wa.me/5500000000000"
            target="_blank"
            rel="noreferrer"
            className={cn(
              "hidden rounded-md border px-3 py-2 text-sm transition-colors md:inline-flex",
              isHome
                ? "border-primary-foreground/30 text-primary-foreground/80 hover:text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            WhatsApp
          </motion.a>

          {/* Mobile */}
          <Sheet>
            <SheetTrigger asChild>
              <button
                className={cn(
                  "inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors md:hidden",
                  isHome
                    ? "border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                    : "bg-background text-foreground hover:bg-muted",
                )}
                aria-label="Abrir menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px] sm:w-[360px]">
              <SheetHeader>
                <SheetTitle className="kinkon-display">KinKon</SheetTitle>
              </SheetHeader>
              <div className="mt-8 grid gap-4">
                <div className="grid gap-3">
                  <HeaderNavLinks variant="default" />
                </div>
                <div className="pt-2">
                  <Button asChild variant="hero" className="w-full">
                    <a href="https://wa.me/5500000000000" target="_blank" rel="noreferrer">
                      Falar no WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

