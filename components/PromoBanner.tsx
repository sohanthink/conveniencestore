import Link from "next/link";

export default function PromoBanner() {
  return (
    <section className="py-12 bg-[var(--brand-red)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-white">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-2">
              Fresh Deals Every Day!
            </h3>
            <p className="text-white/80">
              Visit us for daily specials on snacks, drinks, and essentials.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center px-8 py-3 bg-white text-[var(--brand-red)] font-bold rounded-full hover:bg-gray-100 transition-colors duration-300 whitespace-nowrap"
          >
            See Today's Deals
          </Link>
        </div>
      </div>
    </section>
  );
}

