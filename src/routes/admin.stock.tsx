import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Plus, X, Pencil, Trash2 } from "lucide-react";

export const Route = createFileRoute("/admin/stock")({ component: AdminStock });

type Row = { id: string; product_id: string; location_id: string; quantity: number; products: { name: string }; locations: { name: string } };

function AdminStock() {
  const [rows, setRows] = useState<Row[]>([]);
  const [products, setProducts] = useState<{ id: string; name: string }[]>([]);
  const [locations, setLocations] = useState<{ id: string; name: string }[]>([]);
  const [editing, setEditing] = useState<{ id?: string; product_id?: string; location_id?: string; quantity?: number } | null>(null);

  const load = async () => {
    const { data } = await supabase.from("stock").select("*, products(name), locations(name)").order("updated_at", { ascending: false });
    setRows((data as unknown as Row[]) || []);
  };
  useEffect(() => {
    load();
    supabase.from("products").select("id,name").then(({ data }) => setProducts(data || []));
    supabase.from("locations").select("id,name").then(({ data }) => setLocations(data || []));
  }, []);

  const save = async () => {
    if (!editing?.product_id || !editing.location_id) return toast.error("Selecione produto e localização");
    const payload = { product_id: editing.product_id, location_id: editing.location_id, quantity: Number(editing.quantity) || 0 };
    let error;
    if (editing.id) ({ error } = await supabase.from("stock").update(payload).eq("id", editing.id));
    else ({ error } = await supabase.from("stock").upsert(payload, { onConflict: "product_id,location_id" }));
    if (error) return toast.error(error.message);
    toast.success("Guardado"); setEditing(null); load();
  };

  const remove = async (id: string) => {
    if (!confirm("Eliminar?")) return;
    const { error } = await supabase.from("stock").delete().eq("id", id);
    if (error) return toast.error(error.message);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Stock por localização</h1>
        <button onClick={() => setEditing({ quantity: 0 })} className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
          <Plus className="h-4 w-4" /> Novo
        </button>
      </div>

      <div className="mt-6 rounded-xl border border-border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-secondary text-left text-xs uppercase text-muted-foreground">
            <tr><th className="p-3">Produto</th><th className="p-3">Localização</th><th className="p-3">Quantidade</th><th className="p-3"></th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-border">
                <td className="p-3 font-medium">{r.products?.name}</td>
                <td className="p-3">{r.locations?.name}</td>
                <td className="p-3"><span className={`rounded px-2 py-0.5 text-xs font-semibold ${r.quantity < 10 ? "bg-destructive/10 text-destructive" : "bg-accent/10 text-accent"}`}>{r.quantity}</span></td>
                <td className="p-3 text-right space-x-2">
                  <button onClick={() => setEditing({ id: r.id, product_id: r.product_id, location_id: r.location_id, quantity: r.quantity })}><Pencil className="h-4 w-4 inline" /></button>
                  <button onClick={() => remove(r.id)} className="text-destructive"><Trash2 className="h-4 w-4 inline" /></button>
                </td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={4} className="p-6 text-center text-muted-foreground">Sem stock registado.</td></tr>}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-background p-6">
            <div className="flex justify-between mb-4"><h2 className="font-semibold text-lg">{editing.id ? "Editar stock" : "Novo stock"}</h2><button onClick={() => setEditing(null)}><X className="h-5 w-5" /></button></div>
            <div className="space-y-3 text-sm">
              <select className="w-full rounded-md border border-input bg-background px-3 py-2" value={editing.product_id || ""} onChange={(e) => setEditing({ ...editing, product_id: e.target.value })}>
                <option value="">— Produto —</option>
                {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              <select className="w-full rounded-md border border-input bg-background px-3 py-2" value={editing.location_id || ""} onChange={(e) => setEditing({ ...editing, location_id: e.target.value })}>
                <option value="">— Localização —</option>
                {locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
              <input type="number" className="w-full rounded-md border border-input bg-background px-3 py-2" placeholder="Quantidade" value={editing.quantity ?? 0} onChange={(e) => setEditing({ ...editing, quantity: Number(e.target.value) })} />
              <button onClick={save} className="w-full rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground">Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}