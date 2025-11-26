interface PageHeroProps {
  title: string;
  subtitle?: string;
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <div className="bg-gradient-to-br from-[var(--brand-orange)] to-[var(--brand-red)] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">{title}</h1>
        {subtitle && (
          <p className="text-xl text-white/80 max-w-3xl">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

