import { site } from "../data/site";
import { buildWhatsAppLink } from "../utils/whatsapp";

export default function Hero() {
  const { brand, contact } = site;

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="h-[85vh] w-full bg-[url('https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/75 to-black/30" />
      </div>

      <div className="relative mx-auto flex h-[85vh] max-w-6xl flex-col justify-center px-4">
        <p className="mb-4 w-fit rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1 text-sm text-gold-400">
          {brand.badge}
        </p>

        <h1 className="font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
          {brand.name}
        </h1>
        <p className="mt-5 max-w-xl text-lg text-white/75">{brand.tagline}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={buildWhatsAppLink(contact.whatsappNumber, "Olá! Quero fazer um pedido.")}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-green-500 px-6 py-3 font-semibold text-black transition-colors hover:bg-green-400"
          >
            Pedir no WhatsApp
          </a>
          <a
            href="#cardapio"
            className="rounded-xl border border-white/20 px-6 py-3 font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5"
          >
            Ver cardápio
          </a>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/60">
          <span>📍 {contact.address}</span>
          <span>🕒 {contact.hours}</span>
        </div>
      </div>
    </section>
  );
}
