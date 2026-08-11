import { site } from "../data/site";

export default function Gallery() {
  const { gallery } = site;

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-10 text-center">
        <span className="mb-3 block font-display text-sm italic text-gold-400">Galeria</span>
        <h2 className="font-display text-3xl font-semibold md:text-4xl">
          Um pouco da nossa cozinha
        </h2>
        <p className="mt-3 text-white/70">O ambiente e os pratos que a gente mais se orgulha.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((src, idx) => (
          <div
            key={src}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 hover:border-gold-500/30 transition-colors"
          >
            <img
              src={src}
              alt={`Foto ${idx + 1}`}
              className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
