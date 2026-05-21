import { createFileRoute, Outlet, Link, useNavigate, useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuthAdmin } from "@/lib/use-admin";
import { supabase } from "@/integrations/supabase/client";
import { LayoutDashboard, Package, Warehouse, MapPin, ShoppingBag, LogOut } from "lucide-react";

export const Route = createFileRoute("/admin")({ component: AdminLayout });

const items = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/produtos", label: "Produtos", icon: Package },
  { to: "/admin/stock", label: "Stock", icon: Warehouse },
  { to: "/admin/localizacoes", label: "Localizações", icon: MapPin },
  { to: "/admin/pedidos", label: "Pedidos", icon: ShoppingBag },
];

function AdminLayout() {
  const { loading, isAdmin, userId } = useAuthAdmin();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!loading && (!userId || !isAdmin)) navigate({ to: "/login" });
  }, [loading, userId, isAdmin, navigate]);

  if (loading || !isAdmin) {
    return <div className="min-h-screen flex items-center justify-center text-muted-foreground">A carregar...</div>;
  }

  return (
    <div className="min-h-screen flex bg-secondary">
      <aside className="w-64 shrink-0 bg-foreground text-background flex flex-col">
        <div className="p-5 border-b border-background/10">
          <Link to="/" className="font-bold text-lg">SUPLOG <span className="text-primary">Admin</span></Link>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {items.map((it) => {
            const active = it.exact ? location.pathname === it.to : location.pathname.startsWith(it.to);
            return (
              <Link
                key={it.to}
                to={it.to}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm ${active ? "bg-primary text-primary-foreground" : "hover:bg-background/10"}`}
              >
                <it.icon className="h-4 w-4" /> {it.label}
              </Link>
            );
          })}
        </nav>
        <button
          onClick={async () => { await supabase.auth.signOut(); navigate({ to: "/login" }); }}
          className="m-3 inline-flex items-center gap-2 rounded-md border border-background/20 px-3 py-2 text-sm hover:bg-background/10"
        >
          <LogOut className="h-4 w-4" /> Sair
        </button>
      </aside>
      <main className="flex-1 p-6 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}