import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/suplog-logo.jpg";

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="container mx-auto grid gap-10 px-4 py-16 md:grid-cols-4">
        <div>
          <div className="bg-background rounded-lg p-2 inline-block">
            <img src={logo} alt="Suplog Lda" className="h-16 w-auto" />
          </div>
          <p className="mt-4 text-sm opacity-70 max-w-xs">
            Soluções integradas de supply chain para organizações que competem a nível local e global.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4 uppercase text-xs tracking-wider">Navegação</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link to="/">Início</Link></li>
            <li><Link to="/sobre">Sobre nós</Link></li>
            <li><Link to="/sobre" hash="servicos">Serviços</Link></li>
            <li><Link to="/loja">Loja</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 uppercase text-xs tracking-wider">Contactos</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> order@suplog.co.mz</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +258 21 400 863</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +258 843 456 302</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Maputo, Moçambique</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 uppercase text-xs tracking-wider">Área restrita</h4>
          <Link to="/login" className="text-sm opacity-80 hover:opacity-100">Aceder ao painel</Link>
        </div>
      </div>
      <div className="border-t border-background/10 py-4 text-center text-xs opacity-60">
        © {new Date().getFullYear()} Suplog Lda. Todos os direitos reservados.
      </div>
    </footer>
  );
}