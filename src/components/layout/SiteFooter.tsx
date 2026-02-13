import { cn } from "@/lib/utils";

export function SiteFooter({ className }: { className?: string }) {
  return (
    <footer className={cn("border-t bg-secondary/50", className)}>
      <div className="container grid gap-8 py-12 md:grid-cols-3">
        <div>
          <p className="kinkon-display text-lg">KinKon</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Cozinha chinesa contemporânea, técnica e tradição em equilíbrio.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-medium">Endereço</p>
          <p className="mt-2 text-muted-foreground">Av. Exemplo, 123 — Centro</p>
          <p className="text-muted-foreground">São Paulo — SP</p>
        </div>
        <div className="text-sm">
          <p className="font-medium">Contato</p>
          <p className="mt-2 text-muted-foreground">(11) 0000-0000</p>
          <p className="text-muted-foreground">contato@kinkon.com.br</p>
        </div>
      </div>
      <div className="container flex flex-col gap-2 border-t py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} KinKon. Todos os direitos reservados.</p>
        <p>Feito com cuidado — layout minimalista e responsivo.</p>
      </div>
    </footer>
  );
}
