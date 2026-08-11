import { site } from "../data/site";

export default function Benefits() {
  const { benefits } = site;

  return (
    <section className="mx-auto max-w-6xl px-4 pb-20">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10">
        <div className="mb-8">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            Por que escolher a gente?
          </h2>
          <p className="mt-3 text-white/70">
            Tudo pensado para você comer bem, com praticidade.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="rounded-2xl border border-white/10 bg-black/20 p-5 transition-colors hover:bg-white/5"
            >
              <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold-500/15 text-lg">
                {b.icon}
              </span>
              <h3 className="font-semibold">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
