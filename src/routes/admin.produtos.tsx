import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Pencil, Trash2, Plus, X } from "lucide-react";
import { formatMZN } from "@/lib/cart";

export const Route = createFileRoute("/admin/produtos")({ component: AdminProdutos });

type Product = { id: string; name: string; description: string | null; image_url: string | null; price: number; sku: string | null; category: string | null; active: boolean };

function AdminProdutos() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editing, setEditing] = useState<Partial<Product> | null>(null);
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    const { data } = await supabase.from("products").select("*").order("created_at", { ascending: false });
    setProducts((data as Product[]) || []);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing?.name) return toast.error("Nome obrigatório");
    const payload = {
      name: editing.name,
      description: editing.description || null,
      image_url: editing.image_url || null,
      price: Number(editing.price) || 0,
      sku: editing.sku || null,
      category: editing.category || null,
      active: editing.active ?? true,
    };
    let error;
    if (editing.id) ({ error } = await supabase.from("products").update(payload).eq("id", editing.id));
    else ({ error } = await supabase.from("products").insert(payload));
    if (error) return toast.error(error.message);
    toast.success("Guardado");
    setEditing(null); load();
  };

  const remove = async (id: string) => {
    if (!confirm("Eliminar este produto?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Eliminado"); load();
  };

  const uploadImage = async (file: File) => {
    setUploading(true);
    const ext = file.name.split(".").pop();
    const path = `products/${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from("product-images").upload(path, file);
    if (error) { setUploading(false); return toast.error(error.message); }
    const { data } = supabase.storage.from("product-images").getPublicUrl(path);
    setEditing((p) => ({ ...(p || {}), image_url: data.publicUrl }));
    setUploading(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Produtos</h1>
        <button onClick={() => setEditing({ active: true, price: 0 })} className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
          <Plus className="h-4 w-4" /> Novo produto
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <div key={p.id} className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="aspect-video bg-muted">
              {p.image_url ? <img src={p.image_url} alt={p.name} className="h-full w-full object-cover" /> : null}
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <div className="font-semibold">{p.name}</div>
                  <div className="text-xs text-muted-foreground">{p.sku || "—"}</div>
                </div>
                <div className="text-primary font-bold">{formatMZN(Number(p.price))}</div>
              </div>
              <div className="mt-3 flex gap-2">
                <button onClick={() => setEditing(p)} className="flex-1 inline-flex items-center justify-center gap-1 rounded-md border border-border px-3 py-1.5 text-xs"><Pencil className="h-3 w-3" /> Editar</button>
                <button onClick={() => remove(p.id)} className="inline-flex items-center justify-center rounded-md border border-destructive/40 px-3 py-1.5 text-xs text-destructive"><Trash2 className="h-3 w-3" /></button>
              </div>
            </div>
          </div>
        ))}
        {products.length === 0 && <p className="text-muted-foreground text-sm">Sem produtos. Crie o primeiro.</p>}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-background p-6 max-h-[90vh] overflow-auto">
            <div className="flex justify-between mb-4">
              <h2 className="font-semibold text-lg">{editing.id ? "Editar produto" : "Novo produto"}</h2>
              <button onClick={() => setEditing(null)}><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-3 text-sm">
              <input className="w-full rounded-md border border-input bg-background px-3 py-2" placeholder="Nome *" value={editing.name || ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
              <textarea className="w-full rounded-md border border-input bg-background px-3 py-2" placeholder="Descrição" rows={3} value={editing.description || ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
              <div className="grid grid-cols-2 gap-2">
                <input className="rounded-md border border-input bg-background px-3 py-2" placeholder="Preço (MZN)" type="number" step="0.01" value={editing.price ?? ""} onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })} />
                <input className="rounded-md border border-input bg-background px-3 py-2" placeholder="SKU" value={editing.sku || ""} onChange={(e) => setEditing({ ...editing, sku: e.target.value })} />
              </div>
              <input className="w-full rounded-md border border-input bg-background px-3 py-2" placeholder="Categoria" value={editing.category || ""} onChange={(e) => setEditing({ ...editing, category: e.target.value })} />
              <div>
                <label className="block text-xs text-muted-foreground mb-1">Imagem</label>
                <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadImage(f); }} />
                {uploading && <p className="text-xs text-muted-foreground mt-1">A enviar...</p>}
                {editing.image_url && <img src={editing.image_url} className="mt-2 h-24 rounded" alt="" />}
                <input className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-xs" placeholder="ou URL da imagem" value={editing.image_url || ""} onChange={(e) => setEditing({ ...editing, image_url: e.target.value })} />
              </div>
              <label className="flex items-center gap-2"><input type="checkbox" checked={editing.active ?? true} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} /> Ativo</label>
              <button onClick={save} className="w-full rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground">Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}