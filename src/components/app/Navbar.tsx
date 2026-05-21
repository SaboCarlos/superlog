import { Link } from "@tanstack/react-router";
import { ShoppingCart, Menu } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useState } from "react";
import logo from "@/assets/suplog-logo.jpg";

export function Navbar({ onCartClick }: { onCartClick?: () => void }) {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Suplog Lda" className="h-12 w-auto object-contain" />
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wide">
          <Link to="/" className="text-foreground hover:text-primary transition-colors">Início</Link>
          <Link to="/sobre" className="text-foreground hover:text-primary transition-colors">Sobre</Link>
          <Link to="/sobre" hash="servicos" className="text-foreground hover:text-primary transition-colors">Serviços</Link>
          <Link to="/loja" className="text-foreground hover:text-primary transition-colors">Loja</Link>
          <Link to="/contacto" className="text-foreground hover:text-primary transition-colors">Contacto</Link>
        </nav>
        <div className="flex items-center gap-2">
          {onCartClick && (
            <button
              onClick={onCartClick}
              className="relative inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              <ShoppingCart className="h-4 w-4" />
              Carrinho
              {count > 0 && (
                <span className="ml-1 rounded-full bg-primary-foreground px-2 text-xs font-bold text-primary">
                  {count}
                </span>
              )}
            </button>
          )}
          <button className="md:hidden p-2" onClick={() => setOpen((o) => !o)}>
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background px-4 py-3 space-y-2 text-sm">
          <Link to="/" onClick={() => setOpen(false)} className="block py-1">Início</Link>
          <Link to="/loja" onClick={() => setOpen(false)} className="block py-1">Loja</Link>
          <Link to="/sobre" onClick={() => setOpen(false)} className="block py-1">Sobre</Link>
          <Link to="/contacto" onClick={() => setOpen(false)} className="block py-1">Contacto</Link>
        </div>
      )}
    </header>
  );
}