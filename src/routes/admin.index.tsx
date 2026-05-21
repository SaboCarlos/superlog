import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { formatMZN } from "@/lib/cart";
import { Package, Warehouse, ShoppingBag, TrendingUp, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/admin/")({ component: Dashboard });

function Dashboard() {
  const [stats, setStats] = useState({ products: 0, stockUnits: 0, orders: 0, revenue: 0, lowStock: 0 });
  const [recent, setRecent] = useState<any[]>([]);
  const [byProduct, setByProduct] = useState<{ name: string; qty: number; revenue: number }[]>([]);

  useEffect(() => {
    (async () => {
      const [{ count: pc }, { data: stockData }, { data: orders }] = await Promise.all([
        supabase.from("products").select("*", { count: "exact", head: true }),
        supabase.from("stock").select("quantity"),
        supabase.from("orders").select("*").order("created_at", { ascending: false }),
      ]);
      const stockUnits = (stockData || []).reduce((s: number, r: any) => s + (r.quantity || 0), 0);
      const lowStock = (stockData || []).filter((r: any) => r.quantity < 10).length;
      const revenue = (orders || []).reduce((s: number, o: any) => s + Number(o.total || 0), 0);

      const agg: Record<string, { name: string; qty: number; revenue: number }> = {};
      (orders || []).forEach((o: any) => {
        (o.items || []).forEach((i: any) => {
          if (!agg[i.product_id]) agg[i.product_id] = { name: i.name || i.product_id.slice(0, 8), qty: 0, revenue: 0 };
          agg[i.product_id].qty += i.quantity;
          agg[i.product_id].revenue += (i.price || 0) * i.quantity;
        });
      });

      setStats({ products: pc || 0, stockUnits, orders: (orders || []).length, revenue, lowStock });
      setRecent((orders || []).slice(0, 5));
      setByProduct(Object.values(agg).sort((a, b) => b.qty - a.qty).slice(0, 5));
    })();
  }, []);

  const cards = [
    { icon: Package, label: "Produtos", value: stats.products, color: "text-primary" },
    { icon: Warehouse, label: "Unidades em stock", value: stats.stockUnits, color: "text-accent" },
    { icon: ShoppingBag, label: "Pedidos", value: stats.orders, color: "text-primary" },
    { icon: TrendingUp, label: "Receita", value: formatMZN(stats.revenue), color: "text-accent" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
      <p className="text-muted-foreground text-sm">Visão geral do seu negócio</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl border border-border bg-card p-5" style={{ boxShadow: "var(--shadow-card)" }}>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{c.label}</span>
              <c.icon className={`h-5 w-5 ${c.color}`} />
            </div>
            <div className="mt-2 text-2xl font-bold text-card-foreground">{c.value}</div>
          </div>
        ))}
      </div>

      {stats.lowStock > 0 && (
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">
          <AlertTriangle className="h-4 w-4" /> {stats.lowStock} item(s) com stock baixo (&lt; 10)
        </div>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="font-semibold text-card-foreground">Pedidos recentes</h3>
          <div className="mt-3 divide-y divide-border">
            {recent.length === 0 && <p className="text-sm text-muted-foreground py-4">Sem pedidos ainda.</p>}
            {recent.map((o) => (
              <div key={o.id} className="flex items-center justify-between py-2 text-sm">
                <div>
                  <div className="font-medium">{o.customer_name}</div>
                  <div className="text-xs text-muted-foreground">{new Date(o.created_at).toLocaleString("pt-PT")}</div>
                </div>
                <div className="font-semibold text-primary">{formatMZN(Number(o.total))}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="font-semibold text-card-foreground">Produtos mais vendidos</h3>
          <div className="mt-3 space-y-3">
            {byProduct.length === 0 && <p className="text-sm text-muted-foreground">Sem dados.</p>}
            {byProduct.map((p) => (
              <div key={p.name}>
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{p.name}</span>
                  <span className="text-muted-foreground">{p.qty} un. · {formatMZN(p.revenue)}</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${(p.qty / byProduct[0].qty) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}