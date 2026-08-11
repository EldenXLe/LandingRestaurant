import { site } from "../data/site";
import { buildWhatsAppLink } from "../utils/whatsapp";

export default function Highlights() {
  const { highlights, contact } = site;

  return (
    <section id="cardapio" className="mx-auto max-w-6xl px-4 py-20">
      <span className="mb-3 block font-display text-sm italic text-gold-400">Cardápio</span>
      <h2 className="mb-10 font-display text-3xl font-semibold md:text-4xl">
        Destaques da casa
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        {highlights.map((item) => (
          <div
            key={item.name}
            className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
          >
            <div className="relative">
              <img src={item.image} className="h-72 w-full object-cover" alt={item.name} />
              {item.tag && (
                <span className="absolute left-3 top-3 rounded-full bg-stone-950/80 px-3 py-1 text-xs font-medium text-gold-400 backdrop-blur">
                  {item.tag}
                </span>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-display text-lg font-semibold">{item.name}</h3>
              <p className="text-sm text-white/70">{item.desc}</p>
              <p className="mt-2 font-semibold text-gold-400">{item.price}</p>

              <a
                href={buildWhatsAppLink(contact.whatsappNumber, item.whatsappText)}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block rounded-lg bg-green-500 px-4 py-2 font-semibold text-black hover:bg-green-400"
              >
                Pedir
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
