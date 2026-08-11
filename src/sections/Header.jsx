import { site } from "../data/site";
import { buildWhatsAppLink } from "../utils/whatsapp";

export default function Header() {
  const { brand, contact } = site;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-stone-950/85 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 py-4">
        <a href="#" className="font-display text-xl font-semibold tracking-tight">
          {brand.name}
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-white/70 md:flex">
          <a href="#cardapio" className="transition-colors hover:text-white">
            Cardápio
          </a>
          <a href="#sobre" className="transition-colors hover:text-white">
            Sobre
          </a>
          <a href="#contato" className="transition-colors hover:text-white">
            Contato
          </a>
        </nav>

        <a
          href={buildWhatsAppLink(contact.whatsappNumber, "Olá! Quero fazer um pedido.")}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-green-400"
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}
