import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/app/Navbar";
import { Footer } from "@/components/app/Footer";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Warehouse,
  ShoppingCart,
  FileCheck,
  Recycle,
  CheckCircle2,
  Globe2,
  Clock,
  Award,
} from "lucide-react";
import heroImg from "@/assets/hero-warehouse.jpg";
import warehouseImg from "@/assets/service-warehouse.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Suplog Lda — Your Supply Chain Partner em Moçambique" },
      {
        name: "description",
        content:
          "Soluções integradas de supply chain em Moçambique: sourcing, armazenagem, desalfandegamento, entrega e logística reversa.",
      },
      { property: "og:title", content: "Suplog Lda — Your Supply Chain Partner" },
      { property: "og:description", content: "Soluções integradas de supply chain em Moçambique." },
    ],
  }),
  component: Index,
});

const services = [
  { icon: ShoppingCart, t: "Purchasing", d: "Sourcing de uma ampla gama de produtos com base em RFQ. Resposta em até 6 horas úteis." },
  { icon: Warehouse, t: "Consolidação & Armazenagem", d: "Recolha de encomendas em múltiplos fornecedores e gestão completa de armazém." },
  { icon: FileCheck, t: "Desalfandegamento", d: "Tratamento de despacho aduaneiro para envios aéreos, rodoviários e marítimos." },
  { icon: Truck, t: "Entrega de Encomendas", d: "Distribuição programada com cálculo volumétrico e tracking diário do load." },
  { icon: Recycle, t: "Logística Reversa", d: "Disposal eco-friendly de óleos usados, sucata, baterias e electrónicos." },
  { icon: ShieldCheck, t: "Quality Assurance", d: "Engajamento direto com OEMs para garantir conformidade e qualidade." },
];

const stats = [
  { v: "6h", l: "Resposta a RFQ" },
  { v: "100%", l: "Cobertura nacional" },
  { v: "24/7", l: "Suporte ao cliente" },
  { v: "OEM", l: "Parcerias diretas" },
];

function Index() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        {/* HERO */}
        <section className="relative isolate overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <img
              src={heroImg}
              alt="Armazém Suplog"
              className="h-full w-full object-cover"
              width={1920}
              height={1080}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(110deg, oklch(0.18 0.06 250 / 0.92) 0%, oklch(0.22 0.08 250 / 0.78) 50%, oklch(0.22 0.08 250 / 0.35) 100%)",
              }}
            />
          </div>
          <div className="container mx-auto px-4 py-28 md:py-40 text-primary-foreground">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Supply Chain · Moçambique
              </span>
              <h1 className="mt-6 text-4xl font-bold leading-[1.05] md:text-6xl lg:text-7xl">
                Soluções integradas de <span className="text-accent">supply chain</span> para a sua organização.
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-primary-foreground/85 md:text-xl">
                Apoiamos organizações a alcançar os seus objectivos e competir eficazmente nos mercados local
                e global, com paixão e experiência em procurement moderno.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  to="/sobre"
                  hash="servicos"
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-7 py-3.5 font-semibold text-accent-foreground hover:opacity-90 transition"
                  style={{ boxShadow: "var(--shadow-glow)" }}
                >
                  Nossos serviços <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contacto"
                  className="inline-flex items-center rounded-md border border-primary-foreground/40 bg-primary-foreground/5 px-7 py-3.5 font-semibold text-primary-foreground hover:bg-primary-foreground/15 transition"
                >
                  Falar com a equipa
                </Link>
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="relative border-t border-primary-foreground/10 bg-[oklch(0.18_0.06_250)]/90 backdrop-blur">
            <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 px-4">
              {stats.map((s, i) => (
                <div
                  key={s.l}
                  className={`py-6 text-primary-foreground ${i !== 0 ? "md:border-l border-primary-foreground/10" : ""}`}
                >
                  <div className="text-3xl md:text-4xl font-bold text-accent">{s.v}</div>
                  <div className="mt-1 text-xs md:text-sm uppercase tracking-wider opacity-70">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT TEASER */}
        <section className="container mx-auto grid gap-12 px-4 py-24 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">A Suplog Lda</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold leading-tight text-foreground">
              O seu parceiro de confiança em supply chain.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Estamos comprometidos em fornecer soluções abrangentes de cadeia de abastecimento,
              apoiando organizações a competir eficazmente nas escalas local e global. A nossa abordagem
              é movida por paixão e experiência nas melhores práticas de procurement moderno, garantia
              de qualidade, gestão do custo total de propriedade e melhoria contínua.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Base de fornecedores gerida e auditada",
                "Engajamento directo com OEMs",
                "Redução de custos transacionais",
                "Operações em Maputo e Matola",
              ].map((b) => (
                <li key={b} className="flex items-start gap-3 text-foreground">
                  <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/sobre"
              className="mt-10 inline-flex items-center gap-2 font-semibold text-primary hover:gap-3 transition-all"
            >
              Saber mais sobre nós <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative">
            <img
              src={warehouseImg}
              alt="Operações Suplog"
              loading="lazy"
              width={1024}
              height={768}
              className="rounded-2xl object-cover"
              style={{ boxShadow: "var(--shadow-elegant)" }}
            />
            <div
              className="absolute -bottom-6 -left-6 hidden md:flex items-center gap-3 rounded-xl bg-card px-5 py-4 border border-border"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <Award className="h-10 w-10 text-accent" />
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Compromisso</div>
                <div className="font-bold text-foreground">Qualidade & OEM</div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="servicos" className="bg-secondary py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">O que fazemos</span>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold text-foreground">
                Serviços end-to-end de supply chain.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Do sourcing à entrega final, incluindo armazenagem, desalfandegamento e logística reversa.
              </p>
            </div>
            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <div
                  key={s.t}
                  className="group relative overflow-hidden rounded-xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:border-primary/40"
                  style={{ boxShadow: "var(--shadow-card)" }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-card-foreground">{s.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
                  <div className="absolute right-6 top-6 text-xs font-mono text-muted-foreground/40">
                    0{services.indexOf(s) + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SHOP TEASER */}
        <section className="container mx-auto px-4 py-24">
          <div
            className="relative overflow-hidden rounded-3xl px-8 py-16 md:px-16 md:py-20 text-primary-foreground"
            style={{ background: "var(--gradient-hero)" }}
          >
            <div className="relative z-10 grid gap-8 md:grid-cols-[2fr_1fr] md:items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-accent">Loja online</span>
                <h2 className="mt-3 text-3xl md:text-5xl font-bold leading-tight">
                  Produtos disponíveis para entrega imediata.
                </h2>
                <p className="mt-4 text-primary-foreground/85 max-w-xl">
                  Escolha a sua localização, adicione produtos ao carrinho e finalize a encomenda
                  directamente via WhatsApp.
                </p>
              </div>
              <div className="flex md:justify-end">
                <Link
                  to="/loja"
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-7 py-4 font-semibold text-accent-foreground hover:opacity-90 transition"
                >
                  Visitar a loja <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div
              className="absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-30"
              style={{ background: "var(--gradient-accent)" }}
            />
            <div
              className="absolute -bottom-32 -left-10 h-80 w-80 rounded-full opacity-20"
              style={{ background: "var(--gradient-accent)" }}
            />
          </div>
        </section>

        {/* WHY US */}
        <section className="bg-secondary py-24">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">Porquê Suplog</span>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold text-foreground">Construído para escalar consigo.</h2>
            </div>
            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {[
                { icon: Globe2, t: "Alcance local e global", d: "Parcerias de sourcing internacional com operação local em Moçambique." },
                { icon: Clock, t: "Resposta rápida", d: "Cotações em até 6 horas úteis e updates diários de entrega." },
                { icon: ShieldCheck, t: "Qualidade garantida", d: "Engajamento directo com OEMs e processos de QA rigorosos." },
              ].map((f) => (
                <div key={f.t} className="text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <f.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-foreground">{f.t}</h3>
                  <p className="mt-2 text-muted-foreground">{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-4 py-24">
          <div className="rounded-2xl border border-border bg-card p-10 md:p-14 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Pronto para optimizar a sua cadeia de abastecimento?
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Fale connosco e descubra como podemos simplificar as suas operações de procurement e logística.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3.5 font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Solicitar uma cotação <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="mailto:order@suplog.co.mz"
                className="inline-flex items-center rounded-md border border-border px-7 py-3.5 font-semibold text-foreground hover:bg-secondary"
              >
                order@suplog.co.mz
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}