import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/app/Navbar";
import { Footer } from "@/components/app/Footer";
import {
  ShoppingCart,
  Warehouse,
  FileCheck,
  Truck,
  Recycle,
  ArrowRight,
} from "lucide-react";
import customsImg from "@/assets/service-customs.jpg";
import deliveryImg from "@/assets/service-delivery.jpg";
import warehouseImg from "@/assets/service-warehouse.jpg";
import heroImg from "@/assets/hero-warehouse.jpg";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre & Serviços — Suplog Lda" },
      {
        name: "description",
        content:
          "Conheça a Suplog Lda e os nossos serviços: Purchasing, Consolidação & Armazenagem, Desalfandegamento, Entrega de encomendas e Logística Reversa.",
      },
      { property: "og:title", content: "Sobre & Serviços — Suplog Lda" },
      { property: "og:description", content: "Soluções end-to-end de supply chain em Moçambique." },
    ],
  }),
  component: Sobre,
});

const services = [
  {
    id: "purchasing",
    icon: ShoppingCart,
    title: "Purchasing",
    body:
      "A Suplog Lda realiza sourcing de uma ampla gama de produtos com base em Request For Quotation (RFQ). A abordagem buying house ajuda os nossos parceiros a manter uma base de fornecedores gerível, reduzindo custos transacionais associados à gestão de uma base alargada de fornecedores e ao desenvolvimento de relações. O tempo comprometido de resposta a RFQs é de 6 horas úteis a partir do momento da receção. Engajamos sempre os Original Equipment Manufacturers (OEMs) para garantir qualidade e conformidade.",
    img: warehouseImg,
  },
  {
    id: "warehousing",
    icon: Warehouse,
    title: "Consolidação & Armazenagem",
    body:
      "Como seu parceiro de supply chain, a Suplog Lda também trata da recolha de encomendas de diversos fornecedores e armazenagem. É enviado um relatório periódico, partilhando visibilidade sobre o que é recebido no armazém enquanto se decide como e quando as encomendas devem ser entregues nas suas instalações.",
    img: warehouseImg,
  },
  {
    id: "customs",
    icon: FileCheck,
    title: "Desalfandegamento",
    body:
      "A Suplog Lda trata, em nome dos seus parceiros, do desalfandegamento de envios aéreos, rodoviários e marítimos, assegurando o cumprimento de toda a documentação e regulamentos aduaneiros.",
    img: customsImg,
  },
  {
    id: "delivery",
    icon: Truck,
    title: "Entrega de Encomendas",
    body:
      "Dependendo dos volumes no armazém de trânsito e da criticidade das encomendas, a Suplog Lda articula com a sua organização o método mais eficaz e eficiente de entrega. As encomendas normais são entregues com base em cálculo volumétrico em frequência acordada. Existem actualizações diárias para encomendas em rota, com detalhes do camião e número de referência da carga.",
    img: deliveryImg,
  },
  {
    id: "reverse",
    icon: Recycle,
    title: "Logística Reversa / Disposal",
    body:
      "A Suplog Lda trabalha em colaboração com os seus parceiros para encontrar o melhor método de eliminação de resíduos, com práticas eco-friendly no compromisso de reduzir a pegada global de carbono. Resíduos como óleo usado, sucata, borracha, baterias, electrónicos, entre outros.",
    img: warehouseImg,
  },
];

function Sobre() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        {/* HERO */}
        <section className="relative isolate overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <img src={heroImg} alt="" className="h-full w-full object-cover" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(110deg, oklch(0.18 0.06 250 / 0.95), oklch(0.22 0.08 250 / 0.7))",
              }}
            />
          </div>
          <div className="container mx-auto px-4 py-24 md:py-32 text-primary-foreground max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest">
              Sobre a Suplog Lda
            </span>
            <h1 className="mt-6 text-4xl md:text-6xl font-bold leading-tight">
              Movidos por paixão pelo <span className="text-accent">supply chain</span> moderno.
            </h1>
            <p className="mt-6 text-lg text-primary-foreground/85">
              Comprometidos em fornecer soluções abrangentes de cadeia de abastecimento, apoiamos
              organizações a alcançar os seus objectivos e a competir eficazmente nas escalas local
              e global.
            </p>
          </div>
        </section>

        {/* MISSION */}
        <section className="container mx-auto px-4 py-20">
          <div className="grid gap-12 md:grid-cols-3">
            {[
              {
                t: "Missão",
                d: "Apoiar organizações em Moçambique e na região com soluções integradas de procurement, armazenagem e distribuição.",
              },
              {
                t: "Visão",
                d: "Ser o parceiro de supply chain de referência, reconhecido pela qualidade, transparência e melhoria contínua.",
              },
              {
                t: "Valores",
                d: "Qualidade, integridade, sustentabilidade e foco no cliente — em cada operação que realizamos.",
              },
            ].map((v) => (
              <div key={v.t} className="border-l-4 border-accent pl-6">
                <h3 className="text-xl font-bold text-foreground uppercase tracking-wide">{v.t}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{v.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SERVICES INTRO */}
        <section id="servicos" className="bg-secondary py-20 scroll-mt-20">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Os nossos serviços</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-foreground">
              Cobertura end-to-end da sua cadeia.
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Cinco áreas de actuação que cobrem todo o ciclo, desde a cotação até à disposição final.
            </p>
          </div>
        </section>

        {/* SERVICES ALTERNATING */}
        <section className="bg-secondary pb-24">
          <div className="container mx-auto px-4 space-y-20">
            {services.map((s, i) => (
              <div
                key={s.id}
                id={s.id}
                className={`grid gap-10 md:grid-cols-2 md:items-center scroll-mt-24 ${
                  i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div>
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    className="rounded-2xl object-cover w-full aspect-[4/3]"
                    style={{ boxShadow: "var(--shadow-card)" }}
                  />
                </div>
                <div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <s.icon className="h-7 w-7" />
                  </div>
                  <div className="mt-4 text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    Serviço 0{i + 1}
                  </div>
                  <h3 className="mt-2 text-3xl md:text-4xl font-bold text-foreground">{s.title}</h3>
                  <p className="mt-5 text-muted-foreground leading-relaxed text-lg">{s.body}</p>
                  <Link
                    to="/contacto"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:gap-3 transition-all"
                  >
                    Solicitar este serviço <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-4 py-24">
          <div
            className="rounded-3xl px-8 py-16 md:px-16 text-center text-primary-foreground"
            style={{ background: "var(--gradient-hero)" }}
          >
            <h2 className="text-3xl md:text-5xl font-bold">Vamos trabalhar juntos.</h2>
            <p className="mt-4 opacity-90 max-w-xl mx-auto">
              Entre em contacto e descubra como a Suplog Lda pode ser a peça que falta na sua cadeia de abastecimento.
            </p>
            <Link
              to="/contacto"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-7 py-4 font-semibold text-accent-foreground hover:opacity-90"
            >
              Contactar a equipa <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}