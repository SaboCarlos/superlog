import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Navbar } from "@/components/app/Navbar";
import { Footer } from "@/components/app/Footer";
import { useCart, formatMZN } from "@/lib/cart";
import { toast } from "sonner";
import { MapPin, Plus, Minus, Trash2, X, ShoppingCart, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/loja")({ component: Loja });

type Location = { id: string; name: string; address: string | null; whatsapp_number: string };
type Product = { id: string; name: string; description: string | null; image_url: string | null; price: number; category: string | null };
type StockRow = { product_id: string; quantity: number; products: Product };

function Loja() {
  const cart = useCart();
  const [locations, setLocations] = useState<Location[]>([]);
  const [stock, setStock] = useState<StockRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    supabase.from("locations").select("*").eq("active", true).then(({ data }) => {
      if (data) setLocations(data as Location[]);
    });
  }, []);

  const loadStock = async (locId: string) => {
    setLoading(true);
    const { data } = await supabase
      .from("stock")
      .select("product_id, quantity, products(*)")
      .eq("location_id", locId)
      .gt("quantity", 0);
    setStock((data as unknown as StockRow[]) || []);
    setLoading(false);
  };

  useEffect(() => {
    if (cart.locationId) loadStock(cart.locationId);
    else setStock([]);
  }, [cart.locationId]);

  const selectedLocation = locations.find((l) => l.id === cart.locationId);

  const handleCheckout = async () => {
    if (!customerName.trim()) return toast.error("Indique o seu nome");
    if (!cart.locationId || !selectedLocation) return toast.error("Escolha uma localização");
    if (cart.items.length === 0) return toast.error("Carrinho vazio");
    setPlacing(true);
    const { data, error } = await supabase.rpc("place_order", {
      _customer_name: customerName,
      _customer_phone: customerPhone || "",
      _location_id: cart.locationId,
      _items: cart.items.map((i) => ({ product_id: i.product_id, quantity: i.quantity, name: i.name, price: i.price })),
    });
    setPlacing(false);
    if (error) return toast.error(error.message);

    const lines = cart.items.map((i) => `• ${i.name} x${i.quantity} — ${formatMZN(i.price * i.quantity)}`).join("\n");
    const msg = `*Nova encomenda Suplog*\n\nCliente: ${customerName}\nContacto: ${customerPhone || "-"}\nLocalização: ${selectedLocation.name}\n\n${lines}\n\n*Total: ${formatMZN(cart.total)}*\n\nRef: ${String(data).slice(0, 8)}`;
    const phone = selectedLocation.whatsapp_number.replace(/[^0-9]/g, "");
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    cart.clear();
    setCartOpen(false);
    toast.success("Encomenda registada! A redirecionar para WhatsApp...");
    window.open(url, "_blank");
    if (cart.locationId) loadStock(cart.locationId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar onCartClick={() => setCartOpen(true)} />
      <main className="flex-1 container mx-auto px-4 py-10">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">Loja Suplog</h1>
        <p className="mt-2 text-muted-foreground">Escolha a sua localização para ver os produtos disponíveis.</p>

        {/* Location selector */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {locations.map((l) => (
            <button
              key={l.id}
              onClick={() => cart.setLocation(l.id, l.name)}
              className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                cart.locationId === l.id
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card hover:border-primary/50"
              }`}
            >
              <MapPin className={`h-5 w-5 mt-0.5 ${cart.locationId === l.id ? "text-primary" : "text-muted-foreground"}`} />
              <div>
                <div className="font-semibold text-card-foreground">{l.name}</div>
                {l.address && <div className="text-xs text-muted-foreground">{l.address}</div>}
              </div>
            </button>
          ))}
        </div>

        {/* Products */}
        {cart.locationId && (
          <div className="mt-10">
            <h2 className="text-xl font-semibold text-foreground">Produtos disponíveis</h2>
            {loading ? (
              <p className="mt-4 text-muted-foreground">A carregar...</p>
            ) : stock.length === 0 ? (
              <p className="mt-4 text-muted-foreground">Sem produtos em stock nesta localização.</p>
            ) : (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {stock.map((s) => (
                  <div key={s.product_id} className="overflow-hidden rounded-xl border border-border bg-card" style={{ boxShadow: "var(--shadow-card)" }}>
                    <div className="aspect-square overflow-hidden bg-muted">
                      {s.products.image_url ? (
                        <img src={s.products.image_url} alt={s.products.name} className="h-full w-full object-cover" />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center text-muted-foreground">Sem imagem</div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-card-foreground">{s.products.name}</h3>
                      {s.products.description && (
                        <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{s.products.description}</p>
                      )}
                      <div className="mt-3 flex items-center justify-between">
                        <div>
                          <div className="text-lg font-bold text-primary">{formatMZN(Number(s.products.price))}</div>
                          <div className="text-[11px] text-muted-foreground">{s.quantity} em stock</div>
                        </div>
                        <button
                          onClick={() => {
                            cart.add({
                              product_id: s.product_id,
                              name: s.products.name,
                              price: Number(s.products.price),
                              image_url: s.products.image_url,
                              max: s.quantity,
                            });
                            toast.success("Adicionado ao carrinho");
                          }}
                          className="inline-flex items-center gap-1 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                        >
                          <Plus className="h-4 w-4" /> Adicionar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
      <Footer />

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-foreground/40" onClick={() => setCartOpen(false)} />
          <aside className="w-full max-w-md bg-background flex flex-col">
            <div className="flex items-center justify-between border-b border-border p-4">
              <h3 className="font-semibold flex items-center gap-2"><ShoppingCart className="h-5 w-5" /> Carrinho</h3>
              <button onClick={() => setCartOpen(false)} className="p-1"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex-1 overflow-auto p-4 space-y-3">
              {cart.items.length === 0 && <p className="text-muted-foreground text-sm">O seu carrinho está vazio.</p>}
              {cart.items.map((i) => (
                <div key={i.product_id} className="flex gap-3 rounded-lg border border-border p-3">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded bg-muted">
                    {i.image_url && <img src={i.image_url} alt={i.name} className="h-full w-full object-cover" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">{i.name}</div>
                    <div className="text-xs text-muted-foreground">{formatMZN(i.price)}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <button onClick={() => cart.update(i.product_id, i.quantity - 1)} className="h-7 w-7 rounded border border-border flex items-center justify-center"><Minus className="h-3 w-3" /></button>
                      <span className="w-8 text-center text-sm font-medium">{i.quantity}</span>
                      <button onClick={() => cart.update(i.product_id, i.quantity + 1)} className="h-7 w-7 rounded border border-border flex items-center justify-center"><Plus className="h-3 w-3" /></button>
                      <button onClick={() => cart.remove(i.product_id)} className="ml-auto text-destructive"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                  <div className="font-semibold text-sm">{formatMZN(i.price * i.quantity)}</div>
                </div>
              ))}
            </div>
            {cart.items.length > 0 && (
              <div className="border-t border-border p-4 space-y-3">
                <div className="space-y-2">
                  <input
                    placeholder="Seu nome *"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Telefone (opcional)"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">{formatMZN(cart.total)}</span>
                </div>
                <button
                  disabled={placing}
                  onClick={handleCheckout}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  <MessageCircle className="h-5 w-5" /> {placing ? "A processar..." : "Comprar via WhatsApp"}
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}