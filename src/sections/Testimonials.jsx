import { site } from "../data/site";

export default function Testimonials() {
  const { testimonials } = site;

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16">
      <div className="mb-10 text-center">
        <span className="mb-3 block font-display text-sm italic text-gold-400">Depoimentos</span>
        <h2 className="font-display text-3xl font-semibold md:text-4xl">Quem já provou, aprova</h2>
        <p className="mt-3 text-white/70">Experiências reais de quem já pediu com a gente.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10"
          >
            <div className="text-sm text-white/80">⭐⭐⭐⭐⭐</div>
            <blockquote className="mt-3 text-white/70 leading-relaxed">
              “{t.text}”
            </blockquote>
            <figcaption className="mt-4 font-semibold">{t.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
