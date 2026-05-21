import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type CartItem = {
  product_id: string;
  name: string;
  price: number;
  image_url: string | null;
  quantity: number;
  max: number;
};

type CartCtx = {
  items: CartItem[];
  locationId: string | null;
  locationName: string | null;
  setLocation: (id: string, name: string) => void;
  add: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  update: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  total: number;
  count: number;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [locationId, setLocationId] = useState<string | null>(null);
  const [locationName, setLocationName] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = localStorage.getItem("suplog_cart");
      if (saved) {
        const p = JSON.parse(saved);
        setItems(p.items || []);
        setLocationId(p.locationId || null);
        setLocationName(p.locationName || null);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem("suplog_cart", JSON.stringify({ items, locationId, locationName }));
  }, [items, locationId, locationName]);

  const setLocation = (id: string, name: string) => {
    if (id !== locationId) setItems([]);
    setLocationId(id);
    setLocationName(name);
  };

  const add: CartCtx["add"] = (item, qty = 1) => {
    setItems((prev) => {
      const f = prev.find((p) => p.product_id === item.product_id);
      if (f) {
        return prev.map((p) =>
          p.product_id === item.product_id
            ? { ...p, quantity: Math.min(p.quantity + qty, item.max) }
            : p,
        );
      }
      return [...prev, { ...item, quantity: Math.min(qty, item.max) }];
    });
  };

  const update = (id: string, qty: number) =>
    setItems((prev) =>
      prev.map((p) =>
        p.product_id === id ? { ...p, quantity: Math.max(1, Math.min(qty, p.max)) } : p,
      ),
    );

  const remove = (id: string) => setItems((prev) => prev.filter((p) => p.product_id !== id));
  const clear = () => setItems([]);

  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const count = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <Ctx.Provider
      value={{ items, locationId, locationName, setLocation, add, update, remove, clear, total, count }}
    >
      {children}
    </Ctx.Provider>
  );
}

export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside provider");
  return c;
};

export const formatMZN = (n: number) =>
  new Intl.NumberFormat("pt-MZ", { style: "currency", currency: "MZN" }).format(n);