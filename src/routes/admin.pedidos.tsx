import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, Fragment } from "react";
import { supabase } from "@/integrations/supabase/client";
import { formatMZN } from "@/lib/cart";

export const Route = createFileRoute("/admin/pedidos")({ component: AdminPedidos });

type Order = { id: string; customer_name: string; customer_phone: string | null; total: number; status: string; items: any[]; created_at: string; locations: { name: string } | null };

function AdminPedidos() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    supabase.from("orders").select("*, locations(name)").order("created_at", { ascending: false }).then(({ data }) => setOrders((data as unknown as Order[]) || []));
  }, []);

  const updateStatus = async (id: string, status: string) => {
    await supabase.from("orders").update({ status }).eq("id", id);
    setOrders((o) => o.map((x) => (x.id === id ? { ...x, status } : x)));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">Pedidos</h1>
      <div className="mt-6 rounded-xl border border-border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-secondary text-left text-xs uppercase text-muted-foreground">
            <tr><th className="p-3">Data</th><th className="p-3">Cliente</th><th className="p-3">Localização</th><th className="p-3">Total</th><th className="p-3">Estado</th><th></th></tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <Fragment key={o.id}>
                <tr className="border-t border-border">
                  <td className="p-3 whitespace-nowrap">{new Date(o.created_at).toLocaleString("pt-PT")}</td>
                  <td className="p-3"><div className="font-medium">{o.customer_name}</div><div className="text-xs text-muted-foreground">{o.customer_phone}</div></td>
                  <td className="p-3">{o.locations?.name || "—"}</td>
                  <td className="p-3 font-semibold text-primary">{formatMZN(Number(o.total))}</td>
                  <td className="p-3">
                    <select value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)} className="rounded-md border border-input bg-background px-2 py-1 text-xs">
                      <option value="pending">Pendente</option>
                      <option value="confirmed">Confirmado</option>
                      <option value="delivered">Entregue</option>
                      <option value="cancelled">Cancelado</option>
                    </select>
                  </td>
                  <td className="p-3"><button onClick={() => setOpen(open === o.id ? null : o.id)} className="text-xs text-primary">{open === o.id ? "Ocultar" : "Ver"}</button></td>
                </tr>
                {open === o.id && (
                  <tr className="bg-secondary/40">
                    <td colSpan={6} className="p-4">
                      <div className="space-y-1 text-sm">
                        {(o.items || []).map((i: any, idx: number) => (
                          <div key={idx} className="flex justify-between"><span>{i.name || i.product_id} x{i.quantity}</span><span>{formatMZN((i.price || 0) * i.quantity)}</span></div>
                        ))}
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
            {orders.length === 0 && <tr><td colSpan={6} className="p-6 text-center text-muted-foreground">Sem pedidos.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}