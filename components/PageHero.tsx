interface PageHeroProps {
  kicker: string;
  title: string;
  intro?: string;
}

/** Antetul standard al paginilor interioare — verde petrol, cu caroiaj tehnic. */
export default function PageHero({ kicker, title, intro }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-petrol-950 bg-flow text-white">
      <div className="absolute inset-0 bg-grid-dark" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-32 sm:px-6 lg:px-8 lg:pb-20 lg:pt-40">
        <p className="kicker inline-flex items-center gap-3 text-gold-400">
          <span className="h-px w-10 bg-gold-500/70" aria-hidden="true" />
          {kicker}
        </p>
        <h1 className="font-display mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
          {title}
        </h1>
        {intro && <p className="mt-5 max-w-2xl leading-relaxed text-petrol-100/80">{intro}</p>}
      </div>
    </section>
  );
}
