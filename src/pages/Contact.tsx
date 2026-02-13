import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Instagram, MapPin, Phone } from "lucide-react";
import { useMemo, useState } from "react";

type FormState = {
  name: string;
  email: string;
  message: string;
};

export default function ContactPage() {
  const { toast } = useToast();
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const isValid = useMemo(() => {
    return form.name.trim().length >= 2 && /.+@.+\..+/.test(form.email) && form.message.trim().length >= 10;
  }, [form]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Mensagem enviada",
      description: "Recebemos seu contato. Responderemos em breve.",
    });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="container py-10 md:py-14">
      <Reveal>
        <header className="max-w-3xl">
          <h1 className="kinkon-display text-4xl md:text-5xl">Contato</h1>
          <p className="mt-4 text-muted-foreground">
            Envie uma mensagem, peça informações ou reservas. (Integração real com e-mail/WhatsApp pode ser adicionada
            depois.)
          </p>
        </header>
      </Reveal>

      <div className="mt-10 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <Reveal delay={0.06}>
            <Card>
              <CardHeader>
                <CardTitle className="kinkon-display text-2xl">Fale com a gente</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={onSubmit} className="grid gap-5">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Nome</Label>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                      placeholder="Seu nome"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">E-mail</Label>
                    <Input
                      id="email"
                      value={form.email}
                      onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                      placeholder="voce@email.com"
                      type="email"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="message">Mensagem</Label>
                    <Textarea
                      id="message"
                      value={form.message}
                      onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
                      placeholder="Como podemos ajudar?"
                      rows={6}
                      required
                    />
                    <p className="text-xs text-muted-foreground">Mínimo: 10 caracteres.</p>
                  </div>

                  <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <Button type="submit" variant="hero" disabled={!isValid}>
                      Enviar mensagem
                    </Button>
                    <p className="text-xs text-muted-foreground">
                      Ao enviar, você concorda em ser contatado pelo KinKon.
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        <div className="md:col-span-5">
          <div className="grid gap-6">
            <Reveal delay={0.1}>
              <Card>
                <CardHeader>
                  <CardTitle className="kinkon-display text-2xl">Informações</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                    <div>
                      <p className="font-medium">Endereço</p>
                      <p className="text-muted-foreground">Av. Exemplo, 123 — Centro, São Paulo</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 text-primary" />
                    <div>
                      <p className="font-medium">Telefone / WhatsApp</p>
                      <a
                        className="text-muted-foreground underline-offset-4 hover:underline"
                        href="https://wa.me/5500000000000"
                        target="_blank"
                        rel="noreferrer"
                      >
                        +55 (11) 0000-0000
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Instagram className="mt-0.5 h-4 w-4 text-primary" />
                    <div>
                      <p className="font-medium">Redes</p>
                      <a
                        className="text-muted-foreground underline-offset-4 hover:underline"
                        href="https://instagram.com"
                        target="_blank"
                        rel="noreferrer"
                      >
                        @kinkon
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={0.14}>
              <Card>
                <CardHeader>
                  <CardTitle className="kinkon-display text-2xl">Mapa</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border bg-secondary/60">
                    <div className="flex h-full w-full items-center justify-center">
                      <p className="text-sm text-muted-foreground">Placeholder do mapa (integração depois)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
