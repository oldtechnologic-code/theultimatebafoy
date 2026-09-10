export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="bg-hero">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-36 sm:px-6 lg:px-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold">{eyebrow}</p>
        <h1 className="text-balance font-display text-4xl font-extrabold text-white sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-xl text-lg text-white/70">{description}</p>
      </div>
    </section>
  );
}
