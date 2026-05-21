import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Plus, X, Pencil, Trash2 } from "lucide-react";

export const Route = createFileRoute("/admin/localizacoes")({ component: AdminLocations });

type Loc = { id: string; name: string; address: string | null; whatsapp_number: string; active: boolean };

function AdminLocations() {
  const [list, setList] = useState<Loc[]>([]);
  const [editing, setEditing] = useState<Partial<Loc> | null>(null);

  const load = async () => {
    const { data } = await supabase.from("locations").select("*").order("created_at");
    setList((data as Loc[]) || []);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing?.name || !editing.whatsapp_number) return toast.error("Nome e WhatsApp obrigatórios");
    const payload = { name: editing.name, address: editing.address || null, whatsapp_number: editing.whatsapp_number, active: editing.active ?? true };
    let error;
    if (editing.id) ({ error } = await supabase.from("locations").update(payload).eq("id", editing.id));
    else ({ error } = await supabase.from("locations").insert(payload));
    if (error) return toast.error(error.message);
    toast.success("Guardado"); setEditing(null); load();
  };

  const remove = async (id: string) => {
    if (!confirm("Eliminar?")) return;
    const { error } = await supabase.from("locations").delete().eq("id", id);
    if (error) return toast.error(error.message);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Localizações</h1>
        <button onClick={() => setEditing({ active: true })} className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"><Plus className="h-4 w-4" /> Nova</button>
      </div>

      <div className="mt-6 grid gap-3">
        {list.map((l) => (
          <div key={l.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
            <div>
              <div className="font-semibold">{l.name} {!l.active && <span className="ml-2 text-xs text-muted-foreground">(inativa)</span>}</div>
              <div className="text-xs text-muted-foreground">{l.address}</div>
              <div className="text-xs text-muted-foreground">WhatsApp: {l.whatsapp_number}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setEditing(l)} className="rounded-md border border-border px-3 py-1.5 text-xs"><Pencil className="h-3 w-3" /></button>
              <button onClick={() => remove(l.id)} className="rounded-md border border-destructive/40 px-3 py-1.5 text-xs text-destructive"><Trash2 className="h-3 w-3" /></button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-background p-6">
            <div className="flex justify-between mb-4"><h2 className="font-semibold text-lg">{editing.id ? "Editar" : "Nova localização"}</h2><button onClick={() => setEditing(null)}><X className="h-5 w-5" /></button></div>
            <div className="space-y-3 text-sm">
              <input className="w-full rounded-md border border-input bg-background px-3 py-2" placeholder="Nome *" value={editing.name || ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
              <input className="w-full rounded-md border border-input bg-background px-3 py-2" placeholder="Endereço" value={editing.address || ""} onChange={(e) => setEditing({ ...editing, address: e.target.value })} />
              <input className="w-full rounded-md border border-input bg-background px-3 py-2" placeholder="WhatsApp (ex: 258840000000) *" value={editing.whatsapp_number || ""} onChange={(e) => setEditing({ ...editing, whatsapp_number: e.target.value })} />
              <label className="flex items-center gap-2"><input type="checkbox" checked={editing.active ?? true} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} /> Ativa</label>
              <button onClick={save} className="w-full rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground">Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}