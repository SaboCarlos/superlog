import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/app/Navbar";
import { Footer } from "@/components/app/Footer";
import { Mail, Phone, MapPin } from "lucide-react";

export const Route = createFileRoute("/contacto")({ component: Contacto });

function Contacto() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <section className="bg-foreground text-background py-20">
          <div className="container mx-auto px-4 max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">Get in touch</span>
            <h1 className="mt-3 text-4xl md:text-6xl font-bold">Fale connosco.</h1>
            <p className="mt-4 text-lg opacity-80 max-w-xl">
              Estamos disponíveis para responder a qualquer questão sobre os nossos serviços de supply chain.
            </p>
          </div>
        </section>
        <section className="container mx-auto px-4 py-16 max-w-5xl grid gap-6 md:grid-cols-3">
          {[
            { icon: Mail, t: "Email", v: "order@suplog.co.mz", href: "mailto:order@suplog.co.mz" },
            { icon: Phone, t: "Telefone fixo", v: "+258 21 400 863", href: "tel:+25821400863" },
            { icon: Phone, t: "Telemóvel", v: "+258 843 456 302", href: "tel:+258843456302" },
          ].map((c) => (
            <a
              key={c.t}
              href={c.href}
              className="group rounded-xl border border-border bg-card p-6 hover:border-primary/40 transition"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <c.icon className="h-8 w-8 text-primary" />
              <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.t}</div>
              <div className="mt-1 font-bold text-foreground group-hover:text-primary transition">{c.v}</div>
            </a>
          ))}
          <div className="md:col-span-3 rounded-xl border border-border bg-card p-6 flex items-center gap-3" style={{ boxShadow: "var(--shadow-card)" }}>
            <MapPin className="h-6 w-6 text-primary" />
            <span className="text-foreground">Maputo, Moçambique</span>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}